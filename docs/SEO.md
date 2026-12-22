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

- Asıl adresler çark için `/en/` ve `/tr/`, kura çekme için `/en/name-draw/` ve `/tr/kura-cekme/`'dir. Kök adres İngilizce metni gösterir ve asıl sayfa olarak `/en/`'yi bildirir.
- `hreflang` adreslerinin hepsi asıl adreslerdir; `x-default` da `/en/`'yi gösterir.
- `public/robots.txt` site haritasının yerini bildirir. Cloudflare kendi bölümünü bu dosyanın başına ekleyebilir.
- Yeni bir sayfa eklenince: `scripts/build-locale-pages.mjs`, `public/sitemap.xml` ve sayfa altındaki bağlantılar birlikte güncellenir (`i18n/search-files.test.ts` denetler).
