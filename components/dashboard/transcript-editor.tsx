"use client";

import * as React from "react";
import { Check, Highlighter, Search, Scissors, UserPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Input } from "@/components/ui/field";
import type { TranscriptLine } from "@/lib/types";
import { showToast } from "@/components/ui/toast-provider";

export function TranscriptEditor({ lines }: { lines: TranscriptLine[] }) {
  const [query, setQuery] = React.useState("");
  const filtered = lines.filter((line) => line.text.toLowerCase().includes(query.toLowerCase()));

  return (
    <GlassCard className="p-5">
      <div className="flex flex-col gap-3 border-b border-white/10 pb-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Transcript Review</h2>
          <p className="mt-1 text-sm text-slate-400">Speaker labels, timestamps, quote selection, and clip creation.</p>
        </div>
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <Input aria-label="Search transcript" value={query} onChange={(event) => setQuery(event.target.value)} className="pl-10" placeholder="Search transcript" />
        </div>
      </div>

      <div className="mt-4 grid gap-3">
        {filtered.map((line) => (
          <div key={line.id} className="group rounded-2xl border border-white/10 bg-white/6 p-4 transition hover:bg-white/9">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2.5 py-1 text-xs font-semibold text-cyan-100">
                {line.speaker}
              </span>
              <span className="text-xs font-medium text-slate-500">{line.timestamp}</span>
              <span className="text-xs text-emerald-200">{Math.round(line.confidence * 100)}% confidence</span>
              <div className="ml-auto hidden gap-2 group-hover:flex">
                <Button variant="icon" className="h-8 w-8 rounded-xl" aria-label="Edit speaker name" onClick={() => showToast("Speaker editor opened")}>
                  <UserPen className="h-3.5 w-3.5" />
                </Button>
                <Button variant="icon" className="h-8 w-8 rounded-xl" aria-label="Highlight quote" onClick={() => showToast("Quote highlighted")}>
                  <Highlighter className="h-3.5 w-3.5" />
                </Button>
                <Button variant="icon" className="h-8 w-8 rounded-xl" aria-label="Create clip" onClick={() => showToast("Clip created from selection")}>
                  <Scissors className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-200">{line.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex justify-end">
        <Button variant="success" onClick={() => showToast("Transcript approved")}>
          <Check className="h-4 w-4" aria-hidden="true" />
          Approve Transcript
        </Button>
      </div>
    </GlassCard>
  );
}
