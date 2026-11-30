import { isSel, type SceneProps } from './shared';

export function FeedlotScene({ s, sel, setSel }: SceneProps) {
  const f = s.feedlot;
  const healthy = f.cows - f.sickCows;
  const cowPos = (i: number) => {
    const pen = i % 2, idx = Math.floor(i / 2);
    return pen === 0 ? { x: 250 + idx * 62, y: 400 - idx * 8 } : { x: 520 + idx * 62, y: 300 - idx * 8 };
  };
  const fill = Math.min(1, f.fodder / 400);
  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <rect width="1000" height="570" fill="#f3e4c7" />
      <rect y="0" width="1000" height="150" fill="#e8d3a8" />
      <rect y="150" width="1000" height="420" fill="#d9bf8f" />
      {/* ağıllar */}
      {[{ x: 200, y: 330, w: 420 }, { x: 460, y: 235, w: 420 }].map((p, i) => (
        <g key={i}>
          <rect x={p.x} y={p.y} width={p.w} height="130" rx="18" fill="#a9d88a" stroke="#4a2c2a" strokeWidth="4" />
          <rect x={p.x + 6} y={p.y + 108} width={p.w - 12} height="14" rx="7" fill="#ffd166" />
          {Array.from({ length: 12 }).map((_, k) => <line key={k} x1={p.x + 20 + k * 35} y1={p.y - 14} x2={p.x + 20 + k * 35} y2={p.y + 6} stroke="#8a5a2b" strokeWidth="6" strokeLinecap="round" />)}
          <line x1={p.x} y1={p.y - 6} x2={p.x + p.w} y2={p.y - 6} stroke="#8a5a2b" strokeWidth="5" />
        </g>
      ))}
      {Array.from({ length: f.cows }).map((_, i) => {
        const p = cowPos(i);
        const sick = i < f.sickCows;
        return (
          <g key={i}>
            <text x={p.x} y={p.y} className={`emoji ${sick ? '' : 'munch'}`} fontSize="44">🐄</text>
            {sick && <text x={p.x + 18} y={p.y - 22} className="emoji" fontSize="24">🤒</text>}
          </g>
        );
      })}
      {f.cows === 0 && <text x="500" y="420" className="label" fontSize="26">Ahır boş… Mera kurup inek yetiştir! 🌾</text>}
      {/* Yem-Matik */}
      <g className="hot" onClick={() => setSel({ k: 'silo' })}>
        <rect x="40" y="110" width="110" height="260" rx="40" fill="#ff9f43" stroke="#4a2c2a" strokeWidth="4" />
        <rect x="62" y={130 + 200 * (1 - fill)} width="66" height={200 * fill} rx="20" fill="#ffe08a" />
        <rect x="62" y="130" width="66" height="200" rx="20" fill="none" stroke="#4a2c2a" strokeWidth="3" />
        <circle cx="95" cy="100" r="16" fill="#e63946" stroke="#4a2c2a" strokeWidth="3" />
        <rect x="150" y="300" width="50" height="60" rx="14" fill={f.useVitamins ? '#ff8ad8' : '#cfcfcf'} stroke="#4a2c2a" strokeWidth="3" />
        <text x="175" y="330" className="emoji" fontSize="28">💊</text>
        <text x="95" y="400" className="label" fontSize="22">Yem-Matik</text>
        <text x="95" y="425" className="label" fontSize="20">{Math.round(f.fodder)} yem</text>
        {isSel(sel, { k: 'silo' }) && <rect x="34" y="94" width="176" height="290" rx="36" className="sel" />}
      </g>
      {/* Köfte-Matik */}
      <g className="hot" onClick={() => setSel({ k: 'machine' })}>
        <rect x="720" y="60" width="200" height="130" rx="22" fill="#ff7f50" stroke="#4a2c2a" strokeWidth="4" />
        <circle cx="770" cy="125" r="30" fill="#ffd166" stroke="#4a2c2a" strokeWidth="4" className="wobble" />
        <text x="770" y="125" className="emoji" fontSize="30">⚙️</text>
        <text x="860" y="110" className="emoji" fontSize="36">🍔</text>
        {s.speed > 0 && f.cows > 0 && <text x="800" y="52" className="emoji steam" fontSize="28">☁️</text>}
        <rect x="660" y="200" width="320" height="34" rx="10" fill="#6b4a3a" stroke="#4a2c2a" strokeWidth="3" />
        <g clipPath="url(#beltclip)">
          <g className={s.speed > 0 ? 'belt' : ''}>
            {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={650 + i * 24} cy="217" r="7" fill="#a0522d" stroke="#4a2c2a" strokeWidth="2" />)}
          </g>
        </g>
        <text x="820" y="262" className="label" fontSize="22">Köfte-Matik · {f.pattiesTotal} köfte</text>
        {isSel(sel, { k: 'machine' }) && <rect x="650" y="52" width="340" height="190" rx="22" className="sel" />}
      </g>
      <clipPath id="beltclip"><rect x="662" y="202" width="316" height="30" /></clipPath>
      {/* çiftçi */}
      <g className="hot" onClick={() => setSel({ k: 'farmer' })}>
        <circle cx="440" cy="205" r="42" fill="#fff0" />
        <text x="440" y="205" className="emoji" fontSize="56">🧑‍🌾</text>
        {f.sickCows > 0 && <text x="476" y="170" className="emoji wobble" fontSize="28">❗</text>}
        {isSel(sel, { k: 'farmer' }) && <circle cx="440" cy="205" r="44" className="sel" />}
      </g>
      <text x="500" y="540" className="label" fontSize="22">Sağlıklı: {healthy} · Hasta: {f.sickCows} · Kapasite: {f.capacity}</text>
    </svg>
  );
}
