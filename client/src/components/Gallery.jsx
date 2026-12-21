import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, Pause, Play } from 'lucide-react';
import Lightbox from './Lightbox.jsx';
import useReducedMotion from '../hooks/useReducedMotion.js';

function useVisible() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

export default function Gallery({ items, interval = 4500 }) {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [viewRef, onScreen] = useVisible();
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const reducedMotion = useReducedMotion();

  const step = useCallback(() => {
    const track = trackRef.current;
    const slide = track?.querySelector('.gallery__slide');
    if (!slide) return track?.clientWidth || 0;
    return slide.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
  }, []);

  const go = useCallback(
    (direction) => {
      const track = trackRef.current;
      if (!track) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
      const atStart = track.scrollLeft <= 5;
      let left = track.scrollLeft + direction * step();
      if (direction > 0 && atEnd) left = 0;
      if (direction < 0 && atStart) left = track.scrollWidth;
      track.scrollTo({ left, behavior: 'smooth' });
    },
    [step],
  );

  useEffect(() => {
    if (reducedMotion || paused || stopped || !onScreen || lightbox !== null) return;
    const timer = setInterval(() => go(1), interval);
    return () => clearInterval(timer);
  }, [go, interval, paused, stopped, onScreen, reducedMotion, lightbox]);

  const onScroll = () => {
    const track = trackRef.current;
    if (track) setActive(Math.round(track.scrollLeft / step()));
  };

  return (
    <div
      ref={viewRef}
      className="gallery"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="gallery__track" ref={trackRef} onScroll={onScroll}>
        {items.map((item, i) => (
          <figure className="gallery__slide" key={item.src}>
            <button type="button" onClick={() => setLightbox(i)} aria-label={`View larger: ${item.caption}`}>
              <img src={item.src} alt={item.alt} loading="lazy" />
              <span className="gallery__zoom" aria-hidden="true">
                <Expand size={18} />
              </span>
            </button>
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="gallery__controls">
        <div className="gallery__dots" aria-hidden="true">
          {items.map((item, i) => (
            <span key={item.src} className={i === active ? 'is-active' : ''} />
          ))}
        </div>
        <div className="gallery__arrows">
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setStopped((value) => !value)}
              aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'}
              aria-pressed={stopped}
            >
              {stopped ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
            </button>
          )}
          <button type="button" onClick={() => go(-1)} aria-label="Previous slide">
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next slide">
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <Lightbox items={items} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </div>
  );
}
