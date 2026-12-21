import React, { useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { SchoolLogo } from './SchoolLogo';
import { SCHOOL_FACILITIES, SCHOOL_INFO } from '../constants';

// Standalone admissions landing page (/landing). It reuses the main site's own look: fonts, crimson and gold,
// glass cards. It is not linked from the main site and is hidden from search engines until the school decides.
// To remove it: delete this file, the route in index.tsx, and nothing else depends on it.

const ADMISSION_MAIL = `mailto:${SCHOOL_INFO.admissionEmail}`;
const MAP_URL = 'https://www.openstreetmap.org/search?query=Jalan%20Aston%20Bukit%20Mertajam%20Penang';
const phones = SCHOOL_INFO.phone.split('/').map((p) => p.trim());
const hours = SCHOOL_INFO.workingHours.split('|').map((h) => h.trim());

const STATS = [
  { icon: ShieldCheck, value: '1918', label: '创校至今，逾百年华文教育' },
  { icon: Users, value: '2,000+', label: '在校高中、初中学生与教职人员' },
  { icon: BookOpen, value: '80,000+', label: '智慧图书馆馆藏纸本与数字图书' },
  { icon: Building2, value: '400', label: '学生宿舍床位' },
];

export default function LandingPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = '报读日新独中 | 大山脚日新独立中学 JIT SIN (IND) HIGH SCHOOL';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex,nofollow';
    document.head.appendChild(meta);
    return () => {
      meta.remove();
      document.title = prevTitle;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 font-sans text-stone-800">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-stone-950/95 backdrop-blur border-b border-amber-400/20 text-white">
        <div className="container mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 min-w-0">
            <SchoolLogo size="sm" />
            <span className="font-serif font-bold text-base sm:text-lg tracking-tight truncate">大山脚日新独立中学</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-stone-300">
            <a href="#facilities" className="hover:text-amber-300 transition-colors">校园设施</a>
            <a href="#admission" className="hover:text-amber-300 transition-colors">招生咨询</a>
            <a href="#contact" className="hover:text-amber-300 transition-colors">联络我们</a>
          </nav>
          <a
            href={ADMISSION_MAIL}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold text-xs sm:text-sm shadow-lg transition-colors whitespace-nowrap"
          >
            咨询招生
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-stone-950 text-white">
          <img
            src="/photos/campus-hill.webp"
            alt="日新独中校园：草场、教学楼与后方青山"
            className="absolute inset-0 w-full h-full object-cover object-[center_72%]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-jitsin-deepred/85 via-stone-950/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-stone-950/70 to-transparent" />

          <div className="relative container mx-auto px-4 lg:px-8 pt-20 sm:pt-28 lg:pt-36 pb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl">
                  <SchoolLogo size="lg" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/30 text-amber-300 text-xs font-medium mb-1.5">
                    <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-ping" />
                    <span>创立于 1918 年 · 逾百年华文教育名校</span>
                  </div>
                  <div className="text-xs text-stone-200 tracking-wider font-semibold">校训：敬 · 爱 · 勤 · 朴</div>
                </div>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif tracking-tight leading-tight mb-4 text-stone-100">
                报读日新独中
              </h1>
              <p className="font-display tracking-widest text-amber-200/90 font-semibold text-sm sm:text-lg mb-6 uppercase">
                {SCHOOL_INFO.nameEn}
              </p>
              <p className="text-stone-200 text-base sm:text-lg leading-relaxed mb-8">
                设初中与高中，备考马来西亚华文独立中学统一考试（UEC）。秉承「敬爱勤朴」之校训，深耕母语教育与全人品格培养，设有学生宿舍。
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={ADMISSION_MAIL}
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold text-sm shadow-lg hover:shadow-amber-500/25 transition-all flex items-center gap-2 group"
                >
                  <Mail className="w-4 h-4" />
                  <span>咨询招生</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#facilities"
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm backdrop-blur-sm transition-colors flex items-center gap-1.5"
                >
                  <span>浏览校园设施</span>
                  <ArrowUpRight className="w-4 h-4 text-amber-300" />
                </a>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 sm:mt-24 pt-8 border-t border-white/15">
              {STATS.map(({ icon: Icon, value, label }) => (
                <div key={value} className="p-4 rounded-xl bg-stone-950/55 border border-white/10 backdrop-blur-sm">
                  <div className="flex items-center gap-2 text-amber-400 mb-1">
                    <Icon className="w-5 h-5" />
                    <span className="text-2xl font-extrabold font-display">{value}</span>
                  </div>
                  <p className="text-xs text-stone-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section id="facilities" className="py-20 bg-stone-50 scroll-mt-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-jitsin-red/10 text-jitsin-red text-xs font-bold tracking-wider uppercase mb-3">
                <Building2 className="w-4 h-4 text-amber-500" />
                <span>Campus Facilities</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif text-stone-900 tracking-tight">校园设施</h2>
              <p className="text-stone-600 text-sm sm:text-base mt-3 leading-relaxed">
                从图书馆、实验室到体育馆与学生宿舍，为学习与校园生活提供完整的空间。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SCHOOL_FACILITIES.map((f) => (
                <article
                  key={f.id}
                  className="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-xl hover:border-amber-400 transition-all duration-300 flex flex-col group"
                >
                  <div className="relative aspect-[16/11] overflow-hidden bg-stone-100">
                    <img
                      src={f.image}
                      alt={f.nameZh}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent opacity-80" />
                    <span className="absolute top-4 left-4 bg-stone-900/85 backdrop-blur text-amber-300 text-xs font-semibold px-3 py-1 rounded-full border border-amber-300/30">
                      {f.category}
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-xl font-bold font-serif leading-tight">{f.nameZh}</h3>
                      <p className="text-xs text-stone-300 tracking-wide mt-0.5 truncate">{f.nameEn}</p>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-xs text-stone-500 mb-3">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-jitsin-red" />
                        {f.location}
                      </span>
                      {f.capacity && (
                        <span className="flex items-center gap-1 bg-stone-100 px-2 py-0.5 rounded text-[11px] font-medium text-stone-600">
                          <Users className="w-3 h-3 text-stone-500" />
                          {f.capacity}
                        </span>
                      )}
                    </div>
                    <p className="text-stone-600 text-sm leading-relaxed mb-4">{f.description}</p>
                    <div className="mt-auto pt-3 border-t border-stone-100 flex flex-wrap gap-1.5">
                      {f.features.map((feat) => (
                        <span
                          key={feat}
                          className="inline-flex items-center gap-1 text-[11px] bg-amber-50 text-amber-900 border border-amber-200/60 px-2.5 py-1 rounded-md"
                        >
                          <CheckCircle2 className="w-3 h-3 text-amber-600" />
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Admission band */}
        <section id="admission" className="relative overflow-hidden bg-gradient-to-r from-jitsin-deepred via-jitsin-red to-stone-900 text-white scroll-mt-16">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />
          <div className="relative container mx-auto px-4 lg:px-8 py-16 text-center max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold font-serif tracking-tight mb-3">招生咨询</h2>
            <p className="text-stone-200 text-sm sm:text-base leading-relaxed mb-8">
              欢迎来函或致电，了解初中与高中的入学事宜。
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={ADMISSION_MAIL}
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold text-sm shadow-lg transition-colors flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                电邮招生处
              </a>
              {phones.map((p) => (
                <a
                  key={p}
                  href={`tel:${p.replace(/[^+\d]/g, '')}`}
                  className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-amber-300" />
                  {p}
                </a>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* Contact footer */}
      <footer id="contact" className="bg-stone-950 text-stone-300 border-t border-amber-400/20 scroll-mt-16">
        <div className="container mx-auto px-4 lg:px-8 pt-14 pb-8">
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-stone-100 tracking-tight mb-10">联络我们</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <SchoolLogo size="md" />
                <div>
                  <p className="font-serif font-bold text-lg text-stone-100">大山脚日新独立中学</p>
                  <p className="font-display text-[11px] tracking-widest text-amber-200/80 uppercase">{SCHOOL_INFO.nameEn}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-stone-300 leading-relaxed">
                <MapPin className="w-4 h-4 text-amber-400 mt-1 flex-shrink-0" />
                <span>
                  Jalan Aston
                  <br />
                  大山脚 Bukit Mertajam, 槟城
                  <br />
                  <a
                    href={MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-amber-300 font-semibold hover:underline mt-1"
                  >
                    查看路线 <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </span>
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-stone-100 mb-3">
                <Clock className="w-4 h-4 text-amber-400" />
                办公时间
              </h3>
              <ul className="text-sm text-stone-400 leading-relaxed space-y-1">
                {hours.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-stone-100 mb-3">
                <Phone className="w-4 h-4 text-amber-400" />
                电话与电邮
              </h3>
              <ul className="text-sm space-y-1.5">
                {phones.map((p) => (
                  <li key={p}>
                    <a href={`tel:${p.replace(/[^+\d]/g, '')}`} className="text-stone-300 hover:text-amber-300 transition-colors">
                      {p}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={ADMISSION_MAIL} className="inline-flex items-center gap-1.5 text-amber-300 font-semibold hover:underline">
                    <Mail className="w-3.5 h-3.5" />
                    电邮招生处
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
            <span>&copy; 2026 大山脚日新独立中学</span>
            <a href="/" className="hover:text-amber-300 transition-colors">返回学校主页</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
