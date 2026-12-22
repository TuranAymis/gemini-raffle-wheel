/** The site map of the pages, each with its addresses in the other languages. `fallback` is the language of x-default. */
export function sitemap(site, pages, fallback) {
  const urls = pages.flatMap((versions) => {
    const alternates = [...Object.entries(versions), ['x-default', versions[fallback]]]
      .map(([locale, path]) => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${site}${path}" />\n`)
      .join('');
    return Object.values(versions).map((path) => `  <url>\n    <loc>${site}${path}</loc>\n${alternates}  </url>\n`);
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('')}</urlset>
`;
}
