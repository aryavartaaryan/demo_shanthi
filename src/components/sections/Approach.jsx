import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { approachTherapies } from '../../data/content';
import Reveal from '../ui/Reveal';
import ParallaxImg from '../ui/ParallaxImg';
import WordsReveal from '../ui/WordsReveal';
import { Plus } from '../ui/Icons';

export default function Approach() {
  const [open, setOpen] = useState(0);

  return (
    <section id="approach" className="approach section on-dark" aria-label="Shanthi's approach">
      <div className="approach__bg" aria-hidden="true">
        <img src="/images/nature/forest-mist.webp" alt="" loading="lazy" />
      </div>
      <div className="approach__veil" aria-hidden="true" />

      <div className="container">
        <div className="approach__inner">
          <div className="approach__copy">
            <Reveal>
              <span className="eyebrow eyebrow--light">My Approach</span>
            </Reveal>
            <WordsReveal
              as="h2"
              className="display-2"
              text="Every Journey Is Unique. *So Is Every Transformation.*"
              delay={0.08}
              stagger={0.045}
            />
            <Reveal delay={0.14}>
              <p className="lede lede--light">
                Shanthi draws on a range of recognised therapeutic and coaching approaches,
                combining them thoughtfully to meet each person where they are. No single
                method is right for everyone — the approach is always shaped around you.
              </p>
            </Reveal>

            <div className="approach__list">
              {approachTherapies.map((t, i) => {
                const isOpen = open === i;
                return (
                  <Reveal key={t.num} className={`appr-item ${isOpen ? 'is-open' : ''}`} delay={i * 0.06} y={18}>
                    <button
                      className="appr-item__btn"
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`appr-panel-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                    >
                      <span className="appr-item__lead">
                        <span className="appr-item__num">{t.num}</span>
                        <span className="appr-item__name">{t.title}</span>
                      </span>
                      <span className="appr-item__icon" aria-hidden="true">
                        <Plus size={14} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`appr-panel-${i}`}
                          className="appr-item__panel"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
                        >
                          <p>{t.text}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="approach__visual">
            <span className="approach__frame" aria-hidden="true" />
            <div className="approach__collage">
              <Reveal variant="clip" duration={1.2} className="approach__img-main">
                <ParallaxImg
                  src="/images/nature/waterfall.webp"
                  alt="Water falling softly into a clear pool surrounded by forest"
                  strength={3.2}
                />
              </Reveal>
              <Reveal variant="scale" duration={1} delay={0.2} className="approach__img-small">
                <img
                  src="/images/photos/shanthi-portrait.webp"
                  alt="Shanthi Akula in an attentive, reflective moment"
                  loading="lazy"
                />
              </Reveal>
            </div>
            <Reveal delay={0.35} className="approach__caption">
              “Healing is not about erasing pain — it is about transforming it.”
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
