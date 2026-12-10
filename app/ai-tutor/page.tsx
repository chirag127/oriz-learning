import { AiTutor } from '@/components/learning/AiTutor';
import { ToolPage, toolMetadata } from '@/components/shell/ToolPage';
import { getTool } from '@/lib/tools';

export const metadata = toolMetadata('ai-tutor');

export default function Page() {
  return (
    <ToolPage tool={getTool('ai-tutor')}>
      <AiTutor />
    </ToolPage>
  );
}
