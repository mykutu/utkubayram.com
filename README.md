# utkubayram.com

Utku Bayram'ın kişisel web sitesi — tek dosyalık, iki dilli (TR/EN) modern landing sayfası.

## İçerik
- `index.html` — tüm site tek dosyada (HTML + CSS + JS)

- `apps.html` — uygulamalar sayfası
- `ada/` — Fener Adaları matematik uygulaması; `main`'e gönderilince `.github/workflows/ada-yukle.yml` ile utkubayram.com/ada adresine yüklenir (`FTP_PASSWORD` secret'ı gerekir)

## Özellikler
- Modern, minimal tasarım (gradyan glow, glassmorphism)
- İki dilli TR/EN geçişi (tercih `localStorage`'da saklanır)
- Tamamen responsive
- Harici bağımlılık yok (yalnızca Google Fonts / Inter)

## Yayınlama
`index.html` dosyasını herhangi bir statik hosting'e veya FTP ile web sunucusuna yüklemek yeterlidir.

## Sürüm
Sürüm bilgisi sayfanın alt kısmında `yıl.ay.gün.saat.dakika` formatında gösterilir.
