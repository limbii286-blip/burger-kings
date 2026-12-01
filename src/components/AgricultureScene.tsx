import type { FarmTile } from '../game/types';
import { isSel, type SceneProps } from './shared';
import { CowSprite, TractorSprite } from './art/Animals';

const W = 194, H = 97;
const cx = (t: FarmTile) => 430 + (t.col - t.row) * (W / 2);
const cy = (t: FarmTile) => 122 + (t.col + t.row) * (H / 2);
const diamond = (x: number, y: number, k = 1) =>
  `${x},${y - (H / 2) * k} ${x + (W / 2) * k},${y} ${x},${y + (H / 2) * k} ${x - (W / 2) * k},${y}`;

// Pasture herd offsets (3, 5, or 8 cows) sorted top-to-bottom
const HERDS: Record<number, [number, number][]> = {
  1: [[-24, -6], [22, -4], [-2, 12]],
  2: [[-30, -8], [16, -10], [-4, 2], [32, 4], [-24, 15]],
  3: [[-34, -10], [8, -14], [36, -4], [-12, -2], [18, 4], [-36, 10], [-4, 16], [28, 16]],
};

// Soy plant spots across the diagonal field
const SOY_SPOTS: [number, number][] = [
  [-36, -4], [-14, -14], [10, -22],
  [-18, 4], [4, -5], [26, -12],
  [2, 12], [24, 4], [42, -3],
  [-30, 10], [18, 16],
];

const RainforestCluster = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-26,-8 L-20,-8 L-21,16 L-25,16 Z" fill="#6E5233" />
    <path d="M-6,-12 L1,-12 L0,16 L-5,16 Z" fill="#5C4226" />
    <path d="M16,-6 L22,-6 L21,16 L17,16 Z" fill="#6E5233" />
    <circle cx="-22" cy="-16" r="18" fill="#4E732D" />
    <circle cx="18" cy="-14" r="17" fill="#486B2B" />
    <circle cx="0" cy="-24" r="21" fill="#5F8737" />
    <circle cx="-14" cy="-26" r="14" fill="#6B943F" />
    <circle cx="12" cy="-26" r="13" fill="#78A144" />
  </g>
);

const StiltedHut = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx="0" cy="14" rx="22" ry="8" fill="#6E6544" opacity="0.55" />
    <path d="M-12,2 L-9,2 L-10,14 L-12,14 Z" fill="#6B4C2A" />
    <path d="M9,2 L12,2 L11,14 L9,14 Z" fill="#6B4C2A" />
    <polygon points="-16,0 0,-6 16,0 0,6" fill="#8B6339" />
    <polygon points="-11,-9 0,-13 11,-9 11,1 0,5 -11,1" fill="#7D5E3C" />
    <path d="M0,-28 Q-12,-18 -22,-8 Q0,-3 22,-8 Q12,-18 0,-28 Z" fill="#C9BC82" />
    <path d="M0,-28 Q12,-18 22,-8 Q11,-5 0,-5 Z" fill="#B2A56B" />
  </g>
);

const Furrows = ({ x, y, clipId }: { x: number; y: number; clipId: string }) => (
  <g clipPath={`url(#${clipId})`}>
    {[-36, -24, -12, 0, 12, 24, 36].map(o => (
      <path
        key={o}
        d={`M${x - 86 + o * 0.6},${y + o * 0.6 - 24} Q${x + o * 0.2},${y + o * 0.6} ${x + 86 + o * 0.6},${y + o * 0.6 + 24}`}
        fill="none"
        stroke="#584F20"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    ))}
  </g>
);

export function AgricultureScene({ s, sel, setSel }: SceneProps) {
  const tiles = [...s.tiles].sort((a, b) => a.row + a.col - (b.row + b.col));
  const p = s.monthProgress;

  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <defs>
        {tiles.map(t => (
          <clipPath key={t.id} id={`tileClip${t.id}`}>
            <polygon points={diamond(cx(t), cy(t), 0.94)} />
          </clipPath>
        ))}
      </defs>

      {/* Full-bleed continuous meadow */}
      <rect width="1000" height="570" fill="#85B84E" />
      <path d="M380,370 Q480,320 620,350 Q690,390 560,425 Q410,430 380,370 Z" fill="#7BAE46" />
      <path d="M240,440 Q350,400 470,435 Q490,480 350,490 Q240,480 240,440 Z" fill="#90C258" />
      <path d="M590,415 Q680,385 760,415 Q770,455 670,460 Q580,450 590,415 Z" fill="#7BAE46" />

      {/* Dense upper-right rainforest */}
      <g pointerEvents="none">
        <polygon points="220,0 1000,0 1000,360 790,260" fill="#5D8436" />
        {[
          [280, 26], [350, 20], [420, 32], [490, 18], [560, 28], [630, 16], [700, 30], [770, 20], [840, 28], [910, 18], [970, 32],
          [380, 62], [460, 56], [535, 68], [610, 54], [685, 66], [760, 58], [835, 70], [910, 56], [975, 72],
          [510, 102], [590, 96], [670, 108], [750, 100], [825, 114], [900, 102], [965, 116],
          [680, 148], [760, 145], [840, 156], [920, 148], [975, 162],
          [820, 205], [895, 198], [965, 212], [875, 258], [950, 255], [935, 310],
        ].map(([tx, ty], idx) => (
          <RainforestCluster key={idx} x={tx} y={ty} s={0.9 + (idx % 3) * 0.12} />
        ))}
      </g>

      {/* Bottom-right beach & ocean */}
      <path d="M680,570 Q810,455 1000,365 V570 Z" fill="#F2E09C" />
      <path d="M750,570 Q860,478 1000,404 V570 Z" fill="#FFFDF5" />
      <path d="M775,570 Q875,490 1000,420 V570 Z" fill="#4B8EC2" />

      {/* Yeşilköy Colonial Town (Upper-Left) */}
      <g className="hot" onClick={() => setSel({ k: 'town' })}>
        <polygon points="0,0 245,0 245,65 110,165 0,220" fill="#BFC2C4" />
        <g transform="translate(155,20)">
          <polygon points="-32,12 18,-12 42,2 -8,26" fill="#C46A34" />
          <polygon points="-8,26 42,2 42,26 -8,50" fill="#F7F0DC" />
          <polygon points="-32,12 -8,26 -8,50 -32,36" fill="#E3D9C1" />
          <path d="M4,34 V26 A3,3 0 0 1 10,26 V34 Z" fill="#4C566A" />
          <path d="M18,27 V19 A3,3 0 0 1 24,19 V27 Z" fill="#4C566A" />
        </g>
        <g transform="translate(65,68)">
          <polygon points="-26,-42 -6,-42 -6,30 -26,30" fill="#A6C8E0" />
          <polygon points="-6,-42 6,-42 6,30 -6,30" fill="#F7F0DC" />
          <path d="M-25,-42 Q-16,-56 -7,-42 Z" fill="#E8D89E" />
          <line x1="-16" y1="-54" x2="-16" y2="-49" stroke="#C46A34" strokeWidth="2" />
          <polygon points="10,-28 30,-28 30,46 10,46" fill="#A6C8E0" />
          <polygon points="30,-28 42,-28 42,46 30,46" fill="#F7F0DC" />
          <path d="M11,-28 Q20,-42 29,-28 Z" fill="#E8D89E" />
          <polygon points="-14,14 24,34 24,62 -14,42" fill="#E3D9C1" />
          <polygon points="24,34 52,20 52,48 24,62" fill="#F7F0DC" />
          <polygon points="24,34 52,20 34,6 6,20" fill="#C46A34" />
          <path d="M4,49 V38 A4,4 0 0 1 12,38 V49 Z" fill="#4C566A" />
        </g>
        {isSel(sel, { k: 'town' }) && (
          <polygon points="4,4 240,4 110,162 4,214" fill="#9AE8FF" fillOpacity="0.28" stroke="#9AE8FF" strokeWidth="3.5" />
        )}
      </g>

      {/* 4x4 Isometric Grid */}
      {tiles.map(t => {
        const x = cx(t), y = cy(t);
        const selected = isSel(sel, { k: 'tile', id: t.id });
        const harvesting = t.kind === 'soy' && p >= 0.8;
        const h = harvesting ? (p - 0.8) / 0.2 : 0;

        return (
          <g key={t.id} className="hot" onClick={() => setSel({ k: 'tile', id: t.id })}>
            {t.kind === 'empty' && <polygon points={diamond(x, y)} fill="#85B84E" fillOpacity="0.01" />}

            {t.kind === 'soy' && (
              <g>
                <polygon points={diamond(x, y, 0.96)} fill="#6D632B" />
                <Furrows x={x} y={y} clipId={`tileClip${t.id}`} />
                {/* 4-stage monthly crop lifecycle */}
                {SOY_SPOTS.map(([dx, dy], idx) => {
                  const cut = harvesting && dx < -38 + h * 84;
                  if (cut) {
                    return <line key={idx} x1={x + dx - 3} y1={y + dy} x2={x + dx + 3} y2={y + dy - 2} stroke="#B8A348" strokeWidth="2" />;
                  }
                  const stageScale = p < 0.22 ? 0.45 : p < 0.58 ? 0.82 : 1.12;
                  const c1 = t.gmo ? '#C4F042' : p >= 0.58 ? '#9EC23E' : '#7AB844';
                  const c2 = t.gmo ? '#FFE066' : p >= 0.58 ? '#D4B83C' : '#93D156';
                  return (
                    <g key={idx} transform={`translate(${x + dx},${y + dy}) scale(${stageScale})`}>
                      <ellipse cx="-4" cy="-2" rx="5.5" ry="2.6" fill={c1} transform="rotate(-18 -4 -2)" />
                      <ellipse cx="4" cy="-2" rx="5.5" ry="2.6" fill={c2} transform="rotate(18 4 -2)" />
                    </g>
                  );
                })}
                {/* Tractor ONLY drives across field during harvest phase (0.80..1.00) */}
                {harvesting && <TractorSprite x={x - 40 + h * 80} y={y - 16 + h * 34} scale={0.85} />}
              </g>
            )}

            {t.kind === 'pasture' && (
              <g>
                <polygon points={diamond(x, y, 0.96)} fill="#7FB548" />
                <polyline points={`${x - 76},${y} ${x},${y - 38} ${x + 76},${y}`} fill="none" stroke="#8C673E" strokeWidth="3" strokeLinejoin="round" />
                {(HERDS[t.density] || HERDS[1]).map(([ox, oy], i) => (
                  <CowSprite key={i} x={x + ox} y={y + oy} scale={0.68} flip={i % 2 === 1} />
                ))}
              </g>
            )}

            {t.kind === 'forest' && (
              <g>
                <polygon points={diamond(x, y)} fill="#73A341" fillOpacity="0.45" />
                <RainforestCluster x={x - 18} y={y + 2} s={0.9} />
                <RainforestCluster x={x + 20} y={y - 4} s={0.95} />
              </g>
            )}

            {t.kind === 'park' && (
              <g>
                <polygon points={diamond(x, y)} fill="#7EB248" fillOpacity="0.4" />
                <StiltedHut x={x - 16} y={y + 4} />
                <StiltedHut x={x + 22} y={y - 8} />
              </g>
            )}

            {t.kind === 'village_locked' && (
              <g>
                <polygon points={diamond(x, y, 0.96)} fill="#6D632B" />
                <Furrows x={x} y={y} clipId={`tileClip${t.id}`} />
              </g>
            )}

            {t.kind === 'barren' && (
              <g>
                <polygon points={diamond(x, y, 0.96)} fill="#C8B07A" />
                <path d={`M${x - 24},${y - 4} l16,7 l12,-5 M${x - 8},${y + 10} l18,-6 l10,7`} fill="none" stroke="#9C8350" strokeWidth="2" strokeLinecap="round" />
              </g>
            )}

            {(t.kind === 'soy' || t.kind === 'pasture') && (
              <g>
                <rect x={x - 30} y={y + 23} width="60" height="6" rx="3" fill="#0004" />
                <rect x={x - 30} y={y + 23} width={Math.max(4, (60 * t.fertility) / 100)} height="6" rx="3" fill={t.fertility < 30 ? '#FF5252' : '#7CE843'} />
              </g>
            )}

            {selected && (
              <polygon points={diamond(x, y, 0.97)} fill="#9AE8FF" fillOpacity="0.28" stroke="#9AE8FF" strokeWidth="3.5" />
            )}
          </g>
        );
      })}
    </svg>
  );
}
