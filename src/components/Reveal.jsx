import { useEffect, useRef, useState } from 'react';

export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return undefined;

    let rafId = 0;

    const revealNow = () => {
      setVisible(true);
    };

    const isNearViewport = () => {
      const rect = el.getBoundingClientRect();
      return rect.top <= window.innerHeight + 80;
    };

    // Immediate reveal if already inside or above the viewport on mount
    if (isNearViewport()) {
      rafId = requestAnimationFrame(revealNow);
      return () => cancelAnimationFrame(rafId);
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || isNearViewport()) {
          revealNow();
          obs.disconnect();
        }
      },
      {
        threshold: 0.01,
        rootMargin: '80px 0px 140px 0px',
      }
    );

    const onScrollCheck = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (isNearViewport()) {
          revealNow();
          obs.disconnect();
          window.removeEventListener('scroll', onScrollCheck);
          window.removeEventListener('resize', onScrollCheck);
        }
      });
    };

    obs.observe(el);
    window.addEventListener('scroll', onScrollCheck, { passive: true });
    window.addEventListener('resize', onScrollCheck, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener('scroll', onScrollCheck);
      window.removeEventListener('resize', onScrollCheck);
    };
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
