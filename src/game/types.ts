export type SectionId = 'agriculture' | 'feedlot' | 'restaurant' | 'hq';
export type GameSpeed = 0 | 1 | 2 | 3;
export type TileKind = 'empty' | 'soy' | 'pasture' | 'forest' | 'park' | 'village_locked' | 'barren';

export interface FarmTile {
  id: number;
  row: number;
  col: number;
  kind: TileKind;
  fertility: number; // 0-100
  density: number; // 1-4 (pasture)
  gmo: boolean; // süper gübre
  cowGrowth: number; // 0..1 (pasture calf growth)
}

export interface FeedlotState {
  cows: number;
  sickCows: number;
  fodder: number;
  capacity: number;
  progress: number; // 0..1 köfte üretim ilerlemesi
  useFiller: boolean;
  useVitamins: boolean;
  useExtraMix: boolean;
  pattiesTotal: number;
  growth: number; // mera büyüme birikimi
}

export interface StaffSlot {
  id: string;
  role: 'cook' | 'cashier';
  hired: boolean;
  morale: number; // 0-100
  onStrike: boolean;
  boost: number; // saniye
  work: number; // 0..1
}

export interface Customer {
  id: number;
  desk: number; // 0..2
  patience: number; // saniye kalan
  seed: number;
  walkProgress: number; // 0..1 geliş animasyonu
}

export interface ServedCustomer {
  id: number;
  desk: number;
  seed: number;
  age: number; // saniye (tepsiyle uzaklaşma)
}

export interface Coin {
  id: number;
  desk: number;
  age: number;
  amount: number;
}

export interface RestaurantState {
  patties: number;
  burgers: number;
  staff: StaffSlot[]; // 0-2 cooks, 3-5 cashiers
  customers: Customer[];
  recentlyServed: ServedCustomer[];
  coins: Coin[];
  arrivalTimer: number;
  soldThisMonth: number;
  soldTotal: number;
  lostThisMonth: number;
}

export type DetractorId = 'consumers' | 'nature' | 'workers' | 'health' | 'locals';
export type CampaignId = 'food_guide' | 'neighborhood' | 'kids_toy' | 'cartoon';
export type PRId = 'municipality' | 'trees' | 'hygiene' | 'dietitian';
export type UpgradeId =
  | 'irrigation'
  | 'organic_feed'
  | 'gourmet_menu'
  | 'double_grill'
  | 'self_kiosk'
  | 'staff_training'
  | 'barn_expand'
  | 'vet_clinic';

export interface EventChoice {
  label: string;
  effectText: string;
  cash?: number;
  brand?: number;
  fodder?: number;
  morale?: number;
  detractor?: { id: DetractorId; delta: number };
}

export interface GameEvent {
  id: string;
  title: string;
  desc: string;
  choices: [EventChoice, EventChoice];
}

export interface HQState {
  room: 'board' | 'marketing' | 'pr';
  detractors: Record<DetractorId, number>; // 0-100 memnuniyet
  campaigns: Record<CampaignId, boolean>;
  pr: Record<PRId, boolean>;
  brand: number; // 0-100
}

export interface MonthlyRecord {
  index: number;
  label: string;
  sales: number;
  staff: number;
  farm: number;
  marketing: number;
  pr: number;
  fines: number;
  net: number;
  cash: number;
}

export interface Notice {
  id: number;
  text: string;
  tone: 'info' | 'good' | 'warn' | 'danger';
}

export type Screen = 'title' | 'playing' | 'gameover';

export interface GameState {
  screen: Screen;
  cash: number;
  monthIndex: number; // 0 = Ocak 2026
  monthProgress: number; // 0..1
  speed: GameSpeed;
  section: SectionId;
  tiles: FarmTile[];
  villageBribed: boolean;
  feedlot: FeedlotState;
  restaurant: RestaurantState;
  hq: HQState;
  history: MonthlyRecord[];
  // aylık sayaçlar
  acc: { sales: number; staff: number; farm: number; marketing: number; pr: number; fines: number };
  notices: Notice[];
  nextId: number;
  milestones: string[];
  peakCash: number;
  gameOverReason: string;
  upgrades: Record<UpgradeId, boolean>;
  branches: number;
  activeEvent: GameEvent | null;
}
