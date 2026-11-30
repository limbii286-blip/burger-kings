import React from 'react';
import { VectorBurger } from './Sprites';

const S = '#38221e';

interface BodyProps {
  shirt: string;
  pants?: string;
  apron?: boolean;
  tie?: string;
  hair: string;
  hairStyle?: 'short' | 'bob' | 'spiky' | 'bun';
  hat?: 'chef' | 'visor' | 'straw' | 'none';
  mood?: number;
  strike?: boolean;
  glasses?: boolean;
  prop?: 'clipboard' | 'spatula' | 'none';
}

/** Studio-quality 2D cel-shaded cartoon character (~64px tall at scale 1) */
const CartoonPerson: React.FC<BodyProps> = ({
  shirt,
  pants = '#35495e',
  apron = false,
  tie,
  hair,
  hairStyle = 'short',
  hat = 'none',
  mood = 80,
  strike = false,
  glasses = false,
  prop = 'none',
}) => (
  <g>
    {/* Grounded shadow */}
    <ellipse cx="0" cy="27" rx="14" ry="5" fill="#1e120d" opacity="0.24" />
    {/* Legs & shoes */}
    <rect x="-6.5" y="13" width="5" height="11" rx="2" fill={pants} stroke={S} strokeWidth="1.7" />
    <rect x="1.5" y="13" width="5" height="11" rx="2" fill={pants} stroke={S} strokeWidth="1.7" />
    <ellipse cx="-4.5" cy="24.5" rx="4" ry="2.2" fill="#2b211f" stroke={S} strokeWidth="1.3" />
    <ellipse cx="4.5" cy="24.5" rx="4" ry="2.2" fill="#2b211f" stroke={S} strokeWidth="1.3" />

    {/* Back arm */}
    <path d="M-10,-2 L-14,8" stroke={shirt} strokeWidth="5.5" strokeLinecap="round" />
    <path d="M-10,-2 L-14,8" stroke={S} strokeWidth="1.5" strokeLinecap="round" opacity=".3" />
    <circle cx="-14.5" cy="9" r="3" fill="#ffdbb8" stroke={S} strokeWidth="1.5" />

    {/* Torso with collar */}
    <path
      d="M-10,-4 C-10,-7 10,-7 10,-4 L11.5,14 H-11.5 Z"
      fill={shirt}
      stroke={S}
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    {/* Collar */}
    <polygon points="-5,-6 0,-2 5,-6" fill="#fff8ec" stroke={S} strokeWidth="1.2" strokeLinejoin="round" />
    {tie && <polygon points="-1.5,-3 1.5,-3 2.2,6 0,9 -2.2,6" fill={tie} stroke={S} strokeWidth="1" />}
    {apron && (
      <path d="M-7.5,-2 H7.5 L9,14 H-9 Z" fill="#fff8ec" stroke={S} strokeWidth="1.6" strokeLinejoin="round" />
    )}

    {/* Front arm + prop */}
    <path d="M10,-2 L14,8" stroke={shirt} strokeWidth="5.5" strokeLinecap="round" />
    <circle cx="14.5" cy="9" r="3" fill="#ffdbb8" stroke={S} strokeWidth="1.5" />
    {prop === 'clipboard' && (
      <g transform="translate(15,4) rotate(-12)">
        <rect x="-4" y="-6" width="9" height="12" rx="1.5" fill="#b07d4f" stroke={S} strokeWidth="1.3" />
        <rect x="-2.5" y="-4" width="6" height="8" fill="#fff8ec" />
      </g>
    )}
    {prop === 'spatula' && (
      <g transform="translate(16,2) rotate(18)">
        <line x1="0" y1="6" x2="0" y2="-4" stroke="#4a2c2a" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="-3" y="-9" width="6" height="5" rx="1" fill="#b8c2cc" stroke={S} strokeWidth="1.3" />
      </g>
    )}

    {/* Neck */}
    <rect x="-3" y="-9" width="6" height="5" fill="#f2c49b" />

    {/* Head with chin contour */}
    <circle cx="-12.5" cy="-16" r="2.8" fill="#ffdbb8" stroke={S} strokeWidth="1.5" />
    <circle cx="12.5" cy="-16" r="2.8" fill="#ffdbb8" stroke={S} strokeWidth="1.5" />
    <path
      d="M-12,-20 C-12,-31 12,-31 12,-20 C12,-10 7,-6 0,-6 C-7,-6 -12,-10 -12,-20 Z"
      fill="#ffdbb8"
      stroke={S}
      strokeWidth="1.9"
    />

    {/* Hair */}
    {hairStyle === 'bob' ? (
      <path d="M-13,-14 C-14,-32 14,-32 13,-14 L11,-10 C9,-18 -9,-18 -11,-10 Z" fill={hair} stroke={S} strokeWidth="1.7" />
    ) : hairStyle === 'spiky' ? (
      <path d="M-12,-21 L-10,-31 L-4,-27 L0,-33 L5,-27 L11,-30 L12,-21 C7,-24 -7,-24 -12,-21 Z" fill={hair} stroke={S} strokeWidth="1.7" strokeLinejoin="round" />
    ) : (
      <path d="M-12,-20 C-12,-31 12,-31 12,-20 C7,-24 -7,-24 -12,-20 Z" fill={hair} stroke={S} strokeWidth="1.7" />
    )}

    {/* Cheeks */}
    <ellipse cx="-7.5" cy="-13" rx="2.4" ry="1.3" fill="#ff8fa3" opacity="0.6" />
    <ellipse cx="7.5" cy="-13" rx="2.4" ry="1.3" fill="#ff8fa3" opacity="0.6" />

    {/* Eyes + Eyebrows */}
    <ellipse cx="-4.2" cy="-16.5" rx="2" ry="2.3" fill="#fff" stroke={S} strokeWidth="1" />
    <circle cx="-4" cy="-16.3" r="1.3" fill={S} />
    <circle cx="-4.5" cy="-17" r="0.5" fill="#fff" />
    <ellipse cx="4.2" cy="-16.5" rx="2" ry="2.3" fill="#fff" stroke={S} strokeWidth="1" />
    <circle cx="4" cy="-16.3" r="1.3" fill={S} />
    <circle cx="3.5" cy="-17" r="0.5" fill="#fff" />
    {strike || mood < 30 ? (
      <g stroke={S} strokeWidth="1.6" strokeLinecap="round">
        <line x1="-6.5" y1="-20.5" x2="-2" y2="-19" />
        <line x1="6.5" y1="-20.5" x2="2" y2="-19" />
      </g>
    ) : (
      <g stroke={S} strokeWidth="1.4" strokeLinecap="round">
        <path d="M-6.5,-20 Q-4,-21.5 -2,-20" fill="none" />
        <path d="M2,-20 Q4,-21.5 6.5,-20" fill="none" />
      </g>
    )}
    {glasses && (
      <g stroke={S} strokeWidth="1.3" fill="none">
        <rect x="-7" y="-19" width="5.5" height="4.5" rx="1.2" />
        <rect x="1.5" y="-19" width="5.5" height="4.5" rx="1.2" />
        <line x1="-1.5" y1="-17" x2="1.5" y2="-17" />
      </g>
    )}

    {/* Mouth */}
    {strike || mood < 30 ? (
      <path d="M-3.5,-9.5 Q0,-12.5 3.5,-9.5" fill="none" stroke={S} strokeWidth="1.7" strokeLinecap="round" />
    ) : mood < 55 ? (
      <line x1="-3.5" y1="-10.5" x2="3.5" y2="-10.5" stroke={S} strokeWidth="1.7" strokeLinecap="round" />
    ) : (
      <path d="M-4,-11.5 Q0,-7.5 4,-11.5" fill="none" stroke={S} strokeWidth="1.7" strokeLinecap="round" />
    )}

    {/* Hats */}
    {hat === 'chef' && (
      <g>
        <path d="M-10,-26 C-15,-39 15,-39 10,-26 Z" fill="#fff8ec" stroke={S} strokeWidth="1.8" />
        <line x1="-4" y1="-34" x2="-3" y2="-27" stroke="#d8cfc0" strokeWidth="1.3" />
        <line x1="4" y1="-34" x2="3" y2="-27" stroke="#d8cfc0" strokeWidth="1.3" />
        <rect x="-10" y="-28" width="20" height="5" rx="1.5" fill="#fff8ec" stroke={S} strokeWidth="1.7" />
      </g>
    )}
    {hat === 'visor' && (
      <g>
        <path d="M-11,-24 C-11,-32 11,-32 11,-24 Z" fill="#e63946" stroke={S} strokeWidth="1.8" />
        <path d="M-12,-24 H14 L10,-20 H-10 Z" fill="#ffd166" stroke={S} strokeWidth="1.5" />
      </g>
    )}
    {hat === 'straw' && (
      <g>
        <ellipse cx="0" cy="-26" rx="16" ry="4" fill="#f4d06f" stroke={S} strokeWidth="1.7" />
        <path d="M-9,-26 C-9,-35 9,-35 9,-26 Z" fill="#e9c46a" stroke={S} strokeWidth="1.7" />
        <rect x="-9" y="-28" width="18" height="3" fill="#e63946" />
      </g>
    )}

    {strike && (
      <g transform="translate(18,-18)" className="strike">
        <line x1="0" y1="0" x2="0" y2="22" stroke="#8b5a2b" strokeWidth="2.4" />
        <rect x="-11" y="-12" width="22" height="14" rx="2" fill="#fff8ec" stroke="#e63946" strokeWidth="2" />
        <text x="0" y="-2" textAnchor="middle" fontSize="9" fontWeight="900" fill="#e63946">GREV</text>
      </g>
    )}
  </g>
);

export const FarmerCharacter: React.FC<{ x: number; y: number; alert?: boolean; scale?: number }> = ({
  x, y, alert = false, scale = 1.05,
}) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <CartoonPerson shirt="#ff9f43" apron hair="#6b3e26" hat="straw" mood={alert ? 20 : 85} prop="clipboard" />
    {alert && (
      <g transform="translate(17,-34)" className="wobble">
        <circle cx="0" cy="0" r="9.5" fill="#ff1744" stroke="#fff" strokeWidth="2" />
        <text x="0" y="4" textAnchor="middle" fontSize="13" fontWeight="900" fill="#fff">!</text>
      </g>
    )}
  </g>
);

export const CookCharacter: React.FC<{
  x: number; y: number; morale: number; strike: boolean; scale?: number;
}> = ({ x, y, morale, strike, scale = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <CartoonPerson shirt="#e63946" apron hair="#4a2c2a" hat="chef" mood={morale} strike={strike} prop="spatula" />
  </g>
);

export const CashierCharacter: React.FC<{
  x: number; y: number; morale: number; strike: boolean; scale?: number;
}> = ({ x, y, morale, strike, scale = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <CartoonPerson shirt="#e63946" apron hair="#5c3d2e" hat="visor" mood={morale} strike={strike} />
  </g>
);

export const ManagerCharacter: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1.05 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <CartoonPerson shirt="#2b2d42" tie="#e63946" hair="#4a2c2a" mood={85} glasses prop="clipboard" />
  </g>
);

const C_SHIRTS = ['#3a8dde', '#6ab04c', '#ff9f43', '#8d99ae', '#e07a5f', '#457b9d'];
const C_HAIRS = ['#4a2c2a', '#d4a373', '#2b2d42', '#bc6c25', '#6b3e26', '#e9c46a'];
const C_STYLES: ('short' | 'bob' | 'spiky')[] = ['short', 'bob', 'spiky', 'bob', 'short', 'spiky'];

export const CustomerCharacter: React.FC<{
  x: number; y: number; seed: number; patience: number; first?: boolean; scale?: number;
}> = ({ x, y, seed, patience, first = false, scale = 0.92 }) => {
  const idx = Math.floor(seed * 6) % 6;
  const mood = patience > 10 ? 80 : patience > 5 ? 45 : 15;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <CartoonPerson
        shirt={C_SHIRTS[idx]}
        hair={C_HAIRS[(idx + 2) % 6]}
        hairStyle={C_STYLES[idx]}
        mood={mood}
        glasses={idx === 3}
      />
      {first && (
        <g transform="translate(18,-38)">
          <ellipse cx="0" cy="0" rx="15" ry="12" fill="#fff8ec" stroke={S} strokeWidth="1.6" />
          <circle cx="-9" cy="11" r="3" fill="#fff8ec" stroke={S} strokeWidth="1.2" />
          <VectorBurger x={0} y={0} scale={0.55} />
        </g>
      )}
    </g>
  );
};

export const ExecutiveCharacter: React.FC<{
  x: number; y: number; shirt?: string; hair?: string; glasses?: boolean; scale?: number;
}> = ({ x, y, shirt = '#2b2d42', hair = '#4a2c2a', glasses = false, scale = 0.95 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <CartoonPerson shirt={shirt} tie="#e63946" hair={hair} mood={78} glasses={glasses} />
  </g>
);

export const CreativeCharacter: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 0.95 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <CartoonPerson shirt="#e63946" pants="#2b2d42" hair="#d4a373" hairStyle="spiky" mood={85} />
  </g>
);

export const PRCharacter: React.FC<{ x: number; y: number; shirt?: string; scale?: number }> = ({
  x, y, shirt = '#355c7d', scale = 0.95,
}) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <CartoonPerson shirt={shirt} tie="#ffd166" hair="#4a2c2a" hairStyle="bob" mood={80} prop="clipboard" />
  </g>
);
