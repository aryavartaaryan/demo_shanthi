import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE, EASE_LUXE } from '../../lib/motion';

/**
 * Reveal — scroll-triggered entrance.
 * variant: 'up' (default) | 'fade' | 'left' | 'right' | 'scale' | 'clip'
 *
 * Note: the `clip` variant animates a clip-path on an INNER wrapper while the
 * outer element stays unclipped — Chromium's IntersectionObserver treats a
 * target whose own clip-path is collapsed as zero-area, so clipping the
 * observed element itself would prevent the reveal from ever firing.
 */
export default function Reveal({
  children,
  delay = 0,
  duration = 1,
  y = 34,
  x = 0,
  once = true,
  variant = 'up',
  amount = 0.25,
  as = 'div',
  className,
  style,
  ...rest
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once, amount });

  if (reduce) {
    const Tag = as;
    return (
      <Tag ref={ref} className={className} style={style} {...rest}>
        {children}
      </Tag>
    );
  }

  const Comp = motion[as] || motion.div;
  const show = inView;

  if (variant === 'clip') {
    const Tag = as;
    return (
      <Tag ref={ref} className={className} style={style} {...rest}>
        <motion.div
          initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.001 }}
          animate={show ? { clipPath: 'inset(0 0 0% 0)', opacity: 1 } : undefined}
          transition={{ duration: duration * 1.05, delay, ease: EASE_LUXE }}
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: 'inherit',
            overflow: 'hidden',
          }}
        >
          {children}
        </motion.div>
      </Tag>
    );
  }

  const variants = {
    up: { hidden: { opacity: 0, y }, show: { opacity: 1, y: 0 } },
    fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
    left: { hidden: { opacity: 0, x: -x || -46 }, show: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: x || 46 }, show: { opacity: 1, x: 0 } },
    scale: { hidden: { opacity: 0, scale: 0.94 }, show: { opacity: 1, scale: 1 } },
  };

  return (
    <Comp
      ref={ref}
      className={className}
      style={style}
      initial="hidden"
      animate={show ? 'show' : 'hidden'}
      variants={variants[variant] || variants.up}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
