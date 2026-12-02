export interface DesktopBridge {
  isDesktop: boolean;
  toggleFullscreen: () => void;
  quit: () => void;
  unlockAchievement: (id: string) => void;
}

declare global {
  interface Window {
    burgerDesktop?: DesktopBridge;
  }
}

export const ACHIEVEMENT_META: Record<string, { title: string; desc: string }> = {
  '100k': { title: 'İlk ₺100.000', desc: 'Kasa bakiyen ₺100.000 sınırını aştı!' },
  year: { title: '1 Yıl Ayakta', desc: 'Tam 12 ayı başarıyla tamamladın!' },
  '500': { title: '500 Menü Ustası', desc: 'Toplam 500 burger menüsü sattın!' },
  happy: { title: 'Mutlu Ekip', desc: '4+ çalışan ile yüksek moral yakaladın!' },
  farm_king: { title: 'Tarım İmparatoru', desc: '6 veya daha fazla aktif tarla/mera kurdun!' },
  scandal_free: { title: 'Temiz Sicil', desc: '6 ay boyunca tüm toplulukları mutlu tuttun!' },
  empire: { title: 'Şube İmparatorluğu', desc: '3 veya daha fazla Burger Krallığı şubesi açtın!' },
  organic_king: { title: 'Organik Gurme Kralı', desc: 'Temiz organik gurme stratejisiyle ₺100.000 biriktirdin!' },
};

export const isDesktop = (): boolean => Boolean(typeof window !== 'undefined' && window.burgerDesktop?.isDesktop);

export function toggleFullscreen(): void {
  if (window.burgerDesktop) {
    window.burgerDesktop.toggleFullscreen();
    return;
  }
  if (!document.fullscreenElement) {
    void document.documentElement.requestFullscreen?.()
      .then(() => {
        try {
          void (screen.orientation as unknown as { lock?: (o: string) => Promise<void> })?.lock?.('landscape')?.catch(() => {});
        } catch { /* ignore unsupported orientation lock */ }
      })
      .catch(() => {});
  } else {
    void document.exitFullscreen?.().catch(() => {});
  }
}

export function quitApp(): void {
  if (window.burgerDesktop) {
    window.burgerDesktop.quit();
  }
}

export function unlockSteamAchievement(id: string): void {
  window.burgerDesktop?.unlockAchievement(id);
}
