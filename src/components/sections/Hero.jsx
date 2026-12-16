import { useCallback, useRef } from 'react';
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
import useMedia from '../../hooks/useMedia';

/* ——— Entrance choreography (steps 1–6) ——— */
const makeVariants = (arch) => ({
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
    hidden: { clipPath: `inset(100% 0 0 0${arch})` },
    show: {
      clipPath: `inset(0% 0 0 0${arch})`,
      transition: { duration: 1.5, delay: 0.42, ease: EASE_LUXE },
    },
  },
  portraitImg: {
    hidden: { scale: 1.18, y: '3.5%' },
    show: { scale: 1, y: '0%', transition: { duration: 2.1, delay: 0.42, ease: EASE } },
  },
  brand: {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.58, ease: EASE } },
  },
  line: (i) => ({
    hidden: { y: '112%' },
    show: { y: '0%', transition: { duration: 1.1, delay: 0.74 + i * 0.12, ease: EASE } },
  }),
  lede: (i) => ({
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.95, delay: 1.12 + i * 0.09, ease: EASE } },
  }),
  cta: {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.95, delay: 1.46, ease: EASE } },
  },
  badge: {
    hidden: { opacity: 0, scale: 0.72, rotate: -14 },
    show: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 1.1, delay: 1.52, ease: EASE },
    },
  },
  cue: {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 1, delay: 1.78, ease: EASE } },
  },
});

const SENTENCES = [
  'Reconnect with your inner self.',
  'Release what no longer serves you.',
  'Discover the possibilities of a more conscious, fulfilling life.',
];

export default function Hero({ onBook, ready = true }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const desktop = useMedia('(min-width: 1001px)');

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

  const arch = desktop ? ' round 999px 999px 0 0' : '';
  const v = makeVariants(arch);
  const state = reduce ? 'show' : ready ? 'show' : 'hidden';
  const initial = reduce ? false : 'hidden';
  const title = 'Your Journey Back to Yourself Begins Here.';

  const lines = [
    { text: 'Your Journey' },
    { text: 'Back to ', tail: 'Yourself' },
    { text: 'Begins Here.' },
  ];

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

      <div className="hero__inner">
        {/* ——— Editorial copy ——— */}
        <motion.div
          className="hero__copy"
          style={reduce ? undefined : { y: copyY, opacity: copyFade }}
        >
          {/* Brand signature */}
          <motion.div className="hero__brand" initial={initial} animate={state} variants={v.brand}>
            <span className="hero__brand-name">Shanthi Akula</span>
            <span className="hero__brand-roles">
              <span>Hypnotherapist</span>
              <i aria-hidden="true" />
              <span>Life Mastery Coach</span>
              <i aria-hidden="true" />
              <span>Regression Therapist</span>
            </span>
          </motion.div>

          {/* Headline — progressive line reveal */}
          <h1 className="hero__title" aria-label={title}>
            {lines.map((line, i) => (
              <span className="hero__line" key={i} aria-hidden="true">
                <motion.span
                  className="hero__line-inner"
                  initial={initial}
                  animate={state}
                  variants={v.line(i)}
                >
                  {line.text}
                  {line.tail && <span className="serif-i">{line.tail}</span>}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Supporting copy */}
          <p className="hero__lede">
            {SENTENCES.map((s, i) => (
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
            <button className="btn btn--gold hero__cta-primary" onClick={onBook} type="button">
              Book a Free Clarity Call
              <span className="btn__arrow" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </button>
            <a className="btn btn--ghost hero__cta-secondary" href="#approach" onClick={goExplore}>
              Explore My Approach
            </a>
            <a className="hero__cta-link" href="#approach" onClick={goExplore}>
              Explore My Approach
              <span aria-hidden="true">
                <ArrowRight size={14} />
              </span>
            </a>
          </motion.div>
        </motion.div>

        {/* ——— 2 · Portrait, fused with the landscape ——— */}
        <motion.div
          className="hero__figure"
          style={reduce ? undefined : { y: figureY, opacity: figureFade }}
        >
          <span className="hero__halo" aria-hidden="true" />
          <span className="hero__figure-rule" aria-hidden="true" />

          <motion.div
            className="hero__portrait-clip"
            initial={initial}
            animate={state}
            variants={v.portraitClip}
          >
            <motion.div className="hero__portrait">
              <motion.img
                className="hero__portrait-img"
                src="/images/photos/shanthi-hero.webp"
                alt="Shanthi Akula smiling warmly, dressed in emerald green"
                fetchpriority="high"
                initial={initial}
                animate={state}
                variants={v.portraitImg}
                style={reduce ? undefined : { x: portraitPX }}
              />
              <span className="hero__portrait-tone" aria-hidden="true" />
            </motion.div>
            <span className="hero__portrait-shade" aria-hidden="true" />
          </motion.div>

          {/* Rotating seal */}
          <motion.div
            className="hero__badge"
            initial={initial}
            animate={state}
            variants={v.badge}
            aria-hidden="true"
          >
            <svg className="hero__badge-ring" viewBox="0 0 120 120">
              <defs>
                <path id="heroBadgePath" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <text>
                <textPath href="#heroBadgePath" startOffset="0%">
                  Healing · Empowerment · Growth · Healing · Empowerment ·
                </textPath>
              </text>
            </svg>
            <span className="hero__badge-core">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
                <path d="M12 3c.8 4.8 2.4 6.4 7.2 7.2-4.8.8-6.4 2.4-7.2 7.2-.8-4.8-2.4-6.4-7.2-7.2C9.6 9.4 11.2 7.8 12 3Z" />
              </svg>
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* ——— 6 · Scroll invitation ——— */}
      <motion.a
        className="hero__scroll"
        href="#philosophy"
        initial={initial}
        animate={state}
        variants={v.cue}
        aria-label="Scroll to explore"
      >
        <span>Scroll to explore</span>
        <span className="hero__scroll-line" aria-hidden="true">
          <span />
        </span>
      </motion.a>
    </section>
  );
}
