# Ekran Dili Standardı — kullanıcının okuduğu her metin (tüm projeler)

**Ekran dili:** bir uygulamayı kullanan kişinin okuduğu, gördüğü ya da başkasına yolladığı her yazı. Amaç, o kişinin yazıyı ilk okumada anlaması ve ne yapacağını bilmesidir.

Talep #236. Yön sahipçe kabul edildi (2026-12-28). Yayın kararı: sahip, 2027-01-02.

Üç komşu konu burada yazılmaz:

| Konu | Yeri |
|---|---|
| Ekranda ne kadar yazı olur, aynı bilgi iki kez yazılır mı | `arayuz-standardi.md` §3 |
| Ajanın sohbette sahibe nasıl yazacağı | `iletisim-standardi.md` |
| Sosyal medya ve tanıtım metni | `snn-metin-yazari` becerisi |

## Neden

| Proje | Tarih | Ne oldu |
|---|---|---|
| Furkan-Ambalaj-Teklif | 2026-12-22 | Ekran cümlesi programın işleyişini anlatıyordu. Sahip "kullanıcı dostu değil" dedi ve daha önce de uyardığını söyledi. |
| Furkan-Ambalaj-Teklif | 2026-12-24 | Yarım ve dolambaçlı uyarı cümleleri geri çevrildi. |
| SNN-Ihale-Maliyet-Teklif-Yonetimi | 2026-09-15 | "Dağıtım" başlığı anlaşılmadı; "Ürünlere paylaştırma" oldu. |
| SNN-Siparis | 2026-09-25 | Maliyet ve satış fiyatı terimleri sahibin kendi sözlerine çevrildi. |

Üç projede de kural proje notunda kaldı; öteki projelere ulaşmadı.

**Kanıtın gücü eşit değil.** Madde 1–4 yukarıdaki tarihli sahip düzeltmelerine dayanır; birden çok projede görülen yalnız madde 2'dir. Madde 5–13 Furkan'ın ses rehberinden gelir (2026-12-24 tarihli sahip kararı); tek tek tarihli vakaları yoktur.

## Kapsam

| İçeride | Dışarıda |
|---|---|
| Ekran: başlık, düğme, form alanı, uyarı, hata, onay penceresi, boş ekran, işlem geçmişi | Sosyal medya, reklam, tanıtım |
| PDF, Excel, e-posta, WhatsApp, bildirim | Konsol ve sunucu kayıtları (log) |
| Kullanıcıya gösterilen veritabanı iletisi | Kod yorumu ve tanımlayıcılar (`kod-dili-standardi.md`) |

**Hukuki cümle ve müşteriye giden firma cümlesi** de denetlenir, ama **sahip onayı olmadan değişmez.** Koşul maddesi, sözleşme metni, aydınlatma metni, teklif altı notu bu gruptadır. Ajan önerisini yazar, onay bekler.

## Ortak kurallar

1. **Kullanıcının ne göreceğini ya da ne yapacağını söyle.** Sistemin içini anlatma. Programın iç adımları ekrana satır satır yazılmaz.
2. **Gündelik sözcük kullan.** Kullanıcının işinde söylediği söz kalır; bilgisayar sözü (veritabanı, sunucu, istek, yanıt) yazılmaz. Teknik ayrıntı kayda (log) gider.
3. **Bir cümle, bir fikir.**
4. **Uyarı ve bilgi cümlesi yüklemle biter.** Başlık ve düğme yüklemsiz olabilir.
5. **Hata mesajı ne oldu ve ne yapılacak der;** gerekirse kime gidileceğini de.
6. **Kullanıcı suçlanmaz, etiketlenmez.**
7. **Yetki eksikliği arıza gibi, arıza da yetki eksikliği gibi yazılmaz.**
8. **Düğme, sorulan sorunun cevabıdır.** "Evet / Hayır" yerine yapılacak iş yazılır.
9. **Tek kavram, tek ad.** Ekran, PDF ve e-posta aynı adı kullanır.
10. **Tarih ve fiil yan yanaysa önce zaman, sonra fiil.** Ek elle yazılmaz, koddan üretilir.
11. **Sayı içeren cümle 0, 1 ve çok değerle kurulup okunur.** Üçü de anlamlı ve ek uyumlu olmalıdır.
12. **Aynı bilgi iki kez yazılmaz.** Kuralın kendisi `arayuz-standardi.md` §3'tedir.
13. **Yazım:** cümle 20 sözcüğü geçmez; cümle ortasında uzun çizgi olmaz; üç nokta tek karakterdir (…); sözcükler arasında tek boşluk olur.

## Yasak ve doğru

Örnekler "siz" hitabıyla yazıldı; hitabı her proje kendisi belirler.

| Yazılmaz | Yazılır | Madde |
|---|---|---|
| Gönderim için gereken gizli değerler veritabanında yok. | Anlık bildirim henüz kurulmamış. Kurulumu teknik destek tamamlamalı. | 1, 2 |
| Dağıtım | Ürünlere paylaştırma | 2 |
| Beklenmeyen bir sorun oluştu. | Bir aksilik oldu. Bir daha deneyin; yine olursa teknik desteğe haber verin. | 5 |
| Kayıt okunamadı. | Kayıt açılamadı. Bir daha deneyin. | 2, 5 |
| Yanlış numara girdiniz. | Telefon numarası 10 haneli olmalı. | 6 |
| Bir hata oluştu. (yetkisi olmayan kişiye) | Bu sayfayı yalnız yönetici açabilir. | 7 |
| Emin misiniz? — Evet / Hayır | Yeni dosya eskisinin yerine geçsin mi? — Yerine geçsin / Vazgeç | 8 |
| Basıldı 18 Aralık | 18 Aralık'ta basıldı | 10 |
| 3 kayıt eksik bilgiyle | 3 kaydın bilgisi eksik. | 4 |
| 0 kayıt seçildi. | Henüz kayıt seçmediniz. | 11 |

## Proje profili: hitabı ve sözlüğü proje belirler

Her projenin iki küçük dosyası olur:

1. **Ses rehberi:** `docs/ses-rehberi.md`. Okuyan kim, hitap, meslek sözleri, sözlük, korunan metinler. Şablon: `ornek/ses-rehberi.md`.
2. **Makine ayarı:** aile profilleri `quality/data/ui-voice-profiles.json` içindedir. Projenin kökünde `.snn-ekran-dili.json` varsa alan alan o önce gelir. Alanlar:

| Alan | Ne taşır |
|---|---|
| `address` | Hitap: `sen` ya da `siz` |
| `terms` | Projenin sözlüğü: `[{ "avoid": "yazılmayan ad", "use": "yazılan ad" }]` |
| `protected` | Aynen kalacak cümleler |
| `exclude` | Taranmayacak yollar |
| `ownChecker` | `true` ise projenin kendi denetçisi vardır; aile denetçisi çalışmaz |

**Proje kuralı önce gelir.** Rehber bu standartla çelişirse rehber geçerlidir.

**Bir uygulamada iki hitap karışmaz.** Bir proje "sen" ya da "siz" seçer ve her ekranda onu kullanır. Tek ayrık durum gizlilik ve koşul metinleridir: hukuk dili "siz" kalabilir.

Ölçüm (2026-12-28, `origin/main`, cümle sayısı, kaba desenle):

| Proje | "sen" | "siz" |
|---|---:|---:|
| Gunum-Var | 81 | 232 |
| SNN-ihale-ozet | 11 | 59 |
| SNN-Portfoy-Yonetimi | 11 | 157 |
| trade-kasa | 8 | 8 |

Taranan öteki projeler tutarlıydı.

**Hitap toplu değil, proje bazında kararlaştırılır** (sahip, 2027-01-02: bazı işlerde "sen", bazılarında "siz").

| Proje | Karar (2027-01-02) |
|---|---|
| trade-kasa | "sen" |
| Gunum-Var, SNN-ihale-ozet, SNN-Portfoy-Yonetimi | Her projenin kendi oturumunda alınır |

**Karar yokken:**

- Hatırlatma, Claude'a önce sahibe sormasını ve cevabı `.snn-ekran-dili.json` dosyasına yazmasını söyler.
- Claude soramıyorsa dosyadaki hitabı sürdürür.
- Hitap denetlenmez ve metinler toplu değiştirilmez.

## Cümle kuran kod: çekirdek

Bazı cümleler kodda kurulur ("18 Aralık'ta basıldı"). Ek elle yazılırsa yanlış çıkar. Ortak işlevlerin yeri SNN-Abacus-Core'dur (ailenin ortak hesap ve biçim paketi).

| İhtiyaç | Durum (2026-12-28) |
|---|---|
| Numara ya da ad + ek | Çekirdekte var: `text.properNounSuffix` |
| Sayı + ek | Çekirdekte var: `text.suffix` |
| "1, 3 ve 5" listesi | Çekirdekte var: `text.join` |
| Tarih ya da saat + ek ("18 Aralık'ta", "dün 14:01'de") | Çekirdekte var: `text.properNounSuffix`. Ölçüldü (2027-01-02, sürüm 5.0.0). İki kusur: tam saatte "14:00'da" der (doğrusu "14:00'te"); yalın "dün" için "dün'e" der (doğrusu "düne"). |
| Yılı yalnız farklıysa yazan tarih ("18 Aralık", "18 Aralık 2025") | Çekirdekte yok. Açık talep: SNN-Abacus-Core #82. O gelene kadar Furkan-Ambalaj-Teklif'teki `datePhrase` örnek alınır. |

Yeni talep açılmadı: sahip onayladı (2027-01-02), ama ölçüm #82'nin aynı ihtiyacı 2026-12-02'den beri taşıdığını gösterdi.

Ses rehberi ve denetçi çekirdeğe girmez: çekirdek uygulama çalışırken yüklenen koddur ve §4.1 sınavına bağlıdır.

## Makine denetimi

Denetçi kaynak koddaki kullanıcı metnini tarar. Kanca (`hooks/guard-ui-text.js`) onu dört aşamada kullanır (sahip onayı, 2026-12-28):

| Aşama | Ne olur | Durdurur mu |
|---|---|---|
| Oturum ve alt ajan açılışı | Kısa kural hatırlatması, ilk satır yazılmadan | Hayır |
| Dosya yazılınca | Yeni metindeki bulgu için uyarı notu | Hayır |
| İş sonu (kapı) | Bu ajanın yazdığı yeni metinde kesin hata kaldıysa iş bitmez | **Evet** |
| Yeni metin listesi (`--new-texts`) | Eklenen kullanıcı metinleri tek listede; hatırlatma ajandan bunu ister | Hayır |

```bash
node quality/ui-text-scan.js <klasör>
node quality/ui-text-scan.js <klasör> --diff <ref>
node quality/ui-text-scan.js <klasör> --new-texts --diff <ref>
```

| Uyarı adı | Baktığı şey | Madde | Kapıda durdurur |
|---|---|---|---|
| `hitap` | Profildeki hitaba uymayan "sen" ya da "siz" | Proje profili | Evet (profilde karar varsa) |
| `sozluk` | Profilde "yazılmaz" denen ad | 9 | Evet |
| `uc-nokta`, `uzun-cizgi`, `cift-bosluk` | Yazım | 13 | Evet |
| `uzun-cumle` | 20 sözcüğü geçen cümle | 13 | Hayır |
| `teknik-sozcuk` | Bilgisayar sözü, arayüzde İngilizce sözcük | 2 | Hayır |
| `kacamak-hata` | "Beklenmeyen bir hata" deyip ne yapılacağını söylemeyen cümle | 5 | Hayır |
| `yuklemsiz` | Yüklemsiz biten cümle | 4 | Hayır |

- **İzin yorumu kapıyı açar.** Satıra ya da bir üstüne `ekran-dili-izin: <neden>` yazılır; nedensiz izin sayılmaz. İş sonunda yazılan izinler, yeni metin listesiyle birlikte sahibe söylenir.
- **Veritabanı göçündeki kullanıcı iletisi** yalnız yeni satırda denetlenir ve yalnız uyarı verir.
- **Taranmayan yerler elle denetlenir:** testler, `docs/`, `scripts/`, örnek veri ve toplu taramada göç dosyaları.

**Bilinen sınırlar:**

- Kabuk komutuyla (Bash) yazılan dosyayı kapı görmez.
- Ajan dosyaya ilk dokunmadan önce commit'siz duran satır da yeni sayılır.
- Kapı aynı bitişte ikinci kez durdurmaz; uyarı bırakır.
- Kendi denetçisi olan projede (`ownChecker`) aile uyarısı ve kapısı çalışmaz.
- **Makine anlamı ve tonu göremez.** Cümlenin anlaşılıp anlaşılmadığını, yetki ile arızanın karışıp karışmadığını, ekrandaki tekrarı insan ya da ajan okuyarak denetler.

**Ölçüm (2026-12-28, 15 projenin yerel kopyası):** toplam 673 uyarı. Furkan-Ambalaj-Teklif kendi denetçisini kullandığı için sayılmadı; SNN-Games-Bizim-Sube yerelde yok.

Durduran kurallar (son koşu; "—" = bildirilmedi):

| Uyarı | Bulgu | Okunan | Yanlış alarm | Belirsiz |
|---|---:|---:|---:|---:|
| `hitap` | 37 | 37 | 0 | 3 |
| `uc-nokta` | 236 | 60 | 0 | — |
| `uzun-cizgi` | 127 | 60 | 1 | 2 |
| `cift-bosluk`, `sozluk` | 0 | — | — | — |

`hitap` düzeltmeden önce 45 bulguda 8 yanlış alarm veriyordu. Kalan 37 bulgunun 30'u SNN-Games-Pulmaca `site/sss.html` dosyasındadır: sayfa "siz" der, profil "sen".

**Not (sahip, 2027-01-02):** bu sayfa "siz" kalır ve denetimden muaftır. Tablodaki sayılar karardan önceki ölçümdür; yeniden ölçülmedi.

Yalnız uyaran kurallar (bulgu sayısı 683'lük, okuma 681'lik önceki koşudan; kural başına en çok 15 bulgu okundu):

| Uyarı | Bulgu | Gerçek | Yanlış alarm | Belirsiz |
|---|---:|---:|---:|---:|
| `teknik-sozcuk` | 123 | 11 | 1 | 3 |
| `uzun-cumle` | 73 | 14 | 1 | 0 |
| `kacamak-hata` | 60 | 4 | 3 | 8 |
| `yuklemsiz` | 18 | 10 | 1 | 4 |

En zayıf uyarı `kacamak-hata`: metnin ekrana mı kayda mı gittiği tek satırdan her zaman anlaşılmıyor. Ölçüm sırasında hitabı kararsız dört projede `hitap` çalışmadı; 2027-01-02'den beri kararsız üç proje kaldı. Kaçırılan metinler ölçülmedi.

**Gerçek oturum denemesi (2026-12-28, geçici depo, Haiku):** beş kanca olayı da çalıştı; ayrı çalışma kopyasındaki alt ajan da bitişte durduruldu. Aynı iş (8 fatura iletisi) ikişer kez yazdırıldı. Kancasız iki denemede de "sunucu" ekrana girdi ve yetki iletisi ne yapılacağını söylemedi; kancalı iki denemede bunlar olmadı. Kancalı birinde "Beklenmeyen bir sorun oluştu" yine yazıldı. Örnek küçüktür, oran çıkarılamaz.

## Nasıl uygulanır

`ekran-dili` becerisi iki kipte çalışır: yeni ekran yazısı yazarken ve var olan projeyi toplu tararken. Toplu taramada metinler **sahip onayından sonra** değişir. Birleştirmeden önceki soru `kod-inceleme-kontrol-listesi.md` içindedir.

## Ölçülmedi

- Kuralların sahibin düzeltme sayısını azaltıp azaltmadığı.
- Kullanıcıların metinleri daha iyi anlayıp anlamadığı.
- Furkan dışındaki projelerde madde 3–13'ün karşılığı.
- Kapının gerçek işlerde kaç kez durdurduğu ve kaçının haksız olduğu.
- Hitap tablosundaki sayım kaba desenledir; cümleler tek tek okunmadı.
