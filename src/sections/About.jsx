import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download } from 'lucide-react';
import portraitWebp from '../assets/vedant-portrait.webp';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { SITE_CONFIG } from '../data/socialLinks';

export default function About({ onOpenResume }) {
  const cardWrapRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const handlePointerMove = (e) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const el = cardWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--mx', x.toFixed(3));
    el.style.setProperty('--my', y.toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = cardWrapRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '0');
    el.style.setProperty('--my', '0');
  };

  const handleResumeClick = (e) => {
    if (!SITE_CONFIG.resumeUrl) {
      e.preventDefault();
      onOpenResume?.();
    }
  };

  return (
    <section id="about" className="pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side: 3D Interactive Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div
              ref={cardWrapRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="portrait-wrapper float-portrait relative mx-auto w-full max-w-[380px]"
            >
              <div className="portrait-tilt">
                <div className="portrait-card">
                  <div className="portrait-mesh" />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#0a0d1c]/10 to-[#0a0d1c]/55" />

                  {/* Neon Depth Silhouette Layer */}
                  <div className="portrait-cutout-neon" aria-hidden="true">
                    <img src={portraitWebp} alt="" loading="lazy" decoding="async" />
                  </div>

                  {/* Main Crisp Portrait */}
                  <div className="portrait-cutout-main">
                    <img
                      src={portraitWebp}
                      alt="Vedant Kherade — Full Stack Developer"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="portrait-spotlight" />
                  <div className="portrait-shine" />

                  <div className="absolute inset-x-0 bottom-0 z-[8] flex items-end justify-between px-5 pb-4 pt-12 bg-gradient-to-t from-[#080a16]/90 via-[#080a16]/45 to-transparent text-white">
                    <div>
                      <strong className="block font-display text-base sm:text-lg font-extrabold leading-tight">
                        Vedant Kherade
                      </strong>
                      <span className="block mt-0.5 text-xs font-medium text-white/75 tracking-wide">
                        Full Stack Developer
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Bio & Resume CTA */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About Me"
              title="A Little About Me"
              className="mb-6"
            />

            <motion.div
              initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4 text-base sm:text-[17px] leading-relaxed text-[var(--mut)] max-w-[60ch]"
            >
              <p>
                I&apos;m a Full Stack Developer with a Bachelor&apos;s degree in Computer Engineering
                from Gharda Institute of Technology. I enjoy developing user-friendly frontend
                interfaces and building reliable backend applications.
              </p>
              <p>
                Currently working at Softmate Systems, where I develop and maintain web
                applications, implement backend APIs, work with SQL databases, and contribute to
                CRM, ERP, and e-governance projects.
              </p>
              <p>
                I continuously explore new technologies and enjoy turning ideas into practical
                software solutions.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <div className="float-pill w-full sm:w-auto">
                <Button
                  href={SITE_CONFIG.resumeUrl || '#resume'}
                  target={SITE_CONFIG.resumeUrl ? '_blank' : undefined}
                  download={SITE_CONFIG.resumeUrl ? true : undefined}
                  onClick={handleResumeClick}
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto justify-center"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </Button>
              </div>

              <div className="float-pill w-full sm:w-auto" style={{ animationDelay: '-1.8s' }}>
                <Button href="#contact" variant="ghost" size="md" className="w-full sm:w-auto justify-center">
                  Get in Touch
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
