import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

const GLYPHS = '01<>/{}[]REACTNODEMONGODBEXPRESSQLAWSGENAI';

export default function MatrixOverlay({ isOpen, onClose }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      return () => window.removeEventListener('keydown', onKeyDown);
    }

    let width = 0;
    let height = 0;
    let drops = [];
    const fontSize = 16;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      const columns = Math.ceil(width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -40);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId;
    let frameCount = 0;
    const colors = ['#8d7dff', '#3ee6c3', '#b4a7ff', '#00a58e'];

    const draw = () => {
      frameCount += 1;
      if (frameCount % 2 === 0) {
        ctx.fillStyle = 'rgba(9, 12, 24, 0.14)';
        ctx.fillRect(0, 0, width, height);
        ctx.font = `700 ${fontSize}px ui-monospace, Menlo, Consolas, monospace`;

        for (let i = 0; i < drops.length; i++) {
          const char = GLYPHS[(Math.random() * GLYPHS.length) | 0];
          const x = i * fontSize;
          const y = drops[i] * fontSize;

          ctx.fillStyle = Math.random() > 0.85 ? '#ffffff' : colors[i % colors.length];
          ctx.fillText(char, x, y);

          if (y > height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i] += 0.9;
        }
      }
      rafId = window.requestAnimationFrame(draw);
    };

    // Initial dark veil
    ctx.fillStyle = '#090c18';
    ctx.fillRect(0, 0, width, height);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Matrix mode overlay"
          className="resume-print-hide fixed inset-0 z-[240] cursor-pointer"
        >
          <canvas ref={canvasRef} className="block h-full w-full" />
          <div className="pointer-events-none fixed inset-x-0 bottom-8 flex flex-col items-center gap-3 px-4">
            <div className="rounded-full border border-white/20 bg-[#0b0f1f]/80 backdrop-blur-md px-5 py-2 font-mono text-xs sm:text-sm font-bold text-[#3ee6c3] shadow-2xl">
              vedant.dev :: matrix mode — click or press Esc to exit
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Exit matrix mode"
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 px-4 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              Exit
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
