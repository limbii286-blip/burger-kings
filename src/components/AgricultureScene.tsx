import type { FarmTile } from '../game/types';
import { isSel, type SceneProps } from './shared';
import {
  VectorCow,
  VectorPineCluster,
  VectorTractor,
  VectorVillageHouse,
  VectorVillageHut,
  VectorWildflowerPark,
} from './art/Sprites';

const W = 148, H = 74;
const cx = (t: FarmTile) => 535 + (t.col - t.row) * (W / 2);
const cy = (t: FarmTile) => 175 + (t.col + t.row) * (H / 2);
const diamond = (x: number, y: number, k = 1) =>
  `${x},${y - (H / 2) * k} ${x + (W / 2) * k},${y} ${x},${y + (H / 2) * k} ${x - (W / 2) * k},${y}`;

const FILL: Record<string, string> = {
  empty: '#9cd96b',
  soy: '#8c5a32',
  pasture: '#80cf57',
  forest: '#5fb84e',
  park: '#aee578',
  village_locked: '#dfc78e',
  barren: '#d9b583',
};

export function AgricultureScene({ s, sel, setSel }: SceneProps) {
  const tiles = [...s.tiles].sort((a, b) => a.row + a.col - (b.row + b.col));
  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <defs>
        <linearGradient id="valleyBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a9df76" />
          <stop offset="1" stopColor="#84c855" />
        </linearGradient>
        <linearGradient id="seaWater" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6ed0f6" />
          <stop offset="1" stopColor="#3ca9e2" />
        </linearGradient>
      </defs>

      {/* Lush sunlit valley filling canvas */}
      <rect width="1000" height="570" fill="url(#valleyBg)" />
      {/* Soft rolling background hills */}
      <path d="M0,75 Q240,15 520,65 T1000,45 V0 H0 Z" fill="#bfe9ff" opacity=".75" />
      <path d="M0,65 Q180,25 380,68 T820,50 L1000,72 V110 H0 Z" fill="#82c354" opacity=".55" />
      {/* Subtle dirt road connecting town to grid */}
      <path d="M180,155 Q270,185 335,235" fill="none" stroke="#e4cb96" strokeWidth="26" strokeLinecap="round" />
      <path d="M180,155 Q270,185 335,235" fill="none" stroke="#cfb074" strokeWidth="26" strokeDasharray="6 14" strokeLinecap="round" opacity=".5" />

      {/* Bottom-right sandy beach & sea */}
      <path d="M740,570 Q845,455 1000,365 V570 Z" fill="#f3dfa2" stroke="#d9be78" strokeWidth="4" />
      <path d="M800,570 Q890,480 1000,405 V570 Z" fill="url(#seaWater)" />
      <path d="M822,556 Q905,484 992,428" fill="none" stroke="#fff8ec" strokeWidth="4" strokeLinecap="round" opacity=".7" />

      {/* Decorative perimeter trees */}
      <VectorPineCluster x={88} y={320} scale={0.95} />
      <VectorPineCluster x={925} y={180} scale={0.95} />
      <VectorPineCluster x={860} y={115} scale={0.8} />

      {/* Yeşilköy Town (upper-left isometric plaza) */}
      <g className="hot" onClick={() => setSel({ k: 'town' })}>
        <polygon points="155,48 265,102 155,158 45,102" fill="#e9d29c" stroke="#4a2c2a" strokeWidth="3.5" strokeLinejoin="round" />
        <polygon points="155,58 245,102 155,148 65,102" fill="#f4e4bd" />
        <VectorVillageHouse x={152} y={76} roof="#e63946" scale={0.9} />
        <VectorVillageHouse x={108} y={102} roof="#ff9f43" scale={0.85} />
        <VectorVillageHouse x={198} y={104} roof="#3a8dde" scale={0.85} />
        <rect x="92" y="150" width="126" height="28" rx="14" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2.5" />
        <text x="155" y="169" className="label" fontSize="17">Yeşilköy</text>
        {isSel(sel, { k: 'town' }) && (
          <polygon points="155,45 270,102 155,161 40,102" className="sel" />
        )}
      </g>

      {/* 4x4 Seamless Isometric Grid */}
      {tiles.map(t => {
        const x = cx(t), y = cy(t);
        const selected = isSel(sel, { k: 'tile', id: t.id });
        return (
          <g key={t.id} className="hot" onClick={() => setSel({ k: 'tile', id: t.id })}>
            <polygon
              points={diamond(x, y)}
              fill={FILL[t.kind]}
              stroke="#4a2c2a"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {t.kind === 'empty' && (
              <g stroke="#5b9c38" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".75">
                <path d={`M${x - 18},${y + 3} l-3,-6 m3,6 l2,-7 m-2,7 l4,-4`} />
                <path d={`M${x + 15},${y - 4} l-2,-5 m2,5 l3,-6`} />
              </g>
            )}

            {t.kind === 'soy' && (
              <g>
                {[-14, 0, 14].map(o => (
                  <line
                    key={o}
                    x1={x - 38 + o * 0.5}
                    y1={y + o * 0.5 - 6}
                    x2={x + 28 + o * 0.5}
                    y2={y + o * 0.5 + 14}
                    stroke="#6b3e26"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                ))}
                {[
                  { dx: -16, dy: -2 },
                  { dx: 4, dy: 5 },
                  { dx: -4, dy: -10 },
                  { dx: 18, dy: -2 },
                ].map((sp, idx) => (
                  <g key={idx} transform={`translate(${x + sp.dx},${y + sp.dy})`}>
                    <ellipse cx="-4" cy="-3" rx="5" ry="2.6" fill={t.gmo ? '#a8f060' : '#6ab04c'} stroke="#4a2c2a" strokeWidth="1.2" transform="rotate(-20 -4 -3)" />
                    <ellipse cx="4" cy="-3" rx="5" ry="2.6" fill={t.gmo ? '#ffd166' : '#8be05a'} stroke="#4a2c2a" strokeWidth="1.2" transform="rotate(20 4 -3)" />
                  </g>
                ))}
                <VectorTractor x={x + 22} y={y - 14} scale={0.72} />
              </g>
            )}

            {t.kind === 'pasture' && (
              <g>
                <polyline
                  points={`${x - 62},${y} ${x},${y - 31} ${x + 62},${y}`}
                  fill="none"
                  stroke="#8b5a2b"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {Array.from({ length: t.density }).map((_, i) => {
                  const ox = t.density === 1 ? 0 : t.density === 2 ? (i === 0 ? -18 : 18) : (i - 1) * 20;
                  const oy = t.density === 3 && i === 1 ? -8 : 2;
                  return <VectorCow key={i} x={x + ox} y={y + oy} scale={0.72} flip={i % 2 === 1} />;
                })}
              </g>
            )}

            {t.kind === 'forest' && <VectorPineCluster x={x} y={y - 4} scale={0.95} />}
            {t.kind === 'park' && <VectorWildflowerPark x={x} y={y} />}
            {t.kind === 'village_locked' && <VectorVillageHut x={x} y={y - 2} />}
            {t.kind === 'barren' && (
              <g stroke="#9e7a4d" strokeWidth="2" strokeLinecap="round" fill="none">
                <path d={`M${x - 22},${y - 4} l14,6 l10,-4`} />
                <path d={`M${x - 8},${y + 8} l16,-5 l9,6`} />
                <path d={`M${x + 6},${y - 12} v-12 m0,5 l-5,-4 m5,2 l6,-4`} stroke="#7c5b37" />
              </g>
            )}

            {(t.kind === 'soy' || t.kind === 'pasture') && (
              <g>
                <rect x={x - 26} y={y + 17} width="52" height="7" rx="3.5" fill="#0004" />
                <rect
                  x={x - 26}
                  y={y + 17}
                  width={Math.max(4, (52 * t.fertility) / 100)}
                  height="7"
                  rx="3.5"
                  fill={t.fertility < 30 ? '#ff5252' : '#55d645'}
                />
              </g>
            )}

            {selected && <polygon points={diamond(x, y, 0.94)} className="sel" />}
          </g>
        );
      })}
    </svg>
  );
}
