import type { Locator, Page } from '@playwright/test';

/** Page object for the message at the bottom of the screen: what covers it and how it looks on screen. */
export class ToastPage {
  readonly toast: Locator;

  constructor(private readonly page: Page, text: string) {
    this.toast = page.getByRole('status').filter({ hasText: text });
  }

  /** How many of the points spread over the message hit something else on top of it. */
  coveredPoints() {
    return this.toast.evaluate((element) => {
      const box = element.getBoundingClientRect();
      const steps = [0.1, 0.3, 0.5, 0.7, 0.9];
      return steps
        .flatMap((x) => steps.map((y) => document.elementFromPoint(box.x + box.width * x, box.y + box.height * y)))
        .filter((hit) => !element.contains(hit)).length;
    });
  }

  /** The inside of the message, without its edge, rounded corners and shadow, which show the page behind. */
  async screenshot() {
    const box = (await this.toast.boundingBox())!;
    const inset = 12;
    return this.page.screenshot({
      animations: 'disabled',
      scale: 'device',
      clip: { x: box.x + inset, y: box.y + inset, width: box.width - 2 * inset, height: box.height - 2 * inset },
    });
  }

  /** The message with every window taken off the screen: the sharp picture to compare with. */
  async screenshotAlone() {
    const style = await this.page.addStyleTag({ content: 'div:has(> [role="dialog"]) { display: none !important; }' });
    const image = await this.screenshot();
    await style.evaluate((element) => (element as Element).remove());
    return image;
  }

  /**
   * Edge strength of `image` as a share of that of `reference`: 1 is the same. Blur brings it close to 0; a dark
   * layer on top lowers it too, and something else in front can give any value, so check `coveredPoints` as well.
   */
  async clarity(image: Buffer, reference: Buffer) {
    const [actual, expected] = await this.page.evaluate(
      (sources) =>
        Promise.all(
          sources.map(async (source) => {
            const picture = new Image();
            picture.src = `data:image/png;base64,${source}`;
            await picture.decode();
            const { width, height } = picture;
            const canvas = Object.assign(document.createElement('canvas'), { width, height });
            const context = canvas.getContext('2d')!;
            context.drawImage(picture, 0, 0);
            const { data } = context.getImageData(0, 0, width, height);
            const grey = (x: number, y: number) => {
              const i = (y * width + x) * 4;
              return 0.299 * data[i]! + 0.587 * data[i + 1]! + 0.114 * data[i + 2]!;
            };
            // Mean squared Laplacian: high where neighbouring pixels differ, as on the edge of a sharp letter.
            let sum = 0;
            for (let y = 1; y < height - 1; y++) {
              for (let x = 1; x < width - 1; x++) {
                sum += (grey(x - 1, y) + grey(x + 1, y) + grey(x, y - 1) + grey(x, y + 1) - 4 * grey(x, y)) ** 2;
              }
            }
            return sum / ((width - 2) * (height - 2));
          }),
        ),
      [image.toString('base64'), reference.toString('base64')],
    );
    return actual! / expected!;
  }
}
