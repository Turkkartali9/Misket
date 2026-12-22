# Misket • WebSocket sürümü

Önce ZIP’i bir klasöre çıkart. [Node.js LTS](https://nodejs.org/) kurulu olmalı. Kurulumdan sonra açık terminalleri kapatıp yeniden aç. İlk açılışta npx internetten Wrangler aracını indirir. Hazır arayüz public/index.html içindedir. Doğrudan dosyaya çift tıklamak oda sunucusunu çalıştırmaz.

## Önce kendi bilgisayarında dene

Bu adımda Cloudflare hesabı gerekmez. Windows'ta yerel.bat dosyasını aç. Linux veya macOS'ta klasörde terminal açıp `sh yerel.sh` çalıştır. Ardından [yerel oyunu aç](http://127.0.0.1:8796). İkinci oyuncuyu denemek için gizli pencerede farklı bir takma adla katıl. Terminali açık bırak. Durdurmak için Ctrl+C kullan. Bu adres yalnızca kendi bilgisayarında çalışır.

## Arkadaşlarına aç

1. [Cloudflare hesabı oluştur](https://dash.cloudflare.com/sign-up) ve e-postanı doğrula. Ücretsiz Workers Free planında kal. Alan adı, kredi kartı, D1 veya ücretli abonelik ekleme. Ödeme istenirse dur.
2. Windows'ta yayin.bat dosyasını aç. Linux veya macOS'ta `sh yayin.sh` çalıştır. Aynı işlemi her platformda `node kurulum.mjs yayin` ile de başlatabilirsin.
3. Hesabın Workers planının Free olduğunu panelde kendin kontrol et. Yalnızca bu durumda UCRETSIZ yazıp Enter'a bas. Başlatıcı planı sorgulamaz ve yükseltmez. Tarayıcıda Wrangler erişimine izin ver. Birden fazla hesabın varsa yalnızca ücretsiz olanı seç. Sorulursa ücretsiz workers.dev alt alan adını belirle.
4. Terminalde verilen https ile başlayan workers.dev bağlantısını aç. Oda oluştur, oda koduna basıp davet bağlantısını arkadaşlarınla paylaş. Katil Kim en az üç, diğer oyunlar en az iki kişi gerektirir. Dörtle yalnızca iki kişiyle oynanır. Her oda en fazla 13 kişi alır.
5. Yayından sonra bilgisayarını kapatabilirsin. Güncelleme için aynı klasörü ve wrangler.toml dosyasını sakla. Başlatıcı ilk kurulumda benzersiz bir site adı seçer. Yeni klasörden kurulum ikinci bir site açabilir.

## Ücret sınırı ve gizlilik

Araç ücretli plan seçmez, kart bilgisi istemez ve yedek ücretli servise geçmez. Ücretsiz hesapta kota dolarsa hizmet kesintiye uğrayabilir. Cloudflare ücretsiz plan koşullarını zamanla değiştirebilir. [Güncel kotalar](https://developers.cloudflare.com/durable-objects/platform/pricing/).

Oyuncular takma ad kullanmalı. Kodu bilenler lobide odaya katılabilir. Site herkese açıktır, sohbet ve çizimlere otomatik moderasyon uygulanmaz. Oda verileri Cloudflare'da tutulur. Tüm oyuncular ayrıldığında oda silinir. Bağlantı koparsa geri dönmek için yaklaşık 45 saniye vardır. Ardından oyuncu çıkarılır ve oda lobiye döner. Uzun süre etkinlik olmayan odalar yaklaşık üç saatte kapanır. Bağlantı aniden kesilirse son çizgiler kaybolabilir.

## GitHub ve geliştirme

GitHub'a yüklemek zorunlu değil. Kaynak için tüm klasörü yükleyebilirsin, ancak .wrangler, .env, .dev.vars veya node_modules klasörlerini paylaşma. GitHub Pages tek başına WebSocket sunucusunu çalıştırmaz.

Ayrıca GitHub Pages kullanacaksan önce Cloudflare sürümünü yayınla. wrangler.toml sonuna ayrı bir satırda [vars] ve altına GITHUB_ORIGIN = "https://KULLANICI.github.io" ekle. Adresi kendi alan adına göre değiştir, depo adını veya sonuna eğik çizgi ekleme. Aynı klasörden yeniden yayınla. GitHub için public/index.html dosyasının bir kopyasında ikinci satırdaki window.MISKET_API değerini https ile başlayan workers.dev adresinle doldur, sonuna / ekleme. Bu kopyayı ve public/LISANSLAR.txt dosyasını Pages deposunun köküne koy. Cloudflare üzerindeki asıl sürümde bu değeri boş bırak.

Kaynak kodunu değiştirmek için `npm install`, sonra `npm run build` çalıştır. Yayın yapmadan paket kontrolü için `node kurulum.mjs kontrol` kullan. Yerel sunucu çalışırken ikinci terminalde `npm test` önce altı odada 43 sanal oyuncuyla eski oyunları, ardından iki ve 13 kişilik odalarda yeni oyunları sınar.

## Misket 3 • Oyun rehberi

Odanın üstündeki kodu paylaş. Aynı cihazda deneme yaparken ayrı sekmelerde farklı oyuncu adları kullan. Oda sahibi oyun kartından seçim yapar. Tur sonunda sonuçları birlikte inceleyip **Sonraki tur** düğmesiyle ilerleyin. **Lobiye dön** mevcut maçı bitirir. Yeni maçta puanlar sıfırlanır.

- **Bilgi Kapışması** için 5, 10, 20 veya 40 soru seç. Tarih, siyaset, magazin, popüler kültür ve genel kültür kategorilerinde 40’ar soru var. Karışık seçim tüm havuzu kullanır. Kullanılmış sorular oda açık olduğu sürece seçilen havuz tükenene kadar ayrılır. Doğru cevap ve hız puanı tur sonunda açıklanır.
- **Zıp Zıp** üç parkurdan oluşur. Herkes aynı parkuru kendi ekranında aynı anda koşar. Uçuruma yaklaşırken ekrana dokun veya boşluk tuşuna bas. Her metre 1, yıldızlar 15 puan. Parkur 20 saniye sürer. Sunucu zıplama kayıtlarını kontrol eder ve tur sonunda skorları karşılaştırır.
- **Renk Hafızası** için renk ve şekil sırasını takip et. Sıra rakiplere de aynı şekilde gösterilir. Beş turda dizi üçten yedi şekle çıkar.
- **Şipşak** oyununda yeşil ışığı bekle. Tepki süresi sunucuya ulaşma zamanına göre ölçülür. İnternet gecikmesi puanı etkileyebilir.
- **Jet İşlem** on kısa işlemden oluşur. Her soru için sekiz saniye var.
- **Dörtle** için iki kişilik oda oluştur. Üç tur boyunca ilk hamle sırayla değişir. 25 saniye içinde bir sütuna pul bırak.

Karakter düzenleyicisinde tür, yüz, renk ve aksesuar değiştirilebilir. Eski karakterler de açılır. Hareketleri azaltmak için cihazının azaltılmış hareket ayarını kullanabilirsin.

### Bazı sorular için başvuru sayfaları

2024 Oscar ödülleri için [Akademi tören arşivine](https://www.oscars.org/oscars/ceremonies/2024), Eurovision için [yarışmanın kazananlar arşivine](https://eurovision.tv/history/winners) ve Meclis için [TBMM sitesine](https://www.tbmm.gov.tr/) bakabilirsin.
