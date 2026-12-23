import React, { useEffect, useRef, useState } from 'react';
import { SCHOOL_INFO, PUBLICATIONS } from '../constants';
import { PortalType, MenuSectionId } from '../types';
import { SchoolLogo } from './SchoolLogo';
import { SocialLinks } from './SocialLinks';
import { BannerIntro } from './BannerIntro';
import {
  GraduationCap,
  Menu,
  X,
  Sparkles,
  Phone,
  Calendar,
  Newspaper,
  Briefcase,
  ChevronDown,
  CreditCard,
  ShieldAlert,
  Info,
  Users,
  Compass,
  Award,
  Timer
} from 'lucide-react';

interface NavbarProps {
  onOpenAiChat: () => void;
  onOpenPortal: (type: PortalType) => void;
  onOpenMenuSection: (section: MenuSectionId) => void;
  /** Home page only: show the school introduction and main buttons in the banner. */
  showIntro?: boolean;
}

// Height of the compact bar that appears once the banner has scrolled away.
const STUCK_BAR = 56;

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAiChat,
  onOpenPortal,
  onOpenMenuSection,
  showIntro = false
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  // The floating menu lives on the banner; a slim bar takes over when the banner is scrolled away.
  useEffect(() => {
    const onScroll = () => {
      const el = bannerRef.current;
      setStuck(!!el && el.getBoundingClientRect().bottom <= STUCK_BAR);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  // 主页锚点
  const navLinks = [
    { label: '校内新闻', href: '/#news', icon: Newspaper },
    { label: '行事历', href: '/#calendar', icon: Calendar },
    { label: '统考倒数', href: '/#countdown', icon: Timer },
    { label: '招聘栏位', href: '/#recruitment', icon: Briefcase },
  ];

  // 菜单专区项目
  const menuItems: { id: MenuSectionId; label: string; desc: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'about', label: '关于日新', desc: '校训、愿景使命与 1918 年至今的校史', icon: Info },
    { id: 'organization', label: '学校组织', desc: '董事会、家教协会、行政单位与校友', icon: Users },
    { id: 'admission', label: '招生专区', desc: '初一报名、国际生、插班生与收费标准', icon: GraduationCap },
    { id: 'board', label: '董事会', desc: '第32届董事会成员名录', icon: Award },
    { id: 'furtherStudy', label: '升学情报', desc: '校友升学去向与大学资讯', icon: Compass },
    { id: 'joinUs', label: '加入我们', desc: '教职员福利、全职招聘与发展平台', icon: Briefcase },
  ];

  const linkCls =
    'relative px-3 py-2 rounded-lg text-sm font-semibold text-stone-700 hover:text-jitsin-red focus-visible:outline-2 focus-visible:outline-jitsin-red transition-colors flex items-center gap-1.5 ' +
    "after:content-[''] after:absolute after:left-3 after:right-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-amber-500 after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform";

  const aiBtn = (
    <button
      onClick={onOpenAiChat}
      className="ml-1 px-4 py-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-semibold text-xs shadow-md transition-all flex items-center gap-1.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
    >
      <Sparkles className="w-3.5 h-3.5 text-amber-200" />
      <span>AI 校园顾问</span>
    </button>
  );

  // Desktop menu items; `up` opens the dropdown above the bar (used by the floating bar at the foot of the banner).
  const desktopNav = (up: boolean) => (
    <nav className="flex items-center gap-1" aria-label="主导航">
      <div className="relative mr-1" onMouseLeave={() => setDropdownOpen(false)}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          onMouseEnter={() => setDropdownOpen(true)}
          aria-expanded={dropdownOpen}
          aria-haspopup="menu"
          className="px-4 py-2 rounded-full text-sm font-bold text-white bg-jitsin-red hover:bg-jitsin-deepred focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jitsin-red transition-colors flex items-center gap-1.5 shadow-sm"
        >
          <span>学校专区选单</span>
          <ChevronDown className={`w-4 h-4 text-amber-300 transition-transform ${dropdownOpen !== up ? 'rotate-180' : ''}`} />
        </button>

        {dropdownOpen && (
          <div className={`absolute left-0 w-72 z-50 ${up ? 'bottom-full pb-2' : 'top-full pt-2'}`}>
            <div role="menu" className="bg-white rounded-2xl shadow-xl border border-stone-200 p-2 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500 border-b border-stone-100">
                日新独中核心专栏
              </div>
              <div className="py-1">
                {menuItems.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <button
                      key={item.id}
                      role="menuitem"
                      onClick={() => {
                        setDropdownOpen(false);
                        onOpenMenuSection(item.id);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-stone-50 focus-visible:bg-stone-50 transition-colors flex items-start gap-2.5 group"
                    >
                      <div className="p-1.5 rounded-lg bg-stone-100 text-stone-600 group-hover:bg-amber-100 group-hover:text-jitsin-red mt-0.5">
                        <ItemIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-stone-800 group-hover:text-jitsin-red">{item.label}</div>
                        <div className="text-xs text-stone-500 line-clamp-1">{item.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="border-t border-stone-100 pt-1 grid grid-cols-2 gap-1">
                {[PUBLICATIONS.yearbook, PUBLICATIONS.magazine].map((p) => (
                  <a
                    key={p.id}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl hover:bg-stone-50 focus-visible:bg-stone-50 text-sm font-bold text-stone-800 hover:text-jitsin-red"
                  >
                    {p.title}
                    <span className="block text-[11px] font-normal text-stone-500">{p.subtitle}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {navLinks.map((item) => {
        const Icon = item.icon;
        return (
          <a key={item.href} href={item.href} className={linkCls}>
            <Icon className="w-4 h-4 text-jitsin-red/70" />
            {item.label}
          </a>
        );
      })}
      {aiBtn}
    </nav>
  );

  const mobileButtons = (
    <div className="flex items-center gap-2">
      <button
        onClick={onOpenAiChat}
        className="px-3.5 py-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-700 text-white text-xs flex items-center gap-1.5 font-semibold shadow-md"
        title="AI校园助手"
      >
        <Sparkles className="w-4 h-4 text-amber-200" />
        <span>AI问答</span>
      </button>
      <button
        onClick={() => setMobileMenuOpen(true)}
        className="w-10 h-10 rounded-full bg-white text-jitsin-deepred shadow-md flex items-center justify-center"
        aria-label="打开菜单"
        aria-expanded={mobileMenuOpen}
      >
        <Menu className="w-5 h-5" />
      </button>
    </div>
  );

  return (
    <header onKeyDown={(e) => { if (e.key === 'Escape') { setDropdownOpen(false); setMobileMenuOpen(false); } }}>
      {/* Motto + direct portal buttons */}
      <div className="bg-jitsin-red text-amber-200 px-4 py-1.5 tracking-wide">
        <div className="container mx-auto lg:px-4 flex flex-wrap justify-between items-center gap-2 text-[11px] sm:text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded text-[10px]">校训</span>
            <span className="font-serif">敬爱勤朴 · 弘扬日新精神 · 培育世纪栋梁</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-amber-300/80 hidden xl:inline">官方系统登录：</span>
            <button
              onClick={() => onOpenPortal('campus')}
              className="px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-amber-200 hover:text-white border border-amber-300/30 font-medium text-[11px] transition-all flex items-center gap-1 active:scale-95"
            >
              <GraduationCap className="w-3 h-3 text-amber-300" />
              <span>校园平台</span>
            </button>
            <button
              onClick={() => onOpenPortal('payment')}
              className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 hover:text-white border border-emerald-400/40 font-medium text-[11px] transition-all flex items-center gap-1 active:scale-95"
            >
              <CreditCard className="w-3 h-3 text-emerald-300" />
              <span>支付平台</span>
            </button>
            <button
              onClick={() => onOpenPortal('admin')}
              className="px-2.5 py-0.5 rounded-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-200 hover:text-white border border-blue-400/40 font-medium text-[11px] transition-all flex items-center gap-1 active:scale-95"
            >
              <ShieldAlert className="w-3 h-3 text-blue-300" />
              <span>行政单位</span>
            </button>
            <span className="text-amber-200/50 hidden md:inline">|</span>
            <SocialLinks size="sm" className="hidden md:flex" />
            <span className="text-amber-200/50 hidden md:inline">|</span>
            <span className="text-amber-100 text-[11px] hidden md:inline">
              <Phone className="w-3 h-3 inline text-amber-300 mr-1" />
              {SCHOOL_INFO.phone.split('/')[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Banner: campus artwork, school name top-left, floating menu bottom-right */}
      <div ref={bannerRef} className={`relative z-30 bg-[#efe7dd] ${showIntro ? 'h-[300px] sm:h-[clamp(260px,36vw,540px)] lg:h-[clamp(490px,34vw,540px)]' : 'h-[300px] sm:h-[clamp(230px,36vw,540px)]'}`}>
        <div className="absolute inset-0 overflow-hidden">
          {/* Whole artwork, anchored right; its left edge dissolves into the cream so the name sits on clean ground */}
          <img
            src="/banner/campus-art.jpg"
            alt=""
            width={2112}
            height={1168}
            fetchPriority="high"
            className="banner-art-in absolute right-0 bottom-0 h-[78%] sm:bottom-auto sm:-top-[4%] sm:h-[112%] w-auto max-w-none"
            style={{
              WebkitMaskImage: 'linear-gradient(to right, transparent 15%, #000 50%)',
              maskImage: 'linear-gradient(to right, transparent 15%, #000 50%)',
            }}
          />
          <div className="hidden lg:block absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-[#efe7dd] from-55% via-[#efe7dd]/90 to-transparent" aria-hidden="true" />
          <div className="sm:hidden absolute inset-x-0 top-[22%] h-10 bg-gradient-to-b from-[#efe7dd] to-transparent" aria-hidden="true" />
        </div>

        <div className="absolute left-0 top-0 inset-x-0">
          <div className="container mx-auto px-4 lg:px-8 pt-4 sm:pt-6">
            <a href="/" aria-label="大山脚日新独立中学 首页" className="banner-rise inline-flex items-center gap-3 sm:gap-5" style={{ '--d': '0.25s' } as React.CSSProperties}>
            <SchoolLogo size="xl" className="hidden sm:inline-flex" />
            <SchoolLogo size="lg" className="sm:hidden" />
            <img
              src="/banner/wordmark.png"
              alt="日新独立中学 JIT SIN INDEPENDENT HIGH SCHOOL"
              width={432}
              height={150}
              className="w-[min(54vw,380px)] h-auto mix-blend-multiply"
            />
            </a>
            {showIntro && (
              <div className="hidden lg:block mt-6">
                <BannerIntro onOpenAi={onOpenAiChat} onOpenMenuSection={onOpenMenuSection} />
              </div>
            )}
          </div>
        </div>

        {/* Floating menu (desktop) */}
        <div style={{ '--d': '1.1s' } as React.CSSProperties} className="banner-rise hidden lg:flex absolute bottom-0 right-0 bg-white rounded-tl-[28px] pl-7 pr-6 pt-3.5 pb-3 shadow-[-8px_-8px_28px_rgba(70,45,20,0.12)]">
          {desktopNav(false)}
        </div>
        {/* Floating buttons (mobile) */}
        <div style={{ '--d': '1.1s' } as React.CSSProperties} className="banner-rise lg:hidden absolute bottom-3 right-3">{mobileButtons}</div>
      </div>

      {showIntro && (
        <div className="lg:hidden bg-[#efe7dd] px-4 sm:px-8 pt-3 pb-6">
          <BannerIntro onOpenAi={onOpenAiChat} onOpenMenuSection={onOpenMenuSection} />
        </div>
      )}

      {/* Compact bar once the banner has scrolled away */}
      <div
        aria-hidden={!stuck}
        className={`fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur border-b border-stone-200 shadow-sm transition-transform duration-300 ease-out ${stuck ? 'translate-y-0' : '-translate-y-full invisible'}`}
      >
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between gap-4" style={{ height: STUCK_BAR }}>
          <a href="/" className="flex items-center gap-3 group" tabIndex={stuck ? 0 : -1}>
            <SchoolLogo size="sm" />
            <span className="flex flex-col">
              <span className="text-base sm:text-lg font-bold font-serif text-jitsin-deepred tracking-wide leading-tight">{SCHOOL_INFO.nameZh}</span>
              <span className="hidden sm:block text-[10px] tracking-wider font-semibold text-stone-500 uppercase leading-tight">{SCHOOL_INFO.nameEn}</span>
            </span>
          </a>
          <div className="hidden lg:block">{stuck && desktopNav(false)}</div>
          <div className="lg:hidden">{mobileButtons}</div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[70] bg-white px-4 pt-3 pb-6 space-y-3 overflow-y-auto animate-in slide-in-from-top duration-200" role="dialog" aria-modal="true" aria-label="网站菜单">
          <div className="flex items-center justify-between pb-2 border-b border-stone-200">
            <span className="font-serif font-bold text-jitsin-deepred">{SCHOOL_INFO.nameZh}</span>
            <button onClick={() => setMobileMenuOpen(false)} aria-label="关闭菜单" className="p-2 rounded-lg text-stone-700 hover:bg-stone-100"><X className="w-6 h-6" /></button>
          </div>
          
          {/* Mobile Portal Buttons */}
          <div className="bg-stone-50 p-3 rounded-2xl border border-stone-200">
            <span className="text-[11px] font-bold text-stone-500 uppercase block mb-2">三大系统快速登入</span>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPortal('campus');
                }}
                className="p-2 rounded-xl bg-white border border-stone-200 text-stone-800 text-xs font-semibold flex flex-col items-center gap-1 shadow-2xs hover:border-jitsin-red"
              >
                <GraduationCap className="w-4 h-4 text-jitsin-red" />
                <span>校园平台</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPortal('payment');
                }}
                className="p-2 rounded-xl bg-white border border-stone-200 text-stone-800 text-xs font-semibold flex flex-col items-center gap-1 shadow-2xs hover:border-emerald-600"
              >
                <CreditCard className="w-4 h-4 text-emerald-600" />
                <span>支付平台</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPortal('admin');
                }}
                className="p-2 rounded-xl bg-white border border-stone-200 text-stone-800 text-xs font-semibold flex flex-col items-center gap-1 shadow-2xs hover:border-blue-600"
              >
                <ShieldAlert className="w-4 h-4 text-blue-600" />
                <span>行政单位</span>
              </button>
            </div>
          </div>

          {/* School Menu Items */}
          <div>
            <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider px-2 block mb-1">
              学校专区专栏
            </span>
            <div className="grid grid-cols-2 gap-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenMenuSection(item.id);
                  }}
                  className="text-left px-3 py-2 rounded-xl bg-stone-100/70 hover:bg-stone-200 text-xs font-semibold text-stone-700"
                >
                  {item.label}
                </button>
              ))}
              {[PUBLICATIONS.yearbook, PUBLICATIONS.magazine].map((p) => (
                <a
                  key={p.id}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-left px-3 py-2 rounded-xl bg-stone-100/70 hover:bg-stone-200 text-xs font-semibold text-stone-700"
                >
                  {p.title}
                </a>
              ))}
            </div>
          </div>

          {/* Regular Anchors */}
          <div className="pt-2 border-t border-stone-100 space-y-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-stone-700 font-medium text-xs hover:bg-stone-100 hover:text-jitsin-red"
                >
                  <Icon className="w-4 h-4 text-jitsin-red" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAiChat();
              }}
              className="w-full py-2.5 rounded-xl bg-jitsin-red text-white font-medium text-xs flex items-center justify-center gap-2 shadow"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>开启 AI 校园智能咨询小管家</span>
            </button>
          </div>

        </div>
      )}
    </header>
  );
};
