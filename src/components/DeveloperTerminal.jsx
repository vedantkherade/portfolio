import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';
import { EXPERIENCES, EDUCATION } from '../data/experience';
import { SITE_CONFIG, SOCIAL_LINKS } from '../data/socialLinks';

const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'projects',
  'skills',
  'experience',
  'education',
  'resume',
  'theme',
  'copy email',
  'contact',
  'github',
  'replay',
  'matrix',
  'confetti',
  'clear',
  'sudo hire vedant',
];

const INITIAL_LOGS = [
  {
    id: 1,
    type: 'system',
    lines: [
      'Welcome to vedant.dev interactive shell (v1.0.0)',
      'Type "help" to list commands, or click a quick command below.',
    ],
  },
];

export default function DeveloperTerminal({
  isOpen,
  onClose,
  onOpenResume,
  onToggleTheme,
  onCopyEmail,
  onReplaySplash,
  onOpenMatrix,
  onConfetti,
  onTickSound,
  onClickSound,
  onChimeSound,
}) {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, isOpen]);

  const appendOutput = (cmd, entry) => {
    setLogs((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), type: 'cmd', text: cmd },
      { id: Date.now() + Math.random() + 1, ...entry },
    ]);
  };

  const runCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    onClickSound?.();
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);
    setInput('');

    if (normalized === 'clear') {
      setLogs(INITIAL_LOGS);
      return;
    }

    if (normalized === 'help') {
      appendOutput(trimmed, {
        type: 'info',
        lines: [
          'Available commands:',
          '  whoami             — About Vedant Kherade',
          '  projects           — List featured projects & links',
          '  skills             — Show categorized tech stack',
          '  experience         — Show work history',
          '  education          — Show academic degree',
          '  resume             — Open printable resume modal',
          '  theme              — Toggle dark / light mode ripple',
          '  copy email         — Copy email address to clipboard',
          '  contact            — Scroll to contact section',
          '  github             — Open GitHub profile in new tab',
          '  replay             — Replay the warp-speed splash intro',
          '  matrix             — Enter purple/teal matrix rain mode',
          '  confetti           — Launch confetti celebration',
          '  sudo hire vedant   — Try it and see :)',
          '  clear              — Clear terminal output',
        ],
      });
      return;
    }

    if (normalized === 'whoami' || normalized === 'about') {
      appendOutput(trimmed, {
        type: 'success',
        lines: [
          `${SITE_CONFIG.fullName} — ${SITE_CONFIG.role}`,
          'Education: B.E. Computer Engineering (Gharda Institute of Technology, 2025)',
          'Current Role: Full Stack Developer @ Softmate Systems',
          `GitHub: https://github.com/${SITE_CONFIG.githubUsername}`,
          `LinkedIn: ${SOCIAL_LINKS.find((s) => s.id === 'linkedin')?.url}`,
          `Instagram: ${SOCIAL_LINKS.find((s) => s.id === 'instagram')?.url}`,
          ...(SITE_CONFIG.contactEmail ? [`Email: ${SITE_CONFIG.contactEmail}`] : []),
        ],
      });
      return;
    }

    if (normalized === 'projects') {
      appendOutput(trimmed, {
        type: 'projects',
        items: PROJECTS,
      });
      return;
    }

    if (normalized === 'skills') {
      appendOutput(trimmed, {
        type: 'info',
        lines: SKILL_CATEGORIES.map(
          (cat) => `${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`
        ),
      });
      return;
    }

    if (normalized === 'experience') {
      appendOutput(trimmed, {
        type: 'info',
        lines: EXPERIENCES.flatMap((exp) => [
          `• ${exp.position} @ ${exp.company} (${exp.duration})`,
          ...exp.responsibilities.map((r) => `    - ${r}`),
        ]),
      });
      return;
    }

    if (normalized === 'education') {
      appendOutput(trimmed, {
        type: 'info',
        lines: EDUCATION.map(
          (e) => `${e.degree} — ${e.institution} (Graduation: ${e.graduation})`
        ),
      });
      return;
    }

    if (normalized === 'resume') {
      appendOutput(trimmed, {
        type: 'success',
        lines: ['[OK] Opening Resume preview modal...'],
      });
      window.setTimeout(() => {
        onClose();
        onOpenResume?.();
      }, 280);
      return;
    }

    if (normalized === 'theme') {
      const next = onToggleTheme?.();
      appendOutput(trimmed, {
        type: 'success',
        lines: [`[OK] Switched theme to ${next || 'toggled'} mode.`],
      });
      return;
    }

    if (normalized === 'copy email' || normalized === 'email') {
      onCopyEmail?.();
      appendOutput(trimmed, {
        type: 'success',
        lines: [`[OK] Copied ${SITE_CONFIG.contactEmail} to clipboard.`],
      });
      return;
    }

    if (normalized === 'contact') {
      appendOutput(trimmed, {
        type: 'success',
        lines: ['[OK] Scrolling to #contact...'],
      });
      window.setTimeout(() => {
        onClose();
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 220);
      return;
    }

    if (normalized === 'github') {
      const url = `https://github.com/${SITE_CONFIG.githubUsername}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      appendOutput(trimmed, {
        type: 'success',
        lines: [`[OK] Opening ${url}...`],
      });
      return;
    }

    if (normalized === 'replay' || normalized === 'splash') {
      appendOutput(trimmed, {
        type: 'success',
        lines: ['[OK] Launching warp drive intro...'],
      });
      window.setTimeout(() => {
        onClose();
        onReplaySplash?.();
      }, 220);
      return;
    }

    if (normalized === 'matrix') {
      appendOutput(trimmed, {
        type: 'success',
        lines: ['[OK] Entering matrix mode...'],
      });
      window.setTimeout(() => {
        onClose();
        onOpenMatrix?.();
      }, 220);
      return;
    }

    if (normalized === 'confetti') {
      onConfetti?.();
      onChimeSound?.();
      appendOutput(trimmed, {
        type: 'success',
        lines: ['[OK] Confetti launched!'],
      });
      return;
    }

    if (normalized === 'sudo hire vedant') {
      onConfetti?.();
      onChimeSound?.();
      appendOutput(trimmed, {
        type: 'hire',
        lines: [
          '[sudo] verifying engineering credentials for vedant...',
          '✔ React.js / Next.js / Tailwind CSS / Redux Toolkit .. READY',
          '✔ Node.js / Express.js / JWT / Socket.io / Redis .... READY',
          '✔ MongoDB / PostgreSQL / SQL / Firebase / AWS ....... READY',
          '✔ CRM / ERP / E-Governance production experience .... VERIFIED',
          '',
          '🎉 Root access granted! Vedant is ready to ship with your team.',
        ],
      });
      return;
    }

    appendOutput(trimmed, {
      type: 'error',
      lines: [`command not found: ${trimmed}. Type "help" for available commands.`],
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(val));
      if (match) setInput(match);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(history.length - 1, historyIndex + 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Developer Terminal"
          className="fixed inset-0 z-[165] flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#2a3357] bg-[#0b0f1f] text-[#eceffa] shadow-2xl shadow-[#5b3df5]/25 font-mono"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between gap-2 bg-[#141a32] px-4 sm:px-5 py-3 border-b border-white/10">
              <div className="flex items-center gap-2 min-w-0">
                <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full bg-[#28c840]" />
                <span className="ml-1.5 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#aeb6d8] truncate">
                  <TerminalIcon className="h-3.5 w-3.5 shrink-0 text-[#3ee6c3]" />
                  vedant.dev — shell
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#8f97b5] hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick command pills */}
            <div className="flex flex-wrap gap-1.5 px-4 sm:px-5 py-2.5 bg-[#0f1428] border-b border-white/10 text-[11px]">
              {[
                'help',
                'projects',
                'theme',
                'copy email',
                'replay',
                'matrix',
                'confetti',
                'sudo hire vedant',
              ].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[#b4a7ff] hover:border-[#3ee6c3] hover:text-[#3ee6c3] transition-colors cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Terminal Log Output */}
            <div
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
              className="h-[52vh] max-h-80 sm:h-80 overflow-y-auto px-4 sm:px-5 py-4 space-y-3 text-xs sm:text-[13px] leading-relaxed"
            >
              {logs.map((entry) => {
                if (entry.type === 'cmd') {
                  return (
                    <div key={entry.id} className="text-[#3ee6c3]">
                      <span className="text-[#8d7dff]">visitor@vedant.dev:~$</span> {entry.text}
                    </div>
                  );
                }

                if (entry.type === 'projects') {
                  return (
                    <div key={entry.id} className="space-y-2 pl-2 border-l-2 border-[#5b3df5]">
                      {entry.items.map((p) => (
                        <div key={p.id}>
                          <strong className="text-white">{p.name}</strong>{' '}
                          <span className="text-[#8f97b5]">[{p.technologies.join(', ')}]</span>
                          {p.isLiveConfigured && (
                            <div>
                              <a
                                href={p.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#3ee6c3] underline"
                              >
                                {p.liveUrl}
                              </a>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  );
                }

                if (entry.type === 'hire') {
                  return (
                    <div
                      key={entry.id}
                      className="rounded-2xl border border-[#3ee6c3]/40 bg-[#3ee6c3]/10 p-3.5 space-y-1 text-[#eceffa]"
                    >
                      {entry.lines.map((line, i) => (
                        <div key={i} className={line.startsWith('✔') ? 'text-[#3ee6c3]' : ''}>
                          {line || '\u00A0'}
                        </div>
                      ))}
                      <div className="pt-2 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenResume?.();
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-[#3ee6c3] px-3 py-1 text-[11px] font-bold text-[#090c18] cursor-pointer"
                        >
                          <Sparkles className="h-3 w-3" /> Open Resume
                        </button>
                        <a
                          href="#contact"
                          onClick={onClose}
                          className="inline-flex items-center gap-1 rounded-full bg-[#5b3df5] px-3 py-1 text-[11px] font-bold text-white no-underline"
                        >
                          Jump to Contact
                        </a>
                      </div>
                    </div>
                  );
                }

                const colorClass =
                  entry.type === 'error'
                    ? 'text-rose-400'
                    : entry.type === 'success'
                    ? 'text-[#3ee6c3]'
                    : entry.type === 'system'
                    ? 'text-[#8f97b5]'
                    : 'text-[#d9def2]';

                return (
                  <div key={entry.id} className={`space-y-0.5 whitespace-pre-wrap ${colorClass}`}>
                    {entry.lines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                );
              })}
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#080b16] px-4 sm:px-5 py-3 text-xs sm:text-[13px]"
            >
              <span className="shrink-0 text-[#8d7dff] font-bold">
                <span className="sm:hidden">~$</span>
                <span className="hidden sm:inline">visitor@vedant.dev:~$</span>
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => {
                  onTickSound?.();
                  setInput(e.target.value);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type a command..."
                aria-label="Terminal command input"
                className="flex-1 min-w-0 bg-transparent text-white placeholder:text-[#6d7596] focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
