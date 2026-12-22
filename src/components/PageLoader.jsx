import { useEffect, useRef, useState } from 'react';

const WARP_WORDS = [
  'React',
  'Node.js',
  'MongoDB',
  'Express',
  '</>',
  '{ }',
  'npm',
  'git',
  'API',
  'JSON',
  '=>',
  '<div>',
  'TypeScript',
  '404',
  'JWT',
  'SQL',
];

const WARP_COLORS = ['#8d7dff', '#3ee6c3', '#ff5c93', '#ffd84d', '#7ac7ff'];

const STATUS_TIMELINE = [
  [0, 'Charging the flux capacitor\u2026'],
  [0.7, 'Brewing coffee\u2026'],
  [1.4, 'Compiling awesome\u2026'],
  [2.0, 'Engaging warp drive \ud83d\ude80'],
  [2.7, 'Welcome!'],
];

const SHUTTER_DELAYS = ['0s', '.07s', '.14s', '.21s', '.28s', '.21s', '.14s', '.07s'];

export default function PageLoader({ onReveal, onComplete }) {
  const canvasRef = useRef(null);
  const doneRef = useRef(false);
  const finishTimerRef = useRef(null);
  const revealTimerRef = useRef(null);

  const [mounted, setMounted] = useState(true);
  const [isShow, setIsShow] = useState(false);
  const [isFlash, setIsFlash] = useState(false);
  const [isShake, setIsShake] = useState(false);
  const [isOut, setIsOut] = useState(false);
  const [statusText, setStatusText] = useState(STATUS_TIMELINE[0][1]);

  const finishSplash = (isReducedMotion = false) => {
    if (doneRef.current) return;
    doneRef.current = true;
    setIsOut(true);

    revealTimerRef.current = window.setTimeout(() => {
      onReveal?.();
    }, isReducedMotion ? 150 : 550);

    finishTimerRef.current = window.setTimeout(() => {
      document.documentElement.classList.remove('splash');
      setMounted(false);
      onComplete?.();
    }, isReducedMotion ? 400 : 1400);
  };

  useEffect(() => {
    doneRef.current = false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('splash');

    const handleKeyDown = (e) => {
      if (e.repeat) return;
      finishSplash(prefersReduced);
    };

    const keyEnableTimer = window.setTimeout(() => {
      window.addEventListener('keydown', handleKeyDown);
    }, 250);

    const safetyTimer = window.setTimeout(() => finishSplash(prefersReduced), 9000);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      finishSplash(prefersReduced);
      return () => {
        window.clearTimeout(keyEnableTimer);
        window.clearTimeout(safetyTimer);
        window.removeEventListener('keydown', handleKeyDown);
        document.documentElement.classList.remove('splash');
      };
    }

    let W = 0;
    let H = 0;
    let cx = 0;
    let cy = 0;
    let F = 0;
    let dpr = 1;
    let hit = false;
    let speed = 3;
    let statusIdx = 0;
    let rafId;
    let t0 = null;
    const particles = [];

    const makeParticle = (p, init) => {
      p.x = (Math.random() - 0.5) * 2800;
      p.y = (Math.random() - 0.5) * 2800;
      p.z = init ? Math.random() * 1400 + 60 : 1500;
      p.pz = p.z;
      p.w = Math.random() < 0.18 ? WARP_WORDS[(Math.random() * WARP_WORDS.length) | 0] : null;
      p.c = WARP_COLORS[(Math.random() * WARP_COLORS.length) | 0];
      return p;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = W / 2;
      cy = H / 2;
      F = Math.max(W, H) * 0.55;
    };

    resize();
    window.addEventListener('resize', resize);
    for (let n = 0; n < 260; n++) {
      particles.push(makeParticle({}, true));
    }

    const drawParticles = (animateMotion) => {
      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (animateMotion) {
          p.pz = p.z;
          p.z -= speed;
          if (!Number.isFinite(p.z) || p.z < 25) makeParticle(p, false);
        }

        const sx = cx + (p.x / p.z) * F;
        const sy = cy + (p.y / p.z) * F;

        if (sx < -200 || sx > W + 200 || sy < -100 || sy > H + 100) {
          if (animateMotion) makeParticle(p, false);
          continue;
        }

        const alpha = Math.min(1, Math.max(0.08, (1500 - p.z) / 480));
        ctx.globalAlpha = alpha;

        if (p.w) {
          ctx.fillStyle = p.c;
          ctx.font = `800 ${Math.min(120, (F / p.z) * 26)}px ui-monospace, Menlo, monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(p.w, sx, sy);
        } else {
          const px = cx + (p.x / p.pz) * F;
          const py = cy + (p.y / p.pz) * F;
          ctx.strokeStyle = p.c;
          ctx.lineWidth = Math.min(5, (F / p.z) * 2.2);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
    };

    if (prefersReduced) {
      drawParticles(false);
      setStatusText('Welcome!');
      setIsShow(true);
      const rmTimer = window.setTimeout(() => finishSplash(true), 800);
      return () => {
        window.clearTimeout(rmTimer);
        window.clearTimeout(keyEnableTimer);
        window.clearTimeout(safetyTimer);
        window.clearTimeout(finishTimerRef.current);
        window.clearTimeout(revealTimerRef.current);
        window.removeEventListener('resize', resize);
        window.removeEventListener('keydown', handleKeyDown);
        document.documentElement.classList.remove('splash');
      };
    }

    const loop = (now) => {
      if (t0 === null) t0 = now;
      const ts = Math.max(0, (now - t0) / 1000);

      if (!hit) {
        const progress = Math.max(0, Math.min(ts / 2.6, 1));
        speed = 3 + Math.pow(progress, 2.6) * 95;
      }

      if (!hit && ts >= 2.7) {
        hit = true;
        speed = 7;
        setIsFlash(true);
        setIsShake(true);
        setIsShow(true);
      }

      while (statusIdx < STATUS_TIMELINE.length && ts >= STATUS_TIMELINE[statusIdx][0]) {
        setStatusText(STATUS_TIMELINE[statusIdx][1]);
        statusIdx += 1;
      }

      if (ts >= 5) {
        finishSplash(false);
      }

      drawParticles(true);

      if (!doneRef.current) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(keyEnableTimer);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(safetyTimer);
      window.clearTimeout(finishTimerRef.current);
      window.clearTimeout(revealTimerRef.current);
      document.documentElement.classList.remove('splash');
    };
  }, []);

  if (!mounted) return null;

  const classes = [
    isShow ? 'show' : '',
    isFlash ? 'flash' : '',
    isShake ? 'shake' : '',
    isOut ? 'out' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      id="sp"
      role="status"
      aria-label="Loading portfolio"
      onClick={() => finishSplash(false)}
      className={classes}
    >
      <div className="sls">
        {SHUTTER_DELAYS.map((delay, idx) => (
          <i key={idx} style={{ '--d': delay }} />
        ))}
      </div>

      <div className="stg">
        <canvas ref={canvasRef} />
        <div className="rg" />
        <div className="ttl">
          <b data-t="VEDANT.DEV">VEDANT.DEV</b>
          <small>Full-stack developer</small>
        </div>
        <div className="sm">{statusText}</div>
        <div className="sk">Click or press any key to skip</div>
      </div>

      <div className="fl" />
    </div>
  );
}
