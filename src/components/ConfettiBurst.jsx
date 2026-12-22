import { useEffect, useRef } from 'react';

const COLORS = ['#5b3df5', '#8d7dff', '#00a58e', '#3ee6c3', '#ffd84d', '#ff5c93'];

export default function ConfettiBurst({ burstId }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!burstId) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    const originX = width / 2;
    const originY = height * 0.42;

    const pieces = Array.from({ length: 110 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 5 + Math.random() * 11;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 4,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.25,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        alpha: 1,
      };
    });

    let rafId;
    let frame = 0;

    const draw = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      let alive = 0;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.vx *= 0.99;
        p.rot += p.vr;
        if (frame > 75) p.alpha -= 0.02;

        if (p.alpha > 0 && p.y < height + 40) {
          alive += 1;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }

      if (alive > 0 && frame < 150) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [burstId]);

  if (!burstId) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="resume-print-hide pointer-events-none fixed inset-0 z-[260] h-full w-full"
    />
  );
}
