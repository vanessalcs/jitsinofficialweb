import React from 'react';
import { MenuSectionId } from '../types';
import { SCHOOL_INFO, RECRUITMENT_LIST } from '../constants';
import { SchoolLogo } from './SchoolLogo';
import { 
  X, 
  BookOpen, 
  Award, 
  Users, 
  GraduationCap, 
  Building2, 
  HeartHandshake, 
  MapPin, 
  CheckCircle2, 
  ExternalLink,
  Briefcase,
  ChevronRight,
  Globe2
} from 'lucide-react';

interface MenuContentModalProps {
  sectionId: MenuSectionId | null;
  onClose: () => void;
  onOpenRecruitment: () => void;
}

export const MenuContentModal: React.FC<MenuContentModalProps> = ({ 
  sectionId, 
  onClose,
  onOpenRecruitment 
}) => {
  if (!sectionId) return null;

  const renderContent = () => {
    switch (sectionId) {
      // 6. 加入我们
      case 'joinUs':
        return (
          <div className="space-y-6">
            <div className="border-b border-stone-200 pb-3">
              <h4 className="text-lg font-bold font-serif text-stone-900">加入日新 · 施展教育宏图</h4>
              <p className="text-xs text-stone-500 mt-0.5">欢迎有教育热忱、崇高师德之精英加盟日新独中教职员团队：</p>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-stone-900 text-xs">【日新教职员福利体系】</h5>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <span className="font-bold text-stone-800 block">法定保障</span>
                  <span className="text-stone-600">按最高标准缴存 EPF、SOCSO、EIS，并提供住院人寿医疗团险。</span>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <span className="font-bold text-stone-800 block">教学进修</span>
                  <span className="text-stone-600">全额赞助攻读教育学专业文凭（Dip. Ed）及国内外研修津贴。</span>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <span className="font-bold text-stone-800 block">节庆津贴</span>
                  <span className="text-stone-600">年终花红、教师节特别奖励金、子女就读日新学费全免。</span>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <span className="font-bold text-stone-800 block">外坡教师宿舍</span>
                  <span className="text-stone-600">免费提供外坡单身教师舒适空调独立套房。</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs text-stone-500">目前共有 {RECRUITMENT_LIST.length} 个在招职位开放申请</span>
              <button
                onClick={() => {
                  onClose();
                  onOpenRecruitment();
                }}
                className="px-5 py-2.5 rounded-xl bg-jitsin-red text-white text-xs font-bold hover:bg-jitsin-deepred transition-colors flex items-center gap-1.5 shadow"
              >
                <Briefcase className="w-4 h-4" />
                <span>前往招聘栏位查看与申请</span>
              </button>
            </div>
          </div>
        );
    }
  };

  const getTitle = () => {
    switch (sectionId) {
      case 'about': return '关于日新 (About Jit Sin)';
      case 'organization': return '学校组织 (Organization Structure)';
      case 'admission': return '招生专区 (Admissions Portal)';
      case 'board': return '董事会 (Board of Directors)';
      case 'furtherStudy': return '升学情报 (Higher Education Guide)';
      case 'joinUs': return '加入我们 (Join Our Faculty)';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 animate-in zoom-in-95 duration-200 relative">
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-stone-200 px-6 py-4 flex items-center justify-between z-10">
          <h3 className="text-lg font-bold font-serif text-jitsin-deepred flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-jitsin-red" />
            {getTitle()}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {renderContent()}
        </div>

        {/* Footer */}
        <div className="bg-stone-50 px-6 py-4 border-t border-stone-200 flex justify-between items-center text-xs text-stone-500">
          <span>大山脚日新独立中学 官方发布</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-stone-900 text-white font-semibold hover:bg-stone-800 transition-colors"
          >
            关闭视窗
          </button>
        </div>
      </div>
    </div>
  );
};
