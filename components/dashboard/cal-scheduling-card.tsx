"use client";

import { CalendarDays, Copy, ExternalLink, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { showToast } from "@/components/ui/toast-provider";

export function CalSchedulingCard() {
  async function copyLink() {
    await navigator.clipboard?.writeText("https://cal.com/signal-story/podcast");
    showToast("Booking link copied");
  }

  return (
    <GlassCard className="p-5" gradient>
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-xs font-semibold text-emerald-100">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            Cal.com connected
          </div>
          <h2 className="text-2xl font-semibold text-white">Guest Scheduling</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Public booking link, calendar invites, reminders, and timezone handling are delegated to Cal.com.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={copyLink}>
            <Copy className="h-4 w-4" /> Copy link
          </Button>
          <Button variant="primary" onClick={() => showToast("Cal.com page opened")}>
            <ExternalLink className="h-4 w-4" /> Open page
          </Button>
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {["Mon 10:00", "Tue 14:30", "Wed 11:00", "Fri 09:30"].map((slot) => (
          <button
            type="button"
            key={slot}
            className="rounded-2xl border border-white/10 bg-white/7 p-4 text-left text-sm text-slate-200 transition hover:border-cyan-300/30 hover:bg-cyan-300/8 focus:outline-none focus:ring-2 focus:ring-cyan-300/40"
          >
            <span className="block font-semibold text-white">{slot}</span>
            <span className="mt-1 block text-xs text-slate-500">Available recording block</span>
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button variant="ghost" onClick={() => showToast("Calendar synced")}>
          <RefreshCw className="h-4 w-4" /> Sync Calendar
        </Button>
      </div>
    </GlassCard>
  );
}
