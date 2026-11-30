import type { CampaignId, DetractorId, PRId } from './types';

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
  { t: 'Kaybetme Koşulu', d: 'Kasa -₺30.000’in altına inerse iflas edersin; 3 grup birden tamamen kızarsa boykot başlar. Dengeyi koru, krallığını kur! 🍔👑' },
];
