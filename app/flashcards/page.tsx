import { Flashcards } from '@/components/learning/Flashcards';
import { ToolPage, toolMetadata } from '@/components/shell/ToolPage';
import { getTool } from '@/lib/tools';

export const metadata = toolMetadata('flashcards');

export default function Page() {
  return (
    <ToolPage tool={getTool('flashcards')}>
      <Flashcards />
    </ToolPage>
  );
}
