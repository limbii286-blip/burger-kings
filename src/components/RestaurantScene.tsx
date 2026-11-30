import { isSel, type SceneProps } from './shared';
import { CashierCharacter, CookCharacter, CustomerCharacter, ManagerCharacter } from './art/Characters';
import { ArtDefs, IsoBox, VectorBurger, VectorPatty } from './art/Sprites';

const grillPos = (i: number) => ({ x: 96 + i * 76, y: 152 + i * 38 });
const deskPos = (i: number) => ({ x: 435 + i * 86, y: 195 + i * 44 });

export function RestaurantScene({ s, sel, setSel }: SceneProps) {
  const r = s.restaurant;

  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <ArtDefs />
      <defs>
        <pattern id="isoCheck" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(26) skewX(-28)">
          <rect width="48" height="48" fill="#fff9ef" />
          <rect width="24" height="24" fill="#ffe1b5" />
          <rect x="24" y="24" width="24" height="24" fill="#ffe1b5" />
        </pattern>
      </defs>

      <rect width="1000" height="570" fill="url(#isoCheck)" />
      <polygon points="0,0 440,0 440,82 0,290" fill="#ffd2d2" stroke="#38221e" strokeWidth="3" />
      <polygon points="440,0 1000,0 1000,215 440,82" fill="#ffe7e7" stroke="#38221e" strokeWidth="3" />
      <polyline points="0,242 440,50 1000,182" fill="none" stroke="#e63946" strokeWidth="8" opacity=".68" />

      {/* Backlit Menu Board */}
      <g transform="translate(505,20) skewY(13)" filter="url(#fAO)">
        <rect x="0" y="0" width="174" height="64" rx="10" fill="url(#gRed3d)" stroke="#38221e" strokeWidth="3" />
        <rect x="8" y="8" width="158" height="48" rx="6" fill="#fff8ec" />
        <text x="87" y="29" className="label" fontSize="15" style={{ fill: '#e63946' }}>BURGER KRALLIĞI</text>
        <text x="87" y="47" className="label" fontSize="13">Menü ₺45 · Taze!</text>
      </g>

      {/* 3 Stainless-Steel Grill Stations (Upper-Left Diagonal) */}
      {[0, 1, 2].map(i => {
        const { x, y } = grillPos(i);
        const st = r.staff[i];
        const selected = isSel(sel, { k: 'staff', idx: i });
        return (
          <g key={i} className="hot" onClick={() => setSel({ k: 'staff', idx: i })} filter="url(#fAO)">
            <IsoBox x={x} y={y} dx1={54} dy1={27} dx2={-48} dy2={24} h={34} top="url(#gChrome3d)" left="#94a0b2" right="#6e798c" strokeWidth={2} />
            <polygon points={`${x},${y + 6} ${x + 36},${y + 24} ${x + 4},${y + 40} ${x - 32},${y + 22}`} fill="#2b2d42" stroke="#38221e" strokeWidth="1.5" />
            <circle cx={x + 14} cy={y + 44} r="3" fill={st.hired && !st.onStrike ? '#ff5252' : '#555'} />
            {st.hired && !st.onStrike && r.patties > 0 && (
              <g>
                <VectorPatty x={x + 2} y={y + 22} scale={0.75} />
                <g className="steam">
                  <circle cx={x} y={y - 4} r="5" fill="#fff8ec" opacity=".82" />
                  <circle cx={x + 9} y={y - 12} r="7" fill="#fff8ec" opacity=".82" />
                </g>
              </g>
            )}
            {st.hired ? (
              <CookCharacter x={x - 34} y={y + 2} morale={st.morale} strike={st.onStrike} scale={0.95} />
            ) : (
              <g>
                <circle cx={x - 24} cy={y + 12} r="18" fill="#fff8ec" stroke="#38221e" strokeWidth="2.5" />
                <path d={`M${x - 31},${y + 12} H${x - 17} M${x - 24},${y + 5} V${y + 19}`} stroke="#6ab04c" strokeWidth="4" strokeLinecap="round" />
              </g>
            )}
            {selected && <circle cx={x} cy={y + 20} r="52" className="sel" />}
          </g>
        );
      })}

      {/* Center Warming Rack */}
      <g filter="url(#fAO)">
        <IsoBox x={240} y={390} dx1={74} dy1={37} dx2={-38} dy2={19} h={30} top="url(#gGold3d)" left="#f4a261" right="#d9823b" strokeWidth={2} />
        <VectorPatty x={236} y={405} scale={0.85} />
        <VectorBurger x={278} y={424} scale={0.85} />
        <rect x="200" y="458" width="132" height="24" rx="12" fill="#fff8ec" stroke="#38221e" strokeWidth="2" />
        <text x="266" y="474" className="label" fontSize="14">Köfte: {r.patties} · Burger: {r.burgers}</text>
      </g>

      {/* Center Aisle Manager (Müdür) — standing clearly in open aisle */}
      <g className="hot" onClick={() => setSel({ k: 'manager' })}>
        <circle cx="340" cy="340" r="34" fill="#fff0" />
        <ManagerCharacter x={340} y={340} scale={1.02} />
        <rect x="310" y="369" width="60" height="20" rx="10" fill="#2b2d42" stroke="#ffd166" strokeWidth="1.6" />
        <text x="340" y="383" className="label" fontSize="12" style={{ fill: '#ffd166' }}>Müdür</text>
        {isSel(sel, { k: 'manager' }) && <circle cx="340" cy="337" r="38" className="sel" />}
      </g>

      {/* Continuous Diagonal Fast-Food Service Counter (spans all 3 registers seamlessly) */}
      <g filter="url(#fAO)">
        <IsoBox x={440} y={202} dx1={232} dy1={118} dx2={-44} dy2={22} h={38} top="url(#gGold3d)" left="url(#gRed3d)" right="#9e1b24" strokeWidth={2.4} />
        <line x1="400" y1="250" x2="626" y2="366" stroke="#ffd166" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* 3 Integrated Cashier Positions along the Continuous Counter */}
      {[0, 1, 2].map(i => {
        const { x, y } = deskPos(i);
        const st = r.staff[3 + i];
        const selected = isSel(sel, { k: 'staff', idx: 3 + i });
        return (
          <g key={i} className="hot" onClick={() => setSel({ k: 'staff', idx: 3 + i })}>
            {st.hired ? (
              <CashierCharacter x={x - 16} y={y + 12} morale={st.morale} strike={st.onStrike} scale={0.95} />
            ) : (
              <g>
                <circle cx={x - 16} cy={y + 16} r="18" fill="#fff8ec" stroke="#38221e" strokeWidth="2.5" />
                <path d={`M${x - 23},${y + 16} H${x - 9} M${x - 16},${y + 9} V${y + 23}`} stroke="#6ab04c" strokeWidth="4" strokeLinecap="round" />
              </g>
            )}
            {/* POS Cash Register on the counter */}
            <IsoBox x={x + 22} y={y + 18} dx1={20} dy1={10} dx2={-16} dy2={8} h={15} top="#fff8ec" left="#d5dbe0" right="#94a0b2" strokeWidth={1.6} />
            {/* Invisible generous hit area */}
            <circle cx={x + 8} cy={y + 24} r="44" fill="#fff0" />
            {selected && <circle cx={x + 8} cy={y + 24} r="48" className="sel" />}
          </g>
        );
      })}

      {/* Customer Queues lined up in front of the continuous counter */}
      {[0, 1, 2].map(d =>
        r.customers
          .filter(c => c.desk === d)
          .slice(0, 6)
          .map((c, qi) => {
            const base = deskPos(d);
            const cx = base.x + 114 + qi * 44;
            const cy = base.y + 40 - qi * 10;
            return <CustomerCharacter key={c.id} x={cx} y={cy} seed={c.seed} patience={c.patience} first={qi === 0} scale={0.9} />;
          })
      )}

      {r.coins.map(c => (
        <text key={c.id} x={deskPos(c.desk).x + 36} y={deskPos(c.desk).y - 10} className="coin">
          +₺{c.amount}
        </text>
      ))}

      <rect x="350" y="514" width="310" height="32" rx="16" fill="#fff8ec" stroke="#38221e" strokeWidth="2.5" opacity=".94" filter="url(#fAO)" />
      <text x="505" y="535" className="label" fontSize="16">
        Bekleyen: {r.customers.length} · Kaçırılan: {r.lostThisMonth}
      </text>
      {r.burgers === 0 && r.customers.length > 0 && (
        <g filter="url(#fAO)">
          <rect x="670" y="106" width="180" height="34" rx="17" fill="#ff5252" stroke="#38221e" strokeWidth="2.5" />
          <text x="760" y="128" className="label" fontSize="17" style={{ fill: '#fff' }}>Burger bitti!</text>
        </g>
      )}
    </svg>
  );
}
