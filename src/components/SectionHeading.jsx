import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const SCRAMBLE_GLYPHS = '!<>-_\\/[]{}=+*^?#';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
  titleClassName = '',
}) {
  const isCentered = align === 'center';
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [inView, setInView] = useState(false);
  const [displayText, setDisplayText] = useState(title);
  const completedRef = useRef(false);

  useEffect(() => {
    completedRef.current = false;
    setDisplayText(title);
    setInView(false);
  }, [title]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '0px 0px -6% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [title]);

  useEffect(() => {
    if (!inView || completedRef.current) return;

    if (prefersReduced) {
      completedRef.current = true;
      setDisplayText(title);
      return;
    }

    let frame = 0;
    let rafId = null;
    // Slightly slower resolution (~2.5 frames per char) so scramble is clearly visible while unblurring
    const totalFrames = Math.ceil(title.length * 2.5) + 6;

    const tick = () => {
      const resolvedCount = frame / 2.5;
      const next = title
        .split('')
        .map((char, idx) => {
          if (char === ' ' || idx < resolvedCount) return char;
          return SCRAMBLE_GLYPHS[(Math.random() * SCRAMBLE_GLYPHS.length) | 0];
        })
        .join('');

      setDisplayText(next);

      if (frame < totalFrames) {
        frame += 1;
        rafId = window.requestAnimationFrame(tick);
      } else {
        completedRef.current = true;
        setDisplayText(title);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [inView, title, prefersReduced]);

  return (
    <motion.div
      ref={containerRef}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 44, scale: 0.97, filter: 'blur(10px)' }}
      animate={
        inView
          ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
          : prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, y: 44, scale: 0.97, filter: 'blur(10px)' }
      }
      transition={{
        opacity: { duration: 0.45, ease: 'easeOut' },
        filter: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
        y: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
        scale: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
      }}
      className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} mb-12 ${className}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[var(--ac)] mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--ac2)]" />
          {eyebrow}
        </span>
      )}
      <h2
        aria-label={title}
        className={`font-display font-extrabold text-[var(--ink)] m-0 break-words ${
          titleClassName || 'text-[clamp(24px,4.8vw,56px)] leading-[1.06] tracking-[-0.035em]'
        }`}
      >
        <span aria-hidden="true">{displayText}</span>
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[var(--mut)] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
