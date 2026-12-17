import { motion, useReducedMotion } from 'framer-motion';
import { programmes } from '../../data/content';
import { ArrowRight } from '../ui/Icons';
import { EASE, EASE_LUXE } from '../../lib/motion';
import { navigate } from '../../lib/router';

/* The menu opens as a soft curtain: the panel unfolds from its top edge,
   the featured image settles in with a slow zoom, and the list items
   cascade in behind it. Exit is quicker and quieter than entry. */
const panel = {
  hidden: { opacity: 0, y: 14, scaleY: 0.965, x: '-50%' },
  show: { opacity: 1, y: 0, scaleY: 1, x: '-50%', transition: { duration: 0.5, ease: EASE } },
  exit: {
    opacity: 0,
    y: 8,
    scaleY: 0.985,
    x: '-50%',
    transition: { duration: 0.28, ease: EASE },
  },
};
const panelCalm = {
  hidden: { opacity: 0, x: '-50%' },
  show: { opacity: 1, x: '-50%', transition: { duration: 0.3, ease: EASE } },
  exit: { opacity: 0, x: '-50%', transition: { duration: 0.2, ease: EASE } },
};

const rise = {
  hidden: { opacity: 0, y: 16 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE, delay: 0.1 + i * 0.05 } }),
  exit: { opacity: 0, transition: { duration: 0.16 } },
};
const riseCalm = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

const zoom = {
  hidden: { opacity: 0, scale: 1.09 },
  show: { opacity: 1, scale: 1, transition: { duration: 1.1, ease: EASE_LUXE, delay: 0.1 } },
  hover: { scale: 1.06, transition: { duration: 1.4, ease: EASE_LUXE } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export default function MegaMenu({ onStay, onLeave, onProgramme }) {
  const reduce = useReducedMotion();
  const featured = programmes.find((p) => p.featured) || programmes[0];
  const rest = programmes.filter((p) => p.id !== featured.id);
  const item = reduce ? riseCalm : rise;

  return (
    <motion.div
      className="mega"
      role="region"
      aria-label="Therapies and programmes"
      variants={reduce ? panelCalm : panel}
      initial="hidden"
      animate="show"
      exit="exit"
      onMouseEnter={onStay}
      onMouseLeave={onLeave}
    >
      <div className="mega__grid">
        <motion.button
          type="button"
          className="mega__feature"
          onClick={() => onProgramme(featured.id)}
          variants={item}
          custom={0}
          whileHover={reduce ? undefined : 'hover'}
        >
          <motion.img src={featured.thumb} alt="" aria-hidden="true" variants={zoom} />
          <span className="mega__feature-body">
            <span className="eyebrow">Begin Here · {featured.order}</span>
            <h4>{featured.name}</h4>
            <p>{featured.megaDescription}</p>
            <span className="link-line">
              Explore Programme
              <span className="link-line__arrow">
                <ArrowRight size={13} />
              </span>
            </span>
          </span>
        </motion.button>

        <div>
          <div className="mega__list">
            {rest.map((p, i) => (
              <motion.button
                key={p.id}
                type="button"
                className="mega__item"
                onClick={() => onProgramme(p.id)}
                variants={item}
                custom={i + 1}
                whileHover={reduce ? undefined : { x: 3, transition: { duration: 0.4, ease: EASE } }}
              >
                <span className="mega__thumb">
                  <img src={p.thumb} alt="" aria-hidden="true" loading="lazy" />
                </span>
                <span className="mega__item-meta">
                  <span className="mega__item-idx">{p.order}</span>
                  <span className="mega__item-name">{p.name}</span>
                  <span className="mega__item-desc">{p.megaDescription}</span>
                </span>
              </motion.button>
            ))}
          </div>
          <motion.div className="mega__foot" variants={item} custom={rest.length + 1}>
            <p>Five paths — one destination: a life that feels like yours.</p>
            <button
              type="button"
              className="link-line"
              onClick={() => onProgramme(featured.id)}
            >
              Start with Inner Child Healing
              <span className="link-line__arrow">
                <ArrowRight size={13} />
              </span>
            </button>
            <button
              type="button"
              className="mega__discover"
              onClick={() => {
                onLeave?.();
                navigate('/discover-your-path');
              }}
            >
              <span>Not sure where to begin?</span>
              Discover Your Path
              <span className="link-line__arrow">
                <ArrowRight size={13} />
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
