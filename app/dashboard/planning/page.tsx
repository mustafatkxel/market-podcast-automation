"use client";

import * as React from "react";
import { ArrowDown, ArrowUp, Copy, Download, GripVertical, Sparkles, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { GlassCard } from "@/components/ui/glass-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { AIContentCard } from "@/components/dashboard/ai-content-card";
import { generateTopicIdeas } from "@/lib/services/mock-api";
import { planningAssets } from "@/lib/mock-data";
import type { GuestQuestion, TopicIdea } from "@/lib/types";
import { showToast } from "@/components/ui/toast-provider";
import { cn } from "@/lib/utils";

type DropTarget = {
  id: string;
  position: "before" | "after";
};

export default function PlanningPage() {
  const asset = planningAssets[0];
  const [ideas, setIdeas] = React.useState<TopicIdea[]>(asset.topicIdeas);
  const [questions, setQuestions] = React.useState<GuestQuestion[]>(asset.guestQuestions);
  const [draggingQuestionId, setDraggingQuestionId] = React.useState<string | null>(null);
  const [dropTarget, setDropTarget] = React.useState<DropTarget | null>(null);
  const [loading, setLoading] = React.useState(false);

  async function generate() {
    setLoading(true);
    setIdeas(await generateTopicIdeas());
    setLoading(false);
    showToast("Topic ideas generated");
  }

  function reorderQuestion(fromId: string, targetId: string, position: DropTarget["position"]) {
    if (fromId === targetId) return;

    setQuestions((current) => {
      const movedQuestion = current.find((question) => question.id === fromId);
      if (!movedQuestion) return current;

      const remainingQuestions = current.filter((question) => question.id !== fromId);
      const targetIndex = remainingQuestions.findIndex((question) => question.id === targetId);
      if (targetIndex === -1) return current;

      const insertIndex = position === "after" ? targetIndex + 1 : targetIndex;
      const nextQuestions = [...remainingQuestions];
      nextQuestions.splice(insertIndex, 0, movedQuestion);
      return nextQuestions;
    });

    showToast("Guest questions reordered");
  }

  function moveQuestion(id: string, direction: "up" | "down") {
    setQuestions((current) => {
      const fromIndex = current.findIndex((question) => question.id === id);
      const toIndex = direction === "up" ? fromIndex - 1 : fromIndex + 1;
      if (fromIndex < 0 || toIndex < 0 || toIndex >= current.length) return current;

      const nextQuestions = [...current];
      const [movedQuestion] = nextQuestions.splice(fromIndex, 1);
      nextQuestions.splice(toIndex, 0, movedQuestion);
      return nextQuestions;
    });

    showToast("Guest questions reordered");
  }

  function handleDragOver(event: React.DragEvent<HTMLDivElement>, targetId: string) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";

    const rect = event.currentTarget.getBoundingClientRect();
    const position = event.clientY > rect.top + rect.height / 2 ? "after" : "before";
    setDropTarget((current) =>
      current?.id === targetId && current.position === position ? current : { id: targetId, position }
    );
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>, targetId: string) {
    event.preventDefault();
    const fromId = event.dataTransfer.getData("text/plain") || draggingQuestionId;
    const rect = event.currentTarget.getBoundingClientRect();
    const position = event.clientY > rect.top + rect.height / 2 ? "after" : "before";

    if (fromId) {
      reorderQuestion(fromId, targetId, position);
    }

    setDraggingQuestionId(null);
    setDropTarget(null);
  }

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="AI planning"
        title="Generate the materials that make a great recording easier."
        description="Topic angles, structured outlines, guest questions, and script/agenda drafts for the next episode."
        icon={WandSparkles}
        actions={
          <Button variant="primary" loading={loading} onClick={generate}>
            <Sparkles className="h-4 w-4" /> Generate Topic Ideas
          </Button>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[22rem_1fr]">
        <GlassCard className="p-5">
          <h2 className="text-xl font-semibold text-white">Idea Input</h2>
          <div className="mt-5 grid gap-4">
            <Field label="Niche">
              <Input defaultValue="B2B SaaS growth" />
            </Field>
            <Field label="Audience">
              <Input defaultValue="Founder-led marketing teams" />
            </Field>
            <Field label="Goal">
              <Textarea defaultValue="Create a publishable episode that can become LinkedIn posts, YouTube metadata, and a blog article." />
            </Field>
          </div>
        </GlassCard>

        <div className="grid gap-4 md:grid-cols-3">
          {ideas.map((idea, index) => (
            <AIContentCard key={idea.id} title={idea.hook} content={`${idea.contentAngle} Built for ${idea.targetAudience}. Difficulty: ${idea.difficulty}.`} accent={index === 0 ? "cyan" : index === 1 ? "pink" : "emerald"} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <GlassCard className="p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-white">Episode Outline</h2>
              <p className="mt-1 text-sm text-slate-400">Editable structure for host prep and recording flow.</p>
            </div>
            <Button variant="ghost" onClick={() => showToast("Outline improved")}>
              <Sparkles className="h-4 w-4" /> Improve
            </Button>
          </div>
          <div className="mt-5 grid gap-3">
            {asset.outline.map((section) => (
              <div key={section.id} className="rounded-2xl border border-white/10 bg-white/6 p-4">
                <h3 className="font-semibold text-white">{section.title}</h3>
                <ul className="mt-3 grid gap-2">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-white">Guest Questions</h2>
              <p className="mt-1 text-sm text-slate-400">Reorder, mark required, copy, or export.</p>
            </div>
            <Button variant="ghost" onClick={() => showToast("Questions copied")}>
              <Copy className="h-4 w-4" /> Copy
            </Button>
          </div>
          <div className="mt-5 grid gap-3" aria-label="Reorder guest questions">
            {questions.map((question, index) => (
              <div
                key={question.id}
                draggable
                onDragStart={(event) => {
                  event.dataTransfer.effectAllowed = "move";
                  event.dataTransfer.setData("text/plain", question.id);
                  setDraggingQuestionId(question.id);
                }}
                onDragOver={(event) => handleDragOver(event, question.id)}
                onDrop={(event) => handleDrop(event, question.id)}
                onDragEnd={() => {
                  setDraggingQuestionId(null);
                  setDropTarget(null);
                }}
                className={cn(
                  "relative flex gap-3 rounded-2xl border border-white/10 bg-white/6 p-4 transition hover:border-cyan-300/30 hover:bg-cyan-300/8",
                  draggingQuestionId === question.id && "scale-[0.99] opacity-55",
                  dropTarget?.id === question.id && "border-cyan-300/45"
                )}
              >
                {dropTarget?.id === question.id ? (
                  <span
                    className={cn(
                      "pointer-events-none absolute left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-emerald-300 shadow-[0_0_18px_rgba(34,211,238,0.45)]",
                      dropTarget.position === "before" ? "-top-1" : "-bottom-1"
                    )}
                  />
                ) : null}
                <div
                  className="mt-1 grid h-8 w-8 shrink-0 cursor-grab place-items-center rounded-xl border border-white/10 bg-white/7 text-slate-500 active:cursor-grabbing"
                  aria-hidden="true"
                >
                  <GripVertical className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-6 text-slate-200">{question.question}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="rounded-full border border-white/10 bg-white/7 px-2 py-1 text-xs text-slate-400">
                      {question.required ? "Required" : "Follow-up"}
                    </span>
                    <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2 py-1 text-xs text-cyan-100">
                      {question.type.replace("_", " ")}
                    </span>
                  </div>
                </div>
                <div className="grid shrink-0 gap-2 self-center">
                  <Button
                    variant="icon"
                    className="h-8 min-h-8 w-8 rounded-xl"
                    aria-label={`Move question ${index + 1} up`}
                    disabled={index === 0}
                    onClick={() => moveQuestion(question.id, "up")}
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="icon"
                    className="h-8 min-h-8 w-8 rounded-xl"
                    aria-label={`Move question ${index + 1} down`}
                    disabled={index === questions.length - 1}
                    onClick={() => moveQuestion(question.id, "down")}
                  >
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>

      <GlassCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-white">Script / Agenda</h2>
            <p className="mt-1 text-sm text-slate-400">Generate, edit, upload, or export the recording agenda.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => showToast("Script generated")}>
              <Sparkles className="h-4 w-4" /> Generate Script
            </Button>
            <Button variant="ghost" onClick={() => showToast("Markdown exported")}>
              <Download className="h-4 w-4" /> Export
            </Button>
          </div>
        </div>
        <Textarea className="mt-5 min-h-44" defaultValue={asset.scriptOrAgenda} />
      </GlassCard>
    </div>
  );
}
