export interface StepImage {
  src: string;
  alt: string;
  /** A short visible label under the image, e.g. "before" */
  caption?: string;
  /** A desktop screenshot with no frame of its own: rounder corners, and no wider than the text when shown alone */
  desktop?: boolean;
  /** One component rather than a whole screen, shown near its real size instead of filling the column */
  component?: boolean;
}

export interface ProcessStep {
  number: number;
  title: string;
  body: string;
  image?: StepImage;
}

export interface ProjectProcess {
  summary: string;
  /** Screens of the finished product, shown first as entry 00 */
  shipped?: StepImage[];
  steps: ProcessStep[];
  decisions?: string[];
}

export interface GDGAssets {
  banner?: string;
  thumbnail?: string;
  presentation?: string;
  video?: string;
}

export interface GDGEvent {
  id: number;
  title: string;
  status?: 'rescheduled';
  role?: string;
  description: string;
  assets: GDGAssets;
}

export interface Project {
  id: number;
  slug: string;
  name: string;
  description: string;
  /** One line for the "also built" list, used when the project has no case study */
  tagline?: string;
  /** Too thin for its own page yet: listed on home as plain text, left out of the sitemap */
  unlinked?: boolean;
  mode: 'Engineering' | 'Design' | 'Design + Engineering';
  tags: string[];
  url?: string;
  designUrl?: string;
  process?: ProjectProcess;
}

export interface Talk {
  id: number;
  title: string;
  event: string;
  date?: string;
  description: string;
  links: { label: string; url: string }[];
}
