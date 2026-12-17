export interface Page {
  TITLE: string;
  DESCRIPTION: string;
}

export interface Site extends Page {
  AUTHOR: string;
  ROLE: string;
  TAGLINE: string;
  EMAIL: string;
  GITHUB: string;
}

export type Links = {
  TEXT: string;
  HREF: string;
}[];

export type Socials = {
  NAME: string;
  ICON: string;
  TEXT: string;
  HREF: string;
}[];

export interface Features {
  SHOW_EXPERIENCE: boolean;
  SHOW_STACK: boolean;
  SHOW_CONTACT: boolean;
}
