// SEO helpers for Oriz Learning (basePath: /learning on https://oriz.in).
import type { Metadata } from 'next';

export const BASE_PATH = '/learning';

export const SITE = {
  name: 'Oriz Learning',
  brand: 'Oriz',
  origin: 'https://oriz.in',
  basePath: BASE_PATH,
  url: `https://oriz.in${BASE_PATH}`,
  locale: 'en_IN',
  tagline: 'Free NCERT textbooks, spaced-repetition flashcards, timed mock tests, and study explainers.',
} as const;

export interface Crumb {
  readonly label: string;
  readonly href: string;
}

export interface HowToStep {
  readonly title: string;
  readonly text: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface PageMetaInput {
  readonly title: string;
  readonly description: string;
  /** Route path relative to /learning (for example '/' or '/ncert/' or '/flashcards/'). */
  readonly pathname: string;
  readonly noindex?: boolean;
}

/** Joins the site origin and /learning basePath with a route path. */
export function absoluteUrl(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const fullPath =
    clean === '/' ? `${BASE_PATH}/` : `${BASE_PATH}${clean.endsWith('/') ? clean : `${clean}/`}`;
  return new URL(fullPath, SITE.origin).href;
}

export function buildPageMetadata(input: PageMetaInput): Metadata {
  const canonical = absoluteUrl(input.pathname);
  const fullTitle =
    input.title === SITE.name ? `${SITE.name}: ${SITE.tagline}` : `${input.title} | ${SITE.name}`;

  return {
    title: fullTitle,
    description: input.description,
    alternates: { canonical },
    robots: input.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      siteName: SITE.name,
      locale: SITE.locale,
      type: 'website',
      title: fullTitle,
      description: input.description,
      url: canonical,
    },
    twitter: {
      card: 'summary',
      title: fullTitle,
      description: input.description,
    },
  };
}

export function buildBreadcrumbJsonLd(items: readonly Crumb[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.href.startsWith('http') ? item.href : absoluteUrl(item.href),
    })),
  };
}

export function buildWebAppJsonLd(params: {
  readonly name: string;
  readonly description: string;
  readonly pathname: string;
  readonly category?: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: `${params.name} — ${SITE.name}`,
    applicationCategory: params.category ?? 'EducationalApplication',
    operatingSystem: 'Any (Web Browser)',
    browserRequirements: 'Requires JavaScript',
    url: absoluteUrl(params.pathname),
    description: params.description,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
  };
}

export function buildHowToJsonLd(params: {
  readonly name: string;
  readonly description: string;
  readonly toolName: string;
  readonly pathname: string;
  readonly steps: readonly HowToStep[];
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: params.name,
    description: params.description,
    url: absoluteUrl(params.pathname),
    tool: [{ '@type': 'HowToTool', name: `${params.toolName} by ${SITE.brand}` }],
    step: params.steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.text,
    })),
  };
}

export function buildFaqJsonLd(faqs: readonly FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
