import type { FarmTile } from '../game/types';
import { isSel, type SceneProps } from './shared';
import { CowSprite, TractorSprite } from './art/Animals';

const W = 194, H = 97;
const cx = (t: FarmTile) => 430 + (t.col - t.row) * (W / 2);
const cy = (t: FarmTile) => 122 + (t.col + t.row) * (H / 2);
const diamond = (x: number, y: number, k = 1) =>
  `${x},${y - (H / 2) * k} ${x + (W / 2) * k},${y} ${x},${y + (H / 2) * k} ${x - (W / 2) * k},${y}`;

/** Dense lineless rainforest canopy cluster matching McDonald's Videogame */
const RainforestCluster = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* Vertical trunks */}
    <rect x="-26" y="-8" width="6" height="24" fill="#6E5233" />
    <rect x="-6" y="-12" width="7" height="28" fill="#5C4226" />
    <rect x="16" y="-6" width="6" height="22" fill="#6E5233" />
    {/* Layered olive-green canopy */}
    <circle cx="-22" cy="-16" r="18" fill="#4E732D" />
    <circle cx="18" cy="-14" r="17" fill="#486B2B" />
    <circle cx="0" cy="-24" r="21" fill="#5F8737" />
    <circle cx="-14" cy="-26" r="14" fill="#6B943F" />
    <circle cx="12" cy="-26" r="13" fill="#78A144" />
  </g>
);

/** Stilted thatched-roof hut matching original indigenous village */
const StiltedHut = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx="0" cy="14" rx="22" ry="8" fill="#6E6544" opacity="0.55" />
    {/* Wooden stilts */}
    <rect x="-12" y="2" width="3.5" height="12" fill="#6B4C2A" />
    <rect x="8.5" y="2" width="3.5" height="12" fill="#6B4C2A" />
    <rect x="-14" y="-1" width="28" height="4" fill="#8B6339" />
    {/* Walls */}
    <rect x="-11" y="-10" width="22" height="10" fill="#7D5E3C" />
    {/* Conical thatched roof */}
    <polygon points="0,-28 -22,-8 22,-8" fill="#C9BC82" />
    <polygon points="0,-28 0,-8 22,-8" fill="#B2A56B" />
    <line x1="0" y1="-28" x2="-10" y2="-8" stroke="#A0935A" strokeWidth="1.2" />
    <line x1="0" y1="-28" x2="10" y2="-8" stroke="#94874E" strokeWidth="1.2" />
  </g>
);

export function AgricultureScene({ s, sel, setSel }: SceneProps) {
  const tiles = [...s.tiles].sort((a, b) => a.row + a.col - (b.row + b.col));

  return (
    <svg className="scene" viewBox="0 0 1000 570">
      {/* Full-bleed continuous sunlit meadow */}
      <rect width="1000" height="570" fill="#85B84E" />
      {/* Subtle organic meadow patches */}
      <ellipse cx="520" cy="370" rx="140" ry="52" fill="#7BAE46" />
      <ellipse cx="360" cy="440" rx="110" ry="38" fill="#90C258" />
      <ellipse cx="670" cy="420" rx="95" ry="34" fill="#7BAE46" />

      {/* Dense upper-right rainforest border */}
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

      {/* Bottom-right sweeping sand beach & blue ocean */}
      <path d="M680,570 Q810,455 1000,365 V570 Z" fill="#F2E09C" />
      <path d="M750,570 Q860,478 1000,404 V570 Z" fill="#FFFDF5" />
      <path d="M775,570 Q875,490 1000,420 V570 Z" fill="#4B8EC2" />

      {/* Upper-Left Colonial Town: Yeşilköy */}
      <g className="hot" onClick={() => setSel({ k: 'town' })}>
        <polygon points="0,0 245,0 245,65 110,165 0,220" fill="#BFC2C4" />
        {/* Colonial houses */}
        <g transform="translate(155,20)">
          <polygon points="-32,12 18,-12 42,2 -8,26" fill="#C46A34" />
          <polygon points="-8,26 42,2 42,26 -8,50" fill="#F7F0DC" />
          <polygon points="-32,12 -8,26 -8,50 -32,36" fill="#E3D9C1" />
          <rect x="4" y="24" width="6" height="10" rx="3" fill="#4C566A" />
          <rect x="18" y="17" width="6" height="10" rx="3" fill="#4C566A" />
        </g>
        {/* Twin-tower colonial church */}
        <g transform="translate(65,68)">
          {/* Left tower */}
          <rect x="-26" y="-42" width="20" height="72" fill="#A6C8E0" />
          <rect x="-6" y="-42" width="12" height="72" fill="#F7F0DC" />
          <ellipse cx="-16" cy="-44" rx="9" ry="8" fill="#E8D89E" />
          {/* Right tower */}
          <rect x="10" y="-28" width="20" height="74" fill="#A6C8E0" />
          <rect x="30" y="-28" width="12" height="74" fill="#F7F0DC" />
          <ellipse cx="20" cy="-30" rx="9" ry="8" fill="#E8D89E" />
          {/* Nave */}
          <polygon points="-14,14 24,34 24,62 -14,42" fill="#E3D9C1" />
          <polygon points="24,34 52,20 52,48 24,62" fill="#F7F0DC" />
          <polygon points="24,34 52,20 34,6 6,20" fill="#C46A34" />
          <rect x="4" y="34" width="8" height="15" rx="4" fill="#4C566A" />
        </g>
        {isSel(sel, { k: 'town' }) && (
          <polygon points="4,4 240,4 110,162 4,214" fill="#9AE8FF" fillOpacity="0.28" stroke="#9AE8FF" strokeWidth="3.5" />
        )}
      </g>

      {/* 4x4 Seamless Isometric Farm Grid */}
      {tiles.map(t => {
        const x = cx(t), y = cy(t);
        const selected = isSel(sel, { k: 'tile', id: t.id });
        return (
          <g key={t.id} className="hot" onClick={() => setSel({ k: 'tile', id: t.id })}>
            {t.kind === 'empty' && (
              <polygon points={diamond(x, y)} fill="#85B84E" fillOpacity="0.01" />
            )}
            {t.kind === 'soy' && (
              <g>
                <polygon points={diamond(x, y, 0.96)} fill="#6D632B" />
                {[-26, -13, 0, 13, 26].map(o => (
                  <path
                    key={o}
                    d={`M${x - 62 + o * 0.55},${y + o * 0.55 - 12} Q${x + o * 0.2},${y + o * 0.55 + 4} ${x + 56 + o * 0.55},${y + o * 0.55 + 16}`}
                    fill="none"
                    stroke="#584F20"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                ))}
                {[[-24, -4], [8, 8], [-4, -14], [26, -2], [-18, 12]].map(([dx, dy], idx) => (
                  <g key={idx} transform={`translate(${x + dx},${y + dy})`}>
                    <ellipse cx="-4" cy="-2" rx="5.5" ry="2.6" fill={t.gmo ? '#C4F042' : '#7AB844'} transform="rotate(-18 -4 -2)" />
                    <ellipse cx="4" cy="-2" rx="5.5" ry="2.6" fill={t.gmo ? '#FFE066' : '#93D156'} transform="rotate(18 4 -2)" />
                  </g>
                ))}
                <TractorSprite x={x + 28} y={y - 12} scale={0.85} />
              </g>
            )}
            {t.kind === 'pasture' && (
              <g>
                <polygon points={diamond(x, y, 0.96)} fill="#7FB548" />
                <polyline points={`${x - 76},${y} ${x},${y - 38} ${x + 76},${y}`} fill="none" stroke="#8C673E" strokeWidth="3" strokeLinejoin="round" />
                {Array.from({ length: t.density }).map((_, i) => {
                  const ox = t.density === 1 ? 0 : t.density === 2 ? (i === 0 ? -24 : 24) : (i - 1) * 28;
                  const oy = t.density === 3 && i === 1 ? -10 : 2;
                  return <CowSprite key={i} x={x + ox} y={y + oy} scale={0.82} flip={i % 2 === 1} />;
                })}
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
                {[-26, -13, 0, 13, 26].map(o => (
                  <path
                    key={o}
                    d={`M${x - 62 + o * 0.55},${y + o * 0.55 - 12} Q${x + o * 0.2},${y + o * 0.55 + 4} ${x + 56 + o * 0.55},${y + o * 0.55 + 16}`}
                    fill="none"
                    stroke="#584F20"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                ))}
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
