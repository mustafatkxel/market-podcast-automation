"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Check, Filter, ImagePlus, Mic2, Plus, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { ProjectCard } from "@/components/dashboard/project-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { ProgressStepper } from "@/components/dashboard/workflow-stepper";
import { projects } from "@/lib/mock-data";
import { showToast } from "@/components/ui/toast-provider";

export default function ProjectsPage() {
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState(1);

  return (
    <div className="grid gap-5">
      <PageHeader
        eyebrow="Project command"
        title="Podcast projects built like production studios."
        description="Manage brand kits, target platforms, episode pipelines, and the workspace settings that guide AI content generation."
        icon={Mic2}
        actions={
          <Button variant="primary" onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> New Project
          </Button>
        }
      />

      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/7 p-3 backdrop-blur-xl md:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <Input placeholder="Search projects" className="pl-10" />
        </div>
        <Button variant="secondary">
          <Filter className="h-4 w-4" /> Filters
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
          <Dialog.Content className="glass-strong fixed left-1/2 top-1/2 z-50 max-h-[92vh] w-[calc(100vw-2rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl p-5 text-white outline-none">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Dialog.Title className="text-2xl font-semibold">New Podcast Project</Dialog.Title>
                <Dialog.Description className="mt-2 text-sm text-slate-400">
                  Build a reusable brand and platform profile for every episode.
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <Button variant="icon" aria-label="Close new project wizard">
                  <X className="h-4 w-4" />
                </Button>
              </Dialog.Close>
            </div>

            <div className="mt-6">
              <ProgressStepper
                compact
                steps={[
                  { label: "Basics", status: step > 1 ? "complete" : "active", icon: Mic2 },
                  { label: "Host", status: step > 2 ? "complete" : step === 2 ? "active" : "pending", icon: Mic2 },
                  { label: "Brand", status: step > 3 ? "complete" : step === 3 ? "active" : "pending", icon: ImagePlus },
                  { label: "Platforms", status: step > 4 ? "complete" : step === 4 ? "active" : "pending", icon: Check },
                  { label: "Review", status: step === 5 ? "active" : "pending", icon: Check }
                ]}
              />
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_18rem]">
              <div className="grid gap-4">
                {step === 1 ? (
                  <>
                    <Field label="Podcast name">
                      <Input defaultValue="Operator Signal" />
                    </Field>
                    <Field label="Topic / niche">
                      <Input defaultValue="AI operations and product systems" />
                    </Field>
                    <Field label="Description">
                      <Textarea defaultValue="Interviews with operators building repeatable AI product systems." />
                    </Field>
                  </>
                ) : null}
                {step === 2 ? (
                  <>
                    <Field label="Host name">
                      <Input defaultValue="Maya Chen" />
                    </Field>
                    <Field label="Host bio">
                      <Textarea defaultValue="Founder and product storyteller translating expert conversations into practical growth assets." />
                    </Field>
                    <button className="h-28 rounded-3xl border border-dashed border-white/15 bg-white/7 text-sm font-semibold text-slate-300 hover:text-cyan-100">
                      Upload host photo
                    </button>
                  </>
                ) : null}
                {step === 3 ? (
                  <>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <button className="h-32 rounded-3xl border border-dashed border-white/15 bg-white/7 text-sm font-semibold text-slate-300 hover:text-cyan-100">
                        Logo upload
                      </button>
                      <button className="h-32 rounded-3xl border border-dashed border-white/15 bg-white/7 text-sm font-semibold text-slate-300 hover:text-cyan-100">
                        Cover image upload
                      </button>
                    </div>
                    <Field label="Brand color">
                      <Input type="color" defaultValue="#22d3ee" className="h-12 p-2" />
                    </Field>
                    <Field label="Tone of voice">
                      <Input defaultValue="Confident, editorial, useful, polished" />
                    </Field>
                  </>
                ) : null}
                {step === 4 ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {["YouTube", "LinkedIn", "Website/blog", "Manual export", "Spotify", "Apple", "TikTok", "Instagram"].map((platform, index) => (
                      <label key={platform} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/7 p-4 text-sm font-semibold text-white">
                        <input type="checkbox" defaultChecked={index < 4} className="h-4 w-4 accent-cyan-300" />
                        {platform}
                      </label>
                    ))}
                  </div>
                ) : null}
                {step === 5 ? (
                  <div className="rounded-3xl border border-white/10 bg-white/7 p-5">
                    <h3 className="text-xl font-semibold text-white">Operator Signal</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">AI operations and product systems, hosted by Maya Chen, publishing to YouTube, LinkedIn, blog, and manual export.</p>
                  </div>
                ) : null}
              </div>

              <div className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.2),transparent_35%),rgba(255,255,255,0.07)] p-4">
                <p className="text-sm font-semibold text-white">Live Preview</p>
                <div className="mt-4 aspect-square rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-300/25 via-fuchsia-300/15 to-emerald-300/20 p-4">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15">
                    <Mic2 className="h-6 w-6 text-white" />
                  </div>
                  <p className="mt-16 text-2xl font-bold">Operator Signal</p>
                  <p className="mt-2 text-sm text-slate-300">AI production studio</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-between gap-3">
              <Button variant="ghost" disabled={step === 1} onClick={() => setStep((value) => Math.max(1, value - 1))}>
                Back
              </Button>
              {step < 5 ? (
                <Button variant="primary" onClick={() => setStep((value) => Math.min(5, value + 1))}>
                  Continue
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={() => {
                    setOpen(false);
                    showToast("Project created");
                  }}
                >
                  Create Project
                </Button>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
