import React from 'react';
import { PortalType, MenuSectionId } from '../types';
import {
  ShieldCheck,
  Award,
  Users,
  BookOpen,
  GraduationCap,
  CreditCard,
  ShieldAlert,
  ArrowUpRight
} from 'lucide-react';

interface HeroBannerProps {
  onOpenPortal: (type: PortalType) => void;
  onOpenMenuSection: (section: MenuSectionId) => void;
}

const PORTALS: {
  type: PortalType;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  tile: string;
  hover: string;
  title_hover: string;
}[] = [
  {
    type: 'campus',
    title: '校园平台 Jit Sin Portal',
    desc: '出勤、购买课本和簿册、打卡检查',
    icon: GraduationCap,
    tile: 'bg-amber-400/20 text-amber-300',
    hover: 'hover:border-amber-400/50',
    title_hover: 'group-hover:text-amber-300',
  },
  {
    type: 'payment',
    title: '学杂费线上支付平台 (Payment Portal)',
    desc: 'FPX网银/电子钱包缴交学费及收据查验',
    icon: CreditCard,
    tile: 'bg-emerald-400/20 text-emerald-300',
    hover: 'hover:border-emerald-400/50',
    title_hover: 'group-hover:text-emerald-300',
  },
  {
    type: 'admin',
    title: '行政单位 (Departments)',
    desc: '校长室、教务处、训导处等 18 个单位网站',
    icon: ShieldAlert,
    tile: 'bg-blue-400/20 text-blue-300',
    hover: 'hover:border-blue-400/50',
    title_hover: 'group-hover:text-blue-300',
  },
];

const STATS = [
  { icon: Award, value: '100%', text: '独中统考全科平均及格率高居前列' },
  { icon: BookOpen, value: '80,000+', text: '智慧图书馆馆藏纸本与数字图书' },
  { icon: Users, value: '2,000+', text: '在校高中及初中学生与教职人员' },
  { icon: ShieldCheck, value: '1918', text: '百年名校风雨同舟 · 培育海内外翘楚' },
];

/** Dark band under the banner: official portal logins and the school's key figures. */
export const HeroBanner: React.FC<HeroBannerProps> = ({ onOpenPortal, onOpenMenuSection }) => (
  <section className="relative overflow-hidden bg-gradient-to-r from-jitsin-deepred via-stone-900 to-jitsin-deepblue text-white">
    <div className="relative container mx-auto px-4 lg:px-8 py-8 sm:py-10">
      {/* Portal login hub */}
      <div className="bg-stone-950/70 border border-amber-400/25 p-5 sm:p-6 rounded-3xl shadow-2xl">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mb-4 pb-3 border-b border-stone-800">
          <div>
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">Single Sign-On</span>
            <h2 className="text-base sm:text-lg font-bold font-serif text-white">日新官方核心平台登入</h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-stone-400">
            <span>选择您的身份通道</span>
            <span aria-hidden="true">|</span>
            <span>探索日新专栏：</span>
            <button onClick={() => onOpenMenuSection('about')} className="hover:text-amber-300 underline underline-offset-2">关于日新</button>
            <span aria-hidden="true">·</span>
            <button onClick={() => onOpenMenuSection('board')} className="hover:text-amber-300 underline underline-offset-2">董事会</button>
            <span aria-hidden="true">·</span>
            <button onClick={() => onOpenMenuSection('furtherStudy')} className="hover:text-amber-300 underline underline-offset-2">升学情报</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {PORTALS.map(({ type, title, desc, icon: Icon, tile, hover, title_hover }) => (
            <button
              key={type}
              onClick={() => onOpenPortal(type)}
              className={`w-full text-left p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 ${hover} transition-all flex items-center justify-between gap-3 group`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${tile}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className={`font-bold text-sm text-white transition-colors ${title_hover}`}>{title}</h3>
                  <p className="text-[11px] text-stone-400">{desc}</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 shrink-0 text-stone-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          ))}
        </div>
      </div>

      {/* Key figures */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-5">
        {STATS.map(({ icon: Icon, value, text }) => (
          <div key={value} className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 text-amber-400 mb-1">
              <Icon className="w-5 h-5" />
              <span className="text-xl sm:text-2xl font-extrabold font-display">{value}</span>
            </div>
            <p className="text-xs text-stone-300">{text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
