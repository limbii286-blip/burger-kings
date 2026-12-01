# Steam Masaüstü Sürümü & Yayın Rehberi

**Burger Krallığı**, *Vampire Survivors*, *Game Dev Tycoon* ve *Cookie Clicker* gibi 2D indie Steam oyunlarının kullandığı **TypeScript + HTML5 Canvas 2D (60fps) + Electron + Steamworks** mimarisiyle hazırlanmıştır.

## 1. Masaüstü (Electron) Kurulumu
```bash
bun add -d electron electron-builder
```

`package.json` içine `"main": "electron/main.cjs"` ekleyip çalıştırabilirsin:
```bash
bun run build
bunx electron .
```

## 2. Steamworks Entegrasyonu (`steamworks.js`)
1. Steamworks SDK'dan aldığın AppID'yi kök dizine `steam_appid.txt` dosyası olarak yaz.
2. `steamworks.js` paketini kur:
   ```bash
   bun add steamworks.js
   ```
3. `electron/main.cjs` otomatik olarak `steam_appid.txt` ve `steamworks.js` algılayıp Steam başarımlarını (`100k`, `year`, `500`, `happy`, `farm_king`, `scandal_free`) Steam'e gönderir.

## 3. Windows / macOS / Linux Paketleme
```bash
bun run build
bunx electron-builder --config electron-builder.json
```
Oluşan `.exe`, `.dmg` veya `.AppImage` dosyaları `release/` klasörüne çıkar; SteamPipe (`steamcmd`) ile doğrudan Steam deposuna yüklenebilir.
