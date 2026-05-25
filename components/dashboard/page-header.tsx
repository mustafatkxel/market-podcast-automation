import type { LucideIcon } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  icon?: LucideIcon;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({ eyebrow, title, description, icon: Icon, actions, className }: PageHeaderProps) {
  return (
    <GlassCard className={cn("relative overflow-hidden p-4 sm:p-5", className)} elevated>
      <div className="absolute right-8 top-4 h-24 w-24 rounded-full bg-cyan-300/12 blur-3xl" />
      <div className="absolute bottom-0 left-1/2 h-20 w-36 rounded-full bg-fuchsia-300/10 blur-3xl" />
      <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          {eyebrow ? (
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-cyan-100">
              {Icon ? <Icon className="h-3.5 w-3.5" aria-hidden="true" /> : null}
              {eyebrow}
            </div>
          ) : null}
          <h1 className="max-w-4xl text-balance text-2xl font-bold leading-tight text-white sm:text-3xl">{title}</h1>
          <p className="mt-2.5 max-w-3xl text-sm leading-6 text-slate-300">{description}</p>
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
      </div>
    </GlassCard>
  );
}
