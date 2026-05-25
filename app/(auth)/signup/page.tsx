"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Eye, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { showToast } from "@/components/ui/toast-provider";

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  password: z.string().min(8)
});

type SignupForm = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit
  } = useForm<SignupForm>({ resolver: zodResolver(signupSchema) });

  async function submit() {
    showToast("Workspace account created");
  }

  return (
    <AuthShell
      eyebrow="Launch your content studio"
      title="Record once. Review once. Publish everywhere with control."
      description="Set up a workspace that connects scheduling, recording, storage, AI production, approval, and export."
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-100">Create account</p>
        <h2 className="mt-3 text-3xl font-bold text-white">Start your AI studio</h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">The onboarding flow will capture podcast details next.</p>
      </div>

      <form className="mt-6 grid gap-4" onSubmit={handleSubmit(submit)}>
        <Field label="Name">
          <Input placeholder="Maya Chen" autoComplete="name" {...register("name")} />
          {errors.name ? <span className="text-xs text-rose-200">Enter your name.</span> : null}
        </Field>
        <Field label="Email">
          <Input type="email" placeholder="maya@signalstory.co" autoComplete="email" {...register("email")} />
          {errors.email ? <span className="text-xs text-rose-200">Enter a valid email.</span> : null}
        </Field>
        <Field label="Password">
          <div className="relative">
            <Input type="password" placeholder="At least 8 characters" autoComplete="new-password" className="pr-11" {...register("password")} />
            <Eye className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          </div>
          {errors.password ? <span className="text-xs text-rose-200">Use at least 8 characters.</span> : null}
        </Field>
        <Button variant="primary" size="lg" loading={isSubmitting} asChild>
          <Link href="/onboarding">
            Continue to Onboarding <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </form>

      <div className="mt-5 rounded-3xl border border-white/10 bg-white/7 p-4">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 h-4 w-4 text-cyan-100" />
          <p className="text-sm leading-6 text-slate-300">Includes planning assets, LiveKit recording UI, AI post-production, human approval, and export flows.</p>
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-slate-400">
        Already have a workspace?{" "}
        <Link href="/login" className="font-semibold text-cyan-100 hover:text-white">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
