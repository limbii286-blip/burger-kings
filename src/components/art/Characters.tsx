import React from 'react';
import { VectorBurger } from './Sprites';

interface PersonProps {
  shirt: string;
  shirtShade: string;
  pants?: string;
  apron?: boolean;
  tie?: string;
  hair: string;
  hairEdge: string;
  hairStyle?: 'round' | 'bob' | 'spiky' | 'mohawk' | 'bald';
  hat?: 'chef' | 'visor' | 'none';
  mood?: number;
  strike?: boolean;
  glasses?: boolean;
  sitting?: boolean;
  anim?: 'idle' | 'cook' | 'serve' | 'walk' | 'present';
}

const SKIN = '#F7CFA8';
const SKIN_SHADE = '#E3AE82';
const SKIN_LINE = '#9E6342';

/**
 * Cel-Shaded Organic Bézier Character System:
 * - Warm material-matched colored linework (no harsh black outlines)
 * - 2-tone cel shading, hair shine, expressive oval eyes with catchlights, nose & brow expressions
 * - Rigged animated arms & legs for cooking, serving, walking, and presenting
 */
const CelPerson: React.FC<PersonProps> = ({
  shirt,
  shirtShade,
  pants = '#3B4856',
  apron = false,
  tie,
  hair,
  hairEdge,
  hairStyle = 'round',
  hat = 'none',
  mood = 80,
  strike = false,
  glasses = false,
  sitting = false,
  anim = 'idle',
}) => {
  const walk = anim === 'walk';
  const armClass =
    anim === 'cook' ? 'arm-cook'
      : anim === 'serve' ? 'arm-serve'
        : anim === 'present' ? 'arm-present'
          : '';

  return (
    <g>
      {!sitting && <ellipse cx="0" cy="26" rx="13" ry="4.5" fill="#1F120E" opacity="0.18" />}

      {/* Sculpted legs & shoes */}
      {!sitting && (
        <g>
          <g className={walk ? 'leg-l' : ''}>
            <path d="M-7,11 C-7.5,16 -7,20 -6.5,23 L-2,23 C-1.5,19 -1.5,15 -2,11 Z" fill={pants} stroke="#242E38" strokeWidth="1.2" />
            <ellipse cx="-4.5" cy="24" rx="4.2" ry="2.2" fill="#2A201D" />
          </g>
          <g className={walk ? 'leg-r' : ''}>
            <path d="M2,11 C1.5,15 1.5,19 2,23 L6.5,23 C7,20 7.5,16 7,11 Z" fill={pants} stroke="#242E38" strokeWidth="1.2" />
            <ellipse cx="4.5" cy="24" rx="4.2" ry="2.2" fill="#2A201D" />
          </g>
        </g>
      )}

      <g className={anim === 'idle' ? 'anim-idle' : ''}>
        {/* Back arm */}
        <path d="M-8,-2 C-12,1 -14,5 -12,8" fill="none" stroke={shirtShade} strokeWidth="5.2" strokeLinecap="round" />
        <circle cx="-12" cy="8.5" r="2.7" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.1" />

        {/* Cel-shaded torso */}
        <path
          d="M-9,-4 C-9,-7 9,-7 9,-4 C10.5,2 11,8 10,12 C4,13.5 -4,13.5 -10,12 C-11,8 -10.5,2 -9,-4 Z"
          fill={shirt}
          stroke={shirtShade}
          strokeWidth="1.4"
        />
        {/* Right-side cel shadow on torso */}
        <path d="M3,-5 C6,-5 9,-4 9,-4 C10.5,2 11,8 10,12 C7,12.8 4,13 2,13 C4,7 4,1 3,-5 Z" fill={shirtShade} opacity="0.42" />
        {/* Collar */}
        <path d="M-4.5,-6 L0,-2.5 L4.5,-6" fill="#FFF8EC" stroke={shirtShade} strokeWidth="1.1" strokeLinejoin="round" />
        {tie && <path d="M-1.3,-3 L1.3,-3 L2.1,5 L0,8.5 L-2.1,5 Z" fill={tie} />}
        {apron && (
          <g>
            <path d="M-7,-3 L7,-3 C8.5,3 9.5,8 9,12.5 C3,13.5 -3,13.5 -9,12.5 C-9.5,8 -8.5,3 -7,-3 Z" fill="#FFFDF8" stroke="#D8CEBE" strokeWidth="1.2" />
            <path d="M3,-3 L7,-3 C8.5,3 9.5,8 9,12.5 L4,13 Z" fill="#EFE7D6" opacity="0.7" />
          </g>
        )}

        {/* Front rigged arm */}
        <g className={armClass} style={{ transformOrigin: '9px -1px' }}>
          <path d="M8.5,-2 C12.5,1 14.5,5 12.5,8" fill="none" stroke={shirt} strokeWidth="5.2" strokeLinecap="round" />
          <circle cx="12.5" cy="8.5" r="2.7" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.1" />
          {anim === 'cook' && (
            <g transform="translate(13.5,6) rotate(22)">
              <line x1="0" y1="3" x2="0" y2="-7" stroke="#5C3D2E" strokeWidth="2" strokeLinecap="round" />
              <rect x="-3" y="-11" width="6" height="4.5" rx="1" fill="#C4CCD4" stroke="#6E7882" strokeWidth="1" />
            </g>
          )}
        </g>

        {/* Neck & shadow */}
        <rect x="-2.8" y="-9.5" width="5.6" height="5" fill={SKIN_SHADE} />

        {/* Ears */}
        <circle cx="-13" cy="-14.5" r="3" fill={SKIN_SHADE} stroke={SKIN_LINE} strokeWidth="1.1" />
        <circle cx="13" cy="-14.5" r="3" fill={SKIN_SHADE} stroke={SKIN_LINE} strokeWidth="1.1" />

        {/* Organic curved head */}
        <path
          d="M-12.5,-17 C-12.5,-28 12.5,-28 12.5,-17 C12.5,-9.5 7,-5.5 0,-5.5 C-7,-5.5 -12.5,-9.5 -12.5,-17 Z"
          fill={SKIN}
          stroke={SKIN_LINE}
          strokeWidth="1.4"
        />
        {/* Soft cheek/jaw cel shadow */}
        <path d="M6,-24 C10,-22 12,-19 12,-16 C12,-10 7,-6.2 1,-6 C6,-8 8,-14 6,-24 Z" fill={SKIN_SHADE} opacity="0.55" />

        {/* Hair with highlight streak */}
        {hairStyle === 'round' && (
          <g>
            <path d="M-12.8,-17 C-13,-29 13,-29 12.8,-17 C7,-22 -7,-22 -12.8,-17 Z" fill={hair} stroke={hairEdge} strokeWidth="1.3" />
            <path d="M-7,-24 Q-2,-26 4,-24" fill="none" stroke="#FFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.28" />
          </g>
        )}
        {hairStyle === 'bob' && (
          <g>
            <path d="M-13.5,-10 C-14.5,-29 14.5,-29 13.5,-10 L10.5,-7 C9,-19 -9,-19 -10.5,-7 Z" fill={hair} stroke={hairEdge} strokeWidth="1.3" />
            <path d="M-7,-24 Q-1,-26 5,-24" fill="none" stroke="#FFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.28" />
          </g>
        )}
        {hairStyle === 'spiky' && (
          <path d="M-12,-18 L-14,-27 L-7,-24 L-2,-31 L3,-25 L9,-30 L11,-22 L15,-24 L12,-18 Z" fill={hair} stroke={hairEdge} strokeWidth="1.3" strokeLinejoin="round" />
        )}
        {hairStyle === 'mohawk' && (
          <path d="M-4,-23 L-6,-34 L0,-28 L5,-34 L4,-23 Z" fill={hair} stroke={hairEdge} strokeWidth="1.3" strokeLinejoin="round" />
        )}
        {hairStyle === 'bald' && (
          <path d="M-12.5,-15 C-12.5,-20 -9,-22 -7,-19 Z M12.5,-15 C12.5,-20 9,-22 7,-19 Z" fill={hair} />
        )}

        {/* Rosy cheeks */}
        <ellipse cx="-7.5" cy="-11.5" rx="2.3" ry="1.2" fill="#FF8FA3" opacity="0.52" />
        <ellipse cx="7.5" cy="-11.5" rx="2.3" ry="1.2" fill="#FF8FA3" opacity="0.52" />

        {/* Expressive oval eyes with catchlights + brows */}
        <ellipse cx="-4.3" cy="-14.8" rx="1.9" ry="2.2" fill="#231917" />
        <circle cx="-4.9" cy="-15.5" r="0.65" fill="#FFF" />
        <ellipse cx="4.3" cy="-14.8" rx="1.9" ry="2.2" fill="#231917" />
        <circle cx="3.7" cy="-15.5" r="0.65" fill="#FFF" />
        {/* Cute nose curve */}
        <path d="M-0.8,-12.2 Q0.6,-11.5 -0.4,-10.8" fill="none" stroke={SKIN_LINE} strokeWidth="1.1" strokeLinecap="round" />

        {strike || mood < 30 ? (
          <g stroke={hairEdge} strokeWidth="1.5" strokeLinecap="round">
            <line x1="-6.8" y1="-19" x2="-2.2" y2="-17.5" />
            <line x1="6.8" y1="-19" x2="2.2" y2="-17.5" />
          </g>
        ) : (
          <g stroke={hairEdge} strokeWidth="1.3" strokeLinecap="round" fill="none">
            <path d="M-6.6,-18.2 Q-4.3,-19.8 -2.2,-18.2" />
            <path d="M2.2,-18.2 Q4.3,-19.8 6.6,-18.2" />
          </g>
        )}

        {glasses && (
          <g stroke="#2980B9" strokeWidth="1.5" fill="none">
            <rect x="-7.4" y="-17.4" width="5.8" height="4.8" rx="1.2" />
            <rect x="1.6" y="-17.4" width="5.8" height="4.8" rx="1.2" />
            <line x1="-1.6" y1="-15" x2="1.6" y2="-15" />
          </g>
        )}

        {/* Mouth */}
        {strike || mood < 30 ? (
          <path d="M-3.8,-7.8 Q0,-10.8 3.8,-7.8" fill="none" stroke={SKIN_LINE} strokeWidth="1.6" strokeLinecap="round" />
        ) : mood < 55 ? (
          <line x1="-3.5" y1="-9" x2="3.5" y2="-9" stroke={SKIN_LINE} strokeWidth="1.6" strokeLinecap="round" />
        ) : (
          <path d="M-4,-9.5 Q0,-6 4,-9.5" fill="none" stroke={SKIN_LINE} strokeWidth="1.7" strokeLinecap="round" />
        )}

        {/* Hats */}
        {hat === 'chef' && (
          <g>
            <path d="M-10,-23 C-14,-35 14,-35 10,-23 Z" fill="#FFFDF8" stroke="#C9BFA9" strokeWidth="1.4" />
            <rect x="-10" y="-25" width="20" height="4.5" rx="1.5" fill="#F4EFE4" stroke="#C9BFA9" strokeWidth="1.2" />
          </g>
        )}
        {hat === 'visor' && (
          <g>
            <path d="M-11,-22 C-11,-29 11,-29 11,-22 Z" fill="#D92B2B" stroke="#8C1818" strokeWidth="1.3" />
            <path d="M-12,-22 H13 L9,-18.5 H-9 Z" fill="#FFD166" stroke="#B88414" strokeWidth="1.1" />
          </g>
        )}
      </g>

      {strike && (
        <g transform="translate(17,-16)" className="strike">
          <line x1="0" y1="0" x2="0" y2="20" stroke="#7A5230" strokeWidth="2.2" />
          <rect x="-11" y="-11" width="22" height="13" rx="2" fill="#FFF8EC" stroke="#D92626" strokeWidth="1.8" />
          <text x="0" y="-2" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#D92626">GREV</text>
        </g>
      )}
    </g>
  );
};

export const FarmerCharacter: React.FC<{ x: number; y: number; alert?: boolean; scale?: number }> = ({
  x, y, alert = false, scale = 1.08,
}) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <CelPerson shirt="#F07830" shirtShade="#B85314" pants="#5C3D2E" apron hair="#6E3E22" hairEdge="#422311" mood={alert ? 20 : 85} />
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
    <CelPerson shirt="#FFFFFF" shirtShade="#CFD6DC" pants="#283038" tie="#D92B2B" hair="#2C221E" hairEdge="#140E0C" mood={85} anim="walk" />
  </g>
);

export const CookCharacter: React.FC<{
  x: number; y: number; morale: number; strike: boolean; active?: boolean; scale?: number;
}> = ({ x, y, morale, strike, active = false, scale = 0.96 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <CelPerson
      shirt="#E8622E"
      shirtShade="#AD3E14"
      pants="#323840"
      apron
      hair="#543322"
      hairEdge="#301A0F"
      hat="chef"
      mood={morale}
      strike={strike}
      anim={active && !strike ? 'cook' : 'idle'}
    />
  </g>
);

export const CashierCharacter: React.FC<{
  x: number; y: number; morale: number; strike: boolean; active?: boolean; scale?: number;
}> = ({ x, y, morale, strike, active = false, scale = 0.96 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <CelPerson
      shirt="#DF3232"
      shirtShade="#991B1B"
      pants="#2B3038"
      apron
      hair="#4A2C2A"
      hairEdge="#261412"
      hat="visor"
      mood={morale}
      strike={strike}
      anim={active && !strike ? 'serve' : 'idle'}
    />
  </g>
);

const C_SHIRTS: [string, string][] = [
  ['#4292E3', '#2864A8'],
  ['#58A642', '#377326'],
  ['#F08A3E', '#BA5E1B'],
  ['#8561C9', '#5A3A99'],
  ['#E05575', '#A32D48'],
  ['#4B84A6', '#2B5875'],
];
const C_HAIRS: [string, string][] = [
  ['#543322', '#301A0F'],
  ['#D4A373', '#966A40'],
  ['#2B2D42', '#141524'],
  ['#A6552E', '#6B3116'],
  ['#6B3E26', '#3B2012'],
  ['#E9C46A', '#AE8A34'],
];
const C_STYLES: ('round' | 'bob' | 'spiky')[] = ['round', 'bob', 'spiky', 'bob', 'round', 'spiky'];

export const CustomerCharacter: React.FC<{
  x: number; y: number; seed: number; patience: number; first?: boolean; scale?: number;
}> = ({ x, y, seed, patience, first = false, scale = 0.92 }) => {
  const idx = Math.floor(seed * 6) % 6;
  const mood = patience > 10 ? 80 : patience > 5 ? 45 : 15;
  const [sh, shE] = C_SHIRTS[idx];
  const [hr, hrE] = C_HAIRS[(idx + 2) % 6];
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <CelPerson shirt={sh} shirtShade={shE} hair={hr} hairEdge={hrE} hairStyle={C_STYLES[idx]} mood={mood} glasses={idx === 3} />
      {first && (
        <g transform="translate(18,-36)">
          <ellipse cx="0" cy="0" rx="15" ry="11" fill="#FFF8EC" stroke="#8C6B4F" strokeWidth="1.4" />
          <circle cx="-8" cy="10" r="2.6" fill="#FFF8EC" stroke="#8C6B4F" strokeWidth="1.1" />
          <VectorBurger x={0} y={0} scale={0.55} />
        </g>
      )}
    </g>
  );
};

export const BoardExecutive: React.FC<{
  x: number; y: number; hair?: string; hairStyle?: 'round' | 'bald'; sitting?: boolean; present?: boolean; scale?: number;
}> = ({ x, y, hair = '#6B6F75', hairStyle = 'round', sitting = true, present = false, scale = 0.92 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <CelPerson
      shirt="#6A727A"
      shirtShade="#464D54"
      pants="#3E444A"
      tie="#2B2D42"
      hair={hair}
      hairEdge="#383B40"
      hairStyle={hairStyle}
      mood={78}
      sitting={sitting}
      anim={present ? 'present' : 'idle'}
    />
  </g>
);

export const MarketingCreative: React.FC<{
  x: number; y: number; variant: 'green' | 'pink' | 'mohawk'; scale?: number;
}> = ({ x, y, variant, scale = 0.95 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    {variant === 'green' && (
      <CelPerson shirt="#32363B" shirtShade="#1C1E22" pants="#355C7D" hair="#2E962E" hairEdge="#1B5C1B" hairStyle="spiky" mood={82} />
    )}
    {variant === 'pink' && (
      <CelPerson shirt="#ED74B4" shirtShade="#B84480" pants="#3A66B0" tie="#C94B8E" hair="#C98A4B" hairEdge="#875828" hairStyle="bob" mood={86} />
    )}
    {variant === 'mohawk' && (
      <CelPerson shirt="#F5CC4E" shirtShade="#BF9824" pants="#3A66B0" hair="#E02E2E" hairEdge="#941616" hairStyle="mohawk" mood={84} />
    )}
  </g>
);

export const PROfficer: React.FC<{
  x: number; y: number; variant: 'glasses' | 'suit'; scale?: number;
}> = ({ x, y, variant, scale = 0.95 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    {variant === 'glasses' ? (
      <CelPerson shirt="#C43030" shirtShade="#851A1A" pants="#2B2D42" hair="#F2C94C" hairEdge="#AE8A24" hairStyle="bob" glasses mood={80} sitting />
    ) : (
      <CelPerson shirt="#6A727A" shirtShade="#464D54" pants="#3E444A" tie="#222" hair="#2C221E" hairEdge="#140E0C" mood={82} sitting />
    )}
  </g>
);
