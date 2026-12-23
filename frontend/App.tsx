import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { UecCountdown } from './components/UecCountdown';
import { NewsSection } from './components/NewsSection';
import { CalendarSection } from './components/CalendarSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { RecruitmentSection } from './components/RecruitmentSection';
import { SideRail } from './components/SideRail';
import { AiAssistantModal } from './components/AiAssistantModal';
import { PortalModal } from './components/PortalModal';
import { DepartmentsModal } from './components/DepartmentsModal';
import { MenuContentModal } from './components/MenuContentModal';
import { Footer } from './components/Footer';
import { AboutPage } from './pages/AboutPage';
import { OrganizationPage } from './pages/OrganizationPage';
import { AdmissionPage } from './pages/AdmissionPage';
import { CalendarPage } from './pages/CalendarPage';
import { PortalType, MenuSectionId } from './types';
import { PORTAL_LINKS } from './constants';

export type SitePage = 'home' | 'about' | 'organization' | 'admission' | 'calendar';

// 菜单项目对应的独立页面；加入我们仍以弹窗显示
const MENU_TARGETS: Partial<Record<MenuSectionId, string>> = {
  about: '/about',
  organization: '/organization',
  board: '/organization#board',
  admission: '/admission',
  furtherStudy: '/admission#further-study',
};

const PAGE_TITLES: Record<SitePage, string> = {
  home: '大山脚日新独立中学 | JIT SIN (IND) HIGH SCHOOL',
  about: '关于日新 | 大山脚日新独立中学',
  organization: '学校组织 | 大山脚日新独立中学',
  admission: '招生专区 | 大山脚日新独立中学',
  calendar: '2027 年全校行事历 | 大山脚日新独立中学',
};

export default function App({ page = 'home' }: { page?: SitePage }) {
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [activePortal, setActivePortal] = useState<PortalType | null>(null);
  const [activeMenuSection, setActiveMenuSection] = useState<MenuSectionId | null>(null);

  // 校园平台 / 支付平台 go straight to the real sites; 行政单位 opens the departments directory.
  const handleOpenPortal = (type: PortalType) => {
    const url = PORTAL_LINKS[type];
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      setActivePortal(type);
    }
  };

  useEffect(() => {
    document.title = PAGE_TITLES[page];
    // 子页面的锚点（如 #board）在页面渲染后再滚动
    if (page !== 'home' && window.location.hash) {
      const el = document.getElementById(window.location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView(), 50);
    }
  }, [page]);

  const handleMenuSection = (section: MenuSectionId) => {
    const target = MENU_TARGETS[section];
    if (!target) {
      setActiveMenuSection(section);
      return;
    }
    const [path, hash] = target.split('#');
    if (window.location.pathname.replace(/\/+$/, '') === path) {
      const el = hash ? document.getElementById(hash) : null;
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.href = target;
  };

  const handleOpenRecruitment = () => {
    const el = document.getElementById('recruitment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 font-sans text-stone-800">
      {/* Navigation Header with Portal Buttons and Menu Dropdown */}
      <Navbar 
        onOpenAiChat={() => setIsAiOpen(true)}
        onOpenPortal={handleOpenPortal}
        onOpenMenuSection={handleMenuSection}
        showIntro={page === 'home'}
      />

      {/* Hero Showcase with Direct Portal Access & Section Prompts */}
      {page === 'home' && <HeroBanner
        onOpenPortal={handleOpenPortal}
        onOpenMenuSection={handleMenuSection}
      />}

      {/* Main Content Hub (home page: slim guide on the left, sections on the right) */}
      <div className="flex-1 flex flex-col 2xl:flex-row">
      {page === 'home' && <SideRail onOpenAi={() => setIsAiOpen(true)} onOpenPortal={handleOpenPortal} />}
      <main className="flex-1 min-w-0">
        {page === 'about' && <AboutPage />}
        {page === 'organization' && <OrganizationPage />}
        {page === 'admission' && <AdmissionPage />}
        {page === 'calendar' && <CalendarPage />}
        {page === 'home' && (<>
        {/* News leads; the countdown and a small calendar sit beside it as widgets */}
        <div className="bg-white">
          <div className="container mx-auto px-4 lg:px-8 py-10 lg:py-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_24rem] items-start">
            <div className="space-y-8 min-w-0">
              <NewsSection />
            </div>
            <div className="space-y-5 min-w-0">
              <UecCountdown id="countdown" />
              <CalendarSection />
            </div>
          </div>
        </div>

        <FacilitiesSection />
        <RecruitmentSection />
        </>)}
      </main>
      </div>

      {/* Footer */}
      <Footer 
        onOpenPortal={handleOpenPortal}
        onOpenMenuSection={handleMenuSection}
      />

      {/* AI Campus Assistant Modal */}
      <AiAssistantModal
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
      />

      {/* Portal Login Dialog (校园平台 / 支付平台 / 行政单位) */}
      <PortalModal
        portalType={activePortal === 'admin' ? null : activePortal}
        onClose={() => setActivePortal(null)}
      />

      {/* 行政单位: directory of department sites (same list as the school's original website) */}
      <DepartmentsModal
        isOpen={activePortal === 'admin'}
        onClose={() => setActivePortal(null)}
      />

      {/* Detailed Menu Modal (关于日新 / 学校组织 / 招生专区 / 董事会 / 升学情报 / 加入我们) */}
      <MenuContentModal
        sectionId={activeMenuSection}
        onClose={() => setActiveMenuSection(null)}
        onOpenRecruitment={handleOpenRecruitment}
      />
    </div>
  );
}
