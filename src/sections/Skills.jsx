import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import SkillCard from '../components/SkillCard';
import GhostSectionWord from '../components/GhostSectionWord';
import { SKILL_CATEGORIES } from '../data/skills';

const CODE_LINES = [
  {
    plain: 'const developer = {',
    content: (
      <>
        <span className="text-[#b4a7ff]">const</span>{' '}
        <span className="text-white">developer</span> = {'{'}
      </>
    ),
  },
  {
    plain: '  name: "Vedant Kherade",',
    content: (
      <>
        {'  '}name: <span className="text-[#3ee6c3]">&quot;Vedant Kherade&quot;</span>,
      </>
    ),
  },
  {
    plain: '  role: "Full Stack Developer",',
    content: (
      <>
        {'  '}role: <span className="text-[#3ee6c3]">&quot;Full Stack Developer&quot;</span>,
      </>
    ),
  },
  {
    plain: '  frontend: ["React.js", "Next.js", "React Native", "Tailwind CSS", "Material UI"],',
    content: (
      <>
        {'  '}frontend: [<span className="text-[#3ee6c3]">&quot;React.js&quot;</span>,{' '}
        <span className="text-[#3ee6c3]">&quot;Next.js&quot;</span>,{' '}
        <span className="text-[#3ee6c3]">&quot;React Native&quot;</span>,{' '}
        <span className="text-[#3ee6c3]">&quot;Tailwind CSS&quot;</span>,{' '}
        <span className="text-[#3ee6c3]">&quot;Material UI&quot;</span>],
      </>
    ),
  },
  {
    plain: '  backend: ["Node.js", "Express.js", "REST APIs"],',
    content: (
      <>
        {'  '}backend: [<span className="text-[#3ee6c3]">&quot;Node.js&quot;</span>,{' '}
        <span className="text-[#3ee6c3]">&quot;Express.js&quot;</span>,{' '}
        <span className="text-[#3ee6c3]">&quot;REST APIs&quot;</span>],
      </>
    ),
  },
  {
    plain: '  databases: ["MongoDB", "PostgreSQL", "SQL", "Firebase"],',
    content: (
      <>
        {'  '}databases: [<span className="text-[#3ee6c3]">&quot;MongoDB&quot;</span>,{' '}
        <span className="text-[#3ee6c3]">&quot;PostgreSQL&quot;</span>,{' '}
        <span className="text-[#3ee6c3]">&quot;SQL&quot;</span>,{' '}
        <span className="text-[#3ee6c3]">&quot;Firebase&quot;</span>],
      </>
    ),
  },
  {
    plain: '  focus: "Clean UI + Scalable Backend Systems"',
    content: (
      <>
        {'  '}focus: <span className="text-[#ffb86b]">&quot;Clean UI + Scalable Backend Systems&quot;</span>
      </>
    ),
  },
  {
    plain: '};',
    content: <>{'};'}</>,
  },
];

export default function Skills() {
  const codeRef = useRef(null);
  const codeInView = useInView(codeRef, { once: true, amount: 0.25 });

  let delayAcc = 0.2;

  return (
    <section id="skills" className="relative overflow-x-clip pt-24 sm:pt-32">
      <GhostSectionWord word="SKILLS" direction="right" />
      <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-6">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & Technologies"
          subtitle="Technologies I use across frontend interfaces, backend services, databases, and daily development workflows."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => (
            <SkillCard key={category.id} category={category} index={idx} />
          ))}
        </div>

        {/* Typing Developer Code Window (matching reference video) */}
        <motion.div
          ref={codeRef}
          initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="mt-8 overflow-hidden rounded-3xl border border-[var(--line)] bg-[#0d1122] text-[#d9def2] shadow-xl"
        >
          <div className="flex items-center gap-2 bg-[#151b33] px-5 py-3.5 border-b border-white/10">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-2 font-mono text-xs text-[#8f97b5]">vedant.config.js</span>
          </div>
          <div className="overflow-x-auto p-4 sm:p-6 font-mono text-[11px] sm:text-sm leading-relaxed">
            {CODE_LINES.map((line, i) => {
              const charCount = line.plain.length;
              const currentDelay = delayAcc;
              delayAcc += charCount * 0.022 + 0.12;
              return (
                <div
                  key={i}
                  className={codeInView ? 'code-line-type on' : 'code-line-type'}
                  style={{
                    '--n': charCount,
                    '--delay': `${currentDelay.toFixed(2)}s`,
                  }}
                >
                  {line.content}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
