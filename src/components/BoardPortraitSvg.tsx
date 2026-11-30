import React from 'react';

interface BoardPortraitSvgProps {
  variant: 0 | 1 | 2 | 3 | 4 | 5;
  name: string;
}

export const BoardPortraitSvg: React.FC<BoardPortraitSvgProps> = ({
  variant,
  name,
}) => {
  const palette = [
    { jacket: '#03395E', tie: '#009FE3', hair: '#02263F', aura: '#7DD3FC' },
    { jacket: '#02263F', tie: '#38BDF8', hair: '#03395E', aura: '#009FE3' },
    { jacket: '#03395E', tie: '#0277BD', hair: '#02263F', aura: '#38BDF8' },
    { jacket: '#0277BD', tie: '#03395E', hair: '#02263F', aura: '#7DD3FC' },
    { jacket: '#03395E', tie: '#00A3E0', hair: '#03395E', aura: '#38BDF8' },
    { jacket: '#02263F', tie: '#009FE3', hair: '#02263F', aura: '#7DD3FC' },
  ][variant % 6];

  return (
    <svg
      viewBox="0 0 240 260"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={name}
      className="h-full w-full select-none"
    >
      <defs>
        <linearGradient id={`bg-grad-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F6FAFD" />
          <stop offset="58%" stopColor="#EBF4FA" />
          <stop offset="100%" stopColor="#DCEAF4" />
        </linearGradient>
        <linearGradient id={`face-tone-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E6F2FA" />
        </linearGradient>
        <clipPath id={`portrait-frame-${variant}`}>
          <rect width="240" height="260" />
        </clipPath>
      </defs>

      <g clipPath={`url(#portrait-frame-${variant})`}>
        {/* Minimalist light ice-blue architectural backdrop */}
        <rect width="240" height="260" fill={`url(#bg-grad-${variant})`} />

        {/* Faint geometric CIS emblem rings & coordinate lines */}
        <line x1="0" y1="64" x2="240" y2="64" stroke="#0277BD" strokeOpacity="0.08" strokeWidth="1" />
        <line x1="0" y1="130" x2="240" y2="130" stroke="#0277BD" strokeOpacity="0.06" strokeWidth="1" />
        <line x1="120" y1="0" x2="120" y2="260" stroke="#0277BD" strokeOpacity="0.07" strokeWidth="1" />

        <circle cx="120" cy="112" r="82" fill={palette.aura} fillOpacity="0.14" />
        <circle
          cx="120"
          cy="112"
          r="98"
          fill="none"
          stroke="#0277BD"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle cx="52" cy="78" r="3" fill="#009FE3" fillOpacity="0.35" />
        <circle cx="188" cy="144" r="3" fill="#0277BD" fillOpacity="0.3" />

        {/* Back hair silhouette for long/layered variants */}
        {variant === 0 && (
          <path
            d="M72 114 C68 62 96 46 122 46 C150 46 170 68 168 118 C170 154 176 178 162 192 L78 192 C66 176 70 152 72 114 Z"
            fill={palette.hair}
          />
        )}
        {variant === 2 && (
          <path
            d="M74 116 C70 64 96 46 120 46 C144 46 170 64 166 116 C168 152 162 178 152 190 L88 190 C78 178 72 152 74 116 Z"
            fill={palette.hair}
          />
        )}
        {variant === 4 && (
          <path
            d="M74 112 C74 64 96 48 120 48 C144 48 166 64 166 112 C164 146 158 166 146 174 L94 174 C82 166 76 146 74 112 Z"
            fill={palette.hair}
          />
        )}

        {/* Tailored blazer / shoulders */}
        <path
          d="M28 260 C32 198 70 174 120 174 C170 174 208 198 212 260 Z"
          fill={palette.jacket}
        />
        {/* Subtle shoulder seam highlight */}
        <path
          d="M42 260 C48 212 78 188 120 186 C162 188 192 212 198 260"
          fill="none"
          stroke="#7DD3FC"
          strokeOpacity="0.24"
          strokeWidth="1.5"
        />

        {/* Crisp white shirt collar & lapels */}
        <polygon points="94,174 120,218 146,174" fill="#F6FAFD" />
        <polygon points="94,174 108,218 82,212" fill="#DCEAF4" fillOpacity="0.9" />
        <polygon points="146,174 132,218 158,212" fill="#DCEAF4" fillOpacity="0.9" />
        <polygon points="115,184 125,184 122,226 118,226" fill={palette.tie} />

        {/* Neck with subtle directional shadow */}
        <path
          d="M104 148 L104 178 C104 185 136 185 136 178 L136 148 Z"
          fill="#DCEAF4"
        />
        <path
          d="M106 150 Q120 164 134 150 L134 164 Q120 170 106 160 Z"
          fill="#03395E"
          fillOpacity="0.12"
        />

        {/* Sculpted geometric head silhouette */}
        <path
          d="M84 106 C84 74 100 60 120 60 C140 60 156 74 156 106 C156 134 142 158 120 160 C98 158 84 134 84 106 Z"
          fill={`url(#face-tone-${variant})`}
          stroke="#03395E"
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />

        {/* Architectural shadow plane on right cheekbone/jaw */}
        <path
          d="M124 72 C142 74 153 88 153 108 C153 132 140 154 120 157 C131 146 137 128 137 108 C137 92 132 80 124 72 Z"
          fill="#0277BD"
          fillOpacity="0.08"
        />

        {/* Refined minimal brow & nose bridge geometry (no cartoon smiley dots) */}
        <path
          d="M96 102 Q105 98 113 101"
          fill="none"
          stroke="#03395E"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M127 101 Q135 98 144 102"
          fill="none"
          stroke="#03395E"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M120 103 L120 121 L116 123"
          fill="none"
          stroke="#0277BD"
          strokeOpacity="0.4"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="113"
          y1="135"
          x2="127"
          y2="135"
          stroke="#03395E"
          strokeOpacity="0.38"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Foreground Hair Styling Variants */}
        {variant === 0 && (
          <path
            d="M82 104 C82 70 100 54 122 54 C144 54 158 70 158 102 C148 80 132 72 114 74 C98 76 88 86 82 104 Z"
            fill={palette.hair}
          />
        )}
        {variant === 1 && (
          <path
            d="M82 102 C82 64 98 50 122 50 C146 50 160 66 158 102 C152 80 138 70 118 70 C100 70 88 82 82 102 Z"
            fill={palette.hair}
          />
        )}
        {variant === 2 && (
          <path
            d="M82 108 C80 68 100 54 120 54 C140 54 160 68 158 108 C148 84 134 74 120 74 C106 74 92 84 82 108 Z"
            fill={palette.hair}
          />
        )}
        {variant === 3 && (
          <>
            <path
              d="M82 102 C82 64 100 52 122 52 C146 52 158 68 158 102 C148 80 134 72 116 74 C100 76 88 86 82 102 Z"
              fill={palette.hair}
            />
            {/* Architectural rectangular eyewear */}
            <rect
              x="92"
              y="104"
              width="23"
              height="13"
              rx="3"
              fill="#F6FAFD"
              fillOpacity="0.35"
              stroke="#03395E"
              strokeWidth="2"
            />
            <rect
              x="125"
              y="104"
              width="23"
              height="13"
              rx="3"
              fill="#F6FAFD"
              fillOpacity="0.35"
              stroke="#03395E"
              strokeWidth="2"
            />
            <line x1="115" y1="110" x2="125" y2="110" stroke="#03395E" strokeWidth="2" />
          </>
        )}
        {variant === 4 && (
          <path
            d="M82 106 C82 68 98 54 120 54 C142 54 158 68 158 106 C146 82 132 74 114 74 C98 76 88 86 82 106 Z"
            fill={palette.hair}
          />
        )}
        {variant === 5 && (
          <path
            d="M82 100 C84 62 102 50 120 50 C140 50 156 62 158 100 C144 76 132 70 120 70 C108 70 96 76 82 100 Z"
            fill={palette.hair}
          />
        )}
      </g>
    </svg>
  );
};
