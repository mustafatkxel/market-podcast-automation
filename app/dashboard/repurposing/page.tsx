"use client";

import { Copy, Layers3, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { SocialPostEditor } from "@/components/dashboard/social-post-editor";
import { AIContentCard } from "@/components/dashboard/ai-content-card";
import { aiOutputs, clips, episodes } from "@/lib/mock-data";
import { showToast } from "@/components/ui/toast-provider";

export default function RepurposingPage() {
  const output = aiOutputs[0];
  const episode = episodes[0];

  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Repurposing"
        title="Turn one episode into a complete marketing content bundle."
        description="Review generated clips, platform posts, blog/article, YouTube metadata, captions, show notes, and copy-ready exports."
        icon={Layers3}
        actions={
          <Button variant="primary" onClick={() => showToast("Content bundle regenerated")}>
            <Sparkles className="h-4 w-4" /> Regenerate Bundle
          </Button>
        }
      />

      <GlassCard className="p-5" gradient>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-100">Content bundle</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{episode.title}</h2>
            <p className="mt-2 text-sm text-slate-400">3 short clips, blog/article, LinkedIn, X/Twitter, Instagram caption, YouTube metadata, and show notes.</p>
          </div>
          <Button variant="secondary" onClick={() => showToast("Bundle copied")}>
            <Copy className="h-4 w-4" /> Copy Bundle
          </Button>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {["3 clips", "Blog article", "LinkedIn post", "YouTube metadata"].map((asset) => (
            <div key={asset} className="rounded-2xl border border-white/10 bg-white/7 p-4">
              <p className="text-lg font-semibold text-white">{asset}</p>
              <p className="mt-1 text-xs text-slate-500">Needs approval gate</p>
            </div>
          ))}
        </div>
      </GlassCard>

      <section className="grid gap-5 xl:grid-cols-2">
        <SocialPostEditor title="Thought leadership post" platform="LinkedIn" initialContent={output.linkedinPost} limit={3000} />
        <SocialPostEditor title="Thread seed" platform="X / Twitter" initialContent={output.twitterPost} limit={280} />
        <SocialPostEditor title="Reels caption" platform="Instagram / Reels" initialContent={output.instagramCaption} limit={2200} />
        <SocialPostEditor title="YouTube description" platform="YouTube" initialContent={output.youtubeDescription} limit={5000} />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_20rem]">
        <SocialPostEditor title="SEO article draft" platform="Blog Article" initialContent={output.blogArticle} limit={9000} />
        <div className="grid gap-4">
          <AIContentCard title="SEO Title" content="Why AI Pricing Needs a New Playbook" accent="amber" />
          <AIContentCard title="Slug" content="ai-pricing-new-playbook" accent="emerald" />
          <AIContentCard title="Excerpt" content="A practical conversation about AI SaaS pricing, trust, workflow value, and human review." accent="cyan" />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {clips.slice(0, 3).map((clip) => (
          <GlassCard key={clip.id} className="overflow-hidden">
            <img src={clip.thumbnailUrl} alt="" className="aspect-video w-full object-cover" />
            <div className="p-4">
              <p className="font-semibold text-white">{clip.title}</p>
              <p className="mt-1 text-sm text-slate-400">{clip.platform}</p>
            </div>
          </GlassCard>
        ))}
      </section>
    </div>
  );
}
