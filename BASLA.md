# Misket • WebSocket sürümü

Önce ZIP’i bir klasöre çıkart. [Node.js LTS](https://nodejs.org/) kurulu olmalı. Kurulumdan sonra açık terminalleri kapatıp yeniden aç. İlk açılışta npx internetten Wrangler aracını indirir. Hazır arayüz public/index.html içindedir. Doğrudan dosyaya çift tıklamak oda sunucusunu çalıştırmaz.

## Önce kendi bilgisayarında dene

Bu adımda Cloudflare hesabı gerekmez. Windows'ta yerel.bat dosyasını aç. Linux veya macOS'ta klasörde terminal açıp `sh yerel.sh` çalıştır. Ardından [yerel oyunu aç](http://127.0.0.1:8796). İkinci oyuncuyu denemek için gizli pencerede farklı bir takma adla katıl. Terminali açık bırak. Durdurmak için Ctrl+C kullan. Bu adres yalnızca kendi bilgisayarında çalışır.

## Arkadaşlarına aç

1. [Cloudflare hesabı oluştur](https://dash.cloudflare.com/sign-up) ve e-postanı doğrula. Ücretsiz Workers Free planında kal. Alan adı, kredi kartı, D1 veya ücretli abonelik ekleme. Ödeme istenirse dur.
2. Windows'ta yayin.bat dosyasını aç. Linux veya macOS'ta `sh yayin.sh` çalıştır. Aynı işlemi her platformda `node kurulum.mjs yayin` ile de başlatabilirsin.
3. Hesabın Workers planının Free olduğunu panelde kendin kontrol et. Yalnızca bu durumda UCRETSIZ yazıp Enter'a bas. Başlatıcı planı sorgulamaz ve yükseltmez. Tarayıcıda Wrangler erişimine izin ver. Birden fazla hesabın varsa yalnızca ücretsiz olanı seç. Sorulursa ücretsiz workers.dev alt alan adını belirle.
4. Terminalde verilen https ile başlayan workers.dev bağlantısını aç. Oda oluştur, oda koduna basıp davet bağlantısını arkadaşlarınla paylaş. Katil Kim en az üç, diğer oyunlar en az iki kişi gerektirir. Her oda en fazla altı kişi alır.
5. Yayından sonra bilgisayarını kapatabilirsin. Güncelleme için aynı klasörü ve wrangler.toml dosyasını sakla. Başlatıcı ilk kurulumda benzersiz bir site adı seçer. Yeni klasörden kurulum ikinci bir site açabilir.

## Ücret sınırı ve gizlilik

Araç ücretli plan seçmez, kart bilgisi istemez ve yedek ücretli servise geçmez. Ücretsiz hesapta kota dolarsa hizmet kesintiye uğrayabilir. Cloudflare ücretsiz plan koşullarını zamanla değiştirebilir. [Güncel kotalar](https://developers.cloudflare.com/durable-objects/platform/pricing/).

Oyuncular takma ad kullanmalı. Kodu bilenler lobide odaya katılabilir. Site herkese açıktır, sohbet ve çizimlere otomatik moderasyon uygulanmaz. Oda verileri Cloudflare'da tutulur. Tüm oyuncular ayrıldığında oda silinir. Bağlantı koparsa geri dönmek için yaklaşık 45 saniye vardır. Ardından oyuncu çıkarılır ve oda lobiye döner. Uzun süre etkinlik olmayan odalar yaklaşık üç saatte kapanır. Bağlantı aniden kesilirse son çizgiler kaybolabilir.

## GitHub ve geliştirme

GitHub'a yüklemek zorunlu değil. Kaynak için tüm klasörü yükleyebilirsin, ancak .wrangler, .env, .dev.vars veya node_modules klasörlerini paylaşma. GitHub Pages tek başına WebSocket sunucusunu çalıştırmaz.

Ayrıca GitHub Pages kullanacaksan önce Cloudflare sürümünü yayınla. wrangler.toml sonuna ayrı bir satırda [vars] ve altına GITHUB_ORIGIN = "https://KULLANICI.github.io" ekle. Adresi kendi alan adına göre değiştir, depo adını veya sonuna eğik çizgi ekleme. Aynı klasörden yeniden yayınla. GitHub için public/index.html dosyasının bir kopyasında ikinci satırdaki window.MISKET_API değerini https ile başlayan workers.dev adresinle doldur, sonuna / ekleme. Bu kopyayı ve public/LISANSLAR.txt dosyasını Pages deposunun köküne koy. Cloudflare üzerindeki asıl sürümde bu değeri boş bırak.

Kaynak kodunu değiştirmek için `npm install`, sonra `npm run build` çalıştır. Yayın yapmadan paket kontrolü için `node kurulum.mjs kontrol` kullan. Yerel sunucu çalışırken ikinci terminalde `npm test` beş odada otuz sanal oyuncuyla altı oyunu sınar.
