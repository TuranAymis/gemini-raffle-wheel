## Canlı Proje Özeti

**Durum (20 Aralık 2026):** Yayında (Cloudflare Workers), testte. Ana ekran, seçenek listesi, geçmiş ve sonuç penceresi otomatik testlerden geçti; SEO içeriği canlıda. Tasarım regresyonu (390 px taşma, iki temada kontrast, klavye/Esc, reduced-motion) otomatik testte; klavye odağı düzeltmesi PR'da onay bekliyor.

**Son Tamamlananlar:**
- Boş durum ve Geri al (`[06]`), paylaşım alanı (`[08]`), hareket ve reduced-motion (`[09]`), bildirim bulanıklığı (`[11]`) merge edildi (16 Aralık).
- Çark etiketleri okunur: sol yarıda dik, kısaltmada "…", karakter ortasından kesmeden (PR #17, `[KURALA] [02]`, 3 Aralık).
- Çark page object'i ve smoke/regression E2E (PR #16, `[KURALA] [01]`, 3 Aralık).
- Notion analizi repoya taşındı, canlı özet eklendi (PR #15, 2 Aralık).
- Elle doğrulama issue'ları kapandı: altı dilde metinler, dil seçici ve Japonca/Çince, SEO yönlendirmeleri, Hazır Şablonlar (`[KURALA] [10]`, `[12]`–`[14]`, 3 Aralık).

**Senden Beklenenler:**
- Görsel onay: seçenek ekleme/içe aktarma (`[07]`).
- PRD kararları: şablonlar, geçmiş sınırı, font (`[KURALA] [03]`).
- Tasarım regresyonu (`[KURALA] [05]`): pencere ve telefon listesinde klavye odağı düzeltildi (odak içeri girer, Tab içeride kalır, Esc yalnız üstteki katmanı kapatır, odak açan düğmeye döner); görünüm değişmedi. PR'ı onaylayıp merge et.
- `main`'e merge Cloudflare'e yayın yapar: PR'ları sen onaylayıp merge edersin.
- TODO (Turan): Tarayıcı dilinin otomatik algılanıp algılanmayacağı kararı (issue'su yok).

Ayrıntılı iş analizi: [`docs/PRODUCT_ANALYSIS.md`](docs/PRODUCT_ANALYSIS.md)

---

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Kovuldun Raffle Wheel 🎡

Eğlenceli ve sarkaztik bir çarkı döndür, kimin "kovulduğunu" öğren!

## 🚀 Hızlı Başlangıç

**Gereksinimler:** Node.js

1. Bağımlılıkları kur:

   ```bash
   npm install
   ```

2. Uygulamayı çalıştır:
   ```bash
   npm run dev
   ```

## 📋 Seçenekleri Yönet

İlk açılışta örnek seçenekler (futbolcular) görünür. Listeyi değiştirdiğinizde liste bu tarayıcıya kaydedilir.

- **Tek tek ekle:** "Seçenek Ekle" kutusuna yazıp Ekle'ye basın (Enter de çalışır).
- **CSV veya Excel'den ekle:** .csv (virgül, noktalı virgül veya sekme ayracıyla) ya da .xlsx dosyası seçin. İlk sütundaki adlar alınır (Excel'de ilk sayfa); üst satır başlıksa atlanır. Aynı adlar tekrar eklenmez.
- **Temizle:** bütün seçenekleri siler.
- **Örnekler:** örnek listeyi geri yükler.
- **Paylaş:** seçenekleri içeren bir bağlantı kopyalar. Bu bağlantıyı açan herkes aynı seçeneklerle çarkı görür. Liste bağlantıya sığmayacak kadar büyükse uyarı çıkar.

En fazla 200 seçenek eklenebilir; her seçenek en fazla 60 karakter olur. Dosyalar ve seçenekler yalnızca tarayıcıda işlenir; hiçbir sunucuya gönderilmez.

## 🎨 Özellikler

- ✨ Dinamik çark (katılımcı sayısına göre uyarlanır)
- 🎭 Sarkaztik mesajlar ve eğlenceli animasyonlar
- ➕ Seçenek ekleme ve silme, CSV/Excel içe aktarma, paylaşım bağlantısı
- 🎉 Sonuç animasyonları ve confetti efektleri


## 📁 Proje Yapısı

```
├── public/
│   └── participants.json     # Katılımcı listesi
├── components/
│   └── Wheel.tsx            # Çark bileşeni
├── utils/
│   └── audio.ts             # Ses yönetimi
├── App.tsx                  # Ana uygulama
├── index.tsx                # Entry point
└── types.ts                 # TypeScript tipleri
```

## 🛠️ Teknolojiler

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Canvas (Çark çizimi için)
