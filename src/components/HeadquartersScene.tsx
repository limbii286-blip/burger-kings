import bgHq from '../assets/bg-hq.jpg';
import { isSel, type SceneProps } from './shared';
import { ArtDefs, ChibiExec } from './art/Sprites';

export function HeadquartersScene({ s, sel, setSel }: SceneProps) {
  const last = s.history[s.history.length - 1];
  const up = !last || last.net >= 0;
  const hasCampaign = Object.values(s.hq.campaigns).filter(Boolean).length;
  const hasPr = Object.values(s.hq.pr).filter(Boolean).length;

  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <ArtDefs />
      <image href={bgHq} x="0" y="0" width="1000" height="570" preserveAspectRatio="xMidYMid slice" />

      {/* 1. Yönetim Odası (Upper-Left 3D Lavender Room) */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'board' })}>
        <polygon points="85,120 330,15 555,145 315,285" fill="#fff0" />
        {/* Live Trend Overlay on the 3D Dark-Navy Wall Monitor */}
        <g transform="translate(428,96) skewY(24)">
          <rect x="0" y="0" width="66" height="36" rx="4" fill="#102542" opacity=".92" />
          <polyline
            points="6,28 22,18 38,22 58,8"
            fill="none"
            stroke={up ? '#4cd137' : '#ff5252'}
            strokeWidth="3.5"
            strokeLinecap="round"
            transform={up ? '' : 'translate(0,36) scale(1,-1)'}
          />
        </g>
        <ChibiExec x={275} y={145} shirt="#3a8dde" hair="#d4a373" scale={0.78} />
        <ChibiExec x={360} y={185} shirt="#2b2d42" hair="#4a2c2a" scale={0.78} />
        <rect x="175" y="284" width="150" height="26" rx="13" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2.2" opacity=".94" filter="url(#fAO)" />
        <text x="250" y="302" className="label" fontSize="14">Yönetim Odası</text>
        {isSel(sel, { k: 'room', room: 'board' }) && (
          <polygon points="118,155 342,30 536,138 292,276" className="sel" />
        )}
      </g>

      {/* 2. Pazarlama Stüdyosu (Bottom-Center Coral Room) */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'marketing' })}>
        <polygon points="315,290 455,215 610,310 470,490 315,400" fill="#fff0" />
        <ChibiExec x={445} y={360} shirt="#f15bb5" hair="#6ab04c" scale={0.78} />
        <rect x="360" y="455" width="190" height="28" rx="14" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2.2" opacity=".94" filter="url(#fAO)" />
        <text x="455" y="474" className="label" fontSize="14">Pazarlama · {hasCampaign} aktif</text>
        {isSel(sel, { k: 'room', room: 'marketing' }) && (
          <polygon points="315,300 450,220 600,315 470,480 315,392" className="sel" />
        )}
      </g>

      {/* 3. Halkla İlişkiler Ofisi (Right Mint Room) */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'pr' })}>
        <polygon points="610,275 760,195 925,295 770,475 610,375" fill="#fff0" />
        <ChibiExec x={715} y={325} shirt="#3a8dde" hair="#4a2c2a" scale={0.78} />
        <ChibiExec x={815} y={365} shirt="#6ab04c" hair="#ffd166" scale={0.78} />
        <rect x="665" y="440" width="200" height="28" rx="14" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2.2" opacity=".94" filter="url(#fAO)" />
        <text x="765" y="459" className="label" fontSize="14">Halkla İlişkiler · {hasPr} aktif</text>
        {isSel(sel, { k: 'room', room: 'pr' }) && (
          <polygon points="615,280 760,202 918,298 770,468 615,372" className="sel" />
        )}
      </g>

      {/* Upper-Right Glossy KPI Plaque */}
      <g filter="url(#fAO)">
        <rect x="655" y="68" width="310" height="145" rx="20" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="3" opacity=".96" />
        <text x="810" y="100" className="label" fontSize="19">Marka Bilinirliği</text>
        <rect x="682" y="114" width="256" height="20" rx="10" fill="#0002" stroke="#4a2c2a" strokeWidth="1.6" />
        <rect x="682" y="114" width={Math.max(12, (256 * s.hq.brand) / 100)} height="20" rx="10" fill="url(#gGold3d)" />
        <text x="810" y="162" className="label" fontSize="16">Aylık talep: ~{Math.round(30 + s.hq.brand * 0.9)} müşteri</text>
        <text x="810" y="192" className="label" fontSize="15">
          {last ? `Geçen ay net: ₺${Math.round(last.net).toLocaleString('tr-TR')}` : 'Henüz ay sonu olmadı'}
        </text>
      </g>
    </svg>
  );
}
