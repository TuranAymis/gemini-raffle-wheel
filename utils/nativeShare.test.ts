import { describe, expect, it, vi } from 'vitest';
import { prefersNativeShare, shareOrCopy } from './nativeShare';

const URL_ = 'https://example.test/#template=imdb-top-250';

/** A stand-in window: which media queries match, whether it can share, and what its clipboard does. */
const fakeWindow = (opts: { standalone?: boolean; coarse?: boolean; share?: () => Promise<void>; copy?: () => Promise<void> }) => {
  const writeText = vi.fn(opts.copy ?? (async () => undefined));
  const share = opts.share ? vi.fn(opts.share) : undefined;
  const win = {
    matchMedia: (query: string) =>
      ({
        matches:
          (query === '(display-mode: standalone)' && !!opts.standalone) || (query === '(pointer: coarse)' && !!opts.coarse),
      }) as MediaQueryList,
    navigator: { clipboard: { writeText } as unknown as Clipboard, share },
  };
  return { win, writeText, share };
};

describe('sharing a link', () => {
  it('uses the share sheet in the installed app and on touch screens, when the browser can share', () => {
    expect(prefersNativeShare(fakeWindow({ standalone: true, share: async () => undefined }).win)).toBe(true);
    expect(prefersNativeShare(fakeWindow({ coarse: true, share: async () => undefined }).win)).toBe(true);
    expect(prefersNativeShare(fakeWindow({ share: async () => undefined }).win)).toBe(false);
    expect(prefersNativeShare(fakeWindow({ standalone: true }).win)).toBe(false);
  });

  it('hands the link and title to the share sheet without copying', async () => {
    const { win, writeText, share } = fakeWindow({ standalone: true, share: async () => undefined });
    expect(await shareOrCopy(URL_, 'IMDb Top 250 Movies', win)).toBe('shared');
    expect(share).toHaveBeenCalledWith({ title: 'IMDb Top 250 Movies', url: URL_ });
    expect(writeText).not.toHaveBeenCalled();
  });

  it('does nothing more when the user closes the share sheet', async () => {
    const { win, writeText } = fakeWindow({
      standalone: true,
      share: async () => {
        throw new DOMException('closed', 'AbortError');
      },
    });
    expect(await shareOrCopy(URL_, 'Kurala', win)).toBe('cancelled');
    expect(writeText).not.toHaveBeenCalled();
  });

  it('copies the link when the share sheet fails or is not there', async () => {
    const failing = fakeWindow({
      standalone: true,
      share: async () => {
        throw new DOMException('denied', 'NotAllowedError');
      },
    });
    expect(await shareOrCopy(URL_, 'Kurala', failing.win)).toBe('copied');
    expect(failing.writeText).toHaveBeenCalledWith(URL_);

    const desktop = fakeWindow({});
    expect(await shareOrCopy(URL_, 'Kurala', desktop.win)).toBe('copied');
  });

  it('reports a refused clipboard', async () => {
    const { win } = fakeWindow({
      copy: async () => {
        throw new DOMException('denied', 'NotAllowedError');
      },
    });
    expect(await shareOrCopy(URL_, 'Kurala', win)).toBe('failed');
  });
});
