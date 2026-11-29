export type CreatorStatus = "PUBLISHED" | "PENDING_REVIEW";

export interface SocialAccount {
  platform: "YouTube" | "TikTok" | "Instagram" | "Twitch" | "X";
  handle: string;
  profileUrl: string;
  isVerified: boolean;
  followerCount: string;
}

export interface MilestoneEvent {
  id: string;
  eventDate: string;
  title: string;
  description: string;
  category: "Viral" | "Award" | "Controversy" | "Collab";
  referenceUrl: string;
}

export interface MediaAsset {
  id: string;
  imageUrl: string;
  caption: string;
  takenDate: string;
  sourceCredit: string;
}

export interface CreatorRelationship {
  id: string;
  targetCreatorId: string | null;
  targetSlug?: string;
  targetName: string;
  relationType: "SPOUSE" | "PARTNER" | "CHILD" | "PARENT" | "SIBLING" | "COLLABORATOR";
  avatarUrl?: string;
}

export interface Creator {
  id: string;
  slug: string;
  primaryName: string;
  aliases: string[];
  bio: string;
  birthDate: string;
  nationality: string;
  category: "Gaming" | "Lifestyle" | "Comedy" | "Technology" | "Music" | "Education";
  avatarUrl: string;
  coverUrl: string;
  status: CreatorStatus;
  socialAccounts: SocialAccount[];
  milestones: MilestoneEvent[];
  media: MediaAsset[];
  relationships: CreatorRelationship[];
  updatedAt: string;
  articleLength: string;
}
