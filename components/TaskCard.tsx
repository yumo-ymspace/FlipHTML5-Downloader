"use client";

import React from "react";
import { jsPDF } from "jspdf";
import {
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileText,
  RefreshCw,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import ProgressBar from "./ProgressBar";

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
}

interface TaskCardProps {
  task: DownloadTask;
  onStartDownload: (url: string, taskId: string) => void;
}

const surfaceByStatus: Record<DownloadTask["status"], string> = {
  idle: "bg-white/85 border-[var(--color-border-light)]",
  loading:
    "bg-gradient-to-br from-white via-white to-[var(--color-pastel-peach)]/70 border-[var(--color-primary)]/15",
  processing:
    "bg-gradient-to-br from-white via-white to-[var(--color-pastel-peach)]/70 border-[var(--color-primary)]/15",
  done: "bg-gradient-to-br from-white via-white to-[var(--color-pastel-mint)]/80 border-[var(--color-success)]/15",
  error:
    "bg-gradient-to-br from-white via-white to-[var(--color-pastel-rose)]/80 border-[var(--color-error)]/15",
};

const primaryButtonClass =
  "w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 sm:py-3.5 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white text-xs sm:text-sm font-bold shadow-[0_8px_18px_-10px_rgba(238,106,60,0.9)] transition-all duration-200 hover:brightness-105 hover:shadow-[0_10px_22px_-10px_rgba(238,106,60,0.9)] active:scale-[0.97]";

export default function TaskCard({
  task,
  onStartDownload,
}: TaskCardProps) {
  const reduce = useReducedMotion();
  const isBusy = task.status === "loading" || task.status === "processing";

  const handleDownloadPdf = () => {
    const safe = task.title.replace(/[/\\?%*:|"<>]/g, "_") || "book";
    if (task.pdfBlobUrl) {
      const link = document.createElement("a");
      link.href = task.pdfBlobUrl;
      link.download = `${safe}.pdf`;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        document.body.removeChild(link);
      }, 100);
    } else if (task.pdfData) {
      task.pdfData.save(`${safe}.pdf`);
    }
  };

  const statusLabel =
    task.status === "loading"
      ? "Fetching book"
      : task.status === "processing"
        ? task.totalPages > 0
          ? `Converting ${task.currentPage}/${task.totalPages}`
          : "Converting pages"
        : task.status === "idle"
          ? "Ready to convert"
          : task.status === "done"
            ? task.totalPages > 0
              ? `Complete · ${task.totalPages} pages`
              : "Complete"
            : "Conversion failed";

  const pillClass =
    task.status === "idle"
      ? "bg-[var(--color-pastel-lavender)] text-[#5c4bc4]"
      : task.status === "done"
        ? "bg-[var(--color-success-soft)] text-[var(--color-success)]"
        : task.status === "error"
          ? "bg-[var(--color-error-soft)] text-[var(--color-error)]"
          : "bg-[var(--color-primary-soft)] text-[var(--color-primary-dark)]";

  const actionKey = isBusy ? "busy" : task.status;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97, height: 0 }}
      transition={{
        duration: reduce ? 0.12 : 0.32,
        ease: [0.23, 1, 0.32, 1],
      }}
      className={`relative overflow-hidden rounded-2xl p-4 sm:p-5 md:p-6 border shadow-[0_10px_30px_-22px_rgba(52,45,74,0.3)] transition-colors duration-300 ${surfaceByStatus[task.status]}`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        {/* Left: Task Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 sm:gap-4 mb-3">
            <div className="flex flex-1 min-w-0 items-start gap-3">
              {/* Status icon */}
              <div
                className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl ${
                  task.status === "idle"
                    ? "bg-[var(--color-pastel-lavender)] text-[#6d5bd0]"
                    : task.status === "done"
                      ? "bg-[var(--color-success-soft)] text-[var(--color-success)]"
                      : task.status === "error"
                        ? "bg-[var(--color-error-soft)] text-[var(--color-error)]"
                        : "bg-[var(--color-primary-soft)] text-[var(--color-primary-dark)]"
                }`}
              >
                {isBusy ? (
                  <Loader2
                    className="h-4 w-4 sm:h-[18px] sm:w-[18px] animate-spin"
                    aria-hidden="true"
                  />
                ) : task.status === "done" ? (
                  <motion.span
                    initial={reduce ? false : { scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", bounce: 0.5, duration: 0.5 }}
                    className="inline-flex"
                  >
                    <CheckCircle2
                      className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                      aria-hidden="true"
                    />
                  </motion.span>
                ) : task.status === "error" ? (
                  <AlertCircle
                    className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                    aria-hidden="true"
                  />
                ) : (
                  <FileText
                    className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-sm sm:text-base md:text-lg truncate pr-2 text-[var(--color-text)]">
                  {task.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] sm:text-[10px] uppercase tracking-wider font-bold ${pillClass}`}
                  >
                    {statusLabel}
                  </span>
                </div>
              </div>
            </div>

            {task.status === "processing" && (
              <span className="shrink-0 text-base sm:text-lg font-semibold tabular-nums text-[var(--color-primary-dark)]">
                {Math.round(task.progress)}%
              </span>
            )}
            {task.status === "done" && (
              <span className="shrink-0 text-base sm:text-lg font-semibold tabular-nums text-[var(--color-success)]">
                100%
              </span>
            )}
          </div>

          <ProgressBar progress={task.progress} status={task.status} />
        </div>

        {/* Right: Action Buttons (crossfade between states) */}
        <div className="lg:shrink-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={actionKey}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduce ? 0.1 : 0.18, ease: "easeOut" }}
            >
              {task.status === "idle" && (
                <button
                  onClick={() => onStartDownload(task.url, task.id)}
                  className={primaryButtonClass}
                >
                  <Download
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">Start PDF Conversion</span>
                  <span className="sm:hidden">Convert</span>
                </button>
              )}

              {isBusy && (
                <button
                  disabled
                  className="w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 sm:py-3.5 bg-[var(--color-primary-soft)] text-[var(--color-primary-dark)] border border-[var(--color-primary)]/15 text-xs sm:text-sm font-bold cursor-not-allowed"
                >
                  <Loader2
                    className="w-4 h-4 sm:w-5 sm:h-5 animate-spin"
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">Working on it…</span>
                  <span className="sm:hidden">Working…</span>
                </button>
              )}

              {task.status === "error" && (
                <button
                  onClick={() => onStartDownload(task.url, task.id)}
                  className={primaryButtonClass}
                >
                  <RefreshCw
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">Retry Conversion</span>
                  <span className="sm:hidden">Retry</span>
                </button>
              )}

              {task.status === "done" && (
                <button onClick={handleDownloadPdf} className={primaryButtonClass}>
                  <Download
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">Download PDF</span>
                  <span className="sm:hidden">Download</span>
                </button>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Error Message (Full Width) */}
      <AnimatePresence initial={false}>
        {task.status === "error" && task.errorMessage && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduce ? 0.1 : 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-[var(--color-error-soft)] border border-[var(--color-error)]/15 rounded-xl">
              <p className="text-[11px] sm:text-xs text-[var(--color-error)] font-medium leading-relaxed flex items-start gap-2">
                <AlertCircle
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                {task.errorMessage}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
