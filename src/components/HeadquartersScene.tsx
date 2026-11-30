import { isSel, type SceneProps } from './shared';
import { ChibiExec, IsoBox, VectorBurger } from './art/Sprites';

export function HeadquartersScene({ s, sel, setSel }: SceneProps) {
  const last = s.history[s.history.length - 1];
  const up = !last || last.net >= 0;
  const hasCampaign = Object.values(s.hq.campaigns).filter(Boolean).length;
  const hasPr = Object.values(s.hq.pr).filter(Boolean).length;

  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <rect width="1000" height="570" fill="#dfe6f8" />

      {/* 1. Yönetim Odası */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'board' })}>
        <rect x="40" y="40" width="505" height="235" rx="14" fill="#d9c6f7" stroke="#4a2c2a" strokeWidth="3.5" />
        <rect x="40" y="40" width="505" height="55" rx="12" fill="#b79ced" stroke="#4a2c2a" strokeWidth="3" />
        <rect x="335" y="54" width="188" height="106" rx="8" fill="#1d3557" stroke="#4a2c2a" strokeWidth="3" />
        <polyline
          points="352,140 398,112 440,122 496,76"
          fill="none"
          stroke={up ? '#4cd137' : '#ff5252'}
          strokeWidth="6"
          strokeLinecap="round"
          transform={up ? '' : 'translate(0,224) scale(1,-1)'}
        />
        <text x="429" y="152" className="label" fontSize="14" style={{ fill: '#fff' }}>
          {up ? 'Kâr Yükseliyor' : 'Zarar Var'}
        </text>
        <ChibiExec x={125} y={132} shirt="#3a8dde" hair="#d4a373" scale={0.9} />
        <ChibiExec x={225} y={132} shirt="#2b2d42" hair="#4a2c2a" scale={0.9} />
        <ellipse cx="180" cy="182" rx="108" ry="38" fill="#8d5524" stroke="#4a2c2a" strokeWidth="3.5" />
        <ellipse cx="180" cy="176" rx="104" ry="34" fill="#a86832" />
        <ChibiExec x={132} y={208} shirt="#6ab04c" hair="#2b2d42" scale={0.9} />
        <ChibiExec x={232} y={208} shirt="#e63946" hair="#e07a5f" scale={0.9} />
        <polygon points="62,92 84,92 80,112 66,112" fill="#d4724a" stroke="#4a2c2a" strokeWidth="2" />
        <circle cx="73" cy="80" r="14" fill="#6ab04c" stroke="#4a2c2a" strokeWidth="2" />
        <text x="292" y="262" className="label" fontSize="21">Yönetim Odası</text>
        {isSel(sel, { k: 'room', room: 'board' }) && (
          <rect x="36" y="36" width="513" height="243" rx="16" className="sel" />
        )}
      </g>

      {/* 2. Pazarlama Stüdyosu */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'marketing' })}>
        <rect x="275" y="295" width="335" height="190" rx="16" fill="#ffcccc" stroke="#4a2c2a" strokeWidth="3.5" />
        <rect x="275" y="295" width="335" height="44" rx="14" fill="#ff9e9e" stroke="#4a2c2a" strokeWidth="3" />
        <rect x="305" y="302" width="44" height="32" rx="4" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2" />
        <VectorBurger x={327} y={319} scale={0.7} />
        <IsoBox x={345} y={392} dx1={38} dy1={18} dx2={-30} dy2={15} h={20} top="#ffd166" left="#f4a261" right="#d9823b" strokeWidth={2} />
        <ChibiExec x={435} y={388} shirt="#f15bb5" hair="#6ab04c" scale={0.92} />
        <rect x="495" y="366" width="66" height="48" rx="6" fill="#e63946" stroke="#4a2c2a" strokeWidth="2.5" />
        <rect x="502" y="373" width="52" height="34" rx="3" fill="#bfe9ff" stroke="#4a2c2a" strokeWidth="1.5" />
        <text x="442" y="324" className="label" fontSize="16">{hasCampaign} kampanya aktif</text>
        <text x="442" y="472" className="label" fontSize="20">Pazarlama Stüdyosu</text>
        {isSel(sel, { k: 'room', room: 'marketing' }) && (
          <rect x="271" y="291" width="343" height="198" rx="18" className="sel" />
        )}
      </g>

      {/* 3. Halkla İlişkiler Ofisi */}
      <g className="hot" onClick={() => setSel({ k: 'room', room: 'pr' })}>
        <rect x="630" y="295" width="340" height="190" rx="16" fill="#c7f5d9" stroke="#4a2c2a" strokeWidth="3.5" />
        <rect x="630" y="295" width="340" height="44" rx="14" fill="#92e6b5" stroke="#4a2c2a" strokeWidth="3" />
        <IsoBox x={715} y={392} dx1={40} dy1={19} dx2={-32} dy2={16} h={20} top="#fff8ec" left="#e2cfb0" right="#cbbba3" strokeWidth={2} />
        <ChibiExec x={795} y={388} shirt="#3a8dde" hair="#4a2c2a" scale={0.92} />
        <ChibiExec x={895} y={388} shirt="#6ab04c" hair="#ffd166" scale={0.92} />
        <text x="800" y="324" className="label" fontSize="16">{hasPr} PR aktif</text>
        <text x="800" y="472" className="label" fontSize="20">Halkla İlişkiler</text>
        {isSel(sel, { k: 'room', room: 'pr' }) && (
          <rect x="626" y="291" width="348" height="198" rx="18" className="sel" />
        )}
      </g>

      {/* Upper-Right KPI Wall Display */}
      <rect x="580" y="72" width="375" height="190" rx="20" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="3.5" />
      <text x="768" y="108" className="label" fontSize="22">Marka Bilinirliği</text>
      <rect x="615" y="126" width="305" height="24" rx="12" fill="#0002" stroke="#4a2c2a" strokeWidth="2" />
      <rect x="615" y="126" width={Math.max(12, (305 * s.hq.brand) / 100)} height="24" rx="12" fill="#ff9f43" />
      <text x="768" y="186" className="label" fontSize="19">Aylık talep: ~{Math.round(30 + s.hq.brand * 0.9)} müşteri</text>
      <text x="768" y="224" className="label" fontSize="18">
        {last ? `Geçen ay net: ₺${Math.round(last.net).toLocaleString('tr-TR')}` : 'Henüz ay sonu olmadı'}
      </text>
    </svg>
  );
}
