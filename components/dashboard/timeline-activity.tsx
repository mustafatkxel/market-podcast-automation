import { CalendarCheck2, CheckSquare, HardDrive, Radio, Rocket, Sparkles } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import type { ActivityItem } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";

const icons = {
  schedule: CalendarCheck2,
  recording: Radio,
  storage: HardDrive,
  ai: Sparkles,
  review: CheckSquare,
  publish: Rocket
};

export function TimelineActivity({ items }: { items: ActivityItem[] }) {
  return (
    <GlassCard className="p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Recent Activity</h2>
          <p className="mt-1 text-sm text-slate-400">Production events across scheduling, recording, AI, and review.</p>
        </div>
      </div>
      <div className="relative space-y-4">
        <div className="absolute bottom-3 left-5 top-3 w-px bg-white/10" />
        {items.map((item) => {
          const Icon = icons[item.kind];
          return (
            <div key={item.id} className="relative flex gap-3">
              <div className="z-10 grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-white/10 bg-slate-950/80 text-cyan-100">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 rounded-2xl border border-white/10 bg-white/6 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium text-white">{item.label}</p>
                  <span className="text-xs text-slate-500">{formatDateTime(item.timestamp)}</span>
                </div>
                <p className="mt-1 text-sm leading-6 text-slate-400">{item.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
