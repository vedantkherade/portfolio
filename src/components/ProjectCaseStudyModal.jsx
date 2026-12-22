import { Fragment, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  AlertTriangle,
  Wrench,
  Target,
  Layers,
  ArrowRight,
  ArrowDown,
  ExternalLink,
  Github,
} from 'lucide-react';

export default function ProjectCaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && project.caseStudy && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-[155] flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] p-6 sm:p-8 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ac)]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--ac)] mb-2">
                  Engineering Case Study
                </span>
                <h3
                  id="case-study-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight m-0"
                >
                  {project.name}
                </h3>
                <p className="text-sm text-[var(--mut)] mt-1 m-0">{project.categoryLabel}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {/* 1. Problem */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5"
              >
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--ac)] mb-2">
                  <Target className="h-4 w-4" />
                  Problem Statement
                </div>
                <p className="text-sm sm:text-[15px] text-[var(--ink)] leading-relaxed m-0">
                  {project.caseStudy.problem}
                </p>
              </motion.div>

              {/* 2. Architecture Diagram (sequential left-to-right cascade) */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5"
              >
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--ac2)] mb-4">
                  <Layers className="h-4 w-4" />
                  System Architecture
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  {project.caseStudy.architecture.map((node, idx) => (
                    <Fragment key={node.label}>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.88, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 26,
                          delay: 0.22 + idx * 0.11,
                        }}
                        className="flex-1 rounded-xl border border-[var(--line)] bg-[var(--card)] p-3.5 text-center sm:text-left"
                      >
                        <strong className="block text-xs sm:text-sm font-extrabold text-[var(--ink)]">
                          {node.label}
                        </strong>
                        <span className="block mt-1 text-[11px] text-[var(--mut)]">
                          {node.detail}
                        </span>
                      </motion.div>

                      {idx < project.caseStudy.architecture.length - 1 && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.4 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.24, delay: 0.28 + idx * 0.11 }}
                          className="flex items-center justify-center text-[var(--ac)] shrink-0"
                        >
                          <ArrowRight className="hidden sm:block h-4 w-4" />
                          <ArrowDown className="sm:hidden h-4 w-4" />
                        </motion.div>
                      )}
                    </Fragment>
                  ))}
                </div>
              </motion.div>

              {/* 3. What Broke & How Fixed */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-rose-500/25 bg-rose-500/[0.06] p-5"
                >
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-rose-500 mb-2">
                    <AlertTriangle className="h-4 w-4" />
                    What Broke
                  </div>
                  <p className="text-sm text-[var(--ink)] leading-relaxed m-0">
                    {project.caseStudy.whatBroke}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.64, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-5"
                >
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                    <Wrench className="h-4 w-4" />
                    How It Was Fixed
                  </div>
                  <p className="text-sm text-[var(--ink)] leading-relaxed m-0">
                    {project.caseStudy.howFixed}
                  </p>
                </motion.div>
              </div>

              {/* Tech & Links Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--line)]">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.isLiveConfigured && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-bold text-[var(--bg)] hover:bg-[var(--ac)] hover:text-white transition-colors no-underline"
                    >
                      Live Demo <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-4 py-2 text-xs font-bold text-[var(--ink)] hover:border-[var(--ink)] transition-colors no-underline"
                  >
                    <Github className="h-3.5 w-3.5" /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
