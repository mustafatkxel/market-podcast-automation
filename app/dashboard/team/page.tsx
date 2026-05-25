"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { MailPlus, Shield, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { GlassCard } from "@/components/ui/glass-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { teamMembers } from "@/lib/mock-data";
import { showToast } from "@/components/ui/toast-provider";

export default function TeamPage() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Team"
        title="Invite collaborators into clear production roles."
        description="Owners, producers, editors, reviewers, and guests each get explicit permission boundaries for the podcast workflow."
        icon={Users}
        actions={
          <Button variant="primary" onClick={() => setOpen(true)}>
            <MailPlus className="h-4 w-4" /> Invite Member
          </Button>
        }
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {teamMembers.map((member) => (
          <GlassCard key={member.id} className="p-4" interactive>
            <div className="flex items-start justify-between gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300/25 to-fuchsia-300/25 font-bold text-white">
                {member.avatar}
              </div>
              <span className={`rounded-full border px-2.5 py-1 text-xs ${member.status === "active" ? "border-emerald-300/20 bg-emerald-300/10 text-emerald-100" : "border-amber-300/20 bg-amber-300/10 text-amber-100"}`}>
                {member.status}
              </span>
            </div>
            <h3 className="mt-4 font-semibold text-white">{member.name}</h3>
            <p className="mt-1 text-sm text-slate-400">{member.email}</p>
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/7 p-3 text-sm text-slate-300">
              <Shield className="h-4 w-4 text-cyan-100" /> {member.role}
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="p-5">
        <h2 className="text-xl font-semibold text-white">Permission Badges</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Owner", "Producer", "Editor", "Reviewer", "Guest"].map((role) => (
            <span key={role} className="rounded-full border border-white/10 bg-white/7 px-3 py-1.5 text-sm text-slate-300">{role}</span>
          ))}
        </div>
      </GlassCard>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
          <Dialog.Content className="glass-strong fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl p-5 text-white outline-none">
            <div className="flex items-start justify-between">
              <div>
                <Dialog.Title className="text-xl font-semibold">Invite Member</Dialog.Title>
                <Dialog.Description className="mt-2 text-sm text-slate-400">Add a collaborator to this studio workspace.</Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <Button variant="icon" aria-label="Close invite modal"><X className="h-4 w-4" /></Button>
              </Dialog.Close>
            </div>
            <div className="mt-5 grid gap-4">
              <Field label="Email"><Input placeholder="editor@studio.co" /></Field>
              <Field label="Role"><Input defaultValue="Editor" /></Field>
              <Button variant="primary" onClick={() => { setOpen(false); showToast("Invite sent"); }}>
                <MailPlus className="h-4 w-4" /> Send Invite
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
