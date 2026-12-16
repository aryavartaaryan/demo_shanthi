import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from './Icons';

export default function FloatingCta({ onBook }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const nearEnd = (() => {
        const contact = document.getElementById('contact');
        const footer = document.getElementById('site-footer');
        if (contact) {
          const r = contact.getBoundingClientRect();
          if (r.top < vh * 0.85 && r.bottom > 0) return true;
        }
        if (footer) {
          const fr = footer.getBoundingClientRect();
          if (fr.top < vh) return true;
        }
        return false;
      })();
      setVisible(y > vh * 0.9 && !nearEnd);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="float-cta"
          onClick={onBook}
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.92, transition: { duration: 0.3, ease: [0.22, 0.61, 0.36, 1] } }}
          whileHover={{ y: -3, transition: { duration: 0.4, ease: [0.22, 0.61, 0.36, 1] } }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
          aria-label="Book a free clarity call"
        >
          <span className="float-cta__dot" aria-hidden="true" />
          Free Clarity Call
          <ArrowRight size={14} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
