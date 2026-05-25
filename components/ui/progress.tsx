import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  tone?: "cyan" | "emerald" | "amber" | "pink";
}

const toneClasses = {
  cyan: "from-cyan-300 to-blue-400",
  emerald: "from-emerald-300 to-teal-400",
  amber: "from-amber-200 to-orange-400",
  pink: "from-fuchsia-300 to-rose-400"
};

export function ProgressBar({ value, tone = "cyan", className, ...props }: ProgressBarProps) {
  const safeValue = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn("h-2 overflow-hidden rounded-full border border-white/10 bg-white/8", className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safeValue}
      {...props}
    >
      <div
        className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-700", toneClasses[tone])}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}
