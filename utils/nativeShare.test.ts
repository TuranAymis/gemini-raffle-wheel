import { describe, expect, it, vi } from 'vitest';
import { canShareFile, prefersNativeShare, shareOrCopy, shareOrDownload } from './nativeShare';

const URL_ = 'https://example.test/#template=imdb-top-250';

/** A stand-in window: which media queries match, whether it can share, and what its clipboard does. */
const fakeWindow = (opts: { standalone?: boolean; coarse?: boolean; share?: () => Promise<void>; copy?: () => Promise<void>; files?: boolean }) => {
  const writeText = vi.fn(opts.copy ?? (async () => undefined));
  const share = opts.share ? vi.fn(opts.share) : undefined;
  const win = {
    matchMedia: (query: string) =>
      ({
        matches:
          (query === '(display-mode: standalone)' && !!opts.standalone) || (query === '(pointer: coarse)' && !!opts.coarse),
      }) as MediaQueryList,
    navigator: { clipboard: { writeText } as unknown as Clipboard, share, canShare: () => opts.files ?? false },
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

describe('sharing a file', () => {
  const file = new File(['x'], 'kura.png', { type: 'image/png' });

  it('uses the share sheet on phones that take files', async () => {
    const { win, share } = fakeWindow({ coarse: true, files: true, share: async () => undefined });
    const download = vi.fn();
    expect(canShareFile(file, win)).toBe(true);
    expect(await shareOrDownload(file, 'Kura', download, win)).toBe('shared');
    expect(share).toHaveBeenCalledWith({ files: [file], title: 'Kura' });
    expect(download).not.toHaveBeenCalled();
  });

  it('downloads the file on a computer, and where the share sheet does not take files or fails', async () => {
    const failing = async () => {
      throw new DOMException('denied', 'NotAllowedError');
    };
    for (const options of [
      { files: true, share: async () => undefined },
      { coarse: true, files: false, share: async () => undefined },
      { coarse: true, files: true, share: failing },
    ]) {
      const download = vi.fn();
      expect(await shareOrDownload(file, 'Kura', download, fakeWindow(options).win)).toBe('downloaded');
      expect(download).toHaveBeenCalledWith(file);
    }
  });

  it('does nothing more when the user closes the share sheet', async () => {
    const closed = async () => {
      throw new DOMException('closed', 'AbortError');
    };
    const download = vi.fn();
    expect(await shareOrDownload(file, 'Kura', download, fakeWindow({ coarse: true, files: true, share: closed }).win)).toBe('cancelled');
    expect(download).not.toHaveBeenCalled();
  });
});
