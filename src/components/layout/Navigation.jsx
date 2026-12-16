import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { programmes, navLinks, booking, sectionIds } from '../../data/content';
import useActiveSection from '../../hooks/useActiveSection';
import { ArrowRight, ChevronDown, Lotus, Menu } from '../ui/Icons';
import MegaMenu from './MegaMenu';
import MobileMenu from './MobileMenu';
import { EASE } from '../../lib/motion';

const SECTION_IDS = sectionIds;

export default function Navigation({ onBook, onOpenProgramme }) {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef(null);
  const active = useActiveSection(SECTION_IDS);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.classList.toggle('is-locked', mobileOpen);
    return () => document.body.classList.remove('is-locked');
  }, [mobileOpen]);

  // Escape closes mega menu
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMegaOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openMega = useCallback(() => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }, []);
  const scheduleCloseMega = useCallback(() => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 180);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setMegaOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleProgramme = (id) => {
    setMegaOpen(false);
    onOpenProgramme(id);
  };

  const solid = scrolled || megaOpen;

  return (
    <>
      <motion.header
        initial={reduce ? false : { y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
        className={`nav ${solid ? 'nav--solid' : ''}`}
        role="banner"
      >
        <a
          href="#home"
          className="nav__brand"
          aria-label="Shanthi Akula — home"
          onClick={(e) => go(e, '#home')}
        >
          <span className="nav__monogram" aria-hidden="true">
            <Lotus size={20} />
          </span>
          <span className="nav__wordmark">
            <span className="nav__name">Shanthi Akula</span>
            <span className="nav__sub">Healing · Empowerment · Growth</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((link) =>
            link.mega ? (
              <div
                key={link.id}
                style={{ position: 'relative' }}
                onMouseEnter={openMega}
                onMouseLeave={scheduleCloseMega}
              >
                <a
                  href={link.href}
                  className={`nav__link ${active === link.id ? 'is-active' : ''}`}
                  aria-expanded={megaOpen}
                  aria-haspopup="true"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey) return;
                    setMegaOpen((v) => !v);
                    e.preventDefault();
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setMegaOpen((v) => !v);
                    }
                  }}
                >
                  {link.label}
                  <span className="nav__chev" aria-hidden="true">
                    <ChevronDown size={10} />
                  </span>
                  {active === link.id && (
                    <motion.span
                      layoutId="navDot"
                      className="nav__dot"
                      aria-hidden="true"
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  )}
                </a>
              </div>
            ) : (
              <a
                key={link.id}
                href={link.href}
                className={`nav__link ${active === link.id ? 'is-active' : ''}`}
                onClick={(e) => go(e, link.href)}
              >
                {link.label}
                {active === link.id && (
                  <motion.span
                    layoutId="navDot"
                    className="nav__dot"
                    aria-hidden="true"
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                )}
              </a>
            )
          )}
        </nav>

        <div className="nav__actions">
          <button className="btn btn--gold btn--sm" onClick={onBook} type="button">
            Book a Free Clarity Call
          </button>
          <button
            className="nav__burger"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            type="button"
          >
            <Menu size={20} />
          </button>
        </div>

        <AnimatePresence>
          {megaOpen && (
            <MegaMenu
              onClose={() => setMegaOpen(false)}
              onStay={openMega}
              onLeave={scheduleCloseMega}
              onProgramme={handleProgramme}
              activeId={active}
            />
          )}
        </AnimatePresence>
      </motion.header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onBook={() => {
          setMobileOpen(false);
          setTimeout(onBook, 260);
        }}
        onProgramme={(id) => {
          setMobileOpen(false);
          setTimeout(() => onOpenProgramme(id), 260);
        }}
      />
    </>
  );
}

export { programmes, booking };
