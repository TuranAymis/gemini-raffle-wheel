import { TOKENS } from '../theme/tokens';

/** What the picture says. All of it is drawn in the browser; nothing is sent anywhere. */
export interface ResultCard {
  brand: string;
  title: string;
  /** The date and the number of people. */
  details: string[];
  sections: { heading: string; names: string[] }[];
  footer: string;
}

const WIDTH = 1080;
const MIN_HEIGHT = 1080;
const PAD = 72;
const INNER = WIDTH - 2 * PAD;
/** From this many names on, the names go in two columns with smaller rows. */
const TWO_COLUMNS_FROM = 11;

const COLORS = TOKENS.light;
const DISPLAY = '"Plus Jakarta Sans", system-ui, sans-serif';
const BODY = 'Inter, system-ui, sans-serif';

type Measure = (text: string) => number;

/** The text, cut with "…" when it is wider than the space. It is never cut inside a character. */
export function fitText(text: string, width: number, measure: Measure): string {
  if (measure(text) <= width) return text;
  const characters = [...text];
  while (characters.length > 0 && measure(`${characters.join('').trimEnd()}…`) > width) characters.pop();
  return `${characters.join('').trimEnd()}…`;
}

/** The text on at most `limit` lines, broken between words; the last line is cut when the rest does not fit. */
export function wrapText(text: string, width: number, limit: number, measure: Measure): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  while (words.length > 0) {
    if (lines.length === limit - 1) return [...lines, fitText(words.join(' '), width, measure)];
    let line = words.shift()!;
    while (words.length > 0 && measure(`${line} ${words[0]}`) <= width) line += ` ${words.shift()}`;
    lines.push(fitText(line, width, measure));
  }
  return lines;
}

/** Draws the card on the canvas and sizes it to fit every name. */
export function paintCard(canvas: HTMLCanvasElement, card: ResultCard): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('No canvas');
  const measureWith = (font: string): Measure => (text) => {
    ctx.font = font;
    return ctx.measureText(text).width;
  };

  const sections = card.sections.filter((section) => section.names.length > 0);
  const total = sections.reduce((sum, section) => sum + section.names.length, 0);
  const columns = total >= TWO_COLUMNS_FROM ? 2 : 1;
  const row = columns === 2 ? 68 : 96;
  const nameSize = columns === 2 ? 30 : 42;
  const gap = 24;
  const columnWidth = (INNER - gap * (columns - 1)) / columns;

  const titleFont = `800 60px ${DISPLAY}`;
  const titleLines = wrapText(card.title, INNER, 2, measureWith(titleFont));
  const headerHeight = 190 + titleLines.length * 72 + card.details.length * 44;
  const sectionsHeight = sections.reduce((sum, { names }) => sum + 100 + Math.ceil(names.length / columns) * row, 0);
  const height = Math.max(MIN_HEIGHT, headerHeight + sectionsHeight + 150);

  // Setting the size also clears the canvas and its settings, so it comes before the first stroke.
  canvas.width = WIDTH;
  canvas.height = height;
  ctx.textBaseline = 'middle';

  const text = (value: string, x: number, y: number, font: string, color: string, align: CanvasTextAlign = 'left') => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(value, x, y);
  };

  ctx.fillStyle = COLORS.surface;
  ctx.fillRect(0, 0, WIDTH, height);
  ctx.fillStyle = COLORS.primary;
  ctx.fillRect(0, 0, WIDTH, 16);

  let y = 100;
  text(card.brand, PAD, y, `800 40px ${DISPLAY}`, COLORS.primary);
  y += 90;
  for (const line of titleLines) {
    text(line, PAD, y, titleFont, COLORS['text-primary']);
    y += 72;
  }
  for (const line of card.details) {
    const font = `400 30px ${BODY}`;
    text(fitText(line, INNER, measureWith(font)), PAD, y, font, COLORS['text-secondary']);
    y += 44;
  }

  sections.forEach(({ heading, names }, index) => {
    const main = index === 0;
    y += 40;
    text(heading, PAD, y, `700 32px ${DISPLAY}`, COLORS['text-primary']);
    y += 40;
    const rows = Math.ceil(names.length / columns);
    names.forEach((name, i) => {
      // Down the first column, then down the second.
      const x = PAD + Math.floor(i / rows) * (columnWidth + gap);
      const top = y + (i % rows) * row;
      const box = row - 12;
      ctx.fillStyle = main ? COLORS.tint : COLORS['surface-muted'];
      ctx.beginPath();
      ctx.roundRect(x, top, columnWidth, box, 16);
      ctx.fill();
      const middle = top + box / 2 + 2;
      const numberWidth = columns === 2 ? 64 : 84;
      const color = main ? COLORS['text-tint'] : COLORS['text-primary'];
      text(String(i + 1), x + numberWidth / 2, middle, `700 ${nameSize - 6}px ${BODY}`, color, 'center');
      const font = `600 ${nameSize}px ${BODY}`;
      text(fitText(name, columnWidth - numberWidth - 20, measureWith(font)), x + numberWidth, middle, font, color);
    });
    y += rows * row + 20;
  });

  text(card.footer, PAD, height - 64, `500 28px ${BODY}`, COLORS['text-secondary']);
}

/** The card as a PNG file, made in this browser. */
export async function cardFile(card: ResultCard, fileName: string): Promise<File> {
  // The canvas does not wait for the page's fonts by itself.
  await Promise.allSettled(
    ['800 60px "Plus Jakarta Sans"', '700 32px "Plus Jakarta Sans"', '400 30px Inter', '500 28px Inter', '600 42px Inter'].map((font) =>
      document.fonts.load(font, 'Aığş')
    )
  );
  const canvas = document.createElement('canvas');
  paintCard(canvas, card);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('No picture');
  return new File([blob], fileName, { type: 'image/png' });
}
