"use client";

import React, { useState, useEffect, useCallback } from "react";
import { jsPDF } from "jspdf";
import { motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { getBlob, extractPdfPages, isZipUrl } from "@/lib/pdf-handler";
import { extractIdsFromUrl, loadBookConfig } from "@/lib/book-config";
import UrlInput from "./UrlInput";
import TaskList from "./TaskList";

interface DownloadTask {
  id: string;
  url: string;
  status: "idle" | "loading" | "processing" | "done" | "error";
  progress: number;
  currentPage: number;
  totalPages: number;
  title: string;
  errorMessage?: string;
  pdfData?: jsPDF;
  imageUrls?: string[];
  pdfBlobUrl?: string;
  id1?: string;
  id2?: string;
}

// 任务持久化：只存可序列化的字段（jsPDF 实例与 blob URL 刷新后必然失效）。
type SavedTask = Omit<DownloadTask, "pdfData" | "pdfBlobUrl" | "imageUrls">;
const TASKS_STORAGE_KEY = "fbl_tasks";
const MAX_SAVED_TASKS = 10;

function loadSavedTasks(): DownloadTask[] {
  try {
    const raw = localStorage.getItem(TASKS_STORAGE_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw) as SavedTask[];
    return list.slice(0, MAX_SAVED_TASKS).map((t) => ({
      ...t,
      // 刷新会中断转换：错误保留现场，其余（含已完成）统一恢复为可重新开始的 idle
      status: t.status === "error" ? "error" : "idle",
      progress: t.status === "error" ? t.progress : 0,
      currentPage: 0,
      totalPages: t.status === "error" ? t.totalPages : 0,
    }));
  } catch {
    return [];
  }
}

// Helper for concurrency
async function asyncPool<T, R>(
  poolLimit: number,
  array: T[],
  iteratorFn: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const ret: Promise<R>[] = [];
  const executing: Promise<any>[] = [];
  for (const [index, item] of array.entries()) {
    const p = iteratorFn(item, index);
    ret.push(p);
    if (poolLimit <= array.length) {
      const e: Promise<any> = p.then(() =>
        executing.splice(executing.indexOf(e), 1),
      );
      executing.push(e);
      if (executing.length >= poolLimit) {
        await Promise.race(executing);
      }
    }
  }
  return Promise.all(ret);
}

export default function FlipDownloaderClient() {
  const [mounted, setMounted] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [tasks, setTasks] = useState<DownloadTask[]>(() =>
    typeof window !== "undefined" ? loadSavedTasks() : [],
  );
  const searchParams = useSearchParams();
  const initialUrlProcessed = React.useRef(false);

  const updateTask = useCallback(
    (id: string, updates: Partial<DownloadTask>) => {
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      );
    },
    [],
  );

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  // 任务变化时快照最近 MAX_SAVED_TASKS 条（tasks 新任务在前），刷新后恢复。
  useEffect(() => {
    if (!mounted) return;
    try {
      const slim: SavedTask[] = tasks
        .slice(0, MAX_SAVED_TASKS)
        .map((t) => ({
          id: t.id,
          url: t.url,
          status: t.status,
          progress: t.progress,
          currentPage: t.currentPage,
          totalPages: t.totalPages,
          title: t.title,
          errorMessage: t.errorMessage,
          id1: t.id1,
          id2: t.id2,
        }));
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(slim));
    } catch {
      // 存储满或隐私模式下写入失败，不影响页面功能
    }
  }, [tasks, mounted]);

  const extractIds = extractIdsFromUrl;

  const fetchImageWithMeta = useCallback(
    (imgUrl: string): Promise<{ data: string; w: number; h: number }> => {
      return new Promise((resolve, reject) => {
        const img = new window.Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");
          if (!ctx) return reject(new Error("Canvas context failed"));
          ctx.drawImage(img, 0, 0);
          try {
            resolve({
              data: canvas.toDataURL("image/jpeg", 0.95),
              w: img.width,
              h: img.height,
            });
          } catch (e) {
            reject(new Error("CORS fail"));
          }
        };
        img.onerror = () => reject(new Error(`Failed to load: ${imgUrl}`));
        img.src = imgUrl;
      });
    },
    [],
  );

  const startDownload = useCallback(
    async (url: string, existingTaskId?: string) => {
      const ids = extractIds(url);
      if (!ids) {
        toast.error("Invalid URL format", {
          description: "Please enter a valid FlipHTML5 book URL.",
        });
        return;
      }

      const taskId = existingTaskId || `${Date.now()}`;

      if (!existingTaskId) {
        const newTask: DownloadTask = {
          id: taskId,
          url,
          status: "loading",
          progress: 0,
          currentPage: 0,
          totalPages: 0,
          title: ids.id2,
          id1: ids.id1,
          id2: ids.id2,
        };
        setTasks((prev) => [newTask, ...prev]);
        setUrlInput("");
      } else {
        updateTask(taskId, { status: "loading", errorMessage: undefined });
      }

      // 免费策略：所有下载直接放行，无付费墙、无解锁步骤。
      try {
        // Load config using shared function
        const {
          config,
          pages: pageData,
          imageUrls,
          bookTitle,
          isEncryptionBook,
        } = await loadBookConfig(ids.id1, ids.id2);

        // 检查是否为加密书籍（私有书籍）
        if (isEncryptionBook) {
          updateTask(taskId, {
            status: "error",
            errorMessage:
              "This is a private book and is not available for download.",
          });
          toast.error("Private Book", {
            description:
              "This is a private book and is not available for download.",
          });
          return;
        }

        const metaWidth = config.meta?.pageWidth
          ? Number(config.meta.pageWidth)
          : null;
        const metaHeight = config.meta?.pageHeight
          ? Number(config.meta.pageHeight)
          : null;

        updateTask(taskId, {
          status: "processing",
          totalPages: pageData.length,
          title: bookTitle,
        });

        let validResults: Array<{ data: string; w: number; h: number }> = [];
        let completed = 0;

        // 遍历每一页，根据 URL 类型分别处理
        for (let i = 0; i < imageUrls.length; i++) {
          const pageUrl = imageUrls[i];

          try {
            if (isZipUrl(pageUrl)) {
              // 处理 ZIP 文件
              const { url: pdfUrl, password } = await getBlob(pageUrl);

              const pdfPages = await extractPdfPages(
                pdfUrl,
                password,
                (currentPage, totalPages) => {
                  // ZIP 文件内部进度（如果 PDF 有多页）
                  const pageProgress =
                    ((completed + currentPage / totalPages) /
                      imageUrls.length) *
                    100;
                  updateTask(taskId, {
                    progress: pageProgress,
                    currentPage: completed + currentPage,
                  });
                },
              );

              // 将提取的页面添加到结果中
              validResults.push(...pdfPages);
            } else {
              // 处理普通图片
              const result = await fetchImageWithMeta(pageUrl);
              validResults.push(result);
            }

            completed++;
            updateTask(taskId, {
              progress: (completed / imageUrls.length) * 100,
              currentPage: completed,
            });
          } catch (err) {
            console.error(`Failed to process page ${i + 1}:`, err);
            // 继续处理Next
          }
        }

        if (validResults.length === 0)
          throw new Error("No pages could be downloaded.");

        const first = validResults[0];
        const initialWidth = metaWidth || first.w;
        const initialHeight = metaHeight || first.h;

        const pdf = new jsPDF({
          orientation: initialWidth > initialHeight ? "l" : "p",
          unit: "px",
          format: [initialWidth, initialHeight],
        });

        for (let i = 0; i < validResults.length; i++) {
          const page = validResults[i];
          const pWidth = metaWidth || page.w;
          const pHeight = metaHeight || page.h;
          if (i > 0)
            pdf.addPage([pWidth, pHeight], pWidth > pHeight ? "l" : "p");
          pdf.addImage(page.data, "JPEG", 0, 0, pWidth, pHeight);
        }

        // Create a blob for manual download support
        const pdfBlob = pdf.output("blob");
        const blobUrl = URL.createObjectURL(pdfBlob);

        updateTask(taskId, {
          status: "done",
          progress: 100,
          pdfData: pdf,
          pdfBlobUrl: blobUrl,
          imageUrls: imageUrls,
        });
      } catch (err: any) {
        updateTask(taskId, { status: "error", errorMessage: err.message });
      }
    },
    [extractIds, fetchImageWithMeta, updateTask],
  );

  // Auto-start a conversion when arriving with ?url=... (e.g. shared links).
  // On refresh this re-runs: reuse the restored task for the same URL
  // instead of creating a duplicate card.
  useEffect(() => {
    const urlParam = searchParams.get("url");

    if (urlParam && mounted && !initialUrlProcessed.current) {
      initialUrlProcessed.current = true;
      setUrlInput(urlParam);

      const existingTask = loadSavedTasks().find((t) => t.url === urlParam);
      setTimeout(() => startDownload(urlParam, existingTask?.id), 0);
    }
  }, [mounted, searchParams, startDownload]);

  if (!mounted) {
    return (
      <div className="rounded-2xl sm:rounded-3xl border border-white/80 bg-white/75 p-3 sm:p-4 md:p-5 shadow-lg backdrop-blur-xl">
        <div className="h-[60px] sm:h-[76px] w-full rounded-xl sm:rounded-2xl skeleton" />
        <div className="mx-auto mt-3 h-3 w-56 rounded-full skeleton" />
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-7">
      {/* Input Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      >
        <UrlInput
          value={urlInput}
          onChange={setUrlInput}
          onSubmit={() => startDownload(urlInput)}
        />
      </motion.div>

      {/* Dynamic Task List */}
      {tasks.length > 0 && (
        <>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 sm:px-1"
          >
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[var(--color-text)]">
              Conversions
            </span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-pastel-lavender)] px-1.5 text-[10px] font-bold tabular-nums text-[#5c4bc4]">
              {tasks.length}
            </span>
            <span className="text-xs sm:text-[13px] text-[var(--color-text-muted)]">
              Add more links anytime — each one converts on its own.
            </span>
          </motion.div>
          <TaskList tasks={tasks} onStartDownload={startDownload} />
        </>
      )}
    </div>
  );
}
