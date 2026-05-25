"use client";

import * as React from "react";
import { Copy, Download, ExternalLink, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { publishingStatusMeta } from "@/lib/status";
import { publishTarget } from "@/lib/services/mock-api";
import type { PublishingTarget } from "@/lib/types";
import { showToast } from "@/components/ui/toast-provider";

const labels = {
  youtube: "YouTube",
  linkedin: "LinkedIn",
  website: "Website / Blog",
  manual: "Manual Export"
};

export function PublishingChannelCard({ target }: { target: PublishingTarget }) {
  const [state, setState] = React.useState(target);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  async function publish() {
    setLoading(true);
    const result = await publishTarget(state.platform);
    setState(result);
    setLoading(false);
    setConfirmOpen(false);
    showToast(`${labels[state.platform]} published`);
  }

  return (
    <>
      <GlassCard className="p-4" interactive>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100">Channel</p>
            <h3 className="mt-1 text-xl font-semibold text-white">{labels[state.platform]}</h3>
          </div>
          <StatusBadge meta={publishingStatusMeta[state.status]} />
        </div>
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/6 p-3">
          <p className="text-sm leading-6 text-slate-300">
            {state.platform === "manual"
              ? "Approved transcripts, clips, captions, show notes, and social assets are ready as a content bundle."
              : "Approved copy and media are staged behind the human review gate."}
          </p>
          {state.publishedUrl ? (
            <a href={state.publishedUrl} className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-cyan-100">
              Published URL <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="primary" size="sm" disabled={state.status === "not_ready"} onClick={() => setConfirmOpen(true)}>
            <Rocket className="h-3.5 w-3.5" /> Publish
          </Button>
          <Button variant="secondary" size="sm" onClick={() => showToast("Metadata exported")}>
            <Download className="h-3.5 w-3.5" /> Export
          </Button>
          <Button variant="ghost" size="sm" onClick={() => showToast("Asset copied")}>
            <Copy className="h-3.5 w-3.5" /> Copy
          </Button>
        </div>
      </GlassCard>
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={`Publish to ${labels[state.platform]}?`}
        description="This mock flow simulates the final human-approved publish step and returns a demo published URL."
        actionLabel="Publish"
        loading={loading}
        onConfirm={publish}
      />
    </>
  );
}
