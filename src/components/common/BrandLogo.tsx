import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showSubtitle = true,
  className = ''
}) => {
  const isLight = variant === 'light';
  
  const emblemSizes = {
    sm: 'w-7 h-7',
    md: 'w-8 h-8 sm:w-9 sm:h-9',
    lg: 'w-11 h-11 sm:w-12 sm:h-12'
  };

  const titleSizes = {
    sm: 'text-sm font-extrabold tracking-tight',
    md: 'text-base sm:text-lg xl:text-xl font-black tracking-tight',
    lg: 'text-2xl sm:text-3xl font-black tracking-tight'
  };

  const subtitleSizes = {
    sm: 'text-[7px] tracking-[0.18em]',
    md: 'text-[8px] xl:text-[8.5px] tracking-[0.2em]',
    lg: 'text-[10px] tracking-[0.26em]'
  };

  return (
    <div className={`flex items-center gap-2 sm:gap-2.5 group select-none shrink-0 ${className}`}>
      {/* LUXURY MONOGRAM EMBLEM */}
      <div 
        className={`relative ${emblemSizes[size]} rounded-md overflow-hidden flex items-center justify-center transition-all duration-300 shadow-xs shrink-0 ${
          isLight 
            ? 'bg-gradient-to-br from-[#E2CAA4] via-[#C2A379] to-[#987647] text-[#141517] ring-1 ring-white/20' 
            : 'bg-gradient-to-br from-[#1E2022] via-[#2A2D32] to-[#141517] text-[#E8D7BE] ring-1 ring-[#C2A379]/40 group-hover:ring-[#C2A379]'
        }`}
      >
        {/* SVG EMBLEM: GEOMETRIC MARBLE SLAB & 'N' CREST */}
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full p-1 transition-transform duration-500 group-hover:scale-105" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle marble vein line */}
          <path 
            d="M15 85 L45 50 L35 30 L85 15" 
            stroke={isLight ? 'rgba(20,21,23,0.18)' : 'rgba(194,163,121,0.25)'} 
            strokeWidth="2" 
            strokeDasharray="4 2" 
          />
          {/* Diamond Border Frame */}
          <rect 
            x="12" 
            y="12" 
            width="76" 
            height="76" 
            rx="8" 
            stroke={isLight ? '#141517' : '#C2A379'} 
            strokeWidth="3.5" 
            strokeOpacity={isLight ? '0.7' : '0.85'} 
          />
          {/* Stylized 'N' Monogram */}
          <path 
            d="M30 72 V28 L70 72 V28" 
            stroke={isLight ? '#141517' : '#FFFFFF'} 
            strokeWidth="7" 
            strokeLinecap="square" 
            strokeLinejoin="miter" 
          />
          {/* Golden accent node */}
          <circle 
            cx="70" 
            cy="28" 
            r="4.5" 
            fill={isLight ? '#141517' : '#C2A379'} 
          />
          <circle 
            cx="30" 
            cy="72" 
            r="4.5" 
            fill={isLight ? '#141517' : '#C2A379'} 
          />
        </svg>
      </div>

      {/* TYPOGRAPHY */}
      <div className="flex flex-col text-left leading-none shrink-0">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <span 
            className={`font-display uppercase ${titleSizes[size]} transition-colors ${
              isLight ? 'text-white' : 'text-[#1E2022] group-hover:text-[#937549]'
            }`}
          >
            NOORI
          </span>
          <span 
            className={`font-display uppercase font-light ${titleSizes[size]} ${
              isLight ? 'text-[#E8D7BE]' : 'text-[#937549]'
            }`}
          >
            MARBLES
          </span>
        </div>
        
        {showSubtitle && (
          <span 
            className={`font-medium uppercase mt-0.5 whitespace-nowrap ${subtitleSizes[size]} ${
              isLight ? 'text-[#C2A379]' : 'text-[#8C877D]'
            }`}
          >
            Natural Stone & Slabs
          </span>
        )}
      </div>
    </div>
  );
};
