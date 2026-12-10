import { GradesCalculator } from '@/components/learning/GradesCalculator';
import { ToolPage, toolMetadata } from '@/components/shell/ToolPage';
import { getTool } from '@/lib/tools';

export const metadata = toolMetadata('grades');

export default function Page() {
  return (
    <ToolPage tool={getTool('grades')}>
      <GradesCalculator />
    </ToolPage>
  );
}
