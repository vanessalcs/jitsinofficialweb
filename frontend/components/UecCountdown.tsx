import React, { useState, useEffect } from 'react';
import { UEC_COUNTDOWNS } from '../constants';
import { Timer } from 'lucide-react';

const diff = (target: string) => {
  const ms = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    d: Math.floor(ms / 864e5),
    h: Math.floor(ms / 36e5) % 24,
    m: Math.floor(ms / 6e4) % 60,
    s: Math.floor(ms / 1e3) % 60,
  };
};

/** UEC countdown widget (sits beside the news on desktop). Same red-to-blue field as the hero. */
export const UecCountdown: React.FC<{ id?: string; className?: string }> = ({ id, className = '' }) => {
  const [idx, setIdx] = useState(0);
  const exam = UEC_COUNTDOWNS[idx] || UEC_COUNTDOWNS[0];
  const [t, setT] = useState(() => diff(exam.targetDate));

  useEffect(() => {
    setT(diff(exam.targetDate));
    const timer = setInterval(() => setT(diff(exam.targetDate)), 1000);
    return () => clearInterval(timer);
  }, [exam.targetDate]);

  const cells: [number, string][] = [[t.d, '天'], [t.h, '时'], [t.m, '分'], [t.s, '秒']];

  return (
    <section
      id={id}
      className={`scroll-mt-32 rounded-2xl bg-gradient-to-br from-jitsin-deepred via-stone-900 to-jitsin-deepblue text-white p-4 shadow-sm ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-1.5 text-amber-300 text-sm font-bold tracking-wide">
          <Timer className="w-4 h-4" />
          2027 统考倒数
        </div>
        <select
          value={idx}
          onChange={(e) => setIdx(Number(e.target.value))}
          aria-label="选择统考项目"
          className="max-w-[11rem] bg-white/10 border border-white/25 text-stone-100 text-[11px] rounded-lg px-2 py-1 focus:outline-none focus:border-amber-400"
        >
          {UEC_COUNTDOWNS.map((e, i) => (
            <option key={e.id} value={i} className="text-stone-900">{e.shortName}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-4 gap-2 text-center">
        {cells.map(([n, label]) => (
          <div key={label} className="rounded-xl bg-white/10 border border-white/10 py-2">
            <div className="text-2xl font-black font-display text-amber-300 leading-none tabular-nums">{String(n).padStart(2, '0')}</div>
            <div className="text-[11px] text-stone-300 mt-1">{label}</div>
          </div>
        ))}
      </div>
      {exam.durationText && <p className="text-[11px] text-stone-300 leading-snug mt-2.5">{exam.durationText}</p>}
    </section>
  );
};
