import Link from 'next/link';
import { ToolPage, toolMetadata } from '@/components/shell/ToolPage';
import { Card } from '@/components/ui/card';
import { DECKS } from '@/lib/content/decks';
import { getTool } from '@/lib/tools';

export const metadata = toolMetadata('explainers');

export default function Page() {
  return (
    <ToolPage tool={getTool('explainers')}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {DECKS.map((d) => (
          <li key={d.slug}>
            <Link href={`/explainers/${d.slug}/`} className="block h-full">
              <Card size="sm" className="h-full hover:bg-muted/40">
                <p className="text-xs text-muted-foreground">
                  Class {d.classNum} {d.subject}, Chapter {d.chapter}
                </p>
                <h2 className="font-semibold">{d.title}</h2>
                <p className="text-muted-foreground">{d.summary}</p>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </ToolPage>
  );
}
