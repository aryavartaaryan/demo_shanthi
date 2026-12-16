import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

/**
 * GratitudePanorama — the single wide frame just below the hero.
 * Slides through nature imagery; each frame carries a gratitude line.
 * Crossfade + slow Ken Burns, auto-advance with pause-on-hover,
 * dot controls, touch swipe and reduced-motion support.
 */
const SLIDES = [
  {
    id: 'valley',
    src: '/images/nature/gratitude-valley.webp',
    alt: 'Warm hazy dawn light over vast layered mountain valleys',
    line: 'For the mystery that holds us.',
  },
  {
    id: 'wheat',
    src: '/images/nature/gratitude-wheat.webp',
    alt: 'A sunlit wheat field with golden dust drifting through warm air',
    line: 'For second springs, and beginning again.',
  },
  {
    id: 'meadow',
    src: '/images/nature/gratitude-meadow.webp',
    alt: 'A wildflower meadow glowing in golden-hour light',
    line: 'For the small, everyday beauties.',
  },
  {
    id: 'sunbeams',
    src: '/images/nature/gratitude-sunbeams.webp',
    alt: 'Dusty golden sunbeams streaming through tall quiet forest trees',
    line: 'For wonder that leaves us speechless.',
  },
];

const SLIDE_MS = 6000;

export default function GratitudePanorama() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduced) return undefined;
    const t = setInterval(() => setActive((a) => (a + 1) % SLIDES.length), SLIDE_MS);
    return () => clearInterval(t);
  }, [paused]);

  const go = (i) => setActive((i + SLIDES.length) % SLIDES.length);

  return (
    <Reveal
      variant="scale"
      duration={1.3}
      amount={0.15}
      className="gratitude__stage"
      role="region"
      aria-roledescription="carousel"
      aria-label="Gratitude to the universe"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        setPaused(false);
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <span className="gratitude__tag">A thank you to the universe</span>

      {SLIDES.map((s, i) => (
        <figure
          key={s.id}
          className={`gratitude__slide${i === active ? ' is-active' : ''}${i % 2 ? ' is-odd' : ''}`}
          aria-hidden={i !== active}
        >
          <img src={s.src} alt={s.alt} loading={i === 0 ? 'eager' : 'lazy'} />
          <figcaption>
            <span className="gratitude__for">
              <span className="gratitude__rule" aria-hidden="true" />
              Gratitude
              <span className="gratitude__rule" aria-hidden="true" />
            </span>
            <span className="gratitude__line">{s.line}</span>
          </figcaption>
        </figure>
      ))}

      <div className="gratitude__dots">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={`gratitude__dot${i === active ? ' is-active' : ''}`}
            aria-label={`Gratitude ${i + 1} of ${SLIDES.length}: ${s.line}`}
            aria-current={i === active}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </Reveal>
  );
}
