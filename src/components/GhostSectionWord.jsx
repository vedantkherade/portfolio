import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export default function GhostSectionWord({ word, direction = 'left', className = '' }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'left' ? ['6%', '-10%'] : ['-10%', '6%']
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`resume-print-hide pointer-events-none select-none absolute left-0 right-0 top-6 sm:top-4 z-0 overflow-hidden ${className}`}
    >
      <motion.span
        style={prefersReduced ? undefined : { x }}
        className="ghost-section-word block font-display font-extrabold uppercase whitespace-nowrap leading-none tracking-[-0.04em]"
      >
        {word}
      </motion.span>
    </div>
  );
}
