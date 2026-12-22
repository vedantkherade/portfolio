import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon, Menu, X, Terminal, Volume2, VolumeX } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/socialLinks';

export default function Navbar({
  isDark,
  toggleTheme,
  soundEnabled,
  toggleSound,
  activeSection,
  onOpenTerminal,
  onClickSound,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed left-0 top-0 right-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[var(--ac)] to-[var(--ac2)]"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-xl border-b ${
          scrolled
            ? 'border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] shadow-sm'
            : 'border-transparent bg-[color-mix(in_srgb,var(--bg)_64%,transparent)]'
        }`}
      >
        <div className="mx-auto flex h-[66px] sm:h-[70px] max-w-[1180px] items-center justify-between px-4 sm:px-6">
          <motion.a
            href="#top"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="font-display text-[20px] sm:text-[22px] font-extrabold tracking-[-0.03em] text-[var(--ink)] no-underline flex items-center gap-0.5 shrink-0"
          >
            <span>vedant</span>
            <span className="text-[var(--ac)]">.dev</span>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3.5 py-2 text-sm font-semibold rounded-full transition-colors duration-200 no-underline ${
                    isActive
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--mut)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[var(--card)] border border-[var(--line)] shadow-xs -z-10"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}

            <div className="ml-2 pl-2 border-l border-[var(--line)] flex items-center gap-2">
              <motion.button
                type="button"
                onClick={onOpenTerminal}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Open developer terminal (Ctrl+K)"
                title="Open developer terminal (Ctrl+K)"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--card)] px-3 text-xs font-mono font-bold text-[var(--mut)] hover:border-[var(--ac)] hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                <Terminal className="h-3.5 w-3.5 text-[var(--ac2)]" />
                <span>Ctrl+K</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={toggleSound}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                title={soundEnabled ? 'Sound effects: ON' : 'Sound effects: OFF (opt-in)'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--ac)] transition-colors cursor-pointer"
              >
                {soundEnabled ? (
                  <Volume2 className="h-[17px] w-[17px] text-[var(--ac2)]" />
                ) : (
                  <VolumeX className="h-[17px] w-[17px] text-[var(--mut)]" />
                )}
              </motion.button>

              <motion.button
                type="button"
                onClick={(e) => {
                  onClickSound?.();
                  toggleTheme(e);
                }}
                whileHover={{ rotate: 18, scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--ac)] transition-colors cursor-pointer"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isDark ? (
                    <motion.span
                      key="sun"
                      initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Sun className="h-[18px] w-[18px] text-[var(--ac2)]" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Moon className="h-[18px] w-[18px] text-[var(--ac)]" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </nav>

          {/* Mobile Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="h-[16px] w-[16px] text-[var(--ac2)]" />
              ) : (
                <VolumeX className="h-[16px] w-[16px] text-[var(--mut)]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onClickSound?.();
                onOpenTerminal();
              }}
              aria-label="Open developer terminal"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] cursor-pointer"
            >
              <Terminal className="h-[17px] w-[17px] text-[var(--ac2)]" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                onClickSound?.();
                toggleTheme(e);
              }}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] cursor-pointer"
            >
              {isDark ? (
                <Sun className="h-[17px] w-[17px] text-[var(--ac2)]" />
              ) : (
                <Moon className="h-[17px] w-[17px] text-[var(--ac)]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] cursor-pointer"
            >
              {mobileOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden max-h-[calc(100dvh-66px)] overflow-y-auto border-t border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-xl"
            >
              <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile navigation">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={handleLinkClick}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-bold no-underline transition-colors ${
                        isActive
                          ? 'bg-[var(--card)] text-[var(--ac)] border border-[var(--line)]'
                          : 'text-[var(--ink)] hover:bg-[var(--card)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[var(--ac2)]" />
                      )}
                    </motion.a>
                  );
                })}
                <div className="pt-2 mt-1 border-t border-[var(--line)] flex items-center justify-between text-xs text-[var(--mut)] px-2">
                  <span>{SITE_CONFIG.fullName}</span>
                  <span>{SITE_CONFIG.role}</span>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
