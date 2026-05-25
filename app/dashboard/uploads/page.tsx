"use client";

import { FileAudio2, Languages, UploadCloud, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { GlassCard } from "@/components/ui/glass-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { UploadDropzone } from "@/components/dashboard/upload-dropzone";
import { StorageStatusCard } from "@/components/dashboard/storage-status-card";
import { showToast } from "@/components/ui/toast-provider";

export default function UploadsPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Media upload"
        title="Bring existing recordings into the AI post-production pipeline."
        description="Upload audio or video, attach it to an episode, enrich metadata, store it in S3/R2, and start processing."
        icon={UploadCloud}
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <GlassCard className="p-5">
          <UploadDropzone />
        </GlassCard>
        <StorageStatusCard progress={100} />
      </div>

      <section className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <GlassCard className="p-5">
          <h2 className="text-xl font-semibold text-white">Episode Metadata</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Field label="Episode title">
              <Input defaultValue="Founder-Led Content Without the Burnout" />
            </Field>
            <Field label="Episode selector">
              <Input defaultValue="Signal & Story / Founder-Led" />
            </Field>
            <Field label="Guest names">
              <Input defaultValue="Marcus Reed" />
            </Field>
            <Field label="Recording date">
              <Input type="date" defaultValue="2026-05-21" />
            </Field>
            <Field label="Language">
              <Input defaultValue="English" />
            </Field>
          </div>
          <Button className="mt-5" variant="primary" onClick={() => showToast("AI post-production started")}>
            <UploadCloud className="h-4 w-4" /> Start AI Post-Production
          </Button>
        </GlassCard>

        <div className="grid gap-4">
          {[
            { icon: FileAudio2, label: "MP3, WAV, MP4, MOV" },
            { icon: UserRound, label: "Guest metadata mapped" },
            { icon: Languages, label: "Language set for transcript" }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.label} className="p-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-100">
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-semibold text-white">{item.label}</p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
