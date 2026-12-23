import React, { useState } from 'react';
import { CALENDAR_EVENTS, CALENDAR_UPDATED, CALENDAR_VERSION, SCHOOL_DAYS } from '../calendarData';
import { CalendarEvent, CalendarEventType } from '../types';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, LayoutGrid, List, Maximize2, Search } from 'lucide-react';

const YEAR = 2027;
const MONTHS = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
const WEEKDAYS = ['一', '二', '三', '四', '五', '六', '日'];

const TYPES: Record<CalendarEventType, { label: string; badge: string }> = {
  exam: { label: '考试与统考', badge: 'bg-red-50 text-red-700 border-red-200' },
  holiday: { label: '假期与节日', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  activity: { label: '活动与典礼', badge: 'bg-amber-50 text-amber-800 border-amber-200' },
  meeting: { label: '会议与班会', badge: 'bg-blue-50 text-blue-700 border-blue-200' },
};

const pad = (n: number) => String(n).padStart(2, '0');
const toIso = (month: number, day: number) => `${YEAR}-${pad(month + 1)}-${pad(day)}`;
const shortDate = (iso: string) => `${Number(iso.slice(8))}/${Number(iso.slice(5, 7))}`;
const dateLabel = (e: CalendarEvent) =>
  e.endDate ? `${shortDate(e.date)} – ${shortDate(e.endDate)}` : shortDate(e.date);

// 超过一个月的长期项目（如文学奖征稿）只在首尾两天标示，避免占满整个月历
const isLongRunning = (e: CalendarEvent) =>
  !!e.endDate && Date.parse(e.endDate) - Date.parse(e.date) > 31 * 86400000;

const fallsOn = (e: CalendarEvent, iso: string) => {
  if (!e.endDate) return e.date === iso;
  if (isLongRunning(e)) return e.date === iso || e.endDate === iso;
  return iso >= e.date && iso <= e.endDate;
};

// 当年打开时显示本月，其余时间从一月开始
const initialMonth = () => {
  const now = new Date();
  return now.getFullYear() === YEAR ? now.getMonth() : 0;
};

export const CalendarFull: React.FC = () => {
  const [month, setMonth] = useState(initialMonth);
  const [type, setType] = useState<CalendarEventType | 'all'>('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [query, setQuery] = useState('');
  const [selectedIso, setSelectedIso] = useState<string | null>(null); // day tapped on the phone grid

  const events = CALENDAR_EVENTS.filter((e) => type === 'all' || e.type === type);

  const monthStart = toIso(month, 1);
  const daysInMonth = new Date(YEAR, month + 1, 0).getDate();
  const monthEnd = toIso(month, daysInMonth);
  const leadingBlanks = (new Date(YEAR, month, 1).getDay() + 6) % 7; // 星期一为首列

  // 搜索时查找全年，否则只列出本月
  const keyword = query.trim().toLowerCase();
  const listed = events
    .filter((e) =>
      keyword
        ? e.title.toLowerCase().includes(keyword)
        : e.date <= monthEnd && (e.endDate ?? e.date) >= monthStart
    )
    .sort((a, b) => a.date.localeCompare(b.date));

  const viewButton = (id: 'grid' | 'list', label: string, Icon: typeof List) => (
    <button
      onClick={() => setView(id)}
      aria-label={label}
      aria-pressed={view === id}
      title={label}
      className={`p-2 rounded-lg ${view === id ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500'}`}
    >
      <Icon className="w-4 h-4" />
    </button>
  );

  // The month grid and the event list sit side by side while browsing a month; searching or list view uses the list alone.
  const sideBySide = view === 'grid' && !keyword;

  // Phone version: a compact grid that fits the screen (a dot per event type); tap a day to read its events.
  const DOT: Record<CalendarEventType, string> = {
    exam: 'bg-red-500',
    holiday: 'bg-emerald-500',
    activity: 'bg-amber-500',
    meeting: 'bg-blue-500',
  };
  const now = new Date();
  const todayIso = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`; // local date, not UTC
  const selectedInMonth = selectedIso && selectedIso >= monthStart && selectedIso <= monthEnd ? selectedIso : null;
  const selectedEvents = selectedInMonth ? events.filter((e) => fallsOn(e, selectedInMonth)) : [];

  const compactGrid = (
    <div className="md:hidden bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
      <div className="grid grid-cols-[repeat(7,minmax(0,1fr))] border-b border-stone-200 bg-stone-50 text-center text-[11px] font-bold text-stone-600 py-2">
        {WEEKDAYS.map((d, i) => (
          <div key={d} className={i > 4 ? 'text-jitsin-red' : ''}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-[repeat(7,minmax(0,1fr))] gap-px bg-stone-100">
        {Array.from({ length: leadingBlanks }, (_, i) => (
          <div key={`cblank-${i}`} className="bg-stone-50" />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const iso = toIso(month, day);
          const dayEvents = events.filter((e) => fallsOn(e, iso));
          const kinds = Array.from(new Set(dayEvents.map((e) => e.type)));
          const isSelected = selectedInMonth === iso;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedIso(isSelected ? null : iso)}
              aria-label={`${month + 1}月${day}日，${dayEvents.length} 项日程`}
              aria-pressed={isSelected}
              className={`min-h-[52px] flex flex-col items-center gap-1 py-1.5 ${isSelected ? 'bg-amber-50' : 'bg-white'}`}
            >
              <span
                className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold ${
                  isSelected
                    ? 'bg-jitsin-red text-white'
                    : iso === todayIso
                      ? 'ring-1 ring-jitsin-red text-jitsin-red'
                      : 'text-stone-800'
                }`}
              >
                {day}
              </span>
              <span className="flex items-center gap-0.5 h-1.5">
                {kinds.map((k) => (
                  <span key={k} className={`w-1.5 h-1.5 rounded-full ${DOT[k]}`} />
                ))}
              </span>
            </button>
          );
        })}
        {Array.from({ length: (7 - ((leadingBlanks + daysInMonth) % 7)) % 7 }, (_, i) => (
          <div key={`ctail-${i}`} className="bg-stone-50" />
        ))}
      </div>

      <div className="px-3 py-2 border-t border-stone-200 flex flex-wrap gap-x-3 gap-y-1">
        {(Object.keys(TYPES) as CalendarEventType[]).map((k) => (
          <span key={k} className="flex items-center gap-1 text-[10px] text-stone-500">
            <span className={`w-1.5 h-1.5 rounded-full ${DOT[k]}`} />
            {TYPES[k].label}
          </span>
        ))}
      </div>

      <div className="px-4 py-3 border-t border-stone-200 bg-stone-50/60">
        {selectedInMonth ? (
          <>
            <div className="text-xs font-bold text-stone-800 mb-1.5">
              {month + 1}月{Number(selectedInMonth.slice(8))}日 · {selectedEvents.length} 项日程
            </div>
            {selectedEvents.length === 0 ? (
              <p className="text-xs text-stone-500">这一天没有日程。</p>
            ) : (
              <ul className="space-y-1.5">
                {selectedEvents.map((e) => (
                  <li key={e.id} className="flex items-start justify-between gap-2">
                    <span className="text-sm text-stone-900 leading-snug">{e.title}</span>
                    <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full border ${TYPES[e.type].badge}`}>
                      {TYPES[e.type].label}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <p className="text-xs text-stone-500">点击日期，查看当天日程。</p>
        )}
      </div>
    </div>
  );

  const monthGrid = (
    <div className="hidden md:block bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
      <div className="min-w-0">
        <div className="grid grid-cols-[repeat(7,minmax(0,1fr))] border-b border-stone-200 bg-stone-50 text-center text-xs font-bold text-stone-600 py-2.5">
          {WEEKDAYS.map((d, i) => (
            <div key={d} className={i > 4 ? 'text-jitsin-red' : ''}>星期{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-[repeat(7,minmax(0,1fr))] gap-px bg-stone-100">
          {Array.from({ length: leadingBlanks }, (_, i) => (
            <div key={`blank-${i}`} className="bg-stone-50" />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            return (
              <div key={day} className="bg-white min-h-[96px] min-w-0 p-1.5">
                <div className="text-xs font-bold text-stone-800 mb-1">{day}</div>
                <div className="space-y-1">
                  {events.filter((e) => fallsOn(e, toIso(month, day))).map((e) => (
                    <div
                      key={e.id}
                      title={`${dateLabel(e)} ${e.title}`}
                      className={`text-[10px] font-semibold leading-tight px-1 py-0.5 rounded border line-clamp-2 ${TYPES[e.type].badge}`}
                    >
                      {e.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          {Array.from({ length: (7 - ((leadingBlanks + daysInMonth) % 7)) % 7 }, (_, i) => (
            <div key={`tail-${i}`} className="bg-stone-50" />
          ))}
        </div>
      </div>
    </div>
  );

  const eventList = (
    <div className={sideBySide ? 'xl:sticky xl:top-24' : ''}>
      <h3 className="font-bold text-stone-900 text-sm mb-3">
        {keyword ? '全年搜索结果' : `${MONTHS[month]}全部日程`}（{listed.length} 项）
      </h3>
      {listed.length === 0 ? (
        <p className="bg-white rounded-2xl p-8 text-center border border-stone-200 text-sm text-stone-500">
          没有符合条件的日程。
        </p>
      ) : (
        <ul
          className={`bg-white rounded-2xl border border-stone-200 divide-y divide-stone-100 ${
            sideBySide ? 'xl:max-h-[calc(100vh-9rem)] xl:overflow-y-auto' : ''
          }`}
        >
          {listed.map((e) =>
            sideBySide ? (
              <li key={e.id} className="px-4 py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-stone-700 tabular-nums">{dateLabel(e)}</span>
                  <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full border ${TYPES[e.type].badge}`}>
                    {TYPES[e.type].label}
                  </span>
                </div>
                <div className="text-sm text-stone-900 mt-0.5 leading-snug">{e.title}</div>
              </li>
            ) : (
              <li key={e.id} className="flex flex-wrap sm:flex-nowrap items-center gap-x-4 gap-y-1 px-4 py-2.5">
                <span className="w-28 shrink-0 text-xs font-bold text-stone-700 tabular-nums">{dateLabel(e)}</span>
                <span className="flex-1 min-w-[60%] sm:min-w-0 text-sm text-stone-900">{e.title}</span>
                <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full border ${TYPES[e.type].badge}`}>
                  {TYPES[e.type].label}
                </span>
              </li>
            )
          )}
        </ul>
      )}
    </div>
  );

  return (
    <div className="p-5 sm:p-8">
      <div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-6 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-stone-900">{YEAR} 年全校行事历</h2>
            <p className="text-stone-600 text-xs sm:text-sm mt-1">
              全学年上课总日数 {SCHOOL_DAYS.reduce((sum, d) => sum + d, 0)} 天 · {CALENDAR_VERSION} · 更新日期 {CALENDAR_UPDATED}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center bg-white border border-stone-200 rounded-xl px-1.5 py-1">
              <button
                onClick={() => setMonth(month - 1)}
                disabled={month === 0}
                aria-label="上一月"
                className="p-1.5 rounded-lg text-stone-600 hover:bg-stone-100 disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <select
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                aria-label="选择月份"
                className="bg-transparent text-sm font-bold text-stone-800 px-1 focus:outline-none"
              >
                {MONTHS.map((name, i) => (
                  <option key={name} value={i}>{YEAR}年 {name}</option>
                ))}
              </select>
              <button
                onClick={() => setMonth(month + 1)}
                disabled={month === 11}
                aria-label="下一月"
                className="p-1.5 rounded-lg text-stone-600 hover:bg-stone-100 disabled:opacity-30"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <span className="px-3 py-2 rounded-xl bg-red-50 border border-red-200 text-jitsin-red text-xs font-bold">
              上课天数: {SCHOOL_DAYS[month]} 天
            </span>

            <div className="flex items-center bg-stone-200/80 p-0.5 rounded-xl">
              {viewButton('grid', '月历视图', LayoutGrid)}
              {viewButton('list', '列表视图', List)}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap gap-1.5">
            {(['all', ...Object.keys(TYPES)] as (CalendarEventType | 'all')[]).map((id) => (
              <button
                key={id}
                onClick={() => setType(id)}
                aria-pressed={type === id}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium ${
                  type === id
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                {id === 'all' ? '全部日程' : TYPES[id].label}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索全年日程..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-stone-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-jitsin-red/20 focus:border-jitsin-red"
            />
          </div>
        </div>

        {/* Month grid with the event list beside it (below it on screens narrower than xl) */}
        {sideBySide ? (
          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_18rem] 2xl:grid-cols-[minmax(0,1fr)_22rem] gap-6 items-start">
            {monthGrid}
            {compactGrid}
            {eventList}
          </div>
        ) : (
          eventList
        )}
      </div>
    </div>
  );
};

/** Home-page widget: a small month grid with the month's dates listed beneath it. The full-year view opens in a dialog. */
export const CalendarSection: React.FC = () => {
  const [month, setMonth] = useState(initialMonth);
  const [selectedIso, setSelectedIso] = useState<string | null>(null);

  const DOT: Record<CalendarEventType, string> = {
    exam: 'bg-red-500',
    holiday: 'bg-emerald-500',
    activity: 'bg-amber-500',
    meeting: 'bg-blue-500',
  };

  const monthStart = toIso(month, 1);
  const daysInMonth = new Date(YEAR, month + 1, 0).getDate();
  const monthEnd = toIso(month, daysInMonth);
  const leadingBlanks = (new Date(YEAR, month, 1).getDay() + 6) % 7;
  const now = new Date();
  const todayIso = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

  const selectedInMonth = selectedIso && selectedIso >= monthStart && selectedIso <= monthEnd ? selectedIso : null;
  const listed = CALENDAR_EVENTS
    .filter((e) =>
      selectedInMonth ? fallsOn(e, selectedInMonth) : e.date <= monthEnd && (e.endDate ?? e.date) >= monthStart
    )
    .sort((a, b) => a.date.localeCompare(b.date));

  const go = (m: number) => { setMonth(m); setSelectedIso(null); };

  return (
    <section id="calendar" className="scroll-mt-32 rounded-2xl border border-stone-200 bg-stone-50 overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-3">
        <div className="min-w-0">
          <h2 className="font-serif font-bold text-stone-900 text-lg leading-tight">{YEAR} 年全校行事历</h2>
          <p className="text-[11px] text-stone-600 mt-0.5">
            本月上课 <span className="font-bold text-jitsin-red">{SCHOOL_DAYS[month]}</span> 天 · 全年 {SCHOOL_DAYS.reduce((s, d) => s + d, 0)} 天
          </p>
        </div>
        <div className="flex items-center bg-white border border-stone-200 rounded-xl px-0.5 py-0.5 shrink-0">
          <button onClick={() => go(month - 1)} disabled={month === 0} aria-label="上一月" className="p-1.5 rounded-lg text-stone-600 hover:bg-stone-100 disabled:opacity-30">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <select
            value={month}
            onChange={(e) => go(Number(e.target.value))}
            aria-label="选择月份"
            className="bg-transparent text-sm font-bold text-stone-800 px-0.5 focus:outline-none"
          >
            {MONTHS.map((name, i) => (
              <option key={name} value={i}>{name}</option>
            ))}
          </select>
          <button onClick={() => go(month + 1)} disabled={month === 11} aria-label="下一月" className="p-1.5 rounded-lg text-stone-600 hover:bg-stone-100 disabled:opacity-30">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mini month grid */}
      <div className="mx-3 rounded-xl border border-stone-200 bg-white overflow-hidden">
        <div className="grid grid-cols-[repeat(7,minmax(0,1fr))] border-b border-stone-200 bg-stone-50 text-center text-[11px] font-bold text-stone-600 py-1.5">
          {WEEKDAYS.map((d, i) => (
            <div key={d} className={i > 4 ? 'text-jitsin-red' : ''}>{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-[repeat(7,minmax(0,1fr))]">
          {Array.from({ length: leadingBlanks }, (_, i) => <div key={`b-${i}`} />)}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const iso = toIso(month, day);
            const kinds = Array.from(new Set(CALENDAR_EVENTS.filter((e) => fallsOn(e, iso)).map((e) => e.type)));
            const isSelected = selectedInMonth === iso;
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedIso(isSelected ? null : iso)}
                aria-label={`${month + 1}月${day}日，${kinds.length ? '有日程' : '无日程'}`}
                aria-pressed={isSelected}
                className="h-9 flex flex-col items-center justify-center gap-0.5 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-jitsin-red"
              >
                <span
                  className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-semibold ${
                    isSelected ? 'bg-jitsin-red text-white' : iso === todayIso ? 'ring-1 ring-jitsin-red text-jitsin-red' : 'text-stone-800'
                  }`}
                >
                  {day}
                </span>
                <span className="flex items-center gap-0.5 h-1">
                  {kinds.map((k) => <span key={k} className={`w-1 h-1 rounded-full ${DOT[k]}`} />)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 pt-2 pb-1 flex flex-wrap gap-x-3 gap-y-0.5">
        {(Object.keys(TYPES) as CalendarEventType[]).map((k) => (
          <span key={k} className="flex items-center gap-1 text-[10px] text-stone-600">
            <span className={`w-1.5 h-1.5 rounded-full ${DOT[k]}`} />
            {TYPES[k].label}
          </span>
        ))}
      </div>

      {/* Dates list */}
      <div className="px-4 pt-2 pb-3">
        <div className="flex items-center justify-between mb-1.5">
          <h3 className="text-xs font-bold text-stone-800">
            {selectedInMonth ? `${month + 1}月${Number(selectedInMonth.slice(8))}日` : `${MONTHS[month]}日程`}（{listed.length} 项）
          </h3>
          {selectedInMonth && (
            <button onClick={() => setSelectedIso(null)} className="text-[11px] text-jitsin-red font-semibold hover:underline">显示整月</button>
          )}
        </div>
        {listed.length === 0 ? (
          <p className="text-xs text-stone-500 py-3">没有符合条件的日程。</p>
        ) : (
          <ul className="max-h-44 overflow-y-auto divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
            {listed.map((e) => (
              <li key={e.id} className="px-3 py-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-stone-700 tabular-nums">{dateLabel(e)}</span>
                  <span className={`shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${TYPES[e.type].badge}`}>{TYPES[e.type].label}</span>
                </div>
                <div className="text-[13px] text-stone-900 leading-snug mt-0.5">{e.title}</div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <a
        href="/calendar"
        className="w-full flex items-center justify-center gap-1.5 border-t border-stone-200 bg-white hover:bg-stone-100 py-2.5 text-xs font-bold text-jitsin-red transition-colors"
      >
        <Maximize2 className="w-3.5 h-3.5" />
        查看全年行事历 · 搜索日程
      </a>

    </section>
  );
};
