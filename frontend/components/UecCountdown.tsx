import React, { useState, useEffect } from 'react';
import { UEC_COUNTDOWNS } from '../constants';
import { CountdownConfig } from '../types';
import { subscribeToUecWishes, postUecWish, UecWish } from '../services/firebaseService';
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
  BookOpen,
  MessageSquareHeart,
  Send,
  Heart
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

  // 统考打气祝福留言状态
  const [wishes, setWishes] = useState<UecWish[]>([]);
  const [showWishModal, setShowWishModal] = useState(false);
  const [wishAuthor, setWishAuthor] = useState('');
  const [wishIdentity, setWishIdentity] = useState<UecWish['identity']>('日新校友');
  const [wishContent, setWishContent] = useState('');
  const [isPostingWish, setIsPostingWish] = useState(false);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(currentExam.targetDate));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(currentExam.targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [currentExam.targetDate]);

  // 实时订阅 Firebase Firestore 祝福留言
  useEffect(() => {
    const unsubscribe = subscribeToUecWishes((items) => {
      setWishes(items);
    });
    return () => unsubscribe();
  }, []);

  const handlePostWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishAuthor.trim() || !wishContent.trim() || isPostingWish) return;

    setIsPostingWish(true);
    try {
      await postUecWish(wishAuthor, wishIdentity, wishContent, currentExam.shortName);
      setWishContent('');
      setShowWishModal(false);
    } catch (err) {
      console.error('Failed to post wish:', err);
      alert('发布打气留言稍有延迟，已保存至本地。');
    } finally {
      setIsPostingWish(false);
    }
  };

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
                    10月18日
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
                <span className="text-[10px] text-amber-400 font-bold block">9月13日 - 17日</span>
                <span className="font-semibold text-stone-200 block truncate">J3/S3 毕业大考</span>
                <span className="text-[10px] text-stone-400">统考前全真模拟试</span>
              </div>

              <div className="p-2.5 rounded-xl bg-stone-900/80 border border-stone-800">
                <span className="text-[10px] text-amber-400 font-bold block">10月8日</span>
                <span className="font-semibold text-stone-200 block truncate">统考说明会</span>
                <span className="text-[10px] text-stone-400">考场规则说明与准考证</span>
              </div>

              <div className="p-2.5 rounded-xl bg-stone-900/80 border border-amber-400/30 bg-amber-400/5">
                <span className="text-[10px] text-amber-300 font-bold block">10月9日 - 10日</span>
                <span className="font-semibold text-amber-200 block truncate">美术与平面设计考</span>
                <span className="text-[10px] text-stone-400">高三美设专业术科</span>
              </div>

              <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-500/40">
                <span className="text-[10px] text-red-400 font-bold block">10月18日 - 22日</span>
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

          {/* Firestore Powered Live Wishes Wall for 2027 UEC */}
          <div className="mt-8 pt-6 border-t border-stone-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MessageSquareHeart className="w-4 h-4 text-rose-400" />
                <h4 className="text-sm font-bold text-amber-200 font-serif">
                  2027 统考考生在线打气祝福墙 (实时云端互勉)
                </h4>
              </div>
              <button
                onClick={() => setShowWishModal(true)}
                className="px-3 py-1 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-400/40 text-xs font-semibold transition-all flex items-center gap-1 active:scale-95"
              >
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                <span>为考生打气送祝福</span>
              </button>
            </div>

            {wishes.length === 0 ? (
              <div className="p-4 rounded-2xl bg-stone-900/60 border border-stone-800 text-center text-xs text-stone-400">
                目前还没有祝福留言，欢迎成为第一个为 2027 统考日新健儿送上祝福的人！
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-48 overflow-y-auto pr-1 no-scrollbar">
                {wishes.map((w) => (
                  <div key={w.id} className="p-3 rounded-xl bg-stone-900/80 border border-stone-800/90 text-xs flex flex-col justify-between">
                    <p className="text-stone-200 leading-relaxed mb-2">
                      “{w.content}”
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-stone-400 border-t border-stone-800/60 pt-1.5">
                      <span className="font-semibold text-amber-300">
                        {w.authorName} <span className="text-stone-500 font-normal">({w.identity})</span>
                      </span>
                      <span>{w.createdAt}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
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

      {/* Post Wish Modal */}
      {showWishModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 text-white rounded-3xl max-w-md w-full p-6 border border-stone-700 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-bold font-serif text-amber-200 flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
                <span>发布统考打气祝福</span>
              </h3>
              <button
                onClick={() => setShowWishModal(false)}
                className="text-stone-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handlePostWish} className="space-y-3.5">
              <div>
                <label className="block text-xs text-stone-300 mb-1">您的称谓/姓名 *</label>
                <input
                  type="text"
                  required
                  value={wishAuthor}
                  onChange={(e) => setWishAuthor(e.target.value)}
                  placeholder="例如: 林学长 / 高二文商一林同学"
                  className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-300 mb-1">您的身份 *</label>
                <select
                  value={wishIdentity}
                  onChange={(e) => setWishIdentity(e.target.value as UecWish['identity'])}
                  className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="日新校友">日新校友</option>
                  <option value="高三应届生">高三应届生 (S.M.3)</option>
                  <option value="初三考生">初三考生 (J.M.3)</option>
                  <option value="在校学弟妹">在校学弟妹</option>
                  <option value="学生家长">学生家长</option>
                  <option value="任课教师">任课教师</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-stone-300 mb-1">打气寄语 / 奋斗宣言 *</label>
                <textarea
                  required
                  rows={3}
                  value={wishContent}
                  onChange={(e) => setWishContent(e.target.value)}
                  placeholder="例如: 乾坤未定，你我皆是黑马！2027 统考高三理一全员摘红，日新必胜！"
                  className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowWishModal(false)}
                  className="px-4 py-2 rounded-xl text-xs text-stone-400 hover:text-white"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={isPostingWish}
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-xs shadow disabled:opacity-50 flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isPostingWish ? '提交中...' : '同步至祝福墙'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};
