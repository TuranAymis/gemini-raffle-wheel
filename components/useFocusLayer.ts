import { useEffect, useRef, type RefObject } from 'react';

/** Open dialogs and sheets, the top one last. Only the top one answers Esc and Tab. */
const layers: symbol[] = [];

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function focusables(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.getClientRects().length > 0);
}

interface FocusLayerOptions {
  /** Where the focus goes on open; by default the panel itself. */
  initialFocus?: () => HTMLElement | null;
  /** Where the focus goes on close. Without it, the focus goes back to where it was before opening. */
  returnFocus?: () => void;
}

/**
 * Keyboard behaviour shared by dialogs and the phone sheet (design system, keyboard checklist):
 * the focus moves in on open and stays inside while Tab is pressed, Esc closes only the top layer,
 * and on close the focus goes back to the control that opened it.
 */
export function useFocusLayer(
  ref: RefObject<HTMLElement | null>,
  active: boolean,
  onClose: () => void,
  options: FocusLayerOptions = {},
) {
  // The latest callbacks, so a new closure on every render does not reopen the layer.
  const latest = useRef({ onClose, ...options });
  latest.current = { onClose, ...options };
  // Kept across a remount (React's development double run), when the focus is already inside.
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const id = Symbol('layer');
    layers.push(id);
    const root = ref.current;
    const before = document.activeElement;
    if (!root?.contains(before)) opener.current = before instanceof HTMLElement && before !== document.body ? before : null;

    if (root && !root.contains(document.activeElement)) {
      (latest.current.initialFocus?.() ?? root).focus({ preventScroll: true });
    }

    const onKey = (event: KeyboardEvent) => {
      if (layers[layers.length - 1] !== id) return;
      const panel = ref.current;
      if (event.key === 'Escape') {
        event.preventDefault();
        latest.current.onClose();
        return;
      }
      if (event.key !== 'Tab' || !panel) return;
      const items = focusables(panel);
      if (items.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = items[0]!;
      const last = items[items.length - 1]!;
      // The panel itself (focused on open) counts as outside the list, so both directions wrap from it.
      const current = document.activeElement as HTMLElement | null;
      const onItem = current !== null && items.includes(current);
      if (event.shiftKey && (current === first || !onItem)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (current === last || !onItem)) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      const index = layers.indexOf(id);
      if (index !== -1) layers.splice(index, 1);
      const back = latest.current.returnFocus;
      if (back) back();
      else if (opener.current?.isConnected) opener.current.focus({ preventScroll: true });
    };
  }, [active, ref]);
}
