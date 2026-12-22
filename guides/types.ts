/** A paragraph, numbered steps, or a list of points. */
export type GuideBlock = string | { steps: string[] } | { list: string[] };

export interface GuideText {
  /** The first section says how the page is used: on a wide screen it can stand beside the tool. */
  sections: { title: string; body: GuideBlock[] }[];
  faq: { q: string; a: string }[];
}

/**
 * What a page says about its own tool or list, in the two languages that have an address. The other languages show the
 * short questions of the dictionary. The build reads these files too, so they import only types.
 */
export interface Guide {
  tr: GuideText;
  en: GuideText;
}
