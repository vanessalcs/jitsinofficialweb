import React, { useEffect, useState } from 'react';
import { Newspaper, CalendarDays, Building2, Briefcase, Sparkles, GraduationCap, CreditCard, ArrowUp, Phone, BookOpen, ArrowUpRight } from 'lucide-react';
import { SCHOOL_INFO, PUBLICATIONS } from '../constants';
import { PortalType } from '../types';

interface SideRailProps {
  onOpenAi: () => void;
  onOpenPortal: (type: PortalType) => void;
}

const SECTIONS = [
  { id: 'news', label: '校内新闻', icon: Newspaper },
  { id: 'calendar', label: '行事历', icon: CalendarDays },
  { id: 'facilities', label: '校园设施', icon: Building2 },
  { id: 'recruitment', label: '招聘栏位', icon: Briefcase },
] as const;

// Height of the sticky top bar, so a clicked section is not hidden underneath it.
const HEADER_OFFSET = 96;

/** Slim sticky guide shown on the left of the home page (desktop only). */
export const SideRail: React.FC<SideRailProps> = ({ onOpenAi, onOpenPortal }) => {
  const [active, setActive] = useState<string>('');

  // Highlight the section currently crossing the upper part of the screen.
  useEffect(() => {
    const onScroll = () => {
      let current = '';
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= HEADER_OFFSET + 40) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET + 8, behavior: 'smooth' });
  };

  const quick = 'w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-semibold transition-colors text-left';

  return (
    <aside className="hidden 2xl:block w-60 shrink-0 bg-white border-r border-stone-200">
      <div className="sticky top-24 p-4 space-y-4">
        <div>
          <div className="text-[10px] font-bold tracking-[0.18em] text-stone-400 uppercase px-1 mb-2">快速导览</div>
          <nav className="space-y-0.5">
            {SECTIONS.map(({ id, label, icon: Icon }) => {
              const on = active === id;
              return (
                <button
                  key={id}
                  onClick={() => go(id)}
                  className={`${quick} ${on ? 'bg-jitsin-blue text-white shadow-sm' : 'text-stone-600 hover:bg-jitsin-lightblue hover:text-jitsin-blue'}`}
                  aria-current={on ? 'true' : undefined}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${on ? 'text-amber-300' : 'text-stone-400'}`} />
                  {label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-stone-200 space-y-0.5">
          <div className="text-[10px] font-bold tracking-[0.18em] text-stone-400 uppercase px-1 mb-2">校刊与毕业刊</div>
          {[
            { ...PUBLICATIONS.yearbook, icon: GraduationCap },
            { ...PUBLICATIONS.magazine, icon: BookOpen },
          ].map(({ id, title, subtitle, url, icon: Icon }) => (
            <a
              key={id}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${quick} text-stone-700 hover:bg-jitsin-lightblue hover:text-jitsin-blue group`}
            >
              <Icon className="w-4 h-4 shrink-0 text-stone-400 group-hover:text-jitsin-blue" />
              <span className="flex-1 min-w-0">
                <span className="block leading-tight">{title}</span>
                <span className="block text-[10px] font-medium text-stone-500 leading-tight mt-0.5">{subtitle}</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-stone-400" />
            </a>
          ))}
        </div>

        <div className="pt-4 border-t border-stone-200 space-y-1.5">
          <div className="text-[10px] font-bold tracking-[0.18em] text-stone-400 uppercase px-1 mb-2">快捷入口</div>
          <button onClick={onOpenAi} className={`${quick} bg-amber-400 text-stone-900 hover:bg-amber-300`}>
            <Sparkles className="w-4 h-4 shrink-0" />
            AI 校园顾问
          </button>
          <button onClick={() => onOpenPortal('campus')} className={`${quick} text-stone-700 hover:bg-stone-100`}>
            <GraduationCap className="w-4 h-4 shrink-0 text-stone-400" />
            校园平台
          </button>
          <button onClick={() => onOpenPortal('payment')} className={`${quick} text-stone-700 hover:bg-stone-100`}>
            <CreditCard className="w-4 h-4 shrink-0 text-stone-400" />
            学杂费缴费
          </button>
        </div>

        <div className="pt-4 border-t border-stone-200 space-y-1 px-1">
          <a href={`tel:${SCHOOL_INFO.phone.split('/')[0].replace(/[^+\d]/g, '')}`} className="flex items-start gap-2 text-[11px] text-stone-500 hover:text-jitsin-red">
            <Phone className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            <span>{SCHOOL_INFO.phone}</span>
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-[11px] text-stone-400 hover:text-jitsin-red pt-1"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            回到顶部
          </button>
        </div>
      </div>
    </aside>
  );
};
