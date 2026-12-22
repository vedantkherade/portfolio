import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

function getISTTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    })
      .format(new Date())
      .toUpperCase();
  } catch {
    return '';
  }
}

export default function LiveClock({ className = '' }) {
  const [time, setTime] = useState(getISTTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(getISTTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] font-bold text-[var(--mut)] ${className}`}
      title="Local time in India (IST)"
    >
      <Clock className="h-3 w-3 text-[var(--ac2)] shrink-0" />
      <span className="tabular-nums text-[var(--ink)]">{time}</span>
      <span>IST</span>
    </span>
  );
}
