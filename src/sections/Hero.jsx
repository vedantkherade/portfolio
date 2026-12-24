import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import Button from '../components/Button';
import { HERO_TECH_LABELS, MARQUEE_TECH } from '../data/skills';
import { SITE_CONFIG } from '../data/socialLinks';

export default function Hero({ splashDone = true, onOpenResume }) {
  const canvasRef = useRef(null);
  const marqueeRef = useRef(null);
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  // Interactive particle constellation canvas (adapted & improved from reference HTML)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    const pointer = { x: -999, y: -999 };
    let rafId;

    const getToken = (name) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim();

    const makeParticle = (x, y, burst = false) => ({
      x,
      y,
      vx: (Math.random() - 0.5) * (burst ? 6.5 : 0.7),
      vy: (Math.random() - 0.5) * (burst ? 6.5 : 0.7),
      r: Math.random() * 1.8 + 1,
      kind: Math.random() < 0.15 ? 1 : Math.random() < 0.14 ? 2 : 0,
      life: burst ? 180 : -1,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(125, Math.max(36, Math.round((width * height) / 11000)));
      while (particles.length < targetCount) {
        particles.push(makeParticle(Math.random() * width, Math.random() * height, false));
      }
      if (particles.length > targetCount + 20) {
        particles = particles.slice(0, targetCount);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const onPointerDown = (e) => {
      if (prefersReduced || e.target?.closest('a,button,input,textarea')) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      for (let k = 0; k < 14; k++) {
        particles.push(makeParticle(x, y, true));
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown);

    const renderFrame = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const ink = getToken('--ink') || '#0b0f1f';
        const ac = getToken('--ac') || '#5b3df5';
        const ac2 = getToken('--ac2') || '#00a58e';
        const linkDist = 130;

        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (p.life > 0) p.life -= 1;
          else if (p.life === 0) {
            particles.splice(i, 1);
            i -= 1;
            continue;
          }

          if (!prefersReduced) {
            p.x += p.vx;
            p.y += p.vy;
          }

          const dxm = p.x - pointer.x;
          const dym = p.y - pointer.y;
          const ddm = Math.sqrt(dxm * dxm + dym * dym);

          if (!prefersReduced && ddm < 145 && ddm > 0) {
            const force = (145 - ddm) / 145;
            p.vx += (dxm / ddm) * force * 0.36;
            p.vy += (dym / ddm) * force * 0.36;
          }

          p.vx = p.vx * 0.985 + (Math.random() - 0.5) * 0.025;
          p.vy = p.vy * 0.985 + (Math.random() - 0.5) * 0.025;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const dd = dx * dx + dy * dy;
            if (dd < linkDist * linkDist) {
              ctx.globalAlpha = (1 - Math.sqrt(dd) / linkDist) * 0.32;
              ctx.strokeStyle = ac;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }

          if (ddm < 185) {
            ctx.globalAlpha = (1 - ddm / 185) * 0.7;
            ctx.strokeStyle = ac2;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }

          ctx.globalAlpha = p.kind ? 0.9 : 0.45;
          ctx.fillStyle = p.kind === 1 ? ac : p.kind === 2 ? ac2 : ink;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  // Scroll-reactive marquee
  useEffect(() => {
    const track = marqueeRef.current;
    if (!track || prefersReduced) return;

    let offset = 0;
    let lastScrollY = window.scrollY;
    let velocity = 0;
    let rafId;

    const tick = () => {
      velocity *= 0.9;
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      velocity += delta * 0.1;
      offset -= 0.55 + velocity * 0.55;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        if (offset < -halfWidth) offset = 0;
        if (offset > 0) offset = -halfWidth;
      }
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  const words = ['Full', 'Stack', 'Developer,', 'Building'];
  const accentWords = ['Digital', 'Experiences.'];

  const handleResumeClick = (e) => {
    if (!SITE_CONFIG.resumeUrl) {
      e.preventDefault();
      onOpenResume?.();
    }
  };

  const marqueeHalf =
    MARQUEE_TECH.length % 2 === 0 ? MARQUEE_TECH : [...MARQUEE_TECH, ...MARQUEE_TECH];

  return (
    <>
      <section
        id="top"
        ref={sectionRef}
        className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-12 sm:pt-32 sm:pb-20"
      >
        {/* Subtle ambient gradient effects */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full opacity-25 blur-[110px]"
          style={{ background: 'var(--ac)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 -right-24 h-[380px] w-[380px] rounded-full opacity-20 blur-[110px]"
          style={{ background: 'var(--ac2)' }}
        />

        {/* Interactive Particle Network */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full z-0"
        />

        <motion.div
          style={prefersReduced ? undefined : { y: heroY, opacity: heroOpacity }}
          className="relative z-10 mx-auto w-full max-w-[1180px] px-4 sm:px-6"
        >
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-block"
          >
            <div className="float-pill inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--card)]/90 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-semibold text-[var(--mut)] shadow-xs">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--ac2)] pulse-dot" />
              <span>Available for Full Stack opportunities</span>
            </div>
          </motion.div>

          {/* Main Heading with Word Entrance */}
          <h1
            className="mt-5 sm:mt-6 mb-5 sm:mb-6 font-display text-[clamp(32px,10vw,96px)] font-extrabold leading-[1.03] sm:leading-[0.98] tracking-[-0.045em] sm:tracking-[-0.04em] text-[var(--ink)] max-w-[14ch] break-words"
            aria-label="Full Stack Developer, Building Digital Experiences."
          >
            {words.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="inline-block overflow-hidden align-top pb-[0.08em] mr-[0.22em]"
              >
                <motion.span
                  initial={{ y: '115%', rotate: 4 }}
                  animate={splashDone ? { y: 0, rotate: 0 } : { y: '115%', rotate: 4 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.05 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
            {accentWords.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="inline-block overflow-hidden align-top pb-[0.08em] mr-[0.22em] text-[var(--ac)]"
              >
                <motion.span
                  initial={{ y: '115%', rotate: 4 }}
                  animate={splashDone ? { y: 0, rotate: 0 } : { y: '115%', rotate: 4 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.05 + (words.length + idx) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.55 }}
            className="max-w-[54ch] text-base sm:text-lg md:text-[19px] leading-relaxed text-[var(--mut)] mb-8"
          >
            I&apos;m Vedant Kherade, a Full Stack Developer passionate about building responsive web
            applications, scalable backend systems, and practical digital solutions using modern
            technologies.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.68 }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5"
          >
            <div className="float-pill w-full sm:w-auto">
              <Button href="#projects" variant="primary" size="lg" className="w-full sm:w-auto justify-center">
                View My Projects
                <ArrowDownRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="float-pill w-full sm:w-auto" style={{ animationDelay: '-1.8s' }}>
              <Button
                href={SITE_CONFIG.resumeUrl || '#resume'}
                target={SITE_CONFIG.resumeUrl ? '_blank' : undefined}
                download={SITE_CONFIG.resumeUrl ? true : undefined}
                onClick={handleResumeClick}
                variant="ghost"
                size="lg"
                className="w-full sm:w-auto justify-center"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </Button>
            </div>
          </motion.div>

          {/* Technology Labels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-2"
            aria-label="Core technologies"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--mut)] mr-2">
              Core Stack
            </span>
            {HERO_TECH_LABELS.map((tech, idx) => (
              <span
                key={tech}
                style={{ animationDelay: `${idx * -0.55}s` }}
                className="float-pill rounded-full border border-[var(--line)] bg-[var(--card)]/85 backdrop-blur-sm px-3.5 py-1 text-xs sm:text-[13px] font-semibold text-[var(--ink)]"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Scroll-Reactive Marquee Band */}
      <div
        className="border-y border-[var(--line)] overflow-hidden py-5 bg-[var(--bg)]"
        aria-hidden="true"
      >
        <div ref={marqueeRef} className="marquee-track">
          {[...marqueeHalf, ...marqueeHalf].map((item, index) => (
            <span key={`${item}-${index}`} className="marquee-item">
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
