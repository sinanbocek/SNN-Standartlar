# Alt Ajan Standardı — model ve düşünme seviyesi seçimi, ücretli üretim aracı (tüm projeler)

Bu standart, bir ajanın yardımcı ajan (Claude Code `Agent` aracıyla açılan alt ajan) açarken **hangi modeli ve hangi düşünme seviyesini** seçeceğini düzenler. Düşünme seviyesi (effort): modelin bir işe ne kadar düşünme harcayacağını belirleyen ayar; düşük, orta, yüksek.

## Neden (vaka, 2026-10-09)

SNN-Games-Pulmaca'nın 6 açık kaydı için teşhis ajanları açıldı. Model seçimi tahmine dayandı, düşünme seviyesi hiç verilmedi. Var olan tek düzen Pulmaca'ya özel bir bellek notuydu (2026-10-08, "kodlama Haiku/Sonnet ajana"); başka projeler bunu miras almıyordu. Proje sahibi kuralı tüm projeler için istedi (SNN-Standartlar #121).

Claude Code'un ajan aracı düşünme seviyesini yalnız kullanıcı ya da CLAUDE.md gibi bir talimat açıkça isterse ayarlar. Bu yüzden kural proje belleğine değil, her oturumda okunan kullanıcı talimatına (`~/.claude/CLAUDE.md`) girer. Dağıtım yolu iletişim standardıyla aynıdır.

## Kaynaklar (okundu, 2026-10-09)

platform.claude.com: model seçimi, model tablosu, fiyatlandırma, maliyet-zekâ dengesi, Haiku 5.5 ve Sonnet 5.5 geçiş rehberleri. Fiyatlar SNN-Standartlar'da 2026-10-09'da resmi model tablosuyla ikinci kez doğrulandı.

| Model | Girdi / çıktı (1M parça) | Varsayılan seviye |
|---|---|---|
| Haiku 5.5 | 0,10 / 0,50 $ · istek 100 bin parçayı aşarsa 0,50 / 2,50 $ | orta |
| Sonnet 5.5 | 2 / 10 $ | yüksek |
| Opus 5.5 | 4 / 20 $ | orta |
| Fable 5.1 | 10 / 50 $ | — |

Belgeden alınan üç bulgu:

- Haiku "alt ajan görevleri" için önerilir.
- Birbirine bağlı işi parçalara bölmek tek modelden pahalıdır; ucuz yürütücü takıldığında yardım istemez (198 soruda 0 çağrı).
- Haiku 5.5 ve Sonnet 5.5 güvenlik sınıflandırıcısıyla isteği reddedebilir; Haiku'da sunucu tarafı yedek model yoktur.

Belgenin uyarısı: basamaklı model düzeni kurmadan önce en güçlü modeli düşük seviyede dene; maliyeti istek başına değil, **tamamlanan iş başına** ölç. Aşağıdaki ölçümde Opus ve Fable düşük seviyede denenmedi; Fable alt ajanda zaten kullanılmaz (Sonnet'in 5 katı fiyat).

## İlk ölçüm (20 ajan, 2026-10-09)

Cevap anahtarı önceden yazıldı; iddialar elle doğrulandı. **Sınır:** ayar başına 1–2 deneme; aynı ayarın iki denemesi arasında 2 puana kadar fark var. Tablo yön gösterir, kesin sıralama değildir. Yeniden ölçüm yapılırsa bu bölüm güncellenir.

**Tur 1 — salt okuma**

| Görev | Ayar | Doğruluk | Parça | Süre |
|---|---|---|---|---|
| Basit (5 soru: say, bul, satır) | Haiku · düşük | 5/5 | 60 bin | 17 sn |
| | Haiku · orta | 5/5 | 70 bin | 20 sn |
| | Sonnet · orta | 5/5 | 56 bin | 23 sn |
| Çok dosyalı teşhis (7 olgu) | Haiku · orta | 7/7 | 111 bin | 109 sn |
| | Haiku · yüksek | 7/7 | 129 bin | 138 sn |
| | Sonnet · orta | 6,5/7 | 68 bin | 45 sn |
| | Sonnet · yüksek | 7/7 | 80 bin | 62 sn |

**Tur 2 — her ayar 2 kez**

| Görev | Ayar | Puanlar | Not |
|---|---|---|---|
| İçerik kararı (25 kelime, 4+ yaş) | Haiku · orta | 22,5 / 23 | İki denemede de gerçek kelimeye "sözcük değil" dedi; anlam uydurdu |
| | Sonnet · orta | 21,5 / 23,5 | Bir denemede anlam uydurup kelimeyi silmek istedi |
| | Sonnet · yüksek | 23,5 / 24 | Ciddi hata yok |
| Kod düzeltme (7 ölçüt) | Haiku · orta | 6 / 7 | Bir deneme dış sözleşme testini zayıflattı |
| | Sonnet · orta | 7 / 7 | Kusursuz |
| | Sonnet · yüksek | 7 / 6 | Bir deneme kapsam dışı dosyayı değiştirdi, satır sonlarını bozdu |

- Her ajanın sabit açılış maliyeti yaklaşık 50 bin parça (tek araç çağrısıyla biten görevler 49–55 bin).
- 20 ajanın hiçbiri test sonucu uydurmadı.
- Haiku teşhis ajanları toplamda 111–129 bin parçaya ulaştı. Alt ajan her araç çağrısında bağlamını yeniden gönderir; bu ajanlar 100 bin parçalık fiyat eşiğini büyük ihtimalle aştı. Kural 9 bu yüzden "tek seferde okuma" değil, "ajanın toplam bağlamı" üzerinden yazıldı.

**Ölçülmeyenler:** aynı anda çalışacak ajan sayısı için bir ölçüm yoktur; Kural 10'daki sınır varsayımdır. Proje sahibinin aboneliği parça başı mı ücretlendiriyor, ölçülmedi; abonelikte fiyat farkı kullanım hakkına dönüşür, yön değişmez.

## Kurallar

Aşağıdaki işaretli bölüm, `setup/setup-machine.js` tarafından her makinede `~/.claude/CLAUDE.md` dosyasına kopyalanır. Claude Code bu dosyayı her projede, her oturumda okur. Bölüm iki başlık taşır: "Alt ajan açarken" (model ve seviye) ve "Ücretli üretim aracı" (aşağıda). Bölümü değiştirirsen makinede `node setup/setup-machine.js --uygula` çalıştır.

İşaretli bölümlerde kelime bütçesi: toplam 1228, sınır 1250, yani 22 kelime pay (`setup/test/setup-machine.test.js`). 2026-12-06'a kadar toplam 1199, sınır 1200 idi. 2026-11-16'da "Ücretli üretim aracı" eklenirken bu bölümde dört cümle çıkarıldı (aynı gün sahip düzeltmesinde birkaç kelime daha: "açıkça" iki yerde, "bu kuralla", "çalışma" ve "birbirine"; anlam değişmedi); gerekçeleri bu dosyanın gövdesinde duruyor: Kural 3'ün açılış maliyeti ("Kaynaklar" altında ve ilk ölçümde), Kural 8'in güvenlik filtresi gerekçesi (Haiku ve Sonnet bulgusu), Kural 9'un fiyat ve bağlam gerekçesi (fiyat tablosu ve ilk ölçümün son maddesi), Kural 11'in bekçi cümlesi (aşağıdaki vaka). Sonraki ekleme için sınır sahibin kararıdır. **2026-12-06'da sahip "Ev kâğıdına tek satır" dedi (#221):** Kural 12 eklendi, toplam 1199'dan 1228 kelimeye çıktı, bölüm 284'ten 313'e. Hiçbir mevcut satır kısaltılmadı. Yazılım Müdürü test sınırını 1200'den 1250'ye yükseltti; yeni sınırı Genel Müdür seçti ve sahibe bildirdi, sahip ayrıca sayı söylemedi.

<!-- kullanici-talimati:basla -->
# Alt ajan açarken

Bu kurallar SNN aile standardıdır (`SNN-Standartlar/standartlar/alt-ajan-standardi.md`). Proje sahibi 2026-10-09'da düşünme seviyesi ayarına kalıcı izin verdi.

| İş | Model · seviye |
|---|---|
| Bul, say, listele, durum kontrolü | Haiku · düşük |
| Salt okuma teşhis, çok dosyalı kod izleme | Haiku · orta |
| Süre önemliyse teşhis | Sonnet · orta |
| Kod yazma, düzeltme, test yazma | Sonnet · orta |
| Dil, içerik, uygunluk kararı (silme ya da değiştirme doğuran) | Sonnet · yüksek |
| Sonnet iki kez başarısız olursa | Opus · orta (seyrek) |

1. Fable ve Haiku · yüksek alt ajanda kullanılmaz.
2. Her ajan çağrısında ve raporunda model ve seviye yazılır.
3. Küçük iş ajansız yapılır.
4. Sıralı, bağlı iş bölünmez.
5. Ajan "takılırsan sor" diye yükseltilmez; yetersiz raporu koordinatör bir üst ayarla yaptırır.
6. Ajan raporundaki kritik iddiayı (satır numarası, test sonucu) koordinatör kendisi doğrular.
7. Kod ajanına dokunabileceği dosyalar yazılır. Yazan ajanlar ayrı kopyada çalışır.
8. Güvenlik incelemesi alt ajana verilmez.
9. Toplam bağlamı 100 bin parçayı geçecek iş Haiku'ya verilmez.
10. Aynı anda en fazla 6–8 ajan çalışır (varsayım).
11. Kod ajanının talimatına şu satır yazılır: "Tanımlayıcılar İngilizce; yorum ve kullanıcı metni Türkçe (kod-dili-standardi.md)."
12. Genel Müdür düzenli projede en riskli değişiklikleri (kademe 3: para, yetki kuralı, veritabanı göçü, canlı veri, geri alınamaz iş) kodu yazan denetlemez; taze açılan Kalite Müdürü denetler (bagimsiz-kod-denetimi-standardi.md).

# Ücretli üretim aracı

Kredi ya da para harcayan üretim aracında (Higgsfield, Gemini API) yetki koordinatördedir: sahip bütçe verir ya da işe izin verir (üretim, model, tahmini maliyet yazılarak). Okuma araçları serbesttir.
1. Alt ajan çağırabilir; talimatına bütçe ya da onaylı iş ve aşma yasağı yazılır.
2. Bütçe aşılacaksa alt ajan durur; koordinatör sahipten yeni izin alır.
3. Gözetimsiz çalışmada (gece görevi, zamanlanmış görev) harcama yapılmaz.
<!-- kullanici-talimati:bitir -->

**Kural 12'nin vakası (2026-12-06, #221):** kodu yazan müdür kendi işini de denetliyordu. Para girdisi (SNN-Abacus-Core #41→#45) ve ödeme ekranı (Gunum-Var #181→#183) kusurları birleşmeden sonra düzeltildi. Ölçüm, sınırlar ve sahibin istisnası (pilot yapılmadı, yakalama, yanlış alarm ve token ölçülmeden kural oldu): `bagimsiz-kod-denetimi-standardi.md`. Kural 8 geçerli kalır: güvenlik incelemesi Genel Müdür'ündür, Kalite Müdürü onun yerine geçmez.

**Kural 11'in vakası (2026-10-14, #146):** SNN-ihale-ozeti'de kod dili kuralı 2026-10-12'de yazıldı. Sonraki iki günde eklenen satırlarda 162 Türkçe tanımlayıcı vardı. Kodun çoğunu alt ajanlar yazdı (32 çalışma kopyası). Yazma anı bekçisi her seferinde uyardı; hiçbir ajanı durdurmadı.

## Ücretli üretim aracı (#204, 2026-11-16)

Kural işaretli bölümdedir. Buradaki ayrıntı gövdede kalır, her oturumda okunmaz.

**Vaka (onaysız harcama vakası yok).** Haftalık bellek derleme görevi (2026-11-16) aynı sınırı üç projenin bellek notunda ayrı ayrı buldu; üçü de sahibin önceden koyduğu sınırdır, çiğnenmiş bir kural değildir:

| Proje | Not | Tarih | Notun söylediği |
|---|---|---|---|
| SNN-Games-Umi | `yumurcak-proje-durumu.md` | 2026-09-30 | Higgsfield'da her üretimden önce maliyet sorgusu ve onay |
| EGO-Gayrimenkul | `gorsel-uretim-oncelik.md` | 2026-11-06 | Higgsfield ve Gemini API: iki yolda da harcama öncesi sahibe sorulur |
| SNN-Destek-Gundemi | `higgsfield-kredi-onayi.md` | 2026-11-12 | Kesin onay olmadan kredi kullanılmaz; okuma araçları serbest; alt ajana bu araçlar verilmez (bu madde sahip düzeltmesiyle değişti, aşağıda) |

Akraba notlar (aynı yön, sayıma katılmadı): SNN-Destek-Gundemi `meta-baglayicilari.md` (2026-11-12) ve `gece-gorevi-kurallari.md` (2026-11-11). Notlar bu depoda açılıp okunmadı; tablo #204'ün aktardığı biçimdir.

**Neden bu standartta.** Önceki yazılı kural yalnız `ekip-duzeni-standardi.md` içindeki bağımsız birim sınırıdır. Üç proje aynı kuralı sahipten ayrı ayrı öğrendi. Harcanan kredi geri alınmaz; bu yüzden vaka çiğnenmeden de kural yazıldı. Ev kâğıdına girer, çünkü kural tek oturumlu projeleri de kapsar.

**Kapsam.** Üretim aracı: görsel, video, ses üretimi ve ücretli API (örnek: Higgsfield, Gemini API). Reklam bütçesi, bulut kaynağı açma gibi başka harcama türleri bu kuralın konusu değildir; üretim araçlarının dışında vaka gelirse ayrı talep olur.

**Yetki ve alt ajan (sahip düzeltmesi, 2026-11-16).** İlk yazım (#206) "alt ajan bu araçları çağırmaz; talimata yasak yazılır" diyordu; talep de "alt ajana verilmez" demişti. Sahip bunu düzeltti: "Alt ajan bu aracı çağırabilir. Ancak kullanılacak kredi miktarı Genel Müdür'e sahip tarafından verilir ya da izin alınır, ardından işi yine alt ajan yapar." Eski karar yanlış anlaşılmadı; sahip kuralı bu modele çevirdi. Model: harcama yetkisi koordinatördedir (Genel Müdür ya da ana oturum). Sahip iki yoldan birini verir: bir kredi bütçesi, ya da tek iş için izin (üretim, model, tahmini maliyet yazılarak). Koordinatör alt ajanın talimatına bütçeyi (ya da onaylanan işi) ve "aşma" yasağını yazar. Bütçe aşılacaksa alt ajan durur, koordinatör sahipten yeni izin alır. Okuma araçları (bakiye, fiyat, model listesi) alt ajana da serbesttir; aşma kontrolü bunlarla yapılır. Bu ortamda ajan kartları "tüm araçlar" tanımlı ve 2026-11-16'da bir müdür ajanının listesinde Higgsfield üretim araçları vardı; yani sınır araç tarafında değil talimattadır. Araç tarafında bütçe sayacı olup olmadığı ve alt ajanın bütçeyi gerçekten saydığı ölçülmedi.

**Gözetimsiz çalışma (değişmedi).** Gece görevinde ve zamanlanmış görevde onay verecek kimse yoktur; kural bu durumda "onay alınamaz, harcama yapılmaz" demektir. Bu kural önceden verilmiş bütçeyi de kapsar: gözetimsiz çalışmada bütçe kullanılmaz.

## Nasıl ölçülür

Kural 1 ve 2 makineyle görülebilir: ajan aracı çağrısında model ve seviye alanı var mı, Fable ya da Haiku · yüksek seçilmiş mi, makine görür. Bekçi `hooks/guard-agent.js` (kural `quality/agent-call.js`, kayıt `quality/data/gates.json` → `alt-ajan-cagrisi`). **Uyarı kipindedir**, engellemez: eksikse çağrı sürer, uyarı ajanın bağlamına düşer. "fork" tipi muaftır; üst oturumun modelini kasıtla miras alır.

Gerçek veri (bu makine, 2026-09-01 sonrası oturum kayıtları, 2026-10-09'da sayıldı): 522 ajan çağrısının 347'si modelsiz, 497'si seviyesizdi. Bekçi o gün olsaydı 497 çağrıda uyarırdı; bunların hiçbiri yanlış alarm değildir, çünkü kural o gün yoktu. Kural sonrası yanlış alarm sayısı bir hafta izlenir; sıfırsa engele çevrilmesi tartışılır.

Ücretli üretim aracı kuralı makineyle zorlanmaz: araç adlarını bilen bir bekçi yok, onayın alınıp alınmadığını makine göremez. Etkisi ölçülmedi. Bekçi yazmak gerekirse Yazılım Müdürü'nün işi olur ve ancak onaysız harcama vakası görülürse (gerçek vaka şartı, `olcum-standardi.md`).

Tablonun kendisi makineyle zorlanamaz: bir işin "teşhis" mi "kod yazma" mı olduğunu makine bilemez. Etkisi şöyle ölçülür:

| Ölçü | Araç | Hedef |
|---|---|---|
| Model ve seviye verilmeden açılan ajan | `session-digest.js` (alt ajan kayıtları `--dosya` ile) | Sıfıra inmeli |
| Yetersiz raporla yeniden açılan ajan | Oturum kaydı, elle | Azalmalı |

## Dağıtım

İletişim standardıyla aynı yol: `setup-machine.js` iki standardın işaretli bölümünü art arda `~/.claude/CLAUDE.md` dosyasına yazar. Dosya proje sahibinin kendi dosyasıysa dokunulmaz (`iletisim-standardi.md`, Dağıtım tablosu).

**İlgili:** Ana oturumun Genel Müdür, işi yapan ajanların müdür olduğu proje düzeni `ekip-duzeni-standardi.md` dosyasındadır; bu standart o düzende her müdür çağrısına uygulanır.
