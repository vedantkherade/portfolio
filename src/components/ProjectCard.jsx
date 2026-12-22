import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Sparkles,
  Wallet,
  TrendingUp,
  BookOpenText,
  Maximize2,
  CheckCircle2,
  Utensils,
} from 'lucide-react';

const INVOICE_ITEMS = [
  { label: 'Web App UI · GST', id: '#INV-1024', tag: 'Saved' },
  { label: 'REST API Build · Dev', id: '#INV-1025', tag: 'Ready' },
  { label: 'AI Integration · Pro', id: '#INV-1026', tag: 'Export' },
  { label: 'Cloud Setup · AWS', id: '#INV-1027', tag: 'Synced' },
];

function InvoiceAIMockup({ onInteract }) {
  const [step, setStep] = useState(0);
  const current = INVOICE_ITEMS[step];

  const handleGenerate = (e) => {
    e.stopPropagation();
    onInteract?.();
    setStep((prev) => (prev + 1) % INVOICE_ITEMS.length);
  };

  return (
    <div className="w-[84%] rounded-xl bg-white text-[#14172b] shadow-[0_24px_44px_-18px_rgba(20,23,43,0.45)] overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:-rotate-1">
      <div className="flex items-center gap-1.5 px-2.5 py-2 bg-[#f1f2fa]">
        <span className="h-2 w-2 rounded-full bg-[#ff6b6b]" />
        <span className="h-2 w-2 rounded-full bg-[#ffc83d]" />
        <span className="h-2 w-2 rounded-full bg-[#3ddc84]" />
        <span className="ml-2 flex-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#8b92aa] truncate">
          invoiceai.app
        </span>
        <button
          type="button"
          onClick={handleGenerate}
          title="Click to generate next sample invoice"
          className="inline-flex items-center gap-1 rounded-full bg-[#5b3df5] hover:bg-[#492ce0] px-2 py-0.5 text-[9px] font-bold text-white cursor-pointer transition-transform active:scale-95"
        >
          <Sparkles className="h-2.5 w-2.5" /> Generate
        </button>
      </div>

      <div className="p-3 flex flex-col gap-2 min-h-[146px]">
        <div className="self-start max-w-[85%] rounded-xl rounded-bl-[3px] bg-[#eceffa] px-2.5 py-1.5 text-[11px] font-medium text-[#14172b]">
          Generate {current.label.split(' · ')[0]}...
        </div>
        <div className="self-end max-w-[88%] rounded-xl rounded-br-[3px] bg-[#5b3df5] px-2.5 py-1.5 text-[11px] font-semibold text-white">
          {current.id} extracted ✨
        </div>
        <div className="flex items-center justify-between rounded-lg bg-[#f6f7fc] border border-[#e5e8f4] px-2.5 py-2 transition-all">
          <div className="space-y-1">
            <div className="text-[10px] font-bold text-[#14172b]">{current.label}</div>
            <div className="flex items-center gap-1 text-[9px] font-semibold text-[#00a58e]">
              <CheckCircle2 className="h-2.5 w-2.5" /> PDF Export Ready
            </div>
          </div>
          <span className="pv-pulse rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-extrabold text-emerald-700">
            {current.tag}
          </span>
        </div>
      </div>
    </div>
  );
}

const SPEND_PRESETS = [
  [52, 82, 64, 92, 70, 88],
  [78, 54, 90, 62, 84, 72],
  [44, 68, 76, 86, 58, 95],
];

function SpendsyncMockup({ onInteract }) {
  const [presetIdx, setPresetIdx] = useState(0);
  const heights = SPEND_PRESETS[presetIdx];

  const handleToggle = (e) => {
    e.stopPropagation();
    onInteract?.();
    setPresetIdx((prev) => (prev + 1) % SPEND_PRESETS.length);
  };

  return (
    <div className="w-[84%] rounded-xl bg-white text-[#14172b] shadow-[0_24px_44px_-18px_rgba(20,23,43,0.45)] overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:-rotate-1">
      <div className="flex items-center gap-1.5 px-2.5 py-2 bg-[#f1f2fa]">
        <span className="h-2 w-2 rounded-full bg-[#ff6b6b]" />
        <span className="h-2 w-2 rounded-full bg-[#ffc83d]" />
        <span className="h-2 w-2 rounded-full bg-[#3ddc84]" />
        <span className="ml-2 flex-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#8b92aa] truncate">
          spendsync.app
        </span>
        <button
          type="button"
          onClick={handleToggle}
          title="Click to switch month chart"
          className="rounded-full bg-[#00a58e]/15 hover:bg-[#00a58e] hover:text-white px-2 py-0.5 text-[9px] font-bold text-[#00a58e] cursor-pointer transition-colors"
        >
          M{presetIdx + 1} ↻
        </button>
      </div>

      <div className="p-3 space-y-2.5 min-h-[146px]">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-2">
            <div className="flex items-center justify-between text-[9px] font-bold text-emerald-700">
              <span>Income</span>
              <Wallet className="h-2.5 w-2.5" />
            </div>
            <div
              className="mt-1 h-2 rounded-full bg-emerald-400/60 transition-all duration-500"
              style={{ width: `${55 + presetIdx * 15}%` }}
            />
          </div>
          <div className="rounded-lg bg-indigo-50 border border-indigo-100 p-2">
            <div className="flex items-center justify-between text-[9px] font-bold text-[#5b3df5]">
              <span>Savings</span>
              <span className="pv-pulse inline-block h-1.5 w-1.5 rounded-full bg-[#5b3df5]" />
            </div>
            <div
              className="mt-1 h-2 rounded-full bg-[#5b3df5]/55 transition-all duration-500"
              style={{ width: `${78 - presetIdx * 12}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggle}
          aria-label="Cycle Spendsync analytics bars"
          className="flex w-full items-end gap-1.5 h-16 px-2 pt-2 pb-1 rounded-lg bg-[#f6f7fc] border border-[#e7eaf6] cursor-pointer"
        >
          {heights.map((h, idx) => (
            <div
              key={idx}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-t-md transition-all duration-500 ease-out ${
                idx % 2 === 0 ? 'bg-[#00a58e]' : 'bg-[#5b3df5]'
              }`}
            />
          ))}
        </button>
      </div>
    </div>
  );
}

const RECIPE_TILES = [
  { label: 'Pasta', time: '20m', tag: 'fast', color: '#ffb86b', delay: '0s' },
  { label: 'Curry', time: '30m', tag: 'spicy', color: '#8d7dff', delay: '-0.6s' },
  { label: 'Salad', time: '12m', tag: 'fast', color: '#3ee6c3', delay: '-1.2s' },
  { label: 'Tacos', time: '18m', tag: 'spicy', color: '#ff8fb1', delay: '-1.8s' },
  { label: 'Ramen', time: '25m', tag: 'spicy', color: '#ffd84d', delay: '-0.3s' },
  { label: 'Fudge', time: '15m', tag: 'fast', color: '#7ac7ff', delay: '-0.9s' },
];

function RecipioMockup({ onInteract }) {
  const [filter, setFilter] = useState('all');

  const handleFilter = (e, next) => {
    e.stopPropagation();
    onInteract?.();
    setFilter(next);
  };

  return (
    <div className="w-[84%] rounded-xl bg-white text-[#14172b] shadow-[0_24px_44px_-18px_rgba(20,23,43,0.45)] overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:-rotate-1">
      <div className="flex items-center gap-1.5 px-2.5 py-2 bg-[#f1f2fa]">
        <span className="h-2 w-2 rounded-full bg-[#ff6b6b]" />
        <span className="h-2 w-2 rounded-full bg-[#ffc83d]" />
        <span className="h-2 w-2 rounded-full bg-[#3ddc84]" />
        <div className="ml-1.5 flex items-center gap-1">
          {['all', 'fast', 'spicy'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={(e) => handleFilter(e, f)}
              className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold capitalize cursor-pointer transition-colors ${
                filter === f ? 'bg-[#5b3df5] text-white' : 'bg-white text-[#6d7596] hover:text-[#14172b]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-bold">
          <Utensils className="h-2.5 w-2.5 text-[#5b3df5]" />
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 p-2.5">
        {RECIPE_TILES.map((item) => {
          const active = filter === 'all' || item.tag === filter;
          return (
            <div
              key={item.label}
              className={`transition-all duration-300 ${
                active ? 'opacity-100 scale-100' : 'opacity-25 scale-90'
              }`}
            >
              <div
                style={{ background: item.color, animationDelay: item.delay }}
                className="pv-float h-10 rounded-lg"
              />
              <p className="mt-1 mb-0 text-[10px] font-bold leading-tight text-[#14172b]">
                {item.label}
              </p>
              <small className="text-[9px] font-bold text-[#5b3df5]">{item.time}</small>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const COIN_CURVES = {
  BTC: {
    name: 'Bitcoin',
    badge: 'bg-amber-100 text-amber-800',
    stroke: '#5b3df5',
    dot: '#00a58e',
    path: 'M4 34 L28 24 L52 29 L78 14 L106 20 L134 8 L156 14 L176 5',
    endY: 5,
  },
  ETH: {
    name: 'Ethereum',
    badge: 'bg-indigo-100 text-indigo-800',
    stroke: '#00a58e',
    dot: '#5b3df5',
    path: 'M4 28 L30 32 L56 18 L82 22 L110 12 L138 16 L158 9 L176 11',
    endY: 11,
  },
  SOL: {
    name: 'Solana',
    badge: 'bg-emerald-100 text-emerald-800',
    stroke: '#ff5c93',
    dot: '#ffd84d',
    path: 'M4 36 L26 20 L54 25 L80 9 L108 18 L136 6 L158 10 L176 4',
    endY: 4,
  },
};

function CryptoPulseMockup({ onInteract }) {
  const [activeCoin, setActiveCoin] = useState('BTC');
  const coin = COIN_CURVES[activeCoin];

  const handleSelect = (e, sym) => {
    e.stopPropagation();
    onInteract?.();
    setActiveCoin(sym);
  };

  return (
    <div className="w-[84%] rounded-xl bg-white text-[#14172b] shadow-[0_24px_44px_-18px_rgba(20,23,43,0.45)] overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:-rotate-1">
      <div className="flex items-center gap-1.5 px-2.5 py-2 bg-[#f1f2fa]">
        <span className="h-2 w-2 rounded-full bg-[#ff6b6b]" />
        <span className="h-2 w-2 rounded-full bg-[#ffc83d]" />
        <span className="h-2 w-2 rounded-full bg-[#3ddc84]" />
        <span className="ml-2 flex-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#8b92aa] truncate">
          cryptopulse.app
        </span>
        <TrendingUp className="h-3 w-3 text-[#00a58e]" />
      </div>

      <div className="p-2.5 space-y-2 min-h-[146px]">
        <div className="rounded-lg bg-[#f6f7fc] border border-[#e7eaf6] p-2">
          <svg viewBox="0 0 180 42" className="w-full h-10 overflow-visible" aria-hidden="true">
            <path
              d={coin.path}
              fill="none"
              stroke="#e0e5f5"
              strokeWidth="3"
              strokeLinecap="round"
              className="transition-all duration-500"
            />
            <path
              key={activeCoin}
              className="pv-spark"
              d={coin.path}
              fill="none"
              stroke={coin.stroke}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="176" cy={coin.endY} r="3.5" fill={coin.dot} className="pv-pulse" />
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {Object.entries(COIN_CURVES).map(([sym, meta]) => {
            const isSelected = activeCoin === sym;
            return (
              <button
                key={sym}
                type="button"
                onClick={(e) => handleSelect(e, sym)}
                className={`flex flex-col items-center rounded-lg px-1.5 py-1.5 border cursor-pointer transition-all ${
                  isSelected
                    ? 'border-[#5b3df5] bg-[#5b3df5]/10 scale-[1.03]'
                    : 'border-[#e7eaf6] bg-[#f6f7fc] hover:border-[#5b3df5]/50'
                }`}
              >
                <span className={`rounded px-1.5 py-0.5 text-[9px] font-extrabold ${meta.badge}`}>
                  {sym}
                </span>
                <span className="mt-0.5 text-[9px] font-bold text-[#14172b]">{meta.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const KANBAN_COLS = ['Income', 'Syncing', 'Saved'];
const KANBAN_COLORS = ['#ffd84d', '#ffb86b', '#3ddc84'];

function FinTrackrMockup({ onInteract }) {
  const [stage, setStage] = useState(0);

  const handleStep = (e) => {
    e.stopPropagation();
    onInteract?.();
    setStage((prev) => (prev + 1) % 3);
  };

  return (
    <div className="w-[84%] rounded-xl bg-white text-[#14172b] shadow-[0_24px_44px_-18px_rgba(20,23,43,0.45)] overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:-rotate-1">
      <div className="flex items-center justify-between gap-1.5 px-2.5 py-2 bg-[#f1f2fa]">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff6b6b]" />
          <span className="h-2 w-2 rounded-full bg-[#ffc83d]" />
          <span className="h-2 w-2 rounded-full bg-[#3ddc84]" />
        </div>
        <span className="flex-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#8b92aa] truncate ml-2">
          fintrackr board
        </span>
        <button
          type="button"
          onClick={handleStep}
          title="Click to move card across columns"
          className="rounded-full bg-[#5b3df5]/10 hover:bg-[#5b3df5] hover:text-white px-2 py-0.5 text-[9px] font-bold text-[#5b3df5] cursor-pointer transition-colors"
        >
          Move →
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 p-2.5 min-h-[146px]">
        {KANBAN_COLS.map((col, colIdx) => (
          <div key={col}>
            <h6 className="m-0 mb-1.5 text-[10px] font-bold text-[#8b92aa]">{col}</h6>
            {colIdx === 0 && <div className="h-6 rounded-md bg-[#e9ebf6] mb-1.5" />}
            {colIdx === 1 && <div className="h-6 rounded-md bg-[#e9ebf6] mb-1.5" />}
            {colIdx === 2 && <div className="h-6 rounded-md bg-[#bff0d3] mb-1.5" />}
            {stage === colIdx && (
              <button
                type="button"
                onClick={handleStep}
                aria-label={`Move entry from ${col}`}
                style={{ backgroundColor: KANBAN_COLORS[stage] }}
                className="w-full h-6 rounded-md cursor-pointer transition-all duration-300 hover:scale-105 shadow-xs border border-black/5 text-[9px] font-extrabold text-[#14172b]"
              >
                {stage === 2 ? 'Synced ✓' : 'Entry →'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const EDU_NODES = [
  { id: 'HTML', cx: 60, cy: 50, r: 14, fill: '#00a58e', delay: '0s', note: 'HTML5 · Structure' },
  { id: 'CSS', cx: 240, cy: 45, r: 16, fill: '#ff6b9d', delay: '-0.5s', note: 'CSS3 · Styling' },
  { id: 'JS', cx: 50, cy: 150, r: 12, fill: '#ffb86b', delay: '-1s', note: 'JavaScript · Logic' },
  { id: 'PHP', cx: 250, cy: 155, r: 15, fill: '#2b9cff', delay: '-1.5s', note: 'PHP · Server CRUD' },
  { id: 'SQL', cx: 150, cy: 22, r: 11, fill: '#14172b', delay: '-2s', note: 'MySQL · Courses' },
];

function EducationMockup({ onInteract }) {
  const [selected, setSelected] = useState(EDU_NODES[0]);

  const handleSelect = (e, node) => {
    e.stopPropagation();
    onInteract?.();
    setSelected(node);
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 300 200"
        aria-hidden="true"
        className="w-[86%] h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      >
        <g fill="none">
          {EDU_NODES.map((n) => (
            <path
              key={n.id}
              className="pv-dash"
              stroke={selected.id === n.id ? n.fill : '#5b3df5'}
              strokeWidth={selected.id === n.id ? 3 : 2}
              opacity={selected.id === n.id ? 0.95 : 0.4}
              d={`M150 100L${n.cx} ${n.cy}`}
            />
          ))}
        </g>
        <circle cx="150" cy="100" r="26" fill="#5b3df5" />
        <path
          d="M142 100l6 6 11-12"
          stroke="#fff"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {EDU_NODES.map((n) => (
          <g
            key={n.id}
            onClick={(e) => handleSelect(e, n)}
            className="cursor-pointer"
          >
            <circle
              className="pv-node"
              style={{ animationDelay: n.delay }}
              cx={n.cx}
              cy={n.cy}
              r={selected.id === n.id ? n.r + 3 : n.r}
              fill={n.fill}
            />
          </g>
        ))}
      </svg>

      <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold text-[#14172b] shadow-sm whitespace-nowrap">
        {selected.note}
      </span>
    </div>
  );
}

export default function ProjectCard({
  project,
  onOpenCaseStudy,
  onPreviewImage,
  onInteractSound,
}) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);

    if (e.pointerType !== 'touch' && window.innerWidth >= 1024) {
      const rotateY = (x / rect.width - 0.5) * 6;
      const rotateX = (0.5 - y / rect.height) * 6;
      setTiltStyle({
        transform: `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`,
      });
    }
  };

  const handlePointerLeave = () => {
    setTiltStyle({});
  };

  return (
    <article
      ref={cardRef}
      data-cursor="hover"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={tiltStyle}
      className="project-carousel-card spotlight-card group flex flex-col rounded-3xl p-4 sm:p-5 overflow-hidden transition-transform duration-200 ease-out"
    >
      {/* Interactive Mini-UI Live Preview Stage */}
      <div
        className="relative z-10 mb-5 flex h-[210px] sm:h-[235px] items-center justify-center overflow-hidden rounded-2xl border border-black/5 dark:border-white/10"
        style={{ background: project.accentGradient }}
      >
        {/* Floating Live preview badge */}
        <span className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#14172b] shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00a58e] pulse-dot" />
          Try live
        </span>

        {/* Screenshot zoom button */}
        {project.image && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInteractSound?.();
              onPreviewImage?.(project);
            }}
            title={`View ${project.name} app screenshot`}
            aria-label={`View full screenshot of ${project.name}`}
            className="absolute top-3 right-3 z-20 inline-flex h-8 w-8 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-white/90 text-[#14172b] shadow-sm opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:scale-110 transition-all duration-200 cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        )}

        {project.mockupType === 'invoice' && <InvoiceAIMockup onInteract={onInteractSound} />}
        {project.mockupType === 'spendsync' && <SpendsyncMockup onInteract={onInteractSound} />}
        {project.mockupType === 'recipio' && <RecipioMockup onInteract={onInteractSound} />}
        {project.mockupType === 'cryptopulse' && <CryptoPulseMockup onInteract={onInteractSound} />}
        {project.mockupType === 'fintrackr' && <FinTrackrMockup onInteract={onInteractSound} />}
        {project.mockupType === 'education' && <EducationMockup onInteract={onInteractSound} />}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col px-1 sm:px-2 pb-1">
        <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
          <span
            className={`inline-flex items-center gap-1.5 font-bold ${
              project.isLiveConfigured ? 'text-[var(--ac2)]' : 'text-[var(--ac)]'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full bg-current ${
                project.isLiveConfigured ? 'pulse-dot' : ''
              }`}
            />
            {project.isLiveConfigured ? 'Live' : 'Source Code'}
          </span>
          <span className="font-medium text-[var(--mut)]">{project.categoryLabel}</span>
        </div>

        <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[var(--ink)] m-0 mb-2">
          {project.name}
        </h3>

        <p className="text-sm leading-relaxed text-[var(--mut)] mb-4">
          {project.description}
        </p>

        {/* Key Features */}
        <ul className="mb-5 space-y-1.5 text-xs text-[var(--mut)]">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ac)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-xs font-semibold text-[var(--ink)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-2">
          {project.isLiveConfigured ? (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs sm:text-sm font-bold text-[var(--bg)] hover:bg-[var(--ac)] hover:text-white transition-colors no-underline"
            >
              Live Demo
              <ExternalLink className="h-3.5 w-3.5" />
            </motion.a>
          ) : (
            project.image && (
              <motion.button
                type="button"
                onClick={() => {
                  onInteractSound?.();
                  onPreviewImage?.(project);
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs sm:text-sm font-bold text-[var(--bg)] hover:bg-[var(--ac)] hover:text-white transition-colors cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Screenshots
              </motion.button>
            )
          )}

          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            title={
              project.isGithubPlaceholder
                ? 'Configurable repository link (currently links to GitHub profile)'
                : `View ${project.name} source code on GitHub`
            }
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors no-underline ${
              project.isLiveConfigured || project.image
                ? 'border border-[var(--line)] bg-transparent text-[var(--ink)] hover:border-[var(--ink)]'
                : 'bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--ac)] hover:text-white'
            }`}
          >
            <Github className="h-3.5 w-3.5" />
            GitHub Code
          </motion.a>

          {project.caseStudy && (
            <motion.button
              type="button"
              onClick={() => {
                onInteractSound?.();
                onOpenCaseStudy?.(project);
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ac)]/30 bg-[var(--ac)]/10 px-3.5 py-2 text-xs font-bold text-[var(--ac)] hover:bg-[var(--ac)] hover:text-white transition-colors cursor-pointer"
            >
              <BookOpenText className="h-3.5 w-3.5" />
              Case Study
            </motion.button>
          )}
        </div>
      </div>
    </article>
  );
}
