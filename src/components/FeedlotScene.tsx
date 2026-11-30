import { isSel, type SceneProps } from './shared';
import { CowSprite } from './art/Animals';
import { FarmerCharacter } from './art/Characters';
import { ArtDefs, IsoBox, VectorPatty } from './art/Sprites';

export function FeedlotScene({ s, sel, setSel }: SceneProps) {
  const f = s.feedlot;
  const healthy = f.cows - f.sickCows;
  const fill = Math.min(1, f.fodder / 400);

  // Cows arranged cleanly inside the two diagonal isometric pens
  const cowPos = (i: number) => {
    const pen = i % 2;
    const idx = Math.floor(i / 2);
    return pen === 0
      ? { x: 255 + idx * 52, y: 315 + idx * 23 }
      : { x: 470 + idx * 52, y: 218 + idx * 23 };
  };

  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <ArtDefs />
      {/* Warm concrete/stone barn floor & cutaway walls matching McDonald's Videogame */}
      <rect width="1000" height="570" fill="#cfc3ae" />
      <polygon points="0,0 445,0 445,135 0,340" fill="#ece5d8" stroke="#38221e" strokeWidth="3" />
      <polygon points="445,0 1000,0 1000,255 445,135" fill="#e2d8c5" stroke="#38221e" strokeWidth="3" />
      <ellipse cx="300" cy="445" rx="54" ry="18" fill="#beb098" opacity=".55" />
      <ellipse cx="705" cy="415" rx="68" ry="22" fill="#beb098" opacity=".55" />

      {/* Back Isometric Pen (Upper-Right) */}
      <g>
        <polygon points="395,212 475,175 875,362 795,399" fill="#bfb097" stroke="#38221e" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="395,212 795,399 784,412 384,225" fill="#ffd166" stroke="#38221e" strokeWidth="2.5" strokeLinejoin="round" />
        {Array.from({ length: 8 }).map((_, i) => {
          const px = 418 + i * 54;
          const py = 202 + i * 25;
          return <line key={i} x1={px} y1={py} x2={px} y2={py - 30} stroke="#7e8a96" strokeWidth="4.5" strokeLinecap="round" />;
        })}
        <line x1="418" y1="178" x2="796" y2="354" stroke="#7e8a96" strokeWidth="4" />
      </g>

      {/* Front Isometric Pen (Lower-Left) */}
      <g>
        <polygon points="180,310 260,273 660,460 580,497" fill="#bfb097" stroke="#38221e" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="180,310 580,497 569,510 169,323" fill="#ffd166" stroke="#38221e" strokeWidth="2.5" strokeLinejoin="round" />
        {Array.from({ length: 8 }).map((_, i) => {
          const px = 203 + i * 54;
          const py = 300 + i * 25;
          return <line key={i} x1={px} y1={py} x2={px} y2={py - 30} stroke="#7e8a96" strokeWidth="4.5" strokeLinecap="round" />;
        })}
        <line x1="203" y1="276" x2="581" y2="452" stroke="#7e8a96" strokeWidth="4" />
      </g>

      {/* Big expressive Holstein Cows inside pens */}
      {Array.from({ length: f.cows }).map((_, i) => {
        const p = cowPos(i);
        return <CowSprite key={i} x={p.x} y={p.y} scale={0.86} sick={i < f.sickCows} flip={i % 2 === 1} />;
      })}
      {f.cows === 0 && (
        <g>
          <rect x="370" y="340" width="260" height="34" rx="17" fill="#fff8ec" stroke="#38221e" strokeWidth="2.5" opacity=".92" />
          <text x="500" y="362" className="label" fontSize="16">Ahır boş… Çiftlikten mera kur!</text>
        </g>
      )}

      {/* Yem-Matik Silo, Ribbed Pipes & Vitamin Vat (Left) */}
      <g className="hot" onClick={() => setSel({ k: 'silo' })}>
        <path d="M135,285 Q175,305 205,318" fill="none" stroke="#d97757" strokeWidth="14" strokeLinecap="round" />
        <path d="M165,245 Q265,215 395,215" fill="none" stroke="#d97757" strokeWidth="12" strokeLinecap="round" />
        <IsoBox x={95} y={248} dx1={42} dy1={20} dx2={-42} dy2={20} h={40} top="#ff9f43" left="#e07a32" right="#c76424" strokeWidth={2.4} />
        <rect x="64" y="88" width="62" height="174" rx="28" fill="#ff9f43" stroke="#38221e" strokeWidth="3" />
        <ellipse cx="95" cy="92" rx="31" ry="12" fill="#ffb86c" stroke="#38221e" strokeWidth="2.5" />
        <circle cx="95" cy="76" r="10" fill="#e63946" stroke="#38221e" strokeWidth="2.5" />
        {/* Glass Fodder Window */}
        <rect x="83" y="114" width="24" height="126" rx="12" fill="#38221e" />
        <rect x="86" y={117 + 120 * (1 - fill)} width="18" height={120 * fill} rx="9" fill="#ffd166" />
        {/* Translucent Vitamin Tank */}
        <rect x="148" y="196" width="38" height="58" rx="16" fill="#e9f5ff" stroke="#38221e" strokeWidth="2.5" />
        <rect x="152" y="218" width="30" height="32" rx="10" fill={f.useVitamins ? '#f15bb5' : '#cbd5e1'} />
        <rect x="38" y="328" width="120" height="44" rx="12" fill="#fff8ec" stroke="#38221e" strokeWidth="2.2" opacity=".92" />
        <text x="98" y="347" className="label" fontSize="15">Yem-Matik</text>
        <text x="98" y="365" className="label" fontSize="14">{Math.round(f.fodder)} yem</text>
        {isSel(sel, { k: 'silo' }) && <rect x="42" y="60" width="154" height="260" rx="28" className="sel" />}
      </g>

      {/* Köfte-Matik Processor & Conveyor (Upper-Right) */}
      <g className="hot" onClick={() => setSel({ k: 'machine' })}>
        <polygon points="560,78 995,274 995,326 560,130" fill="#d5c9b8" stroke="#38221e" strokeWidth="2.5" />
        <IsoBox x={645} y={38} dx1={95} dy1={45} dx2={-48} dy2={24} h={65} top="#ff9f43" left="#e07a32" right="#c76424" strokeWidth={2.6} />
        <circle cx="628" cy="110" r="21" fill="#ffd166" stroke="#38221e" strokeWidth="2.5" className={s.speed > 0 ? 'wobble' : ''} />
        <circle cx="628" cy="110" r="7" fill="#38221e" />
        <polygon points="710,93 775,123 755,163 690,133" fill="#7c4228" stroke="#38221e" strokeWidth="2.5" />
        {s.speed > 0 && f.cows > 0 && (
          <g className="steam">
            <circle cx="660" cy="28" r="10" fill="#fff8ec" opacity=".85" />
            <circle cx="674" cy="20" r="13" fill="#fff8ec" opacity=".85" />
          </g>
        )}
        <polygon points="755,146 995,258 950,283 710,171" fill="#6b4226" stroke="#38221e" strokeWidth="3" />
        <polygon points="755,146 995,258 995,272 755,160" fill="#38221e" />
        {[0, 1, 2].map(k => (
          <g key={k} className={s.speed > 0 && f.cows > 0 ? 'belt' : ''}>
            <VectorPatty x={785 + k * 65} y={173 + k * 30} scale={0.85} />
          </g>
        ))}
        <rect x="765" y="96" width="150" height="44" rx="12" fill="#fff8ec" stroke="#38221e" strokeWidth="2.2" opacity=".92" />
        <text x="840" y="115" className="label" fontSize="15">Köfte-Matik</text>
        <text x="840" y="133" className="label" fontSize="14">{f.pattiesTotal} köfte</text>
        {isSel(sel, { k: 'machine' }) && <rect x="580" y="25" width="400" height="255" rx="22" className="sel" />}
      </g>

      {/* Center Supervisor Farmer */}
      <g className="hot" onClick={() => setSel({ k: 'farmer' })}>
        <circle cx="430" cy="240" r="38" fill="#fff0" />
        <FarmerCharacter x={430} y={240} alert={f.sickCows > 0} scale={1.1} />
        {isSel(sel, { k: 'farmer' }) && <circle cx="430" cy="236" r="42" className="sel" />}
      </g>

      <rect x="330" y="516" width="380" height="32" rx="16" fill="#fff8ec" stroke="#38221e" strokeWidth="2.5" opacity=".94" filter="url(#fAO)" />
      <text x="520" y="537" className="label" fontSize="16">
        Sağlıklı: {healthy} · Hasta: {f.sickCows} · Kapasite: {f.capacity}
      </text>
    </svg>
  );
}
