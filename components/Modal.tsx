import React, { useId, useRef } from 'react';
import { useFocusLayer } from './useFocusLayer';

interface ModalProps {
  title: string;
  onClose: () => void;
  closeLabel: string;
  /** Tailwind width class for the panel. */
  width?: string;
  /** Where the focus goes on close; by default back to the control that opened the dialog. */
  returnFocus?: () => void;
  /** Where the focus goes on open; by default the dialog itself, so its title is read first. */
  initialFocus?: () => HTMLElement | null;
  children: React.ReactNode;
}

/**
 * A dialog with an overlay: Esc and the close button close it, and the title is read by screen readers.
 * The focus moves into the dialog, stays there while Tab is pressed and goes back on close.
 */
const Modal: React.FC<ModalProps> = ({ title, onClose, closeLabel, width = 'max-w-lg', returnFocus, initialFocus, children }) => {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusLayer(panelRef, true, onClose, { returnFocus, initialFocus });

  return (
    <div className="animate-fade-in fixed inset-0 z-50 flex items-end md:items-center justify-center bg-overlay/40 backdrop-blur-sm p-0 md:p-md">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        aria-labelledby={titleId}
        className={`motion-safe:animate-modal-in bg-surface text-ink w-full ${width} max-h-[90vh] overflow-y-auto rounded-t-card md:rounded-modal shadow-3 p-lg focus:outline-none`}
      >
        <div className="flex justify-between items-start gap-md mb-md">
          <h2 id={titleId} className="font-display text-headline-md">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="shrink-0 min-w-[44px] min-h-[44px] rounded-control bg-surface-muted text-ink-secondary hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;
