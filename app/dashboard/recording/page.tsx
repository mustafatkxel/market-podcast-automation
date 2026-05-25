"use client";

import { CheckCircle2, Copy, Mic2, Radio, ShieldCheck, Users, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { LiveKitRoomCard } from "@/components/dashboard/livekit-room-card";
import { StorageStatusCard } from "@/components/dashboard/storage-status-card";
import { showToast } from "@/components/ui/toast-provider";

export default function RecordingPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Recording studio"
        title="LiveKit podcast rooms with production-grade recording status."
        description="Host and guest lobby, media checks, isolated tracks, Egress status, and S3/R2 storage readiness in one studio surface."
        icon={Radio}
        actions={
          <Button variant="primary" onClick={() => showToast("Guest link copied")}>
            <Copy className="h-4 w-4" /> Copy Guest Link
          </Button>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[1fr_21rem]">
        <GlassCard className="p-5">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-100">Studio lobby</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Why AI Pricing Needs a New Playbook</h2>
              <p className="mt-2 text-sm text-slate-400">Host Maya Chen with guest Elena Brooks.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary"><Users className="h-4 w-4" /> Join as Host</Button>
              <Button variant="secondary"><Users className="h-4 w-4" /> Join as Guest</Button>
            </div>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              { icon: Video, title: "Camera preview", value: "Ready" },
              { icon: Mic2, title: "Microphone", value: "Signal clean" },
              { icon: ShieldCheck, title: "Network", value: "Excellent" }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-3xl border border-white/10 bg-white/7 p-4">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{item.value}</p>
                </div>
              );
            })}
          </div>
        </GlassCard>
        <StorageStatusCard progress={22} label="Destination prepared for Egress recording" />
      </section>

      <LiveKitRoomCard />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          "Room created",
          "Participants joined",
          "Egress recording status",
          "Stored in S3/R2"
        ].map((stage, index) => (
          <GlassCard key={stage} className="p-4">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-300/10 text-emerald-100">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-semibold text-white">{stage}</h3>
                <p className="text-xs text-slate-500">{index < 2 ? "Complete" : "Ready"}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </section>
    </div>
  );
}
