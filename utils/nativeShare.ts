/** What happened to a link the user asked to share. */
export type ShareOutcome = 'shared' | 'cancelled' | 'copied' | 'failed';

type ShareWindow = Pick<Window, 'matchMedia'> & {
  navigator: Pick<Navigator, 'clipboard'> & { share?: Navigator['share']; standalone?: boolean };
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
