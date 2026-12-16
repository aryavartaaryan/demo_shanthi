import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/**
 * ParallaxImg — image that drifts gently on scroll inside its frame.
 * Always fills its parent (parents supply the frame's aspect ratio / size).
 *
 * `strength` is a percentage of the frame's own height (e.g. 4.2 → ±4.2%),
 * so the drift stays proportionate on every breakpoint and can never
 * outrun the 1.12–1.17 overscan scale that hides the frame edges.
 */
export default function ParallaxImg({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  strength = 4,
  position = '50% 50%',
  loading = 'lazy',
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-strength}%`, `${strength}%`]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.17, 1.12, 1.17]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ overflow: 'hidden', position: 'relative', width: '100%', height: '100%' }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        className={imgClassName}
        style={
          reduce
            ? { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: position }
            : {
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: position,
                y,
                scale,
                willChange: 'transform',
              }
        }
      />
    </div>
  );
}
