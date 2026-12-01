import React from 'react';
import { VectorBurger } from './Sprites';

interface PersonProps {
  shirt: string;
  pants?: string;
  apron?: boolean;
  tie?: string;
  hair: string;
  hairStyle?: 'round' | 'bob' | 'spiky' | 'mohawk' | 'bald';
  hat?: 'chef' | 'visor' | 'none';
  mood?: number;
  strike?: boolean;
  glasses?: boolean;
  sitting?: boolean;
}

/**
 * Lineless flat-shaded Molleindustria Flash character proportion:
 * Wide oval warm-peach head (#F2C9A0), round ears, crisp black dot eyes,
 * crescent smile, tapered torso, pointed triangular legs — NO thick black outlines.
 */
const FlashPerson: React.FC<PersonProps> = ({
  shirt,
  pants = '#3A3A3A',
  apron = false,
  tie,
  hair,
  hairStyle = 'round',
  hat = 'none',
  mood = 80,
  strike = false,
  glasses = false,
  sitting = false,
}) => (
  <g>
    {!sitting && <ellipse cx="0" cy="24" rx="12" ry="4" fill="#000" opacity="0.16" />}

    {/* Pointed triangular legs */}
    {!sitting && (
      <g>
        <polygon points="-7,11 -2,11 -4.5,24" fill={pants} />
        <polygon points="2,11 7,11 4.5,24" fill={pants} />
      </g>
    )}

    {/* Arms */}
    <path d="M-8,-2 L-13,6 L-10,8 L-6,1 Z" fill={shirt} />
    <circle cx="-11.5" cy="7.5" r="2.4" fill="#F2C9A0" />
    <path d="M8,-2 L13,6 L10,8 L6,1 Z" fill={shirt} />
    <circle cx="11.5" cy="7.5" r="2.4" fill="#F2C9A0" />

    {/* Tapered torso */}
    <polygon points="-9,-5 9,-5 11,12 -11,12" fill={shirt} />
    {tie && <polygon points="-1.4,-4 1.4,-4 2,5 0,8 -2,5" fill={tie} />}
    {apron && <polygon points="-7.5,-3 7.5,-3 10.5,12 -10.5,12" fill="#FFFFFF" />}

    {/* Round side ears */}
    <circle cx="-14.5" cy="-14" r="3.4" fill="#E8BA8E" />
    <circle cx="14.5" cy="-14" r="3.4" fill="#E8BA8E" />

    {/* Wide oval head */}
    <ellipse cx="0" cy="-15" rx="14" ry="11.5" fill="#F2C9A0" />

    {/* Hair */}
    {hairStyle === 'round' && (
      <path d="M-13.5,-16 C-13.5,-28 13.5,-28 13.5,-16 C7,-21 -7,-21 -13.5,-16 Z" fill={hair} />
    )}
    {hairStyle === 'bob' && (
      <path d="M-14.5,-10 C-15,-29 15,-29 14.5,-10 L11.5,-7 C10,-19 -10,-19 -11.5,-7 Z" fill={hair} />
    )}
    {hairStyle === 'spiky' && (
      <path d="M-13,-17 L-15,-26 L-7,-24 L-3,-31 L3,-25 L10,-30 L12,-22 L16,-24 L13,-17 Z" fill={hair} />
    )}
    {hairStyle === 'mohawk' && (
      <path d="M-4,-23 L-6,-34 L0,-28 L5,-34 L4,-23 Z" fill={hair} />
    )}
    {hairStyle === 'bald' && (
      <path d="M-13.5,-15 C-13.5,-20 -10,-23 -8,-20 Z M13.5,-15 C13.5,-20 10,-23 8,-20 Z" fill={hair} />
    )}

    {/* Crisp dot eyes */}
    <circle cx="-5.5" cy="-14" r="1.9" fill="#1A1412" />
    <circle cx="5.5" cy="-14" r="1.9" fill="#1A1412" />

    {glasses && (
      <g stroke="#2980B9" strokeWidth="1.6" fill="none">
        <rect x="-8.5" y="-17" width="6" height="5" rx="1" />
        <rect x="2.5" y="-17" width="6" height="5" rx="1" />
        <line x1="-2.5" y1="-14.5" x2="2.5" y2="-14.5" />
      </g>
    )}

    {/* Expressive mouth */}
    {strike || mood < 30 ? (
      <path d="M-4.5,-7.5 Q0,-11 4.5,-7.5" fill="none" stroke="#1A1412" strokeWidth="1.9" strokeLinecap="round" />
    ) : mood < 55 ? (
      <line x1="-4" y1="-9" x2="4" y2="-9" stroke="#1A1412" strokeWidth="1.8" strokeLinecap="round" />
    ) : (
      <path d="M-5,-10 Q0,-4.5 5,-10 Z" fill="#1A1412" />
    )}

    {/* Hats */}
    {hat === 'chef' && (
      <g>
        <path d="M-10,-23 C-14,-35 14,-35 10,-23 Z" fill="#FFFFFF" />
        <rect x="-10" y="-25" width="20" height="4.5" fill="#F0EDE6" />
      </g>
    )}
    {hat === 'visor' && (
      <g>
        <path d="M-11,-22 C-11,-29 11,-29 11,-22 Z" fill="#D92B2B" />
        <path d="M-12,-22 H13 L9,-19 H-9 Z" fill="#FFD166" />
      </g>
    )}

    {strike && (
      <g transform="translate(17,-16)" className="strike">
        <line x1="0" y1="0" x2="0" y2="20" stroke="#7A5230" strokeWidth="2.2" />
        <rect x="-11" y="-11" width="22" height="13" rx="2" fill="#FFF8EC" stroke="#D92626" strokeWidth="1.8" />
        <text x="0" y="-2" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#D92626">GREV</text>
      </g>
    )}
  </g>
);

export const FarmerCharacter: React.FC<{ x: number; y: number; alert?: boolean; scale?: number }> = ({
  x, y, alert = false, scale = 1.08,
}) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <FlashPerson shirt="#E86A24" pants="#5C3D2E" apron hair="#5C3317" mood={alert ? 20 : 85} />
    {alert && (
      <g transform="translate(17,-30)" className="wobble">
        <circle cx="0" cy="0" r="9" fill="#FF1744" stroke="#FFF" strokeWidth="2" />
        <text x="0" y="4" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFF">!</text>
      </g>
    )}
  </g>
);

export const ManagerCharacter: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1.05 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <FlashPerson shirt="#FFFFFF" pants="#222222" tie="#222222" hair="#1A1412" mood={85} />
  </g>
);

export const CookCharacter: React.FC<{
  x: number; y: number; morale: number; strike: boolean; scale?: number;
}> = ({ x, y, morale, strike, scale = 0.96 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <FlashPerson shirt="#E05A2B" pants="#333333" apron hair="#4A2C2A" hat="chef" mood={morale} strike={strike} />
  </g>
);

export const CashierCharacter: React.FC<{
  x: number; y: number; morale: number; strike: boolean; scale?: number;
}> = ({ x, y, morale, strike, scale = 0.96 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <FlashPerson shirt="#D92B2B" pants="#2B2B2B" apron hair="#4A2C2A" hat="visor" mood={morale} strike={strike} />
  </g>
);

const C_SHIRTS = ['#3A8DDE', '#529A3A', '#E8833A', '#7E57C2', '#D94B6A', '#457B9D'];
const C_HAIRS = ['#4A2C2A', '#D4A373', '#2B2D42', '#A0522D', '#6B3E26', '#E9C46A'];
const C_STYLES: ('round' | 'bob' | 'spiky')[] = ['round', 'bob', 'spiky', 'bob', 'round', 'spiky'];

export const CustomerCharacter: React.FC<{
  x: number; y: number; seed: number; patience: number; first?: boolean; scale?: number;
}> = ({ x, y, seed, patience, first = false, scale = 0.92 }) => {
  const idx = Math.floor(seed * 6) % 6;
  const mood = patience > 10 ? 80 : patience > 5 ? 45 : 15;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <FlashPerson
        shirt={C_SHIRTS[idx]}
        hair={C_HAIRS[(idx + 2) % 6]}
        hairStyle={C_STYLES[idx]}
        mood={mood}
        glasses={idx === 3}
      />
      {first && (
        <g transform="translate(18,-36)">
          <ellipse cx="0" cy="0" rx="15" ry="11" fill="#FFF8EC" stroke="#38221E" strokeWidth="1.4" />
          <circle cx="-8" cy="10" r="2.6" fill="#FFF8EC" stroke="#38221E" strokeWidth="1.1" />
          <VectorBurger x={0} y={0} scale={0.55} />
        </g>
      )}
    </g>
  );
};

export const BoardExecutive: React.FC<{
  x: number; y: number; hair?: string; hairStyle?: 'round' | 'bald'; sitting?: boolean; scale?: number;
}> = ({ x, y, hair = '#5A5A5A', hairStyle = 'round', sitting = true, scale = 0.92 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <FlashPerson shirt="#6C7075" pants="#4A4E54" tie="#2B2D42" hair={hair} hairStyle={hairStyle} mood={78} sitting={sitting} />
  </g>
);

export const MarketingCreative: React.FC<{
  x: number; y: number; variant: 'green' | 'pink' | 'mohawk'; scale?: number;
}> = ({ x, y, variant, scale = 0.95 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    {variant === 'green' && <FlashPerson shirt="#2D2D2D" pants="#355C7D" hair="#2E8B2E" hairStyle="spiky" mood={82} />}
    {variant === 'pink' && <FlashPerson shirt="#EC70B2" pants="#3A66B0" tie="#C94B8E" hair="#C98A4B" hairStyle="bob" mood={86} />}
    {variant === 'mohawk' && <FlashPerson shirt="#F2C94C" pants="#3A66B0" hair="#D92626" hairStyle="mohawk" mood={84} />}
  </g>
);

export const PROfficer: React.FC<{
  x: number; y: number; variant: 'glasses' | 'suit'; scale?: number;
}> = ({ x, y, variant, scale = 0.95 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    {variant === 'glasses' ? (
      <FlashPerson shirt="#B82929" pants="#2B2D42" hair="#F2C94C" hairStyle="bob" glasses mood={80} sitting />
    ) : (
      <FlashPerson shirt="#6C7075" pants="#4A4E54" tie="#222" hair="#1A1412" mood={82} sitting />
    )}
  </g>
);
