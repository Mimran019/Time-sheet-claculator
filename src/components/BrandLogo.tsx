import React from 'react';

interface BrandLogoProps {
  variant?: 'color' | 'monochrome';
  showWordmark?: boolean;
  compactOnMobile?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = 'color',
  showWordmark = true,
  compactOnMobile = false,
  className = '',
}: BrandLogoProps) {
  const isMono = variant === 'monochrome';
  const bg = isMono ? '#0F172A' : '#0B2A4A';
  const ring = isMono ? '#FFFFFF' : '#0E7C86';
  const badge = isMono ? '#FFFFFF' : '#F2A007';
  const check = isMono ? '#0F172A' : '#0B2A4A';

  return (
    <span className={`inline-flex items-center ${compactOnMobile ? 'gap-2 min-[640px]:gap-2.5' : 'gap-2.5'} select-none ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        width="32"
        height="32"
        fill="none"
        aria-hidden="true"
        className={`${compactOnMobile ? 'w-[30px] h-[30px] min-[640px]:w-[34px] min-[640px]:h-[34px] min-[768px]:w-8 min-[768px]:h-8' : ''} shrink-0 rounded-lg`}
      >
        <rect width="64" height="64" rx="14" fill={bg} />
        <circle cx="30" cy="32" r="18" stroke={ring} strokeWidth="4" fill="#FFFFFF" fillOpacity="0.06" />
        <path
          d="M30 20V32L37 36"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="46" cy="46" r="11" fill={badge} />
        <path
          d="M41.5 46L44.5 49L50.5 43"
          stroke={check}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showWordmark && (
        <span className={`font-bold tracking-tight ${compactOnMobile ? 'text-[15px] max-[379px]:text-xs min-[640px]:text-[20px] min-[768px]:text-[19px]' : 'text-lg sm:text-[19px]'} leading-none text-[#0B2A4A] dark:text-white`}>
          TimeSheet <span className="text-[#0E7C86] dark:text-[#2DD4BF]">Calculator</span>
        </span>
      )}
    </span>
  );
}
