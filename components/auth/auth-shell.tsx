import { Mic2, Radio, Sparkles, UploadCloud } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

export function AuthShell({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  const stages = [
    { icon: Radio, label: "Record" },
    { icon: UploadCloud, label: "Store" },
    { icon: Sparkles, label: "Generate" },
    { icon: Mic2, label: "Publish" }
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="studio-bg" />
      <div className="mx-auto grid min-h-screen max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <section className="flex min-h-[44rem] flex-col justify-between rounded-3xl border border-white/10 bg-white/7 p-6 backdrop-blur-2xl lg:p-8">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 via-fuchsia-400 to-emerald-300 text-slate-950">
              <Mic2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-lg font-bold">PodCoast AI</p>
              <p className="text-sm text-slate-400">Podcast-to-content automation</p>
            </div>
          </div>

          <div className="my-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100">{eyebrow}</p>
            <h1 className="mt-5 text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-300">{description}</p>
          </div>

          <div className="grid gap-4">
            <GlassCard className="relative overflow-hidden p-5" gradient>
              <div className="absolute right-8 top-7 h-28 w-28 rounded-full bg-cyan-300/20 blur-3xl" />
              <div className="relative grid gap-3 sm:grid-cols-4">
                {stages.map((stage, index) => {
                  const Icon = stage.icon;
                  return (
                    <div key={stage.label} className="rounded-2xl border border-white/10 bg-black/18 p-4">
                      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-cyan-100">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <p className="mt-3 text-sm font-semibold text-white">{stage.label}</p>
                      <p className="mt-1 text-xs text-slate-500">0{index + 1}</p>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/7 p-4">
                <p className="text-2xl font-bold">1 episode</p>
                <p className="mt-1 text-sm text-slate-400">Feeds every marketing channel</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/7 p-4">
                <p className="text-2xl font-bold">Human gate</p>
                <p className="mt-1 text-sm text-slate-400">Review before publish</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/7 p-4">
                <p className="text-2xl font-bold">Studio stack</p>
                <p className="mt-1 text-sm text-slate-400">Cal.com, LiveKit, R2/S3</p>
              </div>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center">
          <GlassCard className="w-full max-w-xl p-5 sm:p-7" elevated>
            {children}
          </GlassCard>
        </section>
      </div>
    </main>
  );
}
