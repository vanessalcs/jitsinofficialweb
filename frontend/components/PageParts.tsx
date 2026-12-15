import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export const PageHero: React.FC<{ eyebrow: string; title: string; subtitle: string; children?: React.ReactNode }> = ({ eyebrow, title, subtitle, children }) => (
  <section className="relative overflow-hidden bg-gradient-to-br from-jitsin-deepred via-jitsin-red to-jitsin-crimson text-white">
    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, #fff 0, transparent 40%), radial-gradient(circle at 85% 80%, #D4AF37 0, transparent 35%)' }} />
    <div className="relative container mx-auto px-4 lg:px-8 py-14 sm:py-20">
      <span className="inline-block text-[11px] font-bold tracking-[0.2em] text-amber-300 uppercase mb-3">{eyebrow}</span>
      <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">{title}</h1>
      <p className="mt-4 max-w-2xl text-sm sm:text-base text-red-50/90 leading-relaxed">{subtitle}</p>
      {children && <div className="mt-6 flex flex-wrap gap-2">{children}</div>}
    </div>
  </section>
);

export const SectionTitle: React.FC<{ id?: string; eyebrow?: string; title: string; desc?: string }> = ({ id, eyebrow, title, desc }) => (
  <div id={id} className="scroll-mt-24 mb-8">
    {eyebrow && <span className="text-[11px] font-bold tracking-[0.18em] text-jitsin-red uppercase">{eyebrow}</span>}
    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">{title}</h2>
    <div className="mt-3 h-1 w-14 rounded-full bg-amber-400" />
    {desc && <p className="mt-3 text-sm text-stone-600 max-w-3xl leading-relaxed">{desc}</p>}
  </div>
);

export const Section: React.FC<{ tint?: boolean; children: React.ReactNode }> = ({ tint, children }) => (
  <section className={tint ? 'py-16 sm:py-20 bg-stone-100/70 border-y border-stone-200' : 'py-16 sm:py-20'}>
    <div className="container mx-auto px-4 lg:px-8">{children}</div>
  </section>
);

export const Card: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => (
  <div className={`bg-white rounded-2xl border border-stone-200 shadow-sm ${className}`}>{children}</div>
);

export const AnchorChip: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-xs font-semibold backdrop-blur transition-colors">{children}</a>
);

// 海报画廊：点击放大
export const PosterGallery: React.FC<{ items: { src: string; title: string }[]; cols?: string }> = ({ items, cols = 'grid-cols-2 md:grid-cols-3' }) => {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((o) => (o === null ? o : (o + 1) % items.length));
      if (e.key === 'ArrowLeft') setOpen((o) => (o === null ? o : (o - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, items.length]);

  return (
    <>
      <div className={`grid ${cols} gap-3 sm:gap-4`}>
        {items.map((p, i) => (
          <button key={p.src} onClick={() => setOpen(i)} className="group text-left bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md hover:border-jitsin-red/40 transition">
            <div className="aspect-[4/3] bg-stone-100 overflow-hidden">
              <img src={p.src} alt={p.title} loading="lazy" className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300" />
            </div>
            <div className="px-3 py-2 text-xs font-semibold text-stone-700">{p.title}</div>
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="fixed inset-0 z-[60] bg-stone-950/90 flex flex-col items-center justify-center p-3 sm:p-6" onClick={() => setOpen(null)}>
          <button className="absolute top-3 right-3 p-2 rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="关闭"><X className="w-5 h-5" /></button>
          <img src={items[open].src} alt={items[open].title} className="max-h-[82vh] max-w-full rounded-lg shadow-2xl object-contain" onClick={(e) => e.stopPropagation()} />
          <div className="mt-3 text-sm text-white/90 font-semibold" onClick={(e) => e.stopPropagation()}>
            {items[open].title} <span className="text-white/50 font-normal">· {open + 1}/{items.length}（可用 ← → 键切换）</span>
          </div>
        </div>
      )}
    </>
  );
};

export const ZoomImage: React.FC<{ src: string; alt: string; className?: string }> = ({ src, alt, className = '' }) => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return (
    <>
      <img src={src} alt={alt} loading="lazy" onClick={() => setOpen(true)} className={`cursor-zoom-in ${className}`} />
      {open && (
        <div className="fixed inset-0 z-[60] bg-stone-950/90 flex items-center justify-center p-3 cursor-zoom-out" onClick={() => setOpen(false)}>
          <img src={src} alt={alt} className="max-h-[92vh] max-w-full rounded-lg shadow-2xl object-contain" />
        </div>
      )}
    </>
  );
};
