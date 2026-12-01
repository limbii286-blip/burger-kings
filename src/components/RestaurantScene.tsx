import { isSel, type SceneProps } from './shared';
import { CashierCharacter, CookCharacter, CustomerCharacter, ManagerCharacter } from './art/Characters';
import { VectorBurger, VectorPatty } from './art/Sprites';

// 3 long diagonal assembly lines on the left
const linePos = (i: number) => ({ x: 45 + i * 112, y: 180 - i * 54 });
// 3 cash registers along the continuous diagonal counter
const deskPos = (i: number) => ({ x: 418 + i * 124, y: 312 - i * 62 });

export function RestaurantScene({ s, sel, setSel }: SceneProps) {
  const r = s.restaurant;

  return (
    <svg className="scene" viewBox="0 0 1000 570">
      <defs>
        <pattern id="dinerFloor" width="52" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(26.5)">
          <rect width="52" height="26" fill="#E8D5A8" />
          <rect width="26" height="13" fill="#DFC896" />
          <rect x="26" y="13" width="26" height="13" fill="#DFC896" />
        </pattern>
      </defs>

      {/* Full-bleed diagonal checkered tile floor */}
      <rect width="1000" height="570" fill="url(#dinerFloor)" />

      {/* Crisp white back walls with thin crimson baseboard */}
      <polygon points="0,0 500,0 500,15 0,255" fill="#F2F2F2" />
      <polygon points="500,0 1000,0 1000,245 500,15" fill="#E6E6E6" />
      <polyline points="0,255 500,15 1000,245" fill="none" stroke="#9E1D22" strokeWidth="7" />

      {/* Top-Left Grey Supply Cabinet with stacked red trays */}
      <g>
        <polygon points="10,48 168,-28 168,68 10,144" fill="#A4ACB5" />
        <polygon points="10,72 168,-4 168,14 10,90" fill="#7D858E" />
        {[0, 1, 2, 3].map(k => (
          <ellipse key={k} cx={48 + k * 32} cy={48 - k * 15} rx="12" ry="6" fill="#D93829" />
        ))}
      </g>

      {/* Double Orange Swinging Kitchen Doors with portholes */}
      <g>
        <polygon points="510,-12 630,46 630,136 510,78" fill="#8C261A" />
        <polygon points="518,-6 566,17 566,102 518,79" fill="#E87424" />
        <polygon points="572,20 622,44 622,129 572,105" fill="#E87424" />
        <ellipse cx="542" cy="36" rx="9" ry="13" fill="#D9F4FF" />
        <ellipse cx="597" cy="62" rx="9" ry="13" fill="#D9F4FF" />
      </g>

      {/* 3 Long Diagonal Stainless-Steel Assembly Lines (Left) */}
      {[0, 1, 2].map(i => {
        const { x, y } = linePos(i);
        const st = r.staff[i];
        const selected = isSel(sel, { k: 'staff', idx: i });
        return (
          <g key={i} className="hot" onClick={() => setSel({ k: 'staff', idx: i })}>
            {/* Long steel counter */}
            <polygon points={`${x},${y} ${x + 250},${y + 125} ${x + 216},${y + 142} ${x - 34},${y + 17}`} fill="#CFD6DC" />
            <polygon points={`${x - 34},${y + 17} ${x + 216},${y + 142} ${x + 216},${y + 168} ${x - 34},${y + 43}`} fill="#9DA6AF" />
            <polygon points={`${x + 216},${y + 142} ${x + 250},${y + 125} ${x + 250},${y + 151} ${x + 216},${y + 168}`} fill="#7D858E" />

            {/* Dark ribbed sizzling griddle + orange overhead grill hood */}
            <polygon points={`${x + 28},${y + 14} ${x + 80},${y + 40} ${x + 58},${y + 52} ${x + 6},${y + 26}`} fill="#32363B" />
            <polygon points={`${x + 20},${y - 24} ${x + 84},${y + 8} ${x + 60},${y + 20} ${x - 4},${y - 12}`} fill="#E87424" />
            <rect x={x + 6} y={y - 8} width="12" height="24" fill="#8C4319" />

            {/* Recessed green lettuce & orange sauce bins */}
            <polygon points={`${x + 106},${y + 53} ${x + 132},${y + 66} ${x + 118},${y + 73} ${x + 92},${y + 60}`} fill="#529A3A" />
            <polygon points={`${x + 140},${y + 70} ${x + 166},${y + 83} ${x + 152},${y + 90} ${x + 126},${y + 77}`} fill="#E87424" />

            {/* Red ketchup & yellow mustard squeeze bottles */}
            <rect x={x + 178} y={y + 82} width="12" height="22" rx="4" fill="#D92626" />
            <rect x={x + 195} y={y + 90} width="12" height="22" rx="4" fill="#F2C94C" />

            {st.hired && !st.onStrike && r.patties > 0 && (
              <g>
                <VectorPatty x={x + 44} y={y + 32} scale={0.72} />
                <g className="steam">
                  <circle cx={x + 42} cy={y + 8} r="5" fill="#FFF8EC" opacity=".75" />
                  <circle cx={x + 50} cy={y} r="6.5" fill="#FFF8EC" opacity=".75" />
                </g>
              </g>
            )}

            {st.hired ? (
              <CookCharacter x={x + 110} y={y + 6} morale={st.morale} strike={st.onStrike} scale={0.96} />
            ) : (
              <g>
                <circle cx={x + 110} cy={y + 24} r="17" fill="#FFF8EC" stroke="#38221E" strokeWidth="2.2" />
                <path d={`M${x + 103},${y + 24} H${x + 117} M${x + 110},${y + 17} V${y + 31}`} stroke="#529A3A" strokeWidth="3.8" strokeLinecap="round" />
              </g>
            )}

            {selected && (
              <polygon
                points={`${x - 36},${y + 15} ${x + 252},${y + 123} ${x + 216},${y + 172} ${x - 36},${y + 46}`}
                fill="#9AE8FF"
                fillOpacity="0.22"
                stroke="#9AE8FF"
                strokeWidth="3.2"
              />
            )}
          </g>
        );
      })}

      {/* Center-Right: Continuous 2-Tier Diagonal Service Counter + Hanging Menu Sign */}
      <g>
        {/* Back cabinet row */}
        <polygon points="340,315 785,92 825,112 380,335" fill="#C4CCD4" />
        <polygon points="380,335 825,112 825,152 380,375" fill="#8C96A0" />
        {/* Red & green soda dispensers */}
        <rect x="366" y="256" width="24" height="28" rx="3" fill="#D92626" />
        <rect x="394" y="242" width="24" height="28" rx="3" fill="#3A9D3A" />

        {/* Front continuous service counter (orange base + grey top) */}
        <polygon points="445,358 882,138 914,154 477,374" fill="#D5DCE2" />
        <polygon points="477,374 914,154 914,200 477,420" fill="#E87424" />
        <polygon points="445,358 477,374 477,420 445,404" fill="#C45A16" />

        {/* Hanging Illuminated Orange Menu Sign */}
        <g transform="translate(455,212) skewY(-26.5)">
          <rect x="0" y="0" width="440" height="46" fill="#E87424" />
          <rect x="8" y="5" width="66" height="36" fill="#2E7DD1" />
          {/* Fries art */}
          <rect x="26" y="18" width="28" height="20" fill="#D92626" />
          <rect x="29" y="10" width="4" height="10" fill="#FFD166" />
          <rect x="35" y="8" width="4" height="12" fill="#FFD166" />
          <rect x="41" y="10" width="4" height="10" fill="#FFD166" />
          <rect x="47" y="11" width="4" height="9" fill="#FFD166" />

          <rect x="82" y="5" width="72" height="36" fill="#3A9D3A" />
          <VectorBurger x={118} y={24} scale={0.9} />

          {/* Black menu board */}
          <rect x="162" y="5" width="136" height="36" fill="#181A1C" />
          <line x1="172" y1="14" x2="225" y2="14" stroke="#FFF" strokeWidth="2" strokeDasharray="5 3" />
          <line x1="172" y1="22" x2="218" y2="22" stroke="#FFD166" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="172" y1="30" x2="228" y2="30" stroke="#FFF" strokeWidth="2" strokeDasharray="6 3" />
          <line x1="238" y1="14" x2="288" y2="14" stroke="#FFF" strokeWidth="2" strokeDasharray="5 3" />
          <line x1="238" y1="22" x2="282" y2="22" stroke="#FFD166" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="238" y1="30" x2="288" y2="30" stroke="#FFF" strokeWidth="2" strokeDasharray="6 3" />

          {/* Soda + Burger */}
          <rect x="306" y="5" width="60" height="36" fill="#F2F2F2" />
          <polygon points="326,14 346,14 343,36 329,36" fill="#D92626" />
          <rect x="372" y="5" width="60" height="36" fill="#E87424" />
          <VectorBurger x={402} y={24} scale={0.85} />
        </g>
      </g>

      {/* 3 Integrated Cashiers & White POS Registers along the Service Counter */}
      {[0, 1, 2].map(i => {
        const { x, y } = deskPos(i);
        const st = r.staff[3 + i];
        const selected = isSel(sel, { k: 'staff', idx: 3 + i });
        return (
          <g key={i} className="hot" onClick={() => setSel({ k: 'staff', idx: 3 + i })}>
            {st.hired ? (
              <CashierCharacter x={x + 12} y={y + 8} morale={st.morale} strike={st.onStrike} scale={0.96} />
            ) : (
              <g>
                <circle cx={x + 12} cy={y + 18} r="17" fill="#FFF8EC" stroke="#38221E" strokeWidth="2.2" />
                <path d={`M${x + 5},${y + 18} H${x + 19} M${x + 12},${y + 11} V${y + 25}`} stroke="#529A3A" strokeWidth="3.8" strokeLinecap="round" />
              </g>
            )}
            {/* White POS Cash Register */}
            <polygon points={`${x + 48},${y + 34} ${x + 68},${y + 24} ${x + 82},${y + 32} ${x + 62},${y + 42}`} fill="#F7F7F7" />
            <polygon points={`${x + 48},${y + 34} ${x + 62},${y + 42} ${x + 62},${y + 54} ${x + 48},${y + 46}`} fill="#CFD6DC" />
            <polygon points={`${x + 62},${y + 42} ${x + 82},${y + 32} ${x + 82},${y + 44} ${x + 62},${y + 54}`} fill="#B0B8C0" />
            <circle cx={x + 36} cy={y + 24} r="44" fill="#fff0" />
            {selected && <circle cx={x + 32} cy={y + 24} r="46" className="sel" />}
          </g>
        );
      })}

      {/* Manager (Müdür) standing hands-on-hips at bottom-left end of counter */}
      <g className="hot" onClick={() => setSel({ k: 'manager' })}>
        <circle cx="315" cy="415" r="36" fill="#fff0" />
        <ManagerCharacter x={315} y={415} scale={1.12} />
        {isSel(sel, { k: 'manager' }) && <circle cx="315" cy="412" r="38" className="sel" />}
      </g>

      {/* Customer Queues in front of the 3 registers */}
      {[0, 1, 2].map(d =>
        r.customers
          .filter(c => c.desk === d)
          .slice(0, 6)
          .map((c, qi) => {
            const base = deskPos(d);
            const cx = base.x + 108 + qi * 42;
            const cy = base.y + 62 + qi * 20;
            return <CustomerCharacter key={c.id} x={cx} y={cy} seed={c.seed} patience={c.patience} first={qi === 0} scale={0.92} />;
          })
      )}

      {r.coins.map(c => (
        <text key={c.id} x={deskPos(c.desk).x + 64} y={deskPos(c.desk).y + 12} className="coin">
          +₺{c.amount}
        </text>
      ))}
    </svg>
  );
}
