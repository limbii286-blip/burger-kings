import { isSel, type SceneProps } from './shared';
import { BoardExecutive, MarketingCreative, PROfficer } from './art/Characters';

/** Terracotta high-back isometric boardroom chair */
const BoardChair = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x},${y})`}>
    <polygon points="-10,-18 4,-25 14,-20 0,-13" fill="#B84A27" />
    <polygon points="-10,-18 0,-13 0,8 -10,3" fill="#9E3A1B" />
    <polygon points="0,-13 14,-20 14,1 0,8" fill="#C95834" />
  </g>
);

/** Detailed 3D isometric CRT monitor + keyboard */
const IsoCRT = ({ x, y, body, screen }: { x: number; y: number; body: string; screen: string }) => (
  <g transform={`translate(${x},${y})`}>
    {/* Monitor base */}
    <polygon points="-10,6 4,-1 14,4 0,11" fill="#8C9298" />
    {/* Back casing */}
    <polygon points="-14,-18 2,-26 16,-19 0,-11" fill={body} />
    <polygon points="0,-11 16,-19 16,1 0,9" fill={body} opacity="0.82" />
    {/* Front bezel & tilted screen */}
    <polygon points="-14,-18 0,-11 0,9 -14,2" fill={body} />
    <polygon points="-12,-14 -2,-9 -2,5 -12,0" fill={screen} />
    {/* Keyboard */}
    <polygon points="-16,12 -4,6 6,11 -6,17" fill="#E8ECEF" />
  </g>
);

export function HeadquartersScene({ s, sel, setSel }: SceneProps) {
  const last = s.history[s.history.length - 1];
  const up = !last || last.net >= 0;

  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <defs>
        <pattern id="boardFloor" width="44" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(26.5)">
          <rect width="44" height="22" fill="#C9A6A1" />
          <rect width="22" height="11" fill="#BD9792" />
          <rect x="22" y="11" width="22" height="11" fill="#BD9792" />
        </pattern>
        <pattern id="mktFloor" width="44" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(26.5)">
          <rect width="44" height="22" fill="#9AA9B8" />
          <rect width="22" height="11" fill="#8F9EAE" />
          <rect x="22" y="11" width="22" height="11" fill="#8F9EAE" />
        </pattern>
        <pattern id="prFloor" width="44" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(26.5)">
          <rect width="44" height="22" fill="#C3CDC4" />
          <rect width="22" height="11" fill="#B6C2B7" />
          <rect x="22" y="11" width="22" height="11" fill="#B6C2B7" />
        </pattern>
      </defs>

      <rect width="1000" height="570" fill="#76A83E" />

      {/* 1. Yönetim Kurulu (Top-Center Boardroom) */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'board' })}>
        <polygon points="100,122 395,-26 882,216 588,364" fill="url(#boardFloor)" />
        <polygon points="100,48 395,-98 395,-26 100,122" fill="#EFEFEF" />
        <polygon points="395,-98 882,144 882,216 395,-26" fill="#DEDEDE" />

        {/* Tripod projector screen */}
        <g>
          <line x1="275" y1="82" x2="262" y2="115" stroke="#7A7E82" strokeWidth="3" />
          <line x1="275" y1="82" x2="288" y2="115" stroke="#7A7E82" strokeWidth="3" />
          <polygon points="240,12 314,-24 314,52 240,88" fill="#FFFFFF" stroke="#8C9096" strokeWidth="2.5" />
          <g transform="translate(277,32)">
            {up ? (
              <polygon points="0,-18 14,-2 6,-2 6,16 -6,16 -6,-2 -14,-2" fill="#4CD137" />
            ) : (
              <polygon points="0,18 14,2 6,2 6,-16 -6,-16 -6,2 -14,2" fill="#E63946" />
            )}
          </g>
        </g>

        <g className="idle">
          <BoardExecutive x={352} y={48} hair="#6E7278" sitting={false} scale={0.95} />
        </g>

        {/* Back-row chairs & executives */}
        <BoardChair x={450} y={64} />
        <BoardExecutive x={448} y={66} hair="#9C9EA2" scale={0.9} />
        <BoardChair x={514} y={96} />
        <BoardExecutive x={512} y={98} hair="#D4A373" hairStyle="bald" scale={0.9} />
        <BoardChair x={578} y={128} />
        <BoardExecutive x={576} y={130} hair="#1A1412" scale={0.9} />
        <BoardChair x={642} y={160} />
        <BoardExecutive x={640} y={162} hair="#8D5524" scale={0.9} />

        {/* Walnut conference table */}
        <polygon points="355,100 412,72 672,202 615,230" fill="#7C4A22" />
        <polygon points="355,100 615,230 615,244 355,114" fill="#593215" />

        {/* Front-row executives & chairs */}
        <BoardExecutive x={422} y={136} hair="#9C9EA2" hairStyle="bald" scale={0.92} />
        <BoardChair x={422} y={154} />
        <BoardExecutive x={486} y={168} hair="#6B3E26" scale={0.92} />
        <BoardChair x={486} y={186} />
        <BoardExecutive x={550} y={200} hair="#C4C4C4" scale={0.92} />
        <BoardChair x={550} y={218} />

        {isSel(sel, { k: 'room', room: 'board' }) && (
          <polygon points="104,122 395,-22 876,216 588,360" fill="#9AE8FF" fillOpacity="0.22" stroke="#9AE8FF" strokeWidth="3.5" />
        )}
      </g>

      {/* 2. Pazarlama Stüdyosu (Middle-Left Blue-Grey Creative Floor) */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'marketing' })}>
        <polygon points="0,175 100,122 588,364 335,495 0,328" fill="url(#mktFloor)" />
        <polygon points="100,122 588,364 588,292 100,48" fill="#F2F2F2" />
        <polygon points="100,48 588,292 596,288 108,44" fill="#C7C7C7" />

        {/* Wall sketches with doodles */}
        <g>
          <polygon points="222,126 258,144 258,178 222,160" fill="#FFF" />
          <path d="M228,140 Q240,144 252,154 M228,150 L248,162" stroke="#333" strokeWidth="1.8" fill="none" />
          <polygon points="292,162 328,180 328,214 292,196" fill="#FFF" />
          <circle cx="310" cy="186" r="6" fill="none" stroke="#D92626" strokeWidth="1.8" />
          <path d="M298,182 L322,196" stroke="#333" strokeWidth="1.8" />
        </g>

        {/* Drafting easel with burger sketch */}
        <g>
          <polygon points="26,188 122,140 122,192 26,240" fill="#EFEFEF" stroke="#9AA0A6" strokeWidth="2" />
          <line x1="45" y1="230" x2="38" y2="255" stroke="#7A7E82" strokeWidth="3" />
          <line x1="102" y1="202" x2="108" y2="226" stroke="#7A7E82" strokeWidth="3" />
          <path d="M44,200 Q65,180 86,192 M46,208 L86,200" stroke="#333" strokeWidth="2" fill="none" />
        </g>

        {/* Left blue desk + 3D CRT + designer sitting cleanly in front-right */}
        <polygon points="16,296 92,258 142,283 66,321" fill="#3A66B0" />
        <polygon points="16,296 66,321 66,356 16,331" fill="#2A4D8A" />
        <polygon points="66,321 142,283 142,318 66,356" fill="#234175" />
        <IsoCRT x={78} y={272} body="#4FA4FF" screen="#BFE9FF" />

        {/* Right blue desk + 3D CRT */}
        <polygon points="315,326 392,288 442,313 365,351" fill="#3A66B0" />
        <polygon points="315,326 365,351 365,386 315,361" fill="#2A4D8A" />
        <polygon points="365,351 442,313 442,348 365,386" fill="#234175" />
        <IsoCRT x={374} y={302} body="#4FA4FF" screen="#2B3036" />

        {/* 3 Creative Designers cleanly spaced */}
        <g className="idle"><MarketingCreative x={125} y={335} variant="green" scale={0.98} /></g>
        <g className="idle"><MarketingCreative x={212} y={248} variant="pink" scale={0.96} /></g>
        <g className="idle"><MarketingCreative x={225} y={405} variant="mohawk" scale={0.98} /></g>

        {isSel(sel, { k: 'room', room: 'marketing' }) && (
          <polygon points="4,176 100,126 582,364 335,490 4,326" fill="#9AE8FF" fillOpacity="0.22" stroke="#9AE8FF" strokeWidth="3.5" />
        )}
      </g>

      {/* 3. Halkla İlişkiler Ofisi (Bottom-Right Pale Sage PR Floor) */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'pr' })}>
        <polygon points="335,495 882,216 1000,275 1000,570 485,570" fill="url(#prFloor)" />
        <polygon points="335,495 882,216 882,144 335,423" fill="#E6E6E6" />
        <polygon points="335,423 882,144 874,140 327,419" fill="#C7C7C7" />
        <polygon points="512,354 560,330 560,368 512,392" fill="#4B8EC2" stroke="#FFF" strokeWidth="3" />

        {/* Tall dark-green metal filing cabinets with drawer pulls */}
        <polygon points="852,188 898,165 928,180 882,203" fill="#4A7A4A" />
        <polygon points="852,188 882,203 882,265 852,250" fill="#355E35" />
        <polygon points="882,203 928,180 928,242 882,265" fill="#2A4D2A" />
        <line x1="858" y1="210" x2="876" y2="219" stroke="#C4D4C4" strokeWidth="2" />
        <line x1="858" y1="230" x2="876" y2="239" stroke="#C4D4C4" strokeWidth="2" />

        {/* PR Officers rendered BEFORE their desks so they sit naturally behind them */}
        <PROfficer x={645} y={356} variant="glasses" scale={0.98} />
        <polygon points="598,390 682,348 730,372 646,414" fill="#3A6B3A" />
        <polygon points="598,390 646,414 646,454 598,430" fill="#2B522B" />
        <polygon points="646,414 730,372 730,412 646,454" fill="#234523" />
        <IsoCRT x={682} y={354} body="#EFE2B8" screen="#32363B" />
        <polygon points="638,384 654,376 664,381 648,389" fill="#E8ECEF" />

        <PROfficer x={848} y={264} variant="suit" scale={0.98} />
        <polygon points="760,315 844,273 892,297 808,339" fill="#3A6B3A" />
        <polygon points="760,315 808,339 808,379 760,355" fill="#2B522B" />
        <polygon points="808,339 892,297 892,337 808,379" fill="#234523" />
        <IsoCRT x={788} y={282} body="#EFE2B8" screen="#32363B" />

        {isSel(sel, { k: 'room', room: 'pr' }) && (
          <polygon points="340,495 882,220 996,277 996,566 488,566" fill="#9AE8FF" fillOpacity="0.22" stroke="#9AE8FF" strokeWidth="3.5" />
        )}
      </g>
    </svg>
  );
}
