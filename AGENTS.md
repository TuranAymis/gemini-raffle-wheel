# Kurala (gemini-raffle-wheel)

Tarayıcıda çalışan seçenek çarkı: liste oluştur, çarkı döndür, rastgele bir seçenek seç. Hesapsız ve sunucusuz; veriler yalnız tarayıcıda (`localStorage`) saklanır, paylaşım bağlantısı listeyi URL hash'inde taşır. Altı dil (varsayılan İngilizce; Türkçe, Deutsch, Español, 日本語, 中文), hazır şablonlar ve geçmiş sonuçlar.

## Stack
- React 19 + TypeScript 5.8, Vite 6, Tailwind CSS 3 (build, CDN yok), self-host fontlar (`@fontsource`)
- Çark: HTML5 Canvas (`components/Wheel.tsx`); efekt: `canvas-confetti`; Excel içe aktarma: `read-excel-file`
- Test: Vitest (birim), Playwright (E2E, page object; `@smoke` / `@regression`)
- Yayın: Cloudflare Workers (yalnız statik varlıklar, `wrangler.jsonc`, Worker adı `kurala`), `.github/workflows/deploy.yml` ile
- Ölçüm: kendi sunucudaki Umami (`stats.ventoride.com`; `index.html`, `data-exclude-hash="true"`); reklam alanları onaya bağlı (`ads/`)
- Paket yöneticisi: npm (`package-lock.json`), Node 22

## Komutlar
- Kurulum: `npm ci`
- Çalıştır: `npm run dev` (port 3000)
- Test: `npm test` (Vitest); `npm run test:e2e` (Playwright; production build'i derleyip 4173'te sunar), `npm run test:e2e:smoke`, `npm run test:e2e:regression`; tarayıcılar bir kez `npx playwright install chromium firefox webkit` ile kurulur (bildirim testi üçünde de çalışır)
- Tip kontrolü: `npx tsc --noEmit` (script yok)
- Build: `npm run build` (Vite + `scripts/build-locale-pages.mjs` ile adresi olan sayfalar (çark, araçlar ve aranan hazır şablonlar, Türkçe ve İngilizce) ve `sitemap.xml`)
- Çeviri mesajları: `npm run i18n` (`scripts/build-messages.mjs`)
- CI (`.github/workflows/ci.yml`): PR'da ve `main`'e push'ta `npm ci`, `tsc`, `test`, `build`; deploy adımı yok.
- Yayın sonrası kontrol: `npm run test:live` canlı siteyi dener; `deploy.yml` her yayından sonra kendisi çalıştırır. Yayın, kontrol ve geri alma: `docs/DEPLOY.md`

## Yapı (kök dizinde düz yapı, `src/` yok)
- `index.tsx` — giriş; `App.tsx` — çark, `ToolPage.tsx` — kendi adresi olan araçların ortak sayfası (yalnız o adreslerde yüklenir); `tools/` — araçların kendisi (kura çekme, yazı tura, ne pişirsem, rastgele sayı, zar, evet hayır, sevgiliye sorular, taş kağıt makas, geri sayım); `tools/ListTool.tsx` — hazır şablon sayfaları; `i18n/pages.json` — araçların ve şablon sayfalarının adresleri (uygulama da derleme de bunu okur); `i18n/info.ts` — gizlilik, hakkında ve iletişim metinleri ile iletişim adresi; `components/` — çark, paneller, diyaloglar, `AdSlot`, `ConsentBanner`
- `utils/` — seçenekler, CSV/Excel içe aktarma, paylaşım, geçmiş, kontrast, ses
- `i18n/` — dil mesajları ve dil yolu; metin kaynağı `docs/tasarim/metin-sozlugu.md`
- `templates/` — hazır şablon verisi (`docs/sablonlar/hazir-sablonlar.json`)
- `guides/` — her sayfanın kendi anlatımı, örnekleri ve soruları (Türkçe ve İngilizce, sayfa başına bir dosya; her sayfa yalnız kendininkini yükler)
- `theme/` — tasarım token'ları; `ads/` — reklam ve onay mantığı
- `e2e/` — `pages/` (page object), `tests/smoke/`, `tests/regression/`, `fixtures.ts`
- `live/` — canlı siteyi deneyen testler (`playwright.live.config.ts`)
- `public/` — favicon, manifest, `og-image.png`, `robots.txt`, `ads.txt`

## Konvansiyonlar
- Sonuç, dönüş sonrası belirlenen dilime denk gelir; bu temel davranış korunur.
- Paylaşılan çark içeriği analitiğe gönderilmez (korunan karar; `data-exclude-hash="true"` ve E2E testi).
- Gizlilik metni (`i18n/info.ts`) kodun yaptığını anlatır. Yeni bir saklama anahtarı, dış bağlantı, ölçüm ya da reklam değişikliği aynı PR'da bu metne de (Türkçe ve İngilizce) ve tarihine yazılır.
- Reklam, çarktan, oyun alanlarından ve her düğmeden en az 150 piksel uzakta durur (`ads/distance.ts`; E2E testi telefon, tablet ve bilgisayarda ölçer).
- Seçilen dil yalnız tarayıcıda saklanır, paylaşım bağlantısına eklenmez.
- Erişilebilirlik: metin kontrastı 4.5:1, kontrol kenarlığı 3:1, 44px dokunma hedefi, `Esc` ile kapatma.
- Tasarım kaynakları: `docs/tasarim/tasarim-sistemi.md`, `docs/tasarim/stitch-incelemesi.md`.
- Uygulama Gemini API kullanmıyor; `GEMINI_API_KEY` tanımı 12.12.2026'da kaldırıldı, yeni bir anahtar ekleme.
- Repo herkese açık: `.env*`, anahtar ve kimlik bilgisi commit edilmez.

## Dokümantasyon
- Canlı durum: `README.md` başındaki "Canlı Proje Özeti".
- İş analizi: `docs/PRODUCT_ANALYSIS.md`; teknik şartnameler: `docs/specs/`; kararlar: `docs/DECISIONS.md`; arama motorları ve Cloudflare ayarı: `docs/SEO.md`.
