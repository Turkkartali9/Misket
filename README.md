# Misket

[Misket 3 oyna](https://turkkartali9.github.io/Misket/) · [Türkçe kurulum rehberi](BASLA.md)

Misket 3, 2–13 kişilik odalarda oynanan 12 Türkçe oyun içerir. Bir takma ad ve karakter seç, oda kur ve beş karakterli kodu paylaş. Oda sahibi her oyun sonunda lobiye dönerek yeni bir oyun seçebilir.
 
Arkadaşlarınla aynı bağlantıyı kullan. GitHub Pages ve [Misket oyun sunucusu](https://misket-oyun-62.publicecho257.chatgpt.site) aynı 12 oyunu ve aynı odaları kullanır. Kendi kurduğun WebSocket sunucusunun odaları ayrıdır.

| Oyun | Nasıl oynanır? |
| --- | --- |
| Çiz Bakalım | Üç kelimeden birini seç ve 75 saniyede çiz. Tahmini erken yapan daha çok puan alır. |
| Kör Çizer | 90 saniye boyunca kendi çizgilerini göremezsin. Diğer oyuncular tahmin ederken resmi canlı izler. |
| Katil Kim? | Olay yerini yalnızca tanıklar bilir. En az üç oyuncu ifade verir, tartışır ve oylar. |
| Aynı Kafa | Her eşleşen cevap 50 puan getirir. |
| Kim Yapar? | Senaryoya en uygun kişiyi gizlice seç ve çoğunluğu tahmin et. |
| İki Doğru | İki gerçek ve bir yalan yaz. Diğerleri yalanı bulmaya çalışır. |
| Bilgi Kapışması | Beş kategoride 200 sorudan oluşan havuzdan 5, 10, 20 veya 40 soruluk maç seç. |
| Zıp Zıp | Üç parkurda boşlukları aş, yıldız topla ve mesafe rekoru kır. |
| Renk Hafızası | Her tur uzayan şekil dizisini tekrarla. |
| Şipşak | Yeşil ışığı gördüğünde bas. |
| Jet İşlem | Sekiz saniye içinde doğru sonucu bul. |
| Dörtle | İki kişi sırayla pul bırakır. Dört pulu yan yana, üst üste veya çapraz diz. |

## Geliştirme

Node.js 22.13 veya daha yeni bir LTS sürümü kullan. Hazır arayüz repoda yer alır.

```sh
npm install
npm run build
npm start
```

[Yerel siteyi aç](http://127.0.0.1:8796). İkinci bir terminalde `npm test` çalıştırarak çok oyunculu oda testlerini, soru havuzunu ve parkurları kontrol et.

- `src/` React arayüzünü, karakter çizimlerini ve stilleri içerir.
- `public/` önceden derlenmiş sayfayı ve üçüncü taraf lisanslarını içerir.
- `worker.js` oyun kurallarını, puanları ve her odanın WebSocket bağlantılarını yönetir. Her oda ayrı bir SQLite tabanlı Durable Object kullanır.
- `wrangler.toml` Cloudflare dağıtım ayarlarını içerir. Kendi siten için kurulum rehberini izle.

## Gizlilik ve kullanım

Oda kodunu bilen kişiler lobiye katılabilir. Sohbet ve çizimlerde kişisel bilgilerini paylaşma. Bu sürüm arkadaş grupları için tasarlandı, otomatik moderasyon içermez. Ücretsiz barındırma kotaları aşılırsa oyun geçici olarak durabilir.

Hata bildirirken oynadığın modu, tarayıcıyı ve sorunu tekrarlamak için gereken adımları yaz. Oda kodlarını veya hesap bilgilerini paylaşma.

[Üçüncü taraf lisansları](public/LISANSLAR.txt)

## GitHub Pages sürümü

GitHub Pages, main dalındaki docs klasörünü yayınlar. Bu sürümün istemci kodu src/pages-client.tsx dosyasındadır. `npm run build` komutu hem docs hem public arayüzlerini derler. Pages API adresi build.mjs içinde tanımlanır. WebSocket sürümü public klasöründen bağımsız olarak yayınlanır.

## Lisans

Misket [MIT lisansı](LICENSE) ile paylaşılır. Paketlenen üçüncü taraf bileşenleri kendi lisanslarını korur.
