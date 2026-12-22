"use client";

import React from "react";
import { jsPDF } from "jspdf";
import { AnimatePresence } from "motion/react";
import TaskCard from "./TaskCard";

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

interface TaskListProps {
  tasks: DownloadTask[];
  onStartDownload: (url: string, taskId: string) => void;
}

export default function TaskList({ tasks, onStartDownload }: TaskListProps) {
  return (
    <div className="flex flex-col gap-4">
      <AnimatePresence mode="popLayout" initial={false}>
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onStartDownload={onStartDownload}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
