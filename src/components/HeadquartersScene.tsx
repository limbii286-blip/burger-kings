import { isSel, type SceneProps } from './shared';

export function HeadquartersScene({ s, sel, setSel }: SceneProps) {
  const h = s.history;
  const last = h[h.length - 1];
  const up = !last || last.net >= 0;
  const rooms = [
    { room: 'board' as const, x: 30, y: 30, w: 540, h: 260, c: '#cdb4f6', title: 'Yönetim Odası' },
    { room: 'marketing' as const, x: 280, y: 310, w: 330, h: 180, c: '#ffadad', title: 'Pazarlama Stüdyosu' },
    { room: 'pr' as const, x: 630, y: 310, w: 340, h: 180, c: '#b9f6ca', title: 'Halkla İlişkiler' },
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
      {['👩‍💼', '👨‍💼', '🧑‍💼', '👴'].map((e, i) => <text key={i} x={110 + i * 58} y={i % 2 ? 250 : 165} className="emoji" fontSize="40">{e}</text>)}
      <text x="60" y="110" className="emoji" fontSize="36">🪴</text>
      {/* pazarlama */}
      <text x="340" y="390" className="emoji" fontSize="54">🎨</text>
      <text x="440" y="380" className="emoji" fontSize="46">📺</text>
      <text x="540" y="395" className="emoji" fontSize="50">🧑‍🎤</text>
      <text x="445" y="345" className="label" fontSize="18">{hasCampaign} kampanya aktif</text>
      {/* PR */}
      <text x="690" y="390" className="emoji" fontSize="54">🤝</text>
      <text x="800" y="380" className="emoji" fontSize="46">📰</text>
      <text x="905" y="395" className="emoji" fontSize="50">🧑‍⚖️</text>
      <text x="800" y="345" className="label" fontSize="18">{hasPr} PR aktif</text>
      {/* marka */}
      <rect x="610" y="50" width="340" height="200" rx="22" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="4" />
      <text x="780" y="95" className="label" fontSize="24">Marka Bilinirliği</text>
      <rect x="640" y="115" width="280" height="26" rx="13" fill="#0002" />
      <rect x="640" y="115" width={280 * s.hq.brand / 100} height="26" rx="13" fill="#ff9f43" />
      <text x="780" y="185" className="label" fontSize="22">Aylık talep: ~{Math.round(30 + s.hq.brand * 0.9)} müşteri</text>
      <text x="780" y="225" className="label" fontSize="20">{last ? `Geçen ay net: ₺${Math.round(last.net).toLocaleString('tr-TR')}` : 'Henüz ay sonu olmadı'}</text>
    </svg>
  );
}
