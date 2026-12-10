import { MockTest } from '@/components/learning/MockTest';
import { ToolPage, toolMetadata } from '@/components/shell/ToolPage';
import { getTool } from '@/lib/tools';

export const metadata = toolMetadata('mock-tests');

export default function Page() {
  return (
    <ToolPage tool={getTool('mock-tests')}>
      <MockTest />
    </ToolPage>
  );
}
