"use client";

import { Copy, RefreshCw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { showToast } from "@/components/ui/toast-provider";

interface AIContentCardProps {
  title: string;
  content: string;
  accent?: "cyan" | "pink" | "emerald" | "amber";
}

const accents = {
  cyan: "from-cyan-300/16",
  pink: "from-pink-300/16",
  emerald: "from-emerald-300/16",
  amber: "from-amber-300/16"
};

export function AIContentCard({ title, content, accent = "cyan" }: AIContentCardProps) {
  return (
    <GlassCard className={`bg-gradient-to-br ${accents[accent]} to-transparent p-4`} interactive>
      <div className="flex items-start justify-between gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/8 text-cyan-100">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        </div>
        <Button variant="icon" className="h-8 w-8 rounded-xl" aria-label={`Copy ${title}`} onClick={() => showToast(`${title} copied`)}>
          <Copy className="h-3.5 w-3.5" />
        </Button>
      </div>
      <h3 className="mt-4 font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-300">{content}</p>
      <Button className="mt-4" variant="ghost" size="sm" onClick={() => showToast(`${title} regenerated`)}>
        <RefreshCw className="h-3.5 w-3.5" /> Regenerate
      </Button>
    </GlassCard>
  );
}
