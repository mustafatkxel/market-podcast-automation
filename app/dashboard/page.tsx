"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Clapperboard,
  Edit3,
  FileCheck2,
  FileVideo2,
  HardDrive,
  Headphones,
  Link2,
  Radio,
  Sparkles,
  UploadCloud,
  UsersRound,
  WandSparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { EpisodePipeline } from "@/components/dashboard/workflow-stepper";
import { StatCard } from "@/components/dashboard/stat-card";
import { EpisodeCard } from "@/components/dashboard/episode-card";
import { TimelineActivity } from "@/components/dashboard/timeline-activity";
import { activities, dashboardStats, episodes, projects } from "@/lib/mock-data";
import { showToast } from "@/components/ui/toast-provider";
import { formatDateTime } from "@/lib/utils";
import type { Episode, Project } from "@/lib/types";

const statIcons = [FileCheck2, BarChart3, Clapperboard, Sparkles, Link2, HardDrive];
const statTones = ["cyan", "emerald", "pink", "amber", "violet", "cyan"] as const;

function StudioProjectBanner({ project, nextEpisode }: { project: Project; nextEpisode: Episode }) {
  const bannerStats = [
    { label: "Episodes", value: project.episodeCount, icon: FileVideo2 },
    { label: "Total Listens", value: "68.4K", icon: Headphones },
    { label: "Assets", value: "152", icon: CalendarDays },
    { label: "Team Members", value: "12", icon: UsersRound }
  ];
  const team = ["MC", "EB", "MR", "IO"];

  return (
    <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/7 p-3 shadow-[0_22px_70px_rgba(15,23,42,0.1)] backdrop-blur-2xl lg:p-4">
      <div className="grid gap-4 xl:grid-cols-[9.25rem_minmax(0,1fr)_minmax(26rem,0.95fr)]">
        <div className="studio-dark-surface relative aspect-square overflow-hidden rounded-2xl border border-white/10">
          <img src={project.coverImageUrl} alt="" className="h-full w-full object-cover" />
          <button
            type="button"
            aria-label="Edit project cover"
            className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-black/30 text-white backdrop-blur transition hover:scale-105"
            onClick={() => showToast("Brand cover editor opened")}
          >
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="min-w-0 self-center py-1 xl:py-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold leading-tight text-white sm:text-2xl">{project.name}</h1>
            <button
              type="button"
              aria-label="Edit project"
              className="grid h-7 w-7 place-items-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-cyan-100"
              onClick={() => showToast("Project settings opened")}
            >
              <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full border border-violet-300/20 bg-violet-300/10 px-3 py-1 text-xs font-semibold text-violet-100">
              {project.niche}
            </span>
            <span className="rounded-full border border-white/10 bg-white/7 px-3 py-1 text-xs font-semibold text-slate-300">
              Weekly Show
            </span>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400">{project.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="flex -space-x-2">
              {team.map((initial) => (
                <span
                  key={initial}
                  className="grid h-8 w-8 place-items-center rounded-full border-2 border-[var(--background)] bg-gradient-to-br from-cyan-200 via-fuchsia-200 to-emerald-200 text-xs font-bold text-slate-950"
                >
                  {initial}
                </span>
              ))}
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[var(--background)] bg-white text-xs font-bold text-slate-500">
                +3
              </span>
            </div>
            <Button variant="secondary" size="sm" asChild>
              <Link href={`/dashboard/projects/${project.id}`}>
                View Project
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid min-w-0 gap-3 self-stretch">
          <div className="grid gap-2 sm:grid-cols-4">
            {bannerStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/7 p-3">
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-xl bg-violet-300/10 text-violet-100">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-base font-bold leading-none text-white">{stat.value}</p>
                      <p className="mt-1 truncate text-[0.68rem] text-slate-500">{stat.label}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/7 p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-white">Next Episode</h2>
              <span className="rounded-full bg-emerald-300/10 px-2.5 py-1 text-xs font-semibold text-emerald-100">
                Ready
              </span>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-violet-300/10 text-violet-100">
                  <CalendarDays className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">{nextEpisode.title}</p>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    Recording scheduled on {nextEpisode.scheduledAt ? formatDateTime(nextEpisode.scheduledAt) : "draft"}
                  </p>
                </div>
              </div>
              <Button variant="primary" size="sm" className="shrink-0 rounded-xl px-3" asChild>
                <Link href={`/dashboard/transcript/${nextEpisode.id}`}>Open Episode</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DashboardPage() {
  const activeProject = projects[0];
  const activeEpisodes = episodes.slice(0, 6);

  return (
    <div className="grid gap-6">
      <StudioProjectBanner project={activeProject} nextEpisode={activeEpisodes[0]} />

      <EpisodePipeline />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {dashboardStats.map((stat, index) => (
          <StatCard key={stat.label} {...stat} icon={statIcons[index]} tone={statTones[index]} />
        ))}
      </section>

      <section className="grid gap-6">
        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold text-white">Active Episodes</h2>
              <p className="mt-1 text-sm text-slate-400">Planning, scheduled, processing, review, and publishing states.</p>
            </div>
            <Button variant="pill" size="sm" asChild>
              <Link href="/dashboard/projects/project-signal">View project</Link>
            </Button>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {activeEpisodes.map((episode) => (
              <EpisodeCard key={episode.id} episode={episode} />
            ))}
          </div>
        </div>

        <GlassCard className="p-5" gradient>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-white">Quick Actions</h2>
              <p className="mt-1 text-sm text-slate-400">High-frequency moves for the current production cycle.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
            {[
              { label: "Generate topic ideas", icon: WandSparkles },
              { label: "Schedule guest", icon: Radio },
              { label: "Start recording", icon: Radio },
              { label: "Upload file", icon: UploadCloud },
              { label: "Review content", icon: FileCheck2 },
              { label: "Export assets", icon: Link2 }
            ].map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => showToast(action.label)}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/7 p-3 text-left text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-cyan-300/8 focus:outline-none focus:ring-2 focus:ring-cyan-300/40"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/8 text-cyan-100">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {action.label}
                </button>
              );
            })}
          </div>
        </GlassCard>
      </section>

      <TimelineActivity items={activities} />
    </div>
  );
}
