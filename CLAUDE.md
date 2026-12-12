@AGENTS.md

## Proje kimliği

- GitHub proje kodu: `KURALA`. Issue başlığı: `[KURALA] [No] - Kısa Emir` (repo `TuranAymis/gemini-raffle-wheel`, proje Otonom Yazılım Merkezi #2).
- İş takibi yalnız GitHub Projects ve issue'lardadır; Trello ve Notion kullanılmaz (eski Notion özeti `docs/PRODUCT_ANALYSIS.md` içinde arşiv).
- Kök kurallar (GitHub Projects akışı, tam otonom git akışı, Karar Bekliyor kriterleri, bağımlılık kuralı): çalışma klasörü kökündeki `CLAUDE.md` → `otonom-merkez/claude/ortak-kurallar.md`.
- Repo herkese açık: issue ve PR metnine yerel yol, kişisel e-posta veya gizli bilgi yazılmaz.
- Merge güvenliği: `deploy.yml` `main`'e her push'ta Cloudflare Workers'a production deploy yapar → PR merge edilmez, kart `Karar Bekliyor`.
