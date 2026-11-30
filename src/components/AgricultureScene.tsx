import type { FarmTile } from '../game/types';
import { isSel, type SceneProps } from './shared';
import { CowSprite, TractorSprite } from './art/Animals';
import {
  ArtDefs,
  VectorPineCluster,
  VectorVillageHouse,
  VectorVillageHut,
  VectorWildflowerPark,
} from './art/Sprites';

// Large heroic tiles (W=196, H=98) filling the valley like McDonald's Videogame
const W = 196, H = 98;
const cx = (t: FarmTile) => 565 + (t.col - t.row) * (W / 2);
const cy = (t: FarmTile) => 112 + (t.col + t.row) * (H / 2);
const diamond = (x: number, y: number, k = 1) =>
  `${x},${y - (H / 2) * k} ${x + (W / 2) * k},${y} ${x},${y + (H / 2) * k} ${x - (W / 2) * k},${y}`;

const FILL: Record<string, string> = {
  empty: 'url(#gMeadowTile)',
  soy: 'url(#gSoyTile)',
  pasture: 'url(#gPastureTile)',
  forest: '#5cb54b',
  park: '#a8e46f',
  village_locked: '#e5cc90',
  barren: '#d9b583',
};

export function AgricultureScene({ s, sel, setSel }: SceneProps) {
  const tiles = [...s.tiles].sort((a, b) => a.row + a.col - (b.row + b.col));
  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <ArtDefs />
      <defs>
        <linearGradient id="sky3d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ed6ff" />
          <stop offset="100%" stopColor="#d9f4ff" />
        </linearGradient>
        <linearGradient id="valley3d" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#aee574" />
          <stop offset="55%" stopColor="#89cb54" />
          <stop offset="100%" stopColor="#6ab040" />
        </linearGradient>
        <linearGradient id="sea3d" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#72d6ff" />
          <stop offset="100%" stopColor="#268fd6" />
        </linearGradient>
        <linearGradient id="gMeadowTile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a9e572" />
          <stop offset="100%" stopColor="#86c953" />
        </linearGradient>
        <linearGradient id="gSoyTile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9c6638" />
          <stop offset="100%" stopColor="#704321" />
        </linearGradient>
        <linearGradient id="gPastureTile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#93df64" />
          <stop offset="100%" stopColor="#6bc245" />
        </linearGradient>
      </defs>

      <rect width="1000" height="570" fill="url(#valley3d)" />
      <path d="M0,62 Q260,12 540,56 T1000,38 V0 H0 Z" fill="url(#sky3d)" />
      <path d="M0,60 Q190,22 390,62 T840,46 L1000,68 V96 H0 Z" fill="#7ec252" opacity=".6" />

      {/* Dirt road connecting Yeşilköy to grid */}
      <path d="M165,135 Q235,175 280,218" fill="none" stroke="#e8cf96" strokeWidth="26" strokeLinecap="round" />

      {/* Bottom-right sandy beach & sea */}
      <path d="M775,570 Q865,470 1000,385 V570 Z" fill="#f7e3a8" stroke="#d4b56a" strokeWidth="4" />
      <path d="M830,570 Q908,492 1000,425 V570 Z" fill="url(#sea3d)" />
      <path d="M852,554 Q920,492 994,445" fill="none" stroke="#fff8ec" strokeWidth="4" strokeLinecap="round" opacity=".78" />

      <VectorPineCluster x={72} y={325} scale={1.05} />
      <VectorPineCluster x={935} y={195} scale={1.0} />

      {/* Yeşilköy Town (compact in upper-left) */}
      <g className="hot" onClick={() => setSel({ k: 'town' })} filter="url(#fAO)">
        <polygon points="28,84 126,134 126,146 28,96" fill="#bfa36f" stroke="#4a2c2a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="224,84 126,134 126,146 224,96" fill="#9c804e" stroke="#4a2c2a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="126,34 224,84 126,134 28,84" fill="#efe0ba" stroke="#4a2c2a" strokeWidth="3" strokeLinejoin="round" />
        <VectorVillageHouse x={125} y={58} roof="#e63946" scale={0.85} />
        <VectorVillageHouse x={84} y={84} roof="#ff9f43" scale={0.8} />
        <VectorVillageHouse x={166} y={85} roof="#3a8dde" scale={0.8} />
        <rect x="66" y="128" width="120" height="26" rx="13" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2.5" />
        <text x="126" y="146" className="label" fontSize="16">Yeşilköy</text>
        {isSel(sel, { k: 'town' }) && <polygon points="126,30 229,84 126,138 23,84" className="sel" />}
      </g>

      {/* 3D Extruded Earth Cliff under front-most grid edges */}
      <polygon points="173,259 565,455 565,477 173,281" fill="#9c7344" stroke="#4a2c2a" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="957,259 565,455 565,477 957,281" fill="#75522d" stroke="#4a2c2a" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Large 4x4 Seamless Isometric Grid */}
      {tiles.map(t => {
        const x = cx(t), y = cy(t);
        const selected = isSel(sel, { k: 'tile', id: t.id });
        return (
          <g key={t.id} className="hot" onClick={() => setSel({ k: 'tile', id: t.id })}>
            <polygon
              points={diamond(x, y)}
              fill={FILL[t.kind]}
              stroke="#4a2c2a"
              strokeOpacity="0.8"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {t.kind === 'empty' && (
              <g stroke="#5b9c38" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity=".75">
                <path d={`M${x - 24},${y + 4} l-3,-7 m3,7 l2,-8 m-2,8 l5,-5`} />
                <path d={`M${x + 20},${y - 6} l-3,-6 m3,6 l3,-7`} />
              </g>
            )}
            {t.kind === 'soy' && (
              <g>
                {[-18, -6, 6, 18].map(o => (
                  <line key={o} x1={x - 52 + o * 0.6} y1={y + o * 0.6 - 8} x2={x + 42 + o * 0.6} y2={y + o * 0.6 + 18} stroke="#522c14" strokeWidth="4.5" strokeLinecap="round" />
                ))}
                {[
                  { dx: -24, dy: -2 },
                  { dx: 4, dy: 8 },
                  { dx: -6, dy: -14 },
                  { dx: 24, dy: -2 },
                  { dx: -16, dy: 12 },
                ].map((sp, idx) => (
                  <g key={idx} transform={`translate(${x + sp.dx},${y + sp.dy}) scale(1.15)`}>
                    <ellipse cx="-4" cy="-3" rx="5" ry="2.6" fill={t.gmo ? '#a8f060' : '#6ab04c'} stroke="#4a2c2a" strokeWidth="1.2" transform="rotate(-20 -4 -3)" />
                    <ellipse cx="4" cy="-3" rx="5" ry="2.6" fill={t.gmo ? '#ffd166' : '#8be05a'} stroke="#4a2c2a" strokeWidth="1.2" transform="rotate(20 4 -3)" />
                  </g>
                ))}
                <TractorSprite x={x + 28} y={y - 14} scale={0.88} />
              </g>
            )}
            {t.kind === 'pasture' && (
              <g>
                <polyline points={`${x - 82},${y} ${x},${y - 41} ${x + 82},${y}`} fill="none" stroke="#8b5a2b" strokeWidth="4" strokeLinejoin="round" />
                {Array.from({ length: t.density }).map((_, i) => {
                  const ox = t.density === 1 ? 0 : t.density === 2 ? (i === 0 ? -24 : 24) : (i - 1) * 28;
                  const oy = t.density === 3 && i === 1 ? -10 : 2;
                  return <CowSprite key={i} x={x + ox} y={y + oy} scale={0.78} flip={i % 2 === 1} />;
                })}
              </g>
            )}
            {t.kind === 'forest' && <VectorPineCluster x={x} y={y - 6} scale={1.15} />}
            {t.kind === 'park' && <VectorWildflowerPark x={x} y={y} />}
            {t.kind === 'village_locked' && <VectorVillageHut x={x} y={y - 2} />}
            {t.kind === 'barren' && (
              <g stroke="#9e7a4d" strokeWidth="2.2" strokeLinecap="round" fill="none">
                <path d={`M${x - 28},${y - 6} l18,8 l14,-6`} />
                <path d={`M${x - 10},${y + 10} l20,-6 l12,8`} />
                <path d={`M${x + 8},${y - 14} v-14 m0,6 l-6,-5 m6,2 l7,-5`} stroke="#7c5b37" />
              </g>
            )}
            {(t.kind === 'soy' || t.kind === 'pasture') && (
              <g>
                <rect x={x - 32} y={y + 22} width="64" height="8" rx="4" fill="#0004" />
                <rect x={x - 32} y={y + 22} width={Math.max(4, (64 * t.fertility) / 100)} height="8" rx="4" fill={t.fertility < 30 ? '#ff5252' : '#55d645'} />
              </g>
            )}
            {selected && <polygon points={diamond(x, y, 0.94)} className="sel" />}
          </g>
        );
      })}
    </svg>
  );
}
