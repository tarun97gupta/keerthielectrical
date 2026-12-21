import { useEffect, useState } from 'react';
import useInView from '../hooks/useInView.js';
import useReducedMotion from '../hooks/useReducedMotion.js';

const format = (value) => value.toLocaleString('en-IN');

export default function Counter({ value, suffix = '', duration = 1600 }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const reducedMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setCurrent(value);
      return;
    }
    let frame;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setCurrent(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, reducedMotion, value, duration]);

  return (
    <strong ref={ref} className="stat-num">
      <span aria-hidden="true">
        {format(current)}
        {suffix}
      </span>
      <span className="sr-only">
        {format(value)}
        {suffix}
      </span>
    </strong>
  );
}
