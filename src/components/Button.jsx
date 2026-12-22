import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

const variantStyles = {
  primary:
    'btn-liquid btn-liquid-primary bg-[var(--ink)] text-[var(--bg)] border border-[var(--ink)] shadow-sm',
  secondary:
    'btn-liquid btn-liquid-primary bg-[var(--ac)] text-white border border-[var(--ac)] shadow-md shadow-[var(--ac)]/20',
  ghost:
    'btn-liquid btn-liquid-ghost bg-transparent text-[var(--ink)] border border-[var(--line)]',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-[15px] gap-2',
  lg: 'px-7 py-3.5 text-base gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  target,
  rel,
  download,
  type = 'button',
  disabled = false,
  ariaLabel,
  magnetic = true,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 });

  const handlePointerMove = (e) => {
    if (!magnetic || prefersReduced || disabled || e.pointerType === 'touch') return;
    if (window.innerWidth < 1024) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.24;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.3;
    rawX.set(Math.max(-12, Math.min(12, dx)));
    rawY.set(Math.max(-10, Math.min(10, dy)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const classes = `inline-flex items-center justify-center rounded-full font-bold transition-colors duration-200 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant] || variantStyles.primary} ${sizeStyles[size] || sizeStyles.md} ${className}`;

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        download={download}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={ariaLabel}
        style={prefersReduced ? undefined : { x, y }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        className={classes}
      >
        <span className="btn-liquid-inner">{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      disabled={disabled}
      aria-label={ariaLabel}
      style={prefersReduced ? undefined : { x, y }}
      whileHover={disabled ? undefined : { scale: 1.03 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={classes}
    >
      <span className="btn-liquid-inner">{children}</span>
    </motion.button>
  );
}
