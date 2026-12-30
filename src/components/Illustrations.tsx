import React from 'react';

interface IllustrationProps {
  kind: 'howto' | 'formula' | 'overtime' | 'lunch' | 'clockout' | 'payroll' | 'calendar' | 'faq';
  alt: string;
  className?: string;
}

export function SectionIllustration({ kind, alt, className = '' }: IllustrationProps) {
  return (
    <figure className={`my-4 ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 400 180"
        width="400"
        height="180"
        role="img"
        aria-label={alt}
        className="w-full max-w-[400px] h-auto"
      >
        {/* Transparent background with subtle decorative dots */}
        <circle cx="28" cy="28" r="3" fill="#0E7C86" fillOpacity="0.25" />
        <circle cx="44" cy="28" r="3" fill="#0E7C86" fillOpacity="0.25" />
        <circle cx="28" cy="44" r="3" fill="#F2A007" fillOpacity="0.35" />
        <circle cx="372" cy="152" r="3" fill="#0E7C86" fillOpacity="0.25" />
        <circle cx="356" cy="152" r="3" fill="#F2A007" fillOpacity="0.35" />

        {kind === 'howto' && (
          <>
            <rect x="48" y="34" width="304" height="112" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="66" y="54" width="76" height="24" rx="6" fill="#E6F4F5" stroke="#0E7C86" strokeWidth="1.5" />
            <rect x="154" y="54" width="76" height="24" rx="6" fill="#E6F4F5" stroke="#0E7C86" strokeWidth="1.5" />
            <rect x="242" y="54" width="52" height="24" rx="6" fill="#FEF5E3" stroke="#F2A007" strokeWidth="1.5" />
            <rect x="66" y="94" width="228" height="14" rx="4" fill="#EEF3F8" />
            <rect x="66" y="116" width="140" height="14" rx="4" fill="#0B2A4A" />
            <circle cx="322" cy="108" r="18" fill="#0E7C86" />
            <path d="M314 108L320 114L331 102" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {kind === 'formula' && (
          <>
            <rect x="52" y="36" width="120" height="108" rx="10" fill="#0B2A4A" />
            <circle cx="112" cy="84" r="30" stroke="#0E7C86" strokeWidth="5" fill="none" />
            <path d="M112 64V84L126 92" stroke="#F2A007" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="192" y="44" width="156" height="24" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="192" y="78" width="156" height="24" rx="6" fill="#E6F4F5" stroke="#0E7C86" strokeWidth="1.5" />
            <rect x="192" y="112" width="110" height="24" rx="6" fill="#FEF5E3" stroke="#F2A007" strokeWidth="1.5" />
          </>
        )}

        {kind === 'overtime' && (
          <>
            <rect x="54" y="118" width="44" height="32" rx="4" fill="#0E7C86" />
            <rect x="114" y="92" width="44" height="58" rx="4" fill="#0E7C86" />
            <rect x="174" y="74" width="44" height="76" rx="4" fill="#0E7C86" />
            <rect x="234" y="46" width="44" height="104" rx="4" fill="#0B2A4A" />
            <rect x="234" y="46" width="44" height="34" rx="4" fill="#F2A007" />
            <line x1="42" y1="80" x2="354" y2="80" stroke="#0B2A4A" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="324" cy="54" r="20" fill="#E6F4F5" stroke="#0E7C86" strokeWidth="3" />
            <path d="M324 44V54H332" stroke="#0B2A4A" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}

        {kind === 'lunch' && (
          <>
            <rect x="56" y="42" width="130" height="96" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="74" y="60" width="94" height="14" rx="4" fill="#0E7C86" />
            <rect x="74" y="84" width="94" height="14" rx="4" fill="#F2A007" />
            <rect x="74" y="108" width="94" height="14" rx="4" fill="#0E7C86" />
            <circle cx="272" cy="90" r="42" fill="#E6F4F5" stroke="#0E7C86" strokeWidth="3" />
            <path d="M272 48A42 42 0 0 1 314 90H272Z" fill="#F2A007" />
            <circle cx="272" cy="90" r="6" fill="#0B2A4A" />
          </>
        )}

        {kind === 'clockout' && (
          <>
            <circle cx="120" cy="90" r="46" fill="#FFFFFF" stroke="#0B2A4A" strokeWidth="4" />
            <path d="M120 56V90L144 102" stroke="#0E7C86" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M188 90H236" stroke="#0E7C86" strokeWidth="4" strokeLinecap="round" />
            <path d="M224 78L238 90L224 102" stroke="#0E7C86" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="256" y="54" width="96" height="72" rx="12" fill="#0B2A4A" />
            <rect x="272" y="72" width="64" height="16" rx="4" fill="#F2A007" />
            <rect x="272" y="98" width="48" height="10" rx="3" fill="#0E7C86" />
          </>
        )}

        {kind === 'payroll' && (
          <>
            <rect x="58" y="34" width="160" height="112" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="76" y="52" width="124" height="14" rx="4" fill="#0B2A4A" />
            <rect x="76" y="76" width="84" height="12" rx="4" fill="#E6F4F5" />
            <rect x="76" y="98" width="104" height="12" rx="4" fill="#E6F4F5" />
            <rect x="76" y="120" width="68" height="12" rx="4" fill="#FEF5E3" />
            <circle cx="290" cy="90" r="40" fill="#0E7C86" />
            <circle cx="290" cy="90" r="28" fill="#0B2A4A" />
            <circle cx="318" cy="116" r="18" fill="#F2A007" />
            <path d="M311 116L316 121L326 111" stroke="#0B2A4A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {kind === 'calendar' && (
          <>
            <rect x="72" y="34" width="256" height="116" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="72" y="34" width="256" height="28" rx="10" fill="#0B2A4A" />
            <rect x="92" y="76" width="38" height="26" rx="5" fill="#E6F4F5" />
            <rect x="140" y="76" width="38" height="26" rx="5" fill="#E6F4F5" />
            <rect x="188" y="76" width="38" height="26" rx="5" fill="#E6F4F5" />
            <rect x="236" y="76" width="38" height="26" rx="5" fill="#FEF5E3" stroke="#F2A007" strokeWidth="1.5" />
            <rect x="92" y="112" width="38" height="24" rx="5" fill="#EEF3F8" />
            <rect x="140" y="112" width="38" height="24" rx="5" fill="#0E7C86" />
            <rect x="188" y="112" width="38" height="24" rx="5" fill="#EEF3F8" />
            <rect x="236" y="112" width="38" height="24" rx="5" fill="#EEF3F8" />
          </>
        )}

        {kind === 'faq' && (
          <>
            <rect x="52" y="36" width="210" height="48" rx="12" fill="#0B2A4A" />
            <rect x="72" y="52" width="130" height="14" rx="4" fill="#E6F4F5" />
            <rect x="138" y="96" width="210" height="48" rx="12" fill="#0E7C86" />
            <rect x="158" y="112" width="146" height="14" rx="4" fill="#FFFFFF" />
            <circle cx="310" cy="60" r="20" fill="#F2A007" />
            <path d="M303 60L308 65L318 55" stroke="#0B2A4A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>
    </figure>
  );
}
