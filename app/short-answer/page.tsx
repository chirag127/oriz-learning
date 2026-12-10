import { ShortAnswer } from '@/components/learning/ShortAnswer';
import { ToolPage, toolMetadata } from '@/components/shell/ToolPage';
import { getTool } from '@/lib/tools';

export const metadata = toolMetadata('short-answer');

export default function Page() {
  return (
    <ToolPage tool={getTool('short-answer')}>
      <ShortAnswer />
    </ToolPage>
  );
}
