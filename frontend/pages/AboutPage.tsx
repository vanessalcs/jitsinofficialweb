import React from 'react';
import { Eye, Flag, Target, Music, MapPin, HandHeart } from 'lucide-react';
import { PageHero, Section, SectionTitle, Card, AnchorChip, PosterGallery, ZoomImage } from '../components/PageParts';
import { HISTORY_ERAS, HISTORY_FACTS, HISTORY_PANELS } from '../data/schoolHistory';

const SERVICE_RULES = [
  '维护崇高的教职人员形象，自我增值，以迅速有效的执行一切职责。',
  '培养学生的自学能力、自治能力、良好的习惯，成为朝气蓬勃、尊敬生命、热爱自己、热爱他人、热爱学校、热爱国家及具备宏观视野的学生。',
  '培养学生贯彻联合国教科文组织“学做人、学求知、学做事、学习共同生活”的宗旨。',
  '公平、无私地关怀每一位学生，让他们在安全、完善、舒适与宁静的校园内成长。',
  '配合世界与未来的需求，栽培有智慧的公民，建立一个和谐的国家。',
];

export const AboutPage: React.FC = () => (
  <>
    <PageHero
      eyebrow="About Jit Sin"
      title="关于日新"
      subtitle="苟日新、日日新、又日新。自 1918 年创校以来，日新走过了百余年的华教路，在大山脚这块土地上薪火相传。"
    >
      <AnchorChip href="#philosophy">校训与理念</AnchorChip>
      <AnchorChip href="#history">校史</AnchorChip>
      <AnchorChip href="#gallery">校史图录</AnchorChip>
      <AnchorChip href="#campus">校园平面图</AnchorChip>
    </PageHero>

    {/* 数字 */}
    <section className="-mt-8 relative z-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {HISTORY_FACTS.map((f) => (
            <Card key={f.label} className="p-4 sm:p-5 text-center">
              <div className="text-[11px] font-bold tracking-wider text-stone-400 uppercase">{f.label}</div>
              <div className="font-serif text-2xl sm:text-3xl font-bold text-jitsin-red mt-1">{f.value}</div>
              <div className="text-xs text-stone-500 mt-1">{f.sub}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>

    {/* 校训与理念 */}
    <Section>
      <SectionTitle id="philosophy" eyebrow="Philosophy" title="校训、愿景与使命" />
      <div className="grid lg:grid-cols-5 gap-5">
        <Card className="lg:col-span-2 p-6 flex flex-col items-center justify-center text-center bg-gradient-to-br from-amber-50 to-white">
          <span className="text-[11px] font-bold tracking-[0.2em] text-amber-700">校训</span>
          <img src="/history/motto.png" alt="校训：敬爱勤诚" className="mt-3 w-full max-w-xs mix-blend-multiply" />
          <div className="mt-3 font-serif text-xl font-bold text-jitsin-red tracking-[0.3em]">敬 · 爱 · 勤 · 诚</div>
        </Card>
        <div className="lg:col-span-3 grid gap-4">
          {[
            { icon: Eye, t: '愿景', d: '团结、创新、进步，塑造日新独中成为卓越的学校。' },
            { icon: Flag, t: '使命', d: '传承与发扬中华文化，培养学生成人成才；面向世界，面向未来。' },
            { icon: Target, t: '目标', d: '朝向建立优质教学、绩效行政、温馨校园的目标进行，把日新独中发展成为一所教师爱教乐教、学生爱学乐学的教育乐园。' },
          ].map(({ icon: Icon, t, d }) => (
            <Card key={t} className="p-5 flex gap-4 items-start">
              <div className="p-2.5 rounded-xl bg-red-50 text-jitsin-red shrink-0"><Icon className="w-5 h-5" /></div>
              <div>
                <h3 className="font-serif font-bold text-lg text-stone-900">{t}</h3>
                <p className="text-sm text-stone-600 mt-1 leading-relaxed">{d}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mt-5">
        <Card className="p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-3"><Music className="w-5 h-5 text-jitsin-red" /><h3 className="font-serif font-bold text-lg">校歌</h3></div>
          <div className="flex gap-4 items-start">
            <ZoomImage src="/history/anthem-score.jpg" alt="校歌曲谱" className="w-24 sm:w-28 rounded-lg border border-stone-200 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-stone-500 mb-3">点击曲谱可放大。</p>
              <audio controls preload="none" src="/history/anthem.mp3" className="w-full" />
            </div>
          </div>
        </Card>
        <Card className="p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-3"><HandHeart className="w-5 h-5 text-jitsin-red" /><h3 className="font-serif font-bold text-lg">日新服务条规</h3></div>
          <p className="text-sm text-stone-600 mb-3">日新独中教职员以至诚与热忱，承诺将竭尽所能扮演积极的角色：</p>
          <ol className="space-y-2 text-sm text-stone-700 list-decimal pl-5 marker:text-jitsin-red marker:font-bold">
            {SERVICE_RULES.map((r) => <li key={r}>{r}</li>)}
          </ol>
        </Card>
      </div>
    </Section>

    {/* 校史 */}
    <Section tint>
      <SectionTitle id="history" eyebrow="History" title="日新校史" desc="下列为校史精要，完整记录请参阅学校出版的《世纪弦歌》《润物无声》百年校庆特刊。" />
      <div className="space-y-12">
        {HISTORY_ERAS.map((era) => (
          <div key={era.id} className="grid lg:grid-cols-[220px_1fr] gap-4 lg:gap-8">
            <div className="lg:sticky lg:top-24 self-start">
              <div className="font-display text-2xl font-bold text-jitsin-red">{era.range}</div>
              <div className="font-serif text-lg font-bold text-stone-900 mt-1">{era.title}</div>
            </div>
            <ol className="relative border-l-2 border-amber-300/70 pl-6 space-y-4">
              {era.entries.map((e) => (
                <li key={e.year + e.text.slice(0, 6)} className="relative">
                  <span className={`absolute -left-[33px] top-1.5 w-4 h-4 rounded-full border-2 border-white ${e.key ? 'bg-jitsin-red ring-2 ring-jitsin-red/30' : 'bg-amber-400'}`} />
                  <div className={`rounded-xl border p-4 ${e.key ? 'bg-white border-jitsin-red/30 shadow-sm' : 'bg-white/70 border-stone-200'}`}>
                    <div className="flex items-baseline gap-2">
                      <span className={`font-display font-bold text-lg ${e.key ? 'text-jitsin-red' : 'text-stone-800'}`}>{e.year}</span>
                      {e.key && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-50 text-jitsin-red">里程碑</span>}
                    </div>
                    <p className="text-sm text-stone-700 leading-relaxed mt-1">{e.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>

    {/* 校史图录 */}
    <Section>
      <SectionTitle id="gallery" eyebrow="Archive" title="校史图录" desc="校史走廊展板，点击图片可放大阅读。" />
      <PosterGallery items={HISTORY_PANELS} cols="grid-cols-2 md:grid-cols-4" />
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        <Card className="overflow-hidden">
          <img src="/history/history-08.jpg" alt="日新小学 A & B 校" loading="lazy" className="w-full" />
          <div className="p-3 text-xs font-semibold text-stone-600">日新小学 A &amp; B 校</div>
        </Card>
        <Card className="overflow-hidden">
          <img src="/history/history-09.jpg" alt="日新独立中学与日新国民型中学" loading="lazy" className="w-full" />
          <div className="p-3 text-xs font-semibold text-stone-600">日新独立中学 · 日新国民型中学</div>
        </Card>
      </div>
    </Section>

    {/* 校园平面图 */}
    <Section tint>
      <SectionTitle id="campus" eyebrow="Campus" title="校园平面图" desc="2026 年度校园平面图。" />
      <Card className="p-3 sm:p-5 max-w-3xl mx-auto">
        <ZoomImage src="/history/campus-map.jpg" alt="2026 年度校园平面图" className="w-full rounded-xl" />
        <div className="mt-3 flex items-center gap-2 text-xs text-stone-500"><MapPin className="w-4 h-4 text-jitsin-red" /> 点击图片可放大。</div>
      </Card>
    </Section>
  </>
);
