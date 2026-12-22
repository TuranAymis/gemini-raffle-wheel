// Writes the pages that have an address of their own (the wheel and the name draw, in Turkish and English) from the
// built index.html, after `vite build`. Each page gets its own language, title, description, canonical address, hreflang
// links and starting text, so a crawler that does not run JavaScript still sees the right page. The app itself then
// runs as before.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { messages } from './read-messages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const SITE = 'https://kurala.fun';

const LANGUAGES = {
  en: { ogLocale: 'en_US' },
  tr: { ogLocale: 'tr_TR' },
};

// The language of the root address, and the one for every other language. It is named by its own address, not by the
// root: a search engine ignores an hreflang address whose canonical is another page.
const DEFAULT = 'en';

const text = (key, locale) => messages[key][locale];
const paragraph = (value) => ({ tag: 'p', value });

/** The name draw's own text, the same as on the screen. */
const drawBody = (locale) => [
  paragraph(text('draw.intro', locale)),
  { tag: 'h2', value: text('draw.howTitle', locale) },
  ...['draw.how1', 'draw.how2', 'draw.how3'].map((key) => paragraph(text(key, locale))),
  { tag: 'h2', value: text('draw.faqTitle', locale) },
  ...[1, 2, 3, 4].flatMap((n) => [
    { tag: 'h3', value: text(`draw.q${n}`, locale) },
    paragraph(text(`draw.a${n}`, locale)),
  ]),
];

/** The pages, each with the same page in every language. */
const PAGES = [
  {
    en: {
      path: '/en/',
      link: 'English',
      title: 'Kurala: Free Online Raffle and Random Picker Wheel',
      description:
        'Kurala is a free online raffle and random picker wheel. Add names or options, spin the wheel and pick a winner. Runs in your browser.',
      ogDescription: 'Add names or options, spin the wheel and pick a winner. Free, runs in your browser.',
      twitterDescription: 'Add names or options, spin the wheel and pick a winner.',
      heading: 'Kurala: free online raffle and random picker wheel',
      body: [
        paragraph('Kurala is a free wheel for raffles, team draws and random picks. Add names or options, spin the wheel and pick a winner.'),
        paragraph('It runs entirely in your browser. Nothing you type is sent to a server.'),
      ],
    },
    tr: {
      path: '/tr/',
      link: 'Türkçe',
      title: 'Kurala: Ücretsiz Online Kura ve Rastgele Seçim Çarkı',
      description:
        'Kurala ile ücretsiz online kura çekin ve rastgele seçim yapın. İsimleri ya da seçenekleri ekleyin, çarkı çevirin ve kazananı belirleyin. Tarayıcınızda çalışır.',
      ogDescription: 'İsimleri ya da seçenekleri ekleyin, çarkı çevirin ve kazananı belirleyin. Ücretsiz, tarayıcınızda çalışır.',
      twitterDescription: 'İsimleri ya da seçenekleri ekleyin, çarkı çevirin ve kazananı belirleyin.',
      heading: 'Kurala: ücretsiz online kura ve rastgele seçim çarkı',
      body: [
        paragraph('Kurala; kura, takım çekimi ve rastgele seçimler için ücretsiz bir çarktır. İsimleri veya seçenekleri ekleyin, çarkı çevirin ve kazananı belirleyin.'),
        paragraph('Her şey tarayıcınızda çalışır. Yazdıklarınız bir sunucuya gönderilmez.'),
      ],
    },
  },
  {
    en: {
      path: '/en/name-draw/',
      link: text('draw.title', 'en'),
      title: 'Name Draw: Pick Random Winners and Reserves | Kurala',
      description:
        'Free online name draw. Paste a list or import Excel, remove repeated names, pick winners and reserves, and share the result card. The names stay in your browser.',
      ogDescription: 'Paste the names, pick winners and reserves, share the result card. The names stay in your browser.',
      twitterDescription: 'Paste the names, pick winners and reserves, share the result card.',
      heading: text('draw.title', 'en'),
      body: drawBody('en'),
    },
    tr: {
      path: '/tr/kura-cekme/',
      link: text('draw.title', 'tr'),
      title: 'Kura Çekme ve Çekiliş Yapma: Asıl ve Yedek Kazanan | Kurala',
      description:
        'Ücretsiz online kura çekin, çekiliş yapın. Listeyi yapıştırın ya da Excel’den alın, tekrar edenleri silin, asıl ve yedek kazananları belirleyin. Adlar tarayıcınızda kalır.',
      ogDescription: 'Adları yapıştırın, asıl ve yedek kazananları çekin, sonuç kartını paylaşın. Adlar tarayıcınızda kalır.',
      twitterDescription: 'Adları yapıştırın, asıl ve yedek kazananları çekin, sonuç kartını paylaşın.',
      heading: text('draw.title', 'tr'),
      body: drawBody('tr'),
    },
  },
];

const template = readFileSync(join(root, 'index.html'), 'utf8');

const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const STYLES = {
  p: 'margin: 0 0 0.75rem',
  h2: 'font-size: 1.375rem; font-weight: 600; margin: 1.5rem 0 0.5rem',
  h3: 'font-weight: 600; margin: 0.75rem 0 0.25rem',
};

// Plain links to every page, so a crawler that starts on one finds the rest.
const links = PAGES.flatMap((versions) => Object.entries(versions))
  .map(([locale, page]) => `<a href="${page.path}" hreflang="${locale}" lang="${locale}">${escape(page.link)}</a>`)
  .join(' · ');

/** The HTML of one page. The address in `canonical`, `hreflang` and `og:url` is always the page's own. */
function render(versions, locale) {
  const page = versions[locale];
  const block = [
    `    <meta name="description" content="${escape(page.description)}" />`,
    `    <link rel="canonical" href="${SITE}${page.path}" />`,
    `    <link rel="alternate" hreflang="tr" href="${SITE}${versions.tr.path}" />`,
    `    <link rel="alternate" hreflang="en" href="${SITE}${versions.en.path}" />`,
    `    <link rel="alternate" hreflang="x-default" href="${SITE}${versions[DEFAULT].path}" />`,
    `    <meta property="og:locale" content="${LANGUAGES[locale].ogLocale}" />`,
    `    <meta property="og:title" content="${escape(page.title)}" />`,
    `    <meta property="og:description" content="${escape(page.ogDescription)}" />`,
    `    <meta property="og:url" content="${SITE}${page.path}" />`,
    `    <meta name="twitter:title" content="${escape(page.title)}" />`,
    `    <meta name="twitter:description" content="${escape(page.twitterDescription)}" />`,
  ].join('\n');

  const main = `
      <main style="max-width: 40rem; margin: 3rem auto; padding: 0 1rem; font-family: Inter, system-ui, sans-serif">
        <h1 style="font-size: 2rem; font-weight: 700; margin: 0 0 0.75rem">${escape(page.heading)}</h1>
${page.body.map(({ tag, value }) => `        <${tag} style="${STYLES[tag]}">${escape(value)}</${tag}>`).join('\n')}
        <p style="margin: 1.5rem 0 0">${links}</p>
      </main>
    `;

  // Replacements are functions, so a "$" in a text is never read as a pattern.
  const html = template
    .replace(/<html lang="[^"]*"/, () => `<html lang="${locale}"`)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(page.title)}</title>`)
    // Tags this script owns are taken out and written again below.
    .replace(/<meta\s+(?:name|property)="(?:description|og:locale|og:title|og:description|og:url|twitter:title|twitter:description)"[\s\S]*?>\s*/g, '')
    .replace(/<link rel="canonical"[^>]*>\s*/g, '')
    .replace(/<\/head>/, () => `${block}\n  </head>`)
    .replace(/<div id="root">[\s\S]*?<\/main>\s*<\/div>/, () => `<div id="root">${main}</div>`);

  if (html === template) throw new Error(`Nothing changed for ${page.path}: the built index.html has an unexpected shape.`);
  return html;
}

const written = ['dist/index.html'];
// The root address keeps the English text and points its canonical at the English page.
writeFileSync(join(root, 'index.html'), render(PAGES[0], DEFAULT));
for (const versions of PAGES) {
  for (const locale of Object.keys(LANGUAGES)) {
    const folder = join(root, versions[locale].path);
    mkdirSync(folder, { recursive: true });
    writeFileSync(join(folder, 'index.html'), render(versions, locale));
    written.push(`dist${versions[locale].path}index.html`);
  }
}
console.log(`Wrote ${written.join(', ')}`);
