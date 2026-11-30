import React from 'react';

const S = '#4a2c2a';

/** Shared 3D PBR-style SVG gradients and soft ambient occlusion shadow filters */
export const ArtDefs: React.FC = () => (
  <defs>
    <filter id="fAO" x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#2b1b1a" floodOpacity="0.28" />
    </filter>
    <radialGradient id="gSkin3d" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#ffeedd" />
      <stop offset="55%" stopColor="#ffd4ad" />
      <stop offset="100%" stopColor="#e5a97c" />
    </radialGradient>
    <radialGradient id="gCow3d" cx="35%" cy="28%" r="72%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="60%" stopColor="#fff4e0" />
      <stop offset="100%" stopColor="#dcc5a1" />
    </radialGradient>
    <radialGradient id="gCowSick3d" cx="35%" cy="28%" r="72%">
      <stop offset="0%" stopColor="#eff8dc" />
      <stop offset="65%" stopColor="#cde0a8" />
      <stop offset="100%" stopColor="#9cb578" />
    </radialGradient>
    <linearGradient id="gRed3d" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#ff6b6b" />
      <stop offset="45%" stopColor="#e63946" />
      <stop offset="100%" stopColor="#9e1b24" />
    </linearGradient>
    <linearGradient id="gGold3d" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#fff0a8" />
      <stop offset="50%" stopColor="#ffd166" />
      <stop offset="100%" stopColor="#d98a18" />
    </linearGradient>
    <linearGradient id="gChrome3d" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="45%" stopColor="#d8e0e8" />
      <stop offset="100%" stopColor="#8d99ae" />
    </linearGradient>
    <linearGradient id="gBun3d" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#ffd08a" />
      <stop offset="50%" stopColor="#f4a261" />
      <stop offset="100%" stopColor="#b86228" />
    </linearGradient>
    <radialGradient id="gLeaf3d" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#a9f06e" />
      <stop offset="55%" stopColor="#5fb84e" />
      <stop offset="100%" stopColor="#2f7029" />
    </radialGradient>
    <linearGradient id="gWood3d" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#c68b59" />
      <stop offset="55%" stopColor="#9c6644" />
      <stop offset="100%" stopColor="#6b3e26" />
    </linearGradient>
  </defs>
);

export interface IsoBoxProps {
  x: number;
  y: number;
  dx1: number;
  dy1: number;
  dx2: number;
  dy2: number;
  h: number;
  top: string;
  left: string;
  right: string;
  strokeWidth?: number;
}

/** 3D isometric prism with specular top rim highlight */
export const IsoBox: React.FC<IsoBoxProps> = ({
  x, y, dx1, dy1, dx2, dy2, h, top, left, right, strokeWidth = 1.8,
}) => {
  const p0 = `${x},${y}`;
  const p1 = `${x + dx1},${y + dy1}`;
  const p2 = `${x + dx1 + dx2},${y + dy1 + dy2}`;
  const p3 = `${x + dx2},${y + dy2}`;
  const b1 = `${x + dx1},${y + dy1 + h}`;
  const b2 = `${x + dx1 + dx2},${y + dy1 + dy2 + h}`;
  const b3 = `${x + dx2},${y + dy2 + h}`;
  return (
    <g stroke={S} strokeOpacity="0.82" strokeWidth={strokeWidth} strokeLinejoin="round">
      <polygon points={`${p3} ${p2} ${b2} ${b3}`} fill={left} />
      <polygon points={`${p1} ${p2} ${b2} ${b1}`} fill={right} />
      <polygon points={`${p0} ${p1} ${p2} ${p3}`} fill={top} />
      <polyline points={`${p3} ${p0} ${p1}`} fill="none" stroke="#fff" strokeWidth="1.6" strokeOpacity="0.5" />
    </g>
  );
};

export const VectorBurger: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`} stroke={S} strokeOpacity="0.82" strokeWidth="1.6" strokeLinejoin="round" filter="url(#fAO)">
    <path d="M-13,4 H13 V6 A3,3 0 0 1 10,9 H-10 A3,3 0 0 1 -13,6 Z" fill="url(#gBun3d)" />
    <rect x="-14" y="0" width="28" height="5" rx="2.5" fill="#6b3e26" />
    <polygon points="-12,0 12,0 8,3.2 0,1 -8,3.2" fill="url(#gGold3d)" />
    <path d="M-14,-2 Q-8,1 -2,-2 Q4,1 10,-2 L14,-1 Q8,2 0,0 Q-8,2 -14,-1 Z" fill="url(#gLeaf3d)" />
    <path d="M-13,-2 C-13,-12 13,-12 13,-2 Z" fill="url(#gBun3d)" />
    <ellipse cx="-4" cy="-8" rx="6" ry="2" fill="#fff" opacity=".32" stroke="none" />
    <ellipse cx="-5" cy="-7" rx="1.4" ry="0.7" fill="#fff8ec" stroke="none" />
    <ellipse cx="2" cy="-8.2" rx="1.4" ry="0.7" fill="#fff8ec" stroke="none" />
    <ellipse cx="7" cy="-6" rx="1.4" ry="0.7" fill="#fff8ec" stroke="none" />
  </g>
);

export const VectorPatty: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`} filter="url(#fAO)">
    <ellipse cx="0" cy="2.5" rx="12" ry="6" fill="#472211" stroke={S} strokeOpacity="0.8" strokeWidth="1.4" />
    <ellipse cx="0" cy="0" rx="12" ry="6" fill="#82452a" stroke={S} strokeOpacity="0.8" strokeWidth="1.4" />
    <ellipse cx="-3" cy="-2" rx="5" ry="2" fill="#b06a49" opacity=".45" />
    <line x1="-6" y1="-2" x2="-2" y2="2" stroke="#4a2312" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="2" y1="-2" x2="6" y2="2" stroke="#4a2312" strokeWidth="1.5" strokeLinecap="round" />
  </g>
);

export const VectorCow: React.FC<{
  x: number; y: number; scale?: number; sick?: boolean; flip?: boolean; munch?: boolean;
}> = ({ x, y, scale = 1, sick = false, flip = false, munch = true }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -scale : scale},${scale})`}>
    <ellipse cx="0" cy="14" rx="18" ry="6.5" fill="#1e120d" opacity=".24" />
    <g className={munch && !sick ? 'munch' : ''} filter="url(#fAO)">
      <rect x="-12" y="4" width="4" height="10" rx="1.8" fill="url(#gCow3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.5" />
      <rect x="-4" y="6" width="4" height="10" rx="1.8" fill="url(#gCow3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.5" />
      <rect x="6" y="4" width="4" height="10" rx="1.8" fill="url(#gCow3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.5" />
      <rect x="11" y="5" width="4" height="9" rx="1.8" fill="url(#gCow3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.5" />
      <path d="M14,-4 Q21,-2 19,5" fill="none" stroke={S} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="1" cy="-2" rx="15" ry="10.5" fill={sick ? 'url(#gCowSick3d)' : 'url(#gCow3d)'} stroke={S} strokeOpacity="0.82" strokeWidth="1.7" />
      <ellipse cx="-2" cy="-5" rx="5" ry="3.5" fill="#5c3d2e" />
      <ellipse cx="9" cy="-1" rx="4" ry="3" fill="#5c3d2e" />
      <ellipse cx="-3" cy="-8" rx="6" ry="2.4" fill="#fff" opacity=".55" />
      <g transform="translate(-14,-7)">
        <ellipse cx="-3" cy="-6" rx="4.5" ry="2.2" fill="url(#gCow3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.4" transform="rotate(-25 -3 -6)" />
        <ellipse cx="7" cy="-6" rx="4.5" ry="2.2" fill="url(#gCow3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.4" transform="rotate(25 7 -6)" />
        <path d="M-4,-8 Q-6,-13 -2,-12" fill="none" stroke="#e9c46a" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M7,-8 Q9,-13 5,-12" fill="none" stroke="#e9c46a" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="1.5" cy="-2" r="8.5" fill={sick ? 'url(#gCowSick3d)' : 'url(#gCow3d)'} stroke={S} strokeOpacity="0.82" strokeWidth="1.7" />
        <ellipse cx="1.5" cy="3" rx="6.5" ry="4" fill="#ffb5c2" stroke={S} strokeOpacity="0.8" strokeWidth="1.5" />
        <circle cx="-0.5" cy="3" r="1" fill={S} />
        <circle cx="3.5" cy="3" r="1" fill={S} />
        {sick ? (
          <>
            <path d="M-3,-5 L-1,-3 M-1,-5 L-3,-3" stroke={S} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M4,-5 L6,-3 M6,-5 L4,-3" stroke={S} strokeWidth="1.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="-2" cy="-4" r="1.5" fill={S} />
            <circle cx="5" cy="-4" r="1.5" fill={S} />
            <circle cx="-2.5" cy="-4.5" r="0.5" fill="#fff" />
            <circle cx="4.5" cy="-4.5" r="0.5" fill="#fff" />
          </>
        )}
      </g>
    </g>
    {sick && (
      <g transform="translate(0,-24)">
        <rect x="-9" y="-5" width="18" height="7" rx="2" fill="#fff8ec" stroke="#e63946" strokeWidth="1.5" />
        <path d="M-2,-1.5 H2 M0,-3.5 V0.5" stroke="#e63946" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    )}
  </g>
);

export const VectorTractor: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 0.85 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <ellipse cx="0" cy="14" rx="20" ry="6.5" fill="#1e120d" opacity=".25" />
    <g className="wobble" filter="url(#fAO)">
      <rect x="8" y="-17" width="3.5" height="9" rx="1.2" fill="#666" stroke={S} strokeWidth="1.5" />
      <circle cx="10" cy="-21" r="3.5" fill="#fff" opacity=".8" />
      <rect x="-8" y="-16" width="12" height="12" rx="2.5" fill="url(#gGold3d)" stroke={S} strokeOpacity="0.85" strokeWidth="1.8" />
      <rect x="-5.5" y="-13.5" width="7" height="6" rx="1" fill="#bfe9ff" stroke={S} strokeWidth="1.3" />
      <path d="M-10,-6 h22 a3,3 0 0 1 3,3 v6 H-10 z" fill="url(#gRed3d)" stroke={S} strokeOpacity="0.85" strokeWidth="1.8" />
      <line x1="-8" y1="-4" x2="10" y2="-4" stroke="#fff" strokeWidth="1.4" opacity=".45" />
      <circle cx="-7" cy="6" r="8.5" fill="#3a2f2f" stroke={S} strokeWidth="1.8" />
      <circle cx="-7" cy="6" r="3.8" fill="url(#gGold3d)" stroke={S} strokeWidth="1.4" />
      <circle cx="11" cy="8" r="5" fill="#3a2f2f" stroke={S} strokeWidth="1.8" />
      <circle cx="11" cy="8" r="2" fill="url(#gGold3d)" />
    </g>
  </g>
);

const ChibiBase: React.FC<{
  shirt: string;
  apron?: boolean;
  hair: string;
  hat?: 'chef' | 'visor' | 'straw' | 'none';
  mood?: number;
  strike?: boolean;
}> = ({ shirt, apron = false, hair, hat = 'none', mood = 80, strike = false }) => (
  <g>
    <ellipse cx="0" cy="24" rx="15" ry="5.5" fill="#1e120d" opacity=".25" />
    <g filter="url(#fAO)">
      <rect x="-6" y="14" width="4.5" height="9" rx="2" fill="#3a506b" stroke={S} strokeOpacity="0.8" strokeWidth="1.5" />
      <rect x="1.5" y="14" width="4.5" height="9" rx="2" fill="#3a506b" stroke={S} strokeOpacity="0.8" strokeWidth="1.5" />
      <path d="M-10,2 C-10,-4 10,-4 10,2 L11,16 H-11 Z" fill={shirt} stroke={S} strokeOpacity="0.82" strokeWidth="1.8" strokeLinejoin="round" />
      {apron && <path d="M-7,2 H7 L8,16 H-8 Z" fill="#fff8ec" stroke={S} strokeOpacity="0.8" strokeWidth="1.5" />}
      <circle cx="-12" cy="7" r="3.2" fill="url(#gSkin3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.4" />
      <circle cx="12" cy="7" r="3.2" fill="url(#gSkin3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.4" />
      <circle cx="0" cy="-11" r="13.5" fill="url(#gSkin3d)" stroke={S} strokeOpacity="0.82" strokeWidth="1.8" />
      <circle cx="-13.5" cy="-10" r="3" fill="url(#gSkin3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.4" />
      <circle cx="13.5" cy="-10" r="3" fill="url(#gSkin3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.4" />
      <path d="M-13,-13 C-13,-26 13,-26 13,-13 C8,-18 -8,-18 -13,-13 Z" fill={hair} stroke={S} strokeOpacity="0.82" strokeWidth="1.6" />
      <ellipse cx="-4.5" cy="-18" rx="4" ry="1.8" fill="#fff" opacity=".25" />
      <ellipse cx="-7.5" cy="-7.5" rx="2.6" ry="1.5" fill="#ff8fa3" opacity=".65" />
      <ellipse cx="7.5" cy="-7.5" rx="2.6" ry="1.5" fill="#ff8fa3" opacity=".65" />
      <circle cx="-4.5" cy="-10.5" r="2" fill={S} />
      <circle cx="4.5" cy="-10.5" r="2" fill={S} />
      <circle cx="-5.2" cy="-11.3" r="0.7" fill="#fff" />
      <circle cx="3.8" cy="-11.3" r="0.7" fill="#fff" />
      {strike || mood < 30 ? (
        <path d="M-4,-4 Q0,-7 4,-4" fill="none" stroke={S} strokeWidth="1.8" strokeLinecap="round" />
      ) : mood < 55 ? (
        <line x1="-3.5" y1="-5" x2="3.5" y2="-5" stroke={S} strokeWidth="1.8" strokeLinecap="round" />
      ) : (
        <path d="M-4,-6 Q0,-2 4,-6" fill="none" stroke={S} strokeWidth="1.8" strokeLinecap="round" />
      )}
      {hat === 'chef' && (
        <g>
          <path d="M-10,-22 C-14,-34 14,-34 10,-22 Z" fill="url(#gCow3d)" stroke={S} strokeOpacity="0.82" strokeWidth="1.6" />
          <rect x="-10" y="-23" width="20" height="5" rx="2" fill="#fff8ec" stroke={S} strokeOpacity="0.82" strokeWidth="1.6" />
        </g>
      )}
      {hat === 'visor' && (
        <g>
          <path d="M-11,-19 C-11,-27 11,-27 11,-19 Z" fill="url(#gRed3d)" stroke={S} strokeOpacity="0.82" strokeWidth="1.6" />
          <path d="M-12,-19 H14 L10,-15 H-10 Z" fill="url(#gGold3d)" stroke={S} strokeOpacity="0.82" strokeWidth="1.4" />
        </g>
      )}
      {hat === 'straw' && (
        <g>
          <ellipse cx="0" cy="-21" rx="17" ry="4.5" fill="url(#gGold3d)" stroke={S} strokeOpacity="0.82" strokeWidth="1.6" />
          <path d="M-9,-21 C-9,-30 9,-30 9,-21 Z" fill="url(#gGold3d)" stroke={S} strokeOpacity="0.82" strokeWidth="1.6" />
          <rect x="-9" y="-23" width="18" height="3" fill="url(#gRed3d)" />
        </g>
      )}
    </g>
    {strike && (
      <g transform="translate(17,-14)" className="strike">
        <line x1="0" y1="0" x2="0" y2="20" stroke="#8b5a2b" strokeWidth="2.5" />
        <rect x="-10" y="-12" width="20" height="14" rx="2" fill="#fff8ec" stroke="#e63946" strokeWidth="2" />
        <text x="0" y="-2" textAnchor="middle" fontSize="9" fontWeight="900" fill="#e63946">GREV</text>
      </g>
    )}
  </g>
);

export const ChibiFarmer: React.FC<{ x: number; y: number; alert?: boolean; scale?: number }> = ({
  x, y, alert = false, scale = 1.15,
}) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <ChibiBase shirt="#ff9f43" apron hair="#6b3e26" hat="straw" mood={alert ? 25 : 85} />
    {alert && (
      <g transform="translate(18,-28)" className="wobble">
        <circle cx="0" cy="0" r="9.5" fill="#ff1744" stroke="#fff" strokeWidth="2" />
        <text x="0" y="4" textAnchor="middle" fontSize="13" fontWeight="900" fill="#fff">!</text>
      </g>
    )}
  </g>
);

export const ChibiCook: React.FC<{
  x: number; y: number; morale: number; strike: boolean; scale?: number;
}> = ({ x, y, morale, strike, scale = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <ChibiBase shirt="url(#gRed3d)" apron hair="#4a2c2a" hat="chef" mood={morale} strike={strike} />
  </g>
);

export const ChibiCashier: React.FC<{
  x: number; y: number; morale: number; strike: boolean; scale?: number;
}> = ({ x, y, morale, strike, scale = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <ChibiBase shirt="url(#gRed3d)" apron hair="#5c3d2e" hat="visor" mood={morale} strike={strike} />
  </g>
);

const SHIRTS = ['#3a8dde', '#6ab04c', '#ff9f43', '#9b5de5', '#f15bb5', '#00bbf9'];
const HAIRS = ['#4a2c2a', '#d4a373', '#2b2d42', '#e07a5f', '#8d5524', '#ffd166'];

export const ChibiCustomer: React.FC<{
  x: number; y: number; seed: number; patience: number; first?: boolean; scale?: number;
}> = ({ x, y, seed, patience, first = false, scale = 0.92 }) => {
  const idx = Math.floor(seed * 6) % 6;
  const mood = patience > 10 ? 80 : patience > 5 ? 45 : 15;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <ChibiBase shirt={SHIRTS[idx]} hair={HAIRS[(idx + 2) % 6]} mood={mood} />
      {first && (
        <g transform="translate(18,-36)" filter="url(#fAO)">
          <ellipse cx="0" cy="0" rx="15" ry="12" fill="#fff8ec" stroke={S} strokeWidth="1.6" />
          <circle cx="-9" cy="11" r="3" fill="#fff8ec" stroke={S} strokeWidth="1.2" />
          <VectorBurger x={0} y={0} scale={0.55} />
        </g>
      )}
    </g>
  );
};

export const ChibiExec: React.FC<{
  x: number; y: number; shirt?: string; hair?: string; scale?: number;
}> = ({ x, y, shirt = '#2b2d42', hair = '#4a2c2a', scale = 0.95 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <ChibiBase shirt={shirt} hair={hair} mood={78} />
  </g>
);

export const VectorPineCluster: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <ellipse cx="-12" cy="8" rx="17" ry="7.5" fill="#1e120d" opacity=".24" />
    <ellipse cx="14" cy="10" rx="16" ry="6.5" fill="#1e120d" opacity=".24" />
    <g filter="url(#fAO)">
      <rect x="-15" y="-2" width="6" height="10" fill="url(#gWood3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.4" />
      <polygon points="-12,-34 -27,-8 3,-8" fill="url(#gLeaf3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points="-12,-45 -23,-21 -1,-21" fill="url(#gLeaf3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="11" y="-1" width="6" height="11" fill="url(#gWood3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.4" />
      <circle cx="14" cy="-14" r="13" fill="url(#gLeaf3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.6" />
      <circle cx="8" cy="-19" r="9" fill="url(#gLeaf3d)" stroke={S} strokeOpacity="0.8" strokeWidth="1.4" />
      <circle cx="20" cy="-17" r="8" fill="#8be05a" stroke={S} strokeOpacity="0.8" strokeWidth="1.4" />
    </g>
  </g>
);

export const VectorWildflowerPark: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx="0" cy="4" rx="18" ry="6" fill="#1e120d" opacity=".2" />
    <rect x="-14" y="-8" width="28" height="8" rx="2.5" fill="url(#gWood3d)" stroke={S} strokeWidth="1.5" filter="url(#fAO)" />
    <line x1="-11" y1="0" x2="-11" y2="5" stroke={S} strokeWidth="2" />
    <line x1="11" y1="0" x2="11" y2="5" stroke={S} strokeWidth="2" />
    {[
      { dx: -26, dy: 4, c: '#ffd166' },
      { dx: 24, dy: 2, c: '#ff8ad8' },
      { dx: -16, dy: 14, c: '#fff8ec' },
      { dx: 16, dy: 12, c: '#ffd166' },
    ].map((f, i) => (
      <g key={i} transform={`translate(${f.dx},${f.dy})`}>
        <circle cx="0" cy="0" r="4.5" fill={f.c} stroke={S} strokeWidth="1.2" />
        <circle cx="0" cy="0" r="1.8" fill="#e63946" />
      </g>
    ))}
  </g>
);

export const VectorVillageHut: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx="0" cy="11" rx="19" ry="7.5" fill="#1e120d" opacity=".25" />
    <g filter="url(#fAO)">
      <rect x="-13" y="-6" width="26" height="16" rx="2" fill="#e9d8a6" stroke={S} strokeOpacity="0.8" strokeWidth="1.6" />
      <rect x="-4" y="1" width="8" height="9" rx="1" fill="#6b3e26" stroke={S} strokeWidth="1.3" />
      <polygon points="0,-23 -18,-5 18,-5" fill="url(#gWood3d)" stroke={S} strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
    </g>
  </g>
);

export const VectorVillageHouse: React.FC<{ x: number; y: number; roof?: string; scale?: number }> = ({
  x, y, roof = '#e63946', scale = 1,
}) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <ellipse cx="0" cy="17" rx="25" ry="9" fill="#1e120d" opacity=".25" />
    <g filter="url(#fAO)">
      <IsoBox x={0} y={-8} dx1={18} dy1={9} dx2={-18} dy2={9} h={16} top="#fff8ec" left="#f3e5cc" right="#dec9a8" strokeWidth={1.6} />
      <rect x="7" y="-22" width="5" height="9" fill="#b35c3e" stroke={S} strokeWidth="1.3" />
      <polygon points="0,-25 22,-7 0,4 -22,-7" fill={roof} stroke={S} strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
      <polyline points="-20,-7 0,-23 20,-7" fill="none" stroke="#fff" strokeWidth="1.5" opacity=".4" />
      <rect x="-11" y="2" width="6" height="8" fill="#6b3e26" stroke={S} strokeWidth="1.2" />
      <rect x="6" y="1" width="6" height="5" fill="#bfe9ff" stroke={S} strokeWidth="1.2" />
    </g>
  </g>
);
