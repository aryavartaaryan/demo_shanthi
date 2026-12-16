import { Fragment, useCallback, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowRight } from '../ui/Icons';
import { EASE, EASE_LUXE } from '../../lib/motion';

/* ——— Entrance choreography (steps 1–6) ———
   The motion language is unchanged from the previous hero: a curtain
   clip + slow zoom on the landscape, a curtain reveal on the portrait,
   masked line-by-line headline, staggered supporting copy, then the
   CTAs, signature and bottom cues. Only the composition (UI) is new. */
const v = {
  bgClip: {
    hidden: { clipPath: 'inset(0 0 100% 0)' },
    show: { clipPath: 'inset(0 0 0% 0)', transition: { duration: 1.5, delay: 0.05, ease: EASE_LUXE } },
  },
  bgImg: {
    hidden: { scale: 1.24 },
    show: { scale: 1.07, transition: { duration: 2.8, delay: 0.05, ease: EASE } },
  },
  wash: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 1.8, delay: 0.55, ease: EASE } },
  },
  veil: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 1.4, delay: 0.35, ease: EASE } },
  },
  portraitClip: {
    hidden: { clipPath: 'inset(100% 0 0 0)' },
    show: {
      clipPath: 'inset(0% 0 0 0)',
      transition: { duration: 1.5, delay: 0.42, ease: EASE_LUXE },
    },
  },
  portraitImg: {
    hidden: { scale: 1.18, y: '3.5%' },
    show: { scale: 1, y: '0%', transition: { duration: 2.1, delay: 0.42, ease: EASE } },
  },
  kicker: {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.58, ease: EASE } },
  },
  line: (i) => ({
    hidden: { y: '112%' },
    show: { y: '0%', transition: { duration: 1.1, delay: 0.74 + i * 0.12, ease: EASE } },
  }),
  manifesto: {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.95, delay: 1.04, ease: EASE } },
  },
  lede: (i) => ({
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.95, delay: 1.14 + i * 0.1, ease: EASE } },
  }),
  cta: {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.95, delay: 1.46, ease: EASE } },
  },
  signature: {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 1, delay: 1.52, ease: EASE } },
  },
  cue: {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 1, delay: 1.74, ease: EASE } },
  },
  index: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 1.1, delay: 1.9, ease: EASE } },
  },
};

const KICKER_WORDS = ['Healer', 'Coach', 'Mentor'];

const TITLE_LINES = [
  { text: 'Transform' },
  { text: 'with', connector: true },
  { text: 'Shanthi' },
];

const LEDE_LINES = [
  'Find your way back to yourself',
  'through a journey of healing, self-discovery and personal transformation.',
];

export default function Hero({ onBook, ready = true }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  // Scroll-linked parallax
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const figureY = useTransform(scrollYProgress, [0, 1], ['0%', '6.5%']);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '9%']);
  const copyFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const figureFade = useTransform(scrollYProgress, [0, 0.95], [1, 0.25]);

  // Pointer parallax — depth between landscape and portrait
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 44, damping: 18, mass: 0.6 });
  const smy = useSpring(my, { stiffness: 44, damping: 18, mass: 0.6 });
  const bgPX = useTransform(smx, [-1, 1], ['-12px', '12px']);
  const bgPY = useTransform(smy, [-1, 1], ['-8px', '8px']);
  const portraitPX = useTransform(smx, [-1, 1], ['8px', '-8px']);
  const portraitPY = useTransform(smy, [-1, 1], ['6px', '-6px']);

  const handleMove = useCallback(
    (e) => {
      if (reduce) return;
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
      my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
    },
    [mx, my, reduce]
  );

  const goExplore = (e) => {
    e.preventDefault();
    document.querySelector('#approach')?.scrollIntoView({ behavior: 'smooth' });
  };

  const state = reduce ? 'show' : ready ? 'show' : 'hidden';
  const initial = reduce ? false : 'hidden';
  const title = 'Transform with Shanthi';

  return (
    <section
      id="home"
      className="hero"
      ref={ref}
      aria-label="Introduction"
      onMouseMove={handleMove}
    >
      {/* ——— 1 · Landscape backdrop ——— */}
      <motion.div
        className="hero__bg-clip"
        initial={initial}
        animate={state}
        variants={v.bgClip}
        aria-hidden="true"
      >
        <motion.div className="hero__bg" style={reduce ? undefined : { y: bgY, x: bgPX }}>
          <motion.img
            className="hero__bg-img"
            src="/images/nature/hero-valley.webp"
            alt=""
            fetchpriority="high"
            initial={initial}
            animate={state}
            variants={v.bgImg}
            style={reduce ? undefined : { y: bgPY }}
          />
        </motion.div>
        <motion.span
          className="hero__wash"
          initial={initial}
          animate={state}
          variants={v.wash}
        />
      </motion.div>

      <span className="hero__glow" aria-hidden="true" />
      <motion.div
        className="hero__veil"
        initial={initial}
        animate={state}
        variants={v.veil}
        aria-hidden="true"
      />

      {/* ——— 2 · Editorial copy ——— */}
      <motion.div
        className="hero__copy"
        style={reduce ? undefined : { y: copyY, opacity: copyFade }}
      >
        {/* Kicker — 01 · Healer · Coach · Mentor */}
        <motion.p className="hero__kicker" initial={initial} animate={state} variants={v.kicker}>
          {KICKER_WORDS.map((word, i) => (
            <Fragment key={word}>
              {i === 0 && <span className="hero__kicker-index">01</span>}
              <span className="hero__kicker-word">{word}</span>
              {i < KICKER_WORDS.length - 1 && (
                <i className="hero__kicker-sep" aria-hidden="true">
                  ·
                </i>
              )}
            </Fragment>
          ))}
        </motion.p>

        {/* Headline — masked line reveal: Transform / with / Shanthi */}
        <h1 className="hero__title" aria-label={title}>
          {TITLE_LINES.map((line, i) => (
            <span
              className={`hero__line${line.connector ? ' hero__line--connector' : ''}`}
              key={line.text}
              aria-hidden="true"
            >
              <motion.span
                className="hero__line-inner"
                initial={initial}
                animate={state}
                variants={v.line(i)}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Manifesto */}
        <motion.p
          className="hero__manifesto"
          initial={initial}
          animate={state}
          variants={v.manifesto}
        >
          Beyond healing. Beyond transformation. Back to yourself.
        </motion.p>

        {/* Supporting copy */}
        <p className="hero__lede">
          {LEDE_LINES.map((s, i) => (
            <motion.span
              className="hero__lede-line"
              key={s}
              initial={initial}
              animate={state}
              variants={v.lede(i)}
            >
              {s}
            </motion.span>
          ))}
        </p>

        {/* Calls to action */}
        <motion.div className="hero__cta" initial={initial} animate={state} variants={v.cta}>
          <button className="btn btn--light hero__cta-primary" onClick={onBook} type="button">
            Book a Free Clarity Call
            <span className="btn__arrow" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </button>
          <a className="hero__cta-link" href="#approach" onClick={goExplore}>
            Explore My Approach
            <span aria-hidden="true">
              <ArrowRight size={14} />
            </span>
          </a>
        </motion.div>
      </motion.div>

      {/* ——— 3 · Portrait, fused with the landscape ——— */}
      <motion.div
        className="hero__figure"
        style={reduce ? undefined : { y: figureY, opacity: figureFade }}
      >
        <span className="hero__halo" aria-hidden="true" />

        <motion.div
          className="hero__portrait-clip"
          initial={initial}
          animate={state}
          variants={v.portraitClip}
        >
          <span className="hero__figure-frame" aria-hidden="true" />
          <div className="hero__portrait-stage">
            <motion.img
              className="hero__portrait-img"
              src="/images/photos/shanthi-hero.webp"
              alt="Shanthi Akula smiling warmly, dressed in emerald green"
              fetchpriority="high"
              initial={initial}
              animate={state}
              variants={v.portraitImg}
              style={reduce ? undefined : { x: portraitPX, y: portraitPY }}
            />
            <span className="hero__portrait-edge" aria-hidden="true" />
            <motion.div
              className="hero__signature"
              initial={initial}
              animate={state}
              variants={v.signature}
            >
              <span className="hero__signature-name">Shanthi Akula</span>
              <small>Healer · Coach · Mentor</small>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* ——— 4 · Bottom cues ——— */}
      <motion.a
        className="hero__scroll"
        href="#philosophy"
        initial={initial}
        animate={state}
        variants={v.cue}
        aria-label="Scroll to discover"
      >
        <span>Scroll to discover</span>
        <span className="hero__scroll-line" aria-hidden="true">
          <span />
        </span>
      </motion.a>

      <motion.span
        className="hero__index"
        initial={initial}
        animate={state}
        variants={v.index}
        aria-hidden="true"
      >
        01 / A Journey Inward
      </motion.span>
    </section>
  );
}
