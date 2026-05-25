"use client";

import * as React from "react";
import { CheckCircle2, FileAudio2, FileVideo2, HardDriveUpload, ShieldCheck, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress";
import { showToast } from "@/components/ui/toast-provider";

export function UploadDropzone() {
  const [progress, setProgress] = React.useState(0);
  const [complete, setComplete] = React.useState(false);
  const uploading = progress > 0 && progress < 100;

  function startUpload() {
    setComplete(false);
    setProgress(8);
    const interval = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(100, current + 18);
        if (next === 100) {
          window.clearInterval(interval);
          setComplete(true);
          showToast("Media stored in S3/R2");
        }
        return next;
      });
    }, 260);
  }

  return (
    <div
      className="rounded-3xl border border-dashed border-cyan-300/35 bg-cyan-300/8 p-6 text-center shadow-[inset_0_0_60px_rgba(34,211,238,0.08)] transition hover:border-cyan-200/55 hover:bg-cyan-300/10"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        if (!uploading) startUpload();
      }}
      aria-label="Upload podcast source media"
    >
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-cyan-300/12 text-cyan-100">
        {complete ? <CheckCircle2 className="h-7 w-7" /> : <UploadCloud className="h-7 w-7" />}
      </div>
      <h3 className="mt-4 text-xl font-semibold text-white">{complete ? "Stored in S3/R2" : "Drop source media"}</h3>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-400">
        MP3, WAV, MP4, and MOV files are accepted. Source files stay mapped to the selected episode.
      </p>
      <div className="mx-auto mt-5 max-w-md">
        {progress > 0 ? <ProgressBar value={progress} tone={complete ? "emerald" : "cyan"} /> : null}
      </div>
      {progress > 0 ? (
        <div className="mx-auto mt-4 flex max-w-md items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/7 px-3 py-2 text-sm text-slate-300">
          <span className="flex min-w-0 items-center gap-2">
            <FileVideo2 className="h-4 w-4 shrink-0 text-cyan-100" aria-hidden="true" />
            <span className="truncate">founder-led-source.mov</span>
          </span>
          <span className="shrink-0 text-slate-500">{progress}%</span>
        </div>
      ) : null}
      <div className="mx-auto mt-5 grid max-w-2xl gap-2 sm:grid-cols-3">
        {[
          { icon: FileAudio2, label: "Audio and video" },
          { icon: ShieldCheck, label: "Format validation" },
          { icon: HardDriveUpload, label: "S3/R2 staging" }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/6 px-3 py-2 text-xs font-semibold text-slate-300">
              <Icon className="h-3.5 w-3.5 text-cyan-100" aria-hidden="true" />
              {item.label}
            </div>
          );
        })}
      </div>
      <Button className="mt-5" variant="primary" onClick={startUpload} loading={uploading}>
        {complete ? "Upload Another File" : "Select Media"}
      </Button>
    </div>
  );
}
