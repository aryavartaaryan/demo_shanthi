import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCompanion } from './CompanionContext';
import { EASE } from '../../lib/motion';

const FACE_SRC = `${import.meta.env.BASE_URL}images/pranav-avatar.png`;

/** Pranav's portrait — the companion's real face. */
export function CompanionFace({ size = 26, className = '' }) {
  return (
    <span className={`comp-face ${className}`.trim()} style={{ width: size, height: size }}>
      <img src={FACE_SRC} alt="" />
    </span>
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
    }, 3500); // 70% of the original 5s tease — seen, never lingering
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
              <em>Hi, I am Pranav — your Life Transformer Companion and friend</em>
              Feel free to chat or talk with me… I’m right here.
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="comp-launcher"
        aria-label="Open Pranav, your Life Transformer Friend"
        onClick={() => setOpen(!open)}
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.7, ease: EASE }}
        whileHover={reduce ? undefined : { scale: 1.07, y: -3 }}
        whileTap={{ scale: 0.96 }}
      >
        <span className="comp-launcher__halo" aria-hidden="true" />
        <img className="comp-launcher__face" src={FACE_SRC} alt="" />
      </motion.button>
    </div>
  );
}
