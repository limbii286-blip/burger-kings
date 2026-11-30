import { isSel, type SceneProps } from './shared';
import { ArtDefs, ChibiCashier, ChibiCook, ChibiCustomer, IsoBox, VectorBurger, VectorPatty } from './art/Sprites';

const grillPos = (i: number) => ({ x: 135 + i * 95, y: 185 + i * 48 });
const deskPos = (i: number) => ({ x: 430 + i * 95, y: 215 + i * 48 });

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
        <linearGradient id="sunShaft" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Glossy checkered floor + isometric walls */}
      <rect width="1000" height="570" fill="url(#isoCheck)" />
      <polygon points="0,0 440,0 440,85 0,295" fill="#ffd2d2" stroke="#4a2c2a" strokeWidth="3" />
      <polygon points="440,0 1000,0 1000,220 440,85" fill="#ffe7e7" stroke="#4a2c2a" strokeWidth="3" />
      {/* Wainscoting trim */}
      <polyline points="0,245 440,52 1000,185" fill="none" stroke="#e63946" strokeWidth="8" opacity=".65" />
      {/* Soft sunlit shafts */}
      <polygon points="600,0 780,0 480,570 280,570" fill="url(#sunShaft)" pointerEvents="none" />

      {/* 3D Backlit Menu Board */}
      <g transform="translate(505,22) skewY(13)" filter="url(#fAO)">
        <rect x="0" y="0" width="170" height="64" rx="10" fill="url(#gRed3d)" stroke="#4a2c2a" strokeWidth="3" />
        <rect x="8" y="8" width="154" height="48" rx="6" fill="#fff8ec" />
        <text x="85" y="29" className="label" fontSize="15" style={{ fill: '#e63946' }}>BURGER KRALLIĞI</text>
        <text x="85" y="47" className="label" fontSize="13">Menü ₺45 · Taze!</text>
      </g>

      {/* 3D Chrome Grill Stations */}
      {[0, 1, 2].map(i => {
        const { x, y } = grillPos(i);
        const st = r.staff[i];
        const selected = isSel(sel, { k: 'staff', idx: i });
        return (
          <g key={i} className="hot" onClick={() => setSel({ k: 'staff', idx: i })} filter="url(#fAO)">
            <IsoBox x={x} y={y} dx1={54} dy1={27} dx2={-48} dy2={24} h={34} top="url(#gChrome3d)" left="#94a0b2" right="#6e798c" strokeWidth={2} />
            <polygon points={`${x},${y + 6} ${x + 36},${y + 24} ${x + 4},${y + 40} ${x - 32},${y + 22}`} fill="#2b2d42" stroke="#4a2c2a" strokeWidth="1.5" />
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
              <ChibiCook x={x - 34} y={y + 4} morale={st.morale} strike={st.onStrike} scale={0.95} />
            ) : (
              <g>
                <circle cx={x - 24} cy={y + 12} r="18" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2.5" />
                <path d={`M${x - 31},${y + 12} H${x - 17} M${x - 24},${y + 5} V${y + 19}`} stroke="#6ab04c" strokeWidth="4" strokeLinecap="round" />
              </g>
            )}
            {selected && <circle cx={x} cy={y + 20} r="52" className="sel" />}
          </g>
        );
      })}

      {/* 3D Warming Counter */}
      <g filter="url(#fAO)">
        <IsoBox x={295} y={388} dx1={76} dy1={38} dx2={-38} dy2={19} h={30} top="url(#gGold3d)" left="#f4a261" right="#d9823b" strokeWidth={2} />
        <VectorPatty x={292} y={403} scale={0.85} />
        <VectorBurger x={334} y={422} scale={0.85} />
        <rect x="255" y="456" width="132" height="24" rx="12" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2" />
        <text x="321" y="472" className="label" fontSize="14">Köfte: {r.patties} · Burger: {r.burgers}</text>
      </g>

      {/* 3D Glossy Red-and-Gold Cashier Counters */}
      {[0, 1, 2].map(i => {
        const { x, y } = deskPos(i);
        const st = r.staff[3 + i];
        const selected = isSel(sel, { k: 'staff', idx: 3 + i });
        return (
          <g key={i} className="hot" onClick={() => setSel({ k: 'staff', idx: 3 + i })} filter="url(#fAO)">
            {st.hired ? (
              <ChibiCashier x={x - 26} y={y + 2} morale={st.morale} strike={st.onStrike} scale={0.95} />
            ) : (
              <g>
                <circle cx={x - 22} cy={y + 10} r="18" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2.5" />
                <path d={`M${x - 29},${y + 10} H${x - 15} M${x - 22},${y + 3} V${y + 17}`} stroke="#6ab04c" strokeWidth="4" strokeLinecap="round" />
              </g>
            )}
            <IsoBox x={x + 6} y={y + 8} dx1={56} dy1={28} dx2={-42} dy2={21} h={36} top="url(#gGold3d)" left="url(#gRed3d)" right="#9e1b24" strokeWidth={2} />
            <IsoBox x={x + 12} y={y + 12} dx1={18} dy1={9} dx2={-16} dy2={8} h={14} top="#fff8ec" left="#d5dbe0" right="#b8c2cc" strokeWidth={1.6} />
            {selected && <circle cx={x + 4} cy={y + 24} r="50" className="sel" />}
          </g>
        );
      })}

      {/* Customer Queues */}
      {[0, 1, 2].map(d =>
        r.customers
          .filter(c => c.desk === d)
          .slice(0, 6)
          .map((c, qi) => {
            const base = deskPos(d);
            const cx = base.x + 88 + qi * 46;
            const cy = base.y + 34 - qi * 10;
            return <ChibiCustomer key={c.id} x={cx} y={cy} seed={c.seed} patience={c.patience} first={qi === 0} scale={0.9} />;
          })
      )}

      {r.coins.map(c => (
        <text key={c.id} x={deskPos(c.desk).x + 30} y={deskPos(c.desk).y - 12} className="coin">
          +₺{c.amount}
        </text>
      ))}

      <rect x="335" y="514" width="320" height="32" rx="16" fill="#fff8ec" stroke="#4a2c2a" strokeWidth="2.5" opacity=".94" filter="url(#fAO)" />
      <text x="495" y="535" className="label" fontSize="16">
        Bekleyen: {r.customers.length} · Kaçırılan: {r.lostThisMonth}
      </text>
      {r.burgers === 0 && r.customers.length > 0 && (
        <g filter="url(#fAO)">
          <rect x="670" y="106" width="180" height="34" rx="17" fill="#ff5252" stroke="#4a2c2a" strokeWidth="2.5" />
          <text x="760" y="128" className="label" fontSize="17" style={{ fill: '#fff' }}>Burger bitti!</text>
        </g>
      )}
    </svg>
  );
}
