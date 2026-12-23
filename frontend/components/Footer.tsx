import React from 'react';
import { SCHOOL_INFO } from '../constants';
import { PortalType, MenuSectionId } from '../types';
import { SchoolLogo } from './SchoolLogo';
import { SocialLinks } from './SocialLinks';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Heart, GraduationCap, CreditCard, ShieldAlert } from 'lucide-react';

interface FooterProps {
  onOpenPortal: (type: PortalType) => void;
  onOpenMenuSection: (section: MenuSectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPortal, onOpenMenuSection }) => {
  return (
    <footer className="bg-stone-950 text-stone-400 text-xs sm:text-sm">
      <div className="flex h-1" aria-hidden="true">
        <div className="flex-1 bg-jitsin-red" />
        <div className="flex-1 bg-stone-100" />
        <div className="flex-1 bg-jitsin-blue" />
      </div>
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: About with Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="p-1.5 rounded-xl bg-stone-900 border border-stone-800">
                <SchoolLogo size="md" />
              </div>
              <div>
                <h3 className="font-bold font-serif text-white text-base">
                  {SCHOOL_INFO.nameZh}
                </h3>
                <p className="text-[10px] uppercase tracking-wider text-amber-300 font-sans">
                  {SCHOOL_INFO.nameEn}
                </p>
              </div>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              马来西亚华文独立中学卓越代表。立足南洋百年华教沃土，融通中西现代文明，致力培育兼具中华品格与全球竞争力之栋梁英才。
            </p>
            <div className="pt-1 text-stone-400 text-xs">
              <span className="font-semibold text-amber-300">校训：</span> 敬 · 爱 · 勤 · 朴
            </div>

            <div className="pt-1">
              <span className="text-[11px] text-stone-500 font-semibold block mb-2 uppercase">关注我们：</span>
              <SocialLinks />
            </div>

            {/* Portal buttons inside footer */}
            <div className="pt-2">
              <span className="text-[11px] text-stone-500 font-semibold block mb-2 uppercase">平台快捷通道：</span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => onOpenPortal('campus')}
                  className="px-2.5 py-1 rounded-lg bg-stone-900 border border-stone-800 hover:border-amber-400 text-stone-300 hover:text-white text-[11px] flex items-center gap-1"
                >
                  <GraduationCap className="w-3 h-3 text-amber-400" />
                  <span>校园平台</span>
                </button>
                <button
                  onClick={() => onOpenPortal('payment')}
                  className="px-2.5 py-1 rounded-lg bg-stone-900 border border-stone-800 hover:border-emerald-400 text-stone-300 hover:text-white text-[11px] flex items-center gap-1"
                >
                  <CreditCard className="w-3 h-3 text-emerald-400" />
                  <span>支付平台</span>
                </button>
                <button
                  onClick={() => onOpenPortal('admin')}
                  className="px-2.5 py-1 rounded-lg bg-stone-900 border border-stone-800 hover:border-blue-400 text-stone-300 hover:text-white text-[11px] flex items-center gap-1"
                >
                  <ShieldAlert className="w-3 h-3 text-blue-400" />
                  <span>行政单位</span>
                </button>
              </div>
            </div>
          </div>

          {/* Col 2: School Menu Sections List */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4 border-l-2 border-jitsin-red pl-2.5">
              学校专区与菜单
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => onOpenMenuSection('about')} 
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  关于日新 (校训与校史)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenMenuSection('organization')} 
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  学校组织 (行政单位与家教协会)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenMenuSection('admission')} 
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  招生专区 (报名、收费与课程)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenMenuSection('board')} 
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  董事会 (第32届董事会)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenMenuSection('furtherStudy')} 
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  升学情报 (校友升学去向)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenMenuSection('joinUs')} 
                  className="hover:text-amber-300 transition-colors text-left text-amber-300 font-semibold"
                >
                  加入我们 (教职员人才招聘)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Details */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4 border-l-2 border-jitsin-red pl-2.5">
              校务处联系
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>{SCHOOL_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{SCHOOL_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{SCHOOL_INFO.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>{SCHOOL_INFO.workingHours}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Public Transport & Campus Tour */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4 border-l-2 border-jitsin-red pl-2.5">
              莅临参观与交通
            </h4>
            <p className="text-xs text-stone-400 leading-relaxed mb-3">
              学校坐落于大山脚市中心核心地段，毗邻大山脚火车站（KTM ETS / Komuter）及主要巴士总站，交通极为便利。
            </p>
            <div className="p-3 bg-stone-900 rounded-xl border border-stone-800 text-xs">
              <span className="text-amber-300 font-semibold block mb-1">校园开放日与预约参观:</span>
              <span className="text-stone-400 text-[11px] block">
                欢迎各华小学生家长提前致电教务处安排校园向导与设施导览。
              </span>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} 大山脚日新独立中学 JIT SIN (IND) HIGH SCHOOL. 版权所有.</p>
          <div className="flex items-center gap-2">
            <span>百年华教 · 弦歌不辍</span>
            <span>·</span>
            <span className="flex items-center gap-1 text-stone-400">
              心系日新 <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
