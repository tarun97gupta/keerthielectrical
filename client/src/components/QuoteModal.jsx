import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import EnquiryForm from './EnquiryForm.jsx';
import { useApi } from '../hooks/useApi.js';
import { company } from '../data/site.js';

const QuoteContext = createContext(null);

const FALLBACK_OPTIONS = [
  'LT Distribution Panels',
  'Street Lighting Poles',
  'Solar Mounting Structures',
  'Custom Solutions for Every Need',
];
const DOCUMENTS = 'Technical documents / catalogues';
const OTHER = 'Other';

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) throw new Error('useQuote must be used within QuoteProvider');
  return context;
}

export function QuoteProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(0);
  const [preset, setPreset] = useState({ productSlug: '', details: '' });
  const location = useLocation();

  const openQuote = useCallback((options = {}) => {
    setPreset({
      productSlug: options.productSlug || '',
      details: options.details || '',
    });
    setSession((value) => value + 1);
    setOpen(true);
  }, []);

  const closeQuote = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  return (
    <QuoteContext.Provider value={{ openQuote }}>
      {children}
      <QuoteModal open={open} session={session} preset={preset} onClose={closeQuote} />
    </QuoteContext.Provider>
  );
}

function QuoteModal({ open, session, preset, onClose }) {
  const overlayRef = useRef(null);
  const dialogRef = useRef(null);
  const titleId = useId();
  const noteId = useId();
  const products = useApi('/products');
  const names = products.data?.products?.map((product) => product.name) ?? [];
  const options = names.length ? [...names, DOCUMENTS, OTHER] : [...FALLBACK_OPTIONS, DOCUMENTS, OTHER];
  const matched = products.data?.products?.find((product) => product.slug === preset.productSlug);
  const formReady = !products.loading;

  useEffect(() => {
    if (!open) return undefined;
    const root = document.getElementById('root');
    const previous = document.activeElement;
    if (root) root.inert = true;
    document.body.classList.add('quote-open');

    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const nodes = [...dialogRef.current.querySelectorAll('button, input, select, textarea, a[href]')].filter(
        (el) => !el.disabled && el.tabIndex !== -1 && el.getAttribute('aria-hidden') !== 'true',
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('quote-open');
      if (root) root.inert = false;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return undefined;
    const overlay = overlayRef.current;
    const viewport = window.visualViewport;
    if (!overlay || !viewport) return undefined;

    const sync = () => {
      overlay.style.top = `${viewport.offsetTop}px`;
      overlay.style.height = `${viewport.height}px`;
      overlay.style.bottom = 'auto';
      const dialog = dialogRef.current;
      if (!dialog) return;
      const compact = window.matchMedia('(max-width: 640px)').matches;
      dialog.style.maxHeight = `${Math.max(viewport.height - (compact ? 0 : 48), 220)}px`;
    };

    sync();
    viewport.addEventListener('resize', sync);
    viewport.addEventListener('scroll', sync);
    return () => {
      viewport.removeEventListener('resize', sync);
      viewport.removeEventListener('scroll', sync);
      overlay.style.top = '';
      overlay.style.height = '';
      overlay.style.bottom = '';
      if (dialogRef.current) dialogRef.current.style.maxHeight = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const dialog = dialogRef.current;
    const target = dialog?.querySelector('[data-autofocus]') || dialog?.querySelector('button');
    target?.focus({ preventScroll: true });

    const onFocusIn = (event) => {
      const field = event.target;
      if (!(field instanceof HTMLElement) || !field.matches('input, select, textarea')) return;
      window.setTimeout(() => {
        if (field.isConnected) field.scrollIntoView({ block: 'nearest' });
      }, 280);
    };

    dialog?.addEventListener('focusin', onFocusIn);
    return () => dialog?.removeEventListener('focusin', onFocusIn);
  }, [open, formReady, session]);

  if (!open) return null;

  return createPortal(
    <div className="quote-modal" ref={overlayRef} onClick={onClose}>
      <div
        className="quote-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={noteId}
        ref={dialogRef}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="quote-modal__bar">
          <div className="quote-modal__intro">
            <h2 id={titleId}>Request a quote</h2>
            <p id={noteId}>Fields marked * are required. We reply {company.responseTime}.</p>
          </div>
          <button type="button" className="quote-modal__close" onClick={onClose} aria-label="Close">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {formReady ? (
          <EnquiryForm
            key={`${session}|${matched?.name || ''}|${preset.details}`}
            requirementOptions={options}
            initialRequirement={matched?.name || ''}
            initialDetails={preset.details}
            idPrefix="quote"
            embedded
            autoFocus
          />
        ) : (
          <div className="quote-modal__loading skeleton" aria-busy="true" aria-label="Loading quote form" />
        )}
      </div>
    </div>,
    document.body,
  );
}
