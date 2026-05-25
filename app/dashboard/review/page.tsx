"use client";

import { CheckCircle2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { ProgressBar } from "@/components/ui/progress";
import { PageHeader } from "@/components/dashboard/page-header";
import { ReviewApprovalCard } from "@/components/dashboard/review-approval-card";
import { reviewItems } from "@/lib/mock-data";
import { showToast } from "@/components/ui/toast-provider";

export default function ReviewPage() {
  return (
    <div className="grid gap-5">
      <PageHeader
        eyebrow="Human review"
        title="Nothing publishes until an editor approves the asset."
        description="Review transcripts, clips, platform posts, blog articles, and YouTube metadata before the final episode publish gate opens."
        icon={ShieldCheck}
        actions={
          <Button variant="success" onClick={() => showToast("Episode approved for publishing")}>
            <CheckCircle2 className="h-4 w-4" /> Approve Episode for Publishing
          </Button>
        }
      />

      <section className="grid gap-5 2xl:grid-cols-[1fr_20rem]">
        <div>
          <h2 className="mb-4 text-xl font-semibold text-white">Review Inbox</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {reviewItems.map((item) => (
              <ReviewApprovalCard key={item.id} item={item} />
            ))}
          </div>
        </div>
        <GlassCard className="p-5" gradient>
          <h2 className="text-xl font-semibold text-white">Approval Progress</h2>
          <div className="mt-5 grid gap-4">
            {[
              ["Transcript", 100],
              ["Clips", 60],
              ["Blog", 35],
              ["LinkedIn", 100],
              ["YouTube", 45]
            ].map(([label, value]) => (
              <div key={label as string}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-300">{label}</span>
                  <span className="text-white">{value}%</span>
                </div>
                <ProgressBar value={value as number} tone={(value as number) === 100 ? "emerald" : "amber"} />
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-amber-300/20 bg-amber-300/10 p-3 text-sm leading-6 text-amber-50">
            Publishing remains locked until every required asset is approved.
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
