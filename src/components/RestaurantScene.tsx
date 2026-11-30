import { isSel, type SceneProps } from './shared';

const cookPos = (i: number) => ({ x: 130, y: 140 + i * 125 });
const deskPos = (i: number) => ({ x: 470, y: 140 + i * 125 });

export function RestaurantScene({ s, sel, setSel }: SceneProps) {
  const r = s.restaurant;
  const station = (idx: number, x: number, y: number, kind: 'cook' | 'cashier') => {
    const st = r.staff[idx];
    const selected = isSel(sel, { k: 'staff', idx });
    return (
      <g key={idx} className="hot" onClick={() => setSel({ k: 'staff', idx })}>
        {kind === 'cook' ? (
          <>
            <rect x={x - 80} y={y - 50} width="160" height="100" rx="18" fill="#8d99ae" stroke="#4a2c2a" strokeWidth="4" />
            <rect x={x - 66} y={y - 36} width="132" height="30" rx="10" fill="#2b2d42" />
            {st.hired && !st.onStrike && r.patties > 0 && <text x={x + 40} y={y - 60} className="emoji steam" fontSize="28">♨️</text>}
            <text x={x} y={y - 20} className="emoji" fontSize="26">{st.hired ? '🥩' : ''}</text>
            <text x={x} y={y + 38} className="label" fontSize="18">Izgara {idx + 1}</text>
          </>
        ) : (
          <>
            <rect x={x - 70} y={y - 40} width="150" height="90" rx="16" fill="#e63946" stroke="#4a2c2a" strokeWidth="4" />
            <rect x={x - 56} y={y - 30} width="62" height="34" rx="8" fill="#ffd166" stroke="#4a2c2a" strokeWidth="3" />
            <text x={x - 25} y={y - 12} className="emoji" fontSize="22">💳</text>
            <text x={x + 25} y={y + 32} className="label" fontSize="18" fill="#fff" style={{ fill: '#fff' }}>Kasa {idx - 2}</text>
          </>
        )}
        {st.hired ? (
          <text x={kind === 'cook' ? x : x + 48} y={y - 4} className={`emoji ${st.onStrike ? 'strike' : ''}`} fontSize="48">
            {kind === 'cook' ? '🧑‍🍳' : '🧑‍💼'}
          </text>
        ) : (
          <text x={x} y={y} className="emoji" fontSize="40" opacity=".7">➕</text>
        )}
        {st.hired && (
          <text x={x + (kind === 'cook' ? 50 : 100)} y={y - 40} className="emoji" fontSize="26">
            {st.onStrike ? '🪧' : st.morale > 60 ? '😊' : st.morale > 30 ? '😐' : '😠'}
          </text>
        )}
        {selected && <rect x={x - 86} y={y - 56} width="176" height="112" rx="20" className="sel" />}
      </g>
    );
  };
  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <defs>
        <pattern id="check" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="#fff8ec" /><rect width="40" height="40" fill="#ffd9a0" /><rect x="40" y="40" width="40" height="40" fill="#ffd9a0" />
        </pattern>
      </defs>
      <rect width="1000" height="570" fill="url(#check)" />
      <rect width="1000" height="70" fill="#ffadad" />
      <text x="500" y="46" className="label" fontSize="34">🍔 Burger Krallığı Restoranı 🍟</text>
      {[0, 1, 2].map(i => station(i, cookPos(i).x, cookPos(i).y + 20, 'cook'))}
      {[0, 1, 2].map(i => station(3 + i, deskPos(i).x, deskPos(i).y + 20, 'cashier'))}
      {/* tezgâh stoğu */}
      <rect x="250" y="120" width="70" height="330" rx="16" fill="#ffe08a" stroke="#4a2c2a" strokeWidth="3" />
      <text x="285" y="190" className="emoji" fontSize="30">🥩</text>
      <text x="285" y="225" className="label" fontSize="22">{r.patties}</text>
      <text x="285" y="300" className="emoji" fontSize="30">🍔</text>
      <text x="285" y="335" className="label" fontSize="22">{r.burgers}</text>
      {/* müşteriler */}
      {[0, 1, 2].map(d => r.customers.filter(c => c.desk === d).map((c, qi) => {
        const x = 590 + qi * 62, y = deskPos(d).y + 20;
        const face = c.patience > 10 ? '🙂' : c.patience > 5 ? '😕' : '😡';
        const people = ['🧒', '👩', '👨', '👵', '🧔', '👧'];
        return (
          <g key={c.id}>
            <text x={x} y={y} className="emoji" fontSize="42">{people[Math.floor(c.seed * people.length)]}</text>
            <text x={x + 18} y={y - 34} className="emoji" fontSize="22">{qi === 0 ? '🍔' : face}</text>
          </g>
        );
      }))}
      {r.coins.map(c => (
        <text key={c.id} x={deskPos(c.desk).x + 40} y={deskPos(c.desk).y - 10} className="coin">+₺{c.amount}</text>
      ))}
      <text x="810" y="520" className="label" fontSize="20">Bekleyen: {r.customers.length} · Kaçırılan: {r.lostThisMonth}</text>
      {r.burgers === 0 && r.customers.length > 0 && <text x="790" y="130" className="label" fontSize="26">Burger bitti! 😱</text>}
    </svg>
  );
}
