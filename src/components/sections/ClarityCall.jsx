import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { booking, clarityPoints } from '../../data/content';
import Reveal from '../ui/Reveal';
import WordsReveal from '../ui/WordsReveal';
import { ArrowRight, Mail } from '../ui/Icons';

export default function ClarityCall({ onBook }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.04, 1.08]);

  return (
    <section id="contact" className="clarity" ref={ref} aria-label="Book a free clarity call">
      <motion.div className="clarity__bg" style={reduce ? undefined : { y, scale }} aria-hidden="true">
        <img src="/images/nature/lake-mirror.webp" alt="" loading="lazy" />
      </motion.div>
      <div className="clarity__veil" aria-hidden="true" />

      <div className="container">
        <div className="clarity__inner on-dark">
          <Reveal variant="scale" duration={1}>
            <div className="clarity__medallion">
              <img src="/images/photos/shanthi-emerald.webp" alt="Shanthi Akula smiling warmly" />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <span className="eyebrow eyebrow--light eyebrow--center">Your First Step</span>
          </Reveal>
          <WordsReveal
            as="h2"
            className="display-2"
            text="Your Next Chapter Could Begin With *One Conversation.*"
            delay={0.12}
            stagger={0.05}
          />
          <Reveal delay={0.22}>
            <p className="clarity__lede">
              Sometimes, all it takes is a conversation to understand where you are and
              discover the possibilities ahead.
            </p>
          </Reveal>

          <Reveal delay={0.28} className="clarity__cta">
            <button className="btn btn--gold btn--lg" onClick={onBook} type="button">
              Book Your Free Clarity Call
              <span className="btn__arrow" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </button>
            <span className="clarity__alt">
              Prefer to write first?{' '}
              <a href={`mailto:${booking.email}`}>{booking.email}</a>
            </span>
          </Reveal>

          <div className="clarity__points">
            {clarityPoints.map((pt, i) => (
              <Reveal key={pt} delay={0.32 + i * 0.06} className="clarity__point" y={16}>
                <i aria-hidden="true" />
                {pt}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
