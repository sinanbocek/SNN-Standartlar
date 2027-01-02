# snn-standartlar

SNN projelerinin ortak çalışma standartları ve **teknik borç kütüphanecisi**.

> **Kütüphane benzetmesi:** Her projedeki `docs/teknik-borc.md` asıl kitaptır (bilgisayarda ve GitHub'da).
> GitHub issue'ları ve board, telefondan bakılan **katalog panosudur**. Bu depodaki görevli,
> kitap her değiştiğinde panoyu kendiliğinden günceller — bilgisayar kapalı olsa bile.

## İçerik

| Klasör | Ne işe yarar |
|---|---|
| `standartlar/teknik-borc-standardi.md` | Borç kaydının biçimi (Sade Anlatım + Teknik Detay, P1/P2/P3, hassas kayıt) |
| `standartlar/giris-alanlari-standardi.md` | Sayı ve kod girişleri: yanlış karakter yazılamaz, biçim yazarken kurulur |
| `standartlar/arayuz-standardi.md` | Sahibin birden çok projede söylediği arayüz tercihleri (amber uyarı rengi yok); `~/.claude/CLAUDE.md` dosyasına kopyalanır |
| `standartlar/ekran-dili-standardi.md` | Kullanıcının okuduğu her metnin ortak kuralları (ekran, PDF, e-posta, bildirim); hitap ve sözlük projenin rehberinde (`ornek/ses-rehberi.md`), yazma ve toplu tarama `skills/ekran-dili` becerisiyle; makineye kopyalanmaz |
| `standartlar/en-kucuk-tam-degisiklik-standardi.md` | Kod yazarken işi eksiksiz bitiren en küçük değişiklik (Ponytail'den uyarlama); `~/.claude/CLAUDE.md` dosyasına kopyalanır |
| `standartlar/sosyal-medya-olcu-standardi.md` | Instagram ve Facebook ölçüleri, güvenli bölgeler, göstermeden önce arayüz bindirmesiyle denetim; `~/.claude/CLAUDE.md` dosyasına kopyalanır |
| `standartlar/kod-inceleme-kontrol-listesi.md` | Birleştirmeden önce sorulan sorular |
| `standartlar/kod-dili-standardi.md` | Tanımlayıcılar İngilizce, belgeler ve yorumlar Türkçe |
| `standartlar/es-zamanli-calisma-standardi.md` | Aynı depoda aynı anda çalışan oturumlar: dal, sahne, dal silme, worktree |
| `standartlar/alt-ajan-standardi.md` | Alt ajan açarken model ve düşünme seviyesi seçimi; ücretli üretim aracında onay kuralı; kademe 3 değişiklikte bağımsız Kalite Müdürü denetimi (madde 12); `~/.claude/CLAUDE.md` dosyasına kopyalanır |
| `standartlar/bagimsiz-kod-denetimi-standardi.md` | Kademe 3 değişiklikler (para, yetki kuralı, göç, canlı veri, geri alınamaz iş) için kodu yazandan bağımsız Kalite Müdürü denetimi; Genel Müdür düzenli projeler; ölçülmeden yazıldı (sahip istisnası); standardın kendisi makineye kopyalanmaz, tek satırı `alt-ajan-standardi.md` işaretli bölümü (madde 12) ile gider |
| `standartlar/ekip-duzeni-standardi.md` | Genel Müdür + müdürler düzeni için ortak iskelet ve ortak müdür adları; çerçevedir, katı kalıp değildir, makineye kopyalanmaz |
| `quality/session-registry.js` · `quality/wide-effect-git.js` | Oturum defteri ve geniş etkili git komutu denetimi (bekçiler çağırır) |
| `quality/code-language-scan.js` | Türkçe tanımlayıcı tarayıcısı (+ `ornek/kod-dili.yml` ile projeye bağlanır) |
| `quality/safe_zone.py` · `quality/social-media-sizes.js` | Görsele ve videoya arayüz bindirmesi; ölçü dosyasının denetimi (`quality/data/social-media-sizes.json`) |
| `docs/kod-dili-gecis.md` | Bağlama süreci, projelerin ölçülmüş yükü, kütük kaydı şablonu ve istek metni |
| `debt-sync/` | Kütüğü okuyup issue ve board'u güncelleyen betik + testleri |
| `.github/workflows/borc-senkron.yml` | GitHub'da çalışan ortak görevli (projeler bunu çağırır) |
| `ornek/teknik-borc.yml` | Her projeye kopyalanacak tek bağlantı dosyası |

## Kurallar (değişmez)

1. **Kütük tek kaynaktır.** Kayıt yalnızca kütükte açılır, değişir, kapanır (arşive taşınır).
2. GitHub'da elle kapatılan issue kütükte hâlâ açıksa görevli onu **yeniden açar** ve nedenini yorum olarak yazar.
3. Görevli kütüğe **hiçbir şey yazmaz**; issue'yu başlıktaki `[TB-xxx]` ile tanır.
4. Hassas kayıtlar issue'da yalnızca genel başlıkla görünür; public depoda hiç açılmaz.

## Bir projeyi bağlamak

1. `ornek/teknik-borc.yml` dosyasını projede `.github/workflows/teknik-borc.yml` olarak kopyala.
2. Board kullanılacaksa depoya `PROJECT_TOKEN` gizli değişkenini ekle (proje sahibi ekler).
3. GitHub → Actions → **teknik-borc** → *Run workflow* (kuru çalıştırma) ile dene.

Board adı `<depo adı> · Teknik Borç`, durum sütunları `Açık / Devam / Kapandı` olmalıdır.

## Yerelde çalıştırma

```bash
node debt-sync/debt-sync.js <proje-klasörü>            # kuru çalıştırma
node debt-sync/debt-sync.js <proje-klasörü> --uygula   # uygula (issue numarasını kütüğe de yazar)
node debt-sync/test/sync.test.js                       # testler
```
