import React from 'react';

interface SchoolLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Kept for backwards compatibility; the logo is now a fixed image and no longer uploadable in the browser. */
  showUploadHint?: boolean;
}

// Official school emblem. The original full-resolution file is /school-logo.png;
// the page uses a 512px copy of the same image to keep loading fast.
const LOGO_SRC = '/school-logo-512.png';

export const SchoolLogo: React.FC<SchoolLogoProps> = ({
  className = '',
  size = 'md',
}) => {
  const sizeMap = {
    sm: 'w-10 h-11',
    md: 'w-14 h-16',
    lg: 'w-20 h-24',
    xl: 'w-32 h-36'
  };

  const selectedSize = sizeMap[size] || sizeMap.md;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none flex-shrink-0 ${selectedSize} ${className}`}
      title="大山脚日新独立中学校徽 (JIT SIN (IND) HIGH SCHOOL)"
    >
      <img
        src={LOGO_SRC}
        alt="大山脚日新独立中学校徽"
        width={512}
        height={512}
        className="w-full h-full object-contain filter drop-shadow-md"
        draggable={false}
      />
    </div>
  );
};
