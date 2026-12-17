import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import CompanionLauncher from './CompanionLauncher';
import CompanionPanel from './CompanionPanel';
import { useCompanion } from './CompanionContext';
import { EASE, EASE_LUXE } from '../../lib/motion';

/** Floating experience: launcher + the conversation panel it opens. */
export default function CompanionShell({ onBook, onOpenProgramme }) {
  const { open, setOpen } = useCompanion();
  const reduce = useReducedMotion();

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.button
            key="scrim"
            type="button"
            className="comp-scrim"
            aria-label="Close conversation"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            className="comp-float"
            initial={reduce ? false : { opacity: 0, y: 36, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.55, ease: EASE_LUXE }}
          >
            <CompanionPanel variant="panel" onBook={onBook} onOpenProgramme={onOpenProgramme} />
          </motion.div>
        )}
      </AnimatePresence>

      <CompanionLauncher />
    </>
  );
}
