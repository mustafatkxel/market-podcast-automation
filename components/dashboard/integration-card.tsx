"use client";

import { CheckCircle2, PlugZap, Settings2, TestTube2, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import type { Integration } from "@/lib/types";
import { cn } from "@/lib/utils";
import { showToast } from "@/components/ui/toast-provider";

const state = {
  connected: {
    label: "Connected",
    icon: CheckCircle2,
    classes: "border-emerald-300/25 bg-emerald-300/10 text-emerald-100"
  },
  not_connected: {
    label: "Not connected",
    icon: PlugZap,
    classes: "border-white/10 bg-white/7 text-slate-300"
  },
  needs_attention: {
    label: "Needs attention",
    icon: TriangleAlert,
    classes: "border-amber-300/25 bg-amber-300/10 text-amber-100"
  }
};

export function IntegrationCard({ integration }: { integration: Integration }) {
  const meta = state[integration.status];
  const Icon = meta.icon;

  return (
    <GlassCard interactive className="p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/8 text-cyan-100">
          <PlugZap className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold", meta.classes)}>
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {meta.label}
        </span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-white">{integration.name}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-400">{integration.description}</p>
      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
        <div>
          <p className="text-xs text-slate-500">Last synced</p>
          <p className="mt-1 text-sm text-slate-300">{integration.lastSynced}</p>
        </div>
        <span className="rounded-full border border-white/10 bg-white/7 px-2.5 py-1 text-xs text-slate-300">
          {integration.category}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="secondary" size="sm" onClick={() => showToast(`${integration.name} configuration opened`)}>
          <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
          Configure
        </Button>
        <Button variant="ghost" size="sm" onClick={() => showToast(`${integration.name} connection tested`)}>
          <TestTube2 className="h-3.5 w-3.5" aria-hidden="true" />
          Test
        </Button>
      </div>
    </GlassCard>
  );
}
