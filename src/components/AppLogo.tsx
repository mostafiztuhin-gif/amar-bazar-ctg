import React from 'react';

interface AppLogoProps {
  className?: string;
}

export const AppLogo: React.FC<AppLogoProps> = ({ className = 'w-11 h-11' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="amarBazarHeaderBg"
          x1="64"
          y1="48"
          x2="448"
          y2="464"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#16A34A" />
          <stop offset="55%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <circle cx="256" cy="256" r="248" fill="url(#amarBazarHeaderBg)" />
      <circle
        cx="256"
        cy="256"
        r="230"
        stroke="#BBF7D0"
        strokeOpacity="0.35"
        strokeWidth="6"
      />
      <path
        d="M188 182L224 120M324 182L288 120"
        stroke="#FFFFFF"
        strokeWidth="24"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M142 182H370L350 288C347 304 333 316 317 316H195C179 316 165 304 162 288L142 182Z"
        fill="#FFFFFF"
        fillOpacity="0.14"
        stroke="#FFFFFF"
        strokeWidth="24"
        strokeLinejoin="round"
      />
      <path
        d="M218 228V274M256 228V274M294 228V274"
        stroke="#BBF7D0"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <rect x="96" y="340" width="320" height="74" rx="37" fill="#FFFFFF" />
      <text
        x="256"
        y="390"
        textAnchor="middle"
        fill="#14532D"
        fontFamily="'Hind Siliguri', 'Noto Sans Bengali', sans-serif"
        fontWeight="700"
        fontSize="41"
      >
        আমার বাজার
      </text>
    </svg>
  );
};
