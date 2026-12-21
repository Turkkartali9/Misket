# Misket

[Misket oyna](https://turkkartali9.github.io/Misket/) · [Türkçe kurulum rehberi](BASLA.md)

Misket, 2–6 arkadaşın aynı odada oynayabileceği altı Türkçe tarayıcı oyunu içerir. Bir takma ad ve karakter seç, oda kur ve beş karakterli kodu paylaş. Oda sahibi her oyun sonunda lobiye dönerek yeni bir oyun seçebilir.
 
Arkadaşlarınla aynı bağlantıyı kullan. GitHub Pages sürümü mevcut HTTP oda sunucusuna bağlanır. Kendi kurduğun WebSocket sunucusunun odaları ayrıdır.

| Oyun | Nasıl oynanır? |
| --- | --- |
| Çiz Bakalım | Üç kelimeden birini seç ve 75 saniyede çiz. Tahmini erken yapan daha çok puan alır. |
| Kör Çizer | 90 saniye boyunca kendi çizgilerini göremezsin. Diğer oyuncular tahmin ederken resmi canlı izler. |
| Katil Kim? | Olay yerini yalnızca tanıklar bilir. En az üç oyuncu ifade verir, tartışır ve oylar. |
| Aynı Kafa | Her eşleşen cevap 50 puan getirir. |
| Kim Yapar? | Senaryoya en uygun kişiyi gizlice seç ve çoğunluğu tahmin et. |
| İki Doğru | İki gerçek ve bir yalan yaz. Diğerleri yalanı bulmaya çalışır. |

## Geliştirme

Node.js 22.13 veya daha yeni bir LTS sürümü kullan. Hazır arayüz repoda yer alır.

```sh
npm install
npm run build
npm start
```

[Yerel siteyi aç](http://127.0.0.1:8796). İkinci bir terminalde `npm test` çalıştırarak beş ayrı odada otuz oyuncuyu dene.

- `src/` React arayüzünü, karakter çizimlerini ve stilleri içerir.
- `public/` önceden derlenmiş sayfayı ve üçüncü taraf lisanslarını içerir.
- `worker.js` oyun kurallarını, puanları ve her odanın WebSocket bağlantılarını yönetir. Her oda ayrı bir SQLite tabanlı Durable Object kullanır.
- `wrangler.toml` Cloudflare dağıtım ayarlarını içerir. Kendi siten için kurulum rehberini izle.

## Gizlilik ve kullanım

Oda kodunu bilen kişiler lobiye katılabilir. Sohbet ve çizimlerde kişisel bilgilerini paylaşma. Bu sürüm arkadaş grupları için tasarlandı, otomatik moderasyon içermez. Ücretsiz barındırma kotaları aşılırsa oyun geçici olarak durabilir.

Hata bildirirken oynadığın modu, tarayıcıyı ve sorunu tekrarlamak için gereken adımları yaz. Oda kodlarını veya hesap bilgilerini paylaşma.

[Üçüncü taraf lisansları](public/LISANSLAR.txt)

## GitHub Pages sürümü

GitHub Pages, main dalındaki docs klasörünü yayınlar. Bu sürümün istemci kodu src/pages-client.tsx dosyasındadır. API adresi docs/index.html dosyasının başında tanımlanır. WebSocket sürümü public klasöründen bağımsız olarak yayınlanır.

## Lisans

Misket [MIT lisansı](LICENSE) ile paylaşılır. Paketlenen üçüncü taraf bileşenleri kendi lisanslarını korur.
