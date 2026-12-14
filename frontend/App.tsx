import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { UecCountdown } from './components/UecCountdown';
import { NewsSection } from './components/NewsSection';
import { CalendarSection } from './components/CalendarSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { RecruitmentSection } from './components/RecruitmentSection';
import { AiAssistantModal } from './components/AiAssistantModal';
import { PortalModal } from './components/PortalModal';
import { DepartmentsModal } from './components/DepartmentsModal';
import { MenuContentModal } from './components/MenuContentModal';
import { Footer } from './components/Footer';
import { PortalType, MenuSectionId } from './types';
import { PORTAL_LINKS } from './constants';

export default function App() {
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
        onOpenMenuSection={(section) => setActiveMenuSection(section)}
      />

      {/* Hero Showcase with Direct Portal Access & Section Prompts */}
      <HeroBanner 
        onOpenAi={() => setIsAiOpen(true)}
        onOpenPortal={handleOpenPortal}
        onOpenMenuSection={(section) => setActiveMenuSection(section)}
      />

      {/* Main Content Hub */}
      <main className="flex-1">
        {/* 1. UEC Unified Examination Countdown */}
        <UecCountdown />

        {/* 2. School News & Updates */}
        <NewsSection />

        {/* 3. Academic Calendar & Schedule */}
        <CalendarSection />

        {/* 4. Campus Facilities Showcase (Open for public, students, parents) */}
        <FacilitiesSection />

        {/* 5. Career & Staff Recruitment */}
        <RecruitmentSection />
      </main>

      {/* Footer */}
      <Footer 
        onOpenPortal={handleOpenPortal}
        onOpenMenuSection={(section) => setActiveMenuSection(section)}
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
