import { motion } from 'framer-motion';
import { ArrowUp, Github, Instagram, Linkedin, Mail, Terminal } from 'lucide-react';
import LiveClock from './LiveClock';
import { NAV_LINKS, SITE_CONFIG, SOCIAL_LINKS } from '../data/socialLinks';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export default function Footer({ onOpenTerminal, onCopyEmail }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)] py-12 mt-20">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[var(--line)]">
          <div>
            <a
              href="#top"
              className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[var(--ink)] no-underline"
            >
              vedant<span className="text-[var(--ac)]">.dev</span>
            </a>
            <p className="mt-2 text-sm text-[var(--mut)]">
              {SITE_CONFIG.fullName} · {SITE_CONFIG.role}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm font-medium text-[var(--mut)] hover:text-[var(--ink)] transition-colors no-underline"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICONS[social.id] || Github;
              return (
                <motion.a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--ac)] hover:text-[var(--ac)] transition-colors"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </motion.a>
              );
            })}
            {SITE_CONFIG.contactEmail && (
              <motion.button
                type="button"
                onClick={onCopyEmail}
                aria-label="Copy email address"
                title={`Copy ${SITE_CONFIG.contactEmail}`}
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--ac)] hover:text-[var(--ac)] transition-colors cursor-pointer"
              >
                <Mail className="h-[18px] w-[18px]" />
              </motion.button>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--mut)] text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <p className="m-0">
              © {currentYear} {SITE_CONFIG.fullName}. All rights reserved.
            </p>
            <LiveClock />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-2 font-mono text-xs font-bold text-[var(--mut)] hover:border-[var(--ac)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              <Terminal className="h-3.5 w-3.5 text-[var(--ac2)]" />
              Ctrl+K Terminal
            </button>

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2 text-xs font-bold text-[var(--ink)] hover:border-[var(--ac)] hover:text-[var(--ac)] transition-colors cursor-pointer"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
