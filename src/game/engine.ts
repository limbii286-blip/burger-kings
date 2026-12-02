import { B, CAMPAIGNS, EVENTS, PRS, SPOT_MARKET, UPGRADES, fmt, monthLabel } from './balance';
import type {
  CampaignId, DetractorId, FarmTile, GameState, PRId, SectionId, StaffSlot, TileKind, UpgradeId,
} from './types';

export type Rng = () => number;

export const defaultUpgrades = (): Record<UpgradeId, boolean> => ({
  irrigation: false,
  organic_feed: false,
  gourmet_menu: false,
  double_grill: false,
  self_kiosk: false,
  staff_training: false,
  barn_expand: false,
  vet_clinic: false,
});

// ---------- başlangıç ----------
export function createInitialState(): GameState {
  const layout: [number, number, TileKind][] = [
    [0, 0, 'empty'], [-1, 1, 'empty'],
    [0, 1, 'empty'], [1, 0, 'forest'], [2, -1, 'forest'],
    [0, 2, 'empty'], [1, 1, 'empty'], [2, 0, 'empty'], [3, -1, 'forest'],
    [0, 3, 'village_locked'], [1, 2, 'soy'], [2, 1, 'pasture'], [3, 0, 'forest'],
    [0, 4, 'village_locked'], [1, 3, 'village_locked'], [2, 2, 'empty'], [3, 1, 'empty'], [4, 0, 'forest'],
    [1, 4, 'village_locked'], [2, 3, 'empty'], [3, 2, 'empty'], [4, 1, 'park'],
    [1, 5, 'empty'], [2, 4, 'empty'], [3, 3, 'empty'], [4, 2, 'empty'], [5, 1, 'empty'],
    [3, 4, 'empty'], [4, 3, 'park'], [5, 2, 'empty'],
    [4, 4, 'empty'], [5, 3, 'empty'],
  ];
  const tiles: FarmTile[] = layout.map(([col, row, kind], id) => ({
    id,
    row,
    col,
    kind,
    fertility: 100,
    density: kind === 'pasture' ? 2 : 1,
    gmo: false,
    cowGrowth: kind === 'pasture' ? 0.15 : 0,
  }));
  const staff: StaffSlot[] = [];
  for (let i = 0; i < 6; i++) {
    staff.push({
      id: i < 3 ? `cook${i}` : `cashier${i - 3}`,
      role: i < 3 ? 'cook' : 'cashier',
      hired: i === 0 || i === 3,
      morale: 80, onStrike: false, boost: 0, work: 0,
    });
  }
  return {
    screen: 'title', cash: B.startCash, monthIndex: 0, monthProgress: 0, speed: 1,
    section: 'agriculture', tiles, villageBribed: false,
    feedlot: {
      cows: 5, sickCows: 0, fodder: 140, capacity: B.feedlotCapacity, progress: 0,
      useFiller: false, useVitamins: false, useExtraMix: false, pattiesTotal: 0, growth: 0,
    },
    restaurant: {
      patties: 50, burgers: 4, staff, customers: [], recentlyServed: [], coins: [], arrivalTimer: 0,
      soldThisMonth: 0, soldTotal: 0, lostThisMonth: 0,
    },
    hq: {
      room: 'board',
      detractors: { consumers: 70, nature: 70, workers: 70, health: 70, locals: 70 },
      campaigns: { food_guide: false, neighborhood: false, kids_toy: false, cartoon: false },
      pr: { municipality: false, trees: false, hygiene: false, dietitian: false },
      brand: 20,
    },
    history: [], acc: { sales: 0, staff: 0, farm: 0, marketing: 0, pr: 0, fines: 0 },
    notices: [{ id: 0, text: 'Burger Krallığına hoş geldin! Önce zamanı başlat.', tone: 'info' }],
    nextId: 1, milestones: [], peakCash: B.startCash, gameOverReason: '',
    upgrades: defaultUpgrades(), branches: 1, activeEvent: null,
  };
}

export function notify(s: GameState, text: string, tone: 'info' | 'good' | 'warn' | 'danger' = 'info') {
  s.notices.push({ id: s.nextId++, text, tone });
  if (s.notices.length > 6) s.notices.shift();
}

// ---------- yardımcılar ----------
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const count = (s: GameState, k: TileKind) => s.tiles.filter(t => t.kind === k).length;
const hit = (s: GameState, d: DetractorId, amt: number) => {
  s.hq.detractors[d] = clamp(s.hq.detractors[d] + amt, 0, 100);
};
export const activeStaff = (st: StaffSlot) => st.hired && !st.onStrike;

function spend(s: GameState, cost: number, bucket?: keyof GameState['acc']): boolean {
  if (s.cash < cost) {
    notify(s, `Yetersiz bakiye! ${fmt(cost)} gerekiyor.`, 'warn');
    return false;
  }
  s.cash -= cost;
  if (bucket) s.acc[bucket] += cost;
  return true;
}

// ---------- oyuncu eylemleri (state'i yerinde değiştirir) ----------
export type TileAct = 'soy' | 'pasture' | 'sell' | 'gmo' | 'densUp' | 'densDown' | 'heal';

export function tileAction(s: GameState, id: number, act: TileAct) {
  const t = s.tiles[id];
  if (!t) return;
  const wasWild = t.kind === 'forest' || t.kind === 'park';
  switch (act) {
    case 'soy':
    case 'pasture': {
      if (t.kind === 'village_locked' || t.kind === 'barren') return;
      const already = t.kind === (act === 'soy' ? 'soy' : 'pasture');
      if (already) return;
      const cost = t.kind === 'empty' || wasWild ? (act === 'soy' ? B.soyCost : B.pastureCost) : B.pastureCost;
      if (!spend(s, cost)) return;
      t.kind = act;
      t.density = act === 'pasture' ? 2 : 1;
      t.gmo = false;
      t.cowGrowth = act === 'pasture' ? 0.15 : 0;
      if (wasWild) { hit(s, 'nature', -12); t.fertility = 100; notify(s, 'Doğa Dostları ağaçların gitmesine üzüldü 🌳', 'warn'); }
      break;
    }
    case 'sell':
      if (t.kind !== 'soy' && t.kind !== 'pasture') return;
      s.cash += B.sellValue;
      t.kind = 'empty'; t.gmo = false; t.cowGrowth = 0;
      break;
    case 'gmo':
      if (t.kind !== 'soy') return;
      t.gmo = !t.gmo;
      break;
    case 'densUp': if (t.kind === 'pasture') t.density = Math.min(4, t.density + 1); break;
    case 'densDown': if (t.kind === 'pasture') t.density = Math.max(1, t.density - 1); break;
    case 'heal':
      if (t.kind !== 'barren') return;
      if (!spend(s, B.sellValue)) return;
      t.kind = 'empty'; t.fertility = 50;
      break;
  }
}

export function buyVillagePermit(s: GameState) {
  if (s.villageBribed) return;
  if (!spend(s, B.villageBribe)) return;
  s.villageBribed = true;
  s.tiles.forEach(t => { if (t.kind === 'village_locked') { t.kind = 'empty'; t.fertility = 100; } });
  hit(s, 'locals', -25);
  notify(s, 'Köy arazileri açıldı ama yerel halk hiç memnun değil 🏡', 'warn');
}

export function toggleFeed(s: GameState, k: 'useFiller' | 'useVitamins' | 'useExtraMix') {
  s.feedlot[k] = !s.feedlot[k];
}

export function treatSick(s: GameState) {
  const n = s.feedlot.sickCows;
  if (n === 0) return;
  if (!spend(s, n * B.vetCost, 'farm')) return;
  s.feedlot.sickCows = 0;
  notify(s, `${n} inek tedavi edildi, hepsi iyileşti 💚`, 'good');
}

export function treatOneSickCow(s: GameState) {
  if (s.feedlot.sickCows <= 0) return;
  if (!spend(s, B.vetCost, 'farm')) return;
  s.feedlot.sickCows -= 1;
  notify(s, 'Hasta inek veterinerle iyileştirildi.', 'good');
}

export function cullCow(s: GameState, sick: boolean) {
  if (sick && s.feedlot.sickCows > 0) {
    s.feedlot.sickCows -= 1;
    s.feedlot.cows = Math.max(0, s.feedlot.cows - 1);
    notify(s, 'Hasta inek sürüden ayrıldı (imha edildi). Skandal önlendi.', 'good');
  } else if (!sick && s.feedlot.cows > s.feedlot.sickCows) {
    s.feedlot.cows -= 1;
    notify(s, 'Bir inek sürüden ayrıldı.', 'info');
  }
}

export function hire(s: GameState, idx: number) {
  const st = s.restaurant.staff[idx];
  if (!st || st.hired) return;
  st.hired = true; st.morale = 80; st.onStrike = false;
  notify(s, `Yeni ${st.role === 'cook' ? 'aşçı' : 'kasiyer'} işe alındı!`, 'good');
}

export function fire(s: GameState, idx: number) {
  const st = s.restaurant.staff[idx];
  if (!st || !st.hired) return;
  st.hired = false; st.onStrike = false; st.work = 0;
  hit(s, 'workers', -10);
}

export function reward(s: GameState, idx: number) {
  const st = s.restaurant.staff[idx];
  if (!st || !st.hired) return;
  if (!spend(s, B.badgeCost, 'staff')) return;
  st.morale = clamp(st.morale + 35, 0, 100);
  st.onStrike = false;
  hit(s, 'workers', 3);
}

export function discipline(s: GameState, idx: number) {
  const st = s.restaurant.staff[idx];
  if (!st || !st.hired) return;
  st.boost = 20;
  st.morale = clamp(st.morale - 15, 0, 100);
  hit(s, 'workers', -8);
}

export function toggleCampaign(s: GameState, id: CampaignId) {
  s.hq.campaigns[id] = !s.hq.campaigns[id];
}
export function togglePR(s: GameState, id: PRId) {
  s.hq.pr[id] = !s.hq.pr[id];
}
export function setSection(s: GameState, sec: SectionId) { s.section = sec; }

export function isOrganicActive(s: GameState): boolean {
  return Boolean(
    s.upgrades?.organic_feed &&
    !s.feedlot.useFiller &&
    !s.feedlot.useExtraMix &&
    !s.feedlot.useVitamins &&
    !s.tiles.some(t => t.gmo)
  );
}

export function mealPrice(s: GameState): number {
  return B.mealPrice + (s.upgrades?.gourmet_menu ? 23 : 0) + (isOrganicActive(s) ? 7 : 0);
}

export function fodderCap(s: GameState): number {
  return s.upgrades?.barn_expand ? 750 : 400;
}

export function branchCost(s: GameState): number {
  return Math.round(25000 * Math.pow(1.45, Math.max(0, (s.branches || 1) - 1)));
}

export function buyUpgrade(s: GameState, id: UpgradeId) {
  if (!s.upgrades) s.upgrades = defaultUpgrades();
  if (s.upgrades[id]) return;
  const u = UPGRADES[id];
  if (!spend(s, u.cost, id === 'irrigation' || id === 'barn_expand' || id === 'vet_clinic' || id === 'organic_feed' ? 'farm' : 'staff')) return;
  s.upgrades[id] = true;
  if (id === 'barn_expand') s.feedlot.capacity = 30;
  notify(s, `Yatırım tamamlandı: ${u.name} 🚀`, 'good');
}

export function buyBranch(s: GameState) {
  const cur = s.branches || 1;
  if (cur >= 8) return;
  const cost = branchCost(s);
  if (!spend(s, cost)) return;
  s.branches = cur + 1;
  s.hq.brand = clamp(s.hq.brand + 6, 0, 100);
  notify(s, `${s.branches}. Burger Krallığı şubesi açıldı! 🏪`, 'good');
}

export function buyEmergencyFodder(s: GameState) {
  const cap = fodderCap(s);
  if (s.feedlot.fodder >= cap) return;
  if (!spend(s, SPOT_MARKET.fodderCost, 'farm')) return;
  s.feedlot.fodder = Math.min(cap, s.feedlot.fodder + SPOT_MARKET.fodderAmt);
  notify(s, `Acil pazardan +${SPOT_MARKET.fodderAmt} yem alındı 🌾`, 'good');
}

export function buyEmergencyCows(s: GameState) {
  if (s.feedlot.cows >= s.feedlot.capacity) return;
  if (!spend(s, SPOT_MARKET.cowCost, 'farm')) return;
  const added = Math.min(SPOT_MARKET.cowAmt, s.feedlot.capacity - s.feedlot.cows);
  s.feedlot.cows += added;
  notify(s, `Acil pazardan +${added} inek ahıra alındı 🐄`, 'good');
}

export function resolveEvent(s: GameState, choiceIdx: 0 | 1) {
  if (!s.activeEvent) return;
  const ch = s.activeEvent.choices[choiceIdx];
  if (ch.cash) {
    s.cash += ch.cash;
    if (ch.cash > 0) s.acc.sales += ch.cash;
  }
  if (ch.brand) s.hq.brand = clamp(s.hq.brand + ch.brand, 0, 100);
  if (ch.fodder) s.feedlot.fodder = Math.min(fodderCap(s), s.feedlot.fodder + ch.fodder);
  if (ch.morale) {
    for (const st of s.restaurant.staff) {
      if (st.hired) { st.morale = clamp(st.morale + ch.morale, 0, 100); if (st.morale > 0) st.onStrike = false; }
    }
  }
  if (ch.detractor) hit(s, ch.detractor.id, ch.detractor.delta);
  notify(s, `${s.activeEvent.title}: ${ch.label}`, 'info');
  s.activeEvent = null;
}

// ---------- türetilmiş değerler ----------
export function monthlyDemand(s: GameState) {
  return 30 + s.hq.brand * 0.9;
}
export function campaignBoost(s: GameState) {
  return (Object.keys(CAMPAIGNS) as CampaignId[]).reduce((a, k) => a + (s.hq.campaigns[k] ? CAMPAIGNS[k].boost : 0), 0);
}
export function monthlyRunningCost(s: GameState) {
  const staff = s.restaurant.staff.filter(x => x.hired).length * B.wage;
  const gmo = s.tiles.filter(t => t.gmo && t.kind === 'soy').length * B.gmoMonthly;
  const vit = s.feedlot.useVitamins ? B.vitaminMonthly : 0;
  const mk = (Object.keys(CAMPAIGNS) as CampaignId[]).reduce((a, k) => a + (s.hq.campaigns[k] ? CAMPAIGNS[k].cost : 0), 0);
  const pr = (Object.keys(PRS) as PRId[]).reduce((a, k) => a + (s.hq.pr[k] ? PRS[k].cost : 0), 0);
  return { staff, farm: gmo + vit, marketing: mk, pr, total: staff + gmo + vit + mk + pr };
}

export type Alert = 'none' | 'warn' | 'danger';
export function getAlerts(s: GameState): Record<SectionId, Alert> {
  const f = s.feedlot;
  const minDet = Math.min(...Object.values(s.hq.detractors));
  const r = s.restaurant;
  return {
    agriculture: s.tiles.some(t => t.kind === 'barren') || f.fodder < 25 ? 'warn' : 'none',
    feedlot: f.sickCows > 0 ? 'danger' : f.fodder < 20 || f.cows === 0 ? 'warn' : 'none',
    restaurant: r.patties === 0 && r.burgers === 0 ? 'danger'
      : r.staff.some(x => x.onStrike) || r.lostThisMonth > 5 ? 'warn' : 'none',
    hq: minDet < 10 ? 'danger' : minDet < 25 ? 'warn' : 'none',
  };
}

// ---------- simülasyon ----------
export function tick(s: GameState, dtReal: number, rng: Rng = Math.random) {
  if (s.screen !== 'playing' || s.speed === 0 || s.activeEvent) return;
  const dt = dtReal * s.speed;
  const r = s.restaurant;
  const f = s.feedlot;
  const perSec = 1 / B.monthSeconds;
  const organic = isOrganicActive(s);
  const price = mealPrice(s);

  // Ahır: yem tüketimi + köfte
  const healthy = Math.max(0, f.cows - f.sickCows);
  const eat = healthy * B.fodderPerCow * (f.useFiller ? 0.6 : 1) * perSec * dt;
  if (healthy > 0 && f.fodder > 0) {
    f.fodder = Math.max(0, f.fodder - eat);
    const rate = 0.28 * (f.useVitamins ? 1.45 : 1);
    f.progress += healthy * rate * perSec * dt;
    while (f.progress >= 1 && f.cows > 0) {
      f.progress -= 1;
      f.cows -= 1;
      const made = Math.round(B.pattiesPerCowMonth * 3 * (f.useExtraMix ? 1.35 : 1));
      r.patties += made;
      f.pattiesTotal += made;
    }
  }

  // Restoran: aşçılar
  for (let i = 0; i < 3; i++) {
    const st = r.staff[i];
    if (!activeStaff(st)) continue;
    st.boost = Math.max(0, st.boost - dt);
    const speed = 2 * (st.boost > 0 ? 1.5 : 1) * (st.morale < 30 ? 0.6 : 1) * (s.upgrades?.double_grill ? 1.45 : 1);
    if (r.patties >= 1 && r.burgers < 30) {
      st.work += dt * speed;
      while (st.work >= 1 && r.patties >= 1 && r.burgers < 30) {
        st.work -= 1; r.patties -= 1; r.burgers += 1;
      }
    }
  }
  // müşteri gelişi
  r.arrivalTimer -= dt;
  if (r.arrivalTimer <= 0) {
    const demand = monthlyDemand(s);
    r.arrivalTimer += B.monthSeconds / demand * (0.7 + rng() * 0.6);
    const desks = [0, 1, 2].filter(d => activeStaff(r.staff[3 + d]));
    const qlen = (d: number) => r.customers.filter(c => c.desk === d).length;
    const d = desks.length ? desks.reduce((a, b) => (qlen(a) <= qlen(b) ? a : b)) : -1;
    if (d < 0 || qlen(d) >= 6) {
      r.lostThisMonth++;
    } else {
      r.customers.push({ id: s.nextId++, desk: d, patience: s.upgrades?.self_kiosk ? 24 : 18, seed: rng(), walkProgress: 0 });
    }
  }
  // kasiyerler
  for (let d = 0; d < 3; d++) {
    const st = r.staff[3 + d];
    if (!activeStaff(st)) continue;
    st.boost = Math.max(0, st.boost - dt);
    const q = r.customers.filter(c => c.desk === d);
    if (q.length && r.burgers >= 1) {
      st.work += dt * 1.7 * (st.boost > 0 ? 1.5 : 1) * (st.morale < 30 ? 0.6 : 1) * (s.upgrades?.self_kiosk ? 1.45 : 1);
      while (st.work >= 1 && r.burgers >= 1 && q.length) {
        st.work -= 1;
        const c = q.shift()!;
        r.customers = r.customers.filter(x => x.id !== c.id);
        r.burgers -= 1;
        s.cash += price; s.acc.sales += price;
        r.soldThisMonth++; r.soldTotal++;
        if (!r.recentlyServed) r.recentlyServed = [];
        r.recentlyServed.push({ id: c.id, desk: d, seed: c.seed, age: 0 });
        r.coins.push({ id: s.nextId++, desk: d, age: 0, amount: price });
      }
    } else st.work = Math.min(st.work, 0.9);
  }
  // sabır & yürüme animasyonu
  for (const c of r.customers) {
    c.patience -= dt;
    c.walkProgress = Math.min(1, (c.walkProgress ?? 1) + dt * 1.8);
  }
  const before = r.customers.length;
  r.customers = r.customers.filter(c => c.patience > 0);
  r.lostThisMonth += before - r.customers.length;
  if (!r.recentlyServed) r.recentlyServed = [];
  for (const sc of r.recentlyServed) sc.age += dtReal;
  r.recentlyServed = r.recentlyServed.filter(sc => sc.age < 1.8);
  for (const c of r.coins) c.age += dtReal;
  r.coins = r.coins.filter(c => c.age < 1.2);

  // Mera: buzağı büyümesi ve ahıra sevk
  for (const t of s.tiles) {
    if (t.kind !== 'pasture') continue;
    const pastureRate = 0.55 * t.density * (t.fertility / 100 + 0.3) * (organic ? 1.3 : 1) * perSec * dt;
    t.cowGrowth = (t.cowGrowth ?? 0) + pastureRate;
    while (t.cowGrowth >= 1 && f.cows < f.capacity) {
      t.cowGrowth -= 1;
      f.cows += 1;
    }
    if (t.cowGrowth > 1) t.cowGrowth = 1;
  }

  s.monthProgress += dt * perSec;
  if (s.monthProgress >= 1) { s.monthProgress -= 1; monthEnd(s, rng); }
}

export function monthEnd(s: GameState, rng: Rng = Math.random) {
  const f = s.feedlot;
  const r = s.restaurant;
  const label = monthLabel(s.monthIndex);

  // tarım
  const capFodder = fodderCap(s);
  const organic = isOrganicActive(s);
  const irrig = Boolean(s.upgrades?.irrigation);
  for (const t of s.tiles) {
    if (t.kind === 'soy') {
      f.fodder = Math.min(capFodder, f.fodder + B.soyYield * (t.fertility / 100) * (t.gmo ? B.gmoYieldBonus : 1) * (organic ? 1.3 : 1));
      const decay = t.gmo ? 14 : 8;
      t.fertility -= irrig ? decay * 0.5 : decay;
    } else if (t.kind === 'pasture') {
      const decay = [0, 2, 3, 5, 7][t.density] ?? 3;
      t.fertility -= irrig ? decay * 0.5 : decay;
    } else if (t.kind === 'empty') {
      t.fertility = Math.min(100, t.fertility + (irrig ? 16 : 8));
    }
    if ((t.kind === 'soy' || t.kind === 'pasture') && t.fertility <= 0) {
      t.fertility = 0; t.kind = 'barren'; t.gmo = false;
      notify(s, 'Bir arazi çoraklaştı! İyileştirmen gerek. 🏜️', 'danger');
    }
  }
  const room = f.capacity - f.cows;
  const born = Math.min(room, Math.floor(f.growth));
  f.cows += born; f.growth -= Math.floor(f.growth);
  if (f.growth > 3) f.growth = 3;

  // hastalık
  const risk = ((f.useFiller ? 0.04 : 0) + (f.useExtraMix ? 0.05 : 0)) * (s.upgrades?.vet_clinic ? 0.3 : 1);
  if (risk > 0) {
    for (let i = 0; i < f.cows - f.sickCows; i++) if (rng() < risk) f.sickCows++;
    if (f.sickCows > 0) notify(s, `${f.sickCows} inek hasta! Veterineri ara 🩹`, 'danger');
  }
  if (s.upgrades?.vet_clinic && f.sickCows > 0) {
    f.sickCows -= 1;
    notify(s, 'Klinik 1 hasta ineği ücretsiz iyileştirdi 💚', 'good');
  }

  // ekstra franchise şube gelirleri
  const extraBranches = Math.max(0, (s.branches || 1) - 1);
  if (extraBranches > 0) {
    const unitRev = Math.round(mealPrice(s) * 0.72);
    let totalBrRev = 0;
    for (let b = 0; b < extraBranches; b++) {
      const used = Math.min(r.patties, 28);
      r.patties -= used;
      r.soldTotal += used;
      totalBrRev += 2400 + used * unitRev;
    }
    s.cash += totalBrRev;
    s.acc.sales += totalBrRev;
  }

  // masraflar
  const c = monthlyRunningCost(s);
  s.cash -= c.total;
  s.acc.staff += c.staff; s.acc.farm += c.farm; s.acc.marketing += c.marketing; s.acc.pr += c.pr;

  // çalışan morali
  for (const st of r.staff) {
    if (!st.hired) continue;
    const moraleDrop = s.upgrades?.staff_training ? -3 : -8;
    st.morale = clamp(st.morale + moraleDrop + (s.hq.detractors.workers > 60 ? 3 : 0), 0, 100);
    if (st.morale <= 0 && !st.onStrike) {
      st.onStrike = true;
      notify(s, `${st.role === 'cook' ? 'Bir aşçı' : 'Bir kasiyer'} greve gitti! Rozetle ikna et 🪧`, 'danger');
    }
  }

  // memnuniyet hedefleri
  const cleared = Math.max(0, 7 - count(s, 'forest') - count(s, 'park')); // 5 orman + 2 park başlangıç (6x6)
  const barren = count(s, 'barren');
  const gmo = s.tiles.filter(t => t.gmo).length;
  const hired = r.staff.filter(x => x.hired);
  const avgMorale = hired.length ? hired.reduce((a, x) => a + x.morale, 0) / hired.length : 60;
  const strikes = r.staff.filter(x => x.onStrike).length;
  const cp = s.hq.campaigns, pr = s.hq.pr;
  const target: Record<DetractorId, number> = {
    consumers: 70 - f.sickCows * 15 - (f.useFiller ? 15 : 0) - (f.useExtraMix ? 20 : 0) + (pr.hygiene ? 25 : 0) + (cp.food_guide ? 10 : 0) + (s.upgrades?.gourmet_menu ? 10 : 0),
    nature: 70 - cleared * 12 - barren * 8 - gmo * 5 + (pr.trees ? 25 : 0) + (organic ? 15 : 0),
    workers: 70 + (avgMorale - 60) * 0.5 - strikes * 25 + (s.upgrades?.staff_training ? 12 : 0),
    health: 70 - (f.useVitamins ? 15 : 0) - (f.useExtraMix ? 15 : 0) - (f.useFiller ? 10 : 0) + (pr.dietitian ? 25 : 0) + (cp.food_guide ? 10 : 0) - (cp.kids_toy ? 10 : 0) + (organic ? 15 : 0),
    locals: 70 - (s.villageBribed ? 25 : 0) + (pr.municipality ? 25 : 0) + (cp.neighborhood ? 10 : 0),
  };
  const ids = Object.keys(target) as DetractorId[];
  for (const d of ids) {
    const cur = s.hq.detractors[d];
    s.hq.detractors[d] = clamp(cur + (clamp(target[d], 0, 100) - cur) * 0.3, 0, 100);
  }

  // marka
  const angry = ids.filter(d => s.hq.detractors[d] < 25).length;
  const brandTarget = clamp(20 + campaignBoost(s) - angry * 8 - (r.lostThisMonth > 8 ? 4 : 0) + (r.soldThisMonth > 40 ? 4 : 0), 0, 100);
  s.hq.brand += (brandTarget - s.hq.brand) * 0.4;

  // cezalar
  let fines = f.sickCows * 300;
  for (const d of ids) if (s.hq.detractors[d] < 15) fines += 400;
  if (fines > 0) {
    s.cash -= fines; s.acc.fines += fines;
    notify(s, `Protesto ve ceza zararı: ${fmt(fines)} 📣`, 'danger');
  }

  // kayıt
  const net = s.acc.sales - s.acc.staff - s.acc.farm - s.acc.marketing - s.acc.pr - s.acc.fines;
  s.history.push({
    index: s.monthIndex, label, sales: s.acc.sales, staff: s.acc.staff, farm: s.acc.farm,
    marketing: s.acc.marketing, pr: s.acc.pr, fines: s.acc.fines, net, cash: s.cash,
  });
  if (s.history.length > 24) s.history.shift();
  s.acc = { sales: 0, staff: 0, farm: 0, marketing: 0, pr: 0, fines: 0 };
  r.soldThisMonth = 0; r.lostThisMonth = 0;
  s.monthIndex++;
  s.peakCash = Math.max(s.peakCash, s.cash);
  notify(s, `${label} bitti: net ${fmt(net)}`, net >= 0 ? 'good' : 'warn');

  // başarımlar
  const ms = (key: string, cond: boolean, text: string) => {
    if (cond && !s.milestones.includes(key)) { s.milestones.push(key); notify(s, `🏅 ${text}`, 'good'); }
  };
  ms('100k', s.cash >= 100000, 'İlk ₺100.000!');
  ms('year', s.monthIndex >= 12, '1 yıl hayatta kaldın!');
  ms('500', r.soldTotal >= 500, '500 menü satıldı!');
  ms('happy', r.staff.filter(x => x.hired).length >= 4 && avgMorale > 70, 'Mutlu ekip!');
  ms('farm_king', count(s, 'soy') + count(s, 'pasture') >= 6, 'Tarım İmparatoru!');
  ms('scandal_free', s.monthIndex >= 6 && ids.every(d => s.hq.detractors[d] > 50), 'Temiz Sicil!');
  ms('empire', (s.branches || 1) >= 3, 'Şube İmparatorluğu!');
  ms('organic_king', organic && Boolean(s.upgrades?.gourmet_menu) && s.cash >= 100000, 'Organik Gurme Kralı!');

  // her 3 ayda bir stratejik karar olayı
  if (s.monthIndex > 0 && s.monthIndex % 3 === 0 && !s.activeEvent) {
    s.activeEvent = EVENTS[(Math.floor(s.monthIndex / 3) - 1) % EVENTS.length];
  }

  // oyun sonu
  const boycott = ids.filter(d => s.hq.detractors[d] <= 5).length >= 3;
  if (s.cash < B.bankruptcy) { s.screen = 'gameover'; s.gameOverReason = 'İflas! Borçlar çok büyüdü.'; }
  else if (boycott) { s.screen = 'gameover'; s.gameOverReason = 'Boykot! Üç grup birden bizden vazgeçti.'; }
  if (s.screen === 'gameover') s.speed = 0;
}

// ---------- kayıt ----------
const KEY = 'burger-kralligi-save-v1';
export function saveGame(s: GameState) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...s, screen: 'playing', speed: 0 })); } catch { /* yoksay */ }
}
export function loadGame(): GameState | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const g = JSON.parse(raw) as GameState;
    return {
      ...g,
      upgrades: { ...defaultUpgrades(), ...(g.upgrades || {}) },
      branches: g.branches || 1,
      activeEvent: g.activeEvent ?? null,
    };
  } catch { return null; }
}
export const hasSave = () => { try { return !!localStorage.getItem(KEY); } catch { return false; } };
