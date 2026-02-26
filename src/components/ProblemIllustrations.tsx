import React from 'react';

/**
 * Card 1 — Revolving door: customer walks in, walks out, never returns
 */
export const ChurnIllustration: React.FC = () => (
  <div className="w-full h-36 sm:h-40 rounded-2xl bg-gradient-to-br from-red-50 via-orange-50/60 to-amber-50/30 border border-red-100/40 flex items-center justify-center mb-6 overflow-hidden relative">
    {/* Subtle grid */}
    <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(#000 0.5px, transparent 0.5px)', backgroundSize: '12px 12px' }} />
    <svg viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-56 h-auto relative z-10">
      {/* Store door frame */}
      <rect x="80" y="10" width="60" height="100" rx="4" fill="white" stroke="#E7E5E4" strokeWidth="1.5" />
      {/* Door panels */}
      <rect x="82" y="12" width="27" height="96" rx="2" fill="#FAFAFA" stroke="#E5E7EB" strokeWidth="0.8" />
      <rect x="111" y="12" width="27" height="96" rx="2" fill="#F5F5F4" stroke="#E5E7EB" strokeWidth="0.8" />
      {/* Door handles */}
      <circle cx="107" cy="60" r="2" fill="#D6D3D1" />
      <circle cx="113" cy="60" r="2" fill="#D6D3D1" />
      {/* "OPEN" sign */}
      <rect x="96" y="22" width="28" height="10" rx="2" fill="#F97316" opacity="0.15" />
      <text x="110" y="30" textAnchor="middle" fontSize="6" fontWeight="700" fill="#EA580C" opacity="0.6">ABERTO</text>

      {/* Person entering (left side, faded) */}
      <g opacity="0.25">
        <circle cx="52" cy="48" r="7" fill="#9CA3AF" />
        <path d="M52 56 L52 78 M45 64 L59 64 M48 78 L44 95 M56 78 L60 95" stroke="#9CA3AF" strokeWidth="2.5" strokeLinecap="round" />
        {/* Arrow in */}
        <path d="M64 60 L76 60" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M73 56 L78 60 L73 64" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Person leaving (right side, vivid red) */}
      <g>
        <circle cx="172" cy="44" r="8" fill="#FCA5A5" stroke="#EF4444" strokeWidth="1" />
        <path d="M172 53 L172 76 M164 62 L180 62 M168 76 L164 95 M176 76 L180 95" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        {/* Walking motion lines */}
        <path d="M183 50 L195 50" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        <path d="M185 56 L198 56" stroke="#EF4444" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
        <path d="M183 62 L193 62" stroke="#EF4444" strokeWidth="1" strokeLinecap="round" opacity="0.2" />
        {/* Arrow out */}
        <path d="M192 47 L198 50 L192 53" fill="#EF4444" opacity="0.5" />
      </g>

      {/* Fading trail (ghost) between door and leaving person */}
      <circle cx="152" cy="48" r="6" fill="#D4D4D8" opacity="0.15" />
      <path d="M152 55 L152 72" stroke="#D4D4D8" strokeWidth="2" strokeLinecap="round" opacity="0.12" />

      {/* Floor line */}
      <line x1="30" y1="108" x2="220" y2="108" stroke="#E5E7EB" strokeWidth="1" />
    </svg>
  </div>
);

/**
 * Card 2 — Megaphone broadcasting into void with scattered question marks
 */
export const BlindPromotionIllustration: React.FC = () => (
  <div className="w-full h-36 sm:h-40 rounded-2xl bg-gradient-to-br from-amber-50 via-yellow-50/60 to-orange-50/30 border border-amber-100/40 flex items-center justify-center mb-6 overflow-hidden relative">
    <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(#000 0.5px, transparent 0.5px)', backgroundSize: '12px 12px' }} />
    <svg viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-56 h-auto relative z-10">
      {/* Megaphone body */}
      <path d="M30 50 L55 44 L55 76 L30 70 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />
      <path d="M55 40 L100 20 L100 100 L55 80 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="1" opacity="0.85" />
      <rect x="22" y="48" width="10" height="24" rx="4" fill="#D97706" opacity="0.6" />
      {/* Sound ring handle */}
      <ellipse cx="100" cy="60" rx="3" ry="18" fill="#EAB308" opacity="0.3" />

      {/* Scattered waves (going nowhere) */}
      <path d="M108 40 Q120 32 116 20" stroke="#D4D4D8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 3" opacity="0.5" />
      <path d="M108 55 L135 48" stroke="#D4D4D8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 3" opacity="0.45" />
      <path d="M108 60 L140 60" stroke="#D4D4D8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 3" opacity="0.5" />
      <path d="M108 65 L135 72" stroke="#D4D4D8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 3" opacity="0.45" />
      <path d="M108 80 Q120 88 116 100" stroke="#D4D4D8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 3" opacity="0.5" />

      {/* Question marks — confusion, no targeting */}
      <text x="142" y="28" fontSize="16" fontWeight="800" fill="#D6D3D1" opacity="0.6">?</text>
      <text x="160" y="55" fontSize="20" fontWeight="800" fill="#D6D3D1" opacity="0.5">?</text>
      <text x="148" y="78" fontSize="14" fontWeight="800" fill="#D6D3D1" opacity="0.45">?</text>
      <text x="178" y="38" fontSize="12" fontWeight="800" fill="#D6D3D1" opacity="0.35">?</text>
      <text x="175" y="82" fontSize="12" fontWeight="800" fill="#D6D3D1" opacity="0.35">?</text>
      <text x="195" y="60" fontSize="18" fontWeight="800" fill="#E5E7EB" opacity="0.4">?</text>

      {/* Small "offers" flying out but lost */}
      <rect x="120" y="30" width="14" height="10" rx="2" fill="#FDE68A" opacity="0.4" transform="rotate(-12 127 35)" />
      <rect x="130" y="68" width="14" height="10" rx="2" fill="#FDE68A" opacity="0.35" transform="rotate(8 137 73)" />
      <rect x="118" y="88" width="12" height="8" rx="2" fill="#FDE68A" opacity="0.3" transform="rotate(15 124 92)" />
    </svg>
  </div>
);

/**
 * Card 3 — Dashboard with bar chart but faceless customer silhouettes
 */
export const BlindDataIllustration: React.FC = () => (
  <div className="w-full h-36 sm:h-40 rounded-2xl bg-gradient-to-br from-blue-50 via-indigo-50/60 to-violet-50/30 border border-blue-100/40 flex items-center justify-center mb-6 overflow-hidden relative">
    <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(#000 0.5px, transparent 0.5px)', backgroundSize: '12px 12px' }} />
    <svg viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-56 h-auto relative z-10">
      {/* Dashboard frame */}
      <rect x="20" y="12" width="120" height="96" rx="6" fill="white" stroke="#C7D2FE" strokeWidth="1.2" />
      {/* Title bar */}
      <rect x="20" y="12" width="120" height="16" rx="6" fill="#EEF2FF" />
      <circle cx="32" cy="20" r="2.5" fill="#C7D2FE" />
      <circle cx="40" cy="20" r="2.5" fill="#C7D2FE" />
      <circle cx="48" cy="20" r="2.5" fill="#C7D2FE" />
      <text x="80" y="23" textAnchor="middle" fontSize="6" fontWeight="600" fill="#818CF8" opacity="0.7">VENDAS</text>

      {/* Bar chart */}
      <rect x="32" y="78" width="14" height="20" rx="2" fill="#A5B4FC" opacity="0.5" />
      <rect x="52" y="65" width="14" height="33" rx="2" fill="#818CF8" opacity="0.55" />
      <rect x="72" y="52" width="14" height="46" rx="2" fill="#6366F1" opacity="0.6" />
      <rect x="92" y="42" width="14" height="56" rx="2" fill="#4F46E5" opacity="0.65" />
      <rect x="112" y="36" width="14" height="62" rx="2" fill="#4338CA" opacity="0.55" />
      {/* Axis line */}
      <line x1="28" y1="98" x2="130" y2="98" stroke="#C7D2FE" strokeWidth="0.8" />
      {/* Trend line */}
      <path d="M39 76 L59 63 L79 50 L99 40 L119 34" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 2" opacity="0.6" />

      {/* Anonymous person group on the right */}
      {/* Person 1 */}
      <circle cx="172" cy="36" r="10" fill="#E5E7EB" stroke="#D1D5DB" strokeWidth="1" />
      <path d="M158 60 Q158 48 172 48 Q186 48 186 60" fill="#E5E7EB" stroke="#D1D5DB" strokeWidth="1" />
      <text x="172" y="40" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9CA3AF">?</text>

      {/* Person 2 (smaller, behind) */}
      <circle cx="202" cy="42" r="8" fill="#F3F4F6" stroke="#E5E7EB" strokeWidth="1" />
      <path d="M191 62 Q191 52 202 52 Q213 52 213 62" fill="#F3F4F6" stroke="#E5E7EB" strokeWidth="1" />
      <text x="202" y="46" textAnchor="middle" fontSize="10" fontWeight="800" fill="#D1D5DB">?</text>

      {/* Person 3 (smallest, back) */}
      <circle cx="190" cy="72" r="7" fill="#F9FAFB" stroke="#E5E7EB" strokeWidth="0.8" />
      <path d="M180 88 Q180 80 190 80 Q200 80 200 88" fill="#F9FAFB" stroke="#E5E7EB" strokeWidth="0.8" />
      <text x="190" y="76" textAnchor="middle" fontSize="9" fontWeight="800" fill="#D1D5DB">?</text>

      {/* Broken connection lines between chart and people */}
      <path d="M135 50 L155 45" stroke="#A5B4FC" strokeWidth="1" strokeDasharray="2 3" opacity="0.4" />
      <path d="M135 65 L158 58" stroke="#A5B4FC" strokeWidth="1" strokeDasharray="2 3" opacity="0.35" />
      <path d="M135 80 L178 78" stroke="#A5B4FC" strokeWidth="1" strokeDasharray="2 3" opacity="0.3" />

      {/* X marks on the connections */}
      <g opacity="0.5">
        <path d="M144 44 L148 48 M148 44 L144 48" stroke="#EF4444" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M146 58 L150 62 M150 58 L146 62" stroke="#EF4444" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  </div>
);
