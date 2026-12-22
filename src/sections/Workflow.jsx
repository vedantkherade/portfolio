import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Server, Database, GitMerge } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { WORKFLOW_STEPS } from '../data/skills';

const STEP_ICONS = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  integration: GitMerge,
};

export default function Workflow() {
  return (
    <section id="workflow" className="pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Architecture"
          title="From Frontend to Backend"
          subtitle="How each layer of an application connects — from responsive UI components to APIs, databases, and deployment."
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_44px_1fr_44px_1fr_44px_1fr] items-stretch">
          {WORKFLOW_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[item.iconKey] || Monitor;
            return (
              <Fragment key={item.step}>
                <div
                  className="float-card h-full"
                  style={{ animationDelay: `${idx * -1.1}s` }}
                >
                <motion.div
                  initial={{ opacity: 0, y: 34, scale: 0.97, filter: 'blur(8px)' }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6 }}
                  className="spotlight-card h-full rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-shadow hover:shadow-xl hover:shadow-[var(--ac)]/10"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="float-icon flex h-12 w-12 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--ac)_14%,var(--card))] text-[var(--ac)] border border-[var(--line)]"
                        style={{ animationDelay: `${idx * -0.75}s` }}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-xs font-bold text-[var(--mut)]">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--ink)] m-0 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--mut)] leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>

                  <div className="relative z-10 flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 text-xs font-semibold text-[var(--ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
                </div>

                {idx < WORKFLOW_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="relative flex items-center justify-center py-2 lg:py-0"
                  >
                    <div className="hidden lg:block relative w-full h-[2px] bg-[var(--line)]">
                      <span
                        className="workflow-dot-h absolute -top-[4px] h-[10px] w-[10px] rounded-full bg-[var(--ac)] shadow-sm shadow-[var(--ac)]"
                        style={{ animationDelay: `${idx * -0.55}s` }}
                      />
                    </div>
                    <div className="lg:hidden relative h-10 w-[2px] bg-[var(--line)]">
                      <span
                        className="workflow-dot-v absolute -left-[4px] h-[10px] w-[10px] rounded-full bg-[var(--ac)] shadow-sm shadow-[var(--ac)]"
                        style={{ animationDelay: `${idx * -0.55}s` }}
                      />
                    </div>
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
