import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { JsonLdScripts } from '@/components/shell/JsonLdScripts';
import { DECKS, getDeck } from '@/lib/content/decks';
import { bookPageUrl, chapterPdfUrl, getBook } from '@/lib/ncert/catalog';
import { absoluteUrl, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return DECKS.map((d) => ({ slug: d.slug }));
}

interface Props {
  readonly params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const deck = getDeck((await params).slug);
  if (!deck) return {};
  return buildPageMetadata({
    title: `${deck.title}: Class ${deck.classNum} ${deck.subject} explainer`,
    description: deck.summary,
    pathname: `/explainers/${deck.slug}/`,
  });
}

export default async function ExplainerPage({ params }: Props) {
  const deck = getDeck((await params).slug);
  if (!deck) notFound();
  const book = getBook(deck.book);
  const hindi = book?.hindiCode ? getBook(book.hindiCode) : undefined;
  const path = `/explainers/${deck.slug}/`;
  const crumbs = [
    { label: 'Learning', href: '/' },
    { label: 'Explainers', href: '/explainers/' },
    { label: deck.title, href: path },
  ];
  const learning = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: deck.title,
    description: deck.summary,
    url: absoluteUrl(path),
    educationalLevel: `Class ${deck.classNum}`,
    about: deck.subject,
    isBasedOn: chapterPdfUrl(deck.book, deck.chapter),
    inLanguage: 'en-IN',
    isAccessibleForFree: true,
  };
  return (
    <article className="max-w-3xl">
      <JsonLdScripts items={[learning, buildBreadcrumbJsonLd(crumbs)]} />
      <Breadcrumbs items={crumbs} />
      <p className="text-sm text-muted-foreground">
        Class {deck.classNum} {deck.subject}, Chapter {deck.chapter}
      </p>
      <h1 className="text-3xl font-bold tracking-tight">{deck.title}</h1>
      <p className="mt-2 text-muted-foreground">{deck.summary}</p>
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <a
          className="underline underline-offset-4"
          href={chapterPdfUrl(deck.book, deck.chapter)}
          target="_blank"
          rel="noopener"
        >
          Read the chapter PDF (English, ncert.nic.in)
        </a>
        {hindi && (
          <a
            className="underline underline-offset-4"
            href={chapterPdfUrl(hindi.code, deck.chapter)}
            target="_blank"
            rel="noopener"
          >
            हिंदी माध्यम अध्याय (Hindi-medium PDF)
          </a>
        )}
        {book && (
          <a className="underline underline-offset-4" href={bookPageUrl(book)} target="_blank" rel="noopener">
            Whole book
          </a>
        )}
      </p>
      <div className="mt-8 space-y-6">
        {deck.explainer.map((s) => (
          <section key={s.heading}>
            <h2 className="text-xl font-semibold">{s.heading}</h2>
            <p className="mt-2 leading-7">{s.text}</p>
          </section>
        ))}
      </div>
      <section className="mt-10 rounded-xl border p-4">
        <h2 className="text-lg font-semibold">Practise this chapter</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            <Link className="underline underline-offset-4" href="/flashcards/">
              {deck.cards.length} flashcards
            </Link>
          </li>
          <li>
            <Link className="underline underline-offset-4" href="/mock-tests/">
              {deck.mcqs.length} mock test questions
            </Link>
          </li>
          <li>
            <Link className="underline underline-offset-4" href="/short-answer/">
              {deck.shortQuestions.length} short-answer questions
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Study notes written for revision. The NCERT textbook is the final authority.
        </p>
      </section>
    </article>
  );
}
