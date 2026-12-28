---
name: ekran-dili
description: Uygulamada kullanıcının okuduğu Türkçe metni (ekran, düğme, uyarı, hata, onay penceresi, boş ekran, PDF, Excel, e-posta, WhatsApp, bildirim, veritabanı iletisi) aile ekran dili standardına göre yazar ya da var olan projede toplu tarayıp düzeltir. "Ekran yazısı", "uyarı mesajı yaz", "hata mesajı yaz", "düğme adı ne olsun", "bu yazı anlaşılmıyor", "kullanıcı dostu değil", "teknik terim olmasın", "metinleri sadeleştir", "ses rehberi kur", "ses rehberini bu projeye uygula", "bütün ekran metinlerini tara", "/ekran-dili" dendiğinde kullan. Kullanıcı söylemese de yeni ekran, pencere, form, hata durumu ya da belge çıktısı yazmadan önce kullan. Sosyal medya, reklam ve tanıtım metni için kullanma; o snn-metin-yazari'nin işidir.
---

# Ekran dili: kullanıcının okuduğu metin

> `<ev>` = ev klasörü. Öğrenmek için: `node -e "console.log(require('os').homedir())"`

Kurallar burada tekrar edilmez. Atıf: `<ev>/.claude/standartlar-canli/standartlar/ekran-dili-standardi.md`.

## Sınır: hangi beceri

| Metin | Beceri |
|---|---|
| Uygulamanın içinde okunan ya da uygulamanın yolladığı yazı: düğme, uyarı, hata, PDF, fatura e-postası, bildirim | Bu beceri |
| İnsanı uygulamaya çağıran yazı: gönderi, altyazı, kampanya, mağaza tanıtımı, duyuru | `snn-metin-yazari` |

İki sesin rehberi ayrıdır. `magaza/sosyal/ses-rehberi.md` gibi sosyal medya rehberi ekran yazısına uygulanmaz.

## Her iki kipte ilk adım: proje profili

1. Standardı oku.
2. Projenin rehberini bul: `docs/ses-rehberi.md`. Yoksa "ses rehberi", "ses dili", "hitap" sözlerini ara.
3. Makine ayarını bul: projede `.snn-ekran-dili.json`, yoksa aile profili `<ev>/.claude/standartlar-canli/quality/data/ui-voice-profiles.json`. Projenin dosyası önce gelir.

**Rehber yoksa kur.** Sahibe en fazla 4 soru kartı, hepsi aynı mesajda (`AskUserQuestion`). Her kartta önerilen seçenek işaretlidir ve öneri projenin bugünkü metinlerinden çıkar.

| Kart | Soru |
|---|---|
| Hitap | "sen" mi "siz" mi? Bugünkü dağılımı sayıyla yaz. |
| Okuyan | Kim, nerede, hangi durumda okuyor? |
| Sözlük | Aynı şeye iki ad verilen yerlerde hangisi kalsın? |
| Korunan | Hangi cümleler aynen kalacak (hukuki, firma cümlesi)? |

Cevaplarla `<ev>/.claude/standartlar-canli/ornek/ses-rehberi.md` şablonunu projeye `docs/ses-rehberi.md` olarak doldur ve `.snn-ekran-dili.json` dosyasını yaz. Sahibe soramıyorsan (alt ajan, gözetimsiz çalışma) uydurma: rehberin eksik olduğunu rapora yaz.

## Kip A: yeni ekran yazısı yazmak

1. Profili oku (yukarıda).
2. Yazmadan önce sor: bunu kim, nerede okuyacak; ne yapması gerekiyor; aynı bilgi ekranda zaten var mı; kavramın sözlükte adı var mı?
3. Yaz. Sözlükte olmayan yeni kavram çıktıysa sözlüğe ekle.
4. Kontrol listesi:
   - [ ] Metin sistemin içini değil, kullanıcının göreceğini ya da yapacağını söylüyor.
   - [ ] Uyarı ve bilgi cümlesi yüklemle bitiyor; hata "ne oldu, ne yapılacak" diyor.
   - [ ] Sayılı cümle 0, 1 ve çok değerle kuruldu; ekler doğru.
   - [ ] Tek hitap; sözlükteki ad; düğme sorunun cevabı.
   - [ ] Aynı bilgi iki kez yazılmadı.
   - [ ] Dar ekranda (390 px) taşmıyor.
5. Denetçiyi yalnız değişen satırlarda çalıştır:

```bash
node "<ev>/.claude/standartlar-canli/quality/ui-text-scan.js" . --diff <ref>
```

6. İş sonunda yeni ekran metinlerinin listesini al. `<ref>` işe başladığın commit'tir; verilmezse `HEAD` alınır ve commit attıysan liste boş çıkar.

```bash
node "<ev>/.claude/standartlar-canli/quality/ui-text-scan.js" . --new-texts --diff <ref>
```

7. Raporda bu listeyi ve yazdığın her `ekran-dili-izin` yorumunu (dosya, neden) sahibe söylenecek biçimde ver.

## Kip B: var olan projeyi toplu taramak

Sıra bozulmaz: **tara, grupla, tabloyu göster, onay al, tek seferde uygula.** Onaydan önce hiçbir metin değişmez.

1. **Tara.** Ayarda `ownChecker: true` ise projenin kendi denetçisini, yoksa aile denetçisini çalıştır:

```bash
node "<ev>/.claude/standartlar-canli/quality/ui-text-scan.js" <klasör>
```

2. **Elle oku.** Denetçi anlamı ve tonu göremez; toplu tarama veritabanı göç dosyalarını da okumaz. Ana ekranları, hata durumlarını, onay pencerelerini ve belge çıktılarını ayrıca gözden geçir. Neye bakmadığını yaz.
3. **Grupla:** kural ya da konu başına (terim, yüklemsiz uyarı, hata mesajı, hitap). Yanlış alarmları ayır ve sayısını yaz.
4. **Önce/sonra tablosu:** dosya ve satır, önce, sonra, neden. Tablo uzunsa projede bir dosyaya yaz.
   - Hukuki ve müşteriye giden firma cümleleri **ayrı tabloda** durur; her biri sahip onayı ister.
   - Korunan metinlere dokunulmaz.
   - Hitabı karışık projede önce hitap kararı alınır.
5. **Onay al.** Sahip bütün tabloyu, bir grubu ya da tek satırları onaylayabilir.
6. **Tek seferde uygula,** ayrı bir dalda. Metni değiştirmeden önce aynı yazıyı arayan kodu bul: karşılaştırma yapan koşul, test, uçtan uca seçici. Veritabanından gelen ileti yeni bir göç ister; canlıya uygulama `es-zamanli-calisma-standardi.md` §8'e bağlıdır.
7. **Testleri güncelle:** yeni metni aynen sabitle; beklentiyi gevşetme.
8. **Yeniden tara ve testleri çalıştır.** Uzayan metinler için ekrana bak (`arayuz-standardi.md` §2.2).
9. Raporla: kaç metin değişti, kaçı onay bekliyor, neye bakılmadı.

## Makine uyarısı ya da kapı gelince

- **Yazarken gelen uyarı** durdurmaz. Doğruysa metni hemen düzelt. "Kesin" işaretli olanlar düzelmeden iş bitmez.
- **İş sonu kapısı** durdurursa listelenen satırları düzelt. Metin bilerek öyleyse satıra ya da üstüne `ekran-dili-izin: <neden>` yaz; kapı açılır. İzni raporda söyle.
- Kapı yalnız senin yazdığın yeni metne bakar. Eski metni bu iş için toplu değiştirme.
- Kapı görmese de sorumluluk sürer: kabuk komutuyla yazdığın metni adım 5 ile kendin denetle.
- Aynı yanlış alarm yineliyorsa `standart-talep` becerisiyle bildir.
