import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { about, brand } from '../../data/content';
import { ArrowRight, Close } from '../ui/Icons';

import { EASE } from '../../lib/motion';

export default function StoryModal({ open, onClose, onBook }) {
  const reduce = useReducedMotion();
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('is-locked');
    const prevFocus = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.4, ease: EASE } }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: EASE } }}
        >
          <div className="modal__backdrop" onClick={onClose} />
          <motion.div
            className="modal__panel"
            ref={panelRef}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.975 }}
            animate={
              reduce
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } }
            }
            exit={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, y: 24, scale: 0.985, transition: { duration: 0.3, ease: EASE } }
            }
          >
            <button
              className="modal__close"
              onClick={onClose}
              aria-label="Close story"
              ref={closeRef}
              type="button"
            >
              <Close size={18} />
            </button>

            <div className="modal__hero">
              <img src="/images/photos/shanthi-reflection.webp" alt="" aria-hidden="true" />
              <div className="modal__hero-copy">
                <span className="eyebrow">About Shanthi</span>
                <h3 id="story-modal-title">From Breakdown to Breakthrough</h3>
              </div>
            </div>

            <div className="modal__body">
              <div>
                <p className="story__lead">{about.intro}</p>
                {about.story.map((para, i) => (
                  <p className="story__text" key={i}>
                    {para}
                  </p>
                ))}
                <div className="story__roles" aria-label="Roles">
                  {brand.roles.map((r) => (
                    <span className="story__role" key={r}>
                      {r}
                    </span>
                  ))}
                </div>
                <div className="story__gallery">
                  <img src="/images/photos/shanthi-portrait.webp" alt="Shanthi Akula in a reflective moment" loading="lazy" />
                  <img src="/images/photos/shanthi-honour.webp" alt="Shanthi receiving recognition at a professional event" loading="lazy" />
                  <img src="/images/photos/shanthi-clarity.webp" alt="Shanthi seated on rock, in quiet thought" loading="lazy" />
                </div>
              </div>
              <div>
                <h4 className="small-caps" style={{ color: 'var(--gold)', marginBottom: 14 }}>
                  The Work She Was Meant For
                </h4>
                {about.recovery.map((para, i) => (
                  <p className="story__text" key={i} style={{ marginTop: i === 0 ? 0 : 14 }}>
                    {para}
                  </p>
                ))}
                <div className="story__quote">
                  <p>“{about.quote}”</p>
                </div>
              </div>
            </div>

            <div className="modal__foot">
              <button className="btn btn--gold" onClick={onBook} type="button">
                Book a Free Clarity Call
                <span className="btn__arrow" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              </button>
              <span className="modal__foot-note">Walk with someone who knows the road.</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
