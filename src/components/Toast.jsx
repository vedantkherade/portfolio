import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          className="resume-print-hide fixed bottom-6 left-1/2 -translate-x-1/2 z-[220] inline-flex items-center gap-2 rounded-full border border-[var(--ac2)]/40 bg-[color-mix(in_srgb,var(--card)_94%,transparent)] backdrop-blur-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-[var(--ink)] shadow-xl shadow-black/20 whitespace-nowrap max-w-[92vw]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--ac2)]" />
          <span className="truncate">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
