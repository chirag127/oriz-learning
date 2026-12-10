import Link from 'next/link';
import { ToolPage, toolMetadata } from '@/components/shell/ToolPage';
import { Card } from '@/components/ui/card';
import {
  BOOKS,
  booksForClass,
  CATALOG_CHECKED_ON,
  CLASSES,
  classLabel,
  classSlug,
} from '@/lib/ncert/catalog';
import { getTool } from '@/lib/tools';

export const metadata = toolMetadata('ncert');

export default function NcertPage() {
  return (
    <ToolPage tool={getTool('ncert')}>
      <p className="text-sm text-muted-foreground">
        {BOOKS.length} textbooks. Chapter links checked against ncert.nic.in on {CATALOG_CHECKED_ON}.
      </p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CLASSES.map((n) => {
          const books = booksForClass(n);
          return (
            <li key={n}>
              <Link href={`/ncert/${classSlug(n)}/`} className="block h-full">
                <Card size="sm" className="h-full hover:bg-muted/40">
                  <h2 className="font-semibold">{classLabel(n)}</h2>
                  <p className="text-muted-foreground">{books.map((b) => b.subject).join(', ')}</p>
                </Card>
              </Link>
            </li>
          );
        })}
      </ul>
    </ToolPage>
  );
}
