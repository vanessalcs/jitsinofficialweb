import React from 'react';
import { SOCIAL_LINKS } from '../constants';

// Brand glyphs (simple-icons style, 24x24) — lucide-react has no brand icons in this version.
const PATHS = {
  facebook:
    'M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z',
  instagram:
    'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z',
  youtube:
    'M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z',
} as const;

const HOVER = {
  facebook: 'hover:bg-[#1877F2] hover:border-[#1877F2]',
  instagram: 'hover:bg-[#E1306C] hover:border-[#E1306C]',
  youtube: 'hover:bg-[#FF0000] hover:border-[#FF0000]',
} as const;

interface SocialLinksProps {
  /** 'dark' for dark backgrounds (footer, top strip), 'light' for white backgrounds (banner). */
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md';
  className?: string;
}

export const SocialLinks: React.FC<SocialLinksProps> = ({ tone = 'dark', size = 'md', className = '' }) => {
  const box = size === 'sm' ? 'w-6 h-6' : 'w-9 h-9';
  const icon = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4';
  const base =
    tone === 'dark'
      ? 'bg-white/10 border-white/20 text-white'
      : 'bg-stone-100 border-stone-200 text-stone-600';
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {SOCIAL_LINKS.map((s) => (
        <a
          key={s.id}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          title={s.label}
          className={`${box} rounded-full border flex items-center justify-center transition-colors hover:text-white ${base} ${HOVER[s.id]}`}
        >
          <svg viewBox="0 0 24 24" className={icon} fill="currentColor" aria-hidden="true">
            <path d={PATHS[s.id]} />
          </svg>
        </a>
      ))}
    </div>
  );
};
