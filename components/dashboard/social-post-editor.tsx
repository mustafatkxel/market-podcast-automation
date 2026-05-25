"use client";

import * as React from "react";
import { Check, Copy, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Textarea } from "@/components/ui/field";
import { showToast } from "@/components/ui/toast-provider";

interface SocialPostEditorProps {
  title: string;
  platform: string;
  initialContent: string;
  limit?: number;
}

export function SocialPostEditor({ title, platform, initialContent, limit = 3000 }: SocialPostEditorProps) {
  const [content, setContent] = React.useState(initialContent);
  const [approved, setApproved] = React.useState(false);

  async function copy() {
    await navigator.clipboard?.writeText(content);
    showToast(`${platform} asset copied`);
  }

  return (
    <GlassCard className="p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100">{platform}</p>
          <h3 className="mt-1 text-lg font-semibold text-white">{title}</h3>
        </div>
        <span className="rounded-full border border-white/10 bg-white/7 px-2.5 py-1 text-xs text-slate-300">
          {content.length}/{limit}
        </span>
      </div>
      <Textarea className="mt-4 min-h-40" value={content} onChange={(event) => setContent(event.target.value)} />
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => showToast("Tone control opened")}>
          <SlidersHorizontal className="h-3.5 w-3.5" /> Tone
        </Button>
        <Button variant="ghost" size="sm" onClick={copy}>
          <Copy className="h-3.5 w-3.5" /> Copy
        </Button>
        <Button
          variant={approved ? "success" : "primary"}
          size="sm"
          onClick={() => {
            setApproved(true);
            showToast(`${platform} asset approved`);
          }}
        >
          <Check className="h-3.5 w-3.5" /> {approved ? "Approved" : "Approve"}
        </Button>
      </div>
    </GlassCard>
  );
}
