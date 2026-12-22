import { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiMui,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiSocketdotio,
  SiRedis,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiGit,
  SiGithub,
  SiPostman,
  SiGooglecloud,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { Database, Webhook, Layers, Server, HardDrive, Wrench, Sparkles } from 'lucide-react';

const TECH_ICONS = {
  html5: SiHtml5,
  css3: SiCss,
  javascript: SiJavascript,
  react: SiReact,
  nextjs: SiNextdotjs,
  reactnative: SiReact,
  redux: SiRedux,
  tailwind: SiTailwindcss,
  mui: SiMui,
  nodejs: SiNodedotjs,
  express: SiExpress,
  api: Webhook,
  jwt: SiJsonwebtokens,
  socketio: SiSocketdotio,
  redis: SiRedis,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  sql: Database,
  firebase: SiFirebase,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  postman: SiPostman,
  aws: FaAws,
  genai: Sparkles,
  gcp: SiGooglecloud,
};

const CATEGORY_ICONS = {
  frontend: Layers,
  backend: Server,
  database: HardDrive,
  tools: Wrench,
};

export default function SkillCard({ category, index }) {
  const cardRef = useRef(null);
  const CategoryIcon = CATEGORY_ICONS[category.id] || Layers;

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 34, scale: 0.97, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      className="spotlight-card rounded-3xl p-5 sm:p-7 overflow-hidden"
    >
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3 sm:gap-4 mb-5">
          <div className="min-w-0">
            <h3 className="font-display text-lg sm:text-2xl font-extrabold tracking-[-0.02em] text-[var(--ink)] m-0 break-words">
              {category.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--mut)]">{category.subtitle}</p>
          </div>
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--line)] ${
              category.accent === 'teal'
                ? 'bg-[color-mix(in_srgb,var(--ac2)_14%,var(--card))] text-[var(--ac2)]'
                : 'bg-[color-mix(in_srgb,var(--ac)_14%,var(--card))] text-[var(--ac)]'
            }`}
          >
            <CategoryIcon className="h-5 w-5" />
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {category.items.map((skill, skillIdx) => {
            const Icon = TECH_ICONS[skill.iconKey] || Database;
            return (
              <div
                key={skill.name}
                className="float-pill"
                style={{ animationDelay: `${(skillIdx * -0.48 - index * 0.35).toFixed(2)}s` }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -3, scale: 1.03 }}
                  transition={{
                    opacity: { duration: 0.35, delay: Math.min(skillIdx * 0.035, 0.3) },
                    y: { type: 'spring', stiffness: 420, damping: 24 },
                    scale: { type: 'spring', stiffness: 420, damping: 24 },
                  }}
                  style={{ '--i': skillIdx }}
                  className="skill-pill flex items-center gap-2 sm:gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-3 sm:px-4 py-2 sm:py-2.5 hover:border-[var(--ac)] transition-colors"
                >
                  <Icon
                    className="h-4 w-4 shrink-0"
                    style={{ color: skill.color === 'currentColor' ? 'var(--ink)' : skill.color }}
                    aria-hidden="true"
                  />
                  <span className="text-xs sm:text-[13px] font-bold text-[var(--ink)] whitespace-nowrap">
                    {skill.name}
                  </span>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
