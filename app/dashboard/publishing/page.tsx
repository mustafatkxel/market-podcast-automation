"use client";

import { CheckCircle2, Download, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { PublishingChannelCard } from "@/components/dashboard/publishing-channel-card";
import { publishingTargets } from "@/lib/mock-data";
import { showToast } from "@/components/ui/toast-provider";

export default function PublishingPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Publishing"
        title="Launch approved assets to YouTube, LinkedIn, website/blog, or manual export."
        description="A final checklist keeps transcript, clips, metadata, posts, media files, and platform connections visible before publishing."
        icon={Rocket}
        actions={
          <Button variant="cta" onClick={() => showToast("Launch sequence prepared")}>
            <Rocket className="h-5 w-5" /> Final Publish CTA
          </Button>
        }
      />

      <GlassCard className="p-5" gradient>
        <h2 className="text-xl font-semibold text-white">Publishing Readiness</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {["Transcript approved", "Clips approved", "YouTube description approved", "LinkedIn post approved", "Blog approved", "Media files ready", "Platform connected", "Export bundle ready"].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/7 p-3 text-sm text-slate-200">
              <CheckCircle2 className="h-4 w-4 text-emerald-100" />
              {item}
            </div>
          ))}
        </div>
      </GlassCard>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {publishingTargets.map((target) => (
          <PublishingChannelCard key={target.platform} target={target} />
        ))}
      </section>

      <GlassCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-white">Manual Export Files</h2>
            <p className="mt-1 text-sm text-slate-400">Download transcript, clips, captions, show notes, social posts, or a full bundle placeholder.</p>
          </div>
          <Button variant="secondary" onClick={() => showToast("ZIP bundle prepared")}>
            <Download className="h-4 w-4" /> Download Bundle
          </Button>
        </div>
      </GlassCard>
    </div>
  );
}
