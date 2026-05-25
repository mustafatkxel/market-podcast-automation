import { CheckCircle2, Clock3, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export function PlatformStatusBadge({ status }: { status: "Connected" | "Manual" | "Ready" | "Needs attention" }) {
  const Icon = status === "Connected" || status === "Ready" ? CheckCircle2 : status === "Manual" ? Clock3 : TriangleAlert;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
        (status === "Connected" || status === "Ready") && "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
        status === "Manual" && "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
        status === "Needs attention" && "border-amber-300/25 bg-amber-300/10 text-amber-100"
      )}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {status}
    </span>
  );
}
