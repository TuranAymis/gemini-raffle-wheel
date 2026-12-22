import React from 'react';
import type { GuideBlock, GuideText } from '../guides';

/** Text with **bold** parts. */
const Inline: React.FC<{ text: string }> = ({ text }: { text: string }) => (
  <>{text.split('**').map((part, i) => (i % 2 === 1 ? <strong key={i} className="font-semibold text-ink">{part}</strong> : part))}</>
);

const Block: React.FC<{ block: GuideBlock }> = ({ block }: { block: GuideBlock }) => {
  if (typeof block === 'string') return <p><Inline text={block} /></p>;
  const steps = 'steps' in block;
  const items = 'steps' in block ? block.steps : block.list;
  return React.createElement(
    steps ? 'ol' : 'ul',
    { className: `${steps ? 'list-decimal' : 'list-disc'} space-y-xs pl-lg` },
    items.map((item) => <li key={item}><Inline text={item} /></li>),
  );
};

interface GuideSectionProps {
  section: GuideText['sections'][number];
  className?: string;
}

/** One section of a page's own text: what the tool is for, how it is used, what to know. */
export const GuideSection: React.FC<GuideSectionProps> = ({ section, className = '' }: GuideSectionProps) => (
  <section className={`max-w-3xl space-y-sm text-body-md text-ink-secondary ${className}`}>
    <h2 className="font-display text-headline-md text-ink">{section.title}</h2>
    {section.body.map((block, i) => <Block key={i} block={block} />)}
  </section>
);

/** Sections side by side on a wide screen; an odd last one has the row to itself. */
export const GuideSections: React.FC<{ sections: GuideText['sections'] }> = ({ sections }: { sections: GuideText['sections'] }) => (
  <div className="md:col-span-12 mt-xl md:mt-lg grid gap-xl md:grid-cols-2">
    {sections.map((section) => <GuideSection key={section.title} section={section} className="md:last:odd:col-span-2" />)}
  </div>
);

interface FaqProps {
  title: string;
  items: readonly { q: string; a: string }[];
  className?: string;
}

export const Faq: React.FC<FaqProps> = ({ title, items, className = '' }: FaqProps) => (
  <section aria-labelledby="page-faq" className={className}>
    <h2 id="page-faq" className="font-display text-headline-md mb-sm">{title}</h2>
    <div className="max-w-3xl space-y-md">
      {items.map(({ q, a }) => (
        <div key={q}>
          <h3 className="font-semibold text-body-md">{q}</h3>
          <p className="text-body-md text-ink-secondary">{a}</p>
        </div>
      ))}
    </div>
  </section>
);
