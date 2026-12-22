import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GhostSectionWord from '../components/GhostSectionWord';
import { EXPERIENCES } from '../data/experience';

export default function Experience() {
  const timelineRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative overflow-x-clip pt-24 sm:pt-32">
      <GhostSectionWord word="CAREER" direction="left" />
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Career"
          title="Professional Experience"
          subtitle="Hands-on experience building full-stack web applications, REST APIs, and database-driven enterprise solutions."
        />

        <div ref={timelineRef} className="relative pl-7 sm:pl-12">
          {/* Background vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-[var(--line)]"
          />

          {/* Animated scroll progress line */}
          <motion.div
            aria-hidden="true"
            style={prefersReduced ? { scaleY: 1 } : { scaleY: lineScaleY }}
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] origin-top bg-gradient-to-b from-[var(--ac)] to-[var(--ac2)]"
          />

          <div className="space-y-8 sm:space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-7 sm:-left-12 top-5 sm:top-6 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 ${
                    exp.current
                      ? 'border-[var(--ac)] bg-[var(--ac)] text-white shadow-md shadow-[var(--ac)]/35'
                      : 'border-[var(--ac2)] bg-[var(--bg)] text-[var(--ac2)]'
                  }`}
                >
                  <Briefcase className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </span>

                <div
                  className="float-card spotlight-card rounded-3xl p-4 sm:p-8"
                  style={{ animationDelay: `${idx * -1.8}s` }}
                >
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-xl sm:text-[28px] font-extrabold tracking-[-0.02em] text-[var(--ink)] m-0 break-words">
                            {exp.company}
                          </h3>
                          {exp.current && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ac2)]/15 px-3 py-0.5 text-xs font-bold text-[var(--ac2)]">
                              <span className="h-1.5 w-1.5 rounded-full bg-current pulse-dot" />
                              Current
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-base sm:text-lg font-bold text-[var(--ac)] m-0">
                          {exp.position}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[var(--mut)]">
                        <Calendar className="h-3.5 w-3.5 text-[var(--ac)]" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 text-sm sm:text-[15px] text-[var(--mut)] mb-5">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 shrink-0 mt-1 text-[var(--ac2)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-xs font-semibold text-[var(--ink)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
