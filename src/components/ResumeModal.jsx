import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Mail, ExternalLink, GraduationCap, Briefcase, Code2 } from 'lucide-react';
import { EXPERIENCES, EDUCATION } from '../data/experience';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';
import { SITE_CONFIG, SOCIAL_LINKS } from '../data/socialLinks';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) {
      document.body.classList.remove('resume-printing');
      return;
    }
    document.body.classList.add('resume-printing');
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('resume-printing');
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    document.body.classList.add('resume-printing');
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="resume-print-overlay fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="resume-print-sheet relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] p-5 sm:p-8 shadow-2xl"
          >
            <div className="resume-print-header flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
              <div className="min-w-0 flex-1">
                <h3 id="resume-modal-title" className="font-display text-2xl sm:text-3xl font-extrabold m-0">
                  {SITE_CONFIG.fullName}
                </h3>
                <p className="text-sm sm:text-base font-semibold text-[var(--ac)] mt-0.5 m-0">
                  {SITE_CONFIG.role}
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 mt-3 text-xs text-[var(--mut)]">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[var(--ink)] underline underline-offset-4"
                    >
                      {link.name}: {link.handle}
                      <ExternalLink className="resume-print-hide h-3 w-3" />
                    </a>
                  ))}
                  {SITE_CONFIG.contactEmail && (
                    <span>Email: {SITE_CONFIG.contactEmail}</span>
                  )}
                </div>
              </div>

              <div className="resume-print-hide flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--ac)] px-4 py-2 text-xs sm:text-sm font-bold text-white hover:opacity-90 cursor-pointer whitespace-nowrap"
                >
                  <Printer className="h-4 w-4" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="resume-print-body mt-5 space-y-5 text-sm">
              <div>
                <h4 className="font-display text-base font-extrabold uppercase tracking-wider text-[var(--ac)] mb-2 flex items-center gap-2">
                  <Briefcase className="h-4 w-4" /> Experience
                </h4>
                <div className="space-y-3">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id} className="resume-print-card rounded-2xl border border-[var(--line)] p-4">
                      <div className="flex flex-wrap justify-between gap-2">
                        <strong className="text-base">{exp.position} — {exp.company}</strong>
                        <span className="text-xs font-semibold text-[var(--mut)]">{exp.duration}</span>
                      </div>
                      <ul className="mt-2 space-y-1 list-disc list-outside pl-4 text-[var(--mut)]">
                        {exp.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-base font-extrabold uppercase tracking-wider text-[var(--ac)] mb-2 flex items-center gap-2">
                  <Code2 className="h-4 w-4" /> Projects &amp; Skills
                </h4>
                <div className="resume-print-grid-3 grid sm:grid-cols-3 gap-3 mb-3">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id} className="resume-print-card rounded-xl border border-[var(--line)] p-3">
                      <strong className="block">{proj.name}</strong>
                      <p className="text-xs text-[var(--mut)] mt-1 mb-0">{proj.technologies.join(', ')}</p>
                    </div>
                  ))}
                </div>
                <div className="resume-print-grid-2 grid sm:grid-cols-2 gap-3">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div key={cat.id} className="resume-print-card rounded-xl border border-[var(--line)] p-3">
                      <strong className="block text-xs uppercase tracking-wider text-[var(--mut)]">
                        {cat.title}
                      </strong>
                      <p className="mt-1 mb-0 text-xs font-medium">
                        {cat.items.map((s) => s.name).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-base font-extrabold uppercase tracking-wider text-[var(--ac)] mb-2 flex items-center gap-2">
                  <GraduationCap className="h-4 w-4" /> Education
                </h4>
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="resume-print-card rounded-2xl border border-[var(--line)] p-4">
                    <div className="flex flex-wrap justify-between gap-2">
                      <strong>{edu.degree}</strong>
                      <span className="text-xs font-semibold text-[var(--ac2)]">Graduation: {edu.graduation}</span>
                    </div>
                    <p className="text-[var(--mut)] mt-1 mb-0">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="resume-print-hide mt-6 pt-5 border-t border-[var(--line)] flex justify-end">
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ac)] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" /> Request latest PDF via contact form
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
