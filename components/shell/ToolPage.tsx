// Shared server layout for a tool page: breadcrumbs, H1, the tool, HowTo steps, FAQ and JSON-LD.
import type { ReactNode } from 'react';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildPageMetadata,
  buildWebAppJsonLd,
} from '@/lib/seo';
import { getTool, type LearningTool } from '@/lib/tools';
import { Breadcrumbs } from './Breadcrumbs';
import { JsonLdScripts } from './JsonLdScripts';

export function toolMetadata(slug: string) {
  const tool = getTool(slug);
  return buildPageMetadata({ title: tool.title, description: tool.description, pathname: tool.href });
}

export function ToolPage({ tool, children }: { readonly tool: LearningTool; readonly children: ReactNode }) {
  const crumbs = [
    { label: 'Learning', href: '/' },
    { label: tool.shortName, href: tool.href },
  ];
  return (
    <article>
      <JsonLdScripts
        items={[
          buildWebAppJsonLd({ name: tool.title, description: tool.description, pathname: tool.href }),
          buildHowToJsonLd({
            name: tool.howToTitle,
            description: tool.summary,
            toolName: tool.shortName,
            pathname: tool.href,
            steps: tool.steps,
          }),
          buildFaqJsonLd(tool.faqs),
          buildBreadcrumbJsonLd(crumbs),
        ]}
      />
      <Breadcrumbs items={crumbs} />
      <h1 className="text-3xl font-bold tracking-tight">{tool.title}</h1>
      <p className="mt-2 max-w-3xl text-muted-foreground">{tool.description}</p>
      <div className="mt-6">{children}</div>
      <section className="mt-12 max-w-3xl" aria-labelledby="howto">
        <h2 id="howto" className="text-xl font-semibold">
          {tool.howToTitle}
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          {tool.steps.map((step) => (
            <li key={step.title}>
              <span className="font-medium">{step.title}.</span> {step.text}
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-10 max-w-3xl" aria-labelledby="faq">
        <h2 id="faq" className="text-xl font-semibold">
          Questions
        </h2>
        <dl className="mt-3 space-y-4">
          {tool.faqs.map((faq) => (
            <div key={faq.question}>
              <dt className="font-medium">{faq.question}</dt>
              <dd className="mt-1 text-muted-foreground">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
