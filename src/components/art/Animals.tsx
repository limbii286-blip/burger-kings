import React from 'react';

/**
 * Cel-Shaded Organic Bézier Cow with rigged animated tail, grazing head nod,
 * and unmistakable sick state (trembling body + spinning dizzy stars + cross badge).
 */
export const CowSprite: React.FC<{
  x: number;
  y: number;
  scale?: number;
  sick?: boolean;
  flip?: boolean;
  munch?: boolean;
}> = ({ x, y, scale = 1, sick = false, flip = false, munch = true }) => {
  const coat = sick ? '#84AB56' : '#B58F32';
  const topHi = sick ? '#9EC26E' : '#CEA946';
  const shade = sick ? '#64853C' : '#8A6B1E';
  const line = sick ? '#4A6629' : '#634A12';
  const snout = sick ? '#D4B8C0' : '#FAD6D6';

  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -scale : scale},${scale})`}>
      <ellipse cx="2" cy="19" rx="22" ry="7" fill="#1F120E" opacity="0.18" />

      {/* Red warning aura behind sick cow */}
      {sick && <ellipse cx="0" cy="4" rx="26" ry="18" fill="#FF2B2B" opacity="0.18" />}

      <g className={sick ? 'cow-sick' : ''}>
        {/* Back legs with hooves */}
        <path d="M-9,5 C-10,10 -11,14 -11,18 L-6,18 C-6,14 -5,10 -4,5 Z" fill={shade} stroke={line} strokeWidth="1.2" />
        <ellipse cx="-8.5" cy="18" rx="2.8" ry="1.4" fill="#3B2B22" />
        <path d="M10,4 C9,9 9,13 9,17 L14,17 C14,13 14,9 15,4 Z" fill={shade} stroke={line} strokeWidth="1.2" />
        <ellipse cx="11.5" cy="17" rx="2.8" ry="1.4" fill="#3B2B22" />

        {/* Rigged swishing tail */}
        <g className="cow-tail" style={{ transformOrigin: '20px -4px' }}>
          <path d="M20,-4 Q27,0 24,8" fill="none" stroke={shade} strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="24" cy="9.5" rx="2.6" ry="3.5" fill={line} />
        </g>

        {/* Smooth anatomical torso */}
        <path
          d="M-15,-9 C-7,-17 14,-16 21,-7 C24,-1 21,8 14,10 C3,12 -10,11 -16,5 C-19,1 -18,-5 -15,-9 Z"
          fill={coat}
          stroke={line}
          strokeWidth="1.4"
        />
        {/* Sunlit top highlight & shaded underbelly */}
        <path d="M-10,-12 C-2,-15 11,-14 17,-9 C10,-11 -2,-11 -10,-12 Z" fill={topHi} opacity="0.85" />
        <path d="M-14,4 C-4,10 12,10 19,4 C16,11 -7,12 -14,4 Z" fill={shade} opacity="0.65" />
        {/* Organic cream patch */}
        <ellipse cx="4" cy="-5" rx="5.5" ry="3.5" fill="#FFF4DC" opacity="0.7" />

        {/* Front legs with hooves */}
        <path d="M-15,4 C-16,10 -16,14 -16,19 L-11,19 C-11,14 -11,10 -10,4 Z" fill={coat} stroke={line} strokeWidth="1.2" />
        <ellipse cx="-13.5" cy="19" rx="2.8" ry="1.4" fill="#3B2B22" />
        <path d="M5,5 C4,10 4,14 4,19 L9,19 C9,14 9,10 10,5 Z" fill={coat} stroke={line} strokeWidth="1.2" />
        <ellipse cx="6.5" cy="19" rx="2.8" ry="1.4" fill="#3B2B22" />

        {/* Rigged grazing head */}
        <g className={munch && !sick ? 'cow-head' : ''} style={{ transformOrigin: '-12px -4px' }}>
          <g transform="translate(-17,-5)">
            {/* Ears */}
            <ellipse cx="-6.5" cy="-5" rx="6.2" ry="2.6" fill={shade} stroke={line} strokeWidth="1.1" transform={sick ? 'rotate(28 -6.5 -5)' : 'rotate(-20 -6.5 -5)'} />
            <ellipse cx="9.5" cy="-5" rx="6.2" ry="2.6" fill={shade} stroke={line} strokeWidth="1.1" transform={sick ? 'rotate(-28 9.5 -5)' : 'rotate(20 9.5 -5)'} />
            {/* Curved white horns */}
            <path d="M-4,-8 Q-9,-16 -2,-15 Q-5,-12 -2,-8 Z" fill="#FFFDF5" stroke="#D9CFAF" strokeWidth="1" />
            <path d="M8,-8 Q13,-16 6,-15 Q9,-12 6,-8 Z" fill="#FFFDF5" stroke="#D9CFAF" strokeWidth="1" />

            {/* Skull */}
            <path d="M-8,-6 C-8,-14 11,-14 11,-5 L10,4 C10,8 -6,8 -6,4 Z" fill={coat} stroke={line} strokeWidth="1.4" />
            {/* Wide pale-pink snout */}
            <ellipse cx="1.5" cy="5.5" rx="9" ry="5.5" fill={snout} stroke="#C79494" strokeWidth="1.2" />
            <circle cx="-2" cy="5.5" r="1.2" fill="#9E6A6A" />
            <circle cx="5" cy="5.5" r="1.2" fill="#9E6A6A" />

            {/* Expressive eyes */}
            {sick ? (
              <g stroke="#2B1B1A" strokeWidth="1.8" fill="none" strokeLinecap="round">
                <circle cx="-2.2" cy="-2.5" r="3" fill="#FFFDF5" stroke="none" />
                <path d="M-3.5,-3.8 L-1,-1.2 M-1,-3.8 L-3.5,-1.2" />
                <circle cx="5.2" cy="-2.5" r="3" fill="#FFFDF5" stroke="none" />
                <path d="M4,-3.8 L6.5,-1.2 M6.5,-3.8 L4,-1.2" />
              </g>
            ) : (
              <g>
                <circle cx="-2.2" cy="-2.2" r="3.2" fill="#FFFFFF" stroke={line} strokeWidth="0.9" />
                <path d="M-5.4,-2.2 A3.2,3.2 0 0 1 1,-2.2 Z" fill={shade} opacity="0.55" />
                <circle cx="-2.2" cy="-1.6" r="1.4" fill="#1F1815" />
                <circle cx="-2.7" cy="-2.1" r="0.5" fill="#FFF" />

                <circle cx="5.4" cy="-2.2" r="3.2" fill="#FFFFFF" stroke={line} strokeWidth="0.9" />
                <path d="M2.2,-2.2 A3.2,3.2 0 0 1 8.6,-2.2 Z" fill={shade} opacity="0.55" />
                <circle cx="5.4" cy="-1.6" r="1.4" fill="#1F1815" />
                <circle cx="4.9" cy="-2.1" r="0.5" fill="#FFF" />
              </g>
            )}
          </g>
        </g>
      </g>

      {/* Dizzy orbiting stars & medical badge when sick */}
      {sick && (
        <g transform="translate(-15,-27)">
          <g className="dizzy-spin">
            <circle cx="-10" cy="0" r="2.2" fill="#FFD166" />
            <circle cx="10" cy="0" r="2.2" fill="#FFD166" />
            <circle cx="0" cy="-6" r="1.8" fill="#FF5252" />
          </g>
          <rect x="-9" y="-12" width="18" height="8" rx="2" fill="#FFF8EC" stroke="#D92626" strokeWidth="1.4" />
          <path d="M-3,-8 H3 M0,-11 V-5" stroke="#D92626" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** Cel-shaded red isometric tractor with spinning wheel spokes & exhaust smoke */
export const TractorSprite: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 0.85 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <ellipse cx="0" cy="14" rx="22" ry="6.5" fill="#000" opacity="0.16" />
    <g className="wobble">
      <path d="M-21,6 L-27,13 M-17,8 L-23,15 M-23,6 H-14" stroke="#E06224" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="9" y="-20" width="3.5" height="11" fill="#4A4A4A" />
      <circle cx="11" cy="-24" r="3.4" fill="#FFF" opacity="0.75" className="steam" />
      <rect x="-11" y="-19" width="14" height="14" rx="2.5" fill="#D92B2B" stroke="#8C1818" strokeWidth="1.2" />
      <rect x="-8" y="-16" width="8.5" height="7" rx="1.2" fill="#BFE9FF" />
      <path d="M-12,-7 H14 a2,2 0 0 1 2,2 v8 H-12 Z" fill="#E63939" stroke="#8C1818" strokeWidth="1.2" />
      <rect x="13" y="-4" width="3" height="6" fill="#D8E0E8" />
      <g className="wheel-spin" style={{ transformOrigin: '-8px 6px' }}>
        <circle cx="-8" cy="6" r="9" fill="#2A2626" />
        <line x1="-14" y1="6" x2="-2" y2="6" stroke="#888" strokeWidth="1.5" />
        <line x1="-8" y1="0" x2="-8" y2="12" stroke="#888" strokeWidth="1.5" />
        <circle cx="-8" cy="6" r="4" fill="#C4C4C4" />
      </g>
      <g className="wheel-spin" style={{ transformOrigin: '12px 8.5px' }}>
        <circle cx="12" cy="8.5" r="5" fill="#2A2626" />
        <circle cx="12" cy="8.5" r="2" fill="#C4C4C4" />
      </g>
    </g>
  </g>
);
