import type { LucideIcon } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  delta: string;
  icon: LucideIcon;
  tone?: "cyan" | "emerald" | "amber" | "pink" | "violet";
}

const toneClasses = {
  cyan: "text-cyan-200 bg-cyan-300/10",
  emerald: "text-emerald-200 bg-emerald-300/10",
  amber: "text-amber-200 bg-amber-300/10",
  pink: "text-pink-200 bg-pink-300/10",
  violet: "text-violet-200 bg-violet-300/10"
};

export function StatCard({ label, value, delta, icon: Icon, tone = "cyan" }: StatCardProps) {
  return (
    <GlassCard interactive className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-bold text-white">{value}</p>
        </div>
        <div className={cn("grid h-11 w-11 place-items-center rounded-2xl", toneClasses[tone])}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">{delta}</p>
    </GlassCard>
  );
}
