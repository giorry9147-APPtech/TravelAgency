import type { CtaLink } from "./layout";

export type AboutHeroContent = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  image: {
    src: string;
    alt: string;
  };
  trustPoints: string[];
  primaryCta: CtaLink;
  secondaryCta?: CtaLink;
};

export type StoryBlock = {
  title: string;
  body: string;
};

export type BrandStoryContent = {
  eyebrow?: string;
  title: string;
  intro: string;
  blocks: StoryBlock[];
  differentiators: string[];
};

export type MissionVisionContent = {
  mission: string;
  vision: string;
  promise?: string;
};

export type ValueIconKey =
  | "heart"
  | "map"
  | "shield"
  | "users"
  | "sparkles"
  | "calendar";

export type ValueItem = {
  id: string;
  title: string;
  description: string;
  example?: string;
  iconKey?: ValueIconKey;
};

export type WhyChooseItem = {
  id: string;
  title: string;
  description: string;
  proofLine?: string;
  iconKey?: ValueIconKey;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: {
    src: string;
    alt: string;
  };
  favoritePlace?: string;
};

export type StatItem = {
  label: string;
  value: string;
  note?: string;
};

export type BrandCTAContent = {
  eyebrow?: string;
  title: string;
  description?: string;
  primary: CtaLink;
  secondary?: CtaLink;
};

export type AboutPageData = {
  hero: AboutHeroContent;
  story: BrandStoryContent;
  missionVision: MissionVisionContent;
  values: ValueItem[];
  whyChoose: WhyChooseItem[];
  team: TeamMember[];
  stats: StatItem[];
  testimonials: string[];
  cta: BrandCTAContent;
};
