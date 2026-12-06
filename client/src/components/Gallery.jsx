import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import Lightbox from './Lightbox.jsx';
import useReducedMotion from '../hooks/useReducedMotion.js';

export default function Gallery({ items, interval = 4500 }) {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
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
    if (reducedMotion || paused || lightbox !== null) return;
    const timer = setInterval(() => go(1), interval);
    return () => clearInterval(timer);
  }, [go, interval, paused, reducedMotion, lightbox]);

  const onScroll = () => {
    const track = trackRef.current;
    if (track) setActive(Math.round(track.scrollLeft / step()));
  };

  return (
    <div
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
