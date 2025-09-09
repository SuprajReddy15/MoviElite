import React from 'react';

/**
 * MoviElite logo: simple stylized "M" + play/PIP mark.
 * Animated via CSS (Tailwind animations added in tailwind.config.js).
 */
export default function Logo({ className = 'w-32 h-auto' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 120 36"
        xmlns="http://www.w3.org/2000/svg"
        className="w-36 h-auto logo-graphic"
        role="img"
        aria-label="MoviElite"
      >
        {/* rounded rectangle back */}
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="#6a5cff" />
            <stop offset="100%" stopColor="#ff5a7a" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="120" height="36" rx="6" fill="url(#g1)" opacity="0.14" />

        {/* stylized M as path */}
        <g transform="translate(6,6)">
          <path
            d="M0 24 L6 0 L12 18 L18 0 L24 24"
            stroke="#fff"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0.98 }}
          />
          {/* small play triangle inside rounded rect */}
          <g transform="translate(40,4)">
            <circle cx="9" cy="9" r="9" fill="#0f172a" opacity="0.85" />
            <polygon points="12,9 6,13 6,5" fill="#ff5a7a" className="animate-logoPulse" />
          </g>
        </g>
      </svg>

      <div className="hidden sm:block">
        <div className="text-white font-extrabold text-lg tracking-tight">MoviElite</div>
        <div className="text-xs text-gray-300 -mt-0.5">Original • Curated • Cinematic</div>
      </div>
    </div>
  );
}
