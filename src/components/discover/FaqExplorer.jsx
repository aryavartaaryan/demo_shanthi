import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Reveal from '../ui/Reveal';
import { ArrowRight } from '../ui/Icons';
import { FAQS, FAQ_CATEGORIES } from '../../data/faq';
import { EASE } from '../../lib/motion';

/** Renders [[...]] markers as styled review notes for Shanthi. */
function Answer({ text }) {
  const parts = text.split(/\[\[(.*?)\]\]/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <span key={i} className="faq__tbc">✦ {p}</span>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

/** Part 5 — premium FAQ experience. */
export default function FaqExplorer({ onBook }) {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');
  const [open, setOpen] = useState(0);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.map((f, i) => ({ ...f, i })).filter((f) => {
      const inCat = cat === 'all' || f.category === cat;
      const inQuery = !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
      return inCat && inQuery;
    });
  }, [query, cat]);

  return (
    <section className="faq" id="faq" aria-label="Frequently asked questions">
      <div className="container faq__inner">
        <Reveal className="faq__head">
          <span className="eyebrow">Frequently Asked Questions</span>
          <h2 className="faq__title">
            Questions About <em>Your Journey?</em>
          </h2>
          <p className="faq__lede">
            Find answers to common questions about Shanthi’s approach, therapies, programmes
            and the process of beginning your transformation journey.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="faq__tools">
          <label className="faq__search">
            <span className="visually-hidden">Search FAQs</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
              <path d="m20 20-3.2-3.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              placeholder="Search a question — try “online”, “first session”, “boundaries”…"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setOpen(0); }}
            />
          </label>
          <div className="faq__cats" role="tablist" aria-label="FAQ categories">
            {[{ id: 'all', label: 'All questions' }, ...FAQ_CATEGORIES].map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={cat === c.id}
                className={`faq__cat${cat === c.id ? ' is-on' : ''}`}
                onClick={() => { setCat(c.id); setOpen(0); }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="faq__list">
          {list.length === 0 && (
            <p className="faq__empty">
              Nothing matches “{query}”. Try a different word — or simply book a friendly
              clarity call and ask Shanthi directly.
            </p>
          )}
          {list.map((f) => {
            const isOpen = open === f.i;
            return (
              <div key={f.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : f.i)}
                >
                  <span>{f.q}</span>
                  <span className="faq__chev" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq__a"
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: EASE }}
                    >
                      <p><Answer text={f.a} /></p>
                      {f.cta && (
                        <button className="btn btn--outline faq__cta" type="button" onClick={onBook}>
                          Book a Free Clarity Call
                          <span className="btn__arrow" aria-hidden="true"><ArrowRight size={13} /></span>
                        </button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
