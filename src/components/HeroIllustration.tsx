import React from 'react';

export const HeroIllustration: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`relative ${className ?? ''}`}>
      <svg viewBox="0 0 520 480" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        {/* Glow background */}
        <defs>
          <linearGradient id="storeFront" x1="60" y1="120" x2="460" y2="400" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFF7ED" />
            <stop offset="1" stopColor="#FFEDD5" />
          </linearGradient>
          <linearGradient id="awning" x1="80" y1="130" x2="440" y2="130" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EA580C" />
            <stop offset="0.5" stopColor="#F97316" />
            <stop offset="1" stopColor="#FB923C" />
          </linearGradient>
          <linearGradient id="windowGlow" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#FEF3C7" />
            <stop offset="1" stopColor="#FDE68A" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#1C1917" floodOpacity="0.08" />
          </filter>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft circle background */}
        <circle cx="260" cy="250" r="210" fill="#FFF7ED" opacity="0.6">
          <animate attributeName="r" values="208;214;208" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="260" cy="250" r="180" fill="#FFEDD5" opacity="0.3" />

        {/* Ground / floor */}
        <ellipse cx="260" cy="410" rx="200" ry="18" fill="#F5F0EB" />

        {/* === STORE BUILDING === */}
        <g filter="url(#softShadow)">
          {/* Main building body */}
          <rect x="100" y="150" width="320" height="250" rx="8" fill="white" stroke="#E7E5E4" strokeWidth="1.5" />

          {/* Awning */}
          <path d="M80 150 L100 120 L420 120 L440 150 Z" fill="url(#awning)" rx="4" />
          {/* Awning scallops */}
          <path d="M80 150 Q110 172 140 150 Q170 172 200 150 Q230 172 260 150 Q290 172 320 150 Q350 172 380 150 Q410 172 440 150" fill="none" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          {/* Awning stripes */}
          <path d="M80 150 Q110 172 140 150" fill="#FB923C" opacity="0.3" />
          <path d="M200 150 Q230 172 260 150" fill="#FB923C" opacity="0.3" />
          <path d="M320 150 Q350 172 380 150" fill="#FB923C" opacity="0.3" />

          {/* Sign board */}
          <rect x="170" y="82" width="180" height="38" rx="6" fill="white" stroke="#E7E5E4" strokeWidth="1" />
          <text x="260" y="107" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="16" fill="#1C1917">
            PADARIA
          </text>
          <circle cx="190" cy="101" r="4" fill="#F97316" opacity="0.7">
            <animate attributeName="opacity" values="0.4;0.9;0.4" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="330" cy="101" r="4" fill="#F97316" opacity="0.7">
            <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* === WINDOWS === */}
        {/* Left window */}
        <rect x="120" y="170" width="80" height="70" rx="6" fill="url(#windowGlow)" stroke="#D6D3D1" strokeWidth="1" />
        <line x1="160" y1="170" x2="160" y2="240" stroke="#D6D3D1" strokeWidth="1" />
        <line x1="120" y1="205" x2="200" y2="205" stroke="#D6D3D1" strokeWidth="1" />
        {/* Shelf items - bread */}
        <rect x="128" y="210" width="24" height="18" rx="9" fill="#D97706" opacity="0.5" />
        <rect x="168" y="212" width="22" height="14" rx="7" fill="#B45309" opacity="0.4" />
        <rect x="130" y="178" width="20" height="16" rx="8" fill="#F59E0B" opacity="0.4" />

        {/* Right window */}
        <rect x="320" y="170" width="80" height="70" rx="6" fill="url(#windowGlow)" stroke="#D6D3D1" strokeWidth="1" />
        <line x1="360" y1="170" x2="360" y2="240" stroke="#D6D3D1" strokeWidth="1" />
        <line x1="320" y1="205" x2="400" y2="205" stroke="#D6D3D1" strokeWidth="1" />
        {/* Shelf items - bottles/products */}
        <rect x="330" y="180" width="10" height="20" rx="3" fill="#3B82F6" opacity="0.35" />
        <rect x="344" y="183" width="10" height="17" rx="3" fill="#10B981" opacity="0.35" />
        <rect x="370" y="180" width="10" height="20" rx="3" fill="#EF4444" opacity="0.3" />
        <rect x="384" y="184" width="10" height="16" rx="3" fill="#8B5CF6" opacity="0.3" />
        <rect x="332" y="212" width="18" height="14" rx="4" fill="#F97316" opacity="0.3" />
        <rect x="370" y="210" width="22" height="16" rx="4" fill="#FBBF24" opacity="0.35" />

        {/* === DOOR === */}
        <rect x="225" y="270" width="70" height="130" rx="6" fill="#292524" />
        <rect x="230" y="275" width="60" height="55" rx="4" fill="#78716C" opacity="0.2" />
        <circle cx="283" cy="340" r="4" fill="#D6D3D1" />
        {/* Door glass reflection */}
        <rect x="234" y="279" width="24" height="47" rx="2" fill="white" opacity="0.08" />
        {/* Welcome mat */}
        <rect x="220" y="394" width="80" height="10" rx="3" fill="#A8A29E" opacity="0.4" />

        {/* === LOYALTY CARD floating element === */}
        <g className="animate-float-card">
          <g filter="url(#softShadow)">
            <rect x="345" y="280" width="100" height="62" rx="8" fill="white" stroke="#F97316" strokeWidth="1.5" />
            {/* Card content */}
            <text x="395" y="300" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="700" fontSize="9" fill="#1C1917">FIDELIDADE</text>
            {/* Stamp circles */}
            <circle cx="363" cy="318" r="6" fill="#FED7AA" stroke="#F97316" strokeWidth="1" />
            <circle cx="380" cy="318" r="6" fill="#FED7AA" stroke="#F97316" strokeWidth="1" />
            <circle cx="397" cy="318" r="6" fill="#FED7AA" stroke="#F97316" strokeWidth="1" />
            <circle cx="414" cy="318" r="6" fill="#FED7AA" stroke="#F97316" strokeWidth="1" />
            <circle cx="430" cy="318" r="6" fill="#F3F4F6" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="2 2" />
            {/* Check marks on filled stamps */}
            <path d="M359 318 L362 321 L367 314" stroke="#F97316" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M376 318 L379 321 L384 314" stroke="#F97316" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M393 318 L396 321 L401 314" stroke="#F97316" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M410 318 L413 321 L418 314" stroke="#F97316" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {/* Stars */}
            <text x="395" y="338" textAnchor="middle" fontSize="7" fill="#F59E0B">★ ★ ★ ★ ★</text>
          </g>
        </g>

        {/* === DATA CHART floating element === */}
        <g className="animate-float-chart">
          <g filter="url(#softShadow)">
            <rect x="60" y="290" width="90" height="70" rx="8" fill="white" stroke="#E7E5E4" strokeWidth="1" />
            <text x="105" y="310" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="600" fontSize="8" fill="#78716C">VENDAS</text>
            {/* Bar chart */}
            <rect x="76" y="338" width="10" height="12" rx="2" fill="#FDBA74" />
            <rect x="90" y="330" width="10" height="20" rx="2" fill="#FB923C" />
            <rect x="104" y="324" width="10" height="26" rx="2" fill="#F97316" />
            <rect x="118" y="316" width="10" height="34" rx="2" fill="#EA580C" />
            {/* Trend arrow */}
            <path d="M78 336 L130 312" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 2" />
            <path d="M126 308 L132 312 L126 316" fill="#16A34A" stroke="none" />
          </g>
        </g>

        {/* === NOTIFICATION BELL === */}
        <g className="animate-float-bell">
          <g filter="url(#softShadow)">
            <circle cx="430" cy="195" r="20" fill="white" stroke="#E7E5E4" strokeWidth="1" />
            {/* Bell icon */}
            <path d="M424 192 C424 187 427 183 430 183 C433 183 436 187 436 192 L437 196 L423 196 Z" stroke="#F97316" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M428 199 C428 200.5 429 202 430 202 C431 202 432 200.5 432 199" stroke="#F97316" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            {/* Notification dot */}
            <circle cx="437" cy="184" r="4" fill="#EF4444">
              <animate attributeName="r" values="3.5;4.5;3.5" dur="1.5s" repeatCount="indefinite" />
            </circle>
            <text x="437" y="186.5" textAnchor="middle" fontSize="6" fontWeight="700" fill="white">3</text>
          </g>
        </g>

        {/* === CUSTOMER with phone === */}
        <g>
          {/* Person body */}
          <circle cx="168" cy="350" r="14" fill="#FDDCB5" stroke="#E7C9A5" strokeWidth="1" /> {/* head */}
          {/* Hair */}
          <path d="M155 346 Q158 335 168 334 Q178 335 181 346" fill="#4A3728" />
          {/* Body */}
          <path d="M154 368 Q155 358 168 356 Q181 358 182 368 L182 400 L154 400 Z" fill="#1C1917" rx="4" />
          {/* Phone in hand */}
          <rect x="174" y="372" width="14" height="22" rx="3" fill="#374151" stroke="#1F2937" strokeWidth="0.5" />
          <rect x="176" y="375" width="10" height="15" rx="1" fill="#BFDBFE" opacity="0.6">
            <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2.5s" repeatCount="indefinite" />
          </rect>
          {/* Arm */}
          <path d="M176 364 Q182 370 180 380" stroke="#FDDCB5" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>

        {/* === WiFi / connection waves near phone === */}
        <g opacity="0.5">
          <path d="M194 374 Q198 368 202 374" stroke="#3B82F6" strokeWidth="1" fill="none" strokeLinecap="round">
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
          </path>
          <path d="M192 370 Q198 362 204 370" stroke="#3B82F6" strokeWidth="1" fill="none" strokeLinecap="round">
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" begin="0.3s" />
          </path>
          <path d="M190 366 Q198 356 206 366" stroke="#3B82F6" strokeWidth="1" fill="none" strokeLinecap="round">
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" begin="0.6s" />
          </path>
        </g>

        {/* Floating sparkles */}
        <circle cx="95" cy="160" r="2.5" fill="#F97316" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.7;0.2" dur="3s" repeatCount="indefinite" />
          <animate attributeName="cy" values="162;156;162" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="450" cy="130" r="2" fill="#F59E0B" opacity="0.5">
          <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2.5s" repeatCount="indefinite" begin="0.5s" />
          <animate attributeName="cy" values="132;126;132" dur="2.5s" repeatCount="indefinite" begin="0.5s" />
        </circle>
        <circle cx="380" cy="80" r="1.5" fill="#F97316" opacity="0.3">
          <animate attributeName="opacity" values="0.1;0.6;0.1" dur="4s" repeatCount="indefinite" begin="1s" />
        </circle>
      </svg>
    </div>
  );
};
