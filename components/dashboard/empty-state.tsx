"use client";

import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <GlassCard className="grid min-h-64 place-items-center p-8 text-center" gradient>
      <div className="max-w-md">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-300/20 via-fuchsia-300/20 to-emerald-300/20 text-cyan-100">
          <Icon className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
        {actionLabel ? (
          <Button className="mt-5" variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        ) : null}
      </div>
    </GlassCard>
  );
}
