import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { programmes, navLinks, booking } from '../../data/content';
import { ArrowRight, Close, ChevronDown, Instagram, Mail, Lotus } from '../ui/Icons';
import { goSection } from '../../lib/router';

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] } },
};

export default function MobileMenu({ open, onClose, onBook, onProgramme }) {
  const [showProgrammes, setShowProgrammes] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) setShowProgrammes(false);
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const go = (href) => {
    onClose();
    setTimeout(() => goSection(null, href), 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: '3%' }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.55, ease: [0.22, 0.61, 0.36, 1] },
          }}
          exit={{
            opacity: 0,
            y: reduce ? 0 : '2%',
            transition: { duration: 0.3, ease: [0.22, 0.61, 0.36, 1] },
          }}
        >
          <div className="mobile-menu__top">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
              <span
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  border: '1px solid rgba(199,170,128,.55)',
                  display: 'grid',
                  placeItems: 'center',
                  color: 'var(--champagne)',
                }}
                aria-hidden="true"
              >
                <Lotus size={19} />
              </span>
              <span style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem', fontWeight: 600, letterSpacing: '0.04em' }}>
                Shanthi Akula
              </span>
            </span>
            <button className="mobile-menu__close" onClick={onClose} aria-label="Close menu" type="button">
              <Close size={18} />
            </button>
          </div>

          <motion.nav className="mobile-menu__body" variants={listVariants} initial="hidden" animate="show" aria-label="Mobile">
            {navLinks.map((link, i) =>
              link.mega ? (
                <motion.div key={link.id} variants={itemVariants} className="mobile-menu__programmes">
                  <button
                    className="mobile-menu__prog-toggle"
                    onClick={() => setShowProgrammes((v) => !v)}
                    aria-expanded={showProgrammes}
                    type="button"
                  >
                    Therapies & Programmes
                    <span
                      style={{
                        transform: showProgrammes ? 'rotate(180deg)' : 'none',
                        transition: 'transform .45s var(--ease)',
                        display: 'inline-flex',
                        color: 'var(--champagne)',
                      }}
                      aria-hidden="true"
                    >
                      <ChevronDown size={16} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {showProgrammes && (
                      <motion.div
                        className="mobile-menu__prog-list"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
                      >
                        {programmes.map((p) => (
                          <button
                            key={p.id}
                            className="mobile-menu__prog"
                            type="button"
                            onClick={() => onProgramme(p.id)}
                          >
                            <img src={p.thumb} alt="" aria-hidden="true" loading="lazy" />
                            <span className="mobile-menu__prog-name">
                              <em>{p.order} · {p.eyebrow}</em>
                              {p.name}
                            </span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.a
                  key={link.id}
                  variants={itemVariants}
                  href={link.href}
                  className="mobile-menu__link"
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.href);
                  }}
                >
                  {link.label}
                  <span>0{i + 1}</span>
                </motion.a>
              )
            )}
          </motion.nav>

          <motion.button
            className="mobile-menu__discover"
            type="button"
            onClick={() => go('/discover-your-path')}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.36, duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <em>Not sure where to begin?</em>
            Discover Your Path
          </motion.button>

          <motion.div
            className="mobile-menu__foot"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <button className="btn btn--gold" onClick={onBook} type="button" style={{ width: '100%' }}>
              Book a Free Clarity Call
              <span className="btn__arrow" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </button>
            <div className="mobile-menu__contact">
              <a href={`mailto:${booking.email}`}>
                <Mail size={15} /> {booking.email}
              </a>
              <a href={booking.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram size={16} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
