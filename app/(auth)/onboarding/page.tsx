"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check, ImagePlus, Mic2, Sparkles } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { ProgressStepper } from "@/components/dashboard/workflow-stepper";
import { showToast } from "@/components/ui/toast-provider";

const platforms = ["YouTube", "LinkedIn", "Website/blog", "Manual export"];

export default function OnboardingPage() {
  const [step, setStep] = React.useState(1);

  return (
    <AuthShell
      eyebrow="Workspace onboarding"
      title="Shape the studio around your podcast brand before the first recording."
      description="Your project profile guides AI planning assets, content tone, review surfaces, and publishing exports."
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-100">Step {step} of 4</p>
          <h2 className="mt-3 text-3xl font-bold text-white">Podcast workspace setup</h2>
        </div>
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-100">
          <Mic2 className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-6">
        <ProgressStepper
          compact
          steps={[
            { label: "Basics", status: step > 1 ? "complete" : "active", icon: Sparkles },
            { label: "Host", status: step > 2 ? "complete" : step === 2 ? "active" : "pending", icon: Mic2 },
            { label: "Brand", status: step > 3 ? "complete" : step === 3 ? "active" : "pending", icon: ImagePlus },
            { label: "Platforms", status: step === 4 ? "active" : "pending", icon: Check }
          ]}
        />
      </div>

      <form className="mt-6 grid gap-4" onSubmit={(event) => event.preventDefault()}>
        {step === 1 ? (
          <>
            <Field label="Podcast name">
              <Input defaultValue="Signal & Story" />
            </Field>
            <Field label="Topic / niche">
              <Input defaultValue="B2B SaaS growth and product storytelling" />
            </Field>
            <Field label="Podcast description">
              <Textarea defaultValue="Founder-led conversations about category creation, product storytelling, and operational growth." />
            </Field>
          </>
        ) : null}

        {step === 2 ? (
          <>
            <Field label="Host name">
              <Input defaultValue="Maya Chen" />
            </Field>
            <Field label="Host bio">
              <Textarea defaultValue="Product marketer turned founder interviewing operators building durable SaaS brands." />
            </Field>
          </>
        ) : null}

        {step === 3 ? (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <button type="button" className="h-36 rounded-3xl border border-dashed border-white/15 bg-white/7 text-sm font-semibold text-slate-300 transition hover:border-cyan-300/35 hover:text-cyan-100">
                Upload logo
              </button>
              <button type="button" className="h-36 rounded-3xl border border-dashed border-white/15 bg-white/7 text-sm font-semibold text-slate-300 transition hover:border-cyan-300/35 hover:text-cyan-100">
                Upload cover image
              </button>
            </div>
            <Field label="Brand color">
              <Input type="color" defaultValue="#22d3ee" className="h-12 p-2" />
            </Field>
            <Field label="Tone of voice">
              <Input defaultValue="Sharp, editorial, trustworthy, practical" />
            </Field>
          </>
        ) : null}

        {step === 4 ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {platforms.map((platform) => (
              <label key={platform} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/7 p-4 text-sm font-medium text-white">
                <input defaultChecked type="checkbox" className="h-4 w-4 accent-cyan-300" />
                {platform}
              </label>
            ))}
          </div>
        ) : null}

        <div className="flex justify-between gap-3 pt-2">
          <Button variant="ghost" disabled={step === 1} onClick={() => setStep((value) => Math.max(1, value - 1))}>
            Back
          </Button>
          {step < 4 ? (
            <Button variant="primary" onClick={() => setStep((value) => Math.min(4, value + 1))}>
              Continue <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button variant="primary" asChild onClick={() => showToast("Workspace created")}>
              <Link href="/dashboard">
                Enter Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </form>
    </AuthShell>
  );
}
