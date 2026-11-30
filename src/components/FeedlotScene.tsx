import bgFeedlot from '../assets/bg-feedlot.jpg';
import { isSel, type SceneProps } from './shared';
import { ArtDefs, ChibiFarmer, VectorCow, VectorPatty } from './art/Sprites';

export function FeedlotScene({ s, sel, setSel }: SceneProps) {
  const f = s.feedlot;
  const healthy = f.cows - f.sickCows;
  const fill = Math.min(1, f.fodder / 400);

  // Cows positioned cleanly inside the two diagonal 3D pens in bg-feedlot.jpg
  const cowPos = (i: number) => {
    const pen = i % 2;
    const idx = Math.floor(i / 2);
    return pen === 0
      ? { x: 240 + idx * 45, y: 315 - idx * 24 }
      : { x: 405 + idx * 45, y: 400 - idx * 24 };
  };

  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <ArtDefs />
      <image href={bgFeedlot} x="0" y="0" width="1000" height="570" preserveAspectRatio="xMidYMid slice" />

      {/* Cows inside the 3D pens */}
      {Array.from({ length: f.cows }).map((_, i) => {
        const p = cowPos(i);
        return <VectorCow key={i} x={p.x} y={p.y} scale={0.82} sick={i < f.sickCows} flip={i % 2 === 1} />;
      })}
      {f.cows === 0 && (
        <g>
          <rect x="370" y="340" width="260" height="34" rx="17" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2.5" opacity=".92" />
          <text x="500" y="362" className="label" fontSize="16">Ahır boş… Çiftlikten mera kur!</text>
        </g>
      )}

      {/* Yem-Matik Silo Hitbox & Live Fodder/Vitamin Overlay (Left) */}
      <g className="hot" onClick={() => setSel({ k: 'silo' })}>
        <rect x="210" y="30" width="210" height="230" rx="28" fill="#fff0" />
        {/* Live fodder level indicator bar next to silo */}
        <rect x="206" y="106" width="14" height="96" rx="7" fill="#2b1b1a" stroke="#fff8ec" strokeWidth="2" />
        <rect x="208" y={108 + 92 * (1 - fill)} width="10" height={92 * fill} rx="5" fill="#ffd166" />
        {/* Vitamin active glow */}
        {f.useVitamins && (
          <circle cx="406" cy="176" r="24" fill="#ff5ccd" opacity=".32" className="wobble" />
        )}
        <rect x="235" y="250" width="128" height="26" rx="13" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2" opacity=".94" />
        <text x="299" y="268" className="label" fontSize="14">Yem: {Math.round(f.fodder)}</text>
        {isSel(sel, { k: 'silo' }) && <rect x="225" y="32" width="195" height="206" rx="28" className="sel" />}
      </g>

      {/* Köfte-Matik Machine & Conveyor Hitbox (Upper-Right) */}
      <g className="hot" onClick={() => setSel({ k: 'machine' })}>
        <polygon points="570,50 915,215 915,345 570,180" fill="#fff0" />
        {[0, 1, 2].map(k => (
          <g key={k} className={s.speed > 0 && f.cows > 0 ? 'belt' : ''}>
            <VectorPatty x={745 + k * 42} y={248 + k * 21} scale={0.78} />
          </g>
        ))}
        <rect x="735" y="110" width="154" height="26" rx="13" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2" opacity=".92" />
        <text x="812" y="128" className="label" fontSize="14">Köfte: {f.pattiesTotal}</text>
        {isSel(sel, { k: 'machine' }) && <rect x="572" y="52" width="330" height="265" rx="24" className="sel" />}
      </g>

      {/* Center Supervisor Farmer */}
      <g className="hot" onClick={() => setSel({ k: 'farmer' })}>
        <circle cx="540" cy="240" r="36" fill="#fff0" />
        <ChibiFarmer x={540} y={240} alert={f.sickCows > 0} scale={1.1} />
        {isSel(sel, { k: 'farmer' }) && <circle cx="540" cy="236" r="38" className="sel" />}
      </g>

      {/* Bottom status pill */}
      <rect x="330" y="516" width="380" height="32" rx="16" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2.5" opacity=".94" filter="url(#fAO)" />
      <text x="520" y="537" className="label" fontSize="16">
        Sağlıklı: {healthy} · Hasta: {f.sickCows} · Kapasite: {f.capacity}
      </text>
    </svg>
  );
}
