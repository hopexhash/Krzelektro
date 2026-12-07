/** Gedeelde typen voor de inhoudsbestanden. Teksten mogen [link](/pad) en **vet** bevatten (zie lib/rich.ts). */
export interface Section {
  id?: string;
  h2: string;
  body: string[];
  list?: string[];
  items?: { h3: string; text: string }[];
  /** Alinea's na de lijst/blokken */
  after?: string[];
}

export interface LinkCard {
  href: string;
  title: string;
  text: string;
  more?: string;
}

export interface Faq {
  q: string;
  a: string;
}
