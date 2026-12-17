import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCompanion } from './CompanionContext';
import { EASE } from '../../lib/motion';

/** The brand mark — flowing petals around a still centre: transformation in motion. */
export function CompanionMark({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 5c3.2 2.6 4.8 5.6 4.8 9 0 2.6-1.2 4.6-4.8 6.4-3.6-1.8-4.8-3.8-4.8-6.4C11.2 10.6 12.8 7.6 16 5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 20.5c2.4-3 5.2-4.2 8.4-3.4 2.4.6 3.6 2.2 3.8 5.4-3 1.4-5.5 1-7.4-1.2-1.2-1.4-2.6-2.2-4.8-.8Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 20.5c-2.4-3-5.2-4.2-8.4-3.4-2.4.6-3.6 2.2-3.8 5.4 3 1.4 5.5 1 7.4-1.2 1.2-1.4 2.6-2.2 4.8-.8Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="12.6" r="1.6" fill="currentColor" />
    </svg>
  );
}

/** Floating launcher — bottom-left, clear of the clarity-call CTA. */
export default function CompanionLauncher() {
  const { open, setOpen } = useCompanion();
  const reduce = useReducedMotion();
  const [hint, setHint] = useState(false);

  // Tease the companion briefly on first visit — show for a few seconds, then
  // step aside. Never lingers until the chat is opened.
  useEffect(() => {
    if (open || sessionStorage.getItem('sa-companion-hinted')) return undefined;
    const show = setTimeout(() => setHint(true), 3400);
    return () => clearTimeout(show);
  }, [open]);

  useEffect(() => {
    if (!hint) return undefined;
    const hide = setTimeout(() => {
      setHint(false);
      sessionStorage.setItem('sa-companion-hinted', '1');
    }, 5000);
    return () => clearTimeout(hide);
  }, [hint]);

  useEffect(() => {
    if (open) {
      setHint(false);
      sessionStorage.setItem('sa-companion-hinted', '1');
    }
  }, [open]);

  return (
    <div className="comp-launcher-wrap" data-open={open ? 'true' : 'false'}>
      <AnimatePresence>
        {hint && !open && (
          <motion.button
            type="button"
            className="comp-hint"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={() => setOpen(true)}
          >
            <span className="comp-hint__dot" aria-hidden="true" />
            <span>
              <em>Your Transformation Companion</em>
              A gentle place to explore your questions
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="comp-launcher"
        aria-label="Open Your Transformation Companion"
        onClick={() => setOpen(!open)}
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.7, ease: EASE }}
        whileHover={reduce ? undefined : { scale: 1.07, y: -3 }}
        whileTap={{ scale: 0.96 }}
      >
        <span className="comp-launcher__halo" aria-hidden="true" />
        <span className="comp-launcher__mark">
          <CompanionMark size={27} />
        </span>
      </motion.button>
    </div>
  );
}
