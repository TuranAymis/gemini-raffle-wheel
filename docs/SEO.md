# Arama motorları

Bu belge, kurala.fun'un Google'da görünmesi için koddaki ve kod dışındaki ayarları anlatır.

## Googlebot'un aldığı 403 (22 Aralık 2026)

- **Görülen:** Search Console'a göre Googlebot 6 Aralık'ta `www.kurala.fun`, 7 Aralık'ta `kurala.fun` adresinden 403 aldı. `robots.txt` izin veriyordu.
- **Kodda değil:** Yayın yalnız statik dosyadır; Worker kodu, ara katman ya da engelleyen bir kural yoktur (`wrangler.jsonc`). Yanıtı veren Cloudflare'dir.
- **En olası neden:** Cloudflare'in *AI Crawler and Agent access policies* ayarında **Training** politikası. Canlı `robots.txt`'nin başındaki "Cloudflare Managed content" bölümü yalnız bu politikalardan biri engelleme ya da Disallow durumundayken çıkar. Engelleme seçenekleri (**Block** ve **Block on pages with ads**), hem arama hem eğitim için tarayan botları da, yani Googlebot'u da durdurur. 15 Eylül 2026'dan sonra eklenen alan adlarında ilk ayar **Block on pages with ads** olarak duyurulmuştu; Kurala Kasım 2026'da yayına alındı.
- **Kesinleştiren kayıt:** Cloudflare > kurala.fun > Security > Analytics > Events; `Service` sütunu isteği hangi ayarın durdurduğunu yazar.
- **Düzeltme (panelden, Turan):** Security > Settings > Bot traffic > AI Crawler and Agent access policies: Search **Allow**, Training **Disallow** (eğitim botları `robots.txt` ile istenmez, Googlebot engellenmez). Kayıtta neden **Bot Fight Mode** görünürse o ayar kapatılır; ücretsiz planda istisna eklenemez.

Kaynak: [Cloudflare, Block AI bots](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/), [Cloudflare, robots.txt setting](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/).

## Koddaki kurallar

- Asıl adresler `/en/` ve `/tr/`'dir. Kök adres İngilizce metni gösterir ve asıl sayfa olarak `/en/`'yi bildirir.
- `hreflang` adreslerinin hepsi asıl adreslerdir; `x-default` da `/en/`'yi gösterir.
- `public/robots.txt` site haritasının yerini bildirir. Cloudflare kendi bölümünü bu dosyanın başına ekleyebilir.
- Yeni bir sayfa eklenince: `scripts/build-locale-pages.mjs`, `public/sitemap.xml` ve sayfa altındaki bağlantılar birlikte güncellenir (`i18n/search-files.test.ts` denetler).
