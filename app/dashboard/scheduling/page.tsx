"use client";

import * as React from "react";
import { CalendarDays, Copy, Mail, Radio, RefreshCw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { CalSchedulingCard } from "@/components/dashboard/cal-scheduling-card";
import { EmptyState } from "@/components/dashboard/empty-state";
import { SlideOver } from "@/components/ui/slide-over";
import { bookings, episodes } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";
import { showToast } from "@/components/ui/toast-provider";

export default function SchedulingPage() {
  const [selected, setSelected] = React.useState<(typeof bookings)[number] | null>(null);

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Scheduling"
        title="Cal.com handles guest booking while the studio prepares recording rooms."
        description="Booking links, calendar invites, reminders, and timezone details are visible before LiveKit room creation."
        icon={CalendarDays}
        actions={
          <Button variant="primary" onClick={() => showToast("Booking link copied")}>
            <Copy className="h-4 w-4" /> Copy Booking Link
          </Button>
        }
      />

      <CalSchedulingCard />

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white">Upcoming Bookings</h2>
            <p className="mt-1 text-sm text-slate-400">Guest details, invite status, reminders, and recording readiness.</p>
          </div>
        </div>
        {bookings.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {bookings.map((booking) => {
              const episode = episodes.find((item) => item.id === booking.episodeId);
              return (
                <button
                  key={booking.id}
                  type="button"
                  onClick={() => setSelected(booking)}
                  className="rounded-3xl border border-white/10 bg-white/7 p-4 text-left backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-cyan-300/8 focus:outline-none focus:ring-2 focus:ring-cyan-300/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-white">{booking.guestName}</h3>
                      <p className="mt-1 text-sm text-slate-400">{booking.guestEmail}</p>
                    </div>
                    <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-xs text-emerald-100">
                      {booking.status}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-medium text-slate-200">{episode?.title}</p>
                  <p className="mt-2 text-sm text-slate-500">{formatDateTime(booking.scheduledTime)} - {booking.timezone}</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-white/8 px-2.5 py-1 text-slate-300">Invite {booking.calendarInviteStatus}</span>
                    <span className="rounded-full bg-white/8 px-2.5 py-1 text-slate-300">Reminder {booking.reminderStatus}</span>
                    <span className="rounded-full bg-white/8 px-2.5 py-1 text-slate-300">Room {booking.liveKitRoomStatus}</span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <EmptyState icon={CalendarDays} title="No bookings yet" description="Share your booking link to schedule your next podcast guest." actionLabel="Copy Booking Link" onAction={() => showToast("Booking link copied")} />
        )}
      </section>

      <SlideOver
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        title="Booking Detail"
        description={selected?.guestName}
      >
        {selected ? (
          <div className="grid gap-4">
            <GlassCard className="p-4">
              <h3 className="font-semibold text-white">{selected.guestName}</h3>
              <p className="mt-1 text-sm text-slate-400">{selected.guestEmail}</p>
              <p className="mt-4 text-sm text-slate-300">{formatDateTime(selected.scheduledTime)} - {selected.timezone}</p>
            </GlassCard>
            {[
              ["Cal.com webhook received", "complete"],
              ["Calendar invite created", selected.calendarInviteStatus],
              ["Reminder scheduled", selected.reminderStatus],
              ["LiveKit room status", selected.liveKitRoomStatus]
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/7 p-3 text-sm">
                <span className="text-slate-300">{label}</span>
                <span className="text-cyan-100">{value}</span>
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" onClick={() => showToast("Recording room created")}>
                <Radio className="h-4 w-4" /> Create Recording Room
              </Button>
              <Button variant="secondary" onClick={() => showToast("Invite resent")}>
                <Mail className="h-4 w-4" /> Resend Invite
              </Button>
              <Button variant="ghost" onClick={() => showToast("Calendar synced")}>
                <RefreshCw className="h-4 w-4" /> Sync
              </Button>
              <Button variant="danger" onClick={() => showToast("Booking cancelled")}>
                <Trash2 className="h-4 w-4" /> Cancel
              </Button>
            </div>
          </div>
        ) : null}
      </SlideOver>
    </div>
  );
}
