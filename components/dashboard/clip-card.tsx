"use client";

import * as React from "react";
import { Check, Download, Play, RefreshCw, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { SlideOver } from "@/components/ui/slide-over";
import type { Clip } from "@/lib/types";
import { approveClip } from "@/lib/services/mock-api";
import { showToast } from "@/components/ui/toast-provider";

export function ClipCard({ clip }: { clip: Clip }) {
  const [open, setOpen] = React.useState(false);
  const [status, setStatus] = React.useState(clip.status);
  const [loading, setLoading] = React.useState(false);

  async function approve() {
    setLoading(true);
    await approveClip(clip.id);
    setStatus("approved");
    setLoading(false);
    showToast("Clip approved");
  }

  return (
    <>
      <GlassCard interactive className="flex h-full flex-col overflow-hidden">
        <div className="studio-dark-surface relative aspect-[9/16] max-h-[22rem] overflow-hidden bg-slate-950">
          <img src={clip.thumbnailUrl} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
          <button
            type="button"
            aria-label={`Preview ${clip.title}`}
            className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-slate-950 shadow-2xl transition hover:scale-105"
            onClick={() => setOpen(true)}
          >
            <Play className="ml-1 h-5 w-5 fill-current" aria-hidden="true" />
          </button>
          <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
              {clip.platform}
            </span>
            <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-xs font-semibold text-emerald-100">
              {clip.hookScore} hook
            </span>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-3.5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-base font-semibold leading-snug text-white">{clip.title}</h3>
              <p className="mt-1 text-sm text-slate-400">
                {clip.startTime} - {clip.endTime}
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-white/10 bg-white/7 px-2.5 py-1 text-xs capitalize text-slate-300">
              {status.replace("_", " ")}
            </span>
          </div>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-300">{clip.caption}</p>
          <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
            <Button variant="secondary" size="sm" className="rounded-xl px-3" onClick={() => setOpen(true)}>
              <Scissors className="h-3.5 w-3.5" /> Edit
            </Button>
            <Button variant="success" size="sm" className="rounded-xl px-3" loading={loading} onClick={approve}>
              <Check className="h-3.5 w-3.5" /> Approve
            </Button>
            <Button variant="ghost" size="sm" className="col-span-2 rounded-xl px-3" onClick={() => showToast("Clip export prepared")}>
              <Download className="h-3.5 w-3.5" /> Export
            </Button>
          </div>
        </div>
      </GlassCard>

      <SlideOver open={open} onOpenChange={setOpen} title="Clip Editor" description={clip.title}>
        <div className="grid gap-4">
          <div className="relative mx-auto aspect-[9/16] w-full max-w-72 overflow-hidden rounded-3xl border border-white/10">
            <img src={clip.thumbnailUrl} alt="" className="h-full w-full object-cover" />
          </div>
          <label className="grid gap-2 text-sm font-medium text-slate-200">
            Title
            <input className="rounded-2xl border border-white/10 bg-white/8 px-3 py-2.5 text-white outline-none focus:border-cyan-300/50" defaultValue={clip.title} />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-200">
            Caption
            <textarea className="min-h-28 rounded-2xl border border-white/10 bg-white/8 px-3 py-2.5 text-white outline-none focus:border-cyan-300/50" defaultValue={clip.caption} />
          </label>
          <div className="flex flex-wrap gap-2">
            <Button variant="success" loading={loading} onClick={approve}>
              <Check className="h-4 w-4" /> Approve Clip
            </Button>
            <Button variant="ghost" onClick={() => showToast("Regeneration queued")}>
              <RefreshCw className="h-4 w-4" /> Regenerate
            </Button>
          </div>
        </div>
      </SlideOver>
    </>
  );
}
