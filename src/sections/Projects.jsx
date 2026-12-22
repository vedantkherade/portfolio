import { useState, useMemo, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Github, X } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import ProjectCaseStudyModal from '../components/ProjectCaseStudyModal';
import Button from '../components/Button';
import GhostSectionWord from '../components/GhostSectionWord';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import { SITE_CONFIG } from '../data/socialLinks';

const CARD_GAP = 26;
const SLIDE_INTERVAL_MS = 3600;
const SLIDE_DURATION_MS = 900;

export default function Projects({ onClickSound }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [caseStudyProject, setCaseStudyProject] = useState(null);
  const [previewProject, setPreviewProject] = useState(null);
  const [canSlide, setCanSlide] = useState(true);

  useEffect(() => {
    if (!previewProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewProject]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) =>
      Array.isArray(p.categories)
        ? p.categories.includes(activeCategory)
        : p.category === activeCategory
    );
  }, [activeCategory]);

  const [orderedProjects, setOrderedProjects] = useState(filteredProjects);

  const carouselRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);

  const animatingRef = useRef(false);
  const pausedRef = useRef(false);
  const inViewRef = useRef(false);
  const autoTimerRef = useRef(null);
  const animTimerRef = useRef(null);
  const pendingResetRef = useRef(false);
  const pendingPreShiftRef = useRef(0);
  const swipeStartXRef = useRef(null);

  const clearTimers = useCallback(() => {
    if (autoTimerRef.current) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    if (animTimerRef.current) {
      window.clearTimeout(animTimerRef.current);
      animTimerRef.current = null;
    }
  }, []);

  const doesTrackFit = useCallback(() => {
    const track = trackRef.current;
    if (!track) return true;
    const firstCard = track.firstElementChild;
    const count = track.children.length;
    if (!firstCard || count < 2) return true;
    const step = firstCard.offsetWidth + CARD_GAP;
    return count * step - CARD_GAP <= track.clientWidth + 2;
  }, []);

  const syncCanSlide = useCallback(() => {
    setCanSlide(!doesTrackFit());
  }, [doesTrackFit]);

  const resetProgressBar = useCallback(() => {
    const bar = progressBarRef.current;
    if (!bar) return;
    bar.style.transition = 'none';
    bar.style.width = '0%';
  }, []);

  const slideNext = useCallback(() => {
    const track = trackRef.current;
    if (!track || animatingRef.current || doesTrackFit()) return false;
    const firstCard = track.firstElementChild;
    if (!firstCard) return false;

    const step = firstCard.offsetWidth + CARD_GAP;
    animatingRef.current = true;
    track.style.transition = `transform ${SLIDE_DURATION_MS}ms cubic-bezier(0.65, 0, 0.25, 1)`;
    track.style.transform = `translateX(${-step}px)`;

    animTimerRef.current = window.setTimeout(() => {
      pendingResetRef.current = true;
      setOrderedProjects((prev) => (prev.length > 1 ? [...prev.slice(1), prev[0]] : prev));
    }, SLIDE_DURATION_MS + 20);
    return true;
  }, [doesTrackFit]);

  const slidePrev = useCallback(() => {
    const track = trackRef.current;
    if (!track || animatingRef.current || doesTrackFit()) return false;
    const firstCard = track.firstElementChild;
    if (!firstCard) return false;

    const step = firstCard.offsetWidth + CARD_GAP;
    animatingRef.current = true;
    pendingPreShiftRef.current = step;
    setOrderedProjects((prev) =>
      prev.length > 1 ? [prev[prev.length - 1], ...prev.slice(0, -1)] : prev
    );
    return true;
  }, [doesTrackFit]);

  const scheduleAutoSlide = useCallback(() => {
    if (autoTimerRef.current) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }

    const bar = progressBarRef.current;
    resetProgressBar();

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (pausedRef.current || !inViewRef.current || prefersReduced || doesTrackFit()) {
      return;
    }

    if (bar) {
      void bar.offsetWidth;
      bar.style.transition = `width ${SLIDE_INTERVAL_MS}ms linear`;
      bar.style.width = '100%';
    }

    autoTimerRef.current = window.setTimeout(() => {
      slideNext();
      scheduleAutoSlide();
    }, SLIDE_INTERVAL_MS);
  }, [doesTrackFit, resetProgressBar, slideNext]);

  // Reset track order cleanly when filter category changes
  useEffect(() => {
    clearTimers();
    animatingRef.current = false;
    pendingResetRef.current = false;
    pendingPreShiftRef.current = 0;

    if (trackRef.current) {
      trackRef.current.style.transition = 'none';
      trackRef.current.style.transform = 'none';
    }

    setOrderedProjects(filteredProjects);
  }, [filteredProjects, clearTimers]);

  // Re-evaluate whether cards overflow & restart timer after orderedProjects updates
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (pendingResetRef.current) {
      track.style.transition = 'none';
      track.style.transform = 'none';
      pendingResetRef.current = false;
      animatingRef.current = false;
    } else if (pendingPreShiftRef.current > 0) {
      const shift = pendingPreShiftRef.current;
      pendingPreShiftRef.current = 0;
      track.style.transition = 'none';
      track.style.transform = `translateX(${-shift}px)`;
      void track.offsetWidth;
      track.style.transition = `transform ${SLIDE_DURATION_MS}ms cubic-bezier(0.65, 0, 0.25, 1)`;
      track.style.transform = 'none';

      animTimerRef.current = window.setTimeout(() => {
        animatingRef.current = false;
      }, SLIDE_DURATION_MS + 20);
    }

    syncCanSlide();
  }, [orderedProjects, syncCanSlide]);

  useEffect(() => {
    syncCanSlide();
    scheduleAutoSlide();
  }, [filteredProjects, syncCanSlide, scheduleAutoSlide]);

  // Observe viewport visibility & resize
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        inViewRef.current = visible;
        if (visible) {
          scheduleAutoSlide();
        } else {
          if (autoTimerRef.current) {
            window.clearTimeout(autoTimerRef.current);
            autoTimerRef.current = null;
          }
          resetProgressBar();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(carousel);

    const onResize = () => {
      syncCanSlide();
      scheduleAutoSlide();
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('resize', onResize);
      clearTimers();
    };
  }, [clearTimers, resetProgressBar, scheduleAutoSlide, syncCanSlide]);

  const handleHold = () => {
    pausedRef.current = true;
    if (autoTimerRef.current) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    resetProgressBar();
  };

  const handleResume = () => {
    pausedRef.current = false;
    scheduleAutoSlide();
  };

  const handleManualNext = () => {
    if (slideNext()) scheduleAutoSlide();
  };

  const handleManualPrev = () => {
    if (slidePrev()) scheduleAutoSlide();
  };

  const handlePointerDown = (e) => {
    swipeStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (swipeStartXRef.current === null) return;
    const dx = e.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(dx) > 50) {
      const moved = dx < 0 ? slideNext() : slidePrev();
      if (moved) scheduleAutoSlide();
    }
  };

  return (
    <section id="projects" className="relative overflow-x-clip pt-24 sm:pt-32">
      <GhostSectionWord word="WORK" direction="left" />
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            subtitle="Practical full-stack, mobile, and frontend applications built with modern React, Node.js, and database technologies."
            className="mb-0"
          />

          {/* Category Filters */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-2 self-start md:self-end"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onClickSound?.();
                    setActiveCategory(cat.id);
                  }}
                  className={`relative rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer border ${
                    active
                      ? 'border-[var(--ink)] text-[var(--bg)] bg-[var(--ink)]'
                      : 'border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--ink)]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Auto-Sliding Horizontal Project Carousel */}
        <motion.div
          ref={carouselRef}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={handleHold}
          onMouseLeave={handleResume}
          onFocus={handleHold}
          onBlur={handleResume}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="relative"
        >
          <div className="overflow-hidden py-3.5 touch-pan-y">
            <div ref={trackRef} className="project-carousel-track">
              {orderedProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpenCaseStudy={(proj) => setCaseStudyProject(proj)}
                  onPreviewImage={(proj) => setPreviewProject(proj)}
                  onInteractSound={onClickSound}
                />
              ))}
            </div>
          </div>

          {/* Carousel Controls & Auto-Advance Progress Track */}
          <div className="mt-5 flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={handleManualPrev}
              disabled={!canSlide}
              aria-label="Previous project"
              className="inline-flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] transition-all duration-200 hover:scale-110 hover:bg-[var(--ink)] hover:text-[var(--bg)] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <div
              className="flex-1 h-1 rounded-full bg-[var(--line)] overflow-hidden"
              aria-hidden="true"
            >
              <i
                ref={progressBarRef}
                className="block h-full w-0 bg-[var(--ac)] rounded-full"
              />
            </div>

            <button
              type="button"
              onClick={handleManualNext}
              disabled={!canSlide}
              aria-label="Next project"
              className="inline-flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] transition-all duration-200 hover:scale-110 hover:bg-[var(--ink)] hover:text-[var(--bg)] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
        </motion.div>

        <div className="mt-11 text-center">
          <div className="float-pill inline-block">
            <Button
              href={`https://github.com/${SITE_CONFIG.githubUsername}?tab=repositories`}
              target="_blank"
              variant="ghost"
              size="md"
            >
              <Github className="h-4 w-4" />
              Explore More on GitHub
            </Button>
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectCaseStudyModal
        project={caseStudyProject}
        onClose={() => setCaseStudyProject(null)}
      />

      {/* Full-Resolution Screenshot Lightbox Modal */}
      <AnimatePresence>
        {previewProject && previewProject.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProject(null)}
            className="fixed inset-0 z-[155] flex items-center justify-center bg-black/75 backdrop-blur-md p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-preview-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ type: 'spring', stiffness: 340, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-3xl border border-white/15 bg-[#0e1326] text-white shadow-2xl overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#121830] border-b border-white/10">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="hidden sm:flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="min-w-0">
                    <h3 id="lightbox-preview-title" className="font-display text-base sm:text-lg font-extrabold truncate m-0">
                      {previewProject.name}
                    </h3>
                    <p className="text-xs text-slate-400 truncate m-0">{previewProject.displayHost}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {previewProject.isLiveConfigured && (
                    <a
                      href={previewProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#5b3df5] px-3.5 py-1.5 text-xs font-bold text-white hover:opacity-90 no-underline"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={previewProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-white/10 no-underline"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Code
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewProject(null)}
                    aria-label="Close image preview"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-300 hover:text-white hover:border-white/40 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="bg-[#080b16] p-2 sm:p-4 max-h-[80vh] overflow-auto flex items-center justify-center">
                <img
                  src={previewProject.image}
                  alt={`${previewProject.name} full screenshot`}
                  className="w-full h-auto max-h-[74vh] object-contain rounded-xl border border-white/10"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
