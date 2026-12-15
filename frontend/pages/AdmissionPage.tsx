import React from 'react';
import { Phone, MessageCircle, Mail, FileText, ExternalLink, CalendarClock, CheckCircle2, Landmark, Globe2, ArrowRightLeft, BookOpen, Clock } from 'lucide-react';
import { PageHero, Section, SectionTitle, Card, AnchorChip, PosterGallery } from '../components/PageParts';
import * as D from '../data/intakeData';

const FeeTable: React.FC<{ title: string; head: string[]; rows: D.FeeRow[]; note?: string }> = ({ title, head, rows, note }) => (
  <Card className="overflow-hidden">
    <div className="px-4 py-3 bg-stone-50 border-b border-stone-200 font-serif font-bold text-stone-900">{title}</div>
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-[11px] uppercase tracking-wider text-stone-400">
            <th className="text-left font-bold px-4 py-2">项目</th>
            {head.map((h) => <th key={h} className="text-right font-bold px-4 py-2 whitespace-nowrap">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.item} className="border-t border-stone-100">
              <td className="px-4 py-2.5 text-stone-700">{r.item}{r.note && <div className="text-[11px] text-stone-400">{r.note}</div>}</td>
              {r.values.map((v, i) => <td key={i} className="px-4 py-2.5 text-right font-semibold text-stone-900 tabular-nums">{v}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {note && <div className="px-4 py-2 text-[11px] text-stone-500 border-t border-stone-100 bg-stone-50/60">{note}</div>}
  </Card>
);

const Steps: React.FC<{ items: { title: string; desc: string }[] }> = ({ items }) => (
  <ol className="space-y-3">
    {items.map((s, i) => (
      <li key={s.title} className="flex gap-3">
        <span className="shrink-0 w-7 h-7 rounded-full bg-jitsin-red text-white text-xs font-bold flex items-center justify-center">{i + 1}</span>
        <div><div className="font-semibold text-stone-900 text-sm">{s.title}</div><p className="text-sm text-stone-600 mt-0.5">{s.desc}</p></div>
      </li>
    ))}
  </ol>
);

export const AdmissionPage: React.FC = () => {
  const closed = Date.now() > D.INTAKE_DEADLINE.getTime();
  return (
    <>
      <PageHero
        eyebrow="Admission"
        title="招生专区"
        subtitle="欢迎报读日新独中。这里整理了初中一新生报名、国际生与插班生申请、课程设计、收费标准与升学情报。"
      >
        <AnchorChip href="#junior1">初一新生</AnchorChip>
        <AnchorChip href="#other">国际生 / 插班生</AnchorChip>
        <AnchorChip href="#courses">课程设计</AnchorChip>
        <AnchorChip href="#fees">收费标准</AnchorChip>
        <AnchorChip href="#further-study">升学情报</AnchorChip>
        <AnchorChip href="#posters">海报</AnchorChip>
      </PageHero>

      {/* 联系 */}
      <section className="-mt-8 relative z-10">
        <div className="container mx-auto px-4 lg:px-8">
          <Card className="p-4 sm:p-5 grid sm:grid-cols-3 gap-3">
            <a href={D.INTAKE_CONTACT.phoneHref} className="flex items-center gap-3 p-2 rounded-xl hover:bg-stone-50"><span className="p-2.5 rounded-xl bg-red-50 text-jitsin-red"><Phone className="w-4 h-4" /></span><span><span className="block text-[11px] text-stone-400 font-bold">电话</span><span className="text-sm font-semibold">{D.INTAKE_CONTACT.phone}</span></span></a>
            <a href={D.INTAKE_CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-2 rounded-xl hover:bg-stone-50"><span className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600"><MessageCircle className="w-4 h-4" /></span><span><span className="block text-[11px] text-stone-400 font-bold">WhatsApp</span><span className="text-sm font-semibold">{D.INTAKE_CONTACT.whatsapp}</span></span></a>
            <a href={`mailto:${D.INTAKE_CONTACT.email}`} className="flex items-center gap-3 p-2 rounded-xl hover:bg-stone-50 min-w-0"><span className="p-2.5 rounded-xl bg-amber-50 text-amber-700"><Mail className="w-4 h-4" /></span><span className="min-w-0"><span className="block text-[11px] text-stone-400 font-bold">电邮</span><span className="text-sm font-semibold break-all">{D.INTAKE_CONTACT.email}</span></span></a>
          </Card>
        </div>
      </section>

      {/* 初一新生 */}
      <Section>
        <SectionTitle id="junior1" eyebrow={`${D.INTAKE_YEAR} Junior 1 Intake`} title={`${D.INTAKE_YEAR} 年度初中一新生报名`} />
        <div className={`mb-8 rounded-2xl border p-4 sm:p-5 flex gap-3 items-start ${closed ? 'bg-stone-100 border-stone-300' : 'bg-emerald-50 border-emerald-200'}`}>
          <CalendarClock className={`w-5 h-5 mt-0.5 shrink-0 ${closed ? 'text-stone-500' : 'text-emerald-600'}`} />
          <div className="text-sm">
            <div className="font-bold text-stone-900">{closed ? `${D.INTAKE_YEAR} 年度初中一报名已截止` : '报名进行中'}</div>
            <p className="text-stone-600 mt-0.5">
              {closed ? '以下为上一轮招生流程，供参考。下一年度的招生日期公布后将更新；如有疑问请联络教务处。' : '截止日期：10.9.2026（四）下午 4:00。'}
            </p>
            {!closed && <a href={D.INTAKE_CONTACT.form} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-3 px-4 py-2 rounded-full bg-jitsin-red text-white font-semibold text-xs hover:bg-jitsin-deepred"><FileText className="w-4 h-4" />立即网上报名</a>}
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <Card className="lg:col-span-3 p-5 sm:p-6">
            <h3 className="font-serif font-bold text-lg mb-4">报名流程与日期</h3>
            <ol className="relative border-l-2 border-amber-300/70 pl-6 space-y-5">
              {D.INTAKE_STEPS.map((s) => (
                <li key={s.title} className="relative">
                  <span className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-jitsin-red border-2 border-white" />
                  <div className="text-[11px] font-bold text-jitsin-red">{s.date}</div>
                  <div className="font-semibold text-stone-900">{s.title}</div>
                  <p className="text-sm text-stone-600">{s.desc}</p>
                </li>
              ))}
            </ol>
          </Card>
          <div className="lg:col-span-2 space-y-4">
            <Card className="p-5">
              <h3 className="font-serif font-bold text-lg mb-3 flex items-center gap-2"><Clock className="w-5 h-5 text-jitsin-red" />考试时间表</h3>
              <table className="w-full text-sm"><tbody>
                {D.EXAM_SCHEDULE.map((e) => (
                  <tr key={e.time + e.subject} className="border-t first:border-0 border-stone-100"><td className="py-2 pr-3 text-stone-500 tabular-nums whitespace-nowrap">{e.time}</td><td className="py-2 font-semibold text-stone-800">{e.subject}</td></tr>
                ))}
              </tbody></table>
            </Card>
            <Card className="p-5">
              <h3 className="font-serif font-bold text-lg mb-3 flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-jitsin-red" />注册时请携带</h3>
              <ul className="space-y-1.5 text-sm text-stone-700 list-disc pl-5 marker:text-amber-500">{D.REGISTER_BRING.map((b) => <li key={b}>{b}</li>)}</ul>
            </Card>
            <Card className="p-5">
              <h3 className="font-serif font-bold text-lg mb-3 flex items-center gap-2"><Landmark className="w-5 h-5 text-jitsin-red" />报名费 RM50 转账</h3>
              <dl className="text-sm space-y-1.5">
                <div><dt className="text-[11px] text-stone-400 font-bold">银行</dt><dd className="font-semibold">{D.BANK.bank}</dd></div>
                <div><dt className="text-[11px] text-stone-400 font-bold">户口名称</dt><dd className="font-semibold break-words">{D.BANK.name}</dd></div>
                <div><dt className="text-[11px] text-stone-400 font-bold">参考（Reference）</dt><dd className="font-semibold">{D.BANK.ref}</dd></div>
              </dl>
            </Card>
          </div>
        </div>
      </Section>

      {/* 国际生 / 插班生 */}
      <Section tint>
        <SectionTitle id="other" eyebrow="International & Transfer" title="国际生与插班生" desc="申请者须通过入学考试。" />
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-5 sm:p-6">
            <h3 className="font-serif font-bold text-lg mb-1 flex items-center gap-2"><Globe2 className="w-5 h-5 text-jitsin-red" />国际生</h3>
            <p className="text-xs text-stone-500 mb-4">{D.INTL_NOTE}</p>
            <Steps items={D.INTL_STEPS} />
            <div className="mt-5 rounded-xl bg-stone-50 border border-stone-200 p-3">
              <div className="text-[11px] font-bold text-stone-400 uppercase mb-1">相关费用</div>
              {D.INTL_FEES.map(([k, v]) => <div key={k} className="flex justify-between text-sm py-1"><span className="text-stone-600">{k}</span><span className="font-semibold tabular-nums">{v}</span></div>)}
            </div>
          </Card>
          <Card className="p-5 sm:p-6">
            <h3 className="font-serif font-bold text-lg mb-1 flex items-center gap-2"><ArrowRightLeft className="w-5 h-5 text-jitsin-red" />插班生</h3>
            <p className="text-xs text-stone-500 mb-4">{D.TRANSFER_NOTE}</p>
            <Steps items={D.TRANSFER_STEPS} />
          </Card>
        </div>
        <div className="mt-5 text-center">
          <a href={D.INTAKE_CONTACT.applicationForm} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-stone-300 text-sm font-semibold text-stone-800 hover:border-jitsin-red hover:text-jitsin-red"><FileText className="w-4 h-4" />下载申请表格（国际生 / 插班生）<ExternalLink className="w-3.5 h-3.5" /></a>
        </div>
      </Section>

      {/* 课程设计 */}
      <Section>
        <SectionTitle id="courses" eyebrow="Curriculum" title="课程设计" desc="日新独中采 3+3 学制（初中三年、高中三年），自 2016 年起实施上课五天制。" />
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-5 sm:p-6">
            <h3 className="font-serif font-bold text-lg mb-3">初中</h3>
            <div className="space-y-3">{D.COURSES.junior.map((c) => <div key={c.name} className="rounded-xl bg-stone-50 border border-stone-200 p-3"><div className="font-semibold text-jitsin-red">{c.name}</div><p className="text-sm text-stone-600 mt-0.5">{c.desc}</p></div>)}</div>
            <div className="mt-4 text-[11px] font-bold text-stone-400 uppercase">英文选修</div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">{D.COURSES.englishJunior.map((x) => <span key={x} className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs border border-amber-200">{x}</span>)}</div>
          </Card>
          <Card className="p-5 sm:p-6">
            <h3 className="font-serif font-bold text-lg mb-3">高中</h3>
            <div className="grid grid-cols-2 gap-3">{D.COURSES.senior.map((c) => <div key={c.name} className="rounded-xl bg-stone-50 border border-stone-200 p-3"><div className="font-semibold text-jitsin-red">{c.name}</div>{c.desc && <p className="text-xs text-stone-600 mt-0.5">{c.desc}</p>}</div>)}</div>
            <div className="mt-4 text-[11px] font-bold text-stone-400 uppercase">英文选修</div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">{D.COURSES.englishSenior.map((x) => <span key={x} className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs border border-amber-200">{x}</span>)}</div>
          </Card>
        </div>
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <Card className="p-5 sm:p-6">
            <h3 className="font-serif font-bold text-lg mb-3 flex items-center gap-2"><Clock className="w-5 h-5 text-jitsin-red" />作息时间</h3>
            <table className="w-full text-sm"><tbody>{D.TIMETABLE.map(([t, e]) => <tr key={t} className="border-t first:border-0 border-stone-100"><td className="py-2 pr-4 font-semibold tabular-nums text-jitsin-red whitespace-nowrap">{t}</td><td className="py-2 text-stone-700">{e}</td></tr>)}</tbody></table>
            <p className="text-[11px] text-stone-400 mt-2">周一下午 4:00 放学，其余日子 2:25 放学。</p>
          </Card>
          <Card className="p-5 sm:p-6">
            <h3 className="font-serif font-bold text-lg mb-3 flex items-center gap-2"><BookOpen className="w-5 h-5 text-jitsin-red" />联课活动与校园生活</h3>
            <p className="text-sm text-stone-600">每年的重点活动包括：</p>
            <div className="mt-2 flex flex-wrap gap-1.5">{D.CAMPUS_LIFE.map((x) => <span key={x} className="px-2.5 py-1 rounded-full bg-stone-100 text-stone-700 text-xs border border-stone-200">{x}</span>)}</div>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={D.INTAKE_CONTACT.coCurriculum} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-jitsin-red text-white text-xs font-semibold hover:bg-jitsin-deepred">联课活动处网站 <ExternalLink className="w-3.5 h-3.5" /></a>
              <a href={D.INTAKE_CONTACT.magazine} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-stone-300 text-xs font-semibold hover:border-jitsin-red hover:text-jitsin-red">《日新时代》 <ExternalLink className="w-3.5 h-3.5" /></a>
            </div>
          </Card>
        </div>
        <div className="mt-6"><PosterGallery items={D.POSTERS_COURSE} cols="grid-cols-2 md:grid-cols-4" /></div>
      </Section>

      {/* 收费 */}
      <Section tint>
        <SectionTitle id="fees" eyebrow="Fees" title="收费标准" desc="单位：令吉（RM）。以下由学校收费海报整理，如有出入以学校最新公布为准。" />
        <div className="grid lg:grid-cols-2 gap-6">
          <FeeTable title="初中一 · 学费与杂费" head={['本地生', '国际生']} rows={D.FEE_MONTHLY_JUNIOR} />
          <FeeTable title="高中一 · 学费与杂费" head={['本地生', '国际生']} rows={D.FEE_MONTHLY_SENIOR} />
          <FeeTable title="宿舍" head={['RM']} rows={D.FEE_HOSTEL} />
          <Card className="overflow-hidden">
            <div className="px-4 py-3 bg-stone-50 border-b border-stone-200 font-serif font-bold text-stone-900">初一注册所须缴交费用</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-[11px] uppercase tracking-wider text-stone-400"><th className="text-left px-4 py-2">项目</th><th className="text-right px-4 py-2">本地生</th><th className="text-right px-4 py-2">外籍生</th></tr></thead>
                <tbody>
                  {D.FEE_REGISTRATION.map((r) => (
                    <tr key={r.item} className="border-t border-stone-100"><td className="px-4 py-2 text-stone-700">{r.item}{r.boysOnly && <span className="text-[11px] text-stone-400">（仅男生）</span>}</td><td className="px-4 py-2 text-right tabular-nums font-semibold">{r.local}</td><td className="px-4 py-2 text-right tabular-nums font-semibold">{r.intl}</td></tr>
                  ))}
                  <tr className="border-t-2 border-stone-200 bg-red-50/50"><td className="px-4 py-2.5 font-bold text-jitsin-red">总额</td>
                    <td className="px-4 py-2.5 text-right font-bold text-jitsin-red tabular-nums">{D.FEE_REG_TOTAL.local.map((x) => <div key={x}>{x}</div>)}</td>
                    <td className="px-4 py-2.5 text-right font-bold text-jitsin-red tabular-nums">{D.FEE_REG_TOTAL.intl.map((x) => <div key={x}>{x}</div>)}</td></tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>
        <div className="mt-8"><h3 className="text-xs font-bold tracking-widest text-stone-400 uppercase mb-3">原版收费海报</h3><PosterGallery items={D.POSTERS_FEE} cols="grid-cols-2 md:grid-cols-4" /></div>
      </Section>

      {/* 升学 */}
      <Section>
        <SectionTitle id="further-study" eyebrow="Further Study" title="升学情报" desc="日新校友遍布英国、爱尔兰、澳洲、匈牙利、台湾与中国等地的大学。" />
        <PosterGallery items={D.POSTERS_FURTHER} cols="grid-cols-2 md:grid-cols-3" />
      </Section>

      {/* 海报 */}
      <Section tint>
        <SectionTitle id="posters" eyebrow="Posters" title="招生海报" desc="点击可放大，并可用方向键切换。" />
        <PosterGallery items={D.POSTERS_HOME} cols="grid-cols-2 md:grid-cols-3" />
      </Section>
    </>
  );
};
