import { ProgressDashboard } from '@/components/learning/ProgressDashboard';
import { ToolPage, toolMetadata } from '@/components/shell/ToolPage';
import { getTool } from '@/lib/tools';

export const metadata = toolMetadata('progress');

export default function Page() {
  return (
    <ToolPage tool={getTool('progress')}>
      <ProgressDashboard />
    </ToolPage>
  );
}
