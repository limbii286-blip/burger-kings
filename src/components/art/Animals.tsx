import React from 'react';

const S = '#38221e';

/** Expressive 3/4 isometric Holstein cow (~64px wide at scale 1) */
export const CowSprite: React.FC<{
  x: number;
  y: number;
  scale?: number;
  sick?: boolean;
  flip?: boolean;
  munch?: boolean;
}> = ({ x, y, scale = 1, sick = false, flip = false, munch = true }) => {
  const coat = sick ? '#cde0a2' : '#fff8ec';
  const belly = sick ? '#adc482' : '#eadbc3';
  const spot = sick ? '#6b7d4e' : '#4a3126';
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -scale : scale},${scale})`}>
      {/* Grounded shadow */}
      <ellipse cx="2" cy="18" rx="23" ry="7.5" fill="#1e120d" opacity="0.22" />
      <g className={munch && !sick ? 'munch' : ''}>
        {/* Back legs */}
        <path d="M-8,6 L-10,17 L-5,17 L-3,6 Z" fill={belly} stroke={S} strokeWidth="1.7" strokeLinejoin="round" />
        <rect x="-10.5" y="15" width="5.5" height="3" rx="1" fill="#3a2a24" stroke={S} strokeWidth="1.2" />
        <path d="M12,6 L11,17 L16,17 L17,6 Z" fill={belly} stroke={S} strokeWidth="1.7" strokeLinejoin="round" />
        <rect x="10.5" y="15" width="5.5" height="3" rx="1" fill="#3a2a24" stroke={S} strokeWidth="1.2" />

        {/* Swishing tail */}
        <path d="M19,-4 Q27,-1 25,8" fill="none" stroke={S} strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="25" cy="9.5" rx="2.8" ry="3.8" fill={spot} stroke={S} strokeWidth="1.4" />

        {/* Curved barrel torso */}
        <path
          d="M-14,-8 C-8,-15 14,-15 20,-6 C23,0 21,9 14,10 C4,12 -10,11 -15,6 C-18,2 -18,-4 -14,-8 Z"
          fill={coat}
          stroke={S}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Warm belly cel-shadow */}
        <path d="M-13,4 C-4,9 12,9 18,4 C16,10 -6,11 -13,4 Z" fill={belly} />
        {/* Organic Holstein spots */}
        <path d="M-4,-11 C2,-13 7,-9 4,-4 C1,-1 -5,-3 -4,-11 Z" fill={spot} />
        <path d="M11,-9 C17,-10 20,-4 16,0 C12,2 8,-3 11,-9 Z" fill={spot} />
        <ellipse cx="3" cy="3" rx="4.2" ry="2.8" fill={spot} />

        {/* Front legs */}
        <path d="M-14,5 L-15,18 L-10,18 L-9,5 Z" fill={coat} stroke={S} strokeWidth="1.7" strokeLinejoin="round" />
        <rect x="-15.5" y="16" width="5.5" height="3" rx="1" fill="#3a2a24" stroke={S} strokeWidth="1.2" />
        <path d="M7,6 L6,18 L11,18 L12,6 Z" fill={coat} stroke={S} strokeWidth="1.7" strokeLinejoin="round" />
        <rect x="5.5" y="16" width="5.5" height="3" rx="1" fill="#3a2a24" stroke={S} strokeWidth="1.2" />

        {/* Angled head */}
        <g transform="translate(-17,-8)">
          {/* Ears */}
          <ellipse cx="-6" cy="-5" rx="6" ry="2.8" fill={coat} stroke={S} strokeWidth="1.7" transform={sick ? 'rotate(20 -6 -5)' : 'rotate(-22 -6 -5)'} />
          <ellipse cx="-6" cy="-5" rx="3.5" ry="1.3" fill="#ff9ebb" transform={sick ? 'rotate(20 -6 -5)' : 'rotate(-22 -6 -5)'} />
          <ellipse cx="9" cy="-5" rx="6" ry="2.8" fill={coat} stroke={S} strokeWidth="1.7" transform={sick ? 'rotate(-20 9 -5)' : 'rotate(22 9 -5)'} />
          <ellipse cx="9" cy="-5" rx="3.5" ry="1.3" fill="#ff9ebb" transform={sick ? 'rotate(-20 9 -5)' : 'rotate(22 9 -5)'} />
          {/* Golden horns */}
          <path d="M-5,-8 Q-8,-15 -2,-13" fill="none" stroke="#e9c46a" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M-5,-8 Q-8,-15 -2,-13" fill="none" stroke={S} strokeWidth="1.1" strokeLinecap="round" />
          <path d="M8,-8 Q11,-15 5,-13" fill="none" stroke="#e9c46a" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M8,-8 Q11,-15 5,-13" fill="none" stroke={S} strokeWidth="1.1" strokeLinecap="round" />

          {/* Skull */}
          <path
            d="M-8,-6 C-8,-13 11,-13 11,-5 L9,5 C9,9 -6,9 -6,5 Z"
            fill={coat}
            stroke={S}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M3,-11 C8,-11 10,-7 9,-3 C5,-2 2,-6 3,-11 Z" fill={spot} />
          {/* Broad pink snout */}
          <ellipse cx="1.5" cy="4.5" rx="8.5" ry="5" fill="#ffb3c1" stroke={S} strokeWidth="1.8" />
          <ellipse cx="-1.5" cy="4" rx="1.4" ry="1.8" fill="#8c3b4a" />
          <ellipse cx="4.5" cy="4" rx="1.4" ry="1.8" fill="#8c3b4a" />

          {/* Expressive eyes */}
          {sick ? (
            <g stroke={S} strokeWidth="1.8" fill="none" strokeLinecap="round">
              <path d="M-4,-4 L-1,-1 M-1,-4 L-4,-1" />
              <path d="M4,-4 L7,-1 M7,-4 L4,-1" />
            </g>
          ) : (
            <g>
              <ellipse cx="-2.5" cy="-3" rx="2.2" ry="2.5" fill="#fff" stroke={S} strokeWidth="1.2" />
              <circle cx="-2.2" cy="-2.8" r="1.4" fill={S} />
              <circle cx="-2.8" cy="-3.4" r="0.6" fill="#fff" />
              <ellipse cx="5.5" cy="-3" rx="2.2" ry="2.5" fill="#fff" stroke={S} strokeWidth="1.2" />
              <circle cx="5.2" cy="-2.8" r="1.4" fill={S} />
              <circle cx="4.6" cy="-3.4" r="0.6" fill="#fff" />
            </g>
          )}
        </g>
      </g>
      {sick && (
        <g transform="translate(-14,-28)">
          <rect x="-10" y="-6" width="20" height="9" rx="2.5" fill="#fff8ec" stroke="#e63946" strokeWidth="1.6" />
          <path d="M-3,-1.5 H3 M0,-4.5 V1.5" stroke="#e63946" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** Detailed 3/4 isometric red-and-gold tractor with plow tines */
export const TractorSprite: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 0.85 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <ellipse cx="0" cy="14" rx="23" ry="7" fill="#1e120d" opacity="0.24" />
    <g className="wobble">
      {/* Rear plow tines */}
      <path d="M-20,6 L-27,13 M-16,8 L-22,15 M-22,6 H-14" stroke="#666" strokeWidth="2.4" strokeLinecap="round" />
      {/* Exhaust pipe & puff */}
      <rect x="9" y="-20" width="3.8" height="11" rx="1.4" fill="#555" stroke={S} strokeWidth="1.5" />
      <circle cx="11" cy="-24" r="3.6" fill="#fff" opacity="0.82" />
      <circle cx="15" cy="-28" r="2.6" fill="#fff" opacity="0.6" />
      {/* Cab */}
      <rect x="-11" y="-19" width="14" height="14" rx="2.5" fill="#ffd166" stroke={S} strokeWidth="2" />
      <rect x="-8" y="-16" width="8.5" height="7" rx="1.2" fill="#bfe9ff" stroke={S} strokeWidth="1.4" />
      {/* Tiny driver silhouette */}
      <circle cx="-4" cy="-12" r="2.5" fill="#4a2c2a" />
      {/* Engine hood */}
      <path d="M-12,-7 H14 a3,3 0 0 1 3,3 v7 H-12 Z" fill="#e63946" stroke={S} strokeWidth="2" strokeLinejoin="round" />
      {/* Silver grille */}
      <rect x="13" y="-4" width="3.5" height="6" rx="1" fill="#d8e0e8" stroke={S} strokeWidth="1" />
      <line x1="-8" y1="-4.5" x2="11" y2="-4.5" stroke="#ffd166" strokeWidth="1.6" />
      {/* Huge treaded rear wheel */}
      <circle cx="-8" cy="6" r="9.5" fill="#2d2626" stroke={S} strokeWidth="2" />
      <circle cx="-8" cy="6" r="4.5" fill="#ffd166" stroke={S} strokeWidth="1.5" />
      <circle cx="-8" cy="6" r="1.5" fill={S} />
      {/* Steered front wheel */}
      <circle cx="12" cy="8.5" r="5.5" fill="#2d2626" stroke={S} strokeWidth="1.8" />
      <circle cx="12" cy="8.5" r="2.3" fill="#ffd166" />
    </g>
  </g>
);
