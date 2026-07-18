# Trakya Üniversitesi OBS Not Listesi Arayüzü

Bu proje, Trakya Üniversitesi Öğrenci Bilgi Sistemi içindeki Not Listesi ekranının yerel bilgisayarda çalışan arayüz kopyasıdır. Yalnızca Not Listesi ekranı işlevsel olacak şekilde hazırlanmıştır. Diğer menü seçenekleri görsel bütünlük amacıyla gösterilir.

## En kısa çalıştırma yolu

Windows kullanıyorsan PowerShell veya Komut İstemi aç ve aşağıdaki komutları sırayla çalıştır:

```powershell
cd C:\Users\ardam\Desktop\Yazılım_Siber\gok2
pnpm install
pnpm dev
```

Terminalde yerel adres göründüğünde tarayıcıdan şu adresi aç:

[http://obs.trakya.localhost:3000/oibs/std/index.aspx?curOp=0#](http://obs.trakya.localhost:3000/oibs/std/index.aspx?curOp=0#)

Adresin `localhost` yerine `obs.trakya.localhost` içermesi bilinçlidir. Bu ad yalnızca kendi bilgisayarındaki projeye gider ve üniversitenin gerçek sitesini etkilemez.

Sayfayı kapatmak için terminale dönüp `Ctrl + C` tuşlarına bas.

## İlk kurulum

### 1. Node.js kur

Bilgisayarda Node.js 22.13.0 veya daha yeni bir sürüm bulunmalıdır.

1. [Node.js indirme sayfasını](https://nodejs.org/en/download) aç.
2. LTS sürümünü indir.
3. Kurulum ekranlarında varsayılan seçeneklerle ilerle.
4. Kurulum bitince açık terminalleri kapatıp yeni bir PowerShell aç.
5. Aşağıdaki komutla kurulumu kontrol et:

```powershell
node --version
```

Komut `v22.13.0` veya daha yüksek bir sürüm göstermelidir.

### 2. pnpm kur

Yeni PowerShell penceresinde şu komutu çalıştır:

```powershell
npm install --global pnpm
```

Kurulumu kontrol et:

```powershell
pnpm --version
```

Bir sürüm numarası görünüyorsa pnpm hazırdır.

### 3. Proje klasörüne gir

```powershell
cd C:\Users\ardam\Desktop\Yazılım_Siber\gok2
```

Komuttan sonra terminal satırının sonunda `gok2` yazdığını kontrol et.

### 4. Paketleri kur

```powershell
pnpm install
```

Bu işlem internet hızına göre birkaç dakika sürebilir. İşlem tamamlanmadan terminali kapatma.

### 5. Geliştirme sunucusunu başlat

```powershell
pnpm dev
```

Tarayıcıda [http://obs.trakya.localhost:3000/oibs/std/index.aspx?curOp=0#](http://obs.trakya.localhost:3000/oibs/std/index.aspx?curOp=0#) adresini aç. Not Listesi ekranı görünmelidir.

Arayüz gereğinden büyük veya küçük görünürse tarayıcıda `Ctrl + 0` tuşlarına bas. Bu işlem yalnızca bu yerel adresin yakınlaştırmasını yüzde 100 değerine getirir.

## Her sonraki açılışta yapılacaklar

İlk kurulum yalnızca bir kere yapılır. Daha sonraki kullanımlarda iki komut yeterlidir:

```powershell
cd C:\Users\ardam\Desktop\Yazılım_Siber\gok2
pnpm dev
```

Ardından [http://obs.trakya.localhost:3000/oibs/std/index.aspx?curOp=0#](http://obs.trakya.localhost:3000/oibs/std/index.aspx?curOp=0#) adresine git.

## Kontrol ve test

Projeyi teslim etmeden veya değiştirdikten sonra şu komutu çalıştır:

```powershell
pnpm test
```

Komut önce üretim derlemesini oluşturur, ardından sayfadaki dönem, ders ve Türkçe belge bilgilerini kontrol eder. Çıktıda testlerin geçtiği ve hata sayısının sıfır olduğu görülmelidir.

Yalnızca üretim derlemesini kontrol etmek için:

```powershell
pnpm build
```

## Profil fotoğrafını değiştirme

Üst sağdaki öğrenci fotoğrafı `File.jpg` dosyasından gelir. Fotoğrafı değiştirmek için:

1. Yeni görseli `File.jpg` adıyla kaydet.
2. Görseli `public\File.jpg` dosyasının üzerine kopyala.
3. Çalışan sunucuyu `Ctrl + C` ile durdur.
4. `pnpm dev` komutunu yeniden çalıştır.
5. Tarayıcıda `Ctrl + F5` ile zorla yenile.

Dosya adının büyük ve küçük harfleri dahil tam olarak `File.jpg` olması gerekir.

## Ders ve not verilerini değiştirme

Dersler, sınavlar, tarihler ve notlar `app\page.tsx` dosyasındaki `courses` dizisinde tutulur. Bir dersin alanları şunlardır:

- `code`: Ders kodu
- `title`: Ders adı
- `average`: Öğrencinin ders ortalaması
- `letter`: Harf notu
- `status`: Başarı durumu
- `exams`: Sınav satırları

Dosyayı değiştirdikten sonra kaydet ve tarayıcıyı yenile. Sunucu açıksa değişiklikler çoğunlukla otomatik görünür.

## Dosya yapısı

- `app\page.tsx`: Ekrandaki veriler ve kullanıcı etkileşimleri
- `app\globals.css`: OBS görünümünü oluşturan bütün stiller
- `app\layout.tsx`: Sayfanın Türkçe belge ayarları
- `public\File.jpg`: Öğrenci profil fotoğrafı
- `public\university-logo.gif`: Trakya Üniversitesi logosu
- `tests\rendered-html.test.mjs`: Otomatik içerik testleri
- `package.json`: Komutlar ve JavaScript paketleri
- `pnpm-lock.yaml`: Paket sürümlerini sabitleyen kilit dosyası
- `requirements.txt`: Bilgisayarda bulunması gereken yazılımlar

## Sık karşılaşılan hatalar

### node komutu bulunamadı

Node.js kurulu değildir veya kurulumdan sonra terminal yeniden açılmamıştır. Node.js LTS sürümünü kur, bütün terminalleri kapat ve yeni bir PowerShell aç.

### pnpm komutu bulunamadı

Şu komutu çalıştır:

```powershell
npm install --global pnpm
```

Ardından terminali kapatıp yeniden aç.

### localhost açılmıyor

`pnpm dev` komutunun çalıştığı terminal açık kalmalıdır. Terminalde hata varsa önce `pnpm install` komutunu yeniden çalıştır.

### 3000 portu kullanımda

Başka bir proje 3000 portunu kullanıyordur. Açık geliştirme terminallerini `Ctrl + C` ile kapat. Sonra bu projede `pnpm dev` komutunu yeniden çalıştır.

### Profil fotoğrafı görünmüyor

`public\File.jpg` dosyasının varlığını ve adını kontrol et. Tarayıcıda `Ctrl + F5` ile önbelleği atlayarak yenile.

### Paket kurulumu bozuldu

Önce şu komutu dene:

```powershell
pnpm install --force
```

Ardından:

```powershell
pnpm dev
```

## Önemli bilgi

Bu proje gerçek OBS sunucusuna bağlanmaz ve üniversite hesabıyla giriş yapmaz. Gösterilen bilgiler proje dosyasındaki yerel verilerdir. Not Listesi dışındaki menülerin çalışmaması bilinçli bir tercihtir.
