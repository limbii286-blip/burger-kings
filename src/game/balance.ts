import type { CampaignId, DetractorId, GameEvent, PRId, UpgradeId } from './types';

export const B = {
  startCash: 50000,
  bankruptcy: -30000,
  monthSeconds: 14,
  mealPrice: 45,
  soyCost: 10000,
  pastureCost: 5000,
  sellValue: 3000,
  gmoMonthly: 20,
  villageBribe: 10000,
  vitaminMonthly: 10,
  vetCost: 400,
  wage: 400,
  badgeCost: 100,
  feedlotCapacity: 16,
  soyYield: 70, // yem / ay (verimlilik %100'de)
  gmoYieldBonus: 1.4,
  fodderPerCow: 6, // aylık
  pattiesPerCowMonth: 14,
};

export const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
export const monthLabel = (i: number) => `${MONTHS[i % 12]} ${2026 + Math.floor(i / 12)}`;
export const seasonOf = (i: number): 'winter' | 'spring' | 'summer' | 'autumn' => {
  const m = i % 12;
  if (m === 11 || m < 2) return 'winter';
  if (m < 5) return 'spring';
  if (m < 8) return 'summer';
  return 'autumn';
};

export const fmt = (n: number) => '₺' + Math.round(n).toLocaleString('tr-TR');

export const CAMPAIGNS: Record<CampaignId, { name: string; cost: number; desc: string; boost: number }> = {
  food_guide: { name: 'Altın Menü Rehberi', cost: 600, desc: 'Her menü dengeli beslenmenin parçası! Sağlıkçıları ve tüketicileri yatıştırır.', boost: 8 },
  neighborhood: { name: 'Her Mahalleye Burger', cost: 600, desc: 'Küçük mahallelere de şube! Yerel halkın sevgisini kazanır.', boost: 8 },
  kids_toy: { name: 'Çocuklara Oyuncaklı Menü', cost: 500, desc: 'Minikler sürpriz oyuncak için kuyruk oluyor. Müşteriyi çok artırır.', boost: 12 },
  cartoon: { name: 'Çizgi Film Sponsorluğu', cost: 900, desc: 'Sevimli maskotumuz her ekranda! Marka bilinirliğini uçurur.', boost: 18 },
};

export const PRS: Record<PRId, { name: string; cost: number; desc: string; helps: DetractorId }> = {
  municipality: { name: 'Belediye Sponsorluğu', cost: 300, desc: 'Parklara bank bağışı. Yerel halk memnun kalır.', helps: 'locals' },
  trees: { name: 'Ağaç Dikme Fonu', cost: 200, desc: 'Her satışa bir fidan! Doğa dostları sakinleşir.', helps: 'nature' },
  hygiene: { name: 'Hijyen & Kalite Sertifikası', cost: 200, desc: 'Parlak bir sertifika. Tüketici dernekleri güvende hisseder.', helps: 'consumers' },
  dietitian: { name: 'Diyetisyen İşbirliği', cost: 200, desc: 'Uzmanlar menüyü övüyor. Sağlık görevlileri rahatlar.', helps: 'health' },
};

export const DETRACTORS: Record<DetractorId, { name: string; icon: string; likes: string }> = {
  consumers: { name: 'Tüketici Dernekleri', icon: '🧾', likes: 'Katkı maddesi ve hasta inek kullanma; hijyen sertifikası al.' },
  nature: { name: 'Doğa Dostları', icon: '🌳', likes: 'Orman/park yok etme, toprağı dinlendir; ağaç fonu destekle.' },
  workers: { name: 'Çalışan Sendikası', icon: '🤝', likes: 'Rozetle ödüllendir; disiplin ve işten çıkarma sevmezler.' },
  health: { name: 'Sağlık Görevlileri', icon: '🩺', likes: 'Hormon ve karışımdan uzak dur; diyetisyen ve rehberle sakinleşir.' },
  locals: { name: 'Yerel Halk', icon: '🏡', likes: 'Köyü yıkma; belediye ve mahalle kampanyası sever.' },
};

export const TUTORIAL = [
  { t: 'Zincir Tek Parça!', d: 'Soya + mera → yem ve inek → köfte → burger → müşteri → para. Bir halka koparsa hepsi aksar. Üstte "▶" ile zamanı başlat, "||" ile duraklat.' },
  { t: '1. Çiftlik', d: 'Boş araziye soya (₺10.000) ya da mera (₺5.000) kur. Soya yem üretir, meralar inek yetiştirir. Toprağı yorarsan verim düşer; dinlenen toprak toparlanır.' },
  { t: '2. Ahır', d: 'İnekler yemle semirir ve köfte olur. Yem-Matik ve Köfte-Matik’teki kısayollar ucuz ama riskli: inekler hasta olabilir, tüketiciler kızabilir.' },
  { t: '3. Restoran', d: 'Aşçı ve kasiyer işe al (₺400/ay). Aşçılar köfteden burger yapar, kasiyerler satar. Mutsuz çalışan greve gider; rozetle ödüllendir!' },
  { t: '4. Genel Merkez', d: 'Kampanyalar müşteri çeker, PR çalışmaları 5 grubun öfkesini yatıştırır. Kâr trendi ve bütçe defterini yönetim odasından izle.' },
  { t: '5. Yatırım & Strateji', d: 'Alt bardaki "Yatırım" butonundan sulama, organik yem, gurme menü, çift ızgara, kiosk ve yeni franchise şubeler aç! 3 farklı stratejiden birini seç.' },
  { t: 'Kaybetme Koşulu', d: 'Kasa -₺30.000’in altına inerse iflas edersin; 3 grup birden tamamen kızarsa boykot başlar. Dengeyi koru, krallığını kur! 🍔👑' },
];

export const UPGRADES: Record<UpgradeId, { name: string; cost: number; category: 'organic' | 'chain' | 'farm'; desc: string }> = {
  organic_feed: { name: 'Organik Yem & Mera', cost: 10000, category: 'organic', desc: 'Katkısız/GDO’suz iken verimi %30 artırır, doğa ve sağlığı korur, menü fiyatına +₺7 ekler.' },
  gourmet_menu: { name: 'Gurme Menü & Soslar', cost: 12000, category: 'organic', desc: 'Menü fiyatını +₺23 yükseltir ve Tüketici Derneklerini memnun eder.' },
  double_grill: { name: 'Çift Izgara Hattı', cost: 9000, category: 'chain', desc: 'Tüm aşçıların burger pişirme hızını %45 artırır.' },
  self_kiosk: { name: 'Self-Servis Kiosk', cost: 11000, category: 'chain', desc: 'Kasa servis hızını %45 artırır ve müşterilerin bekleme sabrını uzatır.' },
  staff_training: { name: 'Ekip Akademisi', cost: 7000, category: 'chain', desc: 'Aylık moral düşüşünü yarıdan fazla azaltır ve Çalışan Sendikasını güçlendirir.' },
  irrigation: { name: 'Akıllı Sulama Sistemi', cost: 8000, category: 'farm', desc: 'Toprak yorgunluğunu yarıya indirir; boş araziler iki kat hızlı toparlanır.' },
  barn_expand: { name: 'Genişletilmiş Ahır', cost: 12000, category: 'farm', desc: 'Ahır inek kapasitesini 16’dan 30’a, yem deposunu 750’ye çıkarır.' },
  vet_clinic: { name: 'Yerinde Veteriner Kliniği', cost: 8500, category: 'farm', desc: 'Hastalık riskini %70 düşürür ve her ay sonu 1 hasta ineği ücretsiz iyileştirir.' },
};

export const SPOT_MARKET = {
  fodderAmt: 120,
  fodderCost: 3200,
  cowAmt: 3,
  cowCost: 4500,
};

export const EVENTS: GameEvent[] = [
  {
    id: 'critic',
    title: 'Gurme Eleştirmen Ziyareti',
    desc: 'Ünlü bir yemek yazarı restoranımızı gizlice ziyaret etti ve röportaj istiyor!',
    choices: [
      { label: 'Özel Tadım Menüsü Sun', effectText: '-₺1.500 · Marka +12 · Tüketici +8', cash: -1500, brand: 12, detractor: { id: 'consumers', delta: 8 } },
      { label: 'Standart Servisle Devam Et', effectText: '+₺1.000 · Marka +4', cash: 1000, brand: 4 },
    ],
  },
  {
    id: 'festival',
    title: 'Şehir Yaz Festivali Standı',
    desc: 'Belediye meydanında büyük bir festival düzenleniyor. Burger standı açalım mı?',
    choices: [
      { label: 'Dev Festival Standı Kur', effectText: '-₺3.000 · Marka +15 · Yerel Halk +10', cash: -3000, brand: 15, detractor: { id: 'locals', delta: 10 } },
      { label: 'Sadece Sponsor Ol', effectText: '+₺2.000 · Yerel Halk +4', cash: 2000, detractor: { id: 'locals', delta: 4 } },
    ],
  },
  {
    id: 'coop',
    title: 'Yerel Çiftçi Kooperatifi',
    desc: 'Bölgedeki çiftçiler uygun fiyata toplu saman ve soya fazlası teklif ediyor.',
    choices: [
      { label: 'Toplu Yem Satın Al', effectText: '-₺2.200 · +140 Yem · Yerel Halk +8', cash: -2200, fodder: 140, detractor: { id: 'locals', delta: 8 } },
      { label: 'Doğa Koruma Bağışı Yap', effectText: '-₺1.200 · Doğa +12', cash: -1200, detractor: { id: 'nature', delta: 12 } },
    ],
  },
  {
    id: 'investor',
    title: 'Büyüme Yatırımcısı Teklifi',
    desc: 'Bir yatırım fonu hızlı genişleme için nakit veya ekip primi desteği öneriyor.',
    choices: [
      { label: 'Nakit Büyüme Desteği Al', effectText: '+₺8.000 · Marka -4', cash: 8000, brand: -4 },
      { label: 'Ekip Prim Fonu Kur', effectText: '-₺1.000 · Ekip Morali +25 · Sendika +10', cash: -1000, morale: 25, detractor: { id: 'workers', delta: 10 } },
    ],
  },
  {
    id: 'heatwave',
    title: 'Sıcak Hava Dalgası',
    desc: 'Aşırı sıcaklar soğutma masraflarını artırıyor ama soğuk içecek satışlarını patlatıyor!',
    choices: [
      { label: 'Serinletici Kampanya Başlat', effectText: '+₺3.500 · Marka +6 · Sağlık -4', cash: 3500, brand: 6, detractor: { id: 'health', delta: -4 } },
      { label: 'Ücretsiz Su & Klima Desteği', effectText: '-₺800 · Ekip Morali +15 · Sağlık +8', cash: -800, morale: 15, detractor: { id: 'health', delta: 8 } },
    ],
  },
  {
    id: 'tvshow',
    title: 'TV Yemek Yarışması Sponsorluğu',
    desc: 'Popüler bir televizyon yarışması final bölümünde burgerlerimizi göstermek istiyor.',
    choices: [
      { label: 'Ana Sponsor Ol', effectText: '-₺4.500 · Marka +20', cash: -4500, brand: 20 },
      { label: 'Sağlıklı Menü Köşesi Aç', effectText: '-₺2.000 · Marka +8 · Sağlık +10', cash: -2000, brand: 8, detractor: { id: 'health', delta: 10 } },
    ],
  },
];
