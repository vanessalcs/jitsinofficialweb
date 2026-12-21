import React from 'react';
import { SCHOOL_INFO } from '../constants';
import { PortalType, MenuSectionId } from '../types';
import { SchoolLogo } from './SchoolLogo';
import { 
  ShieldCheck, 
  Award, 
  Users, 
  BookOpen, 
  ChevronRight, 
  Sparkles,
  GraduationCap,
  CreditCard,
  ShieldAlert,
  ArrowUpRight
} from 'lucide-react';

interface HeroBannerProps {
  onOpenAi: () => void;
  onOpenPortal: (type: PortalType) => void;
  onOpenMenuSection: (section: MenuSectionId) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ 
  onOpenAi, 
  onOpenPortal,
  onOpenMenuSection 
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-stone-900 via-stone-850 to-stone-900 text-white">
      {/* Background Graphic elements */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity scale-105 transform motion-safe:animate-pulse duration-[8000ms]"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80')`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-jitsin-deepred/95 via-stone-900/90 to-jitsin-deepblue/95" />

      {/* Traditional Pattern Glow */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-jitsin-blue/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-jitsin-crimson/30 blur-3xl pointer-events-none" />

      <div className="relative container mx-auto px-4 lg:px-8 py-14 sm:py-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Heading and intro */}
          <div className="lg:col-span-7">
            
            {/* Header Badge with Official Shield Logo */}
            <div className="flex items-center gap-4 mb-6">
              <div className="p-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl hover:rotate-3 transition-transform">
                <SchoolLogo size="lg" />
              </div>
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/30 text-amber-300 text-xs font-medium mb-1.5">
                  <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-ping" />
                  <span>创立于 1918 年 · 逾百年华文教育名校</span>
                </div>
                <div className="text-xs text-stone-300 tracking-wider font-semibold">
                  校训：敬 · 爱 · 勤 · 朴
                </div>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-serif tracking-tight leading-tight mb-4 text-stone-100">
              大山脚日新独立中学
            </h1>
            <p className="font-display tracking-widest text-amber-200/90 font-semibold text-sm sm:text-lg mb-6 uppercase">
              {SCHOOL_INFO.nameEn}
            </p>

            <p className="text-stone-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl font-normal">
              秉承「敬爱勤朴」之校训，深耕母语教育与全人品格培养。
              日新独中融汇中华传统文化底蕴与当代STEAM科技设备，为莘莘学子构筑通往全球顶尖学府与卓越人生的坚实桥梁。
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#facilities"
                className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold text-xs sm:text-sm shadow-lg hover:shadow-amber-500/25 transition-all flex items-center gap-2 group"
              >
                <span>浏览现代校园设备</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={() => onOpenMenuSection('admission')}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5"
              >
                <span>新生报考专区</span>
                <ArrowUpRight className="w-4 h-4 text-amber-300" />
              </button>

              <button
                onClick={onOpenAi}
                className="px-4 py-3 rounded-xl bg-jitsin-red/80 hover:bg-jitsin-red border border-amber-400/40 text-amber-200 text-xs sm:text-sm font-medium transition-all flex items-center gap-2 ml-auto sm:ml-0"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>智能招生向导</span>
              </button>
            </div>
          </div>

          {/* Right Column: Portal Login Hub Cards */}
          <div className="lg:col-span-5 bg-stone-950/70 border border-amber-400/25 p-6 rounded-3xl backdrop-blur-md shadow-2xl">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-800">
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">Single Sign-On</span>
                <h3 className="text-base font-bold font-serif text-white">日新官方核心平台登入</h3>
              </div>
              <span className="text-[11px] text-stone-400">选择您的身份通道</span>
            </div>

            <div className="space-y-3">
              {/* 1. 校园平台 */}
              <button
                onClick={() => onOpenPortal('campus')}
                className="w-full text-left p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/50 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white group-hover:text-amber-300 transition-colors">
                      校园平台 Jit Sin Portal
                    </h4>
                    <p className="text-[11px] text-stone-400">出勤、购买课本和簿册、打卡检查</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-500 group-hover:text-amber-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              {/* 2. 支付平台 */}
              <button
                onClick={() => onOpenPortal('payment')}
                className="w-full text-left p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-400/50 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white group-hover:text-emerald-300 transition-colors">
                      学杂费线上支付平台 (Fee Gateway)
                    </h4>
                    <p className="text-[11px] text-stone-400">FPX网银/电子钱包缴交学费及收据查验</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-500 group-hover:text-emerald-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              {/* 3. 行政单位 */}
              <button
                onClick={() => onOpenPortal('admin')}
                className="w-full text-left p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-400/50 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-400/20 text-blue-300 flex items-center justify-center">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white group-hover:text-blue-300 transition-colors">
                      行政单位 (Departments)
                    </h4>
                    <p className="text-[11px] text-stone-400">校长室、教务处、训导处等 18 个单位网站</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-500 group-hover:text-blue-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

            {/* Quick Menu shortcuts */}
            <div className="mt-4 pt-3 border-t border-stone-800/80 flex flex-wrap items-center justify-between text-[11px] text-stone-400">
              <span>探索日新专栏：</span>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => onOpenMenuSection('about')} 
                  className="hover:text-amber-300 underline underline-offset-2"
                >
                  关于日新
                </button>
                <span>·</span>
                <button 
                  onClick={() => onOpenMenuSection('board')} 
                  className="hover:text-amber-300 underline underline-offset-2"
                >
                  董事会
                </button>
                <span>·</span>
                <button 
                  onClick={() => onOpenMenuSection('furtherStudy')} 
                  className="hover:text-amber-300 underline underline-offset-2"
                >
                  升学情报
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Highlight Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-stone-800/80">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-amber-400 mb-1">
              <Award className="w-5 h-5" />
              <span className="text-2xl font-extrabold font-display">100%</span>
            </div>
            <p className="text-xs text-stone-300">独中统考全科平均及格率高居前列</p>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-amber-400 mb-1">
              <BookOpen className="w-5 h-5" />
              <span className="text-2xl font-extrabold font-display">80,000+</span>
            </div>
            <p className="text-xs text-stone-300">智慧图书馆馆藏纸本与数字图书</p>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-amber-400 mb-1">
              <Users className="w-5 h-5" />
              <span className="text-2xl font-extrabold font-display">2,000+</span>
            </div>
            <p className="text-xs text-stone-300">在校高中及初中学生与教职人员</p>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-amber-400 mb-1">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-2xl font-extrabold font-display">1918</span>
            </div>
            <p className="text-xs text-stone-300">百年名校风雨同舟 · 培育海内外翘楚</p>
          </div>
        </div>

      </div>
    </section>
  );
};
