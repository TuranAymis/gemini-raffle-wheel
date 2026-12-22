import React from 'react';
import { pageHref, translate, type InfoId, type Locale } from '../i18n';
import { CONTACT_EMAIL, INFO, type InfoBlock } from '../i18n/info';
import { linkClass } from '../tools/shared';

interface InfoArticleProps {
  page: InfoId;
  locale: Locale;
}

/** The text of the privacy, about or contact page. Languages without a text of their own get the English one. */
const InfoArticle: React.FC<InfoArticleProps> = ({ page, locale }: InfoArticleProps) => {
  const language = locale === 'tr' ? 'tr' : 'en';
  const { intro, blocks } = INFO[page][language];

  const show = (block: InfoBlock) => {
    switch (block.kind) {
      case 'heading':
        return <h2 className="pt-md font-display text-headline-md text-ink">{block.text}</h2>;
      case 'text':
        return <p>{block.text}</p>;
      case 'list':
        return <ul className="list-disc space-y-xs pl-lg">{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
      case 'link':
        return <p><a href={block.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{block.text}</a></p>;
      case 'page':
        return <p><a href={pageHref(block.page, locale)} className={linkClass}>{translate(language, `${block.page}.title`)}</a></p>;
      case 'email':
        return <p><a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a></p>;
    }
  };

  return (
    <article lang={language} className="md:col-span-12 max-w-3xl space-y-sm text-body-md text-ink-secondary">
      <p className="text-body-lg">{intro}</p>
      {blocks.map((block, i) => <React.Fragment key={i}>{show(block)}</React.Fragment>)}
    </article>
  );
};

export default InfoArticle;
