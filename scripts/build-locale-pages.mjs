// Writes the pages that have an address of their own (the wheel, the tools, the ready-made lists and the texts about the site, in Turkish and English) and the site map
// from the built index.html, after `vite build`. Each page gets its own language, title, description, canonical address, hreflang
// links and starting text, so a crawler that does not run JavaScript still sees the right page. The app itself then
// runs as before.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformWithEsbuild } from 'vite';
import { messages } from './read-messages.mjs';
import { SEARCH_TEXTS } from './search-texts.mjs';
import { sitemap } from './sitemap.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

/** The addresses of the pages, the same file the app reads. */
const { tools, lists, info } = JSON.parse(read('i18n/pages.json'));
const ADDRESSES = { ...tools, ...lists, ...info };

/** One of the app's own files of texts. It has to import only types: those are taken out, and what is left runs alone. */
async function load(path) {
  const { code } = await transformWithEsbuild(read(path), path);
  return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
}
const { TEMPLATES } = await load('templates/data.ts');
const { QUESTIONS, QUESTION_KINDS } = await load('tools/questions.ts');
const { INFO, CONTACT_EMAIL } = await load('i18n/info.ts');

/** Each page's own text, by page. */
const GUIDES = Object.fromEntries(
  await Promise.all(
    ['wheel', ...Object.keys(tools), ...Object.keys(lists)].map(async (id) => [id, (await load(`guides/${id}.ts`)).default]),
  ),
);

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

/** The texts `<prefix>1`, `<prefix>2` and so on, as many as the dictionary has. */
function numbered(prefix) {
  const keys = [];
  while (`${prefix}${keys.length + 1}` in messages) keys.push(`${prefix}${keys.length + 1}`);
  return keys;
}

/** What is in a ready-made list. */
const listOptions = (id, locale) =>
  lists[id].templates.flatMap((name) => {
    const template = TEMPLATES.find((one) => one.id === name);
    if (!template) throw new Error(`i18n/pages.json: no ready-made list is called ${name}`);
    return template.options.map((option) => option[locale]);
  });

/** What a page lists besides its texts, under headings: the options of a ready-made list, or the questions for couples. */
function pageLists(id, locale) {
  if (id in lists) return [{ tag: 'h2', value: text('list.options', locale) }, { tag: 'ol', items: listOptions(id, locale) }];
  if (id !== 'love') return [];
  return [
    { tag: 'h2', value: text('love.list', locale) },
    ...QUESTION_KINDS.flatMap((kind) => [
      { tag: 'h3', value: text(`love.${kind}`, locale) },
      { tag: 'ol', items: QUESTIONS.filter((question) => question.kind === kind).map((question) => question.text[locale]) },
    ]),
  ];
}

/** The privacy, about and contact texts, piece by piece. */
const INFO_ELEMENTS = {
  heading: (block) => ({ tag: 'h2', value: block.text }),
  text: (block) => paragraph(block.text),
  list: ({ items }) => ({ tag: 'ul', items }),
  link: (block) => ({ tag: 'p', value: block.text, href: block.href }),
  page: ({ page }, locale) => ({ tag: 'p', value: text(`${page}.title`, locale), href: info[page][locale] }),
  email: () => ({ tag: 'p', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }),
};

/** What a page says about its tool or list. */
const guideSections = (id, locale) =>
  GUIDES[id][locale].sections.flatMap(({ title, body }) => [
    { tag: 'h2', value: title },
    ...body.map((block) =>
      typeof block === 'string' ? paragraph(block) : block.steps ? { tag: 'ol', items: block.steps } : { tag: 'ul', items: block.list },
    ),
  ]);

const faq = (questions, locale) => [
  { tag: 'h2', value: text('draw.faqTitle', locale) },
  ...questions.flatMap(({ q, a }) => [{ tag: 'h3', value: q }, paragraph(a)]),
];

/** A page's own text, the same as on the screen. */
function pageBody(id, locale) {
  if (id in info) {
    const { intro, blocks } = INFO[id][locale];
    return [paragraph(intro), ...blocks.map((block) => INFO_ELEMENTS[block.kind](block, locale))];
  }
  // A ready-made list has its own questions; a tool also has the ones of the dictionary.
  const questions = id in lists ? [] : numbered(`${id}.q`).map((key) => ({ q: text(key, locale), a: text(key.replace('.q', '.a'), locale) }));
  return [
    paragraph(text(`${id}.intro`, locale)),
    ...guideSections(id, locale),
    ...pageLists(id, locale),
    ...faq([...questions, ...GUIDES[id][locale].faq], locale),
  ];
}

const ownPage = (id, locale) => {
  const { title, description, short } = SEARCH_TEXTS[id][locale];
  return {
    path: ADDRESSES[id][locale],
    link: text(`${id}.title`, locale),
    title,
    description,
    ogDescription: short,
    twitterDescription: short,
    heading: text(`${id}.title`, locale),
    body: pageBody(id, locale),
  };
};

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
        ...guideSections('wheel', 'en'),
        ...faq(GUIDES.wheel.en.faq, 'en'),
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
        ...guideSections('wheel', 'tr'),
        ...faq(GUIDES.wheel.tr.faq, 'tr'),
      ],
    },
  },
  ...Object.keys(ADDRESSES).map((id) => ({ en: ownPage(id, 'en'), tr: ownPage(id, 'tr') })),
];

const template = readFileSync(join(root, 'index.html'), 'utf8');

const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const STYLES = {
  p: 'margin: 0 0 0.75rem',
  ol: 'list-style: decimal; margin: 0 0 0.75rem; padding-left: 2.5rem',
  ul: 'list-style: disc; margin: 0 0 0.75rem; padding-left: 1.5rem',
  h2: 'font-size: 1.375rem; font-weight: 600; margin: 1.5rem 0 0.5rem',
  h3: 'font-weight: 600; margin: 0.75rem 0 0.25rem',
};

/**
 * Plain links to every page in the same language, and to this page in the other one, so a crawler that starts on any
 * page finds the rest.
 */
const linksFor = (versions, locale) =>
  [...PAGES.map((page) => [locale, page[locale]]), ...Object.entries(versions).filter(([other]) => other !== locale)]
    .map(([code, page]) => `<a href="${page.path}" hreflang="${code}" lang="${code}">${escape(page.link)}</a>`)
    .join(' · ');

/** Text with **bold** parts. */
const rich = (value) => escape(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const content = ({ value, items, href }) => {
  if (items) return items.map((item) => `<li>${rich(item)}</li>`).join('');
  return href ? `<a href="${escape(href)}">${escape(value)}</a>` : rich(value);
};
const element = (piece) => `        <${piece.tag} style="${STYLES[piece.tag]}">${content(piece)}</${piece.tag}>`;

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
${page.body.map(element).join('\n')}
        <p style="margin: 1.5rem 0 0">${linksFor(versions, locale)}</p>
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
writeFileSync(
  join(root, 'sitemap.xml'),
  sitemap(SITE, PAGES.map(({ tr, en }) => ({ tr: tr.path, en: en.path })), DEFAULT),
);
written.push('dist/sitemap.xml');
console.log(`Wrote ${written.join(', ')}`);
