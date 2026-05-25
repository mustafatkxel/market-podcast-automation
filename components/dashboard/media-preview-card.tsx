"use client";

import { Download, FileAudio2, FileVideo2, MoreHorizontal, Play, Trash2 } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { processingStatusMeta } from "@/lib/status";
import type { MediaAsset } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { showToast } from "@/components/ui/toast-provider";

export function MediaPreviewCard({ asset }: { asset: MediaAsset }) {
  const Icon = asset.type === "audio_track" ? FileAudio2 : FileVideo2;

  return (
    <GlassCard interactive className="overflow-hidden">
      <div className="studio-dark-surface studio-wave-surface relative h-36">
        <div className="absolute inset-x-5 bottom-7 flex h-12 items-end gap-1">
          {Array.from({ length: 28 }).map((_, index) => (
            <span
              key={index}
              className="flex-1 rounded-full bg-white/45"
              style={{ height: `${18 + ((index * 17) % 42)}px` }}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label={`Preview ${asset.name}`}
          className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-slate-950 shadow-2xl transition hover:scale-105"
          onClick={() => showToast(`${asset.name} preview opened`)}
        >
          <Play className="ml-1 h-5 w-5 fill-current" aria-hidden="true" />
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-cyan-100" aria-hidden="true" />
              <h3 className="truncate font-semibold text-white">{asset.name}</h3>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              {asset.duration} - {asset.size} - {formatDate(asset.createdAt)}
            </p>
          </div>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <Button variant="icon" className="h-8 w-8 rounded-xl" aria-label={`Open actions for ${asset.name}`}>
                <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
              </Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content className="glass-strong z-50 min-w-48 rounded-3xl p-2 text-white">
                <DropdownMenu.Item className="flex cursor-pointer items-center gap-2 rounded-2xl px-3 py-2 text-sm outline-none hover:bg-white/10">
                  <Download className="h-4 w-4" aria-hidden="true" /> Download
                </DropdownMenu.Item>
                <DropdownMenu.Item className="flex cursor-pointer items-center gap-2 rounded-2xl px-3 py-2 text-sm text-rose-100 outline-none hover:bg-rose-500/10">
                  <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <StatusBadge meta={processingStatusMeta[asset.storageStatus]} />
          <span className="text-xs capitalize text-slate-500">{asset.type.replace(/_/g, " ")}</span>
        </div>
      </div>
    </GlassCard>
  );
}
