import { useState, useMemo, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import PageLoader from './components/PageLoader';
import ResumeModal from './components/ResumeModal';
import DeveloperTerminal from './components/DeveloperTerminal';
import AmbientGlow from './components/AmbientGlow';
import ScrollProgressButton from './components/ScrollProgressButton';
import Toast from './components/Toast';
import MatrixOverlay from './components/MatrixOverlay';
import ConfettiBurst from './components/ConfettiBurst';
import ClickRipple from './components/ClickRipple';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Workflow from './sections/Workflow';
import Education from './sections/Education';
import Contact from './sections/Contact';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { useSound } from './hooks/useSound';
import { SITE_CONFIG } from './data/socialLinks';

const GitHubSection = lazy(() => import('./sections/GitHub'));

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const { soundEnabled, toggleSound, playTick, playClick, playChime } = useSound();

  const [resumeOpen, setResumeOpen] = useState(false);
  const [splashDone, setSplashDone] = useState(false);
  const [splashKey, setSplashKey] = useState(0);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [matrixOpen, setMatrixOpen] = useState(false);
  const [confettiId, setConfettiId] = useState(0);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const trackedSections = useMemo(
    () => ['about', 'projects', 'skills', 'experience', 'contact'],
    []
  );
  const activeSection = useActiveSection(trackedSections);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const email = SITE_CONFIG.contactEmail;
    if (!email) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      playChime();
      showToast(`Copied ${email}`);
    } catch {
      showToast(`Email: ${email}`);
    }
  }, [playChime, showToast]);

  const handleReplaySplash = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setSplashDone(false);
    setSplashKey((prev) => prev + 1);
  }, []);

  const handleConfetti = useCallback(() => {
    setConfettiId((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        playClick();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [playClick]);

  return (
    <MotionConfig reducedMotion="user">
      <PageLoader
        key={splashKey}
        onReveal={() => setSplashDone(true)}
        onComplete={() => setSplashDone(true)}
      />
      <CustomCursor />
      <AmbientGlow />

      <div className="relative z-10 min-h-screen flex flex-col bg-transparent text-[var(--ink)]">
        <Navbar
          isDark={isDark}
          toggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
          toggleSound={toggleSound}
          activeSection={activeSection}
          onOpenTerminal={() => {
            playClick();
            setTerminalOpen(true);
          }}
          onClickSound={playClick}
        />

        <main className="flex-1">
          <Hero splashDone={splashDone} onOpenResume={() => setResumeOpen(true)} />
          <About onOpenResume={() => setResumeOpen(true)} />
          <Projects onClickSound={playClick} />
          <Skills />
          <Experience />
          <Workflow />
          <Suspense fallback={null}>
            <GitHubSection />
          </Suspense>
          <Education />
          <Contact onCopyEmail={handleCopyEmail} />
        </main>

        <Footer
          onOpenTerminal={() => {
            playClick();
            setTerminalOpen(true);
          }}
          onCopyEmail={handleCopyEmail}
        />
      </div>

      <ScrollProgressButton onClickSound={playClick} />
      <ClickRipple />
      <Toast message={toastMessage} />
      <ConfettiBurst burstId={confettiId} />
      <MatrixOverlay isOpen={matrixOpen} onClose={() => setMatrixOpen(false)} />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      <DeveloperTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        onToggleTheme={() => toggleTheme()}
        onCopyEmail={handleCopyEmail}
        onReplaySplash={handleReplaySplash}
        onOpenMatrix={() => setMatrixOpen(true)}
        onConfetti={handleConfetti}
        onTickSound={playTick}
        onClickSound={playClick}
        onChimeSound={playChime}
      />
    </MotionConfig>
  );
}
