"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CalendarDays, Mic2, Plus, Radio, Sparkles, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { EpisodeCard } from "@/components/dashboard/episode-card";
import { BrandAssetUploader } from "@/components/dashboard/brand-asset-uploader";
import { PlatformStatusBadge } from "@/components/dashboard/platform-status-badge";
import { episodes, projects } from "@/lib/mock-data";

const tabs = ["Overview", "Episodes", "Brand Kit", "Platforms", "Settings"];

export default function ProjectDetailPage() {
  const params = useParams<{ projectId: string }>();
  const project = projects.find((item) => item.id === params.projectId) ?? projects[0];
  const projectEpisodes = episodes.filter((episode) => episode.projectId === project.id);
  const [tab, setTab] = React.useState("Overview");

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Project studio"
        title={project.name}
        description={project.description}
        icon={Mic2}
        actions={
          <>
            <Button variant="primary" asChild>
              <Link href="/dashboard/episodes/new">
                <Plus className="h-4 w-4" /> Create Episode
              </Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link href="/dashboard/planning">
                <Sparkles className="h-4 w-4" /> Generate Planning
              </Link>
            </Button>
          </>
        }
      />

      <GlassCard className="overflow-hidden">
        <div className="studio-dark-surface relative min-h-72">
          <img src={project.coverImageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/50 to-transparent" />
          <div className="relative grid gap-5 p-5 md:grid-cols-[1fr_20rem] md:p-7">
            <div className="max-w-2xl">
              <img src={project.logoUrl} alt="" className="h-20 w-20 rounded-3xl border border-white/10" />
              <h2 className="mt-5 text-3xl font-bold text-white">{project.name}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">{project.hostBio}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button variant="secondary" asChild>
                  <Link href="/dashboard/scheduling">
                    <CalendarDays className="h-4 w-4" /> Schedule Guest
                  </Link>
                </Button>
                <Button variant="secondary" asChild>
                  <Link href="/dashboard/recording">
                    <Radio className="h-4 w-4" /> Open Recording Studio
                  </Link>
                </Button>
                <Button variant="secondary" asChild>
                  <Link href="/dashboard/uploads">
                    <UploadCloud className="h-4 w-4" /> Upload Media
                  </Link>
                </Button>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/30 p-4 backdrop-blur">
              <p className="text-sm font-semibold text-white">Project Health</p>
              <div className="mt-4 grid gap-3">
                {[
                  ["Brand kit", "Complete", "Connected"],
                  ["Cal.com", "Connected", "Connected"],
                  ["LiveKit", "Ready", "Ready"],
                  ["Review gate", "Active", "Manual"]
                ].map(([label, value, status]) => (
                  <div key={label} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/7 p-3">
                    <div>
                      <p className="text-sm text-slate-300">{label}</p>
                      <p className="text-xs text-slate-500">{value}</p>
                    </div>
                    <PlatformStatusBadge status={status as "Connected" | "Manual" | "Ready"} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="flex gap-2 overflow-x-auto rounded-3xl border border-white/10 bg-white/7 p-2">
        {tabs.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={`shrink-0 rounded-2xl px-4 py-2 text-sm font-semibold transition ${tab === item ? "bg-white text-slate-950" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
          >
            {item}
          </button>
        ))}
      </div>

      {tab === "Overview" ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
          <div>
            <h2 className="mb-4 text-2xl font-semibold text-white">Recent Episodes</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {projectEpisodes.map((episode) => (
                <EpisodeCard key={episode.id} episode={episode} />
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            <BrandAssetUploader color={project.brandColor} />
            <GlassCard className="p-4">
              <h3 className="font-semibold text-white">AI Content Performance</h3>
              <div className="mt-4 grid gap-3 text-sm">
                <div className="flex justify-between"><span className="text-slate-400">Clips approved</span><span className="text-white">38</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Posts published</span><span className="text-white">21</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Blog exports</span><span className="text-white">12</span></div>
              </div>
            </GlassCard>
          </div>
        </div>
      ) : (
        <GlassCard className="p-6">
          <h2 className="text-2xl font-semibold text-white">{tab}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            {tab === "Episodes" && "Episode pipeline cards, filters, and production state are organized here for this project."}
            {tab === "Brand Kit" && "Logo, cover art, color, host voice, and reusable prompt defaults live here."}
            {tab === "Platforms" && "YouTube, LinkedIn, website/blog, and manual export preferences are configured here."}
            {tab === "Settings" && "Project-level naming, visibility, archival, and workspace defaults live here."}
          </p>
        </GlassCard>
      )}
    </div>
  );
}
