// Server component: builds the sidebar from lib/tools.ts at build time.
import type { NavGroup, SiteNav } from '@chirag127/layout';
import type { ReactNode } from 'react';
import { CLASSES, classLabel, classSlug } from '@/lib/ncert/catalog';
import { LEARNING_TOOLS, type ToolGroup } from '@/lib/tools';
import { LearningShell } from './LearningShell';

const GROUP_TITLES: Record<ToolGroup, string> = {
  ncert: 'NCERT textbooks',
  practice: 'Practice',
  tools: 'Study tools',
};

const toolItems = (group: ToolGroup) =>
  LEARNING_TOOLS.filter((tool) => tool.group === group).map((tool) => ({
    title: tool.shortName,
    href: tool.href,
  }));

const groups: NavGroup[] = [
  {
    title: GROUP_TITLES.ncert,
    defaultOpen: true,
    items: CLASSES.map((n) => ({ title: classLabel(n), href: `/ncert/${classSlug(n)}/` })),
    hub: { title: 'All classes', href: '/ncert/' },
  },
  { title: GROUP_TITLES.practice, defaultOpen: true, items: toolItems('practice') },
  { title: GROUP_TITLES.tools, defaultOpen: true, items: toolItems('tools') },
];

const NAV: SiteNav = {
  label: 'Learning tools',
  items: [{ title: 'Home', href: '/' }],
  groups,
  bottomItems: [{ title: 'Privacy', href: '/privacy/' }],
};

const BRAND_ICON = (
  <span
    className="grid size-7 place-items-center rounded-md bg-primary text-xs font-bold text-primary-foreground"
    aria-hidden="true"
  >
    LRN
  </span>
);

export function SiteShell({ children }: { readonly children: ReactNode }) {
  const year = new Date().getFullYear();
  return (
    <LearningShell
      nav={NAV}
      brandIcon={BRAND_ICON}
      footer={{
        brandName: 'Oriz Learning',
        tagline:
          'Free NCERT textbook links, flashcards, mock tests and study tools that run in your browser. Your progress stays on your device.',
        columns: [
          {
            title: 'Learn',
            items: [
              { title: 'NCERT textbooks', href: '/ncert/' },
              { title: 'Flashcards', href: '/flashcards/' },
              { title: 'Mock tests', href: '/mock-tests/' },
            ],
          },
          {
            title: 'More',
            items: [
              { title: 'Privacy policy', href: '/privacy/' },
              { title: 'Oriz home', href: 'https://oriz.in/' },
              { title: 'Source code (MIT)', href: 'https://github.com/chirag127/oriz-learning' },
            ],
          },
        ],
        bottom: `© ${year} Oriz by Chirag Singhal. NCERT textbooks are © NCERT and open from ncert.nic.in.`,
      }}
    >
      {children}
    </LearningShell>
  );
}
