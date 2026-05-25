"use client";

import Link from "next/link";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Copy,
  UserRound
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { ProgressBar } from "@/components/ui/progress";
import { StatusBadge } from "@/components/ui/status-badge";
import { showToast } from "@/components/ui/toast-provider";
import { episodeStatusMeta } from "@/lib/status";
import type { Episode } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";

export function EpisodeCard({ episode }: { episode: Episode }) {
  return (
    <GlassCard interactive className="group relative flex h-full min-h-[18rem] flex-col overflow-hidden p-0">
      <div className="pointer-events-none absolute -right-20 -top-24 h-52 w-52 rounded-full bg-cyan-300/12 blur-3xl transition group-hover:bg-cyan-300/18" />
      <div className="pointer-events-none absolute -bottom-20 left-1/4 h-44 w-44 rounded-full bg-fuchsia-300/10 blur-3xl" />

      <div className="relative flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-4">
          <StatusBadge meta={episodeStatusMeta[episode.status]} />
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button
                type="button"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/7 px-3 py-1.5 text-xs font-semibold text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-cyan-300/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-300/50"
                aria-label={`Actions for ${episode.title}`}
              >
                Manage
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content align="end" className="glass-strong z-50 min-w-52 rounded-3xl p-2 text-white">
                <DropdownMenu.Item asChild>
                  <Link
                    href={`/dashboard/transcript/${episode.id}`}
                    className="flex cursor-pointer items-center gap-2 rounded-2xl px-3 py-2 text-sm outline-none transition hover:bg-white/10"
                  >
                    <ArrowUpRight className="h-4 w-4 text-cyan-100" aria-hidden="true" />
                    Open workspace
                  </Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item
                  className="flex cursor-pointer items-center gap-2 rounded-2xl px-3 py-2 text-sm outline-none transition hover:bg-white/10"
                  onSelect={() => showToast("Episode link copied")}
                >
                  <Copy className="h-4 w-4 text-slate-300" aria-hidden="true" />
                  Copy episode link
                </DropdownMenu.Item>
                <DropdownMenu.Item
                  className="flex cursor-pointer items-center gap-2 rounded-2xl px-3 py-2 text-sm outline-none transition hover:bg-white/10"
                  onSelect={() => showToast("Episode marked ready for review")}
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-200" aria-hidden="true" />
                  Mark ready
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>

        <Link href={`/dashboard/transcript/${episode.id}`} className="mt-5 block">
          <h3 className="line-clamp-2 text-xl font-semibold leading-tight text-white transition hover:text-cyan-100">
            {episode.title}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-6 text-slate-400">{episode.topic}</p>

        <div className="mt-5 grid gap-2 text-sm text-slate-300 sm:grid-cols-2 xl:grid-cols-3">
          {episode.guestName ? (
            <div className="min-w-0 rounded-2xl border border-white/10 bg-white/7 px-3 py-2">
              <div className="flex items-center gap-2">
                <UserRound className="h-4 w-4 shrink-0 text-cyan-200/70" aria-hidden="true" />
                <span className="truncate">{episode.guestName}</span>
              </div>
            </div>
          ) : null}
          {episode.scheduledAt ? (
            <div className="min-w-0 rounded-2xl border border-white/10 bg-white/7 px-3 py-2">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 shrink-0 text-cyan-200/70" aria-hidden="true" />
                <span className="truncate">{formatDateTime(episode.scheduledAt)}</span>
              </div>
            </div>
          ) : null}
          {episode.duration ? (
            <div className="min-w-0 rounded-2xl border border-white/10 bg-white/7 px-3 py-2">
              <div className="flex items-center gap-2">
                <Clock3 className="h-4 w-4 shrink-0 text-cyan-200/70" aria-hidden="true" />
                <span className="truncate">{episode.duration}</span>
              </div>
            </div>
          ) : null}
        </div>

        <div className="mt-auto pt-5">
          <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
            <span>Pipeline</span>
            <span>{episode.progress}%</span>
          </div>
          <ProgressBar value={episode.progress} tone={episode.status === "needs_review" ? "amber" : "cyan"} />
        </div>
      </div>
    </GlassCard>
  );
}
