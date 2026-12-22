import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EDUCATION } from '../data/experience';

export default function Education() {
  return (
    <section id="education" className="pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
        />

        <div className="grid grid-cols-1 gap-6">
          {EDUCATION.map((edu, idx) => (
            <div key={edu.id} className="float-card" style={{ animationDelay: `${idx * -1.4}s` }}>
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.97, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="spotlight-card rounded-3xl p-5 sm:p-8"
            >
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
                <div className="flex items-start gap-3.5 sm:gap-5 min-w-0">
                  <div className="float-icon flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--ac)_14%,var(--card))] text-[var(--ac)] border border-[var(--line)]">
                    <GraduationCap className="h-6 w-6 sm:h-7 sm:w-7" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-display text-lg sm:text-2xl font-extrabold tracking-[-0.02em] text-[var(--ink)] m-0 break-words">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-base sm:text-lg font-bold text-[var(--ac)] m-0">
                      {edu.degree}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[var(--mut)]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[var(--ac2)]" />
                        Ratnagiri, Maharashtra
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)]">
                        <Calendar className="h-3.5 w-3.5 text-[var(--ac)]" />
                        Graduation: {edu.graduation}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="md:text-right shrink-0">
                  <span className="inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-1.5 font-display text-sm font-extrabold text-[var(--ac2)]">
                    Class of {edu.graduation}
                  </span>
                </div>
              </div>
            </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
