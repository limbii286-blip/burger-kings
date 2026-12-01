import { isSel, type SceneProps } from './shared';
import { BoardExecutive, MarketingCreative, PROfficer } from './art/Characters';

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

      {/* Exterior green lawn at top-right */}
      <rect width="1000" height="570" fill="#76A83E" />

      {/* 1. Yönetim Kurulu (Top-Center Dusty-Rose Checkered Boardroom) */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'board' })}>
        <polygon points="100,122 395,-26 882,216 588,364" fill="url(#boardFloor)" />
        {/* Thick cutaway isometric back walls */}
        <polygon points="100,48 395,-98 395,-26 100,122" fill="#EFEFEF" />
        <polygon points="395,-98 882,144 882,216 395,-26" fill="#DEDEDE" />

        {/* White tripod projector screen with bold green UP / red DOWN arrow */}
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

        {/* Standing CEO Presenter */}
        <BoardExecutive x={352} y={48} hair="#6E7278" sitting={false} scale={0.95} />

        {/* Long Walnut Conference Table & Seated Execs */}
        <BoardExecutive x={448} y={66} hair="#9C9EA2" scale={0.9} />
        <BoardExecutive x={512} y={98} hair="#D4A373" hairStyle="bald" scale={0.9} />
        <BoardExecutive x={576} y={130} hair="#1A1412" scale={0.9} />
        <BoardExecutive x={640} y={162} hair="#8D5524" scale={0.9} />

        <polygon points="355,100 412,72 672,202 615,230" fill="#7C4A22" />
        <polygon points="355,100 615,230 615,244 355,114" fill="#593215" />

        <BoardExecutive x={422} y={136} hair="#9C9EA2" hairStyle="bald" scale={0.92} />
        <BoardExecutive x={486} y={168} hair="#6B3E26" scale={0.92} />
        <BoardExecutive x={550} y={200} hair="#C4C4C4" scale={0.92} />

        {isSel(sel, { k: 'room', room: 'board' }) && (
          <polygon points="104,122 395,-22 876,216 588,360" fill="#9AE8FF" fillOpacity="0.22" stroke="#9AE8FF" strokeWidth="3.5" />
        )}
      </g>

      {/* 2. Pazarlama Stüdyosu (Middle-Left Blue-Grey Creative Floor) */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'marketing' })}>
        <polygon points="0,175 100,122 588,364 335,495 0,328" fill="url(#mktFloor)" />
        {/* Dividing white wall */}
        <polygon points="100,122 588,364 588,292 100,48" fill="#F2F2F2" />
        <polygon points="100,48 588,292 596,288 108,44" fill="#C7C7C7" />
        {/* Paper sketches taped to wall */}
        <polygon points="222,126 254,142 254,174 222,158" fill="#FFF" />
        <polygon points="292,162 324,178 324,210 292,194" fill="#FFF" />

        {/* Drafting easel */}
        <polygon points="26,188 122,140 122,192 26,240" fill="#EFEFEF" stroke="#9AA0A6" strokeWidth="2" />
        {/* 2 Blue Desks with Retro CRT Monitors */}
        <polygon points="16,296 92,258 142,283 66,321" fill="#3A66B0" />
        <polygon points="16,296 66,321 66,356 16,331" fill="#2A4D8A" />
        <rect x="64" y="248" width="32" height="28" rx="4" fill="#3A8DDE" />
        <rect x="68" y="252" width="22" height="18" fill="#BFE9FF" />

        <polygon points="315,326 392,288 442,313 365,351" fill="#3A66B0" />
        <polygon points="315,326 365,351 365,386 315,361" fill="#2A4D8A" />
        <rect x="352" y="280" width="32" height="28" rx="4" fill="#3A8DDE" />
        <rect x="356" y="284" width="22" height="18" fill="#32363B" />

        {/* 3 Creative Designers */}
        <MarketingCreative x={115} y={310} variant="green" scale={0.98} />
        <MarketingCreative x={208} y={248} variant="pink" scale={0.96} />
        <MarketingCreative x={225} y={405} variant="mohawk" scale={0.98} />

        {isSel(sel, { k: 'room', room: 'marketing' }) && (
          <polygon points="4,176 100,126 582,364 335,490 4,326" fill="#9AE8FF" fillOpacity="0.22" stroke="#9AE8FF" strokeWidth="3.5" />
        )}
      </g>

      {/* 3. Halkla İlişkiler Ofisi (Bottom-Right Pale Sage PR Floor) */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'pr' })}>
        <polygon points="335,495 882,216 1000,275 1000,570 485,570" fill="url(#prFloor)" />
        {/* Dividing white wall with doorway & framed painting */}
        <polygon points="335,495 882,216 882,144 335,423" fill="#E6E6E6" />
        <polygon points="335,423 882,144 874,140 327,419" fill="#C7C7C7" />
        <polygon points="512,354 560,330 560,368 512,392" fill="#4B8EC2" stroke="#FFF" strokeWidth="3" />

        {/* Tall dark-green metal filing cabinets on right wall */}
        <polygon points="852,188 898,165 928,180 882,203" fill="#4A7A4A" />
        <polygon points="852,188 882,203 882,265 852,250" fill="#355E35" />
        <polygon points="882,203 928,180 928,242 882,265" fill="#2A4D2A" />

        {/* PR Officers + 2 Forest-Green Desks with Beige CRTs */}
        <PROfficer x={645} y={356} variant="glasses" scale={0.98} />
        <polygon points="598,390 682,348 730,372 646,414" fill="#3A6B3A" />
        <polygon points="598,390 646,414 646,454 598,430" fill="#2B522B" />
        <rect x="668" y="330" width="32" height="28" rx="3" fill="#F2E4B8" />
        <rect x="642" y="378" width="22" height="14" rx="2" fill="#E8ECEF" />

        <PROfficer x={845} y={280} variant="suit" scale={0.98} />
        <polygon points="760,315 844,273 892,297 808,339" fill="#3A6B3A" />
        <polygon points="760,315 808,339 808,379 760,355" fill="#2B522B" />
        <rect x="772" y="256" width="32" height="28" rx="3" fill="#F2E4B8" />

        {isSel(sel, { k: 'room', room: 'pr' }) && (
          <polygon points="340,495 882,220 996,277 996,566 488,566" fill="#9AE8FF" fillOpacity="0.22" stroke="#9AE8FF" strokeWidth="3.5" />
        )}
      </g>
    </svg>
  );
}
