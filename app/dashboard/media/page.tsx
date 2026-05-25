"use client";

import { Grid2X2, Library, List, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { PageHeader } from "@/components/dashboard/page-header";
import { MediaPreviewCard } from "@/components/dashboard/media-preview-card";
import { mediaAssets } from "@/lib/mock-data";

export default function MediaPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Media library"
        title="Source recordings, tracks, clips, captions, and export files."
        description="Search media assets, preview waveforms, inspect storage state, and send files back into post-production."
        icon={Library}
      />
      <div className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/7 p-3 backdrop-blur-xl md:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <Input placeholder="Search media assets" className="pl-10" />
        </div>
        <div className="flex gap-2">
          <Button variant="secondary"><Grid2X2 className="h-4 w-4" /> Grid</Button>
          <Button variant="ghost"><List className="h-4 w-4" /> List</Button>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {mediaAssets.map((asset) => (
          <MediaPreviewCard key={asset.id} asset={asset} />
        ))}
      </div>
    </div>
  );
}
