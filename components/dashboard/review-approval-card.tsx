"use client";

import * as React from "react";
import { Check, MessageSquare, Pencil, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { reviewStatusMeta } from "@/lib/status";
import { approveReviewItem } from "@/lib/services/mock-api";
import type { ReviewItem } from "@/lib/types";
import { showToast } from "@/components/ui/toast-provider";

export function ReviewApprovalCard({ item }: { item: ReviewItem }) {
  const [status, setStatus] = React.useState(item.status);
  const [loading, setLoading] = React.useState(false);

  async function approve() {
    setLoading(true);
    await approveReviewItem(item.id);
    setStatus("approved");
    setLoading(false);
    showToast("Asset approved");
  }

  return (
    <GlassCard className="flex h-full flex-col p-4" interactive>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100">{item.type}</p>
          <h3 className="mt-1 text-lg font-semibold text-white">{item.title}</h3>
          <p className="mt-2 text-sm text-slate-400">{item.progressLabel}</p>
        </div>
        <StatusBadge meta={reviewStatusMeta[status]} />
      </div>
      <div className="mt-4 rounded-2xl border border-white/10 bg-white/6 p-3 text-sm leading-6 text-slate-300">
        Review preview, editor controls, and reviewer comments are staged here before assets can be published.
      </div>
      <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
        <Button variant="success" size="sm" className="rounded-xl px-3" loading={loading} onClick={approve}>
          <Check className="h-3.5 w-3.5" /> Approve
        </Button>
        <Button variant="secondary" size="sm" className="rounded-xl px-3" onClick={() => showToast("Editor opened")}>
          <Pencil className="h-3.5 w-3.5" /> Edit
        </Button>
        <Button variant="ghost" size="sm" className="rounded-xl px-3" onClick={() => showToast("Comment drawer opened")}>
          <MessageSquare className="h-3.5 w-3.5" /> Comment
        </Button>
        <Button variant="ghost" size="sm" className="rounded-xl px-3" onClick={() => setStatus("changes_requested")}>
          <RotateCcw className="h-3.5 w-3.5" /> Changes
        </Button>
        <Button variant="danger" size="sm" className="col-span-2 rounded-xl px-3 sm:col-span-1" onClick={() => showToast("Asset rejected")}>
          <X className="h-3.5 w-3.5" /> Reject
        </Button>
      </div>
    </GlassCard>
  );
}
