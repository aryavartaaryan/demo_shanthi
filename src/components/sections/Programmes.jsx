import { motion, useReducedMotion } from 'framer-motion';
import { programmes } from '../../data/content';
import Reveal from '../ui/Reveal';
import WordsReveal from '../ui/WordsReveal';
import { ArrowRight } from '../ui/Icons';
import { EASE, EASE_LUXE } from '../../lib/motion';

const CARD_CLASS = {
  'inner-child-healing': 'prog-card--feature',
  'life-mastery-coaching': 'prog-card--life',
  'past-life-regression': 'prog-card--regression',
  'narcissistic-abuse-recovery': 'prog-card--narcissism',
  hypnotherapy: 'prog-card--hypno',
};

/**
 * ProgrammeCard — entrance reveal on the outer article, hover choreography
 * on the inner surface. Splitting the two layers keeps framer's entrance
 * transforms and hover transforms from ever fighting each other:
 *
 *   surface  → rises 7px, shadow deepens, border warms
 *   image    → slow luxe zoom (1.075)
 *   sheen    → a soft band of light sweeps across once
 *   link     → underline draws in, arrow nudges
 *   siblings → dim slightly while one card is hovered (CSS :has)
 */
function ProgrammeCard({ p, i, onOpenProgramme }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      className={`prog-card ${CARD_CLASS[p.id] || ''}`}
      initial={reduce ? false : { opacity: 0, y: 46 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      whileHover={reduce ? undefined : 'hover'}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 1.05, delay: i === 0 ? 0 : (i % 2) * 0.1, ease: EASE }}
    >
      <motion.div
        className="prog-card__surface"
        variants={{ hover: { y: -7, scale: 1.004 } }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <motion.img
          className="prog-card__img"
          src={p.image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          variants={{ hover: { scale: 1.075 } }}
          transition={{ duration: 1.6, ease: EASE_LUXE }}
        />
        <span className="prog-card__sheen" aria-hidden="true" />

        <div className="prog-card__top">
          <span className="prog-card__idx">{p.order} —</span>
          {p.chip && (
            <span className="prog-card__chip">
              <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
                <circle cx="4" cy="4" r="3.4" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle cx="4" cy="4" r="1.2" fill="currentColor" />
              </svg>
              {p.chip}
            </span>
          )}
        </div>

        <div className="prog-card__body">
          <span className="prog-card__eyebrow">{p.eyebrow}</span>
          <h3 className="prog-card__title">{p.name}</h3>
          <p className="prog-card__desc">{p.cardDescription}</p>
          <span className="prog-card__link">
            Explore Programme
            <span className="prog-card__arrow">
              <ArrowRight size={15} />
            </span>
          </span>
        </div>
      </motion.div>

      <button
        type="button"
        onClick={() => onOpenProgramme(p.id)}
        aria-label={`Explore ${p.name}`}
        className="prog-card__hit"
      />
    </motion.article>
  );
}

export default function Programmes({ onOpenProgramme, onBook }) {
  return (
    <section id="programmes" className="programmes section" aria-label="Therapies and programmes">
      <div className="container">
        <div className="programmes__head">
          <div className="programmes__head-copy">
            <Reveal>
              <span className="eyebrow">Therapies & Programmes</span>
            </Reveal>
            <WordsReveal
              as="h2"
              className="display-2"
              text="Explore Your Path to *Transformation.*"
              delay={0.08}
              stagger={0.05}
            />
          </div>
          <Reveal delay={0.16} className="programmes__head-note">
            Five journeys, each shaped around a different need — and around you.
          </Reveal>
        </div>

        <div className="programmes__grid">
          {programmes.map((p, i) => (
            <ProgrammeCard key={p.id} p={p} i={i} onOpenProgramme={onOpenProgramme} />
          ))}
        </div>

        <Reveal className="programmes__cta" delay={0.1}>
          <p>
            Not sure which path is yours? That is exactly what a clarity call is for —
            a warm conversation, no pressure, no obligation.
          </p>
          <button className="btn btn--forest" onClick={onBook} type="button">
            Book a Free Clarity Call
            <span className="btn__arrow" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}
