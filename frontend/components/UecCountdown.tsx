import React, { useState, useEffect } from 'react';
import { UEC_COUNTDOWNS } from '../constants';
import { CountdownConfig } from '../types';
import { 
  Clock, 
  Calendar, 
  CheckCircle2, 
  Award, 
  Flame, 
  AlertCircle, 
  Sparkles, 
  Layers, 
  ArrowRight,
  BookOpen
} from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const UecCountdown: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const currentExam = UEC_COUNTDOWNS[selectedIdx] || UEC_COUNTDOWNS[0];

  const calculateTimeLeft = (targetDateStr: string): TimeLeft => {
    const target = new Date(targetDateStr).getTime();
    const now = new Date().getTime();
    const difference = target - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(currentExam.targetDate));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(currentExam.targetDate));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(currentExam.targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [currentExam.targetDate]);

  return (
    <section id="countdown" className="py-14 bg-gradient-to-b from-stone-900 via-jitsin-deepred/95 to-stone-900 text-white relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto bg-stone-950/80 border border-amber-400/35 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-md relative overflow-hidden">
          
          {/* Background Badge Watermark */}
          <div className="absolute -right-12 -top-12 opacity-5 pointer-events-none">
            <Award className="w-80 h-80 text-amber-300" />
          </div>

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-800 pb-6 mb-7">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold mb-2">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>2027 年董总全国华文独中统一考试考期倒数 (UEC 2027 Countdown)</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-amber-100">
                决战 2027 统考 · 破浪前行
              </h2>
              <p className="text-stone-400 text-xs sm:text-sm mt-1">
                依据《2027 年行事历（第 7 版）》权威考期设立，精准倒计各项统考节点与重要放榜日。
              </p>
            </div>

            {/* Target Select Indicator */}
            <div className="text-left md:text-right">
              <span className="text-[11px] text-stone-400 block mb-1">选择统考关注项目：</span>
              <span className="inline-block px-3 py-1 rounded-xl bg-amber-400/10 text-amber-300 border border-amber-300/30 text-xs font-bold font-serif">
                {currentExam.shortName}
              </span>
            </div>
          </div>

          {/* Switcher Tab Pills: 5 Key Milestones from 2027 Calendar */}
          <div className="flex flex-wrap gap-2 mb-6">
            {UEC_COUNTDOWNS.map((exam, idx) => (
              <button
                key={exam.id}
                onClick={() => setSelectedIdx(idx)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-xl transition-all flex items-center gap-1.5 ${
                  selectedIdx === idx
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-md scale-102 ring-2 ring-amber-300/40'
                    : 'bg-stone-900/90 text-stone-300 hover:text-white border border-stone-800'
                }`}
              >
                <span>{exam.shortName}</span>
                {idx === 0 && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded ${selectedIdx === idx ? 'bg-stone-950 text-amber-300' : 'bg-red-900/80 text-amber-200'}`}>
                    10月15日
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Active Target Info Strip */}
          <div className="mb-6 p-3.5 rounded-2xl bg-stone-900/90 border border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-300">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span className="font-bold text-amber-200">{currentExam.name}</span>
            </div>
            {currentExam.durationText && (
              <span className="text-[11px] bg-stone-800 px-2.5 py-1 rounded-md text-amber-300 border border-amber-400/20 font-medium">
                {currentExam.durationText}
              </span>
            )}
          </div>

          {/* Time Digits Grid */}
          <div className="grid grid-cols-4 gap-2.5 sm:gap-6 text-center my-6">
            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-3 sm:p-5 shadow-inner">
              <span className="block text-2xl sm:text-5xl font-black font-display text-amber-300 tracking-tight">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-stone-400 uppercase tracking-widest mt-1 block">
                天 DAYS
              </span>
            </div>

            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-3 sm:p-5 shadow-inner">
              <span className="block text-2xl sm:text-5xl font-black font-display text-amber-300 tracking-tight">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-stone-400 uppercase tracking-widest mt-1 block">
                时 HOURS
              </span>
            </div>

            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-3 sm:p-5 shadow-inner">
              <span className="block text-2xl sm:text-5xl font-black font-display text-amber-300 tracking-tight">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-stone-400 uppercase tracking-widest mt-1 block">
                分 MINUTES
              </span>
            </div>

            <div className="bg-stone-900/90 border border-amber-500/40 rounded-2xl p-3 sm:p-5 shadow-inner bg-amber-500/5">
              <span className="block text-2xl sm:text-5xl font-black font-display text-amber-400 tracking-tight animate-pulse">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-amber-400 uppercase tracking-widest mt-1 block">
                秒 SECONDS
              </span>
            </div>
          </div>

          {/* Exam Description Box */}
          <div className="p-3.5 bg-stone-900/60 rounded-xl border border-stone-800/80 text-xs text-stone-300 leading-relaxed mb-6">
            <span className="text-amber-400 font-bold mr-1">【考务概览】</span>
            {currentExam.description}
          </div>

          {/* 2027 UEC Milestone Roadmap */}
          <div className="pt-4 border-t border-stone-800/80">
            <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block mb-3 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>2027 统考关键阶段全程路线图 (2027 Calendar Roadmap)</span>
            </span>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px]">
              <div className="p-2.5 rounded-xl bg-stone-900/80 border border-stone-800">
                <span className="text-[10px] text-amber-400 font-bold block">9月13日 - 22日</span>
                <span className="font-semibold text-stone-200 block truncate">J3/S3 毕业大考</span>
                <span className="text-[10px] text-stone-400">统考前全真模拟试</span>
              </div>

              <div className="p-2.5 rounded-xl bg-stone-900/80 border border-stone-800">
                <span className="text-[10px] text-amber-400 font-bold block">10月8日</span>
                <span className="font-semibold text-stone-200 block truncate">统考说明会</span>
                <span className="text-[10px] text-stone-400">考场规则说明与准考证</span>
              </div>

              <div className="p-2.5 rounded-xl bg-stone-900/80 border border-amber-400/30 bg-amber-400/5">
                <span className="text-[10px] text-amber-300 font-bold block">10月10日 - 11日</span>
                <span className="font-semibold text-amber-200 block truncate">美术与平面设计考</span>
                <span className="text-[10px] text-stone-400">高三美设专业术科</span>
              </div>

              <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-500/40">
                <span className="text-[10px] text-red-400 font-bold block">10月15日 - 22日</span>
                <span className="font-semibold text-red-200 block truncate">初统 & 高统正考</span>
                <span className="text-[10px] text-stone-400">全国独中同步笔试</span>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40">
                <span className="text-[10px] text-emerald-400 font-bold block">12月29日</span>
                <span className="font-semibold text-emerald-200 block truncate">统考正式放榜</span>
                <span className="text-[10px] text-stone-400">全国董总成绩揭晓</span>
              </div>
            </div>
          </div>

          {/* Quote & Tips */}
          <div className="mt-6 pt-4 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
            <div className="flex items-center gap-2 italic text-amber-200/90">
              <span>“{currentExam.quote}”</span>
            </div>
            <div className="flex items-center gap-1.5 text-stone-400">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
              <span>大山脚日新独立中学 统考考务小组全面护航</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};
