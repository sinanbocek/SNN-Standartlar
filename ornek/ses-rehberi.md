# Ses rehberi: <proje adı>

> Şablon. Projeye `docs/ses-rehberi.md` olarak kopyalanır ve doldurulur; `<...>` yerleri ve bu not silinir.

Bu rehber **uygulamanın içindeki yazılar** içindir (ekran, PDF, Excel, e-posta, WhatsApp, bildirim). Sosyal medya ve tanıtım sesi ayrı dosyadır.

Ortak kurallar burada tekrar edilmez: `SNN-Standartlar/standartlar/ekran-dili-standardi.md`. Bu dosya yalnız bu projeye özgü olanı yazar. Çelişkide bu dosya geçerlidir.

## Okuyan kim

<Kim okuyor, nerede, hangi durumda? Örnek: "Depo çalışanı; ayakta, telefonda, aceleyle.">

## Hitap

<"siz" ya da "sen">. İkisi karışmaz.

## Meslek sözleri (olduğu gibi kalır)

<Kullanıcının işinde söylediği, sadeleştirilmeyecek sözler.>

## Sözlük: tek kavram, tek ad

| Yazılır | Yazılmaz | Not |
|---|---|---|
| <ad> | <öteki adlar> | <gerekirse> |

## Korunan metinler (aynen kalır)

Sahip onayı olmadan değişmez: hukuki cümleler, müşteriye giden firma cümleleri, sahibin kelimesi kelimesine istediği yazılar.

- "<cümle>" — <neden>

## Bu projeye özgü kurallar

<Yalnız gerçek bir düzeltmeden doğan kural; yanına tarih. Yoksa bu bölüm silinir.>

## Makine ayarı

Proje kökündeki `.snn-ekran-dili.json` bu dosyayla aynı şeyi söylemelidir. `exclude` taranmayacak yollardır; projenin kendi denetçisi varsa `"ownChecker": true` yazılır.

```json
{
  "address": "siz",
  "terms": [{ "avoid": "<yazılmayan ad>", "use": "<yazılan ad>" }],
  "protected": ["<aynen kalacak cümle>"],
  "exclude": []
}
```
