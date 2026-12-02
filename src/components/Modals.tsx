import titleHero from '../assets/title-hero.jpg';
import { DETRACTORS, SPOT_MARKET, TUTORIAL, UPGRADES, fmt } from '../game/balance';
import { branchCost, fodderCap, isOrganicActive, mealPrice } from '../game/engine';
import { ACHIEVEMENT_META } from '../game/steam';
import type { DetractorId, GameEvent, GameState, UpgradeId } from '../game/types';
import {
  BurgerIcon,
  CoinIcon,
  CowIcon,
  MoodFace,
  SoyIcon,
  TreeFundIcon,
  DietitianIcon,
  HygieneIcon,
  TownHallIcon,
  BadgeIcon,
} from './art/Icons';
import { VectorPatty } from './art/Sprites';

export function Modal({ children, onClose }: { children: React.ReactNode; onClose?: () => void }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>{children}</div>
    </div>
  );
}

export function TitleScreen(p: {
  hasSave: boolean;
  sound: boolean;
  onNew: () => void;
  onContinue: () => void;
  onHelp: () => void;
  onSound: () => void;
}) {
  return (
    <Modal>
      <img
        src={titleHero}
        alt="Burger Krallığı"
        className="title-hero"
      />
      <h2>Burger Krallığı</h2>
      <p>Çiftlikten restorana, sevimli burger imparatorluğunu sen kur!</p>
      <button className="btn red" onClick={p.onNew}>YENİ OYUN</button>
      {p.hasSave && <button className="btn" onClick={p.onContinue}>DEVAM ET</button>}
      <button className="btn" onClick={p.onHelp}>NASIL OYNANIR</button>
      <button className="btn" onClick={p.onSound}>SES: {p.sound ? 'AÇIK' : 'KAPALI'}</button>
    </Modal>
  );
}

export function Tutorial({ page, setPage, onClose }: { page: number; setPage: (n: number) => void; onClose: () => void }) {
  const t = TUTORIAL[page];
  return (
    <Modal>
      <h2>{t.t}</h2>
      {page === 0 && (
        <div className="flow">
          <SoyIcon size={36} />
          <CowIcon size={36} />
          <span>→</span>
          <svg width="36" height="24" viewBox="0 0 36 24"><VectorPatty x={18} y={12} scale={1.1} /></svg>
          <span>→</span>
          <BurgerIcon size={36} />
          <span>→</span>
          <CoinIcon size={36} />
        </div>
      )}
      <p>{t.d}</p>
      <p>{page + 1} / {TUTORIAL.length}</p>
      <div style={{ display: 'flex', gap: '.5em' }}>
        <button className="btn small" disabled={page === 0} onClick={() => setPage(page - 1)}>◀ Geri</button>
        <button className="btn small" style={{ flex: 1 }} onClick={onClose}>Kapat ✖</button>
        <button className="btn small" disabled={page === TUTORIAL.length - 1} onClick={() => setPage(page + 1)}>İleri ▶</button>
      </div>
    </Modal>
  );
}

export function PauseMenu(p: {
  sound: boolean;
  onContinue: () => void;
  onHelp: () => void;
  onAchievements: () => void;
  onSave: () => void;
  onSound: () => void;
  onQuit: () => void;
}) {
  return (
    <Modal onClose={p.onContinue}>
      <h2>Menü</h2>
      <button className="btn red" onClick={p.onContinue}>OYUNA DEVAM</button>
      <button className="btn" onClick={p.onHelp}>NASIL OYNANIR</button>
      <button className="btn" onClick={p.onAchievements}>BAŞARIMLAR</button>
      <button className="btn" onClick={p.onSave}>KAYDET</button>
      <button className="btn" onClick={p.onSound}>SES: {p.sound ? 'AÇIK' : 'KAPALI'}</button>
      <button className="btn" onClick={p.onQuit}>ANA MENÜ</button>
    </Modal>
  );
}

export function AchievementsModal({ unlocked, onClose }: { unlocked: string[]; onClose: () => void }) {
  const keys = Object.keys(ACHIEVEMENT_META);
  return (
    <Modal onClose={onClose}>
      <h2>Başarımlar ({unlocked.length}/{keys.length})</h2>
      {keys.map(k => {
        const ok = unlocked.includes(k);
        const m = ACHIEVEMENT_META[k];
        return (
          <div key={k} className="row" style={{ opacity: ok ? 1 : 0.45, background: '#fff7', padding: '.45em .7em', borderRadius: 10 }}>
            <BadgeIcon size={28} />
            <div>
              <b style={{ display: 'block' }}>{m.title}</b>
              <span style={{ fontSize: '.85em' }}>{m.desc}</span>
            </div>
          </div>
        );
      })}
      <button className="btn" onClick={onClose}>Kapat</button>
    </Modal>
  );
}

export function GameOver({ s, onRestart }: { s: GameState; onRestart: () => void }) {
  return (
    <Modal>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}>
        <MoodFace value={10} size={74} />
      </div>
      <h2>Oyun Bitti</h2>
      <p>{s.gameOverReason}</p>
      <p>Yaşanan ay: {s.monthIndex} · Satılan menü: {s.restaurant.soldTotal}</p>
      <p>En yüksek kasa: {fmt(s.peakCash)}</p>
      <p>
        Rozetler:{' '}
        {s.milestones.length
          ? s.milestones.map(m => ({ '100k': '100K', year: '1 Yıl', '500': '500 Menü', happy: 'Mutlu Ekip' } as Record<string, string>)[m]).join(' · ')
          : '—'}
      </p>
      <button className="btn red" onClick={onRestart}>YENİDEN OYNA</button>
    </Modal>
  );
}

const DET_ICON: Record<DetractorId, React.ReactNode> = {
  consumers: <HygieneIcon size={24} />,
  nature: <TreeFundIcon size={24} />,
  workers: <BadgeIcon size={24} />,
  health: <DietitianIcon size={24} />,
  locals: <TownHallIcon size={24} />,
};

export function Community({ s, onClose }: { s: GameState; onClose: () => void }) {
  return (
    <Modal onClose={onClose}>
      <h2>Topluluk Nabzı</h2>
      {(Object.keys(DETRACTORS) as DetractorId[]).map(id => {
        const v = s.hq.detractors[id];
        return (
          <div key={id} style={{ marginBottom: '.45em' }}>
            <div className="row">
              <MoodFace value={v} size={30} />
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, width: '11.5em' }}>
                {DET_ICON[id]} <b>{DETRACTORS[id].name}</b>
              </span>
              <div className="bar-bg">
                <div
                  className="bar-fg"
                  style={{ width: `${v}%`, background: v > 40 ? '#4cd137' : v > 25 ? '#ffb300' : '#ff1744' }}
                />
              </div>
            </div>
            <div style={{ fontSize: '.8em', textAlign: 'left', opacity: 0.72, marginLeft: '2.8em' }}>
              {DETRACTORS[id].likes}
            </div>
          </div>
        );
      })}
      <button className="btn" onClick={onClose}>Kapat</button>
    </Modal>
  );
}

export function Trend({ s, onClose }: { s: GameState; onClose: () => void }) {
  const h = s.history;
  const W = 520, H = 200;
  const vals = h.map(x => x.net);
  const max = Math.max(1000, ...vals), min = Math.min(-1000, ...vals);
  const x = (i: number) => 20 + (h.length <= 1 ? 0 : (i / (h.length - 1)) * (W - 40));
  const y = (v: number) => 10 + (1 - (v - min) / (max - min)) * (H - 20);
  return (
    <Modal onClose={onClose}>
      <h2>Kâr Trendi</h2>
      {h.length < 2 ? <p>Grafik için en az 2 ay geçmeli</p> : (
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', background: '#fff', borderRadius: 12, border: '3px solid #4a2c2a' }}>
          <line x1="0" x2={W} y1={y(0)} y2={y(0)} stroke="#0004" strokeDasharray="4" />
          <polyline fill="none" stroke="#e63946" strokeWidth="4" points={h.map((r, i) => `${x(i)},${y(r.net)}`).join(' ')} />
          {h.map((r, i) => <circle key={i} cx={x(i)} cy={y(r.net)} r="5" fill="#ffd166" stroke="#4a2c2a" strokeWidth="2" />)}
        </svg>
      )}
      <p>Aylık net kâr (son {h.length} ay)</p>
      <button className="btn" onClick={onClose}>Kapat</button>
    </Modal>
  );
}

export function Budget({ s, onClose }: { s: GameState; onClose: () => void }) {
  const rows = s.history.slice(-6).reverse();
  return (
    <Modal onClose={onClose}>
      <h2>Bütçe Defteri</h2>
      {rows.length === 0 ? <p>Henüz ay sonu olmadı.</p> : (
        <table>
          <thead><tr><th>Ay</th><th>Satış</th><th>Maaş</th><th>Çiftlik</th><th>Reklam</th><th>PR</th><th>Ceza</th><th>Net</th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.index}>
                <td>{r.label}</td><td>{fmt(r.sales)}</td><td>{fmt(r.staff)}</td><td>{fmt(r.farm)}</td>
                <td>{fmt(r.marketing)}</td><td>{fmt(r.pr)}</td><td>{fmt(r.fines)}</td>
                <td style={{ color: r.net >= 0 ? '#2e8b2e' : '#d62828' }}>{fmt(r.net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <button className="btn" onClick={onClose}>Kapat</button>
    </Modal>
  );
}

export function UpgradesModal({
  s,
  onBuyUpgrade,
  onBuyBranch,
  onBuyFodder,
  onBuyCows,
  onClose,
}: {
  s: GameState;
  onBuyUpgrade: (id: UpgradeId) => void;
  onBuyBranch: () => void;
  onBuyFodder: () => void;
  onBuyCows: () => void;
  onClose: () => void;
}) {
  const organic = isOrganicActive(s);
  const price = mealPrice(s);
  const bCost = branchCost(s);
  const bMax = (s.branches || 1) >= 8;
  const capF = fodderCap(s);
  const strat = organic && s.upgrades?.gourmet_menu
    ? '🌱 Organik & Gurme'
    : (s.upgrades?.double_grill || s.upgrades?.self_kiosk || (s.branches || 1) > 1)
      ? '⚡ Otomasyon Zinciri'
      : '🏭 Klasik / Endüstriyel';

  const groups: { key: 'organic' | 'chain' | 'farm'; title: string }[] = [
    { key: 'organic', title: '🌱 Organik & Gurme Yolu' },
    { key: 'chain', title: '⚡ Otomasyon & Ekip Yolu' },
    { key: 'farm', title: '🚜 Çiftlik & Ahır Altyapısı' },
  ];
  const ids = Object.keys(UPGRADES) as UpgradeId[];

  return (
    <Modal onClose={onClose}>
      <h2>🚀 İmparatorluk Yatırımları</h2>
      <div className="invest-summary">
        <span><b>Şube:</b> {s.branches || 1}/8</span>
        <span><b>Menü:</b> {fmt(price)}</span>
        <span><b>Strateji:</b> {strat}</span>
      </div>

      <div className="invest-actions">
        <button className="btn red small" disabled={bMax || s.cash < bCost} onClick={onBuyBranch}>
          {bMax ? '🏪 Maksimum Şube (8/8)' : `🏪 Yeni Şube Aç (${fmt(bCost)})`}
        </button>
        <button className="btn small" disabled={s.feedlot.fodder >= capF || s.cash < SPOT_MARKET.fodderCost} onClick={onBuyFodder}>
          🌾 +{SPOT_MARKET.fodderAmt} Acil Yem ({fmt(SPOT_MARKET.fodderCost)})
        </button>
        <button className="btn small" disabled={s.feedlot.cows >= s.feedlot.capacity || s.cash < SPOT_MARKET.cowCost} onClick={onBuyCows}>
          🐄 +{SPOT_MARKET.cowAmt} Acil İnek ({fmt(SPOT_MARKET.cowCost)})
        </button>
      </div>

      {groups.map(g => (
        <div key={g.key} style={{ textAlign: 'left', marginTop: '.55em' }}>
          <div style={{ fontFamily: 'Fredoka', fontSize: '1.05em', color: '#8e171d', marginBottom: '.25em' }}>{g.title}</div>
          <div className="upgrade-grid">
            {ids.filter(id => UPGRADES[id].category === g.key).map(id => {
              const u = UPGRADES[id];
              const owned = Boolean(s.upgrades?.[id]);
              return (
                <button
                  key={id}
                  className={`upgrade-card ${owned ? 'owned' : ''}`}
                  disabled={owned || s.cash < u.cost}
                  onClick={() => onBuyUpgrade(id)}
                >
                  <div className="uc-head">
                    <b>{u.name}</b>
                    <span>{owned ? '✓ Aktif' : fmt(u.cost)}</span>
                  </div>
                  <p>{u.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <button className="btn" style={{ marginTop: '.7em' }} onClick={onClose}>Kapat</button>
    </Modal>
  );
}

export function EventModal({ ev, onChoose }: { ev: GameEvent; onChoose: (idx: 0 | 1) => void }) {
  return (
    <Modal>
      <h2>📣 {ev.title}</h2>
      <p style={{ marginBottom: '.7em' }}>{ev.desc}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '.5em' }}>
        {ev.choices.map((ch, i) => (
          <button key={ch.label} className="btn event-choice" onClick={() => onChoose(i as 0 | 1)}>
            <b>{ch.label}</b>
            <span>{ch.effectText}</span>
          </button>
        ))}
      </div>
    </Modal>
  );
}
