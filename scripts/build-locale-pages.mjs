// Writes the pages that have an address of their own (the wheel and the tools, in Turkish and English) and the site map
// from the built index.html, after `vite build`. Each page gets its own language, title, description, canonical address, hreflang
// links and starting text, so a crawler that does not run JavaScript still sees the right page. The app itself then
// runs as before.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { messages } from './read-messages.mjs';
import { sitemap } from './sitemap.mjs';

/** The addresses of the tools, the same file the app reads. */
const ADDRESSES = JSON.parse(readFileSync(new URL('../i18n/pages.json', import.meta.url), 'utf8'));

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

/** A tool's own text, the same as on the screen. */
function toolBody(id, locale) {
  const steps = numbered(`${id}.how`);
  return [
    paragraph(text(`${id}.intro`, locale)),
    ...(steps.length > 0 ? [{ tag: 'h2', value: text('draw.howTitle', locale) }] : []),
    ...steps.map((key) => paragraph(text(key, locale))),
    { tag: 'h2', value: text('draw.faqTitle', locale) },
    ...numbered(`${id}.q`).flatMap((key) => [
      { tag: 'h3', value: text(key, locale) },
      paragraph(text(key.replace('.q', '.a'), locale)),
    ]),
  ];
}

/** What a search result shows for each tool. The title has to say what people search for. */
const TOOLS = {
  draw: {
    en: {
      title: 'Name Draw: Pick Random Winners and Reserves | Kurala',
      description:
        'Free online name draw. Paste a list or import Excel, remove repeated names, pick winners and reserves, and share the result card. The names stay in your browser.',
      short: 'Paste the names, pick winners and reserves, share the result card.',
    },
    tr: {
      title: 'Kura Çekme ve Çekiliş Yapma: Asıl ve Yedek Kazanan | Kurala',
      description:
        'Ücretsiz online kura çekin, çekiliş yapın. Listeyi yapıştırın ya da Excel’den alın, tekrar edenleri silin, asıl ve yedek kazananları belirleyin. Adlar tarayıcınızda kalır.',
      short: 'Adları yapıştırın, asıl ve yedek kazananları çekin, sonuç kartını paylaşın.',
    },
  },
  coin: {
    en: {
      title: 'Flip a Coin: Heads or Tails Online | Kurala',
      description: 'Flip a coin online for free. Heads or tails with an even chance, a running count of your flips, no sign-up.',
      short: 'Heads or tails with an even chance, and a count of your flips.',
    },
    tr: {
      title: 'Yazı Tura At: Online Yazı Tura | Kurala',
      description: 'Online yazı tura atın. Parayı atın, yazı mı tura mı hemen görün. İki yüzün şansı eşittir, atışlarınız sayılır. Ücretsiz, üyelik yok.',
      short: 'Parayı atın, yazı mı tura mı hemen görün. İki yüzün şansı eşittir.',
    },
  },
  cook: {
    en: {
      title: 'What Should I Cook Today? Dinner Idea Wheel | Kurala',
      description: 'Can’t decide what to cook? Spin the wheel for a dinner idea: soups, meat, vegetables, beans, pasta and rice. Edit the list to match your kitchen.',
      short: 'Spin the wheel for a dinner idea, or edit the list to match your kitchen.',
    },
    tr: {
      title: 'Bugün Ne Pişirsem? Yemek Çarkı ile Karar Verin | Kurala',
      description: 'Bugün ne pişirsem diye düşünmeyin: çarkı çevirin, akşam yemeği fikrini alın. Çorba, et, sebze, bakliyat, makarna ve pilav. Listeyi kendi mutfağınıza göre düzenleyin.',
      short: 'Çarkı çevirin, akşam yemeği fikrini alın. Listeyi kendi mutfağınıza göre düzenleyin.',
    },
  },
  number: {
    en: {
      title: 'Random Number Generator: Pick From Any Range | Kurala',
      description: 'Free random number generator. Choose the smallest and largest number and how many you need, with or without repeats. Every number has the same chance.',
      short: 'Choose a range and how many numbers you need, with or without repeats.',
    },
    tr: {
      title: 'Rastgele Sayı Üretici: İstediğiniz Aralıkta Sayı Seçin | Kurala',
      description: 'Ücretsiz rastgele sayı üretin. En küçük ve en büyük sayıyı, kaç sayı istediğinizi seçin; tekrar etsin ya da etmesin. Her sayının şansı eşittir.',
      short: 'Aralığı ve kaç sayı istediğinizi seçin, rastgele sayıyı alın.',
    },
  },
  dice: {
    en: {
      title: 'Roll Dice Online: One to Six Dice | Kurala',
      description: 'Roll dice online for free. Throw one to six dice at once and see the total. Made for board games when the dice are missing.',
      short: 'Throw one to six dice at once and see the total.',
    },
    tr: {
      title: 'Zar At: Online Zar Atma, Tek ve Çift Zar | Kurala',
      description: 'Online zar atın. Birden altıya kadar zarı birlikte atın, toplamı görün. Tavla ve kutu oyunlarında zar yoksa işinizi görür. Ücretsiz.',
      short: 'Birden altıya kadar zarı birlikte atın, toplamı görün.',
    },
  },
  yesno: {
    en: {
      title: 'Yes or No Wheel: Ask a Question and Spin | Kurala',
      description: 'Ask a question and spin the yes or no wheel. Yes and no have the same chance, and you can add “Maybe”. Your question stays on the page.',
      short: 'Ask a question and spin. Yes and no have the same chance.',
    },
    tr: {
      title: 'Evet Hayır Çarkı: Sorunuzu Sorun, Çevirin | Kurala',
      description: 'Karar veremediğinizde evet hayır çarkını çevirin. Evet ile hayırın şansı eşittir, isterseniz “Belki” de ekleyin. Sorunuz sayfada kalır.',
      short: 'Sorunuzu sorun, çarkı çevirin. Evet ile hayırın şansı eşittir.',
    },
  },
};

const toolPage = (id, locale) => {
  const { title, description, short } = TOOLS[id][locale];
  return {
    path: ADDRESSES[id][locale],
    link: text(`${id}.title`, locale),
    title,
    description,
    ogDescription: short,
    twitterDescription: short,
    heading: text(`${id}.title`, locale),
    body: toolBody(id, locale),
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
  ...Object.keys(ADDRESSES).map((id) => ({ en: toolPage(id, 'en'), tr: toolPage(id, 'tr') })),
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
writeFileSync(
  join(root, 'sitemap.xml'),
  sitemap(SITE, PAGES.map(({ tr, en }) => ({ tr: tr.path, en: en.path })), DEFAULT),
);
written.push('dist/sitemap.xml');
console.log(`Wrote ${written.join(', ')}`);
