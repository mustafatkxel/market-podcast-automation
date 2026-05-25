"use client";

import { useParams } from "next/navigation";
import { Captions, FileText, Play, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { TranscriptEditor } from "@/components/dashboard/transcript-editor";
import { aiOutputs, episodes } from "@/lib/mock-data";
import { showToast } from "@/components/ui/toast-provider";

export default function TranscriptReviewPage() {
  const params = useParams<{ episodeId: string }>();
  const episode = episodes.find((item) => item.id === params.episodeId) ?? episodes[0];
  const output = aiOutputs.find((item) => item.episodeId === episode.id) ?? aiOutputs[0];

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Transcript review"
        title={episode.title}
        description="Review speaker labels, edit transcript rows, highlight quotes, create clips, and approve the transcript before publishing."
        icon={FileText}
        actions={
          <Button variant="primary" onClick={() => showToast("Transcript approved")}>
            <Captions className="h-4 w-4" /> Approve Transcript
          </Button>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[20rem_1fr]">
        <GlassCard className="sticky top-28 h-fit p-4">
          <div className="studio-dark-surface studio-video-surface relative aspect-video overflow-hidden rounded-3xl border border-white/10">
            <button className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-slate-950" aria-label="Play episode preview">
              <Play className="ml-1 h-5 w-5 fill-current" />
            </button>
          </div>
          <div className="mt-4 grid gap-3 text-sm">
            {output.speakerLabels.map((speaker) => (
              <div key={speaker} className="rounded-2xl border border-white/10 bg-white/7 p-3 text-slate-200">{speaker}</div>
            ))}
          </div>
          <Button className="mt-4 w-full" variant="secondary" onClick={() => showToast("Clip created from selected transcript")}>
            <Scissors className="h-4 w-4" /> Create Clip
          </Button>
        </GlassCard>
        <TranscriptEditor lines={output.transcript} />
      </section>
    </div>
  );
}
