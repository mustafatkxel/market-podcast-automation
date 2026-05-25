"use client";

import * as React from "react";
import { FileText, Pause, Play, RefreshCw, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { ProgressBar } from "@/components/ui/progress";
import { StatusBadge } from "@/components/ui/status-badge";
import { PageHeader } from "@/components/dashboard/page-header";
import { TranscriptEditor } from "@/components/dashboard/transcript-editor";
import { AIContentCard } from "@/components/dashboard/ai-content-card";
import { aiOutputs, episodes } from "@/lib/mock-data";
import { processingStatusMeta } from "@/lib/status";
import type { ProcessingStatus } from "@/lib/types";
import { showToast } from "@/components/ui/toast-provider";

const stages: { label: string; status: ProcessingStatus; duration: string }[] = [
  { label: "Media uploaded", status: "complete", duration: "00:12" },
  { label: "Transcription", status: "complete", duration: "04:08" },
  { label: "Speaker detection", status: "complete", duration: "01:16" },
  { label: "Silence removal", status: "complete", duration: "02:04" },
  { label: "Captions", status: "processing", duration: "01:42" },
  { label: "Title generation", status: "complete", duration: "00:36" },
  { label: "Show notes", status: "complete", duration: "01:11" },
  { label: "YouTube description", status: "complete", duration: "00:44" },
  { label: "LinkedIn post", status: "complete", duration: "00:38" },
  { label: "Short clips", status: "processing", duration: "06:20" },
  { label: "Blog/article", status: "pending", duration: "--" }
];

const tabs = ["Transcript", "Captions", "Show Notes", "Titles", "YouTube Description", "LinkedIn Post", "Blog Article", "Clips"];

export default function PostProductionPage() {
  const [activeTab, setActiveTab] = React.useState("Transcript");
  const output = aiOutputs[0];

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="AI post-production"
        title="Watch the AI pipeline transform recordings into marketing assets."
        description="Transcription, speaker detection, captions, titles, notes, platform posts, articles, and short clips move through visible stages."
        icon={Sparkles}
        actions={
          <>
            <Button variant="primary" onClick={() => showToast("Post-production started")}>
              <Play className="h-4 w-4" /> Start Processing
            </Button>
            <Button variant="secondary" onClick={() => showToast("Queue paused")}>
              <Pause className="h-4 w-4" /> Pause
            </Button>
          </>
        }
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {episodes.slice(0, 3).map((episode) => (
          <GlassCard key={episode.id} className="p-4" interactive>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-white">{episode.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{episode.duration ?? "Queued"}</p>
              </div>
              <StatusBadge meta={processingStatusMeta[episode.postProductionStatus]} />
            </div>
            <ProgressBar className="mt-4" value={episode.progress} tone={episode.postProductionStatus === "processing" ? "pink" : "cyan"} />
          </GlassCard>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[24rem_1fr]">
        <GlassCard className="p-5">
          <h2 className="text-xl font-semibold text-white">Episode Processing Detail</h2>
          <div className="mt-5 grid gap-3">
            {stages.map((stage) => (
              <div key={stage.label} className="rounded-2xl border border-white/10 bg-white/6 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">{stage.label}</p>
                    <p className="mt-1 text-xs text-slate-500">{stage.duration}</p>
                  </div>
                  <StatusBadge meta={processingStatusMeta[stage.status]} />
                </div>
                {stage.status === "failed" ? (
                  <Button className="mt-3" variant="danger" size="sm">
                    <RefreshCw className="h-3.5 w-3.5" /> Retry
                  </Button>
                ) : null}
              </div>
            ))}
          </div>
          <Button className="mt-5" variant="success" onClick={() => showToast("Episode sent to review")}>
            <Send className="h-4 w-4" /> Send to Review
          </Button>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex gap-2 overflow-x-auto border-b border-white/10 pb-3">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 rounded-2xl px-3 py-2 text-sm font-semibold transition ${activeTab === tab ? "bg-white text-slate-950" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="mt-5">
            {activeTab === "Transcript" ? <TranscriptEditor lines={output.transcript} /> : null}
            {activeTab === "Captions" ? <AIContentCard title="Caption Pass" content="Captions are being aligned to speaker turns and short clip boundaries." accent="amber" /> : null}
            {activeTab === "Show Notes" ? (
              <div className="grid gap-3">
                {output.showNotes.map((note) => (
                  <div key={note} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 p-3 text-sm text-slate-200">
                    <FileText className="h-4 w-4 text-cyan-100" /> {note}
                  </div>
                ))}
              </div>
            ) : null}
            {activeTab === "Titles" ? (
              <div className="grid gap-3">
                {output.titleOptions.map((title) => (
                  <AIContentCard key={title} title={title} content="AI title option with strong positioning and clear episode promise." accent="cyan" />
                ))}
              </div>
            ) : null}
            {activeTab === "YouTube Description" ? <AIContentCard title="YouTube Description" content={output.youtubeDescription} accent="pink" /> : null}
            {activeTab === "LinkedIn Post" ? <AIContentCard title="LinkedIn Post" content={output.linkedinPost} accent="emerald" /> : null}
            {activeTab === "Blog Article" ? <AIContentCard title="Blog Article" content={output.blogArticle} accent="amber" /> : null}
            {activeTab === "Clips" ? <AIContentCard title="Short Clip Suggestions" content={output.shortClips.join(", ")} accent="cyan" /> : null}
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
