"use client";

import * as React from "react";
import { Bell, KeyRound, Palette, Save, Settings, ShieldCheck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { GlassCard } from "@/components/ui/glass-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { BrandAssetUploader } from "@/components/dashboard/brand-asset-uploader";
import { showToast } from "@/components/ui/toast-provider";

const tabs = [
  { label: "Profile", icon: User },
  { label: "Workspace", icon: Settings },
  { label: "Brand Defaults", icon: Palette },
  { label: "Notifications", icon: Bell },
  { label: "API / Webhooks", icon: KeyRound },
  { label: "Billing", icon: ShieldCheck },
  { label: "Security", icon: ShieldCheck }
];

export default function SettingsPage() {
  const [tab, setTab] = React.useState("Profile");

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Settings"
        title="Workspace controls, brand defaults, notifications, API placeholders, and security."
        description="Clean form surfaces for the settings an MVP studio needs before live backend wiring."
        icon={Settings}
        actions={
          <Button variant="primary" onClick={() => showToast("Settings saved")}>
            <Save className="h-4 w-4" /> Save Changes
          </Button>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[18rem_1fr]">
        <GlassCard className="p-3">
          <div className="grid gap-1">
            {tabs.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setTab(item.label)}
                  className={`flex items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm font-semibold transition ${tab === item.label ? "bg-white text-slate-950" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
                >
                  <Icon className="h-4 w-4" /> {item.label}
                </button>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <h2 className="text-2xl font-semibold text-white">{tab}</h2>
          <div className="mt-5 grid gap-4">
            {tab === "Profile" ? (
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Name"><Input defaultValue="Maya Chen" /></Field>
                <Field label="Email"><Input defaultValue="maya@signalstory.co" /></Field>
                <Field label="Avatar"><Input defaultValue="MC" /></Field>
              </div>
            ) : null}
            {tab === "Workspace" ? (
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Workspace name"><Input defaultValue="Studio One" /></Field>
                <Field label="Default project"><Input defaultValue="Signal & Story" /></Field>
                <Field label="Workspace notes" className="md:col-span-2"><Textarea defaultValue="High-quality operator interviews converted into marketing content bundles." /></Field>
              </div>
            ) : null}
            {tab === "Brand Defaults" ? <BrandAssetUploader /> : null}
            {tab === "Notifications" ? (
              <div className="grid gap-3">
                {["Booking confirmed", "Transcript ready", "Assets need review", "Publishing complete"].map((item) => (
                  <label key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/7 p-4 text-sm text-white">
                    {item}
                    <input type="checkbox" defaultChecked className="h-4 w-4 accent-cyan-300" />
                  </label>
                ))}
              </div>
            ) : null}
            {tab === "API / Webhooks" ? (
              <div className="grid gap-4">
                <Field label="Webhook endpoint"><Input defaultValue="https://api.signalstory.co/podcoast/webhooks" /></Field>
                <Field label="API key placeholder"><Input defaultValue="pc_live_**************" /></Field>
              </div>
            ) : null}
            {tab === "Billing" ? (
              <div className="rounded-3xl border border-white/10 bg-white/7 p-5">
                <p className="font-semibold text-white">Billing placeholder</p>
                <p className="mt-2 text-sm text-slate-400">Plan, invoices, usage, and limits will connect to billing later.</p>
              </div>
            ) : null}
            {tab === "Security" ? (
              <div className="grid gap-4">
                <Field label="Two-factor status"><Input defaultValue="Not configured" /></Field>
                <Field label="Session policy"><Input defaultValue="30 days" /></Field>
              </div>
            ) : null}
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
