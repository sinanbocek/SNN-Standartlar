# Bağımsız Kod Denetimi Standardı (kademe 3, Genel Müdür düzenli projeler)

Bu standart, kodu yazan müdürün kendi işini de denetlemesi sorununu **yalnız en ağır değişiklikler için** çözer: para, yetki kuralı, veritabanı göçü, canlı veri ve geri alınamaz iş. Bu değişikliklere "kademe 3" denir. Kademe: değişikliğin riskine göre denetimin ağırlığı. Kademe 3'te kodu yazandan **bağımsız** bir müdür, Kalite Müdürü, değişikliği denetler.

Kuralı ve ölçümü burada oku. Kontrol listesinin kendisi `kod-inceleme-kontrol-listesi.md`'dedir. Müdür adı ve görev kartı `ekip-duzeni-standardi.md` ad tablosundadır. Güvenlik incelemesi alt ajana verilmez (`alt-ajan-standardi.md` Kural 8).

## Neden (talep #221, 2026-12-06)

Sahip, Genel Müdür düzenini bir ekip modeliyle karşılaştırırken bir boşluk gördü: kodu yazan, kendi işini de denetliyor. Talep **bir kırılmadan doğmadı;** "gerçek olay" şartı açılışta boştu ve ilk istediği şey kural değil ölçümdü ("önce ölç, sonra dene, sonra yaz"). Ölçüm yapıldı, iki tarihli vaka bulundu.

**Bilinçli istisna (sahip kararı, 2026-12-06):** talep "dene" adımını da istiyordu (4 haftalık pilot). Sahip pilotu iptal etti: "pilot yapmaya gerek yok. sen bu işi standartlaera yaz" (sohbet, birebir). Bu, talebin kendi sırasının sahip tarafından bilinçli atlanmasıdır; `en-kucuk-tam-degisiklik-standardi.md` başındaki istisna gibi **emsal değildir.** Aşağıdaki kurallar bu yüzden **yakalama oranı, yanlış alarm oranı ve token gideri ölçülmeden** kuraldır. Bu üçü aşağıda "Ölçülmedi" altında tek tek yazılıdır.

### İki ağır vaka

Kaynak: `docs/kacak-hata-olcumu.md` (uzaktan `gh pr view` ve `gh pr diff` ile okundu).

- **SNN-Abacus-Core #41 → #45 (2026-09-19):** para girdisi biçimlendiricisi, karışık biçimli girdide 1000 kat sapma. Düzeltme 44 dakika sonra birleşti. Zarar çıkmadı: tüketici proje seçeneği açmadan kendi testiyle yakaladı. #41'in 22 testinden hiçbiri karışık biçimi denemiyordu.
- **Gunum-Var #181 → #183 (2026-09-18):** ödeme ekranında bir işaretleme düğmesi yanlış kayda bağlanmıştı; canlıda iki yanlış ödeme kaydı oluştu. Düzeltme 27 dakika sonra birleşti; iki kayıt sahip onayıyla silindi. #181'in kendi testleri yanlış modeli doğruluyordu. (Depo gizli; yalnız PR numarası ve bu cümle.)

### Ölçüm ve sınırları

İki bağımsız ölçüm var; ikisi de **vekil ölçüdür** (gerçek kaçağın alt sınırına yakın, kesin değil). Kaçak hata: birleşen bir değişikliğin kusuru, birleşmeden sonra başka bir değişiklikle düzeltilmişse.

| Ölçüm | Kapsam | Kaçak taşıyan PR |
|---|---|---|
| İkinci (Ölçüm Müdürü) | 4 depo, 86 olgun kod PR'ı | 3 (%3,5); Pulmaca ek pencereyle 121 PR'dan 5 (%4,1) |
| Birinci (talep oturumu) | 20 depo, 541 taban PR | 36 (%6,7); **devralındı, doğrulanmadı** (yalnız 9 kusurlu PR uzaktan doğrulandı) |

- Oran dönem seçimine çok duyarlı: kaçaklar kümeleniyor (Gunum-Var'ın altısı iki güne sığıyor).
- Oran düşük, ama doğrulanan iki ağır vaka para ve ödeme verisindeydi. Kapsamın yalnız kademe 3 olmasının dayanağı budur (sahip kararı, "Yalnız kademe 3").
- Bu iki vaka kaçak hatayı kanıtlar, **bağımsız gözün yakalayacağını kanıtlamaz.** "Bağımsız okuyucu sorabilirdi" çıkarımdır, denenmedi.
- İkinci ölçümün dört kaçağının hiçbirini o gün makine yakalamadı. Belge her biri için yakalayabilecek bir test ya da kapı türü yazıyor (çıkarım, denenmedi). Yani aynı hataları makine kapısı daha ucuza yakalayabilir; ikisi karşılaştırılmadı. Bu yüzden aşağıdaki "Öğrenme döngüsü" vardır.
- Birinci ölçümde kaçak düzeltmelerin 17/40'ını sahip bulmuş (devralındı): bugün fiilî son denetçi sahiptir.

## Kime uygulanır

**Genel Müdür düzeni olan projeler** (`ekip/genel-mudur.md` var). Kalite Müdürü bir müdür kartıdır; kart yoksa kural işlemez. 2026-12-06'da 19 aile projesinden 10'unda `ekip/genel-mudur.md` var, Kalite Müdürü kartı 19 projenin 19'unda yok (`quality/remote-read.js`; yalnız kart adına bakıldı).

**Düzeni olmayan proje:** bu standart onlara iş düşürmez. Kademe 3 işlerini nasıl denetleyecekleri **kapsam dışıdır ve ölçülmedi;** kural icat edilmedi.

Kademe 3 yolu projede hiç karşılık bulmuyorsa (para, yetki kuralı, göç, canlı veri yok) Kalite Müdürü açmak gerekmez.

## Kademeler

| Kademe | Ne | Ek denetim |
|---|---|---|
| 0 | Her değişiklik | Makine: CI, testler, anahtar taraması, mevcut kapılar |
| 1 | Metin, stil, belge, küçük düzeltme | Yok |
| 2 | Mantık: dal, döngü, ayrıştırıcı, yeni özellik | **Bu standart ajan denetimi getirmez** (sahip kararı) |
| 3 | Para, yetki kuralı (RLS: veritabanında satır erişim kuralı), veritabanı göçü, canlı veri, geri alınamaz iş | **Kalite Müdürü**, ayrıca Genel Müdür'ün güvenlik incelemesi |

Kapsam dışı (sahip kararı): kademe 2 için ajan denetimi; kademe 1'den haftalık rastgele denetim. İkisine, kademe 3 dışından kaçak gösteren yeni bir olguyla yeniden bakılır.

### Kademeyi kim belirler

**Ajan yargısı değil, dosya yolu belirler.** Değişen dosyalardan biri projenin kademe 3 yol listesine uyuyorsa değişiklik kademe 3'tür. Talepteki örnek: `migrations/` ya da `auth` değiştiyse kademe 3. Bu iki ad **yalnız örnektir;** her projenin klasörleri farklıdır.

- **Yol listesi projeye özgüdür ve projede durur.** Ortak betik bu standartla **yazılmadı** ve standart ortak betik vaat etmez.
- **Yer ve sahip (Genel Müdür yorumu; sahip ayrıca karar vermedi):** liste projenin kendi `ekip/` klasöründe tek kısa dosyadır. Genel Müdür tutar. Yol listesini projenin gerçek klasörlerinden çıkarmak için Yazılım Müdürü'nden yardım ister. Betik şart değildir; Genel Müdür değişen dosya listesini (`git diff --name-only`) listeyle karşılaştırır. Proje isterse bunu küçük bir betiğe çevirir; bu proje içi iştir.
- **Bilinen sınır:** yol listesi, para ya da yetki mantığı taşıyan sıradan bir dosyayı kaçırabilir. Listenin yukarıdaki iki vakayı kademe 3'e düşürüp düşürmeyeceği ölçülmedi (belge #181 için yetki kuralı ve göç içerdiğini, #41 için "para yolunu kademe 3 sayarsa kademe 3" olduğunu yazıyor).

## Kalite Müdürü

Kart adı `kalite-muduru` (`ekip-duzeni-standardi.md`). Kademe 3 değişiklikte:

- **Taze açılır, `fork` olmaz.** (`fork`: ana oturumun bağlamını taşıyan kopya ajan; bağımsızlığı bozar.)
- **Yalnız üç şey görür:** değişiklik farkı (diff), görev cümlesi, kontrol listesi (`kod-inceleme-kontrol-listesi.md`). Kodu yazan müdürün notlarını ve gerekçesini **görmez.** Bağımsızlığın özü budur; ilke `ekip-duzeni-standardi.md` "Bağımsız birimler" ile aynıdır.
- **Araç:** hazır `code-review` becerisi. Yeni araç yazılmaz. Seviye `medium` ya da `high`.
- **Model:** Sonnet · orta (sahip kararı; sahip "yetmezse pilot gösterir" demişti). Pilot yapılmadığı için yetip yetmediği ilk tatbikatta ve ilk denetim raporlarında görülür; "Geri bakış" bölümü.
- **En fazla 5 bulgu.** Her bulguda **dosya, satır ve hatanın nasıl tetiklendiği** yazılır. **Kanıtsız bulgu yazılmaz.**
- **Kodu düzeltmez.** Düzeltme kodu yazan müdürün işidir.
- Raporu Genel Müdür'e verir (`alt-ajan-standardi.md` Kural 2: model ve seviye raporda yazılır).

## Kabul ölçütü koddan önce

Kademe 3 bir iş başlamadan önce Kalite Müdürü **3–5 satır** kabul ölçütü yazar ("şu girdide şu çıkmalı"). Kodu yazan müdür testini buna göre yazar. Yazan, testini kendi koduna göre kolaylaştıramaz.

*Durum:* bu madde, tatbikat, öğrenme döngüsü ve token satırı sahibe gösterildi, itiraz gelmedi; sahip ayrıca "evet" demedi. "Sahip onayladı" diye okunmaz.

## Genel Müdür'ün güvenlik incelemesi

Kalite Müdürü bunun yerine geçmez; ikisi birlikte sürer. Güvenlik incelemesi alt ajana verilmez; Genel Müdür kendisi yapar (`alt-ajan-standardi.md` Kural 8).

## İtirazda son söz

Kalite Müdürü bir değişikliğe itiraz eder, Genel Müdür katılmazsa **kademe 3'te son söz sahibindir.** Genel Müdür itirazı sahibe taşır; kendisi karar vermez.

## Token

- Her denetim raporuna harcanan token yazılır.
- Hedef: denetim gideri, yazım giderinin en çok %20'si. **Bu bir varsayımdır,** hiç ölçülmedi; kabul edilmiş sınır değildir.
- Aynı değişikliğin ikinci denetiminde yalnız **yeni fark** okunur. Denetçi depoyu baştan okumaz; gerekirse yalnız değişen fonksiyonun çağıranlarını arar.

## Tatbikat

Ayda bir: ayrı bir kopyada (örneğin ayrı bir dalda) bilerek **3 hata** eklenir; hata türleri kademe 3 sınıfındandır. Kalite Müdürü'nün kaçını yakaladığı sayılır. Hataların yeri denetçiye söylenmez. Bu, yakalama oranının tek ölçüsüdür.

## Öğrenme döngüsü

- Bir hata sınıfı **ilk kez** yakalanınca kontrol listesine **aday** olarak not edilir.
- **İkinci kez** yakalanınca makine kapısına (kademe 0) **aday** olarak not edilir.
- Aday, karar değildir. Aile standardını ya da kontrol listesini değiştirmek bu depoya `standart-talep` ile gelir. Amaç, ajan denetiminin zamanla makineye kayması ve token giderinin düşmesidir.

## Nasıl ölçülür

**Ölçülmedi.** Kural ölçülmeden yazıldı (sahip kararı, yukarıda). Aşağıdakiler bugün bilinmiyor:

- **Yakalama oranı:** bağımsız bir gözün bu kaçakları yakalayıp yakalamayacağı. Birinci ölçümde "bağımsız göz yakalar mıydı" 5 evet / 24 belki / 11 hayır, ama bu ajan tahminidir. Tatbikat bu sayıyı ilk kez üretir.
- **Yanlış alarm oranı:** hiç denetçi koşmadı.
- **Token gideri:** hem yazım hem denetim gideri sayılmadı.
- **Yeni düzenin etkisi:** düzen yok; `docs/kacak-hata-olcumu.md` bugünkü durumun ölçüsüdür.
- **Kodu yazanın kendi işini gerçekten kendisinin denetleyip denetlemediği:** kimin neyi uyguladığı PR'lardan sayılmadı.
- Kalite işinin başka adla yapılıp yapılmadığı; 14 günden sonra bulunan düzeltmeler; belge PR'larındaki kusurlar.

### Geri bakış

Standart yeniden okunur: **ilk tatbikatın sonucu ve ilk denetim raporlarındaki sayılar** (yakalama, yanlış alarm, token) gelince. Tarih verilmedi; tetikleyici sayıların gelmesidir. Yakalama oranı çok düşük ya da yanlış alarm çok yüksek çıkarsa kural gözden geçirilir; o zaman neyin "çok" olduğu da sayılarla belirlenir.

## Dağıtım: kural projelere nasıl ulaşır

- **Ev kâğıdına (`~/.claude/CLAUDE.md`) tek satır girdi** (sahip kararı, 2026-12-06, sohbet, birebir: "Ev kâğıdına tek satır"). Satır `alt-ajan-standardi.md` işaretli bölümünün 12. maddesidir ("Alt ajan açarken"); Genel Müdür düzenli projede kademe 3 değişikliğini kodu yazanın denetlemediğini, taze açılan Kalite Müdürü'nün denetlediğini ve bu standardın adını taşır. Yer seçimi: kural, koordinatörün alt ajan açma kararıdır (Kalite Müdürü taze açılır, Sonnet · orta) ve aynı bölümün 8. maddesiyle (güvenlik incelemesi alt ajana verilmez) yan yana durur.
- **Bedeli:** ev kâğıdı kelime toplamı 1199'dan 1228'e çıktı; eski test sınırı (1200) aşıldı. Yazılım Müdürü sınırı 1250'ye yükseltti (22 kelime pay). Yeni sınırı Genel Müdür seçti ve sahibe bildirdi; sahip ayrıca sayı söylemedi.
- **Makinede `node setup/setup-machine.js --uygula` gerekir.** Çalıştırılana kadar kural o makinedeki oturumlara ulaşmaz; çalıştırıldıktan sonra açılan her oturum satırı görür.
- **Satır yalnız kuralı duyurur; projenin kendi işleri kalır.** Her Genel Müdür düzenli proje kademe 3 yol listesini ve Kalite Müdürü kartını kendi oturumunda yazar (bu depo başka projeye yazmaz). Satır bunu kendiliğinden yaptırmaz.
- Dosyanın kendisi ayrıca canlı kopyaya (`~/.claude/standartlar-canli`) iner.
- Bu standart kapı, betik ya da beceri getirmez.
