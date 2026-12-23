import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { CalendarFull } from '../components/CalendarSection';

/** Stand-alone page for the full-year academic calendar (/calendar). */
export const CalendarPage: React.FC = () => (
  <div className="bg-stone-100/70 min-h-[70vh] pb-10">
    <div className="container mx-auto px-4 lg:px-8 pt-6">
      <a href="/#calendar" className="inline-flex items-center gap-1.5 text-sm font-semibold text-jitsin-red hover:underline">
        <ArrowLeft className="w-4 h-4" />
        返回首页
      </a>
    </div>
    <div className="container mx-auto px-0 sm:px-2 lg:px-4">
      <CalendarFull />
    </div>
  </div>
);
