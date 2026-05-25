"use client";

import Link from "next/link";
import { Eye, Github, LogIn } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { showToast } from "@/components/ui/toast-provider";

export default function LoginPage() {
  return (
    <AuthShell
      eyebrow="AI media studio access"
      title="Turn every podcast conversation into a publish-ready content system."
      description="A premium command center for planning, recording, reviewing, and publishing AI-generated marketing assets."
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-100">Welcome back</p>
        <h2 className="mt-3 text-3xl font-bold text-white">Sign in to your studio</h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">Continue where your production pipeline left off.</p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Button variant="secondary" onClick={() => showToast("Google OAuth placeholder")}>
          <LogIn className="h-4 w-4" /> Google
        </Button>
        <Button variant="secondary" onClick={() => showToast("GitHub OAuth placeholder")}>
          <Github className="h-4 w-4" /> GitHub
        </Button>
      </div>

      <form className="mt-6 grid gap-4" onSubmit={(event) => event.preventDefault()}>
        <Field label="Email">
          <Input type="email" placeholder="maya@signalstory.co" autoComplete="email" />
        </Field>
        <Field label="Password">
          <div className="relative">
            <Input type="password" placeholder="**********" autoComplete="current-password" className="pr-11" />
            <button
              type="button"
              aria-label="Show password"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>
        </Field>
        <div className="flex items-center justify-between gap-3 text-sm">
          <label className="flex items-center gap-2 text-slate-400">
            <input type="checkbox" className="h-4 w-4 rounded border-white/10 bg-white/8 accent-cyan-300" />
            Remember me
          </label>
          <Link href="/forgot-password" className="font-medium text-cyan-100 hover:text-white">
            Forgot password?
          </Link>
        </div>
        <Button variant="primary" size="lg" asChild>
          <Link href="/dashboard">Sign In</Link>
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-400">
        New to PodCoast?{" "}
        <Link href="/signup" className="font-semibold text-cyan-100 hover:text-white">
          Create your workspace
        </Link>
      </p>
    </AuthShell>
  );
}
