# Yayın ve yayın sonrası kontrol

Site Cloudflare Workers'ta durur (`kurala`, yalnız statik dosyalar). `main`'e her birleştirme `deploy.yml` ile siteyi yayınlar.

## Yayın sonrası kontrol
Yayın biter bitmez `deploy.yml` canlı siteyi kendisi dener (`live-check.yml`, testler `live/`). Kontrol çarkı açar, seçenek
ekleyip çevirir, site haritasındaki bütün sayfaları ve yükledikleri dosyaları, `ads.txt`, `robots.txt` ve gizlilik sayfasını dener.
Hiçbir şeyi değiştirmez, analitiğe ziyaret yazmaz.

**Kontrol komutu.** Birleştirme commit'i için yayını ve kontrolü bekler; ikisi de geçerse 0, biri kalırsa 1 ile çıkar:

```bash
R=TuranAymis/gemini-raffle-wheel; SHA=<birleştirme commit'inin tam kodu>
gh run watch "$(gh run list --repo $R --workflow deploy.yml --commit $SHA --json databaseId --jq '.[0].databaseId')" --repo $R --exit-status
```

"no run" ya da boş sonuç gelirse koşu daha başlamamıştır: bir dakika sonra yeniden çalıştırılır. On beş dakikada da gelmezse kontrol
kalmış sayılır. Siteyi elle denemek için: `npm run test:live` (ilk kez `npx playwright install chromium`).

## Kontrol kalırsa
1. Koşuda hangi adımın kaldığına bak. `deploy` kaldıysa yeni sürüm yayına çıkmamıştır, site eski haliyle açıktır.
2. `Check kurala.fun` kaldıysa birleştirme geri alınır: `git revert -m 1 <birleştirme commit'i>` ile yeni dal ve PR, CI yeşil olunca
   birleştirme. Bu da yeni bir yayındır; aynı kontrol yeniden çalışır.
3. Geri alma da kalırsa sorun kodda değildir (Cloudflare, alan adı). Yeni birleştirme yapılmaz ve Turan'a hemen haber verilir.
