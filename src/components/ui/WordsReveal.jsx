import { Fragment, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE } from '../../lib/motion';

/**
 * WordsReveal — editorial masked headline.
 *
 * Each word rises out of an invisible mask in a soft cascade as the
 * heading enters the viewport. Words wrapped in *asterisks* render in the
 * serif-italic accent.
 *
 * Mechanics: the outer word span (`.wr`) stays in normal inline flow — so
 * layout, wrapping, baseline and `text-wrap: balance` are untouched — and
 * carries a clip-path aperture that opens, while the inner span translates
 * up from below the aperture. No overflow:hidden, so italic overhangs and
 * descenders are never cut off.
 */
export default function WordsReveal({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.05,
  duration = 1.05,
  amount = 0.3,
  once = true,
  style,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once, amount });

  // Tokenise: `*...*` segments become italic words.
  const tokens = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  const words = [];
  tokens.forEach((tok) => {
    if (tok.startsWith('*') && tok.endsWith('*')) {
      tok
        .slice(1, -1)
        .split(/\s+/)
        .filter(Boolean)
        .forEach((w) => words.push({ text: w, italic: true }));
    } else {
      tok
        .split(/\s+/)
        .filter(Boolean)
        .forEach((w) => words.push({ text: w, italic: false }));
    }
  });
  // Attach orphan punctuation (closing quotes etc.) to the previous word so
  // no stray space opens up between a word and its punctuation.
  for (let i = words.length - 1; i > 0; i--) {
    if (/^[^\p{L}\p{N}]+$/u.test(words[i].text)) {
      words[i - 1] = { ...words[i - 1], text: words[i - 1].text + words[i].text };
      words.splice(i, 1);
    }
  }
  const plain = text.replace(/\*/g, '');

  if (reduce) {
    return (
      <Tag ref={ref} className={className} style={style}>
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className={w.italic ? 'serif-i' : undefined}>{w.text}</span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </Tag>
    );
  }

  const Comp = motion[Tag] || motion.h2;
  const CLOSED = 'inset(-0.12em -0.35em 1.7em -0.35em)';
  const OPEN = 'inset(-0.3em -0.35em -0.7em -0.35em)';

  return (
    <Comp ref={ref} className={className} style={style} aria-label={plain}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <motion.span
            className="wr"
            aria-hidden="true"
            initial={{ clipPath: CLOSED }}
            animate={inView ? { clipPath: OPEN } : undefined}
            transition={{ duration, delay: delay + i * stagger, ease: EASE }}
          >
            <motion.span
              className={w.italic ? 'wr-i serif-i' : 'wr-i'}
              initial={{ y: '0.62em' }}
              animate={inView ? { y: '0em' } : undefined}
              transition={{ duration, delay: delay + i * stagger, ease: EASE }}
            >
              {w.text}
            </motion.span>
          </motion.span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Comp>
  );
}
