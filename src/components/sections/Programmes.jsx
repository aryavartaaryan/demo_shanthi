import { motion, useReducedMotion } from 'framer-motion';
import { programmes } from '../../data/content';
import Reveal from '../ui/Reveal';
import WordsReveal from '../ui/WordsReveal';
import { ArrowRight } from '../ui/Icons';
import useMedia from '../../hooks/useMedia';
import { EASE, EASE_LUXE } from '../../lib/motion';

const CARD_CLASS = {
  'inner-child-healing': 'prog-card--feature',
  'life-mastery-coaching': 'prog-card--life',
  'past-life-regression': 'prog-card--regression',
  'narcissistic-abuse-recovery': 'prog-card--narcissism',
  hypnotherapy: 'prog-card--hypno',
  'manifestation-life-vision': 'prog-card--manifest',
};

/* Diagonal arrow for the mobile gallery cards (matches the reference). */
const ArrowUpRight = ({ size = 13 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7" />
    <path d="M8.5 7H17v8.5" />
  </svg>
);

/**
 * ProgrammeCard — one accessible card, two art-directed UIs:
 *
 *  · Desktop / tablet (≥ 681px) — the immersive bento UI: image backdrop,
 *    brochure-cut corners (clip-path notches), lift + luxe image zoom, light
 *    sheen sweep, underline draw, sibling dimming via `:has`.
 *  · Mobile (≤ 680px) — the reference gallery UI: light cream cards, the
 *    photograph on top with cut corners, an index label and arrow badge on
 *    the image, and the title, description and link below.
 *
 * The entrance reveal lives on the outer article; the hover choreography
 * lives on the inner surface, so framer's transforms never fight.
 */
function ProgrammeCard({ p, i, onOpenProgramme, touch }) {
  const reduce = useReducedMotion();
  const interactive = !reduce && !touch;

  return (
    <motion.article
      className={`prog-card ${CARD_CLASS[p.id] || ''}`}
      initial={reduce ? false : { opacity: 0, y: 46 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      whileHover={interactive ? 'hover' : undefined}
      whileTap={reduce ? undefined : { scale: 0.992 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 1.05, delay: i === 0 ? 0 : (i % 2) * 0.1, ease: EASE }}
    >
      <motion.div
        className="prog-card__surface"
        variants={{ hover: { y: -7, scale: 1.004 } }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <span className="prog-card__media">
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

          {/* Immersive UI — index + chip over the image */}
          <span className="prog-card__top prog-card__top--overlay" aria-hidden="true">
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
          </span>

          {/* Mobile gallery UI — index label over the image */}
          <span className="prog-card__top prog-card__top--light" aria-hidden="true">
            <span className="prog-card__idx">
              {p.order} <i>—</i> {p.eyebrow}
            </span>
          </span>

          {/* Mobile gallery UI — arrow badge on the image */}
          <span className="prog-card__media-arrow" aria-hidden="true">
            <ArrowUpRight size={13} />
          </span>
        </span>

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
  const touch = useMedia('(max-width: 680px)');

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
            Six journeys, each shaped around a different need — and around you.
          </Reveal>
        </div>

        <div className="programmes__grid">
          {programmes.map((p, i) => (
            <ProgrammeCard key={p.id} p={p} i={i} onOpenProgramme={onOpenProgramme} touch={touch} />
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
