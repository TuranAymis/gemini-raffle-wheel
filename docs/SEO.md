# Arama motorları

Bu belge, kurala.fun'un Google'da görünmesi için koddaki ve kod dışındaki ayarları anlatır.

## Googlebot'un aldığı 403 (22 Aralık 2026)

- **Görülen:** Search Console'a göre Googlebot 6 Aralık'ta `www.kurala.fun`, 7 Aralık'ta `kurala.fun` adresinden 403 aldı. `robots.txt` izin veriyordu.
- **Kodda değil:** Yayın yalnız statik dosyadır; Worker kodu, ara katman ya da engelleyen bir kural yoktur (`wrangler.jsonc`). Yanıtı veren Cloudflare'dir.
- **Neden:** Cloudflare'in "Block AI training crawlers" kuralı. Panel kaydı (Security > Analytics > Events, 22 Aralık 2026) Googlebot'un `/` isteğini bu kuralın durdurduğunu gösterdi. Training politikasının engelleme seçenekleri (**Block** ve **Block on pages with ads**), hem arama hem eğitim için tarayan botları da, yani Googlebot'u da durdurur.
- **Düzeltme (panelden, Turan):** Security > Settings > Bot traffic > AI Crawler and Agent access policies: Search **Allow**, Training **Disallow**. Eğitim botları o zaman `robots.txt` ile istenmez, Googlebot engellenmez.
- **Yeniden olursa:** aynı kayıttaki kural adına bakın; Training'i yeniden **Block** yapmak Google'ı da kapatır.

Kaynak: [Cloudflare, Block AI bots](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/), [Cloudflare, robots.txt setting](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/).

## Koddaki kurallar

- Asıl adresler çark için `/en/` ve `/tr/`, araçlar ve hazır şablonlar için `i18n/pages.json` dosyasındakilerdir. Kök adres İngilizce metni gösterir ve asıl sayfa olarak `/en/`'yi bildirir.
- `hreflang` adreslerinin hepsi asıl adreslerdir; `x-default` da `/en/`'yi gösterir.
- `public/robots.txt` site haritasının yerini bildirir. Cloudflare kendi bölümünü bu dosyanın başına ekleyebilir.
- Yeni bir araç eklenince: adresi `i18n/pages.json`'ın `tools` bölümüne, metinleri (`<araç>.title`, `.intro`, `.q1`, `.a1` …) metin sözlüğüne, arama başlığı ve açıklaması `scripts/search-texts.mjs`'e, bileşeni `ToolPage.tsx`'e yazılır. Site haritası ve sayfa altındaki bağlantılar bu listeden kendiliğinden çıkar.
- Hazır bir şablona sayfa verilince: `i18n/pages.json`'ın `lists` bölümüne adresi ve şablonun kimliği, sözlüğe `.title` ve `.intro`, `scripts/search-texts.mjs`'e arama metni yazılır. Ad doldurmak gereken şablonlara (`requiresCustomization`) sayfa verilmez.
- Gizlilik, hakkında ve iletişim sayfalarının adresleri `i18n/pages.json`'ın `info` bölümünde, metinleri `i18n/info.ts`'tedir.
- Her araç ve şablon sayfasının anlatımı `guides/<sayfa>.ts` dosyasındadır. Metin aracın gerçekten yaptığını anlatır ve başka sayfanın cümlesini tekrarlamaz; test, iki sayfada aynı başlık, cümle ya da soru bulursa kırılır.
- Site haritası derlemede yazılır (`dist/sitemap.xml`); repoda ayrı bir kopyası yoktur.
