import React from 'react';

interface DetectiveMascotProps {
  message: string;
  title?: string;
  tone?: 'neutral' | 'success' | 'hint';
}

export const DetectiveMascot: React.FC<DetectiveMascotProps> = ({
  message,
  title = 'Catatan Detektif Raka',
  tone = 'neutral',
}) => {
  const toneStyles = {
    neutral: 'bg-[#ebf1eb] border-[#c8d8c8] text-[#16241c]',
    success: 'bg-[#e6f4ec] border-[#a7d7bc] text-[#14472c]',
    hint: 'bg-[#fef6e7] border-[#f0d199] text-[#6d3706]',
  }[tone];

  return (
    <div className={`flex items-start gap-4 rounded-xl border p-4 ${toneStyles}`}>
      <div className="shrink-0" aria-hidden="true">
        <svg
          width="54"
          height="54"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="rounded-lg bg-white/80 border border-[#d4dfd4] p-1"
        >
          {/* Forest Detective Hat */}
          <path d="M14 26C14 16 22 10 32 10C42 10 50 16 50 26H14Z" fill="#1B5E3A" />
          <ellipse cx="32" cy="26" rx="22" ry="4.5" fill="#14472C" />
          {/* Leaf emblem on hat */}
          <path d="M32 13C35 15 36 19 32 22C28 19 29 15 32 13Z" fill="#A7F3D0" />
          {/* Face */}
          <circle cx="32" cy="37" r="11" fill="#F3C9A4" />
          {/* Hair / ears */}
          <circle cx="21" cy="37" r="2.2" fill="#E6B48A" />
          <circle cx="43" cy="37" r="2.2" fill="#E6B48A" />
          {/* Eyes & Glasses */}
          <circle cx="27.5" cy="36" r="3.2" stroke="#16241C" strokeWidth="1.5" fill="#FFFFFF" />
          <circle cx="36.5" cy="36" r="3.2" stroke="#16241C" strokeWidth="1.5" fill="#FFFFFF" />
          <line x1="30.7" y1="36" x2="33.3" y2="36" stroke="#16241C" strokeWidth="1.5" />
          <circle cx="27.8" cy="36" r="1.2" fill="#16241C" />
          <circle cx="36.8" cy="36" r="1.2" fill="#16241C" />
          {/* Smile */}
          <path d="M28.5 41.5C30 43.2 34 43.2 35.5 41.5" stroke="#7C2D12" strokeWidth="1.5" strokeLinecap="round" />
          {/* Collar */}
          <path d="M21 51C23 47 27 46 32 46C37 46 41 47 43 51V58H21V51Z" fill="#2F6F4E" />
          {/* Magnifying glass */}
          <circle cx="49" cy="48" r="6" stroke="#B45309" strokeWidth="2.2" fill="#E0F2FE" fillOpacity="0.85" />
          <line x1="53.5" y1="52.5" x2="58" y2="57" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold tracking-wide text-[#3b5244] mb-1">
          {title}
        </p>
        <p className="text-sm leading-relaxed">{message}</p>
      </div>
    </div>
  );
};
