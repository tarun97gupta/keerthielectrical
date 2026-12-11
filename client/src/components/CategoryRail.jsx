import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const motion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function readEdges(el) {
  if (el.clientWidth < 2) {
    return { left: false, right: false, hiddenLeft: 0, hiddenRight: 0, progress: 1 };
  }
  const max = Math.max(0, el.scrollWidth - el.clientWidth);
  const left = el.scrollLeft > 6;
  const right = max - el.scrollLeft > 6;
  const elRect = el.getBoundingClientRect();
  const viewLeft = el.scrollLeft + (left ? 42 : 0);
  const viewRight = el.scrollLeft + el.clientWidth - (right ? 96 : 0);
  let hiddenLeft = 0;
  let hiddenRight = 0;

  el.querySelectorAll('[role="tab"]').forEach((chip) => {
    const rect = chip.getBoundingClientRect();
    const start = rect.left - elRect.left + el.scrollLeft;
    const end = start + rect.width;
    if (end <= viewLeft + 6) hiddenLeft += 1;
    else if (start >= viewRight - 6) hiddenRight += 1;
    else if (viewRight - start < rect.width * 0.62) hiddenRight += 1;
  });

  if (right && hiddenRight === 0) hiddenRight = 1;
  if (left && hiddenLeft === 0) hiddenLeft = 1;

  return {
    left,
    right,
    hiddenLeft,
    hiddenRight,
    progress: max > 6 ? Math.min(1, (el.scrollLeft + el.clientWidth) / el.scrollWidth) : 1,
  };
}

export default function CategoryRail({ items, activeId, onSelect, label = 'Filter products by category' }) {
  const scrollerRef = useRef(null);
  const pendingFocus = useRef(false);
  const [edges, setEdges] = useState({
    left: false,
    right: false,
    hiddenLeft: 0,
    hiddenRight: 0,
    progress: 1,
  });

  const measure = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const next = readEdges(el);
    setEdges((prev) => {
      if (
        prev.left === next.left &&
        prev.right === next.right &&
        prev.hiddenLeft === next.hiddenLeft &&
        prev.hiddenRight === next.hiddenRight &&
        Math.abs(prev.progress - next.progress) < 0.008
      ) {
        return prev;
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    let alive = true;
    document.fonts?.ready
      .then(() => {
        if (alive) measure();
      })
      .catch(() => {});
    return () => {
      alive = false;
      el.removeEventListener('scroll', measure);
      observer.disconnect();
    };
  }, [measure, items]);

  useEffect(() => {
    const el = scrollerRef.current;
    const chip = el?.querySelector('[aria-selected="true"]');
    if (!el || !chip || el.clientWidth === 0) return;
    const elRect = el.getBoundingClientRect();
    const chipRect = chip.getBoundingClientRect();
    const obstruct = el.parentElement?.querySelector('.category-rail__more') ? 96 : 8;
    const fullyVisible = chipRect.left >= elRect.left + 8 && chipRect.right <= elRect.right - obstruct;
    if (!fullyVisible) {
      const start = chipRect.left - elRect.left + el.scrollLeft;
      const target = start - (el.clientWidth - chipRect.width) / 2;
      el.scrollTo({ left: Math.max(0, target), behavior: motion() ? 'auto' : 'smooth' });
    }
    if (pendingFocus.current) {
      pendingFocus.current = false;
      chip.focus({ preventScroll: true });
    }
  }, [activeId, items]);

  const nudge = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * Math.round(Math.max(140, el.clientWidth * 0.72)),
      behavior: motion() ? 'auto' : 'smooth',
    });
  };

  const onKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const index = items.findIndex((item) => item.id === activeId);
    const next = event.key === 'ArrowRight' ? index + 1 : index - 1;
    if (next < 0 || next >= items.length) return;
    event.preventDefault();
    pendingFocus.current = true;
    onSelect(items[next].id);
  };

  return (
    <div className={`category-rail${edges.left ? ' can-left' : ''}${edges.right ? ' can-right' : ''}`}>
      <div className="category-rail__viewport">
        <button
          type="button"
          className="category-rail__arrow is-prev"
          hidden={!edges.left}
          aria-label="Previous categories"
          onClick={() => nudge(-1)}
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <div
          ref={scrollerRef}
          className="filter-tabs category-rail__scroller"
          role="tablist"
          aria-label={label}
          aria-orientation="horizontal"
          onKeyDown={onKeyDown}
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeId === item.id}
              tabIndex={activeId === item.id ? 0 : -1}
              className={activeId === item.id ? 'is-active' : ''}
              onClick={() => onSelect(item.id)}
            >
              {item.label}
              {item.count != null && <span className="filter-tabs__count">{item.count}</span>}
            </button>
          ))}
        </div>
        {edges.hiddenRight > 0 && (
          <button
            type="button"
            className="category-rail__more"
            onClick={() => nudge(1)}
            aria-label={`Show ${edges.hiddenRight} more ${edges.hiddenRight === 1 ? 'category' : 'categories'}`}
          >
            {edges.hiddenRight} more
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        )}
      </div>
      {(edges.left || edges.right) && (
        <div className="category-rail__meter" aria-hidden="true">
          <span style={{ width: `${Math.round(edges.progress * 100)}%` }} />
        </div>
      )}
    </div>
  );
}
