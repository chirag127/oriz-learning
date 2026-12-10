import Link from 'next/link';
import { JsonLdScripts } from '@/components/shell/JsonLdScripts';
import { Card } from '@/components/ui/card';
import { CLASSES, classLabel, classSlug } from '@/lib/ncert/catalog';
import { buildPageMetadata, buildWebAppJsonLd, SITE } from '@/lib/seo';
import { LEARNING_TOOLS } from '@/lib/tools';

export const metadata = buildPageMetadata({ title: SITE.name, description: SITE.tagline, pathname: '/' });

export default function HomePage() {
  return (
    <>
      <JsonLdScripts
        items={[buildWebAppJsonLd({ name: 'Oriz Learning', description: SITE.tagline, pathname: '/' })]}
      />
      <h1 className="text-3xl font-bold tracking-tight">Oriz Learning</h1>
      <p className="mt-2 max-w-3xl text-muted-foreground">
        Free NCERT textbook links, spaced-repetition flashcards, timed mock tests and study tools. Everything
        runs in your browser and your progress stays on your device. No sign-in needed.
      </p>
      <section className="mt-8" aria-labelledby="classes">
        <h2 id="classes" className="text-xl font-semibold">
          NCERT textbooks by class
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {CLASSES.map((n) => (
            <li key={n}>
              <Link
                href={`/ncert/${classSlug(n)}/`}
                className="inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium hover:bg-muted"
              >
                {classLabel(n)}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-10" aria-labelledby="tools">
        <h2 id="tools" className="text-xl font-semibold">
          Study tools
        </h2>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEARNING_TOOLS.map((tool) => (
            <li key={tool.slug}>
              <Link
                href={tool.href}
                className="block h-full rounded-xl transition-transform hover:-translate-y-0.5"
              >
                <Card size="sm" className="h-full hover:bg-muted/40">
                  <h3 className="font-semibold">{tool.shortName}</h3>
                  <p className="text-muted-foreground">{tool.summary}</p>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
