import {useState} from 'react';

interface BrandLogoProps {
  /** Use 'light' on dark forest green backgrounds and 'dark' on white/light backgrounds */
  tone?: 'light' | 'dark';
  /** Optional compact sizing for header */
  compact?: boolean;
}

const LOGO_SRC = '/src/assets/images/havila_logo.png';

export function BrandLogo({tone = 'dark', compact = false}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`font-display font-bold tracking-tight whitespace-nowrap shrink-0 ${
          tone === 'light' ? 'text-[#FFFFFF]' : 'text-[#173D30]'
        } ${compact ? 'text-lg' : 'text-2xl'}`}
      >
        Havila Consultant
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 transition-colors duration-200 ${
        tone === 'light'
          ? compact
            ? 'bg-white/95 rounded-lg px-2 py-1 shadow-sm'
            : 'bg-white rounded-xl px-3.5 py-2 shadow-sm'
          : ''
      }`}
    >
      <img
        src={LOGO_SRC}
        alt="Havila Consultant"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-auto object-contain select-none ${
          compact ? 'h-10 sm:h-11' : 'h-14 sm:h-16'
        }`}
      />
    </span>
  );
}
