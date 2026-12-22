## Canlı Proje Özeti

**Durum (21 Aralık 2026):** Yayında (Cloudflare Workers), testte. Ana ekran, seçenek listesi, geçmiş, sonuç penceresi ve Hazır Şablonlar otomatik testlerden geçti; SEO içeriği canlıda. Tasarım regresyonu (390 px taşma, iki temada kontrast, klavye/Esc ve odak, reduced-motion) otomatik testte. PRD kararlarının (`[03]`) son parçası, şablon temaları, PR'da onay bekliyor.

**Son Tamamlananlar:**
- PRD kararları (`[03]`): 50 kayıtlık geçmiş sınırı ve Plus Jakarta Sans başlık fontu testle doğrulandı (PR #26, 21 Aralık). Şablonlar: yayındaki 45 şablon kalır, "Kutu Oyunu Gecesi" ve "Takım Eşleştirme" altı dilde eklendi (toplam 47; PR'da).
- Analitik kendi sunucudaki Umami'ye taşındı (PR #25, 20 Aralık).
- Pencerelerde ve telefon listesinde klavye odağı (`[05]`, PR #24, 20 Aralık).
- Boş durum ve Geri al (`[06]`), paylaşım alanı (`[08]`), hareket ve reduced-motion (`[09]`), bildirim bulanıklığı (`[11]`) merge edildi (16 Aralık).
- Çark etiketleri okunur (PR #17, `[02]`) ve çark page object'i ile smoke/regression E2E (PR #16, `[01]`), 3 Aralık.

**Senden Beklenenler:**
- `[KURALA] [03]` şablon PR'ı: testler geçti; `main`'e merge Cloudflare'e yayın yaptığı için merge ve deploy onayın gerekiyor.
- Seçenek paneli (`[07]`): tasarıma göre düzeltildi, E2E ve 12 ekran görüntüsü (`docs/tasarim/ekran-goruntuleri/issue-7/`) PR'da; merge ve deploy onayın gerekiyor.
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
- **Paylaş:** seçenekleri içeren bir bağlantı kopyalar. Bu bağlantıyı açan herkes aynı seçeneklerle çarkı görür. Liste bağlantıya sığmayacak kadar büyükse uyarı çıkar. Liste hazır bir şablonun değişmemiş hâliyse kısa şablon bağlantısı (`#template=`) kopyalanır.
- **Başlık ve çarkı paylaş:** çarkın üstündeki başlığa dokunup seçime bir ad verin (hazır şablonda şablonun adı gelir). Yanındaki Paylaş düğmesi çarkı başlığıyla birlikte paylaşır; telefonda Seçenekler'i açmadan görünür.
- **Çarklarım:** başlığın altındaki Kaydet düğmesi çarkı adıyla bu tarayıcıya kaydeder (aynı adla kaydetmek günceller). Kayıtlı çarklar Hazır Şablonlar penceresinin başındaki "Çarklarım" bölümünde açılır, paylaşılır ve silinir.
- **Hazır şablonu paylaş:** Hazır Şablonlar penceresinde her şablonun yanındaki paylaş düğmesi, o şablonu açan kısa bir bağlantı kopyalar. Bağlantı açanın dilinde açılır; IMDb Top 250 gibi uzun listeler de paylaşılabilir. Telefonda ve telefona yüklü uygulamada (PWA) iki paylaş düğmesi de cihazın paylaşma sayfasını açar; bu desteklenmiyorsa bağlantı kopyalanır.

En fazla 250 seçenek eklenebilir; her seçenek en fazla 60 karakter olur. Dosyalar ve seçenekler yalnızca tarayıcıda işlenir; hiçbir sunucuya gönderilmez.

## 🎟️ Kura Çekme

`/tr/kura-cekme/` (İngilizcesi `/en/name-draw/`) uzun bir listeden asıl ve yedek kazananları seçer.

- Adları yapıştırın, dosyadan alın ya da Çarklarım'daki bir listeyi kullanın (en fazla 10.000 satır).
- Tekrar edenler silinir. Bunu kapatırsanız her satır bir şans sayılır ama aynı kişi yalnız bir kez kazanır.
- Sonuç kartı bir resimdir ve tarayıcıda hazırlanır. Adlar hiçbir sunucuya gönderilmez.

## 🧰 Diğer araçlar

Her biri kendi adresinde, Türkçe ve İngilizce:

| Araç | Türkçe | İngilizce |
| --- | --- | --- |
| Yazı tura | `/tr/yazi-tura/` | `/en/flip-a-coin/` |
| Bugün ne pişirsem | `/tr/bugun-ne-pisirsem/` | `/en/what-to-cook/` |
| Rastgele sayı | `/tr/rastgele-sayi/` | `/en/random-number/` |
| Zar at | `/tr/zar-at/` | `/en/roll-dice/` |
| Evet hayır çarkı | `/tr/evet-hayir-carki/` | `/en/yes-or-no-wheel/` |
| Sevgiliye sorulacak sorular | `/tr/sevgiliye-sorulacak-sorular/` | `/en/questions-for-couples/` |
| Taş kağıt makas | `/tr/tas-kagit-makas/` | `/en/rock-paper-scissors/` |
| Geri sayım | `/tr/geri-sayim/` | `/en/countdown-timer/` |

Aranan hazır şablonların da kendi sayfası var:

| Şablon | Türkçe | İngilizce |
| --- | --- | --- |
| Film önerisi | `/tr/film-onerisi/` | `/en/movie-picker/` |
| IMDb Top 250 | `/tr/imdb-top-250/` | `/en/imdb-top-250/` |
| Dizi önerisi | `/tr/dizi-onerisi/` | `/en/tv-series-picker/` |
| Bugün ne yesem | `/tr/bugun-ne-yesem/` | `/en/what-to-eat/` |
| Doğruluk soruları | `/tr/dogruluk-sorulari/` | `/en/truth-questions/` |
| Doğruluk mu cesaret mi | `/tr/dogruluk-mu-cesaret-mi/` | `/en/truth-or-dare/` |
| Ben kimim oyunu | `/tr/ben-kimim-oyunu/` | `/en/who-am-i/` |
| Sessiz sinema | `/tr/sessiz-sinema/` | `/en/charades/` |
| Ülke çarkı | `/tr/ulke-carki/` | `/en/country-wheel/` |
| Çizim fikirleri | `/tr/cizim-fikirleri/` | `/en/drawing-ideas/` |
| Ya bunu ya şunu | `/tr/ya-bunu-ya-sunu/` | `/en/would-you-rather/` |
| Hiç yapmadım | `/tr/hic-yapmadim/` | `/en/never-have-i-ever/` |

Site hakkındaki sayfalar (`i18n/info.ts`), her sayfanın altından açılır:

| Sayfa | Türkçe | İngilizce |
| --- | --- | --- |
| Gizlilik | `/tr/gizlilik/` | `/en/privacy/` |
| Hakkında | `/tr/hakkinda/` | `/en/about/` |
| İletişim | `/tr/iletisim/` | `/en/contact/` |

Öteki dört dil İngilizce adreste açılır. Yazılan soru ve seçilen sayılar sayfada kalır, kaydedilmez ve gönderilmez.

## 🎨 Özellikler

- ✨ Dinamik çark (katılımcı sayısına göre uyarlanır)
- 🎭 Sarkaztik mesajlar ve eğlenceli animasyonlar
- ➕ Seçenek ekleme ve silme, CSV/Excel içe aktarma, paylaşım bağlantısı
- 🎉 Sonuç animasyonları ve confetti efektleri


## 📁 Proje Yapısı

```
├── public/                  # Simge, paylaşım görseli, robots.txt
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
