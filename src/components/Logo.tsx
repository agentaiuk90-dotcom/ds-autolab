import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = 'h-11 w-auto' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 244 88"
      className={className}
      role="img"
      aria-label="DS AutoLab"
    >
      <defs>
        <linearGradient id="dsLogoMetal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#E6ECF5" />
          <stop offset="100%" stopColor="#9BA5B8" />
        </linearGradient>
      </defs>
      <g transform="translate(30, 8) skewX(-15)">
        <text
          x="0"
          y="34"
          fontFamily="'Montserrat', 'Arial Black', sans-serif"
          fontWeight="900"
          fontSize="40"
          letterSpacing="1.2"
          fill="url(#dsLogoMetal)"
        >
          DS AUTO
        </text>
        <rect x="0" y="44" width="28" height="30" fill="#00A0DF" />
        <rect x="28" y="44" width="28" height="30" fill="#1E2B7B" />
        <rect x="56" y="44" width="28" height="30" fill="#E4002B" />
        <text
          x="96"
          y="74"
          fontFamily="'Montserrat', 'Arial Black', sans-serif"
          fontWeight="900"
          fontSize="40"
          letterSpacing="2"
          fill="#FFFFFF"
        >
          LAB
        </text>
      </g>
    </svg>
  );
};

export const MStripes: React.FC<{ className?: string }> = ({ className = 'h-4 w-9' }) => (
  <span className={`inline-flex shrink-0 -skew-x-[16deg] overflow-hidden ${className}`} aria-hidden="true">
    <span className="h-full flex-1 bg-[#00A0DF]" />
    <span className="h-full flex-1 bg-[#1E2B7B]" />
    <span className="h-full flex-1 bg-[#E4002B]" />
  </span>
);

export const MSectionDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative w-full h-[2px] bg-[#232838]/80 overflow-hidden ${className}`} aria-hidden="true">
    <div className="mx-auto max-w-7xl h-full flex justify-start px-4 sm:px-6 lg:px-8">
      <div className="flex h-full w-44 -skew-x-[18deg]">
        <span className="flex-1 bg-[#00A0DF]" />
        <span className="flex-1 bg-[#1E2B7B]" />
        <span className="flex-1 bg-[#E4002B]" />
      </div>
    </div>
  </div>
);
