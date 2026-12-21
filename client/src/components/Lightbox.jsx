import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({ items, index, onClose, onChange }) {
  const open = index !== null && index >= 0;
  const opener = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    opener.current = document.activeElement;
    return () => {
      if (opener.current instanceof HTMLElement && opener.current.isConnected) opener.current.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('no-scroll');
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChange((index + 1) % items.length);
      if (event.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, index, items.length, onClose, onChange]);

  if (!open) return null;
  const item = items[index];

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.caption || item.alt} onClick={onClose}>
      <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close" autoFocus>
        <X size={22} aria-hidden="true" />
      </button>
      {items.length > 1 && (
        <>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation();
              onChange((index - 1 + items.length) % items.length);
            }}
          >
            <ChevronLeft size={26} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation();
              onChange((index + 1) % items.length);
            }}
          >
            <ChevronRight size={26} aria-hidden="true" />
          </button>
        </>
      )}
      <figure onClick={(event) => event.stopPropagation()}>
        <img src={item.src} alt={item.alt} />
        {item.caption && (
          <figcaption>
            {item.caption}
            <span>
              {index + 1} / {items.length}
            </span>
          </figcaption>
        )}
      </figure>
    </div>,
    document.body,
  );
}
