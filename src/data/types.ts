export type Engine = 'png2svg' | 'raster2png' | 'svgmin' | 'compress';

export interface ToolCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string[];
  sections: { h2: string; p: string[] }[];
  faq: { q: string; a: string }[];
}

export interface ToolMeta {
  slug: string;
  engine: Engine;
  accept: string;
  acceptLabel: string;
  outExt: string;
  outMime: string;
  featured?: boolean;
}
