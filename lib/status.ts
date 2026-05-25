import type { EpisodeStatus, ProcessingStatus, ProjectStatus, PublishingStatus, ReviewStatus } from "@/lib/types";

export type StatusTone = "slate" | "cyan" | "violet" | "emerald" | "amber" | "rose" | "blue" | "pink";

export interface StatusMeta {
  label: string;
  tone: StatusTone;
  icon: "circle" | "clock" | "sparkles" | "check" | "alert" | "radio" | "upload" | "rocket";
}

export const projectStatusMeta: Record<ProjectStatus, StatusMeta> = {
  draft: { label: "Draft", tone: "slate", icon: "circle" },
  active: { label: "Active", tone: "emerald", icon: "check" },
  archived: { label: "Archived", tone: "slate", icon: "circle" }
};

export const episodeStatusMeta: Record<EpisodeStatus, StatusMeta> = {
  draft: { label: "Draft", tone: "slate", icon: "circle" },
  planning: { label: "Planning", tone: "violet", icon: "sparkles" },
  scheduled: { label: "Scheduled", tone: "cyan", icon: "clock" },
  recording_ready: { label: "Recording ready", tone: "blue", icon: "radio" },
  recorded: { label: "Recorded", tone: "emerald", icon: "check" },
  uploaded: { label: "Uploaded", tone: "cyan", icon: "upload" },
  processing: { label: "AI processing", tone: "pink", icon: "sparkles" },
  needs_review: { label: "Needs review", tone: "amber", icon: "alert" },
  approved: { label: "Approved", tone: "emerald", icon: "check" },
  publishing: { label: "Publishing", tone: "blue", icon: "rocket" },
  published: { label: "Published", tone: "emerald", icon: "rocket" },
  failed: { label: "Failed", tone: "rose", icon: "alert" }
};

export const processingStatusMeta: Record<ProcessingStatus, StatusMeta> = {
  pending: { label: "Pending", tone: "slate", icon: "clock" },
  processing: { label: "Processing", tone: "pink", icon: "sparkles" },
  complete: { label: "Complete", tone: "emerald", icon: "check" },
  failed: { label: "Failed", tone: "rose", icon: "alert" }
};

export const reviewStatusMeta: Record<ReviewStatus, StatusMeta> = {
  not_started: { label: "Not started", tone: "slate", icon: "circle" },
  needs_review: { label: "Needs review", tone: "amber", icon: "alert" },
  changes_requested: { label: "Changes requested", tone: "rose", icon: "alert" },
  approved: { label: "Approved", tone: "emerald", icon: "check" }
};

export const publishingStatusMeta: Record<PublishingStatus, StatusMeta> = {
  not_ready: { label: "Not ready", tone: "slate", icon: "circle" },
  ready: { label: "Ready", tone: "cyan", icon: "check" },
  publishing: { label: "Publishing", tone: "blue", icon: "rocket" },
  published: { label: "Published", tone: "emerald", icon: "rocket" },
  failed: { label: "Failed", tone: "rose", icon: "alert" }
};

export const toneClasses: Record<StatusTone, string> = {
  slate: "border-white/10 bg-white/7 text-slate-300",
  cyan: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
  violet: "border-violet-300/25 bg-violet-300/10 text-violet-100",
  emerald: "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
  amber: "border-amber-300/25 bg-amber-300/10 text-amber-100",
  rose: "border-rose-300/25 bg-rose-300/10 text-rose-100",
  blue: "border-blue-300/25 bg-blue-300/10 text-blue-100",
  pink: "border-pink-300/25 bg-pink-300/10 text-pink-100"
};
