import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { programmes } from '../../data/content';
import { ArrowRight, Close } from '../ui/Icons';

import { EASE } from '../../lib/motion';

export default function ProgrammeModal({ programmeId, onClose, onBook }) {
  const reduce = useReducedMotion();
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const p = programmes.find((x) => x.id === programmeId);

  useEffect(() => {
    if (!programmeId) return;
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
  }, [programmeId, onClose]);

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="prog-modal-title"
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
              aria-label="Close programme details"
              ref={closeRef}
              type="button"
            >
              <Close size={18} />
            </button>

            <div className="modal__hero">
              <img src={p.heroImage} alt="" aria-hidden="true" />
              <div className="modal__hero-copy">
                <span className="eyebrow">
                  {p.order} · {p.eyebrow}
                </span>
                <h3 id="prog-modal-title">{p.name}</h3>
              </div>
            </div>

            <div className="modal__body">
              <div>
                <p className="modal__lead">{p.lead}</p>
                {p.body.map((para, i) => (
                  <p className="modal__text" key={i}>
                    {para}
                  </p>
                ))}
              </div>
              <div className="modal__side">
                <h4>What This Space Offers</h4>
                <ul className="modal__list">
                  {p.offers.map((o, i) => (
                    <li key={o}>
                      <i aria-hidden="true">{String(i + 1).padStart(2, '0')}</i>
                      {o}
                    </li>
                  ))}
                </ul>
                <p className="modal__note">{p.note}</p>
              </div>
            </div>

            <div className="modal__foot">
              <button className="btn btn--gold" onClick={onBook} type="button">
                Book a Free Clarity Call
                <span className="btn__arrow" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              </button>
              <span className="modal__foot-note">
                Not sure this is your path? The call will help you find out — no obligation.
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
