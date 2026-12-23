"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface ProgressBarProps {
  progress: number;
  status: "idle" | "loading" | "processing" | "done" | "error";
}

export default function ProgressBar({ progress, status }: ProgressBarProps) {
  const reduce = useReducedMotion();
  const isIndeterminate = status === "loading";

  const fillClass =
    status === "error"
      ? "bg-[var(--color-error)]"
      : status === "done"
        ? "bg-[#35bf8f]"
        : "bg-[var(--color-primary)]";

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={isIndeterminate ? undefined : Math.round(progress)}
      className="relative w-full h-2 sm:h-2.5 rounded-full overflow-hidden bg-[var(--color-bg-warm)]"
    >
      {isIndeterminate ? (
        <div
          className={`absolute inset-y-0 left-0 w-[45%] rounded-full ${fillClass} [animation:indeterminate_1.5s_ease-in-out_infinite]`}
        />
      ) : (
        <motion.div
          className={`relative h-full rounded-full overflow-hidden ${fillClass}`}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{
            duration: reduce ? 0.1 : 0.45,
            ease: [0.23, 1, 0.32, 1],
          }}
        />
      )}
    </div>
  );
}
