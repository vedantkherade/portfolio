import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ScrollProgressButton({ onClickSound }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
      setVisible(scrollTop > 240);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const handleClick = () => {
    onClickSound?.();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleClick}
          initial={{ opacity: 0, scale: 0.7, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 12 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.94 }}
          aria-label={`Scroll to top (${Math.round(progress * 100)}% read)`}
          title={`${Math.round(progress * 100)}% scrolled — click for top`}
          className="resume-print-hide fixed bottom-5 right-5 z-[90] flex h-12 w-12 sm:h-[54px] sm:w-[54px] items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--card)_88%,transparent)] backdrop-blur-lg text-[var(--ink)] shadow-lg shadow-black/15 cursor-pointer"
        >
          <svg
            viewBox="0 0 52 52"
            className="absolute inset-0 h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="26"
              cy="26"
              r={RADIUS}
              fill="none"
              stroke="var(--line)"
              strokeWidth="2.5"
            />
            <circle
              cx="26"
              cy="26"
              r={RADIUS}
              fill="none"
              stroke="url(#scrollRingGrad)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
            />
            <defs>
              <linearGradient id="scrollRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--ac)" />
                <stop offset="100%" stopColor="var(--ac2)" />
              </linearGradient>
            </defs>
          </svg>
          <ArrowUp className="relative z-10 h-4 w-4 sm:h-[18px] sm:w-[18px]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
