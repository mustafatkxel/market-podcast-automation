"use client";

import { Clapperboard, Filter, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { PageHeader } from "@/components/dashboard/page-header";
import { ClipCard } from "@/components/dashboard/clip-card";
import { clips } from "@/lib/mock-data";
import { showToast } from "@/components/ui/toast-provider";

export default function ClipsPage() {
  return (
    <div className="grid gap-5">
      <PageHeader
        eyebrow="Short clips"
        title="AI-generated social moments ready for editorial approval."
        description="Preview, caption, retitle, approve, download, export, reject, or regenerate short clips for YouTube Shorts, LinkedIn, and Instagram Reels."
        icon={Clapperboard}
        actions={
          <Button variant="primary" onClick={() => showToast("Clip regeneration queued")}>
            <RefreshCw className="h-4 w-4" /> Regenerate Clips
          </Button>
        }
      />

      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/7 p-3 backdrop-blur-xl md:flex-row">
        <Input placeholder="Search clips, captions, or platforms" />
        <Button variant="secondary">
          <Filter className="h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {clips.map((clip) => (
          <ClipCard key={clip.id} clip={clip} />
        ))}
      </div>
    </div>
  );
}
