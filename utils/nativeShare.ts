/** What happened to a link the user asked to share. */
export type ShareOutcome = 'shared' | 'cancelled' | 'copied' | 'failed';

type ShareWindow = Pick<Window, 'matchMedia'> & {
  navigator: Pick<Navigator, 'clipboard'> & {
    share?: Navigator['share'];
    canShare?: Navigator['canShare'];
    standalone?: boolean;
  };
};

/**
 * Whether a link goes to the device's own share sheet instead of the clipboard: when Kurala runs as an installed
 * app (there is no address bar to copy from) or on a touch screen, and the browser can share.
 */
export function prefersNativeShare(win: ShareWindow): boolean {
  if (typeof win.navigator.share !== 'function') return false;
  const matches = (query: string) => (typeof win.matchMedia === 'function' ? win.matchMedia(query).matches : false);
  return win.navigator.standalone === true || matches('(display-mode: standalone)') || matches('(pointer: coarse)');
}

/**
 * Shares a link: through the share sheet where that suits the device, else by copying it.
 * A share sheet the user closes is not an error; a share sheet that fails falls back to copying.
 */
export async function shareOrCopy(url: string, title: string, win: ShareWindow = window): Promise<ShareOutcome> {
  if (prefersNativeShare(win)) {
    try {
      await win.navigator.share!({ title, url });
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled';
    }
  }
  try {
    await win.navigator.clipboard.writeText(url);
    return 'copied';
  } catch {
    return 'failed';
  }
}

/** Whether this file goes to the device's share sheet; otherwise it is downloaded. */
export const canShareFile = (file: File, win: ShareWindow = window): boolean =>
  prefersNativeShare(win) && win.navigator.canShare?.({ files: [file] }) === true;

/** Hands a file to the share sheet, or downloads it where there is none or it fails. Nothing is uploaded. */
export async function shareOrDownload(
  file: File,
  title: string,
  download: (file: File) => void = downloadFile,
  win: ShareWindow = window
): Promise<'shared' | 'cancelled' | 'downloaded'> {
  if (canShareFile(file, win)) {
    try {
      await win.navigator.share!({ files: [file], title });
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled';
    }
  }
  download(file);
  return 'downloaded';
}

/** Saves a file made in the browser, the way a download link would. */
function downloadFile(file: File): void {
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  link.click();
  // The browser may still be reading it right after the click.
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
