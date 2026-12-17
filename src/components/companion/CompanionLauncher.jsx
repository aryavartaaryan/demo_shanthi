import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCompanion } from './CompanionContext';
import { EASE } from '../../lib/motion';

/** The companion mark — a serene face in conversation: a calm presence to talk to. */
export function CompanionMark({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      {/* speech bubble with a petal tail */}
      <path
        d="M20 5C12.8 5 7.5 9.4 7.5 15.3C7.5 21.2 12.8 25.6 20 25.6C20.75 25.6 21.45 25.54 22.1 25.42L28 28.7C28.75 29.12 29.55 28.5 29.32 27.68L28.35 24.35C30.15 22.7 31.5 20.3 31.5 17.5C31.5 11.4 27.2 5 20 5Z"
        stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"
      />
      {/* soft sheen */}
      <path d="M11.9 12.6C12.6 10.6 14 9 15.8 8.1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
      {/* serene closed eyes */}
      <path d="M14.5 14.4C15.35 15.35 16.75 15.35 17.6 14.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M21.9 14.4C22.75 15.35 24.15 15.35 25 14.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {/* gentle smile */}
      <path d="M16.4 19.4C17.3 20.7 18.4 21.35 19.7 21.35C21 21.35 22.1 20.7 23 19.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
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
          <CompanionMark size={30} />
        </span>
      </motion.button>
    </div>
  );
}
