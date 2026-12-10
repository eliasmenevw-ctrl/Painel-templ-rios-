/**
 * Tipos centrais do PORTAL TEMPLÁRIOS.
 */

export interface ServerConfig {
  id: string;
  slug: string;
  name: string;
  mapName: string;
  active: boolean;
  modeLabel: string;
  platformLabel: string;
  bannerImage: string | null;
  discordInviteUrl: string | null;
  discordPlaceholderNote: string;
}

export interface BookBlock {
  type: 'h1' | 'h2' | 'p';
  text: string;
}

export interface BookSection {
  id: string;
  kind: 'cover' | 'content';
  title: string;
  blocks: BookBlock[];
}

export interface BookJsonDocument {
  title?: string;
  author?: string;
  map?: string;
  edition?: string;
  tagline?: string;
  sections: Array<{
    id: string;
    title: string;
    blocks: BookBlock[];
  }>;
}

export interface BookChronicle {
  id: string;
  serverSlug: string;
  mapName: string;
  active: boolean;
  title: string | null;
  author: string | null;
  year?: string | null;
  subtitle?: string | null;
  quoteLines: string[];
  synopsisParagraphs?: string[];
  coverImage: string | null;
  jsonPath: string | null;
  pdfPath?: string | null;
  pdfDownloadName?: string | null;
}
