import { LOCALES, type Locale } from '../consts';
import { toolMeta } from './toolMeta';
import type { Engine, ToolCopy, ToolMeta } from './types';
import { copy as en } from './copy/en';
import { copy as ru } from './copy/ru';
import { copy as es } from './copy/es';
import { copy as de } from './copy/de';
import { copy as fr } from './copy/fr';

export type { Engine, ToolCopy };

const copyByLocale: Record<Locale, Record<string, ToolCopy>> = { en, ru, es, de, fr };

export interface Tool extends ToolMeta {
  copy: Record<Locale, ToolCopy>;
}

export const tools: Tool[] = toolMeta.map((meta) => {
  const copy = Object.fromEntries(
    LOCALES.map((l) => [l, copyByLocale[l][meta.slug] ?? copyByLocale.en[meta.slug]])
  ) as Record<Locale, ToolCopy>;
  return { ...meta, copy };
});

export const featuredTool = tools.find((t) => t.featured) ?? tools[0];

export function getTool(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}
