# Kalite pilotu: kademe 3 için bağımsız kod denetimi

Tarih: 2026-12-06. Durum: **pilot başlamadı.** Pilot projesi: Gunum-Var. Kaynak: talep #221, sahip kararı (`GERI-BILDIRIM-KAYDI.md` en üst giriş).

Bu belge pilotu yürütecek projenin oturumu içindir. O oturum #221'i ve kararı bilmez; belge tek başına anlaşılır. Burada yeni kural yoktur: her madde talepten ya da sahibin kararından gelir. Standart metni yazılmadı; pilotun sayılarından sonra bu depoda yazılır.

## Ne ve neden

Kodu yazan müdür kendi işini de denetliyor. Bu yüzden yazanın kaçırdığı hatayı kimse görmüyor. Ölçüm (`docs/kacak-hata-olcumu.md`, 2026-12-06) birleşmiş değişikliklerin yaklaşık %3,5 ile %6,7'sinde sonradan düzeltilen bir hata buldu. Oran düşüktü, ama doğrulanan iki ağır vaka para ve ödeme verisindeydi: SNN-Abacus-Core #41→#45 (para girdisinde 1000 kat sapma, zarar çıkmadan yakalandı) ve Gunum-Var #181→#183 (ödeme ekranında iki yanlış kayıt canlıya düştü, 27 dakika sonra düzeltildi). Sahip bu yüzden bağımsız denetimi **yalnız kademe 3** için denemeye karar verdi (2026-12-06). Bu pilot o denemedir.

**Bilmediğimiz şey:** bağımsız bir gözün bu hataları yakalayıp yakalamayacağı. İki vaka için "sorabilirdi" demek çıkarımdır, denenmedi. Pilot bunu sayar.

## Süre

4 hafta. Başlangıç, pilot projesinin oturumunun bu belgeyi okuyup işe başladığı gündür. Pilot projesi o günü kendi defterine yazar ve #221'e yorumla bildirir. Pilot projesinin oturumu bu depoya yazmaz; aşağıdaki satırı SNN-Standartlar oturumu o bildirimden sonra doldurur. **Başlangıç: ____ (henüz yazılmadı). Bitiş: başlangıç + 28 gün.**

## Kademe 3 nedir

Talepteki tanım: para, yetki kuralı (RLS, yani veritabanında satır erişim kuralı), veritabanı göçü, canlı veri, geri alınamaz iş.

Kim denetler: **Kalite Müdürü** ve Genel Müdür'ün güvenlik incelemesi. Aşağıdaki "Genel Müdür'ün güvenlik incelemesi" bölümüne bak.

Kademe 0 (makine: CI, testler, anahtar taraması, mevcut kapılar) her değişiklikte zaten çalışır. Kademe 1 (metin, stil, belge, küçük düzeltme) ek denetim almaz.

### Kademe betiği

Hangi değişikliğin kademe 3 olduğuna **ajan karar vermez**. Küçük bir betik dosya yollarına bakar ve "kademe 3 mü?" sorusuna evet ya da hayır der.

- Betik pilot süresince **pilot projesinde** durur. Ortak depoya (SNN-Standartlar) girmez; bu da sahibin kararıdır.
- Betiği o projenin **Yazılım Müdürü** yazar.
- Yol listesi o projenin **gerçek klasörlerinden** çıkarılır. Bu belge yol uydurmaz. Talepteki `migrations/` ve `auth` yalnız örnektir; projede o adlar yoksa listeye girmez.
- Kademe 2 (mantık, yeni özellik) bu pilotun dışında olduğu için betiğin tek sorusu "kademe 3 mü?" olur.
- Betik mantık içerir. Kod standardı gereği küçük bir testi olur (`en-kucuk-tam-degisiklik-standardi.md`, madde 5).

## Kalite Müdürü

Kart adı `kalite-muduru` (`standartlar/ekip-duzeni-standardi.md`, ad tablosu; durumu "öneri"). Pilot süresince proje bu kartı kendi `.claude/agents/` klasöründe açar.

- **Taze açılır, `fork` olmaz.** (`fork`: ana oturumun bağlamını taşıyan kopya ajan; bağımsızlığı bozar.)
- **Yalnız üç şey görür:** değişiklik farkı (diff), görev cümlesi, kontrol listesi (`standartlar/kod-inceleme-kontrol-listesi.md`; projede canlı kopyadan okunur).
- **Yazanın notlarını ve gerekçesini görmez.** Bağımsızlığın özü budur.
- **Araç:** hazır `code-review` becerisi. Yeni araç yazılmaz. Seviye `medium` ya da `high`.
- **Model:** Sonnet · orta. Yetmezse pilot gösterir; o zaman sahibe sorulur (aşağıda "Pilotun sonunda").
- **En fazla 5 bulgu.** Her bulguda dosya, satır ve hatanın nasıl tetiklendiği yazılır. **Kanıtsız bulgu yazılmaz.**
- **Kodu düzeltmez.** Düzeltme Yazılım Müdürü'nündür.

## Kabul ölçütü koddan önce

Kademe 3 bir iş başlamadan önce Kalite Müdürü **3–5 satır** kabul ölçütü yazar ("şu girdide şu çıkmalı"). Yazılım Müdürü testini buna göre yazar. Yazan, testini kendi koduna göre kolaylaştıramaz.

Bu madde kademe 3 için kapsamdadır. Uygulanırken tıkanırsa pilot sonunda not edilir.

## Genel Müdür'ün güvenlik incelemesi

Kalite Müdürü bunun yerine geçmez; ikisi birlikte sürer. Güvenlik incelemesi alt ajana verilmez (`standartlar/alt-ajan-standardi.md`, Kural 8). Genel Müdür kendisi yapar.

## Kalite Müdürü itiraz ederse

Kademe 3'te son söz **sahibindir.** Genel Müdür itirazı sahibe taşır; kendisi karar vermez.

## Token

- Her denetim raporuna harcanan token yazılır.
- Hedef: denetim gideri, yazım giderinin en çok %20'si. **Bu bir varsayımdır;** pilot ölçer, kabul edilmiş bir sınır değildir.
- Aynı değişikliğin ikinci denetiminde yalnız **yeni fark** okunur. Denetçi depoyu baştan okumaz; gerekirse yalnız değişen fonksiyonun çağıranlarını arar.

## Tatbikat

4 hafta içinde **en az bir kez:** ayrı bir kopyada (örneğin ayrı bir dal) bilerek 3 hata eklenir, hata türleri kademe 3 sınıfından olur. Kalite Müdürü'ne yerleri söylenmez. Kaçını yakaladığı sayılır. Bu, yakalama oranının tek ölçüsüdür.

## Öğrenme döngüsü

- Bir hata sınıfı **ilk kez** yakalanınca: kontrol listesine **aday** olarak not edilir.
- **İkinci kez** yakalanınca: makine kapısına (kademe 0) **aday** olarak not edilir.
- Aday, karar değildir. Aile standardını değiştirmek bu depoya `standart-talep` ile gelir.

## Defter

Pilot projesi tek bir dosyada (yeri projeye bırakıldı) her **kademe 3 değişikliği** için bir satır tutar:

| Tarih | PR | Bulgu sayısı | Doğru bulgu | Yanlış alarm | Harcanan token (denetim) | Sonradan çıkan kaçak |
|---|---|---|---|---|---|---|

- "Doğru bulgu": dosya, satır ve tetiklenme kanıtıyla doğrulanan.
- "Yanlış alarm": kanıtı tutmayan ya da hata olmayan bulgu.
- "Sonradan çıkan kaçak": birleşmeden sonraki 14 gün içinde aynı değişikliğin kusuru olarak düzeltilen hata. 14 gün pilot bittikten sonra da dolmayabilir; o satırlar "henüz dolmadı" diye işaretlenir.
- Tatbikat ayrı satırlar olarak yazılır, gerçek değişikliklerle karışmaz.

## Pilotun sonunda: dört sayı

1. **Kaçak hata oranı:** kademe 3 değişikliklerinden birleşmeden sonra düzeltilen hata oranı.
2. **Yakalama oranı:** tatbikatta eklenen hatalardan yakalanan.
3. **Yanlış alarm oranı:** bulguların kaçı yanlış.
4. **PR başına token:** denetimin gideri; yazım giderine oranıyla.

### "Önce" sayısı

Karşılaştırma için bugünkü durum, `docs/kacak-hata-olcumu.md`'den (Gunum-Var):

- Birinci ölçüm (talep oturumu): 50 PR'dan 6 kusurlu PR (#157, #161, #174, #177, #181, #183), pencere 2026-09-17..11-19. Devralındı, doğrulanmadı; yalnız #181→#183 doğrulandı.
- İkinci ölçüm (Ölçüm Müdürü): 31 olgun kod PR'ında 0 kaçak, pencere 2026-09-19..12-05.
- **Pencere uyarısı:** altı kusurlu PR'ın hepsi 2026-09-17 ve 18'e sığıyor. Ortak tarih aralığında (09-19..11-19) iki ölçüm de kaçak bulmadı. Yani "önce" sayısı dönem seçimine çok duyarlı; pilot sonucunu bu sayıyla karşılaştırırken bunu yaz.
- Ek vaka: #190→#192 (bir kütüphane belirli bir çalışma ortamında sessizce başarısız oluyordu; yayından sonra canlıda ölçüldü). Birinci ölçüm onu başlıktaki bir etiket yüzünden eledi.
- **Ölçülmedi:** bu sayıların kademe 3'e düşen alt kümesi. Betik yazılınca aynı pencereye geriye dönük uygulanıp kademe 3 payda sayısı alınabilir. Yapılırsa deftere ve rapora yazılır; yapılmazsa "ölçülmedi" yazılır.

## Sonuç nereye gelir

#221'e: issue yorumu ya da `standart-talep` becerisi. İçinde dört sayı, defter özeti ve "önce" sayısıyla karşılaştırma olur. Standart metni bu sayılarla bu depoda yazılır. Pilot projesi standart metnini kendisi yazmaz. Talebin kuralı: sayılar iyiyse standart yazılır ve Kalite Müdürü'nün durumu "öneri"den "kullanımda"ya geçer; sayılar kötüyse yazılmaz.

## Kapsam dışı

Sahip kararıyla bu pilotta **yok:**

- Kademe 2 (mantık, yeni özellik) için ajan denetimi.
- Haftalık rastgele denetim (kademe 1'den iki değişiklik).

Pilot sayılarına göre yeniden bakılır. İsteyen, kademe 3 dışından kaçak gösteren bir sayıyla #221'e yeni olgu olarak gelir.

## Kademe 3 değişikliği az çıkarsa

4 haftada hiç ya da çok az kademe 3 değişikliği çıkabilir. O zaman sayı **uydurulmaz.** Defterdeki satır sayısı rapora olduğu gibi yazılır, rapor "sayı yetersiz" der ve sahibe sorulur. "Az"ın kaç olduğu önceden belirlenmedi; bu da sahibe bırakılır. Az örnekten oran hesaplanıp yorumlanmaz.

## İlk adımlar (pilot oturumu için)

1. Bu belgeyi oku.
2. Yazılım Müdürü projenin gerçek klasörlerinden kademe 3 yol listesini çıkarır ve betiği yazar.
3. Kalite Müdürü kartı (`kalite-muduru`) açılır.
4. Defter dosyası açılır ve başlangıç tarihi deftere yazılır; tarih #221'e yorumla bildirilir (bu belgedeki "Başlangıç" satırını SNN-Standartlar oturumu doldurur).
5. İlk kademe 3 işinde kabul ölçütü koddan önce yazılır.

## Ölçülmeyenler

Yakalama oranı, yanlış alarm oranı, PR başına token ve yeni düzenin etkisi bugün **ölçülmedi.** Pilotun amacı bunları ilk kez ölçmektir.
