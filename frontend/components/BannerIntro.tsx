import React from 'react';
import { ChevronRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { MenuSectionId } from '../types';

interface BannerIntroProps {
  onOpenAi: () => void;
  onOpenMenuSection: (section: MenuSectionId) => void;
}

/** School introduction and main calls to action; sits on the cream ground of the banner. */
export const BannerIntro: React.FC<BannerIntroProps> = ({ onOpenAi, onOpenMenuSection }) => (
  <div>
    <div className="banner-rise flex flex-wrap items-center gap-x-4 gap-y-2 mb-4" style={{ '--d': '0.6s' } as React.CSSProperties}>
      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-[13px] font-bold">
        <span className="h-2 w-2 rounded-full bg-amber-600" />
        创立于 1918 年 · 逾百年华文教育名校
      </span>
      <span className="text-[13px] text-stone-800 tracking-wider font-bold">校训：敬 · 爱 · 勤 · 朴</span>
    </div>

    <p style={{ '--d': '0.8s' } as React.CSSProperties} className="banner-rise text-stone-900 font-semibold text-[17px] sm:text-lg lg:text-[19px] leading-[2] tracking-[0.06em] sm:max-w-2xl lg:max-w-[31rem]">
      秉承「敬爱勤朴」之校训，深耕母语教育与全人品格培养。
      日新独中融汇中华传统文化底蕴与当代STEAM科技设备，为莘莘学子构筑通往全球顶尖学府与卓越人生的坚实桥梁。
    </p>

    <div className="banner-rise flex flex-wrap items-center gap-3 mt-7" style={{ '--d': '1s' } as React.CSSProperties}>
      <a
        href="#facilities"
        className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold text-xs sm:text-sm shadow-sm transition-colors flex items-center gap-1.5 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
      >
        <span>浏览现代校园设备</span>
        <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </a>
      <button
        onClick={() => onOpenMenuSection('admission')}
        className="px-4 py-2.5 rounded-xl bg-white hover:bg-stone-50 text-stone-900 border border-stone-300 font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jitsin-red"
      >
        <span>新生报考专区</span>
        <ArrowUpRight className="w-4 h-4 text-jitsin-red" />
      </button>
      <button
        onClick={onOpenAi}
        className="px-4 py-2.5 rounded-xl bg-jitsin-red hover:bg-jitsin-deepred text-white font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jitsin-red"
      >
        <Sparkles className="w-4 h-4 text-amber-300" />
        <span>智能招生向导</span>
      </button>
    </div>
  </div>
);
