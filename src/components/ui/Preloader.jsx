import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Lotus } from './Icons';

/**
 * Preloader — a brief, cinematic opening curtain.
 * Shows once per session; skipped entirely for reduced-motion users.
 */
export default function Preloader({ onDone }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => {
    if (reduce) return false;
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('sa-intro-seen');
  });

  useEffect(() => {
    if (!show) {
      onDone?.();
      return;
    }
    sessionStorage.setItem('sa-intro-seen', '1');
    const t = setTimeout(() => {
      setShow(false);
      onDone?.();
    }, 2050);
    return () => clearTimeout(t);
  }, [show, onDone]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <motion.div
            className="preloader__mark"
            initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <Lotus size={46} />
          </motion.div>
          <motion.div
            className="preloader__word"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 0.61, 0.36, 1] }}
          >
            Shanthi Akula
          </motion.div>
          <div className="preloader__line">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.25, ease: [0.22, 0.61, 0.36, 1] }}
            />
          </div>
          <motion.div
            className="preloader__note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            A Journey Back to Yourself
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
