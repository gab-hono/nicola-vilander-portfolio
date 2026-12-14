import type { StaticImageData } from "next/image";

/** Section anchors used by the navigation. */
export type SectionId = "about" | "works" | "press" | "contact";

export type ImageAsset = {
  /** Static import, so next/image knows width, height and blur placeholder. */
  src: StaticImageData;
  alt: string;
  /** Per-image credit, only when it differs from the project credit. */
  credit?: string;
  /** CSS object-position focal point when the frame crops the photo, e.g. "50% 25%". Default: centre. */
  position?: string;
};

/**
 * A labelled list shown under a text, e.g. conferences or productions.
 * Items, like body texts, accept _underscores_ around work titles to set them in italics.
 */
export type TextList = {
  label: string;
  items: string[];
};

export type Video = {
  title: string;
  provider: "youtube" | "vimeo";
  /** The video ID only, not the full URL. */
  id: string;
};

export type Project = {
  /** URL anchor, e.g. "action-is-overtaken" → /#action-is-overtaken */
  slug: string;
  title: string;
  /** Free text, en dash with spaces for ranges: "2017", "2018 – 2019", "2020 – ongoing". */
  years: string;
  /** null until Nícola confirms it. */
  role: string | null;
  /** Accepts _underscores_ around work titles to set them in italics; "\n\n" separates paragraphs. */
  description: string;
  lists?: TextList[];
  /** null until the photo arrives; the component renders a placeholder. */
  leadImage: ImageAsset | null;
  /**
   * "wide": the lead image spans the full width at its own proportions, text underneath.
   * For panoramic images that a 3:2 frame would crop (A More-than-Human Opera). Default: image beside text.
   */
  leadLayout?: "wide";
  gallery: ImageAsset[];
  videos: Video[];
  /** Project-level credit line, e.g. "Photos: Eduardo Vial Paúl (2019)". */
  credits: string | null;
  /**
   * The work's own colour (title and rule above its text), taken from its lead photo and
   * lightened to 7:1 against the background so it also works for small text.
   * null for black-and-white work or without a photo: the title stays in the foreground colour.
   */
  accent: string | null;
};

export type PressItem = {
  /** Original headline, in the language it was published in. */
  title: string;
  /** BCP 47 language of the title when it is not English, e.g. "es", so screen readers switch voice. */
  lang?: string;
  /** English translation shown after a non-English title. */
  translation?: string;
  outlet: string;
  /** Free text, e.g. "July 2023". */
  date: string | null;
  url: string;
};

export type AboutBlock = {
  title: string;
  /** Accepts _underscores_ around work titles to set them in italics. */
  body: string;
  lists?: TextList[];
  image: ImageAsset | null;
  credits: string | null;
};

export type About = {
  bio: string;
  /** Image next to the bio (still from 'Action is Overtaken'). */
  bioImage: ImageAsset | null;
  linesOfInquiry: string[];
  practice: AboutBlock;
  research: AboutBlock;
};

export type Site = {
  /** Canonical production URL, no trailing slash. Used as metadataBase for Open Graph. */
  url: string;
  /** Short name for nav and metadata. */
  name: string;
  /** Full name for the hero. */
  fullName: string;
  roles: string[];
  heroImage: ImageAsset | null;
  email: string;
  linkedinUrl: string;
};