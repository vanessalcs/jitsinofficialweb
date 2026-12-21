import React, { useState } from 'react';
import { SCHOOL_INFO } from '../constants';
import { PortalType, MenuSectionId } from '../types';
import { SchoolLogo } from './SchoolLogo';
import { 
  GraduationCap, 
  Menu, 
  X, 
  Sparkles, 
  Phone, 
  Calendar, 
  Newspaper, 
  Clock, 
  Building2, 
  Briefcase,
  ChevronDown,
  CreditCard,
  ShieldAlert,
  Info,
  Users,
  Compass,
  Award
} from 'lucide-react';

interface NavbarProps {
  onOpenAiChat: () => void;
  onOpenPortal: (type: PortalType) => void;
  onOpenMenuSection: (section: MenuSectionId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenAiChat, 
  onOpenPortal, 
  onOpenMenuSection 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // 主页锚点
  const navLinks = [
    { label: '校内新闻', href: '/#news', icon: Newspaper },
    { label: '行事历', href: '/#calendar', icon: Calendar },
    { label: '统考倒数', href: '/#countdown', icon: Clock },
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

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-stone-200 shadow-xs">
      {/* School colours: red · white · blue */}
      <div className="flex h-1" aria-hidden="true">
        <div className="flex-1 bg-jitsin-red" />
        <div className="flex-1 bg-stone-100" />
        <div className="flex-1 bg-jitsin-blue" />
      </div>

      {/* Top Banner Alert Strip + Direct Portal Buttons */}
      <div className="bg-jitsin-red text-amber-200 text-xs px-4 py-1.5 flex justify-between items-center tracking-wide border-b border-amber-900/30">
        <div className="container mx-auto flex flex-wrap justify-between items-center gap-2 text-[11px] sm:text-xs">
          
          <div className="flex items-center space-x-2">
            <span className="font-semibold bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded text-[10px]">校训</span>
            <span className="font-serif">敬爱勤朴 · 弘扬日新精神 · 培育世纪栋梁</span>
          </div>

          {/* Quick Portal Switchers (Desktop) */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-amber-300/80 hidden xl:inline">官方系统登录：</span>
            
            {/* 1. 校园平台 */}
            <button
              onClick={() => onOpenPortal('campus')}
              className="px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-amber-200 hover:text-white border border-amber-300/30 font-medium text-[11px] transition-all flex items-center gap-1 active:scale-95"
            >
              <GraduationCap className="w-3 h-3 text-amber-300" />
              <span>校园平台</span>
            </button>

            {/* 2. 支付平台 */}
            <button
              onClick={() => onOpenPortal('payment')}
              className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 hover:text-white border border-emerald-400/40 font-medium text-[11px] transition-all flex items-center gap-1 active:scale-95"
            >
              <CreditCard className="w-3 h-3 text-emerald-300" />
              <span>支付平台</span>
            </button>

            {/* 3. 行政单位 */}
            <button
              onClick={() => onOpenPortal('admin')}
              className="px-2.5 py-0.5 rounded-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-200 hover:text-white border border-blue-400/40 font-medium text-[11px] transition-all flex items-center gap-1 active:scale-95"
            >
              <ShieldAlert className="w-3 h-3 text-blue-300" />
              <span>行政单位</span>
            </button>

            <span className="text-amber-200/50 hidden md:inline">|</span>
            <span className="text-stone-300 text-[11px] hidden md:inline">
              <Phone className="w-3 h-3 inline text-amber-300 mr-1" />
              {SCHOOL_INFO.phone.split('/')[0]}
            </span>
          </div>

        </div>
      </div>

      {/* Main Nav */}
      <div className="container mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand with Official Uploaded Shield Logo */}
        <a href="/" className="flex items-center gap-3.5 group">
          <div className="transition-transform group-hover:scale-105">
            <SchoolLogo size="md" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl font-bold font-serif text-jitsin-deepred tracking-wide">
              {SCHOOL_INFO.nameZh}
            </span>
            <span className="text-[10px] sm:text-xs tracking-wider font-semibold text-stone-500 font-sans uppercase">
              {SCHOOL_INFO.nameEn}
            </span>
          </div>
        </a>

        {/* Desktop Links + Dropdown Menu */}
        <nav className="hidden lg:flex items-center gap-1">
          
          {/* 深度菜单 Dropdown Menu */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onMouseEnter={() => setDropdownOpen(true)}
              className="px-3.5 py-2 rounded-lg text-sm font-bold text-jitsin-deepred bg-amber-50/70 border border-amber-200/70 hover:bg-amber-100/70 transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <span>学校专区选单</span>
              <ChevronDown className={`w-4 h-4 text-jitsin-red transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <div 
                onMouseLeave={() => setDropdownOpen(false)}
                className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-stone-200 p-2 z-50 animate-in fade-in zoom-in-95 duration-150"
              >
                <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-400 border-b border-stone-100">
                  日新独中核心专栏
                </div>
                <div className="py-1">
                  {menuItems.map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setDropdownOpen(false);
                          onOpenMenuSection(item.id);
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-stone-50 hover:text-jitsin-red transition-colors flex items-start gap-2.5 group"
                      >
                        <div className="p-1.5 rounded-lg bg-stone-100 text-stone-600 group-hover:bg-amber-100 group-hover:text-jitsin-red mt-0.5">
                          <ItemIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-stone-800 group-hover:text-jitsin-red">
                            {item.label}
                          </div>
                          <div className="text-[10px] text-stone-500 line-clamp-1">
                            {item.desc}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Anchor Links */}
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 rounded-lg text-sm font-medium text-stone-700 hover:text-jitsin-red hover:bg-stone-100 transition-colors flex items-center gap-1.5"
              >
                <Icon className="w-4 h-4 text-stone-400 group-hover:text-jitsin-red" />
                {item.label}
              </a>
            );
          })}

          {/* AI Helper trigger */}
          <button
            onClick={onOpenAiChat}
            className="ml-2 px-3.5 py-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-medium text-xs shadow-md transition-all flex items-center gap-1.5 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
            <span>AI 校园顾问</span>
          </button>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenAiChat}
            className="p-2 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 text-xs flex items-center gap-1 font-semibold"
            title="AI校园助手"
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="hidden xs:inline">AI问答</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-stone-700 hover:bg-stone-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl max-h-[85vh] overflow-y-auto animate-in slide-in-from-top duration-200">
          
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
