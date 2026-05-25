import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  gradient?: boolean;
  interactive?: boolean;
}

export function GlassCard({ className, elevated, gradient, interactive, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl glass-surface",
        elevated && "glass-strong",
        gradient && "gradient-border",
        interactive && "transition-all duration-200 hover:-translate-y-1 hover:border-white/18 hover:shadow-[0_26px_90px_rgba(34,211,238,0.14)]",
        className
      )}
      {...props}
    />
  );
}
