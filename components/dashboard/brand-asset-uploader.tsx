"use client";

import { ImagePlus, Palette } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { showToast } from "@/components/ui/toast-provider";

export function BrandAssetUploader({ color = "#22d3ee" }: { color?: string }) {
  return (
    <GlassCard className="p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-white">Brand Assets</h3>
          <p className="mt-1 text-sm text-slate-400">Logo, cover art, brand color, and voice defaults.</p>
        </div>
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10" style={{ backgroundColor: `${color}22`, color }}>
          <Palette className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      <button
        type="button"
        onClick={() => showToast("Brand asset uploader opened")}
        className="mt-4 flex h-36 w-full items-center justify-center rounded-3xl border border-dashed border-white/15 bg-white/6 text-slate-300 transition hover:border-cyan-300/35 hover:bg-cyan-300/8 hover:text-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-300/40"
      >
        <span className="flex items-center gap-2 text-sm font-semibold">
          <ImagePlus className="h-4 w-4" aria-hidden="true" />
          Upload brand media
        </span>
      </button>
    </GlassCard>
  );
}
