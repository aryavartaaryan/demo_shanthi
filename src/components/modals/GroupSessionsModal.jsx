import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { booking, groupExperiences } from '../../data/content';
import { ArrowRight, Close } from '../ui/Icons';
import { EASE } from '../../lib/motion';

/**
 * GroupSessionsModal — the deeper "circle" story behind the homepage band,
 * mirroring the reference group-experiences page. Registration is a simple
 * email of interest (no booking, no storage) alongside the clarity-call CTA.
 */
export default function GroupSessionsModal({ open, onClose, onBook }) {
  const reduce = useReducedMotion();
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const g = groupExperiences;
  const m = g.modal;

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

  const interestHref = `mailto:${booking.email}?subject=${encodeURIComponent(m.interestSubject)}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="groups-modal-title"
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
              aria-label="Close group experiences"
              ref={closeRef}
              type="button"
            >
              <Close size={18} />
            </button>

            <div className="modal__hero">
              <img src={g.image} alt="" aria-hidden="true" />
              <div className="modal__hero-copy">
                <span className="eyebrow">{m.kicker}</span>
                <h3 id="groups-modal-title">{m.title}</h3>
              </div>
            </div>

            <div className="modal__body">
              <div>
                <p className="modal__lead">{m.intro}</p>
                <h4 className="modal__subhead">{m.subhead}</h4>
                <p className="modal__text">{m.body}</p>
              </div>
              <div className="modal__side">
                <h4>{m.listTitle}</h4>
                <ul className="modal__list">
                  {g.topics.map((t) => (
                    <li key={t.num}>
                      <i aria-hidden="true">{t.num}</i>
                      {t.title}
                    </li>
                  ))}
                </ul>
                <p className="modal__note">{m.note}</p>
              </div>
            </div>

            <div className="modal__foot">
              <a className="btn btn--gold" href={interestHref}>
                Register Your Interest
                <span className="btn__arrow" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              </a>
              <button className="btn btn--outline" onClick={onBook} type="button">
                Book a Free Clarity Call
                <span className="btn__arrow" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              </button>
              <p className="modal__foot-note">{m.footNote}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
