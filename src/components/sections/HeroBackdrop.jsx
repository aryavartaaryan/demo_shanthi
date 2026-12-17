/**
 * HeroBackdrop — live sunrise carousel behind the hero copy.
 *
 * Crossfades through vibrant golden-hour scenes with a slow ken-burns drift
 * per slide (alternating direction). Purely decorative atmosphere: the parent
 * layer in Hero.jsx owns the entrance choreography (clip reveal + slow zoom)
 * and the pointer/scroll parallax — this component only owns the slides.
 */
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const SLIDES = [
  { src: 'images/hero/sunrise-sea.jpg', pos: '50% 58%' },
  { src: 'images/hero/sunrise-birds.jpg', pos: '50% 42%' },
  { src: 'images/hero/himalaya-sun.jpg', pos: '50% 46%' },
  { src: 'images/hero/sunrise-river.jpg', pos: '50% 52%' },
  { src: 'images/hero/sunrise-flowers.jpg', pos: '50% 50%' },
  { src: 'images/hero/sunrise-butterfly.jpg', pos: '50% 46%' },
];

const HOLD_MS = 7000;
const FADE = { duration: 1.6, ease: [0.4, 0, 0.2, 1] };

function Frame({ slide, index }) {
  return (
    <motion.div
      className="hero__slide"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={FADE}
    >
      <img
        className={`hero__slide-img hero__slide-img--${index % 2 ? 'b' : 'a'}`}
        src={`${import.meta.env.BASE_URL}${slide.src}`}
        alt=""
        loading="eager"
        fetchpriority={index === 0 ? 'high' : undefined}
        style={{ objectPosition: slide.pos }}
      />
    </motion.div>
  );
}

export default function HeroBackdrop({ reduce = false }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setIndex((n) => (n + 1) % SLIDES.length), HOLD_MS);
    return () => clearInterval(id);
  }, [reduce]);

  if (reduce) {
    return (
      <div className="hero__slide">
        <img
          className="hero__slide-img"
          src={`${import.meta.env.BASE_URL}${SLIDES[0].src}`}
          alt=""
          loading="eager"
          fetchpriority="high"
          style={{ objectPosition: SLIDES[0].pos }}
        />
      </div>
    );
  }

  return (
    <AnimatePresence initial={false}>
      <Frame key={index} slide={SLIDES[index]} index={index} />
    </AnimatePresence>
  );
}
