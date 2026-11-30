import type { FarmTile } from '../game/types';
import { isSel, type SceneProps } from './shared';
import {
  ArtDefs,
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
  empty: 'url(#gMeadowTile)',
  soy: 'url(#gSoyTile)',
  pasture: 'url(#gPastureTile)',
  forest: '#5fb84e',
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
          <stop offset="0%" stopColor="#b5e97b" />
          <stop offset="55%" stopColor="#8fd159" />
          <stop offset="100%" stopColor="#6bb341" />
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

      {/* Sunlit valley + distant hills + sky */}
      <rect width="1000" height="570" fill="url(#valley3d)" />
      <path d="M0,76 Q250,15 530,66 T1000,45 V0 H0 Z" fill="url(#sky3d)" />
      <path d="M0,74 Q190,28 390,70 T840,52 L1000,76 V112 H0 Z" fill="#7ec252" opacity=".6" />
      {/* Soft clouds */}
      <g fill="#fff" opacity=".75">
        <ellipse cx="360" cy="24" rx="40" ry="12" />
        <ellipse cx="385" cy="20" rx="26" ry="10" />
        <ellipse cx="640" cy="26" rx="45" ry="11" />
      </g>

      {/* Dirt path connecting Yeşilköy to grid */}
      <path d="M180,155 Q270,185 335,235" fill="none" stroke="#e8cf96" strokeWidth="28" strokeLinecap="round" />
      <path d="M180,155 Q270,185 335,235" fill="none" stroke="#cca96a" strokeWidth="26" strokeDasharray="6 14" strokeLinecap="round" opacity=".45" />

      {/* Bottom-right sandy beach & shimmering turquoise bay */}
      <path d="M735,570 Q842,452 1000,362 V570 Z" fill="#f7e3a8" stroke="#d4b56a" strokeWidth="4" />
      <path d="M798,570 Q890,478 1000,402 V570 Z" fill="url(#sea3d)" />
      <path d="M820,554 Q905,482 994,424" fill="none" stroke="#fff8ec" strokeWidth="4.5" strokeLinecap="round" opacity=".78" />

      <VectorPineCluster x={88} y={320} scale={0.95} />
      <VectorPineCluster x={925} y={180} scale={0.95} />
      <VectorPineCluster x={860} y={115} scale={0.8} />

      {/* Yeşilköy Town (3D extruded cobblestone island) */}
      <g className="hot" onClick={() => setSel({ k: 'town' })} filter="url(#fAO)">
        <polygon points="45,102 155,158 155,172 45,116" fill="#bfa36f" stroke="#4a2c2a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="265,102 155,158 155,172 265,116" fill="#9c804e" stroke="#4a2c2a" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="155,48 265,102 155,158 45,102" fill="#efe0ba" stroke="#4a2c2a" strokeWidth="3" strokeLinejoin="round" />
        <VectorVillageHouse x={152} y={76} roof="url(#gRed3d)" scale={0.9} />
        <VectorVillageHouse x={108} y={102} roof="#ff9f43" scale={0.85} />
        <VectorVillageHouse x={198} y={104} roof="#3a8dde" scale={0.85} />
        <rect x="92" y="150" width="126" height="28" rx="14" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2.5" />
        <text x="155" y="169" className="label" fontSize="17">Yeşilköy</text>
        {isSel(sel, { k: 'town' }) && <polygon points="155,45 270,102 155,161 40,102" className="sel" />}
      </g>

      {/* 3D Extruded Earth Cliff under front-most grid edges */}
      <polygon points="239,286 535,434 535,454 239,306" fill="#9c7344" stroke="#4a2c2a" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="831,286 535,434 535,454 831,306" fill="#75522d" stroke="#4a2c2a" strokeWidth="2.5" strokeLinejoin="round" />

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
              strokeOpacity="0.75"
              strokeWidth="2.2"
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
                  <line key={o} x1={x - 38 + o * 0.5} y1={y + o * 0.5 - 6} x2={x + 28 + o * 0.5} y2={y + o * 0.5 + 14} stroke="#522c14" strokeWidth="4" strokeLinecap="round" />
                ))}
                {[
                  { dx: -16, dy: -2 },
                  { dx: 4, dy: 5 },
                  { dx: -4, dy: -10 },
                  { dx: 18, dy: -2 },
                ].map((sp, idx) => (
                  <g key={idx} transform={`translate(${x + sp.dx},${y + sp.dy})`}>
                    <ellipse cx="-4" cy="-3" rx="5" ry="2.6" fill={t.gmo ? '#a8f060' : 'url(#gLeaf3d)'} stroke="#4a2c2a" strokeWidth="1.2" transform="rotate(-20 -4 -3)" />
                    <ellipse cx="4" cy="-3" rx="5" ry="2.6" fill={t.gmo ? '#ffd166' : 'url(#gLeaf3d)'} stroke="#4a2c2a" strokeWidth="1.2" transform="rotate(20 4 -3)" />
                  </g>
                ))}
                <VectorTractor x={x + 22} y={y - 14} scale={0.72} />
              </g>
            )}
            {t.kind === 'pasture' && (
              <g>
                <polyline points={`${x - 62},${y} ${x},${y - 31} ${x + 62},${y}`} fill="none" stroke="#8b5a2b" strokeWidth="3.5" strokeLinejoin="round" />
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
                <rect x={x - 26} y={y + 17} width={Math.max(4, (52 * t.fertility) / 100)} height="7" rx="3.5" fill={t.fertility < 30 ? '#ff5252' : '#55d645'} />
              </g>
            )}
            {selected && <polygon points={diamond(x, y, 0.94)} className="sel" />}
          </g>
        );
      })}
    </svg>
  );
}
