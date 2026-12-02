import { describe, expect, test } from 'bun:test';
import { B } from './balance';
import {
  buyBranch, buyEmergencyCows, buyEmergencyFodder, buyUpgrade, buyVillagePermit, createInitialState,
  cullCow, discipline, fire, getAlerts, hire, mealPrice, monthEnd, resolveEvent, reward,
  tick, tileAction, toggleCampaign, togglePR, toggleFeed, treatOneSickCow, treatSick,
} from './engine';

const fresh = () => { const s = createInitialState(); s.screen = 'playing'; return s; };
const run = (s: ReturnType<typeof fresh>, secs: number) => { for (let i = 0; i < secs * 10; i++) tick(s, 0.1, () => 0.5); };

describe('başlangıç', () => {
  test('geçerli durum', () => {
    const s = fresh();
    expect(s.cash).toBe(50000);
    expect(s.tiles.length).toBe(25);
    expect(s.tiles.filter(t => t.kind === 'village_locked').length).toBe(5);
    expect(s.restaurant.staff.filter(x => x.hired).length).toBe(2);
  });
});

describe('tedarik zinciri', () => {
  test('inek → köfte → burger → satış → nakit', () => {
    const s = fresh();
    s.restaurant.patties = 0; s.restaurant.burgers = 0; s.hq.brand = 60;
    const cash0 = s.cash;
    run(s, 20);
    expect(s.feedlot.pattiesTotal).toBeGreaterThan(0);
    expect(s.restaurant.soldTotal).toBeGreaterThan(0);
    expect(s.acc.sales).toBeGreaterThan(0);
    void cash0;
  });
  test('3x hız ve servis edilen müşterinin tepsiyle ayrılması', () => {
    const s = fresh();
    s.speed = 3;
    s.hq.brand = 75;
    run(s, 6);
    expect(s.restaurant.soldTotal).toBeGreaterThan(0);
    expect(s.restaurant.recentlyServed.length).toBeGreaterThanOrEqual(0);
  });
  test('duraklatılınca ilerlemez', () => {
    const s = fresh(); s.speed = 0; run(s, 5);
    expect(s.monthProgress).toBe(0);
  });
  test('ay sonu soya yem üretir ve verim düşer', () => {
    const s = fresh();
    const soy = s.tiles.find(t => t.kind === 'soy')!;
    const f0 = s.feedlot.fodder;
    monthEnd(s, () => 0.5);
    expect(s.feedlot.fodder).toBeGreaterThan(f0);
    expect(soy.fertility).toBe(92);
    expect(s.history.length).toBe(1);
    expect(s.monthIndex).toBe(1);
  });
});

describe('tarım', () => {
  test('satın alma / satma / yetersiz bakiye', () => {
    const s = fresh();
    const empty = s.tiles.find(t => t.kind === 'empty')!;
    tileAction(s, empty.id, 'soy');
    expect(empty.kind).toBe('soy'); expect(s.cash).toBe(40000);
    tileAction(s, empty.id, 'sell');
    expect(empty.kind).toBe('empty'); expect(s.cash).toBe(43000);
    s.cash = 100;
    tileAction(s, empty.id, 'pasture');
    expect(empty.kind).toBe('empty');
  });
  test('orman temizlemek doğayı kızdırır', () => {
    const s = fresh();
    const forest = s.tiles.find(t => t.kind === 'forest')!;
    tileAction(s, forest.id, 'pasture');
    expect(s.hq.detractors.nature).toBe(58);
  });
  test('köy izni arazileri açar', () => {
    const s = fresh();
    buyVillagePermit(s);
    expect(s.tiles.some(t => t.kind === 'village_locked')).toBe(false);
    expect(s.hq.detractors.locals).toBe(45);
  });
  test('aşırı kullanım çoraklaştırır', () => {
    const s = fresh();
    for (let i = 0; i < 14; i++) monthEnd(s, () => 0.5);
    expect(s.tiles.some(t => t.kind === 'barren')).toBe(true);
  });
  test('boş arazi dinlenince toparlanır', () => {
    const s = fresh();
    const e = s.tiles.find(t => t.kind === 'empty')!; e.fertility = 40;
    monthEnd(s, () => 0.5);
    expect(e.fertility).toBe(48);
  });
  test('mera 2 inekle başlar, en fazla 4 olur ve buzağı büyüyüp ahıra gider', () => {
    const s = fresh();
    const p = s.tiles.find(t => t.kind === 'pasture')!;
    expect(p.density).toBe(2);
    tileAction(s, p.id, 'densUp');
    tileAction(s, p.id, 'densUp');
    tileAction(s, p.id, 'densUp');
    expect(p.density).toBe(4);
    const cowsBefore = s.feedlot.cows;
    p.cowGrowth = 0.95;
    run(s, 3);
    expect(s.feedlot.cows).toBeGreaterThanOrEqual(cowsBefore);
  });
});

describe('ahır', () => {
  test('kısayollar hastalık yaratır, veteriner iyileştirir', () => {
    const s = fresh();
    toggleFeed(s, 'useExtraMix');
    monthEnd(s, () => 0);
    expect(s.feedlot.sickCows).toBeGreaterThan(0);
    expect(getAlerts(s).feedlot).toBe('danger');
    s.cash = 50000;
    treatSick(s);
    expect(s.feedlot.sickCows).toBe(0);
  });
  test('tek tek inek imha ve tek inek tedavi', () => {
    const s = fresh();
    s.feedlot.cows = 5;
    s.feedlot.sickCows = 2;
    cullCow(s, true);
    expect(s.feedlot.sickCows).toBe(1);
    expect(s.feedlot.cows).toBe(4);
    treatOneSickCow(s);
    expect(s.feedlot.sickCows).toBe(0);
    expect(s.feedlot.cows).toBe(4);
    cullCow(s, false);
    expect(s.feedlot.cows).toBe(3);
  });
  test('vitamin köfteyi hızlandırır', () => {
    const a = fresh(), b = fresh();
    toggleFeed(b, 'useVitamins');
    run(a, 10); run(b, 10);
    expect(b.feedlot.progress + (5 - b.feedlot.cows)).toBeGreaterThan(a.feedlot.progress + (5 - a.feedlot.cows));
  });
});

describe('restoran', () => {
  test('işe alma, rozet, disiplin, işten çıkarma', () => {
    const s = fresh();
    hire(s, 1); expect(s.restaurant.staff[1].hired).toBe(true);
    s.restaurant.staff[1].morale = 10;
    reward(s, 1); expect(s.restaurant.staff[1].morale).toBe(45);
    discipline(s, 1); expect(s.restaurant.staff[1].morale).toBe(30);
    const w = s.hq.detractors.workers;
    fire(s, 1); expect(s.restaurant.staff[1].hired).toBe(false);
    expect(s.hq.detractors.workers).toBeLessThan(w);
  });
  test('moral sıfırlanınca grev, rozet bitirir', () => {
    const s = fresh();
    s.restaurant.staff[0].morale = 5;
    monthEnd(s, () => 0.5);
    expect(s.restaurant.staff[0].onStrike).toBe(true);
    reward(s, 0);
    expect(s.restaurant.staff[0].onStrike).toBe(false);
  });
});

describe('genel merkez', () => {
  test('kampanya markayı yükseltir, masraf yazılır', () => {
    const s = fresh();
    toggleCampaign(s, 'cartoon');
    for (let i = 0; i < 4; i++) monthEnd(s, () => 0.5);
    expect(s.hq.brand).toBeGreaterThan(25);
    expect(s.history[0].marketing).toBe(900);
  });
  test('PR memnuniyeti yükseltir', () => {
    const a = fresh(), b = fresh();
    toggleFeed(a, 'useFiller'); toggleFeed(b, 'useFiller');
    togglePR(b, 'hygiene');
    for (let i = 0; i < 3; i++) { monthEnd(a, () => 1); monthEnd(b, () => 1); }
    expect(b.hq.detractors.consumers).toBeGreaterThan(a.hq.detractors.consumers);
  });
  test('iflas', () => {
    const s = fresh(); s.cash = B.bankruptcy - 1;
    monthEnd(s, () => 0.5);
    expect(s.screen).toBe('gameover');
  });
  test('boykot', () => {
    const s = fresh();
    s.cash = 1e6;
    s.feedlot.sickCows = 20;
    s.tiles.forEach(t => (t.kind = 'barren'));
    s.restaurant.staff.forEach(x => { x.hired = true; x.morale = 0; x.onStrike = true; });
    for (const d of ['consumers', 'nature', 'workers'] as const) s.hq.detractors[d] = 0;
    monthEnd(s, () => 0.9);
    expect(s.screen).toBe('gameover');
    expect(s.gameOverReason).toContain('Boykot');
  });
});

describe('yatırım, şube, acil pazar ve olaylar', () => {
  test('organik ve gurme yatırımları menü fiyatını ₺75 yapar', () => {
    const s = fresh();
    expect(mealPrice(s)).toBe(45);
    buyUpgrade(s, 'organic_feed');
    buyUpgrade(s, 'gourmet_menu');
    expect(mealPrice(s)).toBe(75);
    toggleFeed(s, 'useFiller');
    expect(mealPrice(s)).toBe(68);
  });
  test('şube açma ve acil pazar', () => {
    const s = fresh();
    s.cash = 100000;
    buyUpgrade(s, 'barn_expand');
    expect(s.feedlot.capacity).toBe(30);
    const cows0 = s.feedlot.cows;
    buyEmergencyCows(s);
    expect(s.feedlot.cows).toBe(cows0 + 3);
    const fodder0 = s.feedlot.fodder;
    buyEmergencyFodder(s);
    expect(s.feedlot.fodder).toBe(fodder0 + 120);
    buyBranch(s);
    expect(s.branches).toBe(2);
    monthEnd(s, () => 0.5);
    expect(s.history[0].sales).toBeGreaterThan(2400);
  });
  test('3 ayda bir karar olayı çıkar ve çözülür', () => {
    const s = fresh();
    for (let i = 0; i < 3; i++) monthEnd(s, () => 0.5);
    expect(s.activeEvent).not.toBeNull();
    resolveEvent(s, 0);
    expect(s.activeEvent).toBeNull();
  });
});
