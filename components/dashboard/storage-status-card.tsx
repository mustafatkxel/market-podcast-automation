import { CheckCircle2, Cloud, HardDriveUpload, ShieldCheck } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { ProgressBar } from "@/components/ui/progress";

export function StorageStatusCard({ progress = 100, label = "Stored in Cloudflare R2" }: { progress?: number; label?: string }) {
  const uploaded = progress >= 100;

  return (
    <GlassCard className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-white">Storage Status</h3>
          <p className="mt-1 text-sm text-slate-400">{label}</p>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-300/10 text-emerald-100">
          <Cloud className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      <ProgressBar value={progress} tone="emerald" className="mt-4" />
      <div className="mt-4 grid gap-2 text-sm text-slate-300">
        <div className="flex items-center gap-2">
          <CheckCircle2 className={uploaded ? "h-4 w-4 text-emerald-100" : "h-4 w-4 text-cyan-100"} aria-hidden="true" />
          {uploaded ? "Object uploaded" : "Upload target prepared"}
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-cyan-100" aria-hidden="true" />
          Access policy ready
        </div>
        <div className="flex items-center gap-2">
          <HardDriveUpload className="h-4 w-4 text-amber-100" aria-hidden="true" />
          Post-production queue linked
        </div>
      </div>
    </GlassCard>
  );
}
