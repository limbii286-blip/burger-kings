import type { FarmTile } from '../game/types';
import { isSel, type SceneProps } from './shared';

const W = 150, H = 76;
const cx = (t: FarmTile) => 520 + (t.col - t.row) * (W / 2);
const cy = (t: FarmTile) => 150 + (t.col + t.row) * (H / 2);
const diamond = (x: number, y: number, k = 1) =>
  `${x},${y - (H / 2) * k} ${x + (W / 2) * k},${y} ${x},${y + (H / 2) * k} ${x - (W / 2) * k},${y}`;

const FILL: Record<string, string> = {
  empty: '#a8e063', soy: '#8b5a2b', pasture: '#7bd35a', forest: '#4aa84a', park: '#b6f08a',
  village_locked: '#d9c08a', barren: '#d8b98a',
};

export function AgricultureScene({ s, sel, setSel }: SceneProps) {
  const tiles = [...s.tiles].sort((a, b) => a.row + a.col - (b.row + b.col));
  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd6ff" /><stop offset="1" stopColor="#5ab8f0" /></linearGradient>
      </defs>
      <rect width="1000" height="570" fill="url(#sea)" />
      <ellipse cx="520" cy="270" rx="470" ry="250" fill="#f5e6b0" />
      <ellipse cx="520" cy="265" rx="440" ry="230" fill="#9ad66a" />
      {/* kasaba */}
      <g className="hot" onClick={() => setSel({ k: 'town' })}>
        <rect x="40" y="70" width="190" height="130" rx="30" fill="#ffe0b0" stroke="#4a2c2a" strokeWidth="3" />
        <text x="75" y="125" className="emoji">🏠</text>
        <text x="130" y="105" className="emoji">🏡</text>
        <text x="185" y="130" className="emoji">⛪</text>
        <text x="135" y="180" className="label" fontSize="22">Yeşilköy</text>
        {isSel(sel, { k: 'town' }) && <rect x="40" y="70" width="190" height="130" rx="30" className="sel" />}
      </g>
      {tiles.map(t => {
        const x = cx(t), y = cy(t);
        const selected = isSel(sel, { k: 'tile', id: t.id });
        const cows = t.kind === 'pasture' ? t.density + 0 : 0;
        return (
          <g key={t.id} className="hot" onClick={() => setSel({ k: 'tile', id: t.id })}>
            <polygon points={diamond(x, y)} fill={FILL[t.kind]} stroke="#4a2c2a" strokeWidth="3" strokeLinejoin="round" />
            {t.kind === 'soy' && [-1, 0, 1].map(i => (
              <line key={i} x1={x - 50 + i * 0} y1={y + i * 14 - 10} x2={x + 50} y2={y + i * 14 - 10} stroke="#6b4220" strokeWidth="5" strokeDasharray="2 8" />
            ))}
            {t.kind === 'soy' && <text x={x} y={y} className="emoji" fontSize="34">{t.gmo ? '🌱✨' : '🌱🌱'}</text>}
            {t.kind === 'soy' && <text x={x + 40} y={y - 22} className="emoji wobble" fontSize="34">🚜</text>}
            {t.kind === 'pasture' && Array.from({ length: cows }).map((_, i) => (
              <text key={i} x={x - 32 + i * 32} y={y + (i % 2) * 10 - 4} className="emoji munch" fontSize="36">🐄</text>
            ))}
            {t.kind === 'forest' && <text x={x} y={y - 8} className="emoji" fontSize="46">🌲🌳</text>}
            {t.kind === 'park' && <text x={x} y={y - 4} className="emoji" fontSize="38">🌼🦋</text>}
            {t.kind === 'village_locked' && <text x={x} y={y - 4} className="emoji" fontSize="38">🛖🧑‍🌾</text>}
            {t.kind === 'barren' && <text x={x} y={y - 4} className="emoji" fontSize="38">🏜️</text>}
            {t.kind === 'empty' && <text x={x} y={y} className="emoji" fontSize="26" opacity=".6">🌿</text>}
            {(t.kind === 'soy' || t.kind === 'pasture') && (
              <g>
                <rect x={x - 28} y={y + 18} width="56" height="8" rx="4" fill="#0003" />
                <rect x={x - 28} y={y + 18} width={56 * t.fertility / 100} height="8" rx="4" fill={t.fertility < 30 ? '#ff5252' : '#4cd137'} />
              </g>
            )}
            {selected && <polygon points={diamond(x, y, 0.95)} className="sel" />}
          </g>
        );
      })}
      <text x="880" y="500" className="emoji" fontSize="44">🌊</text>
      <text x="40" y="330" className="emoji" fontSize="44">🌴</text>
    </svg>
  );
}
