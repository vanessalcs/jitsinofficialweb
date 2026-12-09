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
      // 1. 关于日新
      case 'about':
        return (
          <div className="space-y-6">
            <div className="relative aspect-[21/9] rounded-2xl overflow-hidden bg-stone-900 shadow">
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80"
                alt="日新独中校园全景"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent flex items-end p-6">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20">
                    <SchoolLogo size="lg" />
                  </div>
                  <div>
                    <span className="text-amber-300 font-bold text-xs uppercase tracking-widest">百年名校 沧桑砥砺</span>
                    <h3 className="text-2xl font-bold font-serif text-white">创立于 1918 年 · 敬爱勤诚</h3>
                  </div>
                </div>
              </div>
            </div>

            <div className="prose prose-stone text-stone-700 text-sm leading-relaxed space-y-4">
              <p>
                <strong>大山脚日新独立中学 (JIT SIN (IND) HIGH SCHOOL)</strong> 位于马来西亚槟城威中大山脚，创校于1918年。历经风雨淬炼与百年耕耘，已发展成为马来西亚北部规模最大、学风最为鼎盛的全国华文独立中学之一。
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
                <div className="bg-amber-50/70 p-4 rounded-xl border border-amber-200">
                  <h4 className="font-bold text-jitsin-red text-sm mb-1">【办学理念与愿景】</h4>
                  <p className="text-xs text-stone-600">
                    传承中华优秀传统文化，兼纳世界多元先进科技。落实“德、智、体、群、美”五育并重之全人教育方针。
                  </p>
                </div>
                <div className="bg-stone-100 p-4 rounded-xl border border-stone-200">
                  <h4 className="font-bold text-stone-900 text-sm mb-1">【校训核心价值】</h4>
                  <p className="text-xs text-stone-600">
                    <strong>敬：</strong>敬重师长与真理；<strong>爱：</strong>仁爱社会与母校；<br/>
                    <strong>勤：</strong>勤奋求实敏于行；<strong>诚：</strong>诚挚笃实守信诺。
                  </p>
                </div>
              </div>
              <p>
                学校目前拥有逾两千名初中与高中学子，百余位学贯中西之专业专任师资。除董总华文独中统考课程外，更紧密衔接剑桥国际英文（CEFR）标准与前沿STEAM数理研习。
              </p>
            </div>
          </div>
        );

      // 2. 学校组织
      case 'organization':
        return (
          <div className="space-y-6">
            <div className="border-b border-stone-200 pb-4 flex items-center justify-between">
              <div>
                <h4 className="text-lg font-bold font-serif text-stone-900">学校行政领导与处室架构体系</h4>
                <p className="text-xs text-stone-500 mt-1">日新独立中学由董事会统筹护航，校长室总揽校务，下设七大专业行政处室：</p>
              </div>
              <SchoolLogo size="md" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <span className="font-bold text-jitsin-red block mb-1">校长室与行政助理处</span>
                <span className="text-stone-600">掌理全校办学方针、教学发展规划、对外公关与重大校政推动。</span>
              </div>
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <span className="font-bold text-jitsin-red block mb-1">教务处 (Academic Affairs)</span>
                <span className="text-stone-600">负责教学课程大纲、统考排课、期末考核试务、升留级与教师进修研讨。</span>
              </div>
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <span className="font-bold text-jitsin-red block mb-1">训导处 (Discipline Dept)</span>
                <span className="text-stone-600">落实学生品格生活常规、礼仪修养、校规督导与风纪纠察队培训。</span>
              </div>
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <span className="font-bold text-jitsin-red block mb-1">联课活动处 (Co-Curricular Dept)</span>
                <span className="text-stone-600">统领学术、文艺、音乐、体育及服务类逾45个学生社团活动。</span>
              </div>
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <span className="font-bold text-jitsin-red block mb-1">辅导处 (Counseling Center)</span>
                <span className="text-stone-600">提供学生心理健康疏导、生涯升学择业定向与亲职家庭教育。</span>
              </div>
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <span className="font-bold text-jitsin-red block mb-1">总务与资讯处 (Admin & IT)</span>
                <span className="text-stone-600">校舍设备修缮、智慧校园机房维护、安全门禁与后勤保障。</span>
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200/80 text-xs text-amber-900">
              <span className="font-bold block mb-1">日新独中家长教师联谊会 (PTA)：</span>
              建立畅通家校对话机制，定期举办家长教育日与亲子志工活动，是学校稳健发展的坚强后盾。
            </div>
          </div>
        );

      // 3. 招生专区
      case 'admission':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-jitsin-red to-jitsin-deepred text-white p-5 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-3">
              <div>
                <span className="text-amber-300 text-xs font-semibold uppercase">2026 年度初一新生招募</span>
                <h4 className="text-xl font-bold font-serif text-white">初一新生入学考试与保送报名</h4>
              </div>
              <a
                href={`mailto:${SCHOOL_INFO.admissionEmail}`}
                className="px-4 py-2 rounded-xl bg-amber-400 text-stone-950 font-bold text-xs hover:bg-amber-300 transition-colors self-start sm:self-auto"
              >
                咨询招生处
              </a>
            </div>

            <div className="space-y-3 text-xs text-stone-700">
              <h5 className="font-bold text-stone-900 text-sm">【招考报名流程与报考资格】</h5>
              <ol className="list-decimal list-inside space-y-1.5 pl-1 leading-relaxed">
                <li><strong>报考资格：</strong>凡华小六年级应届毕业生，品行良好无严重违纪记录者均可报考。</li>
                <li><strong>保送资格：</strong>各华小学生在校成绩优异者或课外活动代表州队者，可申请免试保送。</li>
                <li><strong>入学试考试科目：</strong>华文、国文 (Bahasa Melayu)、英文 (English) 以及数学。</li>
                <li><strong>清寒与卓越奖学金：</strong>学校特设全额学杂费减免奖助学金，确保无学生因家境辍学。</li>
              </ol>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-stone-100 rounded-xl">
                <span className="font-bold text-stone-800 block">招生处热线：</span>
                <span className="text-stone-600">{SCHOOL_INFO.phone}</span>
              </div>
              <div className="p-3 bg-stone-100 rounded-xl">
                <span className="font-bold text-stone-800 block">招生专职电邮：</span>
                <span className="text-stone-600">{SCHOOL_INFO.admissionEmail}</span>
              </div>
            </div>
          </div>
        );

      // 4. 董事会
      case 'board':
        return (
          <div className="space-y-6">
            <div className="border-b border-stone-200 pb-3">
              <h4 className="text-lg font-bold font-serif text-stone-900">大山脚日新独立中学 董事会</h4>
              <p className="text-xs text-stone-500 mt-0.5">华社先贤鼎力扶持 · 历届董事秉持无私奉献精神护航华教</p>
            </div>

            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 text-xs text-stone-700 leading-relaxed">
              大山脚日新独中能拥有今日之巍峨校舍与卓越校誉，端赖大山脚福德正神会、日新校友会、威省华社贤达及董事会历任长辈百年来前赴后继、倾囊相助之伟大精神。
            </div>

            <div className="space-y-2.5 text-xs">
              <h5 className="font-bold text-stone-900 text-xs uppercase tracking-wider">现任董事会核心领导层 (部分名录)</h5>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <div className="p-2.5 bg-amber-50/60 rounded-lg border border-amber-200">
                  <span className="text-[10px] text-stone-500 block">董事长</span>
                  <strong className="text-stone-800">拿督斯里杨云贵</strong>
                </div>
                <div className="p-2.5 bg-stone-100 rounded-lg">
                  <span className="text-[10px] text-stone-500 block">署理董事长</span>
                  <strong className="text-stone-800">拿督陈行庆</strong>
                </div>
                <div className="p-2.5 bg-stone-100 rounded-lg">
                  <span className="text-[10px] text-stone-500 block">副董事长</span>
                  <strong className="text-stone-800">拿督马良生 等</strong>
                </div>
                <div className="p-2.5 bg-stone-100 rounded-lg">
                  <span className="text-[10px] text-stone-500 block">总务</span>
                  <strong className="text-stone-800">拿督伍汉勋</strong>
                </div>
                <div className="p-2.5 bg-stone-100 rounded-lg">
                  <span className="text-[10px] text-stone-500 block">财政</span>
                  <strong className="text-stone-800">叶燕洲 先生</strong>
                </div>
                <div className="p-2.5 bg-stone-100 rounded-lg">
                  <span className="text-[10px] text-stone-500 block">常务董事</span>
                  <strong className="text-stone-800">社会贤达与校友联合组成</strong>
                </div>
              </div>
            </div>
          </div>
        );

      // 5. 升学情报
      case 'furtherStudy':
        return (
          <div className="space-y-6">
            <div className="border-b border-stone-200 pb-3">
              <h4 className="text-lg font-bold font-serif text-stone-900">独中统考文凭全球公认 · 毕业生升学指南</h4>
              <p className="text-xs text-stone-500 mt-0.5">华文独中统考 (UEC) 受全球数百所顶尖大学认可直接报读本科：</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <span className="font-bold text-jitsin-red block mb-1">中国大陆及港澳地区高校</span>
                <span className="text-stone-600">北京大学、清华大学、复旦大学、浙江大学、香港大学、香港中文大学直通保送与奖学金渠道。</span>
              </div>
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <span className="font-bold text-jitsin-red block mb-1">台湾顶尖大学联合分发</span>
                <span className="text-stone-600">国立台湾大学、清华大学、成功大学、阳明交通大学免试推荐与海外侨生录取体系。</span>
              </div>
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <span className="font-bold text-jitsin-red block mb-1">新加坡国立及南洋理工大学</span>
                <span className="text-stone-600">接受高三统考各科优等（A1/A2）直接凭统考成绩报读新加坡南洋理工(NTU)与国大(NUS)。</span>
              </div>
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <span className="font-bold text-jitsin-red block mb-1">欧美澳纽英语系名校</span>
                <span className="text-stone-600">英国罗素大学集团、澳洲八大盟校（墨尔本大学、悉尼大学等）直接承认UEC高中统考等同A-Level资质。</span>
              </div>
            </div>

            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-950 flex items-center justify-between">
              <div>
                <span className="font-bold block">辅导处常年升学展与大学招生讲座</span>
                <span>每年举办逾30场海内外大学驻马招生组一对一保送咨询。</span>
              </div>
              <span className="font-bold text-emerald-700 whitespace-nowrap ml-3">85%+ 本科升学率</span>
            </div>
          </div>
        );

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
