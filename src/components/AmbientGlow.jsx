import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export default function AmbientGlow() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Smoothly drift & shift accent hue across page scroll
  const leftOrbX = useTransform(scrollYProgress, [0, 0.5, 1], ['-10%', '62%', '12%']);
  const leftOrbY = useTransform(scrollYProgress, [0, 0.5, 1], ['8%', '42%', '74%']);
  const leftOrbColor = useTransform(
    scrollYProgress,
    [0, 0.4, 0.75, 1],
    ['#5b3df5', '#00a58e', '#4f46e5', '#5b3df5']
  );

  const rightOrbX = useTransform(scrollYProgress, [0, 0.5, 1], ['76%', '8%', '72%']);
  const rightOrbY = useTransform(scrollYProgress, [0, 0.5, 1], ['58%', '18%', '68%']);
  const rightOrbColor = useTransform(
    scrollYProgress,
    [0, 0.45, 0.8, 1],
    ['#00a58e', '#8d7dff', '#00a58e', '#6366f1']
  );

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="resume-print-hide pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        style={{
          left: leftOrbX,
          top: leftOrbY,
          backgroundColor: leftOrbColor,
        }}
        className="absolute h-[360px] w-[360px] sm:h-[460px] sm:w-[460px] rounded-full opacity-[0.09] dark:opacity-[0.14] blur-[120px] will-change-transform"
      />
      <motion.div
        style={{
          left: rightOrbX,
          top: rightOrbY,
          backgroundColor: rightOrbColor,
        }}
        className="absolute h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] rounded-full opacity-[0.08] dark:opacity-[0.12] blur-[120px] will-change-transform"
      />
    </div>
  );
}
