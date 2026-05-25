export type ProjectStatus = "draft" | "active" | "archived";

export type EpisodeStatus =
  | "draft"
  | "planning"
  | "scheduled"
  | "recording_ready"
  | "recorded"
  | "uploaded"
  | "processing"
  | "needs_review"
  | "approved"
  | "publishing"
  | "published"
  | "failed";

export type ProcessingStatus = "pending" | "processing" | "complete" | "failed";
export type ReviewStatus = "not_started" | "needs_review" | "changes_requested" | "approved";
export type PublishingStatus = "not_ready" | "ready" | "publishing" | "published" | "failed";

export type Platform =
  | "youtube"
  | "linkedin"
  | "website"
  | "manual"
  | "x"
  | "instagram"
  | "spotify"
  | "apple"
  | "tiktok";

export interface Project {
  id: string;
  name: string;
  niche: string;
  description: string;
  hostName: string;
  hostBio: string;
  brandColor: string;
  logoUrl: string;
  coverImageUrl: string;
  targetPlatforms: Platform[];
  status: ProjectStatus;
  createdAt: string;
  episodeCount: number;
  lastActivity: string;
}

export interface Episode {
  id: string;
  projectId: string;
  title: string;
  topic: string;
  goal: string;
  audience: string;
  status: EpisodeStatus;
  scheduledAt?: string;
  guestName?: string;
  guestEmail?: string;
  calBookingUrl?: string;
  liveKitRoomId?: string;
  recordingUrl?: string;
  transcriptStatus: ProcessingStatus;
  postProductionStatus: ProcessingStatus;
  reviewStatus: ReviewStatus;
  publishingStatus: PublishingStatus;
  createdAt: string;
  duration?: string;
  progress: number;
}

export interface TopicIdea {
  id: string;
  hook: string;
  targetAudience: string;
  contentAngle: string;
  difficulty: "Low" | "Medium" | "High";
}

export interface OutlineSection {
  id: string;
  title: string;
  bullets: string[];
}

export interface GuestQuestion {
  id: string;
  question: string;
  required: boolean;
  type: "core" | "follow_up";
}

export interface PlanningAsset {
  id: string;
  episodeId: string;
  topicIdeas: TopicIdea[];
  outline: OutlineSection[];
  guestQuestions: GuestQuestion[];
  scriptOrAgenda: string;
}

export interface Recording {
  id: string;
  episodeId: string;
  type: "livekit" | "upload";
  audioTracks: number;
  videoTracks: number;
  storageUrl: string;
  duration: string;
  status: ProcessingStatus;
}

export interface TranscriptLine {
  id: string;
  speaker: string;
  timestamp: string;
  text: string;
  confidence: number;
}

export interface AIOutput {
  id: string;
  episodeId: string;
  transcript: TranscriptLine[];
  speakerLabels: string[];
  showNotes: string[];
  titleOptions: string[];
  youtubeDescription: string;
  linkedinPost: string;
  twitterPost: string;
  instagramCaption: string;
  blogArticle: string;
  shortClips: string[];
}

export interface Clip {
  id: string;
  episodeId: string;
  title: string;
  startTime: string;
  endTime: string;
  caption: string;
  platform: "YouTube Shorts" | "LinkedIn" | "Instagram Reels";
  thumbnailUrl: string;
  status: "draft" | "needs_review" | "approved" | "exported";
  hookScore: number;
}

export interface PublishingTarget {
  platform: Extract<Platform, "youtube" | "linkedin" | "website" | "manual">;
  status: PublishingStatus;
  publishedUrl?: string;
  scheduledAt?: string;
  errorMessage?: string;
}

export interface ActivityItem {
  id: string;
  label: string;
  detail: string;
  timestamp: string;
  kind: "schedule" | "recording" | "storage" | "ai" | "review" | "publish";
}

export interface Booking {
  id: string;
  guestName: string;
  guestEmail: string;
  episodeId: string;
  scheduledTime: string;
  timezone: string;
  status: "confirmed" | "pending" | "cancelled";
  calendarInviteStatus: "sent" | "pending" | "failed";
  reminderStatus: "scheduled" | "sent" | "paused";
  liveKitRoomStatus: "not_created" | "created" | "ready";
}

export interface MediaAsset {
  id: string;
  episodeId: string;
  name: string;
  type: "recording" | "clip" | "audio_track" | "video_file" | "captions";
  duration: string;
  storageStatus: ProcessingStatus;
  createdAt: string;
  size: string;
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  status: "connected" | "not_connected" | "needs_attention";
  lastSynced: string;
  category: "Scheduling" | "Recording" | "Storage" | "Publishing" | "AI" | "Messaging";
}

export interface ReviewItem {
  id: string;
  episodeId: string;
  type: "Transcript" | "Clip" | "LinkedIn Post" | "Blog Article" | "YouTube Description";
  title: string;
  status: ReviewStatus;
  progressLabel: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Producer" | "Editor" | "Reviewer" | "Guest";
  status: "active" | "pending";
  avatar: string;
}

export interface ChartPoint {
  name: string;
  episodes?: number;
  clips?: number;
  posts?: number;
  blog?: number;
  value?: number;
}
