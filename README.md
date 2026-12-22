# Waymark: GTA VI Rehberi

Resmî olmayan, kaynaklı Türkçe GTA VI rehberi. İlk ziyaretten sonra internetsiz çalışır.
Programlama veya derleme gerekmez; bu klasör olduğu gibi yüklenir.

## Yüklemeden önce

- Ücretsiz GitHub hesabında Pages için depo **herkese açık** olmalı. Bağlantıyı bilen herkes siteyi, depoyu gören herkes dosyaları açabilir.
- `img/leonida-poster.jpg` ve `img/rockstar-jason-lucia.jpg` Rockstar Games'e aittir. Kaynak gösterildi, ama okuduğumuz medya sayfası yeniden yayımlama izni belirtmiyor. Herkese açmadan önce Rockstar'ın Legal sayfasına bak. Emin değilsen depoyu herkese açma.

## GitHub'a yükleme

1. github.com'da **New repository** ile depo aç. Ad: `waymark` (küçük harfle)
2. Zip'i bilgisayarında aç.
3. Depoda **Add file > Upload files** seç. Klasörün kendisini değil, **içindekileri** sürükle: `index.html`, `sw.js`, `manifest.webmanifest`, `img`, `fonts`, `icons`.
4. **Commit changes** düğmesine bas.
5. **Settings > Pages** bölümünde Source: **Deploy from a branch**, Branch: **main**, klasör: **/ (root)**, sonra **Save**.
6. Birkaç dakika sonra adres hazır olur: `https://KULLANICI-ADIN.github.io/waymark/`

`.nojekyll` gizli bir dosyadır ve yüklenmese de site çalışır.

## iPhone'a ekleme

1. İnternete bağlıyken adresi **Safari**'de aç.
2. **Paylaş** > **Ana Ekrana Ekle** (Share > Add to Home Screen). iOS 26'da Paylaş, "…" düğmesinin altında olabilir.
3. **Web Uygulaması Olarak Aç** (Open as Web App) açık kalsın, **Ekle**'ye dokun.
4. **Hâlâ internetteyken** yeni simgeden bir kez aç. "Telefona ekle" bölümünde **Çevrimdışı hazır** yazmasını bekle.
5. Uçak modunda deneyebilirsin.

4. adım önemli: iPhone, ana ekran uygulamasının verisini Safari'den ayrı tutar.

## İnternetsiz çalışanlar

Rehber, arama, süzgeçler, ilerleme, görseller, resmî poster ve arayüz sesi.

## İnternet gerekenler

- İlk açılış ve yeni sürüm
- gta6map.city, GTABase, Rockstar ve bütün kaynak bağlantıları

## Sınırlar

- Yer daralırsa iPhone kayıtlı dosyaları silebilir. İnternetliyken bir kez açman yeniden kaydeder.
- İşaretlerin yalnızca o cihazda ve o kopyada durur. **Ayarlar > İlerlemeni taşı** ile kodu alıp yedekle.
- Poster canlı harita değildir ve toplanabilir işareti içermez.

## Güncelleme

Bir dosyayı değiştirirsen `sw.js` içindeki `SURUM` değerini de değiştir. Yoksa telefonlar eski sürümü göstermeyi sürdürür.

## Haklar

Rockstar Games veya Take-Two Interactive ile bağlantısı yoktur. Grand Theft Auto adları, poster ve tanıtım görüntüsü sahiplerine aittir. Uyuşturucu zulası verisi: GTA6 WikiDB, CC BY 4.0, Türkçeye uyarlandı. Yazı tipi: Hanken Grotesk, SIL OFL 1.1 (`fonts/OFL.txt`).
