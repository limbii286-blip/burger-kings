import React from 'react';

/**
 * Authentic lineless flat-shaded isometric golden-brown cow matching McDonald's Videogame.
 * Body: #A8882C, Belly shade: #8F7222, Snout: #F7D2D2, Horns: #FFFDF5.
 */
export const CowSprite: React.FC<{
  x: number;
  y: number;
  scale?: number;
  sick?: boolean;
  flip?: boolean;
  munch?: boolean;
}> = ({ x, y, scale = 1, sick = false, flip = false, munch = true }) => {
  const coat = sick ? '#7BA652' : '#A8882C';
  const shade = sick ? '#638A3E' : '#8F7222';
  const snout = sick ? '#D4B8C0' : '#F7D2D2';

  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -scale : scale},${scale})`}>
      {/* Soft ground shadow */}
      <ellipse cx="3" cy="19" rx="22" ry="7" fill="#000" opacity="0.16" />
      <g className={munch && !sick ? 'munch' : ''}>
        {/* Back legs (pointed tapered Flash style) */}
        <polygon points="-9,5 -12,18 -7,18 -4,5" fill={shade} />
        <polygon points="10,4 8,17 13,17 15,4" fill={shade} />

        {/* Tail */}
        <path d="M20,-5 Q25,-2 23,6" fill="none" stroke={shade} strokeWidth="2.4" strokeLinecap="round" />

        {/* Chunky barrel body */}
        <path
          d="M-15,-9 C-7,-16 14,-16 21,-7 C24,-1 21,8 14,10 C3,12 -10,11 -16,5 C-19,1 -18,-5 -15,-9 Z"
          fill={coat}
        />
        {/* Belly shadow plane */}
        <path d="M-14,4 C-4,10 12,10 19,4 C16,11 -7,12 -14,4 Z" fill={shade} />

        {/* Front legs */}
        <polygon points="-15,4 -17,19 -12,19 -10,4" fill={coat} />
        <polygon points="5,5 4,19 9,19 10,5" fill={coat} />

        {/* Head (3/4 isometric, big white eyes, wide pale pink snout, white horns) */}
        <g transform="translate(-17,-5)">
          {/* Ears */}
          <ellipse cx="-6" cy="-5" rx="6.5" ry="2.6" fill={shade} transform={sick ? 'rotate(24 -6 -5)' : 'rotate(-20 -6 -5)'} />
          <ellipse cx="9" cy="-5" rx="6.5" ry="2.6" fill={shade} transform={sick ? 'rotate(-24 9 -5)' : 'rotate(20 9 -5)'} />
          {/* Curved white horns */}
          <path d="M-4,-8 Q-9,-16 -2,-15 Q-5,-12 -2,-8 Z" fill="#FFFDF5" />
          <path d="M8,-8 Q13,-16 6,-15 Q9,-12 6,-8 Z" fill="#FFFDF5" />

          {/* Skull */}
          <path d="M-8,-6 C-8,-14 11,-14 11,-5 L10,4 C10,8 -6,8 -6,4 Z" fill={coat} />
          {/* Wide pale-pink snout */}
          <ellipse cx="1.5" cy="5.5" rx="9" ry="5.5" fill={snout} />
          <circle cx="-2" cy="5.5" r="1.1" fill="#A07575" />
          <circle cx="5" cy="5.5" r="1.1" fill="#A07575" />

          {/* Expressive half-lid eyes */}
          {sick ? (
            <g stroke="#2B1B1A" strokeWidth="1.8" fill="none" strokeLinecap="round">
              <circle cx="-2.2" cy="-2.5" r="3" fill="#FFFDF5" stroke="none" />
              <path d="M-3.5,-3.8 L-1,-1.2 M-1,-3.8 L-3.5,-1.2" />
              <circle cx="5.2" cy="-2.5" r="3" fill="#FFFDF5" stroke="none" />
              <path d="M4,-3.8 L6.5,-1.2 M6.5,-3.8 L4,-1.2" />
            </g>
          ) : (
            <g>
              <circle cx="-2.2" cy="-2.2" r="3.2" fill="#FFFFFF" />
              <path d="M-5.4,-2.2 A3.2,3.2 0 0 1 1,-2.2 Z" fill={shade} opacity="0.55" />
              <circle cx="-2.2" cy="-1.6" r="1.4" fill="#1F1815" />

              <circle cx="5.4" cy="-2.2" r="3.2" fill="#FFFFFF" />
              <path d="M2.2,-2.2 A3.2,3.2 0 0 1 8.6,-2.2 Z" fill={shade} opacity="0.55" />
              <circle cx="5.4" cy="-1.6" r="1.4" fill="#1F1815" />
            </g>
          )}
        </g>
      </g>
      {sick && (
        <g transform="translate(-14,-25)">
          <rect x="-9" y="-5" width="18" height="8" rx="2" fill="#FFF8EC" />
          <path d="M-3,-1 H3 M0,-4 V2" stroke="#D92626" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** Lineless flat-shaded red isometric tractor with orange rear harrow */
export const TractorSprite: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 0.85 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <ellipse cx="0" cy="14" rx="22" ry="6.5" fill="#000" opacity="0.16" />
    <g className="wobble">
      {/* Orange rear plow harrow */}
      <path d="M-21,6 L-27,13 M-17,8 L-23,15 M-23,6 H-14" stroke="#E06224" strokeWidth="2.6" strokeLinecap="round" />
      {/* Exhaust */}
      <rect x="9" y="-20" width="3.5" height="11" fill="#4A4A4A" />
      <circle cx="11" cy="-24" r="3.4" fill="#FFF" opacity="0.7" />
      {/* Cab */}
      <rect x="-11" y="-19" width="14" height="14" rx="2" fill="#D92B2B" />
      <rect x="-8" y="-16" width="8.5" height="7" rx="1" fill="#BFE9FF" />
      {/* Engine hood */}
      <path d="M-12,-7 H14 a2,2 0 0 1 2,2 v8 H-12 Z" fill="#E63939" />
      <rect x="13" y="-4" width="3" height="6" fill="#D8E0E8" />
      {/* Big rear wheel */}
      <circle cx="-8" cy="6" r="9" fill="#2A2626" />
      <circle cx="-8" cy="6" r="4" fill="#C4C4C4" />
      {/* Front wheel */}
      <circle cx="12" cy="8.5" r="5" fill="#2A2626" />
      <circle cx="12" cy="8.5" r="2" fill="#C4C4C4" />
    </g>
  </g>
);
