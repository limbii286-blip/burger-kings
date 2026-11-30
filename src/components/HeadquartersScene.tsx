import { isSel, type SceneProps } from './shared';
import { CreativeCharacter, ExecutiveCharacter, PRCharacter } from './art/Characters';
import { ArtDefs, IsoBox, VectorBurger } from './art/Sprites';

export function HeadquartersScene({ s, sel, setSel }: SceneProps) {
  const last = s.history[s.history.length - 1];
  const up = !last || last.net >= 0;
  const hasCampaign = Object.values(s.hq.campaigns).filter(Boolean).length;
  const hasPr = Object.values(s.hq.pr).filter(Boolean).length;

  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <ArtDefs />
      {/* Bold slate corporate floor background (no Barbie pink/lavender!) */}
      <rect width="1000" height="570" fill="#d8dee9" />

      {/* 1. Yönetim Kurulu (Upper-Left: Warm Slate & Mahogany Boardroom) */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'board' })} filter="url(#fAO)">
        <rect x="38" y="34" width="510" height="240" rx="14" fill="#e8ecf2" stroke="#38221e" strokeWidth="3.5" />
        <rect x="38" y="34" width="510" height="58" rx="12" fill="#4c566a" stroke="#38221e" strokeWidth="3" />
        {/* Wall Projector Screen */}
        <rect x="330" y="48" width="196" height="112" rx="8" fill="#1d3557" stroke="#38221e" strokeWidth="3" />
        <polyline
          points="348,140 396,110 440,122 498,72"
          fill="none"
          stroke={up ? '#4cd137' : '#ff5252'}
          strokeWidth="6"
          strokeLinecap="round"
          transform={up ? '' : 'translate(0,218) scale(1,-1)'}
        />
        <text x="428" y="150" className="label" fontSize="14" style={{ fill: '#fff' }}>
          {up ? 'Kâr Yükseliyor' : 'Zarar Var'}
        </text>
        {/* Execs & Mahogany Table */}
        <ExecutiveCharacter x={125} y={132} shirt="#2b2d42" hair="#d4a373" glasses scale={0.9} />
        <ExecutiveCharacter x={225} y={132} shirt="#355c7d" hair="#4a2c2a" scale={0.9} />
        <ellipse cx="180" cy="182" rx="108" ry="38" fill="#6b3e26" stroke="#38221e" strokeWidth="3.5" />
        <ellipse cx="180" cy="176" rx="104" ry="34" fill="#8d5524" />
        <ExecutiveCharacter x={132} y={208} shirt="#2b2d42" hair="#2b2d42" scale={0.9} />
        <ExecutiveCharacter x={232} y={208} shirt="#4c566a" hair="#bc6c25" glasses scale={0.9} />
        {/* Potted plant */}
        <polygon points="60,92 84,92 80,114 64,114" fill="#b35c3e" stroke="#38221e" strokeWidth="2" />
        <circle cx="72" cy="80" r="14" fill="url(#gLeaf3d)" stroke="#38221e" strokeWidth="2" />
        <rect x="195" y="248" width="190" height="24" rx="12" fill="#2b2d42" stroke="#ffd166" strokeWidth="2" />
        <text x="290" y="264" className="label" fontSize="14" style={{ fill: '#ffd166' }}>Yönetim Kurulu</text>
        {isSel(sel, { k: 'room', room: 'board' }) && (
          <rect x="34" y="30" width="518" height="248" rx="16" className="sel" />
        )}
      </g>

      {/* 2. Pazarlama Stüdyosu (Bottom-Center-Left: Bold Fast-Food Crimson & Amber Agency) */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'marketing' })} filter="url(#fAO)">
        <rect x="275" y="294" width="335" height="192" rx="16" fill="#fbe2c4" stroke="#38221e" strokeWidth="3.5" />
        <rect x="275" y="294" width="335" height="46" rx="14" fill="#d62828" stroke="#38221e" strokeWidth="3" />
        {/* Framed Ad Storyboard Poster */}
        <rect x="298" y="302" width="46" height="32" rx="4" fill="#fff8ec" stroke="#38221e" strokeWidth="2" />
        <VectorBurger x={321} y={319} scale={0.7} />
        <IsoBox x={345} y={392} dx1={42} dy1={20} dx2={-32} dy2={16} h={22} top="url(#gGold3d)" left="#f4a261" right="#d9823b" strokeWidth={2} />
        <CreativeCharacter x={435} y={388} scale={0.94} />
        {/* Broadcast Monitor */}
        <rect x="500" y="366" width="68" height="48" rx="6" fill="#2b2d42" stroke="#38221e" strokeWidth="2.5" />
        <rect x="507" y="373" width="54" height="34" rx="3" fill="#ffd166" stroke="#38221e" strokeWidth="1.5" />
        <VectorBurger x={534} y={390} scale={0.65} />
        <text x="455" y="324" className="label" fontSize="15" style={{ fill: '#ffd166' }}>
          Pazarlama · {hasCampaign} aktif
        </text>
        <text x="442" y="472" className="label" fontSize="18">Reklam Ajansı</text>
        {isSel(sel, { k: 'room', room: 'marketing' }) && (
          <rect x="271" y="290" width="343" height="200" rx="18" className="sel" />
        )}
      </g>

      {/* 3. Halkla İlişkiler (Bottom-Right: Crisp Corporate Sage/Emerald Office) */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'pr' })} filter="url(#fAO)">
        <rect x="630" y="294" width="340" height="192" rx="16" fill="#d8ebd9" stroke="#38221e" strokeWidth="3.5" />
        <rect x="630" y="294" width="340" height="46" rx="14" fill="#3a7d44" stroke="#38221e" strokeWidth="3" />
        <IsoBox x={715} y={392} dx1={42} dy1={20} dx2={-32} dy2={16} h={22} top="#fff8ec" left="#d4c09e" right="#b59e7a" strokeWidth={2} />
        <PRCharacter x={795} y={388} shirt="#355c7d" scale={0.94} />
        <PRCharacter x={895} y={388} shirt="#2b2d42" scale={0.94} />
        <text x="800" y="324" className="label" fontSize="15" style={{ fill: '#fff8ec' }}>
          Halkla İlişkiler · {hasPr} aktif
        </text>
        <text x="800" y="472" className="label" fontSize="18">Kurumsal İletişim</text>
        {isSel(sel, { k: 'room', room: 'pr' }) && (
          <rect x="626" y="290" width="348" height="200" rx="18" className="sel" />
        )}
      </g>

      {/* Upper-Right Corporate KPI Board */}
      <g filter="url(#fAO)">
        <rect x="580" y="68" width="375" height="190" rx="20" fill="#fff8ec" stroke="#38221e" strokeWidth="3.5" />
        <text x="768" y="104" className="label" fontSize="22">Marka Bilinirliği</text>
        <rect x="615" y="122" width="305" height="24" rx="12" fill="#0002" stroke="#38221e" strokeWidth="2" />
        <rect x="615" y="122" width={Math.max(12, (305 * s.hq.brand) / 100)} height="24" rx="12" fill="url(#gGold3d)" />
        <text x="768" y="182" className="label" fontSize="19">Aylık talep: ~{Math.round(30 + s.hq.brand * 0.9)} müşteri</text>
        <text x="768" y="220" className="label" fontSize="18">
          {last ? `Geçen ay net: ₺${Math.round(last.net).toLocaleString('tr-TR')}` : 'Henüz ay sonu olmadı'}
        </text>
      </g>
    </svg>
  );
}
