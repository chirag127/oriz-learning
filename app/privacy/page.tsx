import { Breadcrumbs } from '@/components/shell/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Privacy',
  description:
    'How Oriz Learning handles your data: study progress stays in your browser, AI is optional and opt-in.',
  pathname: '/privacy/',
});

export default function PrivacyPage() {
  return (
    <article className="max-w-3xl space-y-4">
      <Breadcrumbs
        items={[
          { label: 'Learning', href: '/' },
          { label: 'Privacy', href: '/privacy/' },
        ]}
      />
      <h1 className="text-3xl font-bold tracking-tight">Privacy</h1>
      <p>Oriz Learning runs in your browser. It has no account system and no server of its own.</p>
      <h2 className="text-xl font-semibold">Your study data</h2>
      <p>
        Chapter status, flashcard schedules, mock test results and timer minutes are saved in this browser
        (localStorage). They are never sent to us. Use Export on the Progress page to back them up.
      </p>
      <h2 className="text-xl font-semibold">Textbooks</h2>
      <p>Chapter links open PDFs on ncert.nic.in. NCERT sees those requests like any visit to its site.</p>
      <h2 className="text-xl font-semibold">Optional AI</h2>
      <p>
        The AI study helper sends your typed question to the AI service chosen in Settings only after you
        allow AI once on this device. Google Gemini is never used in this app. Do not type personal details.
        The AI screen shows no ads.
      </p>
      <h2 className="text-xl font-semibold">Children</h2>
      <p>
        Many learners are school students. We collect no personal data. Parents can clear everything with
        Clear progress on the Progress page.
      </p>
    </article>
  );
}
