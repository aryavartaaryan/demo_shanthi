import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';

/**
 * ScrollWords — scroll-linked word-by-word reveal.
 * Each word brightens and rises a touch as the paragraph moves through the
 * viewport. The scroll progress is spring-smoothed so the brightening feels
 * organic rather than mechanically pinned to the wheel.
 * `italic` words (wrapped in *asterisks*) render in the serif italic accent.
 */
export default function ScrollWords({ text, className = '', as: Tag = 'p', style, dim = 0.16 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.84', 'end 0.46'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });

  const tokens = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  let wordIndex = 0;
  const words = [];
  tokens.forEach((tok) => {
    if (tok.startsWith('*') && tok.endsWith('*')) {
      words.push({ text: tok.slice(1, -1), italic: true });
    } else {
      tok
        .split(/\s+/)
        .filter(Boolean)
        .forEach((w) => words.push({ text: w, italic: false }));
    }
  });
  const total = words.length;

  if (reduce) {
    return (
      <Tag ref={ref} className={className} style={style}>
        {words.map((w, i) => (
          <span key={i} className={w.italic ? 'serif-i' : undefined}>
            {w.text}
            {i < total - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={`sw ${className}`} style={style} aria-label={text.replace(/\*/g, '')}>
      {words.map((w, i) => {
        const start = (i / total) * 0.78;
        const end = start + 0.22;
        return (
          <Word
            key={i}
            word={w}
            progress={smooth}
            range={[start, Math.min(end, 1)]}
            dim={dim}
            last={i === total - 1}
          />
        );
      })}
    </Tag>
  );
}

function Word({ word, progress, range, dim, last }) {
  const opacity = useTransform(progress, range, [dim, 1]);
  const y = useTransform(progress, range, ['0.07em', '0em']);
  return (
    <>
      <motion.span
        className={word.italic ? 'sw-word serif-i' : 'sw-word'}
        style={{ opacity, y }}
        aria-hidden="true"
      >
        {word.text}
      </motion.span>
      {!last && <span className="sw-space"> </span>}
    </>
  );
}
