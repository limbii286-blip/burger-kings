import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { GameCanvas } from './components/GameCanvas';
import { RadialMenu, type RadialAction } from './components/RadialMenu';
import { AchievementsModal, Budget, Community, GameOver, PauseMenu, TitleScreen, Trend, Tutorial, UpgradesModal, EventModal } from './components/Modals';
import type { Sel } from './components/shared';
import {
  BadgeIcon,
  BudgetIcon,
  BurgerIcon,
  CartoonIcon,
  ChartIcon,
  CoinIcon,
  CowIcon,
  CrownIcon,
  DaisyIcon,
  DietitianIcon,
  DnaIcon,
  DropperIcon,
  EnvelopeIcon,
  FactoryIcon,
  FireXIcon,
  FoodGuideIcon,
  GroupIcon,
  HireIcon,
  HygieneIcon,
  KidsToyIcon,
  MapleLeafIcon,
  MinusIcon,
  MixBowlIcon,
  NeighborhoodIcon,
  PastureIcon,
  PlantHealIcon,
  PlusIcon,
  SnowflakeIcon,
  SoyIcon,
  SunIcon,
  TownHallIcon,
  TractorIcon,
  TreeFundIcon,
  VetIcon,
  WarnFingerIcon,
} from './components/art/Icons';
import { B, CAMPAIGNS, PRS, fmt, monthLabel, seasonOf } from './game/balance';
import * as A from './game/audio';
import * as E from './game/engine';
import { ACHIEVEMENT_META, toggleFullscreen, unlockSteamAchievement } from './game/steam';
import type { CampaignId, GameState, GameSpeed, PRId, SectionId, UpgradeId } from './game/types';

type ModalId = null | 'tutorial' | 'menu' | 'achievements' | 'community' | 'trend' | 'budget' | 'upgrades';

const SECTIONS: { id: SectionId; icon: ReactNode; name: string }[] = [
  { id: 'agriculture', icon: <TractorIcon size={32} />, name: 'Çiftlik' },
  { id: 'feedlot', icon: <CowIcon size={32} />, name: 'Ahır' },
  { id: 'restaurant', icon: <BurgerIcon size={32} />, name: 'Restoran' },
  { id: 'hq', icon: <CrownIcon size={32} />, name: 'Genel Merkez' },
];
const SEASON_ICON = {
  winter: <SnowflakeIcon size={20} />,
  spring: <DaisyIcon size={20} />,
  summer: <SunIcon size={20} />,
  autumn: <MapleLeafIcon size={20} />,
};
const dockPos = [
  { l: 5.3, b: 62.2 },
  { l: 27.9, b: 58.7 },
  { l: 50.6, b: 48.0 },
  { l: 70.9, b: 30.6 },
];

export default function App() {
  const [s, setS] = useState<GameState>(() => E.createInitialState());
  const ref = useRef(s);
  const burstRef = useRef<((x: number, y: number) => void) | null>(null);
  const [sel, setSel] = useState<Sel>(null);
  const [anchor, setAnchor] = useState<{ leftPct: number; topPct: number; x: number; y: number } | null>(null);
  const [modal, setModal] = useState<ModalId>(null);
  const [tPage, setTPage] = useState(0);
  const [hover, setHover] = useState<RadialAction | null>(null);
  const [sound, setSoundState] = useState(true);
  const [prevSpeed, setPrevSpeed] = useState<GameSpeed>(1);
  const [saved, setSaved] = useState(E.hasSave());
  const [displayCash, setDisplayCash] = useState(B.startCash);
  const [cashFlash, setCashFlash] = useState<'' | 'up' | 'down'>('');
  const [achToast, setAchToast] = useState<{ id: string; title: string; desc: string } | null>(null);
  const [portraitPan, setPortraitPan] = useState(false);
  const stageWrapRef = useRef<HTMLDivElement | null>(null);

  const commit = useCallback((n: GameState) => {
    ref.current = n;
    setS(n);
  }, []);
  const mutate = useCallback(
    (fn: (g: GameState) => void) => {
      const n = structuredClone(ref.current);
      fn(n);
      commit(n);
    },
    [commit]
  );

  // Rolling cash counter + flash
  useEffect(() => {
    const diff = s.cash - displayCash;
    if (Math.abs(diff) < 1) {
      if (displayCash !== s.cash) setDisplayCash(s.cash);
      return;
    }
    if (Math.abs(diff) > 30) {
      setCashFlash(diff > 0 ? 'up' : 'down');
      const ft = setTimeout(() => setCashFlash(''), 320);
      const id = requestAnimationFrame(() => setDisplayCash(d => d + (s.cash - d) * 0.28));
      return () => {
        clearTimeout(ft);
        cancelAnimationFrame(id);
      };
    }
    setDisplayCash(s.cash);
  }, [s.cash, displayCash]);

  // Main simulation loop
  useEffect(() => {
    let raf = 0, last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const cur = ref.current;
      if (cur.screen === 'playing' && cur.speed > 0) {
        const n = structuredClone(cur);
        E.tick(n, dt);
        if (cur.section === 'restaurant' && n.restaurant.soldTotal > cur.restaurant.soldTotal && Math.random() < 0.5) A.playCoin();
        if (n.milestones.length > cur.milestones.length) {
          const newest = n.milestones[n.milestones.length - 1];
          const meta = ACHIEVEMENT_META[newest];
          if (meta) {
            setAchToast({ id: newest, ...meta });
            unlockSteamAchievement(newest);
            A.playSparkle();
          }
        }
        if (n.monthIndex !== cur.monthIndex) {
          A.playMonthChime();
          if (n.notices.some(x => x.tone === 'danger' && !cur.notices.some(y => y.id === x.id))) A.playWarn();
          E.saveGame(n);
          setSaved(true);
        }
        if (n.screen === 'gameover') A.playBad();
        commit(n);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [commit]);

  useEffect(() => {
    A.setMusicSection(s.section, sound && s.screen === 'playing' && s.speed > 0);
  }, [s.section, s.screen, s.speed, sound]);

  useEffect(() => {
    if (!portraitPan || !stageWrapRef.current) return;
    const el = stageWrapRef.current;
    el.scrollTo({ left: Math.max(0, (el.scrollWidth - el.clientWidth) / 2), behavior: 'smooth' });
  }, [portraitPan]);

  useEffect(() => {
    const onOrient = () => {
      if (window.innerWidth > window.innerHeight) setPortraitPan(false);
    };
    window.addEventListener('resize', onOrient);
    window.addEventListener('orientationchange', onOrient);
    return () => {
      window.removeEventListener('resize', onOrient);
      window.removeEventListener('orientationchange', onOrient);
    };
  }, []);

  useEffect(() => {
    if (!achToast) return;
    const t = setTimeout(() => setAchToast(null), 4000);
    return () => clearTimeout(t);
  }, [achToast]);

  useEffect(() => {
    const t = setInterval(() => {
      if (ref.current.notices.length) mutate(g => { g.notices.shift(); });
    }, 5000);
    return () => clearInterval(t);
  }, [mutate]);

  const setSpeed = useCallback((sp: GameSpeed) => {
    A.playClick();
    mutate(g => { g.speed = sp; });
  }, [mutate]);

  const pickSection = useCallback((id: SectionId) => {
    A.playClick();
    setSel(null);
    setAnchor(null);
    mutate(g => { g.section = id; });
  }, [mutate]);

  const openMenu = useCallback(() => {
    A.playClick();
    setPrevSpeed(ref.current.speed);
    mutate(g => { g.speed = 0; });
    setModal('menu');
  }, [mutate]);

  const closeMenu = useCallback(() => {
    A.playClick();
    mutate(g => { g.speed = prevSpeed; });
    setModal(null);
  }, [mutate, prevSpeed]);

  // PC Keyboard Shortcuts: Space (pause/play), 1-4 (sections), Esc (close), F (fullscreen)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (ref.current.screen !== 'playing') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setSpeed(ref.current.speed === 0 ? 1 : 0);
      } else if (e.key === '1') pickSection('agriculture');
      else if (e.key === '2') pickSection('feedlot');
      else if (e.key === '3') pickSection('restaurant');
      else if (e.key === '4') pickSection('hq');
      else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
      else if (e.key === 'Escape') {
        if (modal === 'menu') closeMenu();
        else if (modal) setModal(null);
        else if (sel) { setSel(null); setAnchor(null); }
        else openMenu();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSpeed, pickSection, modal, sel, openMenu, closeMenu]);

  const startNew = () => {
    const n = E.createInitialState();
    n.screen = 'playing';
    n.speed = 0;
    commit(n);
    setSel(null);
    setAnchor(null);
    setModal(null);
    A.playSparkle();
  };

  const actions = (): RadialAction[] => {
    if (!sel) return [];
    const m = (fn: (g: GameState) => void, star = false) => () => {
      A.playClick();
      setHover(null);
      mutate(fn);
      if (star && anchor) burstRef.current?.(anchor.x, anchor.y);
    };
    if (sel.k === 'tile') {
      const t = s.tiles[sel.id];
      const id = t.id;
      const out: RadialAction[] = [];
      if (t.kind === 'empty' || t.kind === 'forest' || t.kind === 'park') {
        out.push({ key: 'soy', icon: <SoyIcon />, label: 'Soya ek', desc: 'Araziyi soya tarlasına çevir. Yem üretir.', cost: fmt(B.soyCost), run: m(g => E.tileAction(g, id, 'soy'), true), disabled: s.cash < B.soyCost });
        out.push({ key: 'pas', icon: <PastureIcon />, label: 'Mera kur', desc: 'Mera aç. Aylık yeni inek yetişir.', cost: fmt(B.pastureCost), run: m(g => { E.tileAction(g, id, 'pasture'); A.playMoo(); }, true), disabled: s.cash < B.pastureCost });
      }
      if (t.kind === 'soy') {
        out.push({ key: 'pas', icon: <PastureIcon />, label: 'Meraya çevir', desc: 'Soya tarlasını meraya dönüştür.', cost: fmt(B.pastureCost), run: m(g => E.tileAction(g, id, 'pasture')), disabled: s.cash < B.pastureCost });
        out.push({ key: 'gmo', icon: <DnaIcon />, label: 'Süper gübre', desc: 'Verimi %40 artırır ama toprağı hızla yorar, doğa dostları üzülür.', cost: `aylık ${fmt(B.gmoMonthly)}`, run: m(g => E.tileAction(g, id, 'gmo')), active: t.gmo });
      }
      if (t.kind === 'pasture') {
        out.push({ key: 'soy', icon: <SoyIcon />, label: 'Soyaya çevir', desc: 'Meraya veda, soya tarlası olsun.', cost: fmt(B.pastureCost), run: m(g => E.tileAction(g, id, 'soy')), disabled: s.cash < B.pastureCost });
        out.push({ key: 'up', icon: <PlusIcon />, label: 'Sürüyü artır', desc: 'Daha çok inek, daha hızlı yorulan toprak.', run: m(g => E.tileAction(g, id, 'densUp')), disabled: t.density >= 4 });
        out.push({ key: 'dn', icon: <MinusIcon />, label: 'Sürüyü azalt', desc: 'Daha az inek, toprak dinlenir.', run: m(g => E.tileAction(g, id, 'densDown')), disabled: t.density <= 1 });
      }
      if (t.kind === 'soy' || t.kind === 'pasture')
        out.push({ key: 'sell', icon: <CoinIcon />, label: 'Araziyi sat', desc: 'Araziyi boşalt ve para kazan. Boş arazi dinlenir.', cost: `+${fmt(B.sellValue)}`, run: m(g => E.tileAction(g, id, 'sell')) });
      if (t.kind === 'barren')
        out.push({ key: 'heal', icon: <PlantHealIcon />, label: 'Toprağı iyileştir', desc: 'Çorak toprağı yeniden canlandır.', cost: fmt(B.sellValue), run: m(g => E.tileAction(g, id, 'heal'), true), disabled: s.cash < B.sellValue });
      return out;
    }
    if (sel.k === 'town') {
      if (s.villageBribed) return [];
      return [{ key: 'permit', icon: <EnvelopeIcon />, label: 'Köy izni al', desc: 'Muhtara hediye gönder, köy arazileri açılsın. Yerel halk üzülür.', cost: fmt(B.villageBribe), run: m(g => E.buyVillagePermit(g)), disabled: s.cash < B.villageBribe }];
    }
    if (sel.k === 'silo') return [
      { key: 'fil', icon: <FactoryIcon />, label: 'Dolgu katkı', desc: 'Yemi %40 uzatır ama inekler hasta olabilir, tüketici kızar.', cost: 'bedava', run: m(g => E.toggleFeed(g, 'useFiller')), active: s.feedlot.useFiller },
      { key: 'vit', icon: <DropperIcon />, label: 'Büyüme vitamini', desc: 'İnekler %45 hızlı köfteye hazır. Sağlıkçılar şüpheli bakar.', cost: `aylık ${fmt(B.vitaminMonthly)}`, run: m(g => E.toggleFeed(g, 'useVitamins')), active: s.feedlot.useVitamins },
    ];
    if (sel.k === 'machine') return [
      { key: 'mix', icon: <MixBowlIcon />, label: 'Ekstra karışım', desc: 'Her inekten %35 fazla köfte! Hastalık ve skandal riski yüksek.', cost: 'bedava', run: m(g => E.toggleFeed(g, 'useExtraMix')), active: s.feedlot.useExtraMix },
    ];
    if (sel.k === 'farmer') return [
      { key: 'vet', icon: <VetIcon />, label: 'Veteriner çağır', desc: 'Tüm hasta inekleri iyileştirir.', cost: fmt(s.feedlot.sickCows * B.vetCost), run: m(g => E.treatSick(g), true), disabled: s.feedlot.sickCows === 0 || s.cash < s.feedlot.sickCows * B.vetCost },
    ];
    if (sel.k === 'cow') {
      const out: RadialAction[] = [];
      if (sel.sick && s.feedlot.sickCows > 0) {
        out.push({
          key: 'cull', icon: <FireXIcon />, label: 'İmha Et / Ayır',
          desc: 'Hasta ineği hemen sürüden çıkar (skandalı önler).', cost: 'bedava',
          run: () => { A.playClick(); setHover(null); mutate(g => E.cullCow(g, true)); setSel(null); setAnchor(null); },
        });
        out.push({
          key: 'vet1', icon: <VetIcon />, label: 'Tedavi Et',
          desc: 'Bu hasta ineği veterinerle iyileştir.', cost: fmt(B.vetCost),
          run: () => { A.playClick(); setHover(null); mutate(g => E.treatOneSickCow(g)); if (anchor) burstRef.current?.(anchor.x, anchor.y); setSel(null); setAnchor(null); },
          disabled: s.cash < B.vetCost,
        });
      } else if (s.feedlot.cows > s.feedlot.sickCows) {
        out.push({
          key: 'cull', icon: <FireXIcon />, label: 'İmha Et / Sürüden Çıkar',
          desc: 'İneği sürüden çıkar (yem tasarrufu).', cost: 'bedava',
          run: () => { A.playClick(); setHover(null); mutate(g => E.cullCow(g, false)); setSel(null); setAnchor(null); },
        });
      }
      return out;
    }
    if (sel.k === 'staff') {
      const idx = sel.idx, st = s.restaurant.staff[idx];
      if (!st.hired) return [{ key: 'hire', icon: <HireIcon />, label: st.role === 'cook' ? 'Aşçı al' : 'Kasiyer al', desc: 'Yeni ekip arkadaşı işe al.', cost: `aylık ${fmt(B.wage)}`, run: m(g => E.hire(g, idx), true) }];
      return [
        { key: 'rw', icon: <BadgeIcon />, label: 'Rozet ver', desc: 'Moral +35, grevi bitirir.', cost: fmt(B.badgeCost), run: m(g => { E.reward(g, idx); A.playSparkle(); }, true), disabled: s.cash < B.badgeCost },
        { key: 'dc', icon: <WarnFingerIcon />, label: 'Uyar', desc: 'Kısa süre hızlı çalıştırır ama morali düşürür, sendika üzülür.', run: m(g => E.discipline(g, idx)) },
        { key: 'fr', icon: <FireXIcon />, label: 'İşten çıkar', desc: 'Maaş tasarrufu, ama sendika memnun olmaz.', run: m(g => E.fire(g, idx)) },
      ];
    }
    if (sel.k === 'room') {
      if (sel.room === 'board') return [
        { key: 'com', icon: <GroupIcon />, label: 'Topluluk nabzı', desc: '5 grubun mutluluğunu gör.', run: () => { A.playClick(); setModal('community'); } },
        { key: 'trd', icon: <ChartIcon />, label: 'Kâr trendi', desc: 'Aylık net kâr grafiği.', run: () => { A.playClick(); setModal('trend'); } },
        { key: 'bud', icon: <BudgetIcon />, label: 'Bütçe defteri', desc: 'Gelir ve gider detayları.', run: () => { A.playClick(); setModal('budget'); } },
      ];
      if (sel.room === 'marketing') {
        const icons: Record<CampaignId, ReactNode> = {
          food_guide: <FoodGuideIcon />, neighborhood: <NeighborhoodIcon />, kids_toy: <KidsToyIcon />, cartoon: <CartoonIcon />,
        };
        return (Object.keys(CAMPAIGNS) as CampaignId[]).map(k => ({
          key: k, icon: icons[k], label: CAMPAIGNS[k].name, desc: CAMPAIGNS[k].desc,
          cost: `aylık ${fmt(CAMPAIGNS[k].cost)}`, run: m(g => E.toggleCampaign(g, k), true), active: s.hq.campaigns[k],
        }));
      }
      const prIcons: Record<PRId, ReactNode> = {
        municipality: <TownHallIcon />, trees: <TreeFundIcon />, hygiene: <HygieneIcon />, dietitian: <DietitianIcon />,
      };
      return (Object.keys(PRS) as PRId[]).map(k => ({
        key: k, icon: prIcons[k], label: PRS[k].name, desc: PRS[k].desc,
        cost: `aylık ${fmt(PRS[k].cost)}`, run: m(g => E.togglePR(g, k), true), active: s.hq.pr[k],
      }));
    }
    return [];
  };

  const info = (): string => {
    const f = s.feedlot, r = s.restaurant;
    if (!sel) {
      switch (s.section) {
        case 'agriculture': return `Çiftlik · Yem: ${Math.round(f.fodder)} · İnek: ${f.cows} · Soya: ${E.count(s, 'soy')} · Mera: ${E.count(s, 'pasture')}`;
        case 'feedlot': return `Ahır · İnek: ${f.cows}/${f.capacity} · Hasta: ${f.sickCows} · Yem: ${Math.round(f.fodder)}`;
        case 'restaurant': return `Restoran · Köfte: ${r.patties} · Burger: ${r.burgers} · Satılan (bu ay): ${r.soldThisMonth}`;
        default: return `Genel Merkez · Marka: ${Math.round(s.hq.brand)}% · Aylık gider: ${fmt(E.monthlyRunningCost(s).total)}`;
      }
    }
    if (sel.k === 'tile') {
      const t = s.tiles[sel.id];
      const names = { empty: 'Boş arazi', soy: 'Soya tarlası', pasture: 'Mera', forest: 'Orman', park: 'Çiçek bahçesi', village_locked: 'Köy (izin gerekli: Yeşilköy’e tıkla)', barren: 'Çorak toprak' };
      return `${names[t.kind]} · Verimlilik: %${Math.round(t.fertility)}${t.kind === 'pasture' ? ` · Sürü: ${t.density}/4` : ''}`;
    }
    if (sel.k === 'town') return `Yeşilköy · ${s.villageBribed ? 'Köy arazileri açık' : 'Köy arazileri kilitli'}`;
    if (sel.k === 'silo') return `Yem-Matik · Yem: ${Math.round(f.fodder)} · Dolgu: ${f.useFiller ? 'açık' : 'kapalı'} · Vitamin: ${f.useVitamins ? 'açık' : 'kapalı'}`;
    if (sel.k === 'machine') return `Köfte-Matik · Üretilen köfte: ${f.pattiesTotal} · Ekstra karışım: ${f.useExtraMix ? 'açık' : 'kapalı'}`;
    if (sel.k === 'farmer') return f.sickCows ? `Çiftçi: ${f.sickCows} hasta inek var!` : 'Çiftçi: Tüm inekler sağlıklı';
    if (sel.k === 'cow') return sel.sick ? 'Hasta İnek · Hemen imha edebilir veya tedavi edebilirsin' : 'Sağlıklı Besi İneği · Yemle semirip köfte üretir';
    if (sel.k === 'manager') {
      const hired = r.staff.filter(x => x.hired);
      const avg = hired.length ? Math.round(hired.reduce((a, x) => a + x.morale, 0) / hired.length) : 0;
      return `Müdür: ${hired.length}/6 çalışan · Ort. moral: %${avg} · Satılan: ${r.soldThisMonth} · Kaçırılan: ${r.lostThisMonth}`;
    }
    if (sel.k === 'staff') {
      const st = r.staff[sel.idx];
      const nm = st.role === 'cook' ? 'Aşçı' : 'Kasiyer';
      return st.hired ? `${nm} · Moral: ${st.onStrike ? 'GREVDE' : Math.round(st.morale) + '%'}` : `Boş kadro (${nm})`;
    }
    return { board: 'Yönetim Kurulu', marketing: 'Pazarlama Stüdyosu', pr: 'Halkla İlişkiler Ofisi' }[sel.room];
  };

  const alerts = E.getAlerts(s);
  const acts = actions();
  const season = seasonOf(s.monthIndex);
  const playing = s.screen === 'playing';

  return (
    <div ref={stageWrapRef} className={`viewport-wrap ${portraitPan ? 'portrait-pan' : ''}`}>
      {!portraitPan && (
        <div className="rotate-overlay">
          <svg className="rotate-phone-icon" width="76" height="76" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect x="18" y="8" width="28" height="48" rx="5" fill="#4a2c2a" stroke="#ffd166" strokeWidth="3" />
            <rect x="22" y="14" width="20" height="34" rx="2" fill="#e63946" />
            <circle cx="32" cy="52" r="2.2" fill="#ffd166" />
          </svg>
          <h2>Telefonu Yan Çevir</h2>
          <p>Burger Krallığı yatay ekranda en iyi şekilde oynanır. Telefonunu yan çevir veya dikeyde ekranı yana kaydırarak oyna.</p>
          <button
            className="btn small"
            onClick={() => {
              A.unlockAudio();
              setPortraitPan(true);
            }}
          >
            Dikeyde Yana Kaydırarak Oyna
          </button>
        </div>
      )}
      <div className="stage">
      <GameCanvas
        stateRef={ref}
        sel={sel}
        burstRef={burstRef}
        onSelect={hit => {
          A.playClick();
          setHover(null);
          if (hit) {
            setSel(hit.sel);
            setAnchor({ leftPct: hit.stageLeftPct, topPct: hit.stageTopPct, x: hit.anchorX, y: hit.anchorY });
          } else {
            setSel(null);
            setAnchor(null);
          }
        }}
      />

      <div className="toasts">{s.notices.slice(-3).map(n => <div key={n.id} className={`toast ${n.tone}`}>{n.text}</div>)}</div>

      <div className="timebox">
        <span>{monthLabel(s.monthIndex)}</span>
        <span style={{ display: 'inline-flex', alignItems: 'center' }}>{SEASON_ICON[season]}</span>
        <button className={s.speed === 0 ? 'on' : ''} onClick={() => setSpeed(0)} title="Duraklat (Space)">❚❚</button>
        <button className={s.speed === 1 ? 'on' : ''} onClick={() => setSpeed(1)} title="Normal">1x</button>
        <button className={s.speed === 2 ? 'on' : ''} onClick={() => setSpeed(2)} title="Hızlı">2x</button>
        <button className={s.speed === 3 ? 'on' : ''} onClick={() => setSpeed(3)} title="Çok Hızlı">3x</button>
        <button onClick={toggleFullscreen} title="Tam Ekran (F)">⛶</button>
        <div className="monthbar" style={{ width: `${s.monthProgress * 100}%` }} />
      </div>

      {playing && anchor && acts.length > 0 && (
        <RadialMenu anchor={anchor} actions={acts} onHover={setHover} />
      )}

      <div className="bar">
        <div className="pill">{hover ? hover.label : SECTIONS.find(x => x.id === s.section)!.name}</div>
        <div className="grow">
          {hover ? `${hover.desc}${hover.cost ? ` · ${hover.cost}` : ''}${hover.active ? ' · AÇIK' : ''}` : info()}
        </div>
        {!hover && !sel && (
          <div style={{ display: 'flex', gap: '8px', flexShrink: 0, alignItems: 'center' }}>
            {(s.branches || 1) > 1 && <div className="pill">Şube: {s.branches}</div>}
            {s.section === 'agriculture' && (
              <>
                <div className="pill">İnek: {s.feedlot.cows}</div>
                <div className="pill">Soya: {E.count(s, 'soy')}</div>
              </>
            )}
            {s.section === 'feedlot' && (
              <>
                <div className="pill">İnek: {s.feedlot.cows}/{s.feedlot.capacity}</div>
                <div className="pill">Yem: {Math.round(s.feedlot.fodder)}</div>
              </>
            )}
            {s.section === 'restaurant' && (
              <>
                <div className="pill">Köfte: {s.restaurant.patties}</div>
                <div className="pill">Burger: {s.restaurant.burgers}</div>
              </>
            )}
            {s.section === 'hq' && (
              <>
                <div className="pill">Marka: %{Math.round(s.hq.brand)}</div>
                <div className="pill">Talep: ~{Math.round(E.monthlyDemand(s))}</div>
              </>
            )}
          </div>
        )}
        <button className="invest-btn" onClick={() => { A.playClick(); setModal('upgrades'); }}>🚀 Yatırım</button>
      </div>

      <div className="dock-group">
        <svg className="dock-svg" viewBox="0 0 265 180" preserveAspectRatio="none">
          <path d="M0,2 Q190,6 262,180 L0,180 Z" fill="#d62828" stroke="#8e171d" strokeWidth="4" />
          <path d="M0,12 Q180,16 250,180" fill="none" stroke="#ffd166" strokeWidth="2.5" opacity=".7" />
        </svg>

        {SECTIONS.map((x, i) => (
          <button key={x.id} className={`secbtn ${s.section === x.id ? 'on' : ''}`} title={`${x.name} (${i + 1})`} onClick={() => pickSection(x.id)}
            style={{ left: `${dockPos[i].l}%`, bottom: `${dockPos[i].b}%`, position: 'absolute' }}>
            {x.icon}{alerts[x.id] !== 'none' && <span className={`alert ${alerts[x.id]}`} />}
          </button>
        ))}
        <button className="menubtn" onClick={openMenu}>MENÜ</button>
        <div className={`cash ${cashFlash}`} style={{ color: s.cash < 0 ? '#ff9a9a' : undefined }}>{fmt(displayCash)}</div>
      </div>

      {achToast && (
        <div className="steam-ach">
          <BadgeIcon size={32} />
          <div>
            <b>Başarım Açıldı: {achToast.title}</b>
            <span>{achToast.desc}</span>
          </div>
        </div>
      )}

      {s.screen === 'title' && modal === null && (
        <TitleScreen hasSave={saved} sound={sound}
          onNew={startNew}
          onContinue={() => { const l = E.loadGame(); if (l) { l.screen = 'playing'; l.speed = 0; commit(l); } }}
          onHelp={() => { setTPage(0); setModal('tutorial'); }}
          onSound={() => { A.setSound(!sound); setSoundState(!sound); }} />
      )}
      {modal === 'tutorial' && <Tutorial page={tPage} setPage={setTPage} onClose={() => setModal(s.screen === 'playing' ? 'menu' : null)} />}
      {modal === 'menu' && (
        <PauseMenu sound={sound} onContinue={closeMenu}
          onHelp={() => { setTPage(0); setModal('tutorial'); }}
          onAchievements={() => setModal('achievements')}
          onSave={() => { E.saveGame(s); setSaved(true); mutate(g => E.notify(g, 'Oyun kaydedildi', 'good')); }}
          onSound={() => { A.setSound(!sound); setSoundState(!sound); }}
          onQuit={() => { mutate(g => { g.screen = 'title'; }); setModal(null); }} />
      )}
      {modal === 'achievements' && <AchievementsModal unlocked={s.milestones} onClose={() => setModal('menu')} />}
      {modal === 'community' && <Community s={s} onClose={() => setModal(null)} />}
      {modal === 'trend' && <Trend s={s} onClose={() => setModal(null)} />}
      {modal === 'budget' && <Budget s={s} onClose={() => setModal(null)} />}
      {modal === 'upgrades' && (
        <UpgradesModal
          s={s}
          onBuyUpgrade={(id: UpgradeId) => { A.playClick(); mutate(g => E.buyUpgrade(g, id)); }}
          onBuyBranch={() => { A.playSparkle(); mutate(g => E.buyBranch(g)); }}
          onBuyFodder={() => { A.playClick(); mutate(g => E.buyEmergencyFodder(g)); }}
          onBuyCows={() => { A.playMoo(); mutate(g => E.buyEmergencyCows(g)); }}
          onClose={() => setModal(null)}
        />
      )}
      {playing && s.activeEvent && (
        <EventModal
          ev={s.activeEvent}
          onChoose={idx => { A.playClick(); mutate(g => E.resolveEvent(g, idx)); }}
        />
      )}
      {s.screen === 'gameover' && <GameOver s={s} onRestart={startNew} />}
      {playing && s.monthIndex === 0 && s.monthProgress === 0 && s.speed === 0 && modal === null && (
        <div className="start-hint"><div className="toast">Başlamak için 1x tuşuna bas!</div></div>
      )}
    </div>
    </div>
  );
}
