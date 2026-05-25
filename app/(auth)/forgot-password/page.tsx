"use client";

import Link from "next/link";
import { MailCheck } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { showToast } from "@/components/ui/toast-provider";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Keep the production system moving without losing access."
      description="Reset access to the workspace where your episodes, assets, approvals, and exports live."
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-100">Reset password</p>
        <h2 className="mt-3 text-3xl font-bold text-white">Get a recovery link</h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">Use the email connected to your studio workspace.</p>
      </div>
      <form className="mt-6 grid gap-4" onSubmit={(event) => event.preventDefault()}>
        <Field label="Email">
          <Input type="email" placeholder="maya@signalstory.co" autoComplete="email" />
        </Field>
        <Button variant="primary" size="lg" onClick={() => showToast("Recovery email sent")}>
          <MailCheck className="h-4 w-4" /> Send Recovery Link
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">
        Remembered it?{" "}
        <Link href="/login" className="font-semibold text-cyan-100 hover:text-white">
          Back to login
        </Link>
      </p>
    </AuthShell>
  );
}
