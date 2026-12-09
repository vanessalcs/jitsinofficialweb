import React, { useState, useMemo } from 'react';
import { CALENDAR_EVENTS, MONTH_INFOS, CALENDAR_2027_METADATA } from '../constants';
import { CalendarEvent } from '../types';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Search, 
  Download, 
  Flame, 
  BookOpen, 
  GraduationCap, 
  Sun, 
  Award,
  Sparkles,
  Layers,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const CalendarSection: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState<number | 'all'>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const currentMonthData = useMemo(() => {
    if (selectedMonth === 'all') return null;
    return MONTH_INFOS.find(m => m.month === selectedMonth) || null;
  }, [selectedMonth]);

  const filteredEvents = useMemo(() => {
    return CALENDAR_EVENTS.filter((event) => {
      // 月份过滤
      if (selectedMonth !== 'all' && event.month !== selectedMonth) {
        return false;
      }
      // 类型过滤
      if (selectedType !== 'all' && event.type !== selectedType) {
        return false;
      }
      // 关键字搜索
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = event.title.toLowerCase().includes(query);
        const matchDesc = event.description.toLowerCase().includes(query);
        const matchPhase = event.termPhase?.toLowerCase().includes(query);
        if (!matchTitle && !matchDesc && !matchPhase) {
          return false;
        }
      }
      return true;
    });
  }, [selectedMonth, selectedType, searchQuery]);

  const getBadgeStyle = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'exam':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'holiday':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'activity':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'meeting':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'special':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      default:
        return 'bg-stone-50 text-stone-700 border-stone-200';
    }
  };

  const getTypeName = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'exam': return '考试与统考';
      case 'holiday': return '假期与节庆';
      case 'activity': return '学生活动';
      case 'meeting': return '行政与会议';
      case 'special': return '教师专业与观课';
      default: return '校务日程';
    }
  };

  return (
    <section id="calendar" className="py-20 bg-stone-100/70 border-y border-stone-200">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-jitsin-red/10 text-jitsin-red text-xs font-bold tracking-wider uppercase mb-2">
              <CalendarIcon className="w-4 h-4 text-amber-600" />
              <span>Academic Calendar 2027</span>
              <span className="w-1.5 h-1.5 rounded-full bg-jitsin-red"></span>
              <span className="text-[11px] font-semibold text-stone-600">第 7 版 (2.12.2026 核定)</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-stone-900">
              2027 年全校行事历
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
              依据日新独中校务处官方核定版本，统筹规划全年度12个月份、三个期考、J3/S3毕业考、全国独中统考、黄花艺术季、开学与休业典礼。
            </p>
          </div>

          {/* Quick Stat Pill */}
          <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-stone-200 shadow-2xs self-start lg:self-auto">
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-700 flex items-center justify-center font-bold text-lg font-display">
              194
            </div>
            <div>
              <span className="text-xs font-bold text-stone-900 block">全学年上课总日数</span>
              <span className="text-[11px] text-stone-500 block">各月份严格遵循教育部与独中工委会规程</span>
            </div>
          </div>
        </div>

        {/* Major Key Milestones Banners */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <div className="p-3.5 rounded-2xl bg-white border border-stone-200 shadow-2xs">
            <span className="text-[10px] font-bold text-red-600 uppercase block mb-0.5">3月22日 开考</span>
            <h4 className="text-xs sm:text-sm font-bold text-stone-900">第一期考及作业抽查</h4>
            <p className="text-[11px] text-stone-500 mt-1">涵盖初一至高三全科</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-stone-200 shadow-2xs">
            <span className="text-[10px] font-bold text-amber-600 uppercase block mb-0.5">4月19日 - 25日</span>
            <h4 className="text-xs sm:text-sm font-bold text-stone-900">日新黄花艺术季</h4>
            <p className="text-[11px] text-stone-500 mt-1">美展 · 毕业展 · 文化书展</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-stone-200 shadow-2xs">
            <span className="text-[10px] font-bold text-red-600 uppercase block mb-0.5">9月11日 举行</span>
            <h4 className="text-xs sm:text-sm font-bold text-stone-900">2028 初一新生入学试</h4>
            <p className="text-[11px] text-stone-500 mt-1">全槟及各华小新生招募</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-stone-200 shadow-2xs">
            <span className="text-[10px] font-bold text-jitsin-red uppercase block mb-0.5">10月18日 - 22日</span>
            <h4 className="text-xs sm:text-sm font-bold text-stone-900">全国华文独中董总统考</h4>
            <p className="text-[11px] text-stone-500 mt-1">高中与初中统考正式施考</p>
          </div>
        </div>

        {/* Filter Toolbar: Month Selection (Jan - Dec) */}
        <div className="bg-white p-3 sm:p-4 rounded-3xl border border-stone-200 shadow-xs mb-8 space-y-4">
          
          {/* Months Scrollable Row */}
          <div>
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-jitsin-red" />
                <span>选择月份 (Month Filter)</span>
              </span>
              {currentMonthData && (
                <span className="text-xs font-semibold text-jitsin-red bg-red-50 px-2 py-0.5 rounded-md border border-red-200">
                  {currentMonthData.nameZh}：上课天数 {currentMonthData.schoolDays} 天
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              <button
                onClick={() => setSelectedMonth('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  selectedMonth === 'all'
                    ? 'bg-stone-900 text-white shadow'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                全年全部 (All Year)
              </button>

              {MONTH_INFOS.map((m) => (
                <button
                  key={m.month}
                  onClick={() => setSelectedMonth(m.month)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap flex items-center gap-1 ${
                    selectedMonth === m.month
                      ? 'bg-jitsin-red text-white font-bold shadow'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  <span>{m.month}月</span>
                  <span className={`text-[10px] px-1 rounded ${selectedMonth === m.month ? 'bg-white/20 text-amber-200' : 'text-stone-400'}`}>
                    {m.schoolDays}天
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Secondary Controls: Search & Category */}
          <div className="pt-3 border-t border-stone-100 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            
            {/* Category tabs */}
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: '全部事件' },
                { id: 'exam', label: '统考与期考' },
                { id: 'holiday', label: '学校假期与特假' },
                { id: 'activity', label: '学生活动与庆典' },
                { id: 'special', label: '观课周与教师专业' },
                { id: 'meeting', label: '行政与家长日' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedType(tab.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                    selectedType === tab.id
                      ? 'bg-amber-500 text-stone-950 font-bold shadow-2xs'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Keyword search input */}
            <div className="relative w-full md:w-64">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索校历事件/统考/假期..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-stone-200 bg-stone-50 text-xs focus:outline-none focus:ring-2 focus:ring-jitsin-red/20 focus:border-jitsin-red"
              />
            </div>

          </div>
        </div>

        {/* Events Cards Grid */}
        {filteredEvents.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-stone-200">
            <CalendarIcon className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-stone-800">未找到符合条件的校历事件</h3>
            <p className="text-xs text-stone-500 mt-1">请尝试清除搜索关键词或切换至其他月份查看。</p>
            <button
              onClick={() => {
                setSelectedMonth('all');
                setSelectedType('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-stone-900 text-white text-xs font-semibold"
            >
              重置筛选条件
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredEvents.map((event) => {
              const monthName = MONTH_INFOS.find(m => m.month === event.month)?.nameEn.slice(0, 3).toUpperCase();

              return (
                <div
                  key={event.id}
                  className={`bg-white rounded-2xl p-5 border transition-all duration-200 flex gap-4 items-start relative group ${
                    event.isImportant
                      ? 'border-amber-300/80 shadow-md ring-1 ring-amber-400/20'
                      : 'border-stone-200/90 shadow-2xs hover:shadow-md'
                  }`}
                >
                  {/* Date badge */}
                  <div className={`flex-shrink-0 w-16 h-18 rounded-2xl flex flex-col items-center justify-center p-2 shadow-xs ${
                    event.type === 'exam'
                      ? 'bg-red-900 text-white'
                      : event.type === 'holiday'
                      ? 'bg-emerald-800 text-white'
                      : 'bg-stone-900 text-white'
                  }`}>
                    <span className="text-[10px] font-bold text-amber-300 tracking-wider">
                      {monthName}
                    </span>
                    <span className="text-2xl font-black font-display leading-none my-0.5">
                      {event.day}
                    </span>
                    <span className="text-[9px] text-stone-300">
                      {event.month}月
                    </span>
                  </div>

                  {/* Event details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1.5 mb-1.5">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(event.type)}`}>
                        {getTypeName(event.type)}
                      </span>
                      {event.termPhase && (
                        <span className="text-[10px] font-semibold text-amber-800 bg-amber-100/70 px-2 py-0.5 rounded truncate max-w-[130px]">
                          {event.termPhase}
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-sm sm:text-base text-stone-900 group-hover:text-jitsin-red transition-colors line-clamp-1 mb-1">
                      {event.title}
                    </h3>

                    <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
                      {event.description}
                    </p>

                    {event.date && (
                      <div className="mt-3 pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-400">
                        <span>日期：{event.date}</span>
                        {event.isImportant && (
                          <span className="text-amber-600 font-bold flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-amber-500" />
                            重大日程
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Academic Calendar Official Footer Download Bar */}
        <div className="mt-12 p-6 rounded-3xl bg-white border border-stone-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-jitsin-red text-amber-300 flex items-center justify-center font-bold shadow-md">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-base font-bold text-stone-900 font-serif">
                  {CALENDAR_2027_METADATA.version}
                </h4>
                <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                  官方核定
                </span>
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                包含初一新生入学考、三次期考、全校运动会、毕业典礼及全国华文独中董总统一考试。
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => alert(`已为师生及家长调取《${CALENDAR_2027_METADATA.version}》全部 194 天上课日程与考试节点明细。`)}
              className="flex-1 md:flex-none px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold shadow transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 text-amber-300" />
              <span>下载 2027 官方校历 (PDF)</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
