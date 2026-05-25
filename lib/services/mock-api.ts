import { sleep } from "@/lib/utils";
import { clips, episodes, planningAssets, publishingTargets, reviewItems } from "@/lib/mock-data";
import type { Clip, Episode, PlanningAsset, PublishingTarget, ReviewItem, TopicIdea } from "@/lib/types";

export async function generateTopicIdeas(): Promise<TopicIdea[]> {
  await sleep(850);
  return [
    {
      id: "generated-1",
      hook: "Your podcast is the highest-leverage content source you are underusing.",
      targetAudience: "Lean B2B marketing teams",
      contentAngle: "Turn one expert recording into a full launch-week content kit.",
      difficulty: "Low"
    },
    {
      id: "generated-2",
      hook: "The best clips are not viral moments. They are decision moments.",
      targetAudience: "Founder-led content teams",
      contentAngle: "Show how clip selection should map to buying objections.",
      difficulty: "Medium"
    },
    {
      id: "generated-3",
      hook: "AI should accelerate review, not remove it.",
      targetAudience: "Trust-conscious operators",
      contentAngle: "Make the human approval layer a product advantage.",
      difficulty: "Medium"
    }
  ];
}

export async function createEpisodeDraft(data: Partial<Episode>): Promise<Episode> {
  await sleep(500);
  return {
    id: `ep-${Date.now()}`,
    projectId: data.projectId ?? "project-signal",
    title: data.title ?? "Untitled Episode",
    topic: data.topic ?? "New topic",
    goal: data.goal ?? "Create a complete content bundle",
    audience: data.audience ?? "B2B operators",
    status: "planning",
    transcriptStatus: "pending",
    postProductionStatus: "pending",
    reviewStatus: "not_started",
    publishingStatus: "not_ready",
    createdAt: new Date().toISOString(),
    progress: 10
  };
}

export async function startPostProduction(episodeId: string): Promise<Episode | undefined> {
  await sleep(750);
  return episodes.find((episode) => episode.id === episodeId) ?? episodes[0];
}

export async function approveReviewItem(id: string): Promise<ReviewItem | undefined> {
  await sleep(350);
  const item = reviewItems.find((reviewItem) => reviewItem.id === id);
  return item ? { ...item, status: "approved", progressLabel: "Approved" } : undefined;
}

export async function publishTarget(platform: PublishingTarget["platform"]): Promise<PublishingTarget> {
  await sleep(900);
  const target = publishingTargets.find((item) => item.platform === platform);
  return {
    platform,
    status: "published",
    publishedUrl: target?.publishedUrl ?? `https://podcoast.app/mock/${platform}/published-${Date.now()}`
  };
}

export async function approveClip(id: string): Promise<Clip | undefined> {
  await sleep(350);
  const clip = clips.find((clipItem) => clipItem.id === id);
  return clip ? { ...clip, status: "approved" } : undefined;
}

export async function getPlanningAsset(): Promise<PlanningAsset> {
  await sleep(250);
  return planningAssets[0];
}
