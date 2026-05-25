import {
  AlertTriangle,
  CheckCircle2,
  Circle,
  Clock3,
  Radio,
  Rocket,
  Sparkles,
  UploadCloud
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toneClasses, type StatusMeta } from "@/lib/status";

const iconMap = {
  circle: Circle,
  clock: Clock3,
  sparkles: Sparkles,
  check: CheckCircle2,
  alert: AlertTriangle,
  radio: Radio,
  upload: UploadCloud,
  rocket: Rocket
};

interface StatusBadgeProps {
  meta: StatusMeta;
  className?: string;
}

export function StatusBadge({ meta, className }: StatusBadgeProps) {
  const Icon = iconMap[meta.icon];
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold leading-none",
        toneClasses[meta.tone],
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="truncate">{meta.label}</span>
    </span>
  );
}
