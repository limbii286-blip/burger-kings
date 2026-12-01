import { isSel, type SceneProps } from './shared';
import { CowSprite } from './art/Animals';
import { FarmerCharacter } from './art/Characters';
import { VectorPatty } from './art/Sprites';

export function FeedlotScene({ s, sel, setSel }: SceneProps) {
  const f = s.feedlot;
  const fill = Math.min(1, f.fodder / 400);

  const cowPos = (i: number) => {
    const pen = i % 2;
    const idx = Math.floor(i / 2);
    return pen === 0
      ? { x: 255 + idx * 54, y: 315 + idx * 24 }
      : { x: 465 + idx * 54, y: 215 + idx * 24 };
  };

  return (
    <svg className="scene" viewBox="0 0 1000 570">
      {/* Full-bleed off-white cutaway walls & taupe concrete floor */}
      <rect width="1000" height="570" fill="#B5AA92" />
      <polygon points="0,0 440,0 440,130 0,320" fill="#EFEFEF" />
      <polygon points="440,0 1000,0 1000,260 440,130" fill="#E3E3E3" />
      <line x1="440" y1="0" x2="440" y2="130" stroke="#C8C8C8" strokeWidth="2.5" />

      {/* Subtle organic concrete floor blotches */}
      <ellipse cx="265" cy="430" rx="52" ry="18" fill="#A49981" />
      <ellipse cx="695" cy="425" rx="64" ry="22" fill="#A49981" />
      <ellipse cx="470" cy="485" rx="45" ry="15" fill="#A49981" />

      {/* Back Parallel Diagonal Pen */}
      <g>
        <polygon points="392,205 478,168 880,356 794,394" fill="#8C826E" />
        {/* Lumpy bright yellow hay trough */}
        <path
          d="M386,204 Q440,224 495,252 Q560,280 620,310 Q690,340 792,390 L780,406 Q680,356 610,326 Q545,296 485,268 Q430,240 376,220 Z"
          fill="#E6D445"
        />
        {/* Metallic silver fence bars */}
        {Array.from({ length: 9 }).map((_, i) => {
          const px = 408 + i * 52;
          const py = 198 + i * 24;
          return <line key={i} x1={px} y1={py} x2={px} y2={py - 36} stroke="#9BA4AE" strokeWidth="4" strokeLinecap="round" />;
        })}
        <line x1="408" y1="164" x2="824" y2="356" stroke="#858E96" strokeWidth="3.5" />
        <line x1="408" y1="180" x2="824" y2="372" stroke="#9BA4AE" strokeWidth="2.5" />
      </g>

      {/* Front Parallel Diagonal Pen */}
      <g>
        <polygon points="168,308 254,271 656,459 570,497" fill="#8C826E" />
        <path
          d="M162,307 Q216,327 271,355 Q336,383 396,413 Q466,443 568,493 L556,509 Q456,459 386,429 Q321,399 261,371 Q206,343 152,323 Z"
          fill="#E6D445"
        />
        {Array.from({ length: 9 }).map((_, i) => {
          const px = 184 + i * 52;
          const py = 301 + i * 24;
          return <line key={i} x1={px} y1={py} x2={px} y2={py - 36} stroke="#9BA4AE" strokeWidth="4" strokeLinecap="round" />;
        })}
        <line x1="184" y1="267" x2="600" y2="459" stroke="#858E96" strokeWidth="3.5" />
        <line x1="184" y1="283" x2="600" y2="475" stroke="#9BA4AE" strokeWidth="2.5" />
      </g>

      {/* Big golden-brown cows inside pens */}
      {Array.from({ length: f.cows }).map((_, i) => {
        const p = cowPos(i);
        return <CowSprite key={i} x={p.x} y={p.y} scale={0.92} sick={i < f.sickCows} flip={i % 2 === 1} />;
      })}

      {/* Yem-Matik Silo, Ribbed Pipes & Glowing Pink Vitamin Cylinder (Left) */}
      <g className="hot" onClick={() => setSel({ k: 'silo' })}>
        {/* Ribbed orange pipes */}
        <path d="M52,0 L95,55" stroke="#C45A16" strokeWidth="22" strokeLinecap="round" />
        <path d="M135,55 L265,0" stroke="#D96B27" strokeWidth="20" strokeLinecap="round" />
        <path d="M98,270 Q135,292 168,312" fill="none" stroke="#B85314" strokeWidth="18" strokeLinecap="round" />
        <path d="M235,205 Q295,180 392,202" fill="none" stroke="#B85314" strokeWidth="14" strokeLinecap="round" />
        <path d="M235,205 Q295,180 392,202" fill="none" stroke="#D96B27" strokeWidth="14" strokeDasharray="4 6" strokeLinecap="round" />

        {/* Silo pedestal */}
        <polygon points="52,238 110,210 168,238 110,266" fill="#F28530" />
        <polygon points="52,238 110,266 110,298 52,270" fill="#D96B27" />
        <polygon points="168,238 110,266 110,298 168,270" fill="#B85314" />

        {/* Tapered orange cylindrical silo */}
        <path d="M72,72 C72,42 148,42 148,72 L144,218 C144,242 76,242 76,218 Z" fill="#E87424" />
        <path d="M110,50 C134,50 148,60 148,72 L144,218 C144,232 128,238 110,238 Z" fill="#D1621B" />
        <ellipse cx="110" cy="48" rx="14" ry="12" fill="#B81D24" />

        {/* Recessed bevelled fodder level window */}
        <rect x="114" y="88" width="18" height="122" rx="9" fill="#524A42" />
        <rect x="117" y={91 + 116 * (1 - fill)} width="12" height={116 * fill} rx="6" fill="#E6D445" />

        {/* Pink/Magenta Glass Vitamin Cylinder */}
        <polygon points="196,204 226,188 256,204 226,220" fill="#F28530" />
        <polygon points="196,204 226,220 226,244 196,228" fill="#D96B27" />
        <polygon points="256,204 226,220 226,244 256,228" fill="#B85314" />
        <rect x="206" y="138" width="40" height="68" rx="20" fill="#E6EEF5" opacity="0.88" />
        <rect x="208" y="158" width="36" height="46" rx="14" fill={f.useVitamins ? '#E048B8' : '#D880C8'} opacity={f.useVitamins ? 0.95 : 0.72} />
        <rect x="212" y="146" width="6" height="52" rx="3" fill="#FFF" opacity="0.55" />

        {isSel(sel, { k: 'silo' }) && (
          <rect x="46" y="34" width="218" height="270" rx="24" fill="#9AE8FF" fillOpacity="0.18" stroke="#9AE8FF" strokeWidth="3.5" />
        )}
      </g>

      {/* Köfte-Matik Processor, Accordion Bellows & Long Slatted Conveyor (Upper-Right) */}
      <g className="hot" onClick={() => setSel({ k: 'machine' })}>
        {/* Stepped concrete platform */}
        <polygon points="480,55 995,295 995,350 480,110" fill="#DCDCDC" />
        <polygon points="480,110 995,350 995,365 480,125" fill="#BEBEBE" />

        {/* Orange processor block */}
        <polygon points="590,10 685,0 740,26 740,108 665,146 590,110" fill="#E87424" />
        <polygon points="590,26 665,64 665,146 590,110" fill="#D1621B" />
        <polygon points="665,64 740,26 740,108 665,146" fill="#B85314" />
        {/* Pulley wheel */}
        <ellipse cx="622" cy="96" rx="18" ry="22" fill="#8C4319" className={s.speed > 0 ? 'wobble' : ''} />
        <ellipse cx="622" cy="96" rx="8" ry="10" fill="#D96B27" />

        {/* Segmented dark-brown rubber accordion bellows */}
        {[0, 1, 2, 3].map(k => (
          <polygon
            key={k}
            points={`${688 + k * 14},${82 + k * 7} ${710 + k * 14},${70 + k * 7} ${710 + k * 14},${112 + k * 7} ${688 + k * 14},${124 + k * 7}`}
            fill={k % 2 === 0 ? '#5C3118' : '#784222'}
          />
        ))}
        {/* Square orange output chute */}
        <polygon points="738,94 785,116 785,168 738,146" fill="#E87424" />
        <polygon points="748,108 775,120 775,154 748,142" fill="#4A2612" />

        {/* Long slatted diagonal conveyor belt */}
        <polygon points="760,152 1000,264 955,294 715,182" fill="#733D1E" />
        <polygon points="715,182 955,294 955,308 715,196" fill="#4F2812" />
        {[0, 1, 2].map(k => (
          <g key={k} className={s.speed > 0 && f.cows > 0 ? 'belt' : ''}>
            <VectorPatty x={795 + k * 66} y={182 + k * 31} scale={0.85} />
          </g>
        ))}

        {isSel(sel, { k: 'machine' }) && (
          <polygon points="575,5 990,198 955,315 575,135" fill="#9AE8FF" fillOpacity="0.18" stroke="#9AE8FF" strokeWidth="3.5" />
        )}
      </g>

      {/* Center Walkway Farmer */}
      <g className="hot" onClick={() => setSel({ k: 'farmer' })}>
        <circle cx="595" cy="245" r="38" fill="#fff0" />
        <FarmerCharacter x={595} y={245} alert={f.sickCows > 0} scale={1.12} />
        {isSel(sel, { k: 'farmer' }) && <circle cx="595" cy="242" r="40" className="sel" />}
      </g>
    </svg>
  );
}
