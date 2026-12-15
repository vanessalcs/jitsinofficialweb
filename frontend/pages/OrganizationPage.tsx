import React from 'react';
import { ArrowUpRight, Lock, GraduationCap, Users, Heart, History } from 'lucide-react';
import { PageHero, Section, SectionTitle, Card, AnchorChip, ZoomImage } from '../components/PageParts';
import { DEPARTMENTS } from '../components/DepartmentsModal';
import { BOARD_ADVISOR, BOARD_HONORARY, BOARD_CHAIR, BOARD_VICE, BOARD_OFFICERS, BOARD_MEMBERS, BoardPerson } from '../data/boardData';

const Person: React.FC<{ p: BoardPerson; big?: boolean }> = ({ p, big }) => (
  <div className={`bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden text-center ${big ? 'w-44 sm:w-52' : ''}`}>
    <div className={`bg-stone-100 ${big ? 'aspect-[3/4]' : 'aspect-[3/4]'}`}>
      <img src={p.photo} alt={p.name} loading="lazy" className={`w-full h-full object-cover object-top ${p.deceased ? 'grayscale' : ''}`} />
    </div>
    <div className="p-2.5">
      <div className={`font-serif font-bold text-stone-900 ${big ? 'text-base' : 'text-sm'}`}>{p.name}</div>
      <div className="text-[11px] text-jitsin-red font-semibold mt-0.5">{p.role}</div>
    </div>
  </div>
);

const Row: React.FC<{ title: string; people: BoardPerson[]; cols: string }> = ({ title, people, cols }) => (
  <div className="mt-10">
    <h3 className="text-xs font-bold tracking-widest text-stone-400 uppercase mb-3">{title}</h3>
    <div className={`grid ${cols} gap-3 sm:gap-4`}>{people.map((p) => <Person key={p.role + p.name} p={p} />)}</div>
  </div>
);

export const OrganizationPage: React.FC = () => (
  <>
    <PageHero
      eyebrow="Organization"
      title="学校组织"
      subtitle="日新独中由董事会、行政与教学单位、家教协会及校友共同支撑，家、校、社三方携手，办好华文教育。"
    >
      <AnchorChip href="#board">董事会</AnchorChip>
      <AnchorChip href="#pta">家教协会</AnchorChip>
      <AnchorChip href="#departments">行政单位</AnchorChip>
      <AnchorChip href="#alumni">校友会</AnchorChip>
    </PageHero>

    {/* 董事会 */}
    <Section>
      <SectionTitle id="board" eyebrow="Board of Directors" title="第 32 届（2025–2026）董事会" desc="董事会为学校最高决策机构，负责办学方针、校务发展与建设。" />
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
        {BOARD_CHAIR.map((p) => <Person key={p.name} p={p} big />)}
      </div>
      <Row title="副董事长" people={BOARD_VICE} cols="grid-cols-3 md:grid-cols-6" />
      <Row title="总务 · 财政 · 查账 · 监学 · 文书" people={BOARD_OFFICERS} cols="grid-cols-3 sm:grid-cols-4 md:grid-cols-7" />
      <Row title="荣誉董事" people={BOARD_HONORARY} cols="grid-cols-3 md:grid-cols-5" />
      <div className="mt-10 grid md:grid-cols-[200px_1fr] gap-5 items-start">
        <div className="max-w-[200px]"><Person p={BOARD_ADVISOR} /></div>
        <Card className="p-5">
          <h3 className="font-serif font-bold text-lg flex items-center gap-2"><History className="w-5 h-5 text-jitsin-red" /> 会务顾问</h3>
          <p className="text-sm text-stone-600 mt-2 leading-relaxed">高级拿督斯里郑奕南自 1980 年起出任董事长，服务 41 年，于 2021 年卸任并获委任为董事会终生“会务顾问”。学校图书馆为此冠名“郑奕南图书馆”。</p>
        </Card>
      </div>
      <Card className="mt-8 p-5 sm:p-6">
        <h3 className="font-serif font-bold text-lg flex items-center gap-2"><Users className="w-5 h-5 text-jitsin-red" /> 董事</h3>
        <p className="mt-3 text-sm text-stone-700 leading-8">
          {BOARD_MEMBERS.map((n, i) => (
            <span key={n} className="inline-block mr-2 mb-1 px-2.5 py-0.5 rounded-full bg-stone-100 border border-stone-200 text-[13px] leading-6">{n}</span>
          ))}
        </p>
      </Card>
    </Section>

    {/* 家教协会 */}
    <Section tint>
      <SectionTitle id="pta" eyebrow="Parent-Teacher Association" title="家教协会" desc="家教协会成立于 1995 年，第一任主席为黄维忠。多年来透过义演、嘉年华、义卖等活动，为学校筹募活动基金与清寒生助学金。" />
      <div className="grid lg:grid-cols-5 gap-6 items-start">
        <Card className="lg:col-span-2 p-3 sm:p-4">
          <ZoomImage src="/org/pta-2025-2026.jpg" alt="第 16 届（2025–2026）家教协会理事会" className="w-full rounded-xl" />
          <p className="text-xs text-stone-500 mt-2 px-1">第 16 届（2025–2026）家教协会理事会，点击可放大。</p>
        </Card>
        <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
          {[
            { y: '1995', t: '家教协会成立', d: '第一任主席为黄维忠。' },
            { y: '2012', t: '珍珠计划', d: '透过活动领养和赞助方式筹募活动基金。' },
            { y: '2016', t: '缘聚山脚下嘉年华', d: '义卖会共筹获 30 万令吉，为全校师生筹募活动基金。' },
            { y: '2022', t: 'Econsave 星洲华教义演', d: '筹募家协活动基金及清寒生助学金，筹获 80 余万令吉。' },
          ].map((x) => (
            <Card key={x.y} className="p-4">
              <div className="font-display font-bold text-xl text-jitsin-red">{x.y}</div>
              <div className="font-serif font-bold text-stone-900 mt-0.5">{x.t}</div>
              <p className="text-sm text-stone-600 mt-1">{x.d}</p>
            </Card>
          ))}
        </div>
      </div>
    </Section>

    {/* 行政单位 */}
    <Section>
      <SectionTitle id="departments" eyebrow="Departments" title="行政单位" desc="各处室与中心的网站。部分网站仅限校内同仁以学校电邮登入。" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {DEPARTMENTS.map((d) => {
          const Icon = d.icon;
          const inner = (
            <>
              <div className="flex items-start justify-between">
                <div className="p-2.5 rounded-xl bg-red-50 text-jitsin-red group-hover:bg-jitsin-red group-hover:text-white transition-colors"><Icon className="w-5 h-5" /></div>
                {d.url ? <ArrowUpRight className="w-4 h-4 text-stone-300 group-hover:text-jitsin-red" /> : <Lock className="w-4 h-4 text-stone-300" />}
              </div>
              <div className="mt-3 font-serif font-bold text-stone-900">{d.name}</div>
              <div className="text-[11px] text-stone-500 mt-0.5">{d.en}</div>
            </>
          );
          return d.url ? (
            <a key={d.name} href={d.url} target="_blank" rel="noopener noreferrer" className="group block bg-white rounded-2xl border border-stone-200 p-4 shadow-sm hover:shadow-md hover:border-jitsin-red/40 transition">{inner}</a>
          ) : (
            <div key={d.name} className="group bg-white/60 rounded-2xl border border-stone-200 p-4">{inner}</div>
          );
        })}
      </div>
    </Section>

    {/* 校友会 */}
    <Section tint>
      <SectionTitle id="alumni" eyebrow="Alumni" title="日新校友" desc="日新的校友会历史几乎与学校同样悠久，历届校友始终是母校最坚实的后盾。" />
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { icon: GraduationCap, y: '1938', t: '校友会成立', d: '第一届高小毕业生成立校友会，并创办业余剧团。' },
          { icon: Heart, y: '1993', t: '捐建高中电脑室', d: '大山脚日新校友会捐献 5 万令吉，高中电脑室以校友会命名。' },
          { icon: Users, y: '2018', t: '百年校庆', d: '中马日新校友会捐赠圆环与环保绿墙；10 月 6 日举行“校友回校日联谊晚宴”，并与历届校友联办“乐骑山脚下”。' },
        ].map(({ icon: Icon, y, t, d }) => (
          <Card key={y} className="p-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-red-50 text-jitsin-red"><Icon className="w-5 h-5" /></div>
              <div className="font-display text-xl font-bold text-jitsin-red">{y}</div>
            </div>
            <div className="font-serif font-bold text-stone-900 mt-3">{t}</div>
            <p className="text-sm text-stone-600 mt-1 leading-relaxed">{d}</p>
          </Card>
        ))}
      </div>
    </Section>
  </>
);
