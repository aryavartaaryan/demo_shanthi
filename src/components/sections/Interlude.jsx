import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Reveal from '../ui/Reveal';
import WordsReveal from '../ui/WordsReveal';

/**
 * Interlude — a cinematic breath between Programmes and Approach.
 * Deep-water imagery + the core brand philosophy, serving as an
 * immersive transition from the light editorial world into the forest one.
 * The backdrop drifts and breathes on scroll like looking down into
 * moving water; the quote rises word by word out of it.
 */
export default function Interlude() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.05, 1.14]);

  return (
    <section className="interlude on-dark" ref={ref} aria-label="A quiet truth">
      <motion.div
        className="interlude__bg"
        style={reduce ? undefined : { y, scale }}
        aria-hidden="true"
      >
        <img src="/images/nature/underwater-coral.webp" alt="" loading="lazy" />
      </motion.div>
      <div className="interlude__veil" aria-hidden="true" />

      <div className="container interlude__inner">
        <Reveal>
          <span className="eyebrow eyebrow--light eyebrow--center">A Quiet Truth</span>
        </Reveal>
        <WordsReveal
          as="p"
          className="interlude__quote"
          text="“Transformation begins when you reconnect *with yourself.*”"
          delay={0.12}
          stagger={0.06}
          duration={1.15}
        />
        <Reveal delay={0.3}>
          <span className="interlude__source">The philosophy behind all of Shanthi's work</span>
        </Reveal>
      </div>
    </section>
  );
}
