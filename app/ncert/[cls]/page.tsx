import { notFound } from 'next/navigation';
import { ChapterTracker } from '@/components/learning/ChapterTracker';
import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { JsonLdScripts } from '@/components/shell/JsonLdScripts';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  bookLabel,
  bookPageUrl,
  booksForClass,
  CLASSES,
  chapterKey,
  chapterPdfUrl,
  chapterTitle,
  classLabel,
  classSlug,
  getBook,
  parseClassSlug,
} from '@/lib/ncert/catalog';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return CLASSES.map((n) => ({ cls: classSlug(n) }));
}

interface Props {
  readonly params: Promise<{ cls: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { cls } = await params;
  const n = parseClassSlug(cls);
  if (n === null) return {};
  const subjects = [...new Set(booksForClass(n).map((b) => b.subject))].join(', ');
  return buildPageMetadata({
    title: `NCERT ${classLabel(n)} Textbooks and Chapter PDFs`,
    description: `Free NCERT ${classLabel(n)} chapter PDFs from ncert.nic.in: ${subjects}. Track your reading on your device.`,
    pathname: `/ncert/${cls}/`,
  });
}

export default async function ClassPage({ params }: Props) {
  const { cls } = await params;
  const n = parseClassSlug(cls);
  if (n === null) notFound();
  const books = booksForClass(n);
  const crumbs = [
    { label: 'Learning', href: '/' },
    { label: 'NCERT', href: '/ncert/' },
    { label: classLabel(n), href: `/ncert/${cls}/` },
  ];
  return (
    <>
      <JsonLdScripts items={[buildBreadcrumbJsonLd(crumbs)]} />
      <Breadcrumbs items={crumbs} />
      <h1 className="text-3xl font-bold tracking-tight">NCERT {classLabel(n)} textbooks</h1>
      <p className="mt-2 max-w-3xl text-muted-foreground">
        Each chapter link opens the official PDF on ncert.nic.in in a new tab. Your reading status saves in
        this browser.
      </p>
      <div className="mt-6 grid gap-6">
        {books.map((book) => {
          const hindi = book.hindiCode ? getBook(book.hindiCode) : undefined;
          return (
            <Card key={book.code}>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold">{bookLabel(book)}</h2>
                <Badge variant="secondary">{book.lang === 'hi' ? 'Hindi' : 'English'}</Badge>
                <Badge variant="outline">{book.chapters} chapters</Badge>
              </div>
              <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <a
                  className="underline underline-offset-4"
                  href={bookPageUrl(book)}
                  target="_blank"
                  rel="noopener"
                >
                  Official reader page
                </a>
                {hindi && (
                  <a
                    className="underline underline-offset-4"
                    href={bookPageUrl(hindi)}
                    target="_blank"
                    rel="noopener"
                  >
                    Hindi-medium edition ({hindi.title})
                  </a>
                )}
              </p>
              <ol className="grid gap-2">
                {Array.from({ length: book.chapters }, (_, i) => i + 1).map((ch) => {
                  const title = chapterTitle(book, ch);
                  return (
                    <li key={ch} className="flex flex-wrap items-center justify-between gap-2 border-t pt-2">
                      <a
                        className="hover:underline"
                        href={chapterPdfUrl(book.code, ch)}
                        target="_blank"
                        rel="noopener"
                      >
                        {ch}. {title} <span className="text-xs text-muted-foreground">(PDF)</span>
                      </a>
                      <ChapterTracker
                        chapterKey={chapterKey(book.code, ch)}
                        label={`${book.title} chapter ${ch}`}
                      />
                    </li>
                  );
                })}
              </ol>
            </Card>
          );
        })}
      </div>
    </>
  );
}
