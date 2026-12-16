import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { testimonials } from '../../data/content';
import Reveal from '../ui/Reveal';
import WordsReveal from '../ui/WordsReveal';
import { ArrowLeft, ArrowRight, Play } from '../ui/Icons';
import { EASE } from '../../lib/motion';

const DWELL = 11; // seconds per testimonial (auto-advance)

export default function Testimonials() {
  const [[index, dir], setIndex] = useState([0, 0]);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0); // bumps on resume so the dwell line restarts with the timer
  const reduce = useReducedMotion();
  const timer = useRef(null);
  const t = testimonials[index];

  const paginate = useCallback((d) => {
    setIndex(([i]) => [(i + d + testimonials.length) % testimonials.length, d]);
  }, []);

  useEffect(() => {
    if (reduce || paused) return;
    timer.current = setTimeout(() => paginate(1), DWELL * 1000);
    return () => clearTimeout(timer.current);
  }, [index, paused, reduce, paginate]);

  /* A soft crossfade with directional drift — the outgoing quote leaves
     slightly slower than the incoming one arrives, so the card feels alive
     rather than swapped. */
  const variants = {
    enter: (d) => ({ opacity: 0, x: d >= 0 ? 44 : -44 }),
    center: {
      opacity: 1,
      x: 0,
      transition: { duration: reduce ? 0 : 0.7, ease: EASE, staggerChildren: 0.07, delayChildren: 0.06 },
    },
    exit: (d) => ({
      opacity: 0,
      x: d >= 0 ? -30 : 30,
      transition: { duration: reduce ? 0 : 0.4, ease: EASE },
    }),
  };
  const child = {
    enter: { opacity: 0, y: 12 },
    center: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.55, ease: EASE } },
    exit: { opacity: 0, transition: { duration: reduce ? 0 : 0.25 } },
  };

  // Reserve natural height with an invisible "ghost" of the longest quote so
  // the absolutely-stacked slides never collapse or clip at any breakpoint.
  const tallest = testimonials.reduce((a, b) => (b.text.length > a.text.length ? b : a), testimonials[0]);

  return (
    <section id="testimonials" className="testimonials section" aria-label="Client experiences">
      <div className="container">
        <div className="testimonials__head">
          <div>
            <Reveal>
              <span className="eyebrow">Client Experiences</span>
            </Reveal>
            <WordsReveal
              as="h2"
              className="display-2"
              text="Stories of Change. *Journeys of Transformation.*"
              delay={0.06}
            />
          </div>
        </div>

        <div className="testimonials__grid">
          <div className="testimonials__side">
            <Reveal variant="clip" duration={1.2} className="testimonials__side-img" as="figure">
              <img
                src="/images/photos/shanthi-honour.webp"
                alt="Shanthi Akula receiving a recognition plaque at a professional event"
                loading="lazy"
              />
              <figcaption>A life given back to others</figcaption>
            </Reveal>

            <Reveal delay={0.1} className="testimonials__nav">
              <button className="testi-arrow" onClick={() => paginate(-1)} aria-label="Previous testimonial" type="button">
                <ArrowLeft size={17} />
              </button>
              <button className="testi-arrow" onClick={() => paginate(1)} aria-label="Next testimonial" type="button">
                <ArrowRight size={17} />
              </button>
              <span className="testi-counter" aria-live="polite">
                <strong className="testi-counter__num">
                  <motion.span
                    key={index}
                    initial={reduce ? false : { y: '0.85em', opacity: 0 }}
                    animate={{ y: '0em', opacity: 1 }}
                    transition={{ duration: 0.55, ease: EASE }}
                  >
                    0{index + 1}
                  </motion.span>
                </strong>{' '}
                / 0{testimonials.length}
              </span>
            </Reveal>

            <Reveal delay={0.16} className="testimonials__policy">
              <em>Real words, shared with permission.</em> These reflections are published
              exactly as written by clients on Shanthi's existing practice website. Every
              journey is personal — individual experiences are not typical or assured results.
            </Reveal>
          </div>

          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => {
              setPaused(false);
              setCycle((c) => c + 1);
            }}
            onFocus={() => setPaused(true)}
            onBlur={() => {
              setPaused(false);
              setCycle((c) => c + 1);
            }}
          >
            <Reveal variant="scale" duration={1} className="testi-card">
              <span className="testi-card__mark" aria-hidden="true">”</span>
              <div className="testi-card__stage">
                <div className="testi-card__ghost" aria-hidden="true">
                  <div>
                    <span className="testi-card__tag">{tallest.context}</span>
                    <blockquote style={{ marginTop: 20 }}>“{tallest.text}”</blockquote>
                  </div>
                  <div className="testi-card__foot">
                    <span className="testi-card__avatar">{tallest.initials}</span>
                    <span className="testi-card__who">
                      <strong>{tallest.name}</strong>
                      <span>{tallest.location}</span>
                    </span>
                  </div>
                </div>
                <AnimatePresence custom={dir} initial={false}>
                  <motion.div
                    key={index}
                    custom={dir}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="testi-card__slide"
                  >
                    <motion.div variants={child}>
                      <span className="testi-card__tag">{t.context}</span>
                      <blockquote style={{ marginTop: 20 }}>“{t.text}”</blockquote>
                    </motion.div>
                    <motion.div className="testi-card__foot" variants={child}>
                      <span className="testi-card__avatar" aria-hidden="true">{t.initials}</span>
                      <span className="testi-card__who">
                        <strong>{t.name}</strong>
                        <span>{t.location}</span>
                      </span>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Dwell line — quietly shows the time until the next quote */}
              {!reduce && (
                <span
                  key={`dwell-${index}-${cycle}`}
                  className="testi-card__dwell"
                  aria-hidden="true"
                  style={{ animationPlayState: paused ? 'paused' : 'running' }}
                />
              )}
            </Reveal>

            <div className="testi-tabs" role="tablist" aria-label="Choose a testimonial">
              {testimonials.map((item, i) => {
                const active = i === index;
                return (
                  <button
                    key={item.name}
                    role="tab"
                    aria-selected={active}
                    className={`testi-tab ${active ? 'is-active' : ''}`}
                    onClick={() => setIndex([i, i > index ? 1 : -1])}
                    type="button"
                  >
                    {active && (
                      reduce ? (
                        <span className="testi-tab__pill" aria-hidden="true" />
                      ) : (
                        <motion.span
                          layoutId="testiPill"
                          className="testi-tab__pill"
                          aria-hidden="true"
                          transition={{ duration: 0.55, ease: EASE }}
                        />
                      )
                    )}
                    {item.name} · {item.location}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Video stories — clearly marked placeholder until genuine videos are supplied */}
        <Reveal className="video-tile" delay={0.1}>
          <img className="video-tile__bg" src="/images/nature/sunrise-field.webp" alt="" aria-hidden="true" loading="lazy" />
          <div className="video-tile__copy">
            <span className="video-tile__chip">Placeholder · Video stories coming soon</span>
            <h3>In their own voice.</h3>
            <p>
              A dedicated space for video testimonials is reserved here. When clients share
              their stories on video — with their consent — they will live in this gallery,
              unedited and in their own words.
            </p>
          </div>
          <span className="video-tile__play" aria-hidden="true">
            <Play size={24} />
          </span>
        </Reveal>
      </div>
    </section>
  );
}
