import { isSel, type SceneProps } from './shared';

export function HeadquartersScene({ s, sel, setSel }: SceneProps) {
  const h = s.history;
  const last = h[h.length - 1];
  const up = !last || last.net >= 0;
  const rooms = [
    { room: 'board' as const, x: 30, y: 40, w: 520, h: 270, c: '#cdb4f6', title: 'Yönetim Odası' },
    { room: 'marketing' as const, x: 30, y: 330, w: 460, h: 200, c: '#ffadad', title: 'Pazarlama Stüdyosu' },
    { room: 'pr' as const, x: 510, y: 330, w: 460, h: 200, c: '#b9f6ca', title: 'Halkla İlişkiler' },
  ];
  const hasCampaign = Object.values(s.hq.campaigns).filter(Boolean).length;
  const hasPr = Object.values(s.hq.pr).filter(Boolean).length;
  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <rect width="1000" height="570" fill="#e7ecff" />
      {rooms.map(r => (
        <g key={r.room} className="hot" onClick={() => setSel({ k: 'room', room: r.room })}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="24" fill={r.c} stroke="#4a2c2a" strokeWidth="4" />
          <text x={r.x + r.w / 2} y={r.y + r.h - 14} className="label" fontSize="24">{r.title}</text>
          {isSel(sel, { k: 'room', room: r.room }) && <rect x={r.x - 4} y={r.y - 4} width={r.w + 8} height={r.h + 8} rx="26" className="sel" />}
        </g>
      ))}
      {/* yönetim odası */}
      <rect x="320" y="70" width="200" height="120" rx="10" fill="#1d3557" stroke="#4a2c2a" strokeWidth="4" pointerEvents="none" />
      <polyline points="335,170 385,140 430,150 480,100" fill="none" stroke={up ? '#4cd137' : '#ff5252'} strokeWidth="6" strokeLinecap="round" pointerEvents="none"
        transform={up ? '' : 'translate(0,0) scale(1,-1) translate(0,-260)'} />
      <text x="420" y="90" className="label" fontSize="18" style={{ fill: '#fff' }}>{up ? 'Kâr yükseliyor 📈' : 'Zarar var 📉'}</text>
      <ellipse cx="190" cy="200" rx="110" ry="40" fill="#8d5524" stroke="#4a2c2a" strokeWidth="4" pointerEvents="none" />
      {['👩‍💼', '👨‍💼', '🧑‍💼', '👴'].map((e, i) => <text key={i} x={100 + i * 62} y={i % 2 ? 250 : 160} className="emoji" fontSize="40">{e}</text>)}
      <text x="60" y="110" className="emoji" fontSize="36">🪴</text>
      {/* pazarlama */}
      <text x="110" y="420" className="emoji" fontSize="64">🎨</text>
      <text x="230" y="400" className="emoji" fontSize="50">📺</text>
      <text x="340" y="430" className="emoji" fontSize="56">🧑‍🎤</text>
      <text x="420" y="390" className="label" fontSize="20">{hasCampaign} kampanya aktif</text>
      {/* PR */}
      <text x="600" y="420" className="emoji" fontSize="60">🤝</text>
      <text x="720" y="400" className="emoji" fontSize="50">📰</text>
      <text x="840" y="430" className="emoji" fontSize="56">🧑‍⚖️</text>
      <text x="860" y="390" className="label" fontSize="20">{hasPr} PR aktif</text>
      {/* marka */}
      <rect x="600" y="70" width="340" height="190" rx="22" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="4" />
      <text x="770" y="110" className="label" fontSize="24">Marka Bilinirliği</text>
      <rect x="630" y="130" width="280" height="26" rx="13" fill="#0002" />
      <rect x="630" y="130" width={280 * s.hq.brand / 100} height="26" rx="13" fill="#ff9f43" />
      <text x="770" y="200" className="label" fontSize="22">Aylık talep: ~{Math.round(30 + s.hq.brand * 0.9)} müşteri</text>
      <text x="770" y="235" className="label" fontSize="20">{last ? `Geçen ay net: ₺${Math.round(last.net).toLocaleString('tr-TR')}` : 'Henüz ay sonu olmadı'}</text>
    </svg>
  );
}
