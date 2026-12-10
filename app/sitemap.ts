import type { MetadataRoute } from 'next';
import { DECKS } from '@/lib/content/decks';
import { CLASSES, classSlug } from '@/lib/ncert/catalog';
import { absoluteUrl } from '@/lib/seo';
import { LEARNING_TOOLS } from '@/lib/tools';

export const dynamic = 'force-static';

export const SITEMAP_PATHS: readonly string[] = [
  '/',
  ...LEARNING_TOOLS.map((t) => t.href),
  ...CLASSES.map((n) => `/ncert/${classSlug(n)}/`),
  ...DECKS.map((d) => `/explainers/${d.slug}/`),
  '/privacy/',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return SITEMAP_PATHS.map((path) => ({ url: absoluteUrl(path), lastModified }));
}
