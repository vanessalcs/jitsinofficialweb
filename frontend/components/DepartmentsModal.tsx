import React, { useEffect } from 'react';
import {
  X, ArrowUpRight, Building2, School, Dumbbell, Newspaper, FlaskConical, Users, BookOpen, Briefcase,
  Library, Home, Cloud, Scale, HeartHandshake, Languages, ShoppingBag, Trophy, Monitor,
  HandHeart, Calculator, LucideIcon
} from 'lucide-react';

interface Department {
  name: string;
  en: string;
  url?: string; // no url = not linked yet
  icon: LucideIcon;
}

// 名称、英文名与顺序均依照学校官网 https://www.jitsin-ind.edu.my/xzdw/ （由左至右、由上至下）
export const DEPARTMENTS: Department[] = [
  { name: '校长室', en: "Principal's Office", icon: School, url: 'https://sites.google.com/jitsin-ind.edu.my/principal/%E4%B8%BB%E9%A1%B5-main-page' },
  { name: '行政处', en: "Administrative Office", icon: Building2 },
  { name: '教务处', en: "Academic Department", icon: BookOpen, url: 'https://sites.google.com/jitsin-ind.edu.my/academic?usp=sharing' },
  { name: '训导处', en: "Discipline Department", icon: Scale, url: 'https://sites.google.com/jitsin-ind.edu.my/discipline/%E4%B8%BB%E9%A1%B5' },
  { name: '联课活动处', en: "Co-curricular Department", icon: Trophy, url: 'https://sites.google.com/jitsin-ind.edu.my/co-curriculum/%E8%81%94%E8%AF%BE%E6%B4%BB%E5%8A%A8%E5%A4%84' },
  { name: '体育处', en: "Physical Education Department", icon: Dumbbell, url: 'https://sites.google.com/jitsin-ind.edu.my/physical-education-dept/%E4%BD%93%E8%82%B2%E5%A4%84' },
  { name: '事务处', en: "General Affair Department", icon: Briefcase, url: 'https://sites.google.com/jitsin-ind.edu.my/general-affair?usp=sharing' },
  { name: '辅导处', en: "Counselling Department", icon: HeartHandshake, url: 'https://sites.google.com/jitsin-ind.edu.my/counsellingdepartment/%E9%A6%96%E9%A1%B5' },
  { name: '资讯处', en: "I.C.T. Department", icon: Monitor, url: 'https://sites.google.com/jitsin-ind.edu.my/ictdept2?usp=sharing' },
  { name: '出版处', en: "Publishing Department", icon: Newspaper, url: 'https://sites.google.com/jitsin-ind.edu.my/multimediacommunications/home' },
  { name: '图书馆', en: "Library", icon: Library, url: 'https://sites.google.com/jitsin-ind.edu.my/library/%E9%A6%96%E9%A1%B5' },
  { name: '英语中心', en: "English Language Centre", icon: Languages, url: 'https://sites.google.com/jitsin-ind.edu.my/jitsinindhighschool?usp=sharing' },
  { name: '特辅处', en: "Holistic Tutoring Department", icon: HandHeart, url: 'https://sites.google.com/jitsin-ind.edu.my/holistictutoringdepartment/%E9%A6%96%E9%A1%B5' },
  { name: '科学实验中心', en: "Science Centre", icon: FlaskConical, url: 'https://sites.google.com/jitsin-ind.edu.my/sciencecentre/%E4%B8%AD%E5%BF%83%E9%A6%96%E9%A1%B5' },
  { name: '舍务处', en: "Hostel", icon: Home, url: 'https://sites.google.com/jitsin-ind.edu.my/hostel/%E4%B8%BB%E9%A1%B5' },
  { name: '贩卖部', en: "Book Inventory", icon: ShoppingBag, url: 'https://sites.google.com/jitsin-ind.edu.my/bkshop/%E4%B8%BB%E9%A1%B5' },
  { name: '会计处', en: "Account Department", icon: Calculator, url: 'https://sites.google.com/jitsin-ind.edu.my/jsact/%E4%BC%9A%E8%AE%A1%E5%A4%84' },
  { name: '人事部', en: "Human Resource Department", icon: Users, url: 'https://sites.google.com/jitsin-ind.edu.my/jshr/home-%E4%B8%BB%E9%A1%B5?authuser=0' },
  { name: '日新云', en: "JS Cloud", icon: Cloud, url: 'https://cloud.jitsin-ind.edu.my/login' },
];

interface DepartmentsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DepartmentsModal: React.FC<DepartmentsModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="行政单位"
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-jitsin-deepred via-jitsin-red to-stone-900 text-white p-5 sm:p-6 relative flex-shrink-0">
          <button
            onClick={onClose}
            aria-label="关闭"
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <h3 className="text-xl sm:text-2xl font-bold font-serif">行政单位</h3>
          <p className="text-xs text-stone-300 mt-1 tracking-wide">Departments · 点击进入各单位网站</p>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto bg-stone-50">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {DEPARTMENTS.map(({ name, en, url, icon: Icon }) => (
              (() => {
              const card = (
                <>
                  <div className="w-11 h-11 rounded-xl bg-jitsin-red/10 text-jitsin-red group-hover:bg-jitsin-red group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-stone-900 font-serif flex items-center justify-center gap-1">
                      {name}
                      {url && <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-jitsin-red" />}
                    </div>
                    <div className="text-[10px] text-stone-500 mt-0.5 leading-tight">{en}</div>
                  </div>
                </>
              );
              const cls = 'group bg-white rounded-2xl border border-stone-200 p-4 flex flex-col items-center text-center gap-2 transition-all';
              return url ? (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className={cls + ' hover:border-jitsin-red hover:shadow-md'}>{card}</a>
              ) : (
                <div key={name} className={cls}>{card}</div>
              );
            })()
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
