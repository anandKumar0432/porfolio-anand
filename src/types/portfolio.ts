export type ProjectCategory = 'Full-Stack' | 'Systems' | 'Open Source';

export interface SocialLinks {
  github: string;
  linkedin: string;
  leetcode: string;
  x?: string;
  website?: string;
}

export interface ProfileData {
  name: string;
  wordmark: string;
  roleTitle: string;
  kicker: string;
  headline: string;
  bio: string;
  location: string;
  phone: string;
  email: string;
  availabilityStat: string;
  primaryStat: string;
  secondaryStat: string;
  bannerBadge: string;
  bannerText: string;
  bannerLinkLabel: string;
  bannerVisible: boolean;
  resumePdfUrl: string;
  socials: SocialLinks;
}

export interface GlobePin {
  id: string;
  title: string;
  subtitle: string;
  lat: number;
  lng: number;
  intensity: number; // 0.35 to 1.0 spike height multiplier
  accent: boolean;
  featured: boolean;
  projectId?: string;
}

export interface StackItem {
  id: string;
  name: string;
  iconKey: string;
  category: 'Languages' | 'Frameworks' | 'Databases' | 'Tools';
  note: string;
}

export interface SkillGroup {
  label: string;
  items: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  year: string;
  role: string;
  stack: string[];
  imageUrl?: string;
  accentCode: string;
  problem: string;
  architecture: string;
  outcomes: ProjectMetric[];
  highlights: string[];
  liveUrl: string;
  repoUrl: string;
}

export type TimelineType = 'Experience' | 'Education';

export interface TimelineEntry {
  id: string;
  type: TimelineType;
  organization: string;
  title: string;
  subtitleMeta?: string;
  location: string;
  period: string;
  scoreLabel?: string;
  techUsed?: string;
  summary: string;
  bullets: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  highlight: string;
}

export interface ArticleBlock {
  type: 'heading' | 'paragraph' | 'code' | 'quote' | 'list';
  content: string;
  language?: string;
  items?: string[];
}

export interface Article {
  id: string;
  title: string;
  date: string;
  readTime: string;
  topic: string;
  excerpt: string;
  blocks: ArticleBlock[];
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface PortfolioData {
  profile: ProfileData;
  globePins: GlobePin[];
  stack: StackItem[];
  skillGroups: SkillGroup[];
  projects: Project[];
  timeline: TimelineEntry[];
  certifications: CertificationItem[];
  articles: Article[];
}
