"use client";

import Link from "next/link";
import { ArrowUpRight, Layers3, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { projectStatusMeta } from "@/lib/status";
import type { Project } from "@/lib/types";

const platformLabels: Record<string, string> = {
  youtube: "YouTube",
  linkedin: "LinkedIn",
  website: "Blog",
  manual: "Export",
  x: "X",
  instagram: "Instagram",
  spotify: "Spotify",
  apple: "Apple",
  tiktok: "TikTok"
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <GlassCard interactive className="flex h-full min-h-[26rem] flex-col overflow-hidden">
      <div className="studio-dark-surface relative h-[7.5rem] min-h-[7.5rem] overflow-hidden">
        <img src={project.coverImageUrl} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/78 via-transparent to-transparent" />
        <div className="absolute left-3 top-3">
          <StatusBadge meta={projectStatusMeta[project.status]} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-3.5">
        <div className="flex items-start gap-3">
          <img src={project.logoUrl} alt="" className="h-10 w-10 rounded-xl object-cover" />
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-semibold text-white">{project.name}</h3>
            <p className="truncate text-xs text-slate-400">{project.niche}</p>
          </div>
        </div>
        <p className="mt-3 line-clamp-2 text-[0.84rem] leading-5 text-slate-300">{project.description}</p>
        <div className="mt-3 grid gap-1.5 text-[0.82rem] text-slate-400">
          <div className="flex items-center gap-2">
            <UserRound className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span>{project.hostName}</span>
          </div>
          <div className="flex items-center gap-2">
            <Layers3 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span>{project.episodeCount} episodes</span>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.targetPlatforms.map((platform) => (
            <span key={platform} className="rounded-full border border-white/10 bg-white/7 px-2 py-0.5 text-[0.68rem] text-slate-300">
              {platformLabels[platform]}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <p className="truncate text-xs text-slate-500">{project.lastActivity}</p>
          <Button variant="primary" size="sm" className="shrink-0 rounded-xl px-3 py-2 text-xs" asChild>
            <Link href={`/dashboard/projects/${project.id}`}>
              Open Studio
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
