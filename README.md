# ADA PAZAR — Faz 2 (Ürün temeli)

KKTC için ilan platformu. Bu sürüm: marka, tasarım sistemi, 3 dilli altyapı, navigasyon ve ana sayfa.

## Çalıştırma

```bash
npm install
npm run dev      # geliştirme
npm run build    # üretim derlemesi
```

## Durum

Çalışan: dil rotaları (/tr, /en, /ru ve yerelleştirilmiş slug'lar), dil değişince aynı sayfayı koruma, tarayıcı dili algılama, tercih hatırlama, SEO meta (title, description, canonical, hreflang, Open Graph), masaüstü ve mobil navigasyon, ana sayfa (12 bölüm), para birimi biçimlendirme (TRY/GBP/EUR, çeviri fiyatı değiştirmez), GSAP hareketleri (reduced-motion saygılı).

Henüz yok (planlı): arama/filtre/ilan sayfaları (Faz 3), kimlik doğrulama ve panel (Faz 4), mesajlaşma ve bildirimler (Faz 5), işletme ve admin (Faz 6), paketler ve ödeme (Faz 7). Bu rotalar "yapım aşamasında" sayfasını gösterir ve hangi fazda geleceğini belirtir. Okunmamış sayaçları backend bağlanana kadar 0'dır ve gizlidir.

Ana sayfadaki ilan ve işletmeler `src/data/demo.ts` içindeki DEMO içeriktir (kartlarda DEMO etiketi vardır); gerçek kişi, işletme, telefon veya adres içermez.

## Özelleştirme

- Renkler: `src/index.css` (CSS değişkenleri). Vurgu rengi petrol yeşili `#0F5C5C`.
- Marka adı ve üretim alan adı: `src/config/brand.ts`
- Metinler: `src/i18n/locales/{tr,en,ru}.json` (bileşenlerde sabit metin yok)
- URL slug'ları: aynı dosyalardaki `routes` bölümü
- Kategoriler ve ilçeler: `src/data/taxonomy.ts` (Faz 3'te veritabanına taşınacak)

## Notlar

- Yazı tipleri (Inter, Source Serif 4) Google Fonts'tan yüklenir; Kiril ve Türkçe karakterleri destekler.
- Soluk metin rengi okunabilirlik (AA kontrastı) için önerilen #777777 yerine #6F6F6F seçildi.
- sitemap.xml üretim alan adı belirlenince eklenecek (robots.txt hazır).
