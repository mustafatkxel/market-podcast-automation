"use client";

import * as React from "react";
import { Camera, Copy, Mic, PhoneOff, Radio, ScreenShare, VideoOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { ProgressBar } from "@/components/ui/progress";
import { showToast } from "@/components/ui/toast-provider";

export function LiveKitRoomCard() {
  const [recording, setRecording] = React.useState(false);
  const [seconds, setSeconds] = React.useState(0);

  React.useEffect(() => {
    if (!recording) return;
    const interval = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(interval);
  }, [recording]);

  const timer = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <GlassCard className="overflow-hidden p-4" gradient>
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="min-w-0 flex-1">
          <div className="studio-dark-surface studio-video-surface relative aspect-video overflow-hidden rounded-3xl border border-white/10">
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
              <span className={recording ? "h-2 w-2 animate-pulse rounded-full bg-rose-400" : "h-2 w-2 rounded-full bg-emerald-300"} />
              {recording ? `Recording ${timer}` : "LiveKit room ready"}
            </div>
            <div className="absolute inset-x-8 bottom-8 rounded-3xl border border-white/10 bg-black/25 p-4 backdrop-blur">
              <p className="text-sm font-semibold text-white">Maya Chen</p>
              <div className="mt-3 flex h-12 items-end gap-1">
                {Array.from({ length: 36 }).map((_, index) => (
                  <span key={index} className="flex-1 rounded-full bg-cyan-200/70" style={{ height: `${14 + ((index * 13) % 34)}px` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="grid gap-3 lg:w-64">
          {["Elena Brooks", "Maya Chen"].map((name, index) => (
            <div key={name} className="rounded-3xl border border-white/10 bg-white/7 p-3">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-white/12 to-white/5" />
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-white">{name}</span>
                <span className="rounded-full bg-emerald-300/10 px-2 py-1 text-xs text-emerald-100">{index === 0 ? "Guest" : "Host"}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 rounded-3xl border border-white/10 bg-white/6 p-4 md:grid-cols-4">
        <div>
          <p className="text-xs text-slate-500">Network</p>
          <p className="mt-1 text-sm font-semibold text-emerald-100">Excellent</p>
          <ProgressBar value={92} tone="emerald" className="mt-2" />
        </div>
        <div>
          <p className="text-xs text-slate-500">Egress</p>
          <p className="mt-1 text-sm font-semibold text-cyan-100">{recording ? "Recording" : "Ready"}</p>
          <ProgressBar value={recording ? 58 : 12} tone="cyan" className="mt-2" />
        </div>
        <div>
          <p className="text-xs text-slate-500">Tracks</p>
          <p className="mt-1 text-sm font-semibold text-white">2 audio - 2 video</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Storage</p>
          <p className="mt-1 text-sm font-semibold text-white">R2 destination</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          variant={recording ? "danger" : "primary"}
          onClick={() => {
            setRecording((value) => !value);
            showToast(recording ? "Recording stopped" : "Recording started");
          }}
        >
          <Radio className="h-4 w-4" /> {recording ? "Stop Recording" : "Start Recording"}
        </Button>
        <Button variant="secondary" onClick={() => showToast("Guest link copied")}>
          <Copy className="h-4 w-4" /> Copy Guest Link
        </Button>
        <Button variant="icon" aria-label="Toggle microphone">
          <Mic className="h-4 w-4" />
        </Button>
        <Button variant="icon" aria-label="Toggle camera">
          <Camera className="h-4 w-4" />
        </Button>
        <Button variant="icon" aria-label="Disable video">
          <VideoOff className="h-4 w-4" />
        </Button>
        <Button variant="icon" aria-label="Screen share placeholder">
          <ScreenShare className="h-4 w-4" />
        </Button>
        <Button variant="danger">
          <PhoneOff className="h-4 w-4" /> Leave Room
        </Button>
      </div>
    </GlassCard>
  );
}
