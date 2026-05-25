"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, Radio, Save, Sparkles, UploadCloud, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { GlassCard } from "@/components/ui/glass-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { ProgressStepper } from "@/components/dashboard/workflow-stepper";
import { AIContentCard } from "@/components/dashboard/ai-content-card";
import { generateTopicIdeas } from "@/lib/services/mock-api";
import type { TopicIdea } from "@/lib/types";
import { showToast } from "@/components/ui/toast-provider";

export default function CreateEpisodePage() {
  const [step, setStep] = React.useState(1);
  const [loading, setLoading] = React.useState(false);
  const [ideas, setIdeas] = React.useState<TopicIdea[]>([]);

  async function generate() {
    setLoading(true);
    setIdeas(await generateTopicIdeas());
    setLoading(false);
    showToast("Topic ideas generated");
  }

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Create episode"
        title="Move one idea into the full podcast-to-marketing pipeline."
        description="Capture the episode intent, generate planning materials, choose schedule/record/upload, and confirm the production flow."
        icon={Sparkles}
        actions={
          <Button variant="secondary" onClick={() => showToast("Draft saved")}>
            <Save className="h-4 w-4" /> Save Draft
          </Button>
        }
      />

      <ProgressStepper
        compact
        steps={[
          { label: "Episode idea", status: step > 1 ? "complete" : "active", icon: Sparkles },
          { label: "AI planning", status: step > 2 ? "complete" : step === 2 ? "active" : "pending", icon: WandSparkles },
          { label: "Schedule / record", status: step > 3 ? "complete" : step === 3 ? "active" : "pending", icon: Radio },
          { label: "Confirm", status: step === 4 ? "active" : "pending", icon: CheckCircle2 }
        ]}
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <GlassCard className="p-5">
          {step === 1 ? (
            <div className="grid gap-4">
              <Field label="Episode title">
                <Input defaultValue="How AI Pricing Changes Product Positioning" />
              </Field>
              <Field label="Topic">
                <Textarea defaultValue="A practical conversation about packaging, usage, human review, and trust in AI SaaS pricing." />
              </Field>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Goal">
                  <Input defaultValue="Create launch-week assets" />
                </Field>
                <Field label="Target audience">
                  <Input defaultValue="B2B SaaS founders" />
                </Field>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {["Guest episode", "Solo episode"].map((type) => (
                  <label key={type} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/7 p-4 text-sm font-semibold text-white">
                    <input name="episode-type" type="radio" defaultChecked={type === "Guest episode"} className="h-4 w-4 accent-cyan-300" />
                    {type}
                  </label>
                ))}
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="grid gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold text-white">AI Planning Assets</h2>
                  <p className="mt-1 text-sm text-slate-400">Generate topic angles, outline, questions, and intro hooks.</p>
                </div>
                <Button variant="primary" loading={loading} onClick={generate}>
                  <Sparkles className="h-4 w-4" /> Generate with AI
                </Button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {(ideas.length ? ideas : [
                  { id: "seed-1", hook: "AI pricing is a trust problem.", targetAudience: "Founders", contentAngle: "Position pricing around workflow confidence.", difficulty: "Low" as const },
                  { id: "seed-2", hook: "Usage pricing breaks when value is nonlinear.", targetAudience: "Product leaders", contentAngle: "Map cost, value, and support expectations.", difficulty: "Medium" as const }
                ]).map((idea) => (
                  <AIContentCard key={idea.id} title={idea.hook} content={`${idea.contentAngle} Audience: ${idea.targetAudience}. Difficulty: ${idea.difficulty}.`} accent="pink" />
                ))}
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { title: "Schedule via Cal.com", icon: CalendarDays, href: "/dashboard/scheduling" },
                { title: "Record now via LiveKit", icon: Radio, href: "/dashboard/recording" },
                { title: "Upload existing media", icon: UploadCloud, href: "/dashboard/uploads" }
              ].map((option) => {
                const Icon = option.icon;
                return (
                  <Link key={option.title} href={option.href} className="rounded-3xl border border-white/10 bg-white/7 p-5 transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-cyan-300/8">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-100">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-semibold text-white">{option.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">Continue this episode into the selected capture path.</p>
                  </Link>
                );
              })}
            </div>
          ) : null}

          {step === 4 ? (
            <div className="rounded-3xl border border-white/10 bg-white/7 p-5">
              <h2 className="text-2xl font-semibold text-white">Pipeline Confirmed</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                This draft is ready for planning assets, Cal.com scheduling, LiveKit recording or media upload, AI post-production, human review, and publishing/export.
              </p>
              <Button className="mt-5" variant="primary" asChild>
                <Link href="/dashboard">Open Dashboard</Link>
              </Button>
            </div>
          ) : null}

          <div className="mt-6 flex justify-between gap-3 border-t border-white/10 pt-5">
            <Button variant="ghost" disabled={step === 1} onClick={() => setStep((value) => Math.max(1, value - 1))}>
              Back
            </Button>
            <Button variant="primary" disabled={step === 4} onClick={() => setStep((value) => Math.min(4, value + 1))}>
              Continue <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </GlassCard>

        <GlassCard className="p-5" gradient>
          <h2 className="text-xl font-semibold text-white">Episode Preview</h2>
          <div className="mt-4 rounded-3xl border border-white/10 bg-black/24 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100">Signal & Story</p>
            <h3 className="mt-3 text-2xl font-bold leading-tight text-white">How AI Pricing Changes Product Positioning</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">Guest episode targeting B2B SaaS founders with publish-ready launch assets.</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
