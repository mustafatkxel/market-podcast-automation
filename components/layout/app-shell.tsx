"use client";

import * as React from "react";
import { Cpu, HardDrive, Radio, Sparkles } from "lucide-react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { GlassCard } from "@/components/ui/glass-card";
import { ProgressBar } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div className="min-h-screen text-white">
      <div className="studio-bg" />
      <div className="flex">
        <Sidebar
          collapsed={collapsed}
          mobileOpen={mobileOpen}
          onCollapsedChange={setCollapsed}
          onMobileOpenChange={setMobileOpen}
        />
        <div className="min-w-0 flex-1">
          <Topbar onMenuClick={() => setMobileOpen(true)} />
          <div className="mx-auto grid w-full max-w-[1720px] gap-5 px-4 py-5 sm:px-5 lg:px-6 [@media(min-width:1800px)]:grid-cols-[minmax(0,1fr)_18rem]">
            <main className="min-w-0">{children}</main>
            <StudioPanel className="hidden [@media(min-width:1800px)]:block" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StudioPanel({ className }: { className?: string }) {
  const checks = [
    { icon: Radio, label: "LiveKit rooms", value: "3 ready", tone: "text-cyan-200" },
    { icon: HardDrive, label: "R2 storage", value: "Healthy", tone: "text-emerald-200" },
    { icon: Sparkles, label: "AI queue", value: "2 running", tone: "text-fuchsia-200" },
    { icon: Cpu, label: "Review gate", value: "18 assets", tone: "text-amber-200" }
  ];

  return (
    <aside className={cn("sticky top-24 h-[calc(100vh-7rem)] space-y-3 overflow-y-auto", className)}>
      <GlassCard className="p-3.5" elevated gradient>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-white">Studio Pulse</p>
            <p className="mt-1 text-xs text-slate-400">Production systems online</p>
          </div>
          <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-xs font-semibold text-emerald-100">
            Ready
          </span>
        </div>
        <div className="mt-4 grid gap-2.5">
          {checks.map((check) => {
            const Icon = check.icon;
            return (
              <div key={check.label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 p-2.5">
                <div className={cn("grid h-9 w-9 place-items-center rounded-xl bg-white/8", check.tone)}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-200">{check.label}</p>
                  <p className="text-xs text-slate-500">{check.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>

      <GlassCard className="p-3.5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Current Episode</p>
          <span className="text-xs text-slate-500">78%</span>
        </div>
        <h3 className="mt-3 text-base font-semibold leading-tight">Why AI Pricing Needs a New Playbook</h3>
        <ProgressBar value={78} tone="pink" className="mt-3" />
        <div className="mt-3 grid gap-2 text-sm text-slate-300">
          <div className="flex justify-between gap-3">
            <span>Transcript</span>
            <span className="text-emerald-200">Approved</span>
          </div>
          <div className="flex justify-between gap-3">
            <span>Clips</span>
            <span className="text-amber-200">2/3 review</span>
          </div>
          <div className="flex justify-between gap-3">
            <span>Publishing</span>
            <span className="text-cyan-200">Ready</span>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="overflow-hidden p-3.5">
        <p className="text-sm font-semibold">Ambient Upload</p>
        <div className="mt-3 h-20 rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.22),transparent_35%),radial-gradient(circle_at_70%_70%,rgba(236,72,153,0.18),transparent_40%),rgba(255,255,255,0.06)]" />
        <p className="mt-3 text-xs leading-5 text-slate-400">Source media is encrypted at rest and mapped to production-ready assets.</p>
      </GlassCard>
    </aside>
  );
}
