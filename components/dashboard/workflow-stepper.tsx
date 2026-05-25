import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  CheckSquare,
  CheckCircle2,
  Circle,
  FileText,
  FolderPlus,
  Radio,
  Rocket,
  Sparkles,
  WandSparkles
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";

interface WorkflowStep {
  label: string;
  status: "complete" | "active" | "pending";
  icon: LucideIcon;
}

const defaultSteps: WorkflowStep[] = [
  { label: "Create Project", status: "complete", icon: FolderPlus },
  { label: "Plan", status: "complete", icon: WandSparkles },
  { label: "Schedule", status: "complete", icon: CalendarDays },
  { label: "Record / Upload", status: "complete", icon: Radio },
  { label: "Transcribe", status: "complete", icon: FileText },
  { label: "Generate Assets", status: "active", icon: Sparkles },
  { label: "Review", status: "active", icon: CheckSquare },
  { label: "Publish", status: "pending", icon: Rocket },
  { label: "Track", status: "pending", icon: BarChart3 }
];

export function ProgressStepper({ steps = defaultSteps, compact }: { steps?: WorkflowStep[]; compact?: boolean }) {
  return (
    <div className={cn("grid gap-3", compact ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 md:grid-cols-3 xl:grid-cols-9")}>
      {steps.map((step, index) => {
        const Icon = step.icon;
        return (
          <div
            key={step.label}
            className={cn(
              "relative rounded-2xl border p-3 transition",
              step.status === "complete" && "border-emerald-300/20 bg-emerald-300/8",
              step.status === "active" && "border-cyan-300/30 bg-cyan-300/10 shadow-[0_0_36px_rgba(34,211,238,0.12)]",
              step.status === "pending" && "border-white/10 bg-white/6"
            )}
          >
            <div
              className={cn(
                "grid h-10 w-10 place-items-center rounded-2xl",
                step.status === "complete" && "bg-emerald-300/15 text-emerald-100",
                step.status === "active" && "bg-cyan-300/15 text-cyan-100",
                step.status === "pending" && "bg-white/8 text-slate-400"
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
            <p className="mt-3 text-sm font-semibold leading-tight text-white">{step.label}</p>
            <p className="mt-1 text-xs capitalize text-slate-500">{step.status}</p>
            {!compact && index < steps.length - 1 ? (
              <span className="absolute -right-3 top-8 hidden h-px w-6 bg-white/15 xl:block" />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

const productionSteps = [
  {
    number: 1,
    label: "Planning",
    description: "Research, topics, script & agenda",
    status: "Completed",
    tone: "emerald"
  },
  {
    number: 2,
    label: "Scheduling",
    description: "Book guests, set recording time",
    status: "Completed",
    tone: "emerald"
  },
  {
    number: 3,
    label: "Recording",
    description: "Record episode with hosts & guests",
    status: "In Progress",
    tone: "violet"
  },
  {
    number: 4,
    label: "Post-Production",
    description: "Editing, transcript, enhancements",
    status: "Pending",
    tone: "blue"
  },
  {
    number: 5,
    label: "Publishing",
    description: "Distribute across platforms",
    status: "Pending",
    tone: "rose"
  }
] as const;

const pipelineToneClasses = {
  emerald: {
    card: "border-emerald-300/25 bg-emerald-300/8",
    number: "bg-emerald-300/15 text-emerald-100",
    connector: "border-emerald-300/50",
    status: "text-emerald-100",
    icon: CheckCircle2
  },
  violet: {
    card: "border-violet-300/35 bg-violet-300/10 shadow-[0_0_38px_rgba(167,139,250,0.16)]",
    number: "bg-violet-300/18 text-violet-100",
    connector: "border-violet-300/60",
    status: "text-violet-100",
    icon: Circle
  },
  blue: {
    card: "border-blue-300/25 bg-blue-300/8",
    number: "bg-blue-300/15 text-blue-100",
    connector: "border-blue-300/35",
    status: "text-slate-400",
    icon: Circle
  },
  rose: {
    card: "border-rose-300/20 bg-rose-300/7",
    number: "bg-rose-300/12 text-rose-100",
    connector: "border-rose-300/30",
    status: "text-slate-400",
    icon: Circle
  }
};

export function EpisodePipeline() {
  return (
    <GlassCard className="p-4 sm:p-5" gradient>
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Production Pipeline</h2>
          <p className="mt-1 text-sm text-slate-400">Follow the episode from planning to publishing.</p>
        </div>
        <Link
          href="/dashboard/post-production"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-violet-100 transition hover:text-cyan-100"
        >
          View Full Pipeline
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        {productionSteps.map((step, index) => {
          const tone = pipelineToneClasses[step.tone];
          const StatusIcon = tone.icon;
          return (
            <div
              key={step.label}
              className={cn("relative rounded-2xl border p-4 transition hover:-translate-y-0.5", tone.card)}
            >
              {index < productionSteps.length - 1 ? (
                <div className="absolute left-[calc(100%+0.25rem)] top-1/2 z-10 hidden w-4 -translate-y-1/2 items-center lg:flex">
                  <span className={cn("h-px flex-1 border-t border-dashed", tone.connector)} />
                  <span className={cn("h-2 w-2 rounded-full border", tone.connector)} />
                </div>
              ) : null}
              <div className="mb-4 flex items-center gap-3">
                <span className={cn("grid h-7 w-7 place-items-center rounded-full text-sm font-bold", tone.number)}>
                  {step.number}
                </span>
                <h3 className="text-sm font-semibold text-white">{step.label}</h3>
              </div>
              <p className="min-h-10 text-xs leading-5 text-slate-400">{step.description}</p>
              <div className={cn("mt-4 inline-flex items-center gap-2 text-xs font-semibold", tone.status)}>
                <StatusIcon className={cn("h-3.5 w-3.5", step.status === "In Progress" && "fill-current")} aria-hidden="true" />
                {step.status}
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
