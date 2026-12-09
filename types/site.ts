export type SiteConfig = {
  groupName: string;
  name: string;
  /** Nombre completo, como lo firma el grupo. */
  officialName: string;
  shortName: string;
  tagline: string;
  description: string;
  footerDescription: string;
  email?: string;
  pressEmail?: string;
  instagramUrl: string;
  instagramHandle: string;
  facebookUrl?: string;
  youtubeUrl?: string;
  phone?: string;
  city: string;
};

export type SocialLink = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

export type SiteHighlight = {
  kicker: string;
  title: string;
  description: string;
};
