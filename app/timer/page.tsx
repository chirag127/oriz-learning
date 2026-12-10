import { StudyTimer } from '@/components/learning/StudyTimer';
import { ToolPage, toolMetadata } from '@/components/shell/ToolPage';
import { getTool } from '@/lib/tools';

export const metadata = toolMetadata('timer');

export default function Page() {
  return (
    <ToolPage tool={getTool('timer')}>
      <StudyTimer />
    </ToolPage>
  );
}
