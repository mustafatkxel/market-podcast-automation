import type {
  ActivityItem,
  AIOutput,
  Booking,
  ChartPoint,
  Clip,
  Episode,
  Integration,
  MediaAsset,
  PlanningAsset,
  Project,
  PublishingTarget,
  Recording,
  ReviewItem,
  TeamMember
} from "@/lib/types";

export const projects: Project[] = [
  {
    id: "project-signal",
    name: "Signal & Story",
    niche: "B2B SaaS growth",
    description: "Founder-led conversations about category creation, product storytelling, and operational growth.",
    hostName: "Maya Chen",
    hostBio: "Maya is a product marketer turned founder interviewing operators building durable SaaS brands.",
    brandColor: "#22d3ee",
    logoUrl: "/brand/signal-logo.svg",
    coverImageUrl: "/brand/signal-cover.svg",
    targetPlatforms: ["youtube", "linkedin", "website", "manual"],
    status: "active",
    createdAt: "2026-02-14T10:00:00.000Z",
    episodeCount: 18,
    lastActivity: "Transcript approved 18 minutes ago"
  },
  {
    id: "project-build-room",
    name: "The Build Room",
    niche: "AI product operations",
    description: "Tactical episodes for teams shipping AI workflow products into regulated environments.",
    hostName: "Noah Ellis",
    hostBio: "Noah leads product systems for enterprise AI teams and hosts crisp operator interviews.",
    brandColor: "#a78bfa",
    logoUrl: "/brand/build-room-logo.svg",
    coverImageUrl: "/brand/build-room-cover.svg",
    targetPlatforms: ["youtube", "linkedin", "website"],
    status: "active",
    createdAt: "2026-03-01T11:30:00.000Z",
    episodeCount: 9,
    lastActivity: "Guest booking confirmed yesterday"
  },
  {
    id: "project-revenue-lab",
    name: "Revenue Lab Notes",
    niche: "GTM leadership",
    description: "A practical field guide for sales, success, and marketing leaders building repeatable revenue engines.",
    hostName: "Ari Patel",
    hostBio: "Ari advises growth teams and translates the best conversations into useful playbooks.",
    brandColor: "#f59e0b",
    logoUrl: "/brand/revenue-logo.svg",
    coverImageUrl: "/brand/revenue-cover.svg",
    targetPlatforms: ["linkedin", "website", "manual"],
    status: "draft",
    createdAt: "2026-04-20T08:15:00.000Z",
    episodeCount: 2,
    lastActivity: "Brand kit updated 3 days ago"
  }
];

export const episodes: Episode[] = [
  {
    id: "ep-ai-pricing",
    projectId: "project-signal",
    title: "Why AI Pricing Needs a New Playbook",
    topic: "How usage, value, and trust reshape AI SaaS pricing.",
    goal: "Turn a technical pricing conversation into founder-ready launch content.",
    audience: "B2B SaaS founders and product marketing leaders",
    status: "needs_review",
    scheduledAt: "2026-05-22T19:00:00.000Z",
    guestName: "Elena Brooks",
    guestEmail: "elena@northstar.ai",
    calBookingUrl: "https://cal.com/signal-story/ai-pricing",
    liveKitRoomId: "lk_signal_ai_pricing",
    recordingUrl: "s3://podcoast/signal/ai-pricing/master.mp4",
    transcriptStatus: "complete",
    postProductionStatus: "complete",
    reviewStatus: "needs_review",
    publishingStatus: "ready",
    createdAt: "2026-05-18T13:10:00.000Z",
    duration: "42:16",
    progress: 78
  },
  {
    id: "ep-founder-led",
    projectId: "project-signal",
    title: "Founder-Led Content Without the Burnout",
    topic: "Building a repeatable podcast engine from expert conversations.",
    goal: "Create clips and a LinkedIn thought-leadership post for next week's launch.",
    audience: "Solo founders, creators, and lean marketing teams",
    status: "processing",
    scheduledAt: "2026-05-21T16:30:00.000Z",
    guestName: "Marcus Reed",
    guestEmail: "marcus@prismops.co",
    calBookingUrl: "https://cal.com/signal-story/founder-led",
    liveKitRoomId: "lk_signal_founder_led",
    recordingUrl: "r2://podcoast/signal/founder-led/source.mov",
    transcriptStatus: "complete",
    postProductionStatus: "processing",
    reviewStatus: "not_started",
    publishingStatus: "not_ready",
    createdAt: "2026-05-17T09:40:00.000Z",
    duration: "37:04",
    progress: 52
  },
  {
    id: "ep-category",
    projectId: "project-signal",
    title: "Category Design for Quiet Markets",
    topic: "How to make a non-obvious market feel urgent and legible.",
    goal: "Produce YouTube metadata, show notes, and three proof-point clips.",
    audience: "Marketing leaders at enterprise startups",
    status: "published",
    scheduledAt: "2026-05-09T18:00:00.000Z",
    guestName: "Iris Okafor",
    guestEmail: "iris@studioeast.com",
    calBookingUrl: "https://cal.com/signal-story/category",
    liveKitRoomId: "lk_signal_category",
    recordingUrl: "https://cdn.podcoast.app/signal/category-design.mp4",
    transcriptStatus: "complete",
    postProductionStatus: "complete",
    reviewStatus: "approved",
    publishingStatus: "published",
    createdAt: "2026-05-05T12:00:00.000Z",
    duration: "48:10",
    progress: 100
  },
  {
    id: "ep-ai-governance",
    projectId: "project-build-room",
    title: "AI Governance That Product Teams Actually Use",
    topic: "Operational guardrails, approvals, and audit trails for AI feature teams.",
    goal: "Prepare guest questions and a publishable outline before recording.",
    audience: "Product ops and platform leaders",
    status: "scheduled",
    scheduledAt: "2026-05-26T15:00:00.000Z",
    guestName: "Priya Sethi",
    guestEmail: "priya@compliancekit.io",
    calBookingUrl: "https://cal.com/build-room/governance",
    liveKitRoomId: "lk_build_governance",
    transcriptStatus: "pending",
    postProductionStatus: "pending",
    reviewStatus: "not_started",
    publishingStatus: "not_ready",
    createdAt: "2026-05-20T17:20:00.000Z",
    progress: 24
  },
  {
    id: "ep-sales-review",
    projectId: "project-revenue-lab",
    title: "The Weekly Revenue Review That Changes Behavior",
    topic: "How operating cadence creates accountability without theater.",
    goal: "Generate a short blog and internal LinkedIn post.",
    audience: "VP Sales and revenue operations leaders",
    status: "uploaded",
    recordingUrl: "r2://podcoast/revenue/weekly-review.wav",
    transcriptStatus: "pending",
    postProductionStatus: "pending",
    reviewStatus: "not_started",
    publishingStatus: "not_ready",
    createdAt: "2026-05-16T10:10:00.000Z",
    duration: "31:42",
    progress: 34
  },
  {
    id: "ep-retention",
    projectId: "project-build-room",
    title: "Retention Signals Hiding in Support Tickets",
    topic: "Using frontline language to shape product roadmap priorities.",
    goal: "Create five clips for LinkedIn and a summary article.",
    audience: "Product managers and customer success leaders",
    status: "planning",
    transcriptStatus: "pending",
    postProductionStatus: "pending",
    reviewStatus: "not_started",
    publishingStatus: "not_ready",
    createdAt: "2026-05-19T07:35:00.000Z",
    progress: 16
  }
];

export const planningAssets: PlanningAsset[] = [
  {
    id: "plan-ai-pricing",
    episodeId: "ep-ai-pricing",
    topicIdeas: [
      {
        id: "topic-1",
        hook: "The pricing page is no longer the source of truth.",
        targetAudience: "AI SaaS founders",
        contentAngle: "Explain why usage-based pricing breaks when value is not linear.",
        difficulty: "Medium"
      },
      {
        id: "topic-2",
        hook: "Your AI feature looks cheap until support costs arrive.",
        targetAudience: "Product leaders",
        contentAngle: "Frame cost, inference, and human review as one packaging decision.",
        difficulty: "High"
      },
      {
        id: "topic-3",
        hook: "Customers do not buy tokens. They buy confidence.",
        targetAudience: "GTM leaders",
        contentAngle: "Turn technical pricing into outcome-based messaging.",
        difficulty: "Low"
      }
    ],
    outline: [
      { id: "outline-1", title: "Intro", bullets: ["Open with the trust gap", "Define the pricing problem"] },
      { id: "outline-2", title: "Main talking points", bullets: ["Usage spikes", "Outcome anchors", "Review labor"] },
      { id: "outline-3", title: "Guest intro", bullets: ["Elena's work at Northstar", "What changed in buyer calls"] },
      { id: "outline-4", title: "CTA", bullets: ["Invite listeners to download the pricing checklist"] }
    ],
    guestQuestions: [
      { id: "q1", question: "What did teams misunderstand first about AI pricing?", required: true, type: "core" },
      { id: "q2", question: "Where does usage-based pricing create customer anxiety?", required: true, type: "core" },
      { id: "q3", question: "What packaging signal builds trust fastest?", required: false, type: "follow_up" }
    ],
    scriptOrAgenda:
      "A tight operator conversation: frame the new pricing problem, unpack real packaging tradeoffs, then leave listeners with a practical decision checklist."
  }
];

export const recordings: Recording[] = [
  {
    id: "rec-ai-pricing",
    episodeId: "ep-ai-pricing",
    type: "livekit",
    audioTracks: 2,
    videoTracks: 2,
    storageUrl: "s3://podcoast/signal/ai-pricing/master.mp4",
    duration: "42:16",
    status: "complete"
  },
  {
    id: "rec-founder-led",
    episodeId: "ep-founder-led",
    type: "livekit",
    audioTracks: 2,
    videoTracks: 2,
    storageUrl: "r2://podcoast/signal/founder-led/source.mov",
    duration: "37:04",
    status: "processing"
  },
  {
    id: "rec-sales-review",
    episodeId: "ep-sales-review",
    type: "upload",
    audioTracks: 1,
    videoTracks: 0,
    storageUrl: "r2://podcoast/revenue/weekly-review.wav",
    duration: "31:42",
    status: "complete"
  }
];

export const aiOutputs: AIOutput[] = [
  {
    id: "output-ai-pricing",
    episodeId: "ep-ai-pricing",
    speakerLabels: ["Maya Chen", "Elena Brooks"],
    transcript: [
      {
        id: "t1",
        speaker: "Maya Chen",
        timestamp: "00:00",
        text: "Welcome back to Signal & Story. Today we are unpacking why AI pricing needs a new playbook.",
        confidence: 0.98
      },
      {
        id: "t2",
        speaker: "Elena Brooks",
        timestamp: "01:12",
        text: "The old packaging model assumed predictable cost and predictable customer behavior. AI products violate both assumptions.",
        confidence: 0.96
      },
      {
        id: "t3",
        speaker: "Maya Chen",
        timestamp: "05:38",
        text: "So the customer is not asking how many tokens they get. They are asking how much risk the product removes.",
        confidence: 0.97
      },
      {
        id: "t4",
        speaker: "Elena Brooks",
        timestamp: "12:44",
        text: "Exactly. The strongest teams price the workflow, not the model call.",
        confidence: 0.95
      }
    ],
    showNotes: [
      "Why AI cost curves change packaging decisions",
      "How to move from token logic to workflow value",
      "Where human review belongs in pricing conversations",
      "A launch checklist for AI product marketers"
    ],
    titleOptions: [
      "Why AI Pricing Needs a New Playbook",
      "Stop Pricing AI Products Like SaaS Add-ons",
      "The AI Pricing Mistake Quietly Hurting Trust"
    ],
    youtubeDescription:
      "Maya Chen talks with Elena Brooks about why AI pricing breaks old SaaS packaging assumptions, how teams can explain usage, and what customers really need to trust before they buy.",
    linkedinPost:
      "AI pricing is not a token math problem. It is a trust problem. In this episode, Elena Brooks explains why the best teams price the workflow, not the model call.",
    twitterPost:
      "AI pricing hot take: customers do not buy tokens. They buy confidence that the workflow will work when it matters.",
    instagramCaption:
      "Pricing AI products? Start with the workflow value, then explain the usage logic. New episode clip from Signal & Story.",
    blogArticle:
      "AI pricing has become a strategic positioning problem. The companies that win are not simply exposing compute costs; they are helping buyers understand where value is created and where risk is reduced.",
    shortClips: ["clip-trust", "clip-workflow", "clip-review"]
  }
];

export const clips: Clip[] = [
  {
    id: "clip-trust",
    episodeId: "ep-ai-pricing",
    title: "Customers do not buy tokens",
    startTime: "05:34",
    endTime: "06:18",
    caption: "Price around confidence, not model calls.",
    platform: "LinkedIn",
    thumbnailUrl: "/clips/ai-pricing-trust.svg",
    status: "needs_review",
    hookScore: 92
  },
  {
    id: "clip-workflow",
    episodeId: "ep-ai-pricing",
    title: "Price the workflow",
    startTime: "12:38",
    endTime: "13:22",
    caption: "The strongest AI companies package workflow value.",
    platform: "YouTube Shorts",
    thumbnailUrl: "/clips/ai-pricing-workflow.svg",
    status: "approved",
    hookScore: 88
  },
  {
    id: "clip-review",
    episodeId: "ep-ai-pricing",
    title: "Human review is part of the product",
    startTime: "24:10",
    endTime: "25:02",
    caption: "Review labor changes how AI products should be priced.",
    platform: "Instagram Reels",
    thumbnailUrl: "/clips/ai-pricing-review.svg",
    status: "needs_review",
    hookScore: 84
  },
  {
    id: "clip-burnout",
    episodeId: "ep-founder-led",
    title: "Content engines need recovery loops",
    startTime: "08:04",
    endTime: "08:48",
    caption: "Founder-led content should compound without draining the founder.",
    platform: "LinkedIn",
    thumbnailUrl: "/clips/founder-led-loop.svg",
    status: "draft",
    hookScore: 79
  }
];

export const publishingTargets: PublishingTarget[] = [
  {
    platform: "youtube",
    status: "ready",
    scheduledAt: "2026-05-23T15:00:00.000Z"
  },
  {
    platform: "linkedin",
    status: "published",
    publishedUrl: "https://linkedin.com/company/signal-story/posts/ai-pricing"
  },
  {
    platform: "website",
    status: "ready"
  },
  {
    platform: "manual",
    status: "published",
    publishedUrl: "https://cdn.podcoast.app/signal/ai-pricing/bundle.zip"
  }
];

export const activities: ActivityItem[] = [
  {
    id: "a1",
    label: "Guest booking confirmed",
    detail: "Elena Brooks accepted the Cal.com invite for AI pricing.",
    timestamp: "2026-05-22T07:40:00.000Z",
    kind: "schedule"
  },
  {
    id: "a2",
    label: "LiveKit room created",
    detail: "Room lk_signal_ai_pricing is ready with host and guest links.",
    timestamp: "2026-05-22T07:05:00.000Z",
    kind: "recording"
  },
  {
    id: "a3",
    label: "Recording uploaded to R2",
    detail: "Founder-led content source file stored and queued.",
    timestamp: "2026-05-21T19:20:00.000Z",
    kind: "storage"
  },
  {
    id: "a4",
    label: "Transcript generated",
    detail: "AI Pricing transcript completed with two speaker labels.",
    timestamp: "2026-05-21T15:42:00.000Z",
    kind: "ai"
  },
  {
    id: "a5",
    label: "3 clips ready for review",
    detail: "The AI clipping pass found high-signal moments for social.",
    timestamp: "2026-05-21T14:18:00.000Z",
    kind: "review"
  },
  {
    id: "a6",
    label: "LinkedIn post approved",
    detail: "Maya approved the post for publishing.",
    timestamp: "2026-05-20T21:05:00.000Z",
    kind: "publish"
  }
];

export const bookings: Booking[] = [
  {
    id: "booking-1",
    guestName: "Priya Sethi",
    guestEmail: "priya@compliancekit.io",
    episodeId: "ep-ai-governance",
    scheduledTime: "2026-05-26T15:00:00.000Z",
    timezone: "America/New_York",
    status: "confirmed",
    calendarInviteStatus: "sent",
    reminderStatus: "scheduled",
    liveKitRoomStatus: "ready"
  },
  {
    id: "booking-2",
    guestName: "Marcus Reed",
    guestEmail: "marcus@prismops.co",
    episodeId: "ep-founder-led",
    scheduledTime: "2026-05-21T16:30:00.000Z",
    timezone: "America/Los_Angeles",
    status: "confirmed",
    calendarInviteStatus: "sent",
    reminderStatus: "sent",
    liveKitRoomStatus: "ready"
  }
];

export const mediaAssets: MediaAsset[] = [
  {
    id: "media-1",
    episodeId: "ep-ai-pricing",
    name: "AI Pricing master video",
    type: "recording",
    duration: "42:16",
    storageStatus: "complete",
    createdAt: "2026-05-21T13:00:00.000Z",
    size: "4.2 GB"
  },
  {
    id: "media-2",
    episodeId: "ep-ai-pricing",
    name: "Maya isolated audio",
    type: "audio_track",
    duration: "42:16",
    storageStatus: "complete",
    createdAt: "2026-05-21T13:02:00.000Z",
    size: "384 MB"
  },
  {
    id: "media-3",
    episodeId: "ep-founder-led",
    name: "Founder-led source MOV",
    type: "video_file",
    duration: "37:04",
    storageStatus: "processing",
    createdAt: "2026-05-21T19:20:00.000Z",
    size: "3.8 GB"
  },
  {
    id: "media-4",
    episodeId: "ep-ai-pricing",
    name: "Price the workflow short",
    type: "clip",
    duration: "00:44",
    storageStatus: "complete",
    createdAt: "2026-05-21T16:44:00.000Z",
    size: "92 MB"
  }
];

export const integrations: Integration[] = [
  {
    id: "cal",
    name: "Cal.com",
    description: "Guest scheduling, timezone handling, booking webhooks, and calendar invites.",
    status: "connected",
    lastSynced: "12 minutes ago",
    category: "Scheduling"
  },
  {
    id: "livekit",
    name: "LiveKit Cloud",
    description: "Podcast rooms, participant links, isolated tracks, and real-time recording status.",
    status: "connected",
    lastSynced: "24 minutes ago",
    category: "Recording"
  },
  {
    id: "r2",
    name: "Cloudflare R2",
    description: "Durable source media, clip renders, transcript files, and export bundles.",
    status: "connected",
    lastSynced: "5 minutes ago",
    category: "Storage"
  },
  {
    id: "youtube",
    name: "YouTube",
    description: "Upload approved episodes and export metadata for long-form and Shorts.",
    status: "needs_attention",
    lastSynced: "Token expires soon",
    category: "Publishing"
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    description: "Publish reviewed posts and copy approved thought-leadership assets.",
    status: "connected",
    lastSynced: "1 hour ago",
    category: "Publishing"
  },
  {
    id: "cms",
    name: "Website / Blog CMS",
    description: "Publish approved articles or export Markdown and HTML.",
    status: "not_connected",
    lastSynced: "Not configured",
    category: "Publishing"
  },
  {
    id: "ai",
    name: "AI Provider",
    description: "Transcription, show notes, titles, captions, posts, blogs, and clip suggestions.",
    status: "connected",
    lastSynced: "Live",
    category: "AI"
  },
  {
    id: "email",
    name: "Email / Reminders",
    description: "Guest reminders, review notifications, and publish-ready alerts.",
    status: "connected",
    lastSynced: "35 minutes ago",
    category: "Messaging"
  }
];

export const reviewItems: ReviewItem[] = [
  {
    id: "review-1",
    episodeId: "ep-ai-pricing",
    type: "Transcript",
    title: "AI Pricing transcript",
    status: "approved",
    progressLabel: "Speaker labels verified"
  },
  {
    id: "review-2",
    episodeId: "ep-ai-pricing",
    type: "Clip",
    title: "Customers do not buy tokens",
    status: "needs_review",
    progressLabel: "2 of 3 clips approved"
  },
  {
    id: "review-3",
    episodeId: "ep-ai-pricing",
    type: "LinkedIn Post",
    title: "Trust problem positioning post",
    status: "approved",
    progressLabel: "Ready to publish"
  },
  {
    id: "review-4",
    episodeId: "ep-ai-pricing",
    type: "Blog Article",
    title: "AI pricing is a positioning problem",
    status: "needs_review",
    progressLabel: "Needs editor pass"
  },
  {
    id: "review-5",
    episodeId: "ep-ai-pricing",
    type: "YouTube Description",
    title: "Long-form YouTube metadata",
    status: "needs_review",
    progressLabel: "Chapters detected"
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: "team-1",
    name: "Maya Chen",
    email: "maya@signalstory.co",
    role: "Owner",
    status: "active",
    avatar: "MC"
  },
  {
    id: "team-2",
    name: "Jon Bell",
    email: "jon@signalstory.co",
    role: "Producer",
    status: "active",
    avatar: "JB"
  },
  {
    id: "team-3",
    name: "Leah Ortiz",
    email: "leah@signalstory.co",
    role: "Editor",
    status: "active",
    avatar: "LO"
  },
  {
    id: "team-4",
    name: "Rina Shah",
    email: "rina@signalstory.co",
    role: "Reviewer",
    status: "pending",
    avatar: "RS"
  }
];

export const dashboardStats = [
  { label: "Episodes created", value: "29", delta: "+4 this month" },
  { label: "Hours processed", value: "61.7", delta: "12.4h in queue" },
  { label: "Clips generated", value: "146", delta: "18 need review" },
  { label: "Posts ready", value: "11", delta: "Across 3 episodes" },
  { label: "Published links", value: "42", delta: "YouTube, LinkedIn, blog" },
  { label: "Storage used", value: "318 GB", delta: "R2 bucket healthy" }
];

export const processedOverTime: ChartPoint[] = [
  { name: "Jan", episodes: 4 },
  { name: "Feb", episodes: 6 },
  { name: "Mar", episodes: 5 },
  { name: "Apr", episodes: 7 },
  { name: "May", episodes: 7 }
];

export const assetMix: ChartPoint[] = [
  { name: "Clips", value: 146 },
  { name: "Posts", value: 88 },
  { name: "Blogs", value: 23 },
  { name: "Metadata", value: 41 }
];

export const publishingDistribution: ChartPoint[] = [
  { name: "Published", value: 42 },
  { name: "Ready", value: 11 },
  { name: "Needs review", value: 18 },
  { name: "Failed", value: 2 }
];

export const platformViews = [
  { platform: "YouTube", views: "18.4K", engagement: "7.8%", status: "Connected" },
  { platform: "LinkedIn", views: "42.9K", engagement: "5.1%", status: "Connected" },
  { platform: "Website", views: "6.7K", engagement: "3.4%", status: "Manual" },
  { platform: "Manual exports", views: "19", engagement: "Bundles", status: "Ready" }
];
