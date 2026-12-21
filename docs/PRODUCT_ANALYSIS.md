# gemini-raffle-wheel — iş analizi ve ürün dokümanı

> Kaynak: Notion "İş Analizi ve Ürün Dokümanları" alt sayfası (`429165d9bca9818d9174dcb02c969b3d`), ana sayfa `417165d9bca981a6afa7f46e77b97184`. Bu dosya 2026-12-02 tarihinde Notion'dan repoya taşındı. Notion sayfaları salt okunur arşiv olarak kalır; bu dosya bundan sonra tek kaynaktır.

## 1. Notion ana sayfası: proje özeti

> Kaynak: Notion ana sayfası "Kurala" (01.12.2026). Bu repo herkese açık olduğu için yerel dosya yolları ve iç yönetim notları çıkarılmıştır.

### Canlı proje özeti (Notion, o tarihte)

- **Durum:** Testte.
- **Son tamamlananlar:** Ana ekran, seçenek listesi, geçmiş ve sonuç penceresi 390 piksel testlerinden geçti; klavye odağı ve Esc ile kapanma davranışları otomatik testlerle kontrol edildi; SEO içeriği ve yönlendirmeler canlıda, yalnızca Search Console ve ölçüm işleri kaldı; paylaşılan çark içeriği analitik sistemine gönderilmiyor (koruma kararlı).
- **Onay penceresinde Esc ile vazgeçme hatası** bulundu; düzeltme ayrı bir dalda hazır (ana dala alınmadı).
- **Alınan kritik kararlar:** Varsayılan dil İngilizce; desteklenen diller Türkçe, Deutsch, Español, 日本語 ve 中文. Seçilen dil yalnızca tarayıcıda saklanır; paylaşım bağlantısına eklenmez.
- **Karar bekleyen noktalar:** Aday değişiklikler ayrı dallarda hazır, ana dala alınması onay bekliyor; Japonca ve Çince çevirilerin ana dil kullanıcısı tarafından gözden geçirilmesi; bildirim (toast) davranışının elle kontrolü; tarayıcı dilinin otomatik algılanıp algılanmayacağı.

## 2. İş Analizi ve Ürün Dokümanları

> Bölüm kurucu tarafından yazılmıştır. Güncel durum: 13.11.2026.

> Tarayıcıda çalışan, Türkçe seçenek çarkı. Liste oluştur, çarkı döndür, rastgele bir seçenek seç. Hesapsız, sunucusuz; veriler yalnızca tarayıcıda saklanır.

### 2.1 Özet

Çark ve seçenek yönetimi çalışıyor (ekleme, CSV/Excel içe aktarma, örnek liste, temizle, paylaşım bağlantısı). Tasarım aşaması tamamlandı: iki tasarım sistemi birleştirildi, erişilebilirlik (kontrast) düzeltmeleri yapıldı, Hazır Şablonlar ve Geçmiş Sonuçlar MVP'ye alındı. Sıradaki iş bu tasarımın koda uygulanması.

### 2.2 Teknik

- Yerel klasör, GitHub'daki `main` dalı ile eşleşir.
- React 19 + TypeScript, Tailwind CSS, lucide-react, shadcn/ui tarzı bileşenler.
- Çark: HTML5 Canvas; sonuç, dönüş sonrası belirlenen dilime denk gelir (temel davranış korunmalı).
- Veri: `localStorage`; paylaşım bağlantısı URL hash içinde liste taşır.
- Testler: Vitest (`utils/options`, `utils/share`, `utils/csv`), Playwright tarayıcı kontrolü.

### 2.3 Tasarım

Tamamlanan tasarım referans olarak korunacak. Çark renkleri, kontrast, hareket ve diğer açık UI/UX revizyonları ayrı bir tasarım aracında yapılacak.

- Tasarım belgeleri: `docs/tasarim/tasarim-sistemi.md` ve `docs/tasarim/stitch-incelemesi.md`
- Yön: sakin ve sıcak, kumar/kovulma dili yok; açık tema varsayılan olarak Decision Wheel tabanında, koyu tema Slate yüzeyleriyle.
- Tipografi: Plus Jakarta Sans (başlık ve kontrol), Inter (gövde); monospace yok.
- Erişilebilirlik: metin 4.5:1, kontrol kenarlığı 3:1 (`#64748B`), 44px dokunma hedefi, `Esc` ile kapatma.
- Ekranlar: ana ekran, seçenek paneli, Hazır Şablonlar (7.8), Geçmiş Sonuçlar (7.9), sonuç penceresi, bildirimler, boş durum.

### 2.4 Açık kararlar

- Şablon listesi: Turan ilk sürüm listesini (Yemek, Film, Kutu Oyunları, Takım Eşleştirme) onayladı (21.12.2026, issue #3). Kodda yayında 45 şablon (3 kategori: Oyun, Eğlence ve Arkadaşlar, Eğitim ve Ekipler) var; dört şablona inilmesi mi, dört temanın mevcut listede kapsanması mı (Takım Eşleştirme şablonu henüz yok) kararı issue #3'te bekliyor.

Kapanan kararlar (21.12.2026, issue #3, `docs/DECISIONS.md`):

- Geçmiş Sonuçlar en fazla 50 kayıt tutar; 51. sonuçta en eskisi düşer (`utils/history.ts`).
- Başlık fontu Plus Jakarta Sans (PRD'deki Space Grotesk yerine); gövde Inter.
- Yol haritası: Hazır Şablonlar ve Geçmiş Sonuçlar PRD'de Faz 3 iken MVP'ye alındı ve yayında (13.11.2026); Faz 3 kaydı geçersizdir.

### 2.5 Notlar

- Logo henüz yok; metin logosu kullanılıyor. Üç logo yönü tasarım belgesinin 11. bölümünde.

### 2.6 Dil (13.11.2026)

- Varsayılan dil İngilizce. Desteklenen diller: Türkçe, Deutsch, Español, 日本語, 中文 (简体).
- Metin kaynağı: `docs/tasarim/metin-sozlugu.md` (anahtar bazlı, altı dil).
- Dil seçici üst çubukta; seçim tarayıcıda saklanır, paylaşım bağlantısına eklenmez.
- Açık: çevirilerin ana dil kullanıcısı tarafından gözden geçirilmesi (özellikle Japonca ve Çince); tarayıcı dili otomatik algılanması yok (karar bekliyor).
- Dil seçici kartı (i18n, 6 dil) geçmiş iş kaydı olarak kapandı; ilgili iş kalemleri GitHub Projects'te izlenir.

### 2.7 Kapsam ve test planı (01.12.2026, denetim)

**IN SCOPE**

- Çark (canvas), seçenek yönetimi, CSV/Excel içe aktarma, paylaşım bağlantısı, Hazır Şablonlar, Geçmiş Sonuçlar (localStorage), altı dil, tema, erişilebilirlik ve hareket ayarları.
- Proje kodu `KURALA`; aday dalların onay sonrası birleştirilmesi.

**OUT OF SCOPE**

- Hesap/sunucu/veritabanı, canlı testler, analitik veya herhangi bir dış trafik, ücretli servis, deploy ve push.
- Paylaşılan çark içeriğinin analitik sistemine gönderilmesi (korunan karar; `data-exclude-hash="true"`).
- Ayrı bir proje olan çizim-tahmin oyunu (bu repoya dahil değil).

**POM test planı (`[KURALA] 01`)**

- `e2e/pages/`: Wheel, OptionsPanel, ResultModal, TemplatesDialog, History, LanguageSwitcher; seçiciler yalnız `getByRole` / `getByTestId`.
- `e2e/tests/smoke/` (`@smoke`): çevir→sonuç, seçenek ekle, paylaşım bağlantısı. `e2e/tests/regression/` (`@regression`): 390px taşma, axe kontrast, klavye/Esc, reduced-motion, 6 dil.
- Harici istekler (analitik) `page.route` ile engellenir; liste adının analitik isteğine gitmediğini doğrulayan test. Sentetik veri, sabit saat ve `Math.random`.
- Bitiş ölçütü: tsc, vitest, build ve iki Playwright paketi yeşil; mevcut dal testleri korunur.
