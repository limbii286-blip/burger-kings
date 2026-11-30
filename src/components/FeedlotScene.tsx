import { isSel, type SceneProps } from './shared';
import { ChibiFarmer, IsoBox, VectorCow, VectorPatty } from './art/Sprites';

export function FeedlotScene({ s, sel, setSel }: SceneProps) {
  const f = s.feedlot;
  const healthy = f.cows - f.sickCows;
  const fill = Math.min(1, f.fodder / 400);

  const cowPos = (i: number) => {
    const pen = i % 2;
    const idx = Math.floor(i / 2);
    return pen === 0
      ? { x: 255 + idx * 48, y: 318 + idx * 20 }
      : { x: 470 + idx * 48, y: 222 + idx * 20 };
  };

  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <rect width="1000" height="570" fill="#dfd5c5" />
      <polygon points="0,0 440,0 440,140 0,340" fill="#efe7da" stroke="#4a2c2a" strokeWidth="3" />
      <polygon points="440,0 1000,0 1000,260 440,140" fill="#e5dac8" stroke="#4a2c2a" strokeWidth="3" />
      <ellipse cx="320" cy="440" rx="50" ry="18" fill="#cbbba3" opacity=".5" />
      <ellipse cx="700" cy="410" rx="65" ry="22" fill="#cbbba3" opacity=".5" />

      {/* Back Isometric Pen */}
      <g>
        <polygon points="395,215 470,180 865,365 790,400" fill="#c5b49a" stroke="#4a2c2a" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="395,215 790,400 780,412 385,227" fill="#ffd166" stroke="#4a2c2a" strokeWidth="2.5" strokeLinejoin="round" />
        {Array.from({ length: 8 }).map((_, i) => {
          const px = 415 + i * 54;
          const py = 206 + i * 25;
          return <line key={i} x1={px} y1={py} x2={px} y2={py - 28} stroke="#8b96a0" strokeWidth="4" strokeLinecap="round" />;
        })}
        <line x1="415" y1="184" x2="793" y2="359" stroke="#8b96a0" strokeWidth="3.5" />
      </g>

      {/* Front Isometric Pen */}
      <g>
        <polygon points="180,312 255,277 650,462 575,497" fill="#c5b49a" stroke="#4a2c2a" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="180,312 575,497 565,509 170,324" fill="#ffd166" stroke="#4a2c2a" strokeWidth="2.5" strokeLinejoin="round" />
        {Array.from({ length: 8 }).map((_, i) => {
          const px = 200 + i * 54;
          const py = 303 + i * 25;
          return <line key={i} x1={px} y1={py} x2={px} y2={py - 28} stroke="#8b96a0" strokeWidth="4" strokeLinecap="round" />;
        })}
        <line x1="200" y1="281" x2="578" y2="456" stroke="#8b96a0" strokeWidth="3.5" />
      </g>

      {Array.from({ length: f.cows }).map((_, i) => {
        const p = cowPos(i);
        return <VectorCow key={i} x={p.x} y={p.y} scale={0.85} sick={i < f.sickCows} flip={i % 2 === 1} />;
      })}
      {f.cows === 0 && (
        <text x="510" y="340" className="label" fontSize="22">Ahır boş… Çiftlikten mera kur!</text>
      )}

      {/* Yem-Matik Silo & Pipes */}
      <g className="hot" onClick={() => setSel({ k: 'silo' })}>
        <path d="M135,285 Q175,305 205,318" fill="none" stroke="#d97757" strokeWidth="14" strokeLinecap="round" />
        <path d="M165,245 Q265,215 395,218" fill="none" stroke="#d97757" strokeWidth="12" strokeLinecap="round" />
        <IsoBox x={95} y={248} dx1={42} dy1={20} dx2={-42} dy2={20} h={40} top="#ff9f43" left="#e07a32" right="#c76424" strokeWidth={2.5} />
        <rect x="64" y="92" width="62" height="170" rx="28" fill="#ff9f43" stroke="#4a2c2a" strokeWidth="3" />
        <ellipse cx="95" cy="96" rx="31" ry="12" fill="#ffb86c" stroke="#4a2c2a" strokeWidth="2.5" />
        <circle cx="95" cy="80" r="10" fill="#e63946" stroke="#4a2c2a" strokeWidth="2.5" />
        <rect x="83" y="118" width="24" height="122" rx="12" fill="#4a2c2a" />
        <rect x="86" y={121 + 116 * (1 - fill)} width="18" height={116 * fill} rx="9" fill="#ffd166" />
        <rect x="148" y="196" width="38" height="58" rx="16" fill="#e9f5ff" stroke="#4a2c2a" strokeWidth="2.5" />
        <rect x="152" y="218" width="30" height="32" rx="10" fill={f.useVitamins ? '#f15bb5' : '#cbd5e1'} />
        <text x="95" y="346" className="label" fontSize="19">Yem-Matik</text>
        <text x="95" y="368" className="label" fontSize="17">{Math.round(f.fodder)} yem</text>
        {isSel(sel, { k: 'silo' }) && <rect x="42" y="64" width="154" height="260" rx="28" className="sel" />}
      </g>

      {/* Köfte-Matik Processor & Conveyor */}
      <g className="hot" onClick={() => setSel({ k: 'machine' })}>
        <polygon points="560,82 995,278 995,330 560,134" fill="#d5c9b8" stroke="#4a2c2a" strokeWidth="2.5" />
        <IsoBox x={645} y={40} dx1={95} dy1={45} dx2={-48} dy2={24} h={65} top="#ff9f43" left="#e07a32" right="#c76424" strokeWidth={2.8} />
        <circle cx="628" cy="112" r="21" fill="#ffd166" stroke="#4a2c2a" strokeWidth="2.5" className={s.speed > 0 ? 'wobble' : ''} />
        <circle cx="628" cy="112" r="7" fill="#4a2c2a" />
        <polygon points="710,95 775,125 755,165 690,135" fill="#7c4228" stroke="#4a2c2a" strokeWidth="2.5" />
        {s.speed > 0 && f.cows > 0 && (
          <g className="steam">
            <circle cx="660" cy="30" r="10" fill="#fff8ec" opacity=".85" />
            <circle cx="674" cy="22" r="13" fill="#fff8ec" opacity=".85" />
          </g>
        )}
        <polygon points="755,148 995,260 950,285 710,173" fill="#6b4226" stroke="#4a2c2a" strokeWidth="3" />
        <polygon points="755,148 995,260 995,274 755,162" fill="#4a2c2a" />
        {[0, 1, 2].map(k => (
          <g key={k} className={s.speed > 0 && f.cows > 0 ? 'belt' : ''}>
            <VectorPatty x={785 + k * 65} y={175 + k * 30} scale={0.85} />
          </g>
        ))}
        <text x="845" y="135" className="label" fontSize="19">Köfte-Matik</text>
        <text x="845" y="156" className="label" fontSize="16">{f.pattiesTotal} köfte</text>
        {isSel(sel, { k: 'machine' }) && <rect x="580" y="25" width="400" height="255" rx="22" className="sel" />}
      </g>

      {/* Center Supervisor Farmer */}
      <g className="hot" onClick={() => setSel({ k: 'farmer' })}>
        <circle cx="430" cy="245" r="36" fill="#fff0" />
        <ChibiFarmer x={430} y={245} alert={f.sickCows > 0} scale={1.15} />
        {isSel(sel, { k: 'farmer' }) && <circle cx="430" cy="240" r="40" className="sel" />}
      </g>

      <rect x="330" y="516" width="380" height="32" rx="16" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2.5" opacity=".92" />
      <text x="520" y="537" className="label" fontSize="17">
        Sağlıklı: {healthy} · Hasta: {f.sickCows} · Kapasite: {f.capacity}
      </text>
    </svg>
  );
}
