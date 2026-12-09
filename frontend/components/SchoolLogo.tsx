import React, { useState, useEffect, useRef } from 'react';

interface SchoolLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showUploadHint?: boolean;
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({ 
  className = '', 
  size = 'md',
  showUploadHint = false
}) => {
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // 从本地缓存读取用户自行上传的原始图片
  useEffect(() => {
    try {
      const savedLogo = localStorage.getItem('jitsin_school_logo_custom');
      if (savedLogo) {
        setCustomLogoUrl(savedLogo);
      }
    } catch {
      // 容错处理
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setCustomLogoUrl(result);
          try {
            localStorage.setItem('jitsin_school_logo_custom', result);
          } catch {
            // localStorage 超限保护
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const sizeMap = {
    sm: 'w-10 h-11',
    md: 'w-14 h-16',
    lg: 'w-20 h-24',
    xl: 'w-32 h-36'
  };

  const selectedSize = sizeMap[size] || sizeMap.md;

  return (
    <div 
      className={`relative inline-flex items-center justify-center select-none flex-shrink-0 group ${selectedSize} ${className}`}
      title="大山脚日新独立中学校徽 (JIT SIN (IND) HIGH SCHOOL)"
    >
      {/* 隐藏的文件上传input，方便随时载入高分辨率原图文件 */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />

      {customLogoUrl ? (
        <img 
          src={customLogoUrl} 
          alt="大山脚日新独立中学校徽" 
          className="w-full h-full object-contain filter drop-shadow-md"
        />
      ) : (
        /* 原图级 1:1 金属浮雕拉丝材质还原，外框透明无黑底 */
        <svg 
          viewBox="0 0 500 580" 
          className="w-full h-full drop-shadow-xl overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* 金属真实拉丝纹理生成器 */}
            <filter id="brushedMetal" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.04 0.95" numOctaves="3" result="noise" />
              <feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0.18 0" result="coloredNoise" />
              <feComposite in2="SourceGraphic" in="coloredNoise" operator="atop" />
            </filter>

            {/* 3D 浮雕与高光阴影滤镜 */}
            <filter id="reliefEffect" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3.5" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.75" />
            </filter>

            <filter id="innerCarve" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="2" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.85" />
            </filter>

            {/* 盾徽外框金属渐变 */}
            <linearGradient id="shieldRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="20%" stopColor="#d1d5db" />
              <stop offset="45%" stopColor="#828894" />
              <stop offset="70%" stopColor="#f3f4f6" />
              <stop offset="90%" stopColor="#9ca3af" />
              <stop offset="100%" stopColor="#4b5563" />
            </linearGradient>

            {/* 盾徽凹陷底板金属渐变 */}
            <linearGradient id="shieldPlateGrad" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#646b77" />
              <stop offset="40%" stopColor="#414853" />
              <stop offset="70%" stopColor="#555c68" />
              <stop offset="100%" stopColor="#2b313b" />
            </linearGradient>

            {/* 牌匾与凸起徽标渐变 */}
            <linearGradient id="embossSilver" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="35%" stopColor="#e2e5eb" />
              <stop offset="65%" stopColor="#afb5c2" />
              <stop offset="100%" stopColor="#838b99" />
            </linearGradient>

            {/* 凸起脊线白高光 */}
            <linearGradient id="ridgeHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#b0b7c4" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#555d6b" stopOpacity="0.9" />
            </linearGradient>

            {/* 文字金属暗雕渐变 */}
            <linearGradient id="darkMetalText" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e242c" />
              <stop offset="50%" stopColor="#28303b" />
              <stop offset="100%" stopColor="#0f1318" />
            </linearGradient>
          </defs>

          {/* 1. 外层金属立体盾牌轮廓 (完全忠实原图盾型) */}
          <path
            d="M 250,18
               C 302,62 368,48 402,72
               C 416,82 410,122 422,135
               C 442,156 474,166 468,198
               C 460,305 444,425 250,562
               C 56,425 40,305 32,198
               C 26,166 58,156 78,135
               C 90,122 84,82 98,72
               C 132,48 198,62 250,18 Z"
            fill="url(#shieldRimGrad)"
            stroke="#2e3540"
            strokeWidth="3.5"
            filter="url(#reliefEffect)"
          />

          {/* 2. 盾牌内圈深拉丝金属底板 */}
          <path
            d="M 250,42
               C 296,80 354,68 384,88
               C 396,98 392,130 402,142
               C 420,160 448,170 442,198
               C 436,290 422,398 250,528
               C 78,398 64,290 58,198
               C 52,170 80,160 98,142
               C 108,130 104,98 116,88
               C 146,68 204,80 250,42 Z"
            fill="url(#shieldPlateGrad)"
            stroke="#1a1f26"
            strokeWidth="3"
          />

          {/* 3. 内边缘凹槽立体阴影线 */}
          <path
            d="M 250,52
               C 292,88 346,78 374,96
               C 384,104 380,132 390,144
               C 406,162 432,172 428,198
               C 422,282 408,382 250,508
               C 92,382 78,282 72,198
               C 68,172 94,162 110,144
               C 120,132 116,104 126,96
               C 154,78 208,88 250,52 Z"
            fill="none"
            stroke="#14181f"
            strokeWidth="3"
            opacity="0.8"
          />

          {/* 4. 上方朝阳：9道金属光芒 (带中央立体背脊) */}
          <g filter="url(#innerCarve)">
            {/* 顶正中主光芒 */}
            <polygon points="250,105 241,208 259,208" fill="url(#embossSilver)" stroke="#222831" strokeWidth="1.5" />
            <line x1="250" y1="105" x2="250" y2="208" stroke="#ffffff" strokeWidth="1" opacity="0.8" />

            {/* 左边 4 道光芒 */}
            <polygon points="214,120 218,210 236,214" fill="url(#embossSilver)" stroke="#222831" strokeWidth="1.5" />
            <polygon points="178,146 198,220 214,228" fill="url(#embossSilver)" stroke="#222831" strokeWidth="1.5" />
            <polygon points="148,182 180,234 194,244" fill="url(#embossSilver)" stroke="#222831" strokeWidth="1.5" />
            <polygon points="132,228 168,252 180,264" fill="url(#embossSilver)" stroke="#222831" strokeWidth="1.5" />

            {/* 右边 4 道光芒 */}
            <polygon points="286,120 264,214 282,210" fill="url(#embossSilver)" stroke="#222831" strokeWidth="1.5" />
            <polygon points="322,146 286,228 302,220" fill="url(#embossSilver)" stroke="#222831" strokeWidth="1.5" />
            <polygon points="352,182 306,244 320,234" fill="url(#embossSilver)" stroke="#222831" strokeWidth="1.5" />
            <polygon points="368,228 320,264 332,252" fill="url(#embossSilver)" stroke="#222831" strokeWidth="1.5" />

            {/* 太阳半圆弧 (旭日东升) */}
            <path
              d="M 185,258 A 65,65 0 0,1 315,258 Z"
              fill="url(#embossSilver)"
              stroke="#1b2027"
              strokeWidth="5"
            />
            {/* 太阳内弧阴影 */}
            <path
              d="M 198,258 A 52,52 0 0,1 302,258 Z"
              fill="#2b313b"
              stroke="#1b2027"
              strokeWidth="2"
            />
          </g>

          {/* 5. 中间牌匾：弧形横幅底座 */}
          <g filter="url(#reliefEffect)">
            <path
              d="M 85,268 Q 250,248 415,268 L 415,348 Q 250,328 85,348 Z"
              fill="url(#embossSilver)"
              stroke="#1e242c"
              strokeWidth="4"
            />

            {/* 牌匾左右立体固定铆钉 */}
            <circle cx="108" cy="308" r="8" fill="#2d343f" stroke="#e2e8f0" strokeWidth="2.5" />
            <circle cx="392" cy="308" r="8" fill="#2d343f" stroke="#e2e8f0" strokeWidth="2.5" />

            {/* 牌匾正中央主校名：日新獨中 (厚重金属浮雕字体，完全忠实原版) */}
            <text
              x="250"
              y="322"
              textAnchor="middle"
              fill="url(#darkMetalText)"
              fontFamily="'Noto Serif SC', 'PingFang SC', 'Source Han Serif SC', serif"
              fontWeight="900"
              fontSize="52"
              letterSpacing="8"
              stroke="#0f141a"
              strokeWidth="1.2"
              filter="url(#innerCarve)"
            >
              日新獨中
            </text>
          </g>

          {/* 6. 英文校名栏 (JIT SIN (IND) HIGH SCHOOL) */}
          <g filter="url(#innerCarve)">
            <text
              x="250"
              y="375"
              textAnchor="middle"
              fill="url(#embossSilver)"
              fontFamily="'Cinzel', 'Plus Jakarta Sans', sans-serif"
              fontWeight="900"
              fontSize="21"
              letterSpacing="2.5"
              stroke="#151a21"
              strokeWidth="1"
            >
              JIT SIN [IND] HIGH SCHOOL
            </text>

            {/* 横向分隔凹线 */}
            <path 
              d="M 105,392 Q 250,382 395,392" 
              fill="none" 
              stroke="#1a1f26" 
              strokeWidth="4.5" 
              strokeLinecap="round" 
            />
          </g>

          {/* 7. 下方三道波浪：象征大山脚山水相依与浩瀚文化 */}
          <g fill="none" stroke="url(#embossSilver)" strokeLinecap="round" filter="url(#reliefEffect)">
            {/* 第 1 道波浪 */}
            <path
              d="M 110,424 C 155,400 200,446 250,424 C 300,402 345,446 390,424"
              strokeWidth="16"
              stroke="#1b2027"
            />
            <path
              d="M 110,424 C 155,400 200,446 250,424 C 300,402 345,446 390,424"
              strokeWidth="13"
              stroke="url(#embossSilver)"
            />

            {/* 第 2 道波浪 */}
            <path
              d="M 122,468 C 165,444 205,488 250,468 C 295,448 335,488 378,468"
              strokeWidth="16"
              stroke="#1b2027"
            />
            <path
              d="M 122,468 C 165,444 205,488 250,468 C 295,448 335,488 378,468"
              strokeWidth="13"
              stroke="url(#embossSilver)"
            />

            {/* 第 3 道波浪 */}
            <path
              d="M 145,512 C 180,494 215,532 250,512 C 285,492 320,532 355,512"
              strokeWidth="15"
              stroke="#1b2027"
            />
            <path
              d="M 145,512 C 180,494 215,532 250,512 C 285,492 320,532 355,512"
              strokeWidth="12"
              stroke="url(#embossSilver)"
            />
          </g>

          {/* 8. 盾徽表面细腻高光弧度 */}
          <path
            d="M 250,48 C 292,84 344,72 370,92 C 382,150 422,270 250,516 C 78,270 118,150 130,92 C 156,72 208,84 250,48 Z"
            fill="none"
            stroke="url(#ridgeHighlight)"
            strokeWidth="1.5"
            opacity="0.35"
          />
        </svg>
      )}

      {/* 点击上传本地真实图片按钮 (仅当鼠标悬停提示时可用) */}
      {showUploadHint && (
        <button
          onClick={() => fileInputRef.current?.click()}
          className="absolute -bottom-2 opacity-0 group-hover:opacity-100 transition-opacity bg-stone-900/90 text-amber-300 text-[9px] px-1.5 py-0.5 rounded shadow whitespace-nowrap border border-amber-400/40"
        >
          更换校徽原图
        </button>
      )}
    </div>
  );
};
