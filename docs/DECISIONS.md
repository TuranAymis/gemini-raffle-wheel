# Kararlar

Yalnız repoda yazılı ya da kodda/git geçmişinde görünen kararlar. Yeni teknik kararlar bu tabloya eklenir.

| Tarih | Karar | Neden | Alternatif | Kaynak |
| --- | --- | --- | --- | --- |
| – | React 19 + TypeScript + Vite; çark HTML5 Canvas | Tarayıcıda, sunucusuz çark | – | `package.json`, `components/Wheel.tsx`, `docs/PRODUCT_ANALYSIS.md` 2.2 |
| – | Hesap ve sunucu yok; veri `localStorage`, paylaşım listesi URL hash'inde | Hesapsız, gizlilik dostu kullanım | Sunucu/veritabanı (kapsam dışı) | `docs/PRODUCT_ANALYSIS.md` 2.2, 2.7 |
| 13.11.2026 | Varsayılan dil İngilizce; altı dil; seçilen dil yalnız tarayıcıda, paylaşım bağlantısına eklenmez | Uluslararası kullanım | Tarayıcı dilini otomatik algılama (karar bekliyor) | `docs/PRODUCT_ANALYSIS.md` 2.6 |
| 12.12.2026 | Paylaşım bağlantısı her zaman kök adresten (`/#list=`) kurulur; kopyalanamazsa bağlantı panelde salt okunur alanda gösterilir ve `share.failed` metni bu alanı işaret eder | `/tr/` yolu dili alıcıya taşıyordu; adres çubuğunda paylaşım bağlantısı yok | `window.location.href` tabanı; bağlantıyı adres çubuğuna yazmak (yenilemede kayıtlı listeyi ezer) | `utils/share.ts`, `components/OptionsPanel.tsx`, issue #8 |
| – | Başlık fontu Plus Jakarta Sans, gövde Inter (PRD'deki Space Grotesk yerine) | Tasarım sistemi birleştirmesi | Space Grotesk | `docs/PRODUCT_ANALYSIS.md` 2.3, 2.4 (onay bekliyor) |
| 13.11.2026 | Reklam alanları kullanıcı onayına bağlı | Onaysız reklam/çerez yüklememek | – | commit `81dd9c5`, `ads/consent.ts` |
| 16.11.2026 | Türkçe ve İngilizce için ayrı sayfalar (`/tr/`, `/en/`) | SEO | Tek sayfa | commit `99752f7`, `scripts/build-locale-pages.mjs` |
| 18.11.2026 | Tailwind build ve self-host fontlar, CDN yok | Performans ve dış bağımlılığı azaltmak | Tailwind/Google Fonts CDN | commit `7a5cf24` |
| 18.11.2026 | Cloudflare Workers (yalnız statik varlık) ve GitHub Actions ile `main` push'unda deploy; Wrangler 4 | Wrangler 3 `main`'siz projeyi reddediyor | – | commit `c460969`, `f38c699`, `.github/workflows/deploy.yml`, `wrangler.jsonc` |
| 24.11.2026 | Ölçüm Umami ile; paylaşılan çark içeriği analitiğe gitmez (`data-exclude-hash`) | Gizlilik; korunan karar | – | commit `5235de0`, `7d42c9a`, `index.html`, `docs/PRODUCT_ANALYSIS.md` 2.7 |
| 20.12.2026 | Ölçüm Umami Cloud'dan kendi sunucudaki Umami'ye (`stats.ventoride.com`) taşındı; `data-exclude-hash` korundu | Turan'ın kararı (20.12.2026): Umami Kebirhost sunucusunda | Umami Cloud'da kalmak | `index.html` |
| 03.12.2026 | E2E page object ve `@smoke` / `@regression` ayrımı | Test planı (POM) | – | PR #16, `e2e/` |
| 12.12.2026 | Dönüş süreye bağlıdır: sonuç, duran çarkın açısından ibrenin altındaki dilimdir; `prefers-reduced-motion` altında 1.5 sn, ibre tıkı, konfeti ve pencere/satır kayması yok. Satır silme daralması ve bildirim giriş hareketi eklenmedi | Tasarım sistemi 6; kare hızına bağlı fizik süreyi garanti etmiyordu. Eklenmeyenler açık PR #20 ve #21 ile aynı kodu değiştiriyor | Hız/sürtünme fiziğini korumak | `utils/motion.ts`, `e2e/tests/regression/reduced-motion.spec.ts`, issue #9 |
| 12.12.2026 | PR'larda ayrı, yalnız kalite kontrolü yapan CI (`ci.yml`) | `deploy.yml` yalnız `main` push'unda çalışıyor, PR'lar doğrulanmıyordu | – | `.github/workflows/ci.yml` |
| 12.12.2026 | Metin kontrastı E2E'de `@axe-core/playwright` ile (yalnız `color-contrast`, iki tema) denetlenir | Koyu temada reklam bağlantısı 4.2:1 kalmıştı; token testi ekrandaki birleşimleri görmüyor | Yalnız token birim testi | `e2e/tests/regression/contrast.spec.ts`, issue #4 |
| 12.12.2026 | Geri al yalnız son değişiklik için; silinen seçenek, listeden çıkarılan kazanan ve temizlenen liste aynı bildirimle geri alınır | Tasarım sistemi 6, 7.3, 7.6 ve 9; tek bildirim alanı var | Geri alma yığını ya da üst üste iki bildirim | `utils/undo.ts`, `components/Toast.tsx`, issue #6 |
| 16.12.2026 | Bildirim (toast) pencerelerin üstünde durur (`z-[60]`, pencere `z-50`); bildirim testi Chromium, Firefox ve WebKit'te dört yakınlaştırmada çalışır | Pencerenin `backdrop-blur` katmanı aynı `z-50`'deydi ve sonra çizildiği için "Sonuç kopyalandı." bildirimini bulanıklaştırıyor, tıklamasını da alıyordu | Bulanıklığı pencereden kaldırmak (bildirim yine karartılmış ve tıklanamaz kalırdı) | `components/Toast.tsx`, `e2e/tests/regression/toast.spec.ts`, issue #11 |
| 20.12.2026 | Pencereler ve telefon listesi (alt sayfa) tek bir odak katmanı kancasıyla (`useFocusLayer`) çalışır: açılınca odak içeri girer, Tab içeride döner, Esc yalnız en üstteki katmanı kapatır, kapanınca odak açan düğmeye (sonuçta Döndür düğmesine) döner | Tasarım sistemi 7 ve erişilebilirlik listesi odak tuzağı istiyordu; odak arka planda kalıyor, iç içe katmanda Esc ikisini birden kapatıyor, kapanınca odak kayboluyordu | Hazır odak tuzağı paketi (yeni bağımlılık) ya da `<dialog>` öğesine geçiş (görünümü değiştirirdi) | `components/useFocusLayer.ts`, `e2e/tests/regression/design-checks.spec.ts`, issue #5 |

TODO (Turan): "–" tarihli kararların tarihi repoda yazılı değil. Şablon listesi, geçmiş sınırı (50) ve başlık fontu onayı açık (`[KURALA] [03]`).
TODO (Turan): temizleme onayı metni "Bu işlem geri alınamaz" diyor (`clear.body`), ardından "Geri al" sunuluyor; tasarım sistemi 7.5 ikisini de istiyor. Metnin değişip değişmeyeceği açık.
