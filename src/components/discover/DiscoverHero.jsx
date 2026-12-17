import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '../ui/Reveal';
import { ArrowRight } from '../ui/Icons';
import { EASE } from '../../lib/motion';

/** Part 2 — immersive page introduction. */
export default function DiscoverHero({ onBegin, onFaq }) {
  const reduce = useReducedMotion();
  return (
    <section className="dyp-hero" id="top" aria-label="Discover Your Path">
      <div className="dyp-hero__bg" aria-hidden="true">
        <motion.img
          src="/images/nature/gratitude-valley.webp"
          alt=""
          initial={reduce ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
        />
        <div className="dyp-hero__veil" />
      </div>
      <div className="container dyp-hero__inner">
        <Reveal>
          <span className="eyebrow eyebrow--light">Discover Your Path</span>
        </Reveal>
        <Reveal delay={0.12}>
          <h1 className="dyp-hero__title">
            Your Journey Towards
            <em> Understanding Yourself </em>
            Begins Here.
          </h1>
        </Reveal>
        <Reveal delay={0.24}>
          <p className="dyp-hero__lede">
            Every individual has a unique story. Explore your experiences, understand
            patterns that may be influencing your life and discover approaches that could
            support your personal transformation.
          </p>
        </Reveal>
        <Reveal delay={0.36}>
          <div className="dyp-hero__cta">
            <button className="btn btn--light" type="button" onClick={onBegin}>
              Begin Your Self-Discovery Journey
              <span className="btn__arrow" aria-hidden="true"><ArrowRight size={15} /></span>
            </button>
            <button className="btn btn--ghost" type="button" onClick={onFaq}>
              Explore Frequently Asked Questions
            </button>
          </div>
        </Reveal>
        <Reveal delay={0.48}>
          <p className="dyp-hero__note">
            A private, self-reflective experience — your answers stay on this screen only.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
