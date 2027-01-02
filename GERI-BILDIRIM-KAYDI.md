# Geri Bildirim Kaydı

> **TALEP GÖNDERMEDEN ÖNCE BU DOSYAYA BAKIN.**
>
> Buradaki her satır, bir tüketici projeden gelmiş bir talebin ve o talebe verilmiş kararın
> kaydıdır. Aradığınız şey **REDDEDİLDİ** olarak burada duruyorsa gerekçesini okuyun: aynı
> talebi yeniden göndermeniz gerekmez. Gerekçeyi değiştiren **yeni bir olgu** varsa (ikinci bir
> proje, ikinci bir ekran, değişmiş bir kısıt) o olguyu göstererek yeniden başvurabilirsiniz.

Bu dosya kararların **tek kaydıdır**. `standartlar/` altındaki belgeler kuralın **ne** olduğunu
anlatır; bu dosya **neden ve kimin isteğiyle** öyle olduğunu anlatır.

- **Kuralın ne olduğunu** öğrenmek için: `standartlar/`
- **Bir şeyin neden alınmadığını** öğrenmek için: **bu dosya**

---

## Talep nasıl gönderilir

Tüketici projedeki ajan `standart-talep` becerisini kullanır: taslağı hazırlar, size gösterir,
**onayınızla** `sinanbocek/SNN-Standartlar` deposunda issue açar.

Değerlendirilebilen taleplerin dört ortak özelliği var:

1. **Gerçek olay** — hangi dosya, hangi satır, ne oldu. Varsayımsal genellik yetmez.
2. **Ölçülmüş çıktı** — iddia değil, çalıştırılmış komutun çıktısı.
3. **Denenmiş alternatif** — neden projede çözülemiyor?
4. **Kaç projeyi etkiliyor** — ölçülmediyse "ölçmedim" yazılır, tahmin yazılmaz.

Bunlar `standartlar/olcum-standardi.md`'nin talep tarafındaki karşılığıdır: **ölçmediğini iddia etme.**

---

## Kararlar

### 2026-12-28 · Ekran dili: kullanıcının okuduğu metin için ortak standart, proje profili ve beceri (#236) — **KABUL (yön: sahip, 2026-12-28; yayın: sahip, 2027-01-02)**

- **Kimden:** haftalık bellek derleme görevi (2026-12-28) ve aynı gün proje sahibinin isteği. Tür: yeni-kural.
- **Sahibin isteği (özet):** bir projede yapılan ses rehberi öteki projelerde de paket olarak kullanılsın; arayüzde kullanıcının gördüğü bütün metinler buna göre şekillensin; belki bir kısmı SNN-Abacus-Core'a konsun; amaç insanların anlayacağı metinleri mümkün olduğunca otomatik üretmek. Giriş yazıldığında sahip ayrıntılı metni görmemişti; yayın kararı aşağıdadır.
- **Dört şart:**
  1. Gerçek olay: **TUTTU.** Furkan-Ambalaj-Teklif 2026-12-22 ve 12-24 (ekran cümlesi programın işleyişini anlatıyordu; yarım uyarı cümleleri); SNN-Ihale-Maliyet-Teklif-Yonetimi 2026-09-15 (anlaşılmayan başlık); SNN-Siparis 2026-09-25 (terimler sahibin diline çevrildi). En güçlü vaka Furkan'dır; öteki ikisi terim düzeltmesidir.
  2. Ölçülmüş çıktı: **KISMEN.** Ekran yazısının diliyle ilgili kural yoktu: `iletisim-standardi.md` yalnız sohbeti, `arayuz-standardi.md` §3 yalnız yazının miktarını kapsar; `snn-metin-yazari` becerisi uygulama ekranını dışarıda bırakır. Hitap sayımı (2026-12-28, `origin/main`, cümle sayısı, kaba desenle): dört projede "sen" ve "siz" karışık (tablo standartta). Kuralların etkisi ölçülmedi.
  3. Denenmiş alternatif: proje notu ve projenin kendi rehberi yalnız o projede geçerli kaldı.
  4. Kaç projeyi etkiliyor: vaka üç projede; hitap karışıklığı dört projede. Aile genelinde bulgu sayısı bu girişte yok.
- **Karar:** üç katman.
  1. Ortak kural: yeni `standartlar/ekran-dili-standardi.md`. Talep `arayuz-standardi.md` içine bölüm önermişti; ayrı standart seçildi, çünkü kapsam PDF, e-posta, bildirim ve veritabanı iletisine uzanıyor. §3 sonuna yönlendirme ve kontrol listesine bir madde eklendi.
  2. Proje profili: `docs/ses-rehberi.md` (şablon `ornek/ses-rehberi.md`) ve makine ayarı (aile profilleri `quality/data/ui-voice-profiles.json`, projenin `.snn-ekran-dili.json` dosyası önce gelir). Hitabı ve sözlüğü proje belirler; çelişkide proje kuralı önce gelir; bir uygulamada iki hitap karışmaz.
  3. Beceri: `skills/ekran-dili` (yazma ve toplu tarama; toplu değişiklik sahip onayından sonra). Sosyal medya ve tanıtım `snn-metin-yazari` becerisinde kalır.
- **Çekirdek (daraltıldı):** yalnız cümle kuran işlevler çekirdeğe aday; rehber ve denetçi girmez (çalışma zamanı kodu, `AI-RULES.md` §4.1). Kod okunarak görüldü (2026-12-28): numara + ek, sayı + ek ve liste birleştirme çekirdekte **zaten var** (`text.properNounSuffix`, `text.suffix`, `text.join`). Cümle içi tarih ve saat eki de çekirdekte var (ölçüldü 2027-01-02, 5.0.0); eksik olan yılsız tam tarih biçemi SNN-Abacus-Core #82'de zaten açık.
- **İkinci sahip kararı (2026-12-28): kural metni yetmez, kanca da denetlesin.** Sahip: "Bunu sadece kurallar setine koymamız yetmez. Aynı zamanda hook ile denetleme de yapmamız lazım"; paketin bunu kapsamadığını görünce "Ekle". Sonuç, dört aşama: açılışta hatırlatma, yazarken uyarı, iş sonu kapısı, yeni metin listesi (`--new-texts`). Kapı yalnız ajanın yazdığı yeni metinde durdurur: `hitap` (profilde karar varsa), `sozluk`, `uc-nokta`, `uzun-cizgi`, `cift-bosluk`; ötekiler uyarıdır. İzin yorumu kapıyı açar.
- **Makine denetimi (kod Yazılım Müdürü'nde):** aile ölçümü 673 uyarı; durduran kurallarda okunan örnek ve yanlış alarm sayıları standartta. Sınırlar: kabuk komutuyla yazılan dosya görünmez; ilk dokunuştan önceki commit'siz satır yeni sayılır; aynı bitişte ikinci kez durdurmaz; anlam ve ton görülmez. Gizlilik ve koşul metinlerinde hitap ve teknik sözcük uyarısı verilmez; standartta "siz" ayrık durumu olarak yazıldı.
- **Ev kâğıdı:** değişmedi (kelime bütçesi dolu).
- **Sahip kararları (2027-01-02):**
  1. Paket yayına alınıyor.
  2. Hitap toplu değil, proje bazında kararlaştırılır ("bazı işlerde sen, bazılarında siz"). trade-kasa "sen". Gunum-Var, SNN-ihale-ozet ve SNN-Portfoy-Yonetimi kararı kendi oturumlarında alınır. Karar yokken hatırlatma Claude'a önce sahibe sormasını ve cevabı `.snn-ekran-dili.json` dosyasına yazmasını söyler; soramıyorsa dosyadaki hitabı sürdürür. Karar alınana kadar hitap denetlenmez.
  3. SNN-Games-Pulmaca `site/sss.html` "siz" kalır, denetimden muaftır.
  4. SNN-Abacus-Core'a cümle içi tarih ve saat talebi onaylandı. Açılmadı: ölçüm #82 ile tekrar olacağını gösterdi.
- **Sahip kararı bekleyen:** ev kâğıdı satırı.
- **Ölçülmedi:** sahip düzeltmelerinin azalıp azalmadığı; kullanıcıların anlayışı; madde 3–13'ün Furkan dışındaki karşılığı.


### 2026-12-21 · Ekran sade olur: ilk gereken görünür, bilgi bir kez yazılır, işlev kısılmaz (#231) — **KABUL (sahip, 2026-12-21; önerilen seçenek)**

- **Kimden:** haftalık bellek derleme görevi (2026-12-14 raporu). Tür: yeni-kural. Sahip dört talebi 2026-12-21'de sohbette "hepsi önerilen" diyerek kabul etti.
- **Dört şart:**
  1. Gerçek olay: **TUTTU.** Dört tarihli not, üç proje: SNN-Ihale-Maliyet-Teklif-Yonetimi 2026-09-15, SNN-Games-Pulmaca 2026-10-03, Furkan-Ambalaj-Teklif 2026-12-08 ve 12-09. Notların kendisi bu işte açılmadı; talep gövdesindeki özetten alındı.
  2. Ölçülmüş çıktı: **KISMEN.** Standartta karşılığı olmadığı arama ile görüldü: `arayuz-standardi.md` içinde "sade" ya da "kalabalık" geçen kural yoktu (bu işte yeniden arandı, 2026-12-21). Tercihin etkisi ölçülmedi.
  3. Denenmiş alternatif: proje belleği yetmedi, çünkü yalnız o projede geçerli ve sahip aynı tercihi üç projede yeniden söyledi.
  4. Kaç projeyi etkiliyor: üç proje gösterildi; aile genelinde ölçülmedi.
- **Karar:** kabul. Yer: `standartlar/arayuz-standardi.md` yeni "3. Ekran sade olur" bölümü (dört madde: ilk gereken görünür, bilgi bir kez, işlev kısılmaz, sayfa metni okunarak bitti ölçütü; vaka tablosu; "projenin kendi kuralı önce gelir"). Ev kâğıdında "Arayüz tercihleri" madde 6 olarak tek satır (12 kelime).
- **Ölçülmedi:** kuralın sahibin ekran düzeltmelerini azaltıp azaltmadığı; "karmaşık" ve "kalabalık" için makine ölçüsü yok (ajanın okumasına dayanır).

### 2026-12-21 · Görsel değişiklik sahibe verilmeden önce hedef ölçüde görülür ve ölçülür (#229) — **KABUL (sahip, 2026-12-21; önerilen seçenek)**

- **Kimden:** haftalık bellek derleme görevi (2026-12-07). Tür: yeni-kural.
- **Dört şart:**
  1. Gerçek olay: **TUTTU.** Furkan-Ambalaj-Teklif 2026-12-02 (ölçmeden "ortalı" denen pencere başlığı); SNN-Games-Pulmaca 2026-12-05 (yalnız küçük Android ölçüsünde denetlendi; iPhone'da üç kusur, iki mağaza derlemesi boşa). Akraba üçüncü vaka (Pulmaca, 5 Ara. eki) sosyal medya ölçü standardının kapsamında; yalnız kanıt olarak anıldı.
  2. Ölçülmüş çıktı: **KISMEN.** Mevcut metnin kapsamı okundu: `arayuz-standardi.md` §2.2 yalnız SNN-UI bileşeni içindi, projenin kendi ekranını kapsamıyordu. Bu işte yeniden okunarak doğrulandı. Kuralın etkisi ölçülmedi.
  3. Denenmiş alternatif: `olcum-standardi.md` genel kuralı ("ölçmediğini iddia etme") var ama görsel işe uygulanışı yazılı değildi.
  4. Kaç projeyi etkiliyor: iki proje; aile genelinde ölçülmedi.
- **Karar:** kabul. Yer: `standartlar/arayuz-standardi.md` §2.2 sonuna "Proje ekranında da geçerlidir" üç madde ve vaka tablosu. Ev kâğıdı satırı istenmedi (sahip seçimi).
- **Üçüncü madde ve `en-kucuk-tam-degisiklik-standardi.md` Kural 1:** talep örtüşmeyi değerlendirmemişti. Metinde atıfla bırakıldı: ilke aynı, fark taramanın sahibin görsel notundan başlamasıdır. Ayrı bir kural olarak çıkarılmadı.
- **Ölçülmedi:** görsel kusur sayısının azalıp azalmadığı; Kural 1 ile örtüşmenin ne kadar olduğu (yalnız metin karşılaştırıldı).

### 2026-12-21 · İşe başlamadan önce açık PR'lara ve birleşmemiş dallara bak (#228) — **KABUL (sahip, 2026-12-21; önerilen seçenek: yalnız standart metni, bekçi yok)**

- **Kimden:** haftalık bellek derleme görevi (2026-12-07). Tür: yeni-kural.
- **Dört şart:**
  1. Gerçek olay: **TUTTU.** SNN-Proje-ve-Nakit-Akis-Yonetimi 2026-10-15 (aynı çekirdek yükseltmesi iki kez yapıldı: #86, üç haftadır bekleyen #75); Furkan-Ambalaj-Teklif 2026-12-04 (77 commit'lik birleşmemiş dal, eski panoya göre iş dağıtıldı).
  2. Ölçülmüş çıktı: **TUTTU, bu işte yeniden okundu.** `hooks/`, `quality/` ve `standartlar/` altında `no-merged` araması boş döndü (2026-12-21); standartlarda "birleşmemiş", "uzak dal" ya da `gh pr list` geçen kural yok (yalnız dal silme koruması).
  3. Denenmiş alternatif: talep iki yol sundu, metin ya da açılış bekçisinin satırına dal sayısı. **Sahip metni seçti;** bekçi (Yazılım Müdürü işi) yapılmadı ve denenmedi.
  4. Kaç projeyi etkiliyor: iki proje; kuralın kaç projede işe yarayacağı ölçülmedi.
- **Karar:** kabul. Yer: `standartlar/es-zamanli-calisma-standardi.md` §1 madde 9. Ev kâğıdı satırı istenmedi (kelime bütçesi, sahip seçimi); kural ajanın okuduğu standartta durur.
- **Bilinen sınır:** kural makineyle zorlanmaz, yani bu deponun "zorlanamayan madde öneridir" ilkesine açık bir istisna. Bekçi yeni bir olguyla (üçüncü vaka ya da kuralın atlandığı bir olay) yeniden istenebilir.
- **Ölçülmedi:** kaç projede işe yarayacağı; açılış bekçisinin bugünkü çıktısı yalnız kod aramasıyla bakıldı, çalıştırılmadı.

### 2026-12-21 · Sorular seçenekli soru kartlarıyla sorulur (#233) — **KABUL (sahip, 2026-12-21; önerilen seçenek: standarda ve ev kâğıdına)**

- **Kimden:** haftalık bellek derleme görevi (2026-12-21); üçüncü vaka sahibin kendi sözü. Tür: yeni-kural.
- **Talebin metni sahip tarafından düzeltildi.** İlk gövde "bir mesajda tek soru" diyordu. Sahip aynı gün düzeltti: kural tek soru değil; birden fazla soru varsa hepsi soru kartları şeklinde, çoktan seçmeli ya da seçenekli sunulabilir. Yazılan kural düzeltilmiş metindir; "tek soru" kuralı yazılmadı ve geçerli değildir.
- **Dört şart:**
  1. Gerçek olay: **TUTTU.** elimde-kaldi 2026-10-27, Furkan-Ambalaj-Teklif 2026-12-14, SNN-Standartlar 2026-12-21. İlk iki vaka "tek tek" diyordu; sahibin 2026-12-21 düzeltmesi asıl sorunun soruların düz metne gömülmesi olduğunu söyledi. Vakalar bu okumayla yazıldı.
  2. Ölçülmüş çıktı: **KISMEN.** `iletisim-standardi.md` madde 6 seçenekleri numaralıyor ama soru sayısı ve kart biçimi hakkında bir şey demiyordu; `standartlar/` ve `skills/` aramasında "soru kartı" ya da `AskUserQuestion` geçmedi (2026-12-21). Etki ölçülmedi.
  3. Denenmiş alternatif: proje notları (elimde-kaldi, Furkan) yalnız kendi projelerinde geçerliydi.
  4. Kaç projeyi etkiliyor: üç proje (biri bu depo); aile genelinde ölçülmedi.
- **Karar:** kabul. Yer: `standartlar/iletisim-standardi.md` madde 6'ya bir cümle (ev kâğıdı işaretli blok) ve işaretli bloğun altında "Sorular kart olarak sorulur" bölümü (tanım, üç madde, vaka tablosu, "tek soru demez" notu).
- **Dağıtım:** ev kâğıdı toplamı 1228 → 1249 kelime (sınır 1250, `setup/test/setup-machine.test.js`; sınır yükseltilmedi). #231'in satırıyla birlikte pay sıfıra yakındır: bir sonraki ev kâğıdı eklemesi önce kelime kısmayı ya da sınırı gerektirir. Makine için canlı kopya tazelendikten sonra sahibin `node setup/setup-machine.js --uygula` komutu gerekir.
- **Ölçülmedi:** kuralın cevap süresini kısaltıp kısaltmadığı; aracın bir soruda kaç seçenek aldığı (elimde-kaldi notu 4'erli diyor, denenmedi).

### 2026-12-06 · Bağımsız kod denetimi: kodu yazan kendi işini denetlemesin (#221) — **KABUL (sahip kararı; kapsam yalnız kademe 3; pilot atlandı, ölçülmeden kural)**

- **Kimden:** proje sahibi, doğrudan istek (2026-12-06); tek projeye bağlı değil, aile çapında. Tür: yeni-kural. Talep "gerçek olay: yok" diyerek açıldı ve ilk istediği şeyin kural değil ölçüm olduğunu kendisi yazdı ("önce ölç, sonra dene, sonra yaz").
- **Karar sahibindir.** Dört şart değerlendirmesi aşağıda kayıt içindir. Sonuç kabul, ama iki bilinçli sapmayla: kapsam daraltıldı (yalnız kademe 3) ve talebin "dene" adımı (pilot) atlandı. Giriş 2026-12-06'da birkaç turda yazıldı; ara hâller ("karar bekliyor", "pilot Gunum-Var") bu son hâlle değişti.
- **Dört şart:**
  1. Gerçek olay: **açılışta TUTMADI, ölçümden sonra TUTTU (iki vaka).** Talep olay göstermedi. Ölçüm (`docs/kacak-hata-olcumu.md`, 2026-12-06) iki tarihli vaka doğruladı; ikisi de uzaktan `gh pr view` ve `gh pr diff` ile okundu (bu kayıt yazılırken iki PR'ın birleşme zamanları ve gövdeleri yeniden okundu).
     - **SNN-Abacus-Core #41 → #45 (2026-09-19):** para girdisi biçimlendiricisi, karışık biçimli girdide 1000 kat sapma. Düzeltme 44 dakika sonra birleşti. Zarar gerçekleşmedi: tüketici proje seçeneği açmadan kendi testiyle yakaladı, sürüm notu "kullanmayın" dedi. Ciddiyet gerçek değil potansiyel. #41'in 22 testinden hiçbiri karışık biçimi denemiyordu.
     - **Gunum-Var #181 → #183 (2026-09-18):** ödeme ekranında bir işaretleme düğmesi yanlış kayda bağlanmıştı; canlıda iki yanlış ödeme kaydı oluştu. Düzeltme 27 dakika sonra birleşti; iki kayıt sahip onayıyla silindi (yedeklenerek). #181'in kendi testleri yanlış modeli doğruluyordu. Depo gizli; yalnız PR numarası ve bu cümle.
     - Sınır: iki vaka kaçak hatayı kanıtlar, **bağımsız gözün yakalayacağını kanıtlamaz.** Belge ikisi için de "bağımsız okuyucu sorabilirdi" diyor ve bunu çıkarım olarak işaretliyor; denenmedi. Bu iki PR'ın birinci ölçümdeki "yüksek ciddiyet" iki düzeltmeyle aynı olduğu belgede yazmıyor; eşleştirilmedi.
     - Talebin dosya iddiaları doğru (bu işte okundu): `standartlar/kod-inceleme-kontrol-listesi.md` listeyi kimin uygulayacağını yazmıyor ve "17 kez çiğnendi" cümlesi "Doğrulama" bölümünde duruyor (2026-09-19, iki doğrulama maddesi; kod incelemesi değil, benzetme olarak alındı); `standartlar/ekip-duzeni-standardi.md` Kalite Müdürü satırı "öneri". **"Uygulamada listeyi kodu yazan uyguluyor" iddiası ölçülmedi;** talep de dosya okumasıyla yalnız listede uygulayıcı adı olmadığını gösterdi.
  2. Ölçülmüş çıktı: **KISMEN TUTTU.** İki bağımsız kaçak hata ölçümü var, ikisi de vekil ölçüdür (gerçek kaçağın alt sınırına yakın; kesin değil). **İkinci ölçüm (Ölçüm Müdürü, 4 depo):** 86 olgun kod PR'ından 3 kaçak, %3,5; Pulmaca ek pencereyle 121 PR'dan 5, %4,1. **Birinci ölçüm (talep oturumu, 20 depo):** 541 taban PR'dan 36 kusurlu PR, %6,7; üst sınır yaklaşık %12; **devralındı, doğrulanmadı**, yalnız 9 kusurlu PR uzaktan doğrulandı (Abacus #41; Gunum-Var #181; Standartlar #70, #78, #83, #115; Pulmaca #169, #188; GHS #240). Oran dönem seçimine çok duyarlı (kaçaklar kümeleniyor; Gunum-Var'ın altısı iki güne sığıyor). Ortak dört depoda iki ölçüm aynı kusurları tanıdı; fark pencere, kod tanımı ve başlık süzgecinden geliyor; tek sınıflama ayrışması Pulmaca #202/#180. Birinci ölçümde kaçak düzeltmelerin 17/40'ını sahip bulmuş (devralındı): bugün fiilî son denetçi sahip. **Ölçülmeyen:** yakalama oranı, yanlış alarm oranı, token gideri (aşağıda).
  3. Denenmiş alternatif: **KISMEN TUTTU; bağımsız göz hiç denenmedi.** (a) Kontrol listesi var; tek başına tutmadığına talep 17 çiğnemeyi gösteriyor, ama o sayı kod incelemesi değil doğrulama maddeleri için. (b) Genel Müdür'ün bakışı: işi veren taraf olduğu için bağımsız sayılmıyor (talebin gerekçesi; bu işte denenmedi). (c) Proje içinde çözmek: ad kuralındaki (#181) gerekçeyle aile standardı. **Ucuz seçenek talepte yok, ölçümde var:** ikinci ölçümün 4 kaçağının hiçbirini o gün makine yakalamadı; belge her biri için yakalayabilecek bir test ya da kapı türü yazıyor (kimliğe göre karşılaştıran kapı, kaydet-yeniden-aç testi, gerçek girdiyle test; çıkarım, denenmedi). Yani talebin madde 6'sı (yakalanan sınıfı makineye taşı) ajan denetiminden ucuz olabilir; ikisi karşılaştırılmadı.
  4. Kaç projeyi etkiliyor: **TUTTU, ama kapsam talepteki sayıdan büyük.** Talep "7 proje (2026-11-09)" dedi. 2026-12-06'da 19 aile projesinden 10'unda `ekip/genel-mudur.md` var (belge, `quality/remote-read.js`). Birinci ölçümde 20 depodan 13'ünde en az bir kusurlu PR çıktı (devralındı; biri, SNN-Destek-Gundemi, sonradan aileden çıkarıldı). İkinci ölçümde 4 depodan 3'ünde kaçak var. Kalite Müdürü kartı (`.claude/agents/kalite-muduru.md`) 2026-12-06'da 19 projenin 19'unda yok (`quality/remote-read.js`, ana dal: 0 var, 19 yok, 0 okunamadı). Yalnız kart adına bakıldı; bir projenin aynı işi başka adla yapıp yapmadığı ölçülmedi.
- **Karar:** kabul. Kural doğrudan `standartlar/bagimsiz-kod-denetimi-standardi.md` olarak yazıldı (yeni dosya). Aynı işte: `standartlar/ekip-duzeni-standardi.md` ad tablosunda Kalite Müdürü durumu "öneri"den "gerekli (kademe 3 işi olan projede; kullanımda 0 proje)" oldu ve görev tanımı standarda bağlandı; "Zorunlu değil" bölümüne ve sonundaki istisna cümlesine tek istisna olarak işlendi; `standartlar/kod-inceleme-kontrol-listesi.md` başına "Kim uygular" notu; `README.md` standart listesine satır. Yeni dosya seçildi, çünkü `ekip-duzeni-standardi.md` kendini "çerçeve, katı kalıp değil" diye tanımlar ve zorunlu görev dayatmaz; kural orada bölüm olsaydı bu tanımla çelişirdi.
  - **Madde 1 (ölçüm): YAPILDI** (`docs/kacak-hata-olcumu.md`, PR #222).
  - **Karar zinciri (hepsi 2026-12-06, sohbet):** (1) 1. soruya sahip: "Yalnız kademe 3" (para, yetki kuralı, veritabanı göçü, canlı veri, geri alınamaz iş). (2) Kalan dört soruya sahip: "Hepsi önerdiğin gibi": denetçi Sonnet · orta ("yetmezse pilot gösterir"); kademe 3'te itirazda son söz sahipte; pilot Gunum-Var'da ve betik pilot süresince pilot projesinde. Pilot tarifi `docs/kalite-pilotu-kademe-3.md` yazıldı (PR #224). (3) Sahip pilotu iptal etti, birebir: "pilot yapmaya gerek yok. sen bu işi standartlaera yaz". Pilot hiç başlamadı. (2)'nin pilotla ilgili iki kararı ("pilot Gunum-Var", "betik pilot süresince pilot projesinde") pilotla birlikte düştü; öteki ikisi geçerli. Pilot tarifi dosyası kaldırıldı (git geçmişinde kalır).
  - **Bilinçli istisna, emsal değil.** Talebin kendi sırası "önce ölç, sonra dene, sonra yaz" idi (madde 8: sayılar iyiyse standart yazılsın). Sahip "dene" adımını atladı. `en-kucuk-tam-degisiklik-standardi.md` başındaki istisna kaydına benzer: yalnız bu standart içindir. **Yakalama oranı, yanlış alarm oranı ve token gideri ÖLÇÜLMEDEN kural oldu;** standartta "Nasıl ölçülür" bölümünde açıkça yazıldı.
  - **Sahibe gösterildi, itiraz gelmedi; ayrıca "evet" denmedi** (onaylandı diye yazılmaz): kademe 3 için kabul ölçütünün koddan önce yazılması, aylık tatbikat (3 hata), öğrenme döngüsü (ilk yakalanan sınıf kontrol listesine aday, ikinci kez yakalanan makine kapısına aday), token satırı (%20 hedefi varsayım, ikinci denetimde yalnız yeni fark).
  - **Kapsam dışı (sahip kararı):** kademe 2 için ajan denetimi; kademe 1'den haftalık rastgele denetim. Kademe 3 dışından kaçak gösteren yeni olguyla yeniden bakılır. Düzeni olmayan projeler de kapsam dışı ve ölçülmedi.
  - **Genel Müdür yorumu, sahip ayrıca karar vermedi:** kademe 3 yol listesi projenin kendi `ekip/` klasöründe tek dosyadır, Genel Müdür tutar; betik şart değildir. Ortak betik yazılmadı ve standart vaat etmez (sahip kararı: betik ortak depoya girmez).
  - **Geri bakış tetikleyicisi:** ilk tatbikatın sonucu ve ilk denetim raporlarındaki sayılar (yakalama, yanlış alarm, token). Tarih verilmedi.
  - **Bu standartta kapı, betik, beceri yok.** Kod gerektiren iş çıkmadı.
  - **Dağıtım kararı (sahip, 2026-12-06, sohbet, birebir): "Ev kâğıdına tek satır".** Genel Müdür iki yol sunmuştu: projelerin kendi `ekip/genel-mudur.md`'sine atıf, ya da ev kâğıdına tek satır (bedel: kelime sınırı). Sahip ikincisini seçti. Satır `standartlar/alt-ajan-standardi.md` işaretli bölümüne 12. madde olarak girdi (29 kelime); yer seçimi: kural koordinatörün alt ajan açma kararıdır ve 8. madde (güvenlik incelemesi alt ajana verilmez) ile yan yana durur. Mevcut hiçbir satır kısaltılmadı ya da değiştirilmedi. **Ev kâğıdı toplamı 1199'dan 1228 kelimeye çıktı** (alt-ajan bölümü 284 → 313; bölüm sınırı 400'ün altında); eski toplam sınırı (1200) aşıldı. Yazılım Müdürü `setup/test/setup-machine.test.js` sınırını 1250'ye yükseltti (sabotajla sınandı; 1228/1250, 22 kelime pay). Yeni sınırı Genel Müdür seçti ve sahibe bildirdi; sahip ayrıca sayı söylemedi. Bu işte `setup/` dosyalarına dokunulmadı. Satır kuralı duyurur, projenin kendi işleri (kademe 3 yol listesi, Kalite Müdürü kartı) yine projenin kendi oturumunda kalır.
- **Ölçülmedi:** pilot atlandığı için aşağıdaki üçü ölçülmeden kural oldu. (1) **Yakalama oranı:** bağımsız bir gözün bu kaçakları yakalayıp yakalamayacağı; birinci ölçümde "bağımsız göz yakalar mıydı" 5 evet / 24 belki / 11 hayır, bu ajan tahminidir, tatbikatla (bilerek hata ekleme) denenmedi. (2) **Yanlış alarm oranı:** hiç denetçi koşmadı. (3) **PR başına token:** hem yazım hem denetim gideri sayılmadı; talepteki "denetim yazımın en çok %20'si" bir varsayımdır. (4) **Yeni düzenin etkisi:** düzen yok; belge bugünkü durumun ölçüsüdür. (5) Kodu yazanın kendi işini gerçekten kendisinin denetleyip denetlemediği (kimin neyi uyguladığı PR'lardan sayılmadı). (6) 14 günden sonra bulunan düzeltmeler, belge PR'larındaki kusurlar, GHS'deki 38 PR'sız commit. (7) Birinci ölçümün doğrulanmayan 27 kusurlu PR'ı ve "kaçak-eski" 27 kusur; dağılımlar (ciddiyet, kim buldu, bağımsız göz) devralındı. (8) Kalite işinin başka adla yapılıp yapılmadığı.
- **Komut ve yazma işi Genel Müdür'de:** bu girişin ve yeni standardın commit ve PR'ı (dal `docs/talep-221-standart`); #221'e karar yorumu; issue kapatma. **Sahibin makinesinde yapılacak:** `node setup/setup-machine.js --uygula` (ev kâğıdı işaretli bölümü değişti). Sıra: PR birleşir, canlı kopya tazelenir, sonra bu komut. Test sınırı yükseltildi (1250), test engeli kalmadı. Ayrıca `ekip/PANO.md` hâlâ pilot tarifini anıyor (satır "#221 pilotunu başlat"); bu işte dokunulmadı; Genel Müdür düzeltmeli.

### 2026-11-30 · SNN-UI kataloğu ilham modelidir, birebir kullanılmak zorunda değil (talep yok; bellek derleme 2026-11-30 notu) — **KABUL (sahip kararı)**

- **Kimden:** Furkan-Ambalaj-Teklif projesinin belleği (bellek derleme raporu 2026-11-30, `docs/bellek-derleme/2026-11-30.md` bölüm "İzlemede (tek proje)"). Issue açılmadı; derleme "sahip kural isterse `standart-talep` ile girmeli" dedi. Sahip aynı gün sohbette kuralı kalıcı yapma kararını verdi ("TAMAM BUNLARI KALICI HALE GETİRELİM").
- **Karar sahibindir.** Dört şart değerlendirmesi aşağıda kayıt içindir; sonuç kabul.
- **Dört şart:**
  1. Gerçek olay: **var, tek proje.** Furkan-Ambalaj-Teklif, 2026-11-29: "katalogda olan olduğu gibi kullanılır" yorumu çıktı, sahip düzeltti. Not dosyası (`snn-ui-ilham-modeli.md`) bu işte açılıp okunmadı; olay bellek derleme raporunun aktardığı biçimdir.
  2. Ölçülmüş çıktı: **yok.** Yorumun kaç projede yapıldığı, uyarlamanın görsel sonucu ölçülmedi.
  3. Denenmiş alternatif: **projede çözülmüş, ailede değil.** Proje kendi notuna yazdı; başka proje aynı yorumu yapabilir. Standartta "Varsa oradan kurulur" ve "Katalogdan alınır" ifadeleri bu yorumu besliyordu.
  4. Kaç projeyi etkiliyor: **1 projede görüldü; aile geneli ölçülmedi.** Kural SNN-UI kullanan her projeye dokunur; ölçülmedi.
- **Karar:** kabul. `standartlar/arayuz-standardi.md` §2: "Varsa oradan kurulur" cümlesi "Varsa model alınır ve projeye uyarlanır" oldu; "Katalog ilham modelidir" paragrafı ve tarihli vaka eklendi; kapsam tablosundaki "Katalogdan alınır" satırı "model alınır; renklerine ve verisine göre uyarlanır, esnetilir" oldu. "Önce kataloğa bak" kuralı aynen kalır. Esneme sınırı: bu belgenin yasakları (amber, ABACUS) ve §2.2 görsel denetim.
- **Ev kâğıdı:** işaretli bölüm madde 4'te tek kelime değişti: "katalogdan gelir" yerine "katalogdan uyarlanır". Kelime sayısı değişmedi: toplam 1199, sınır 1200 (`setup-machine.test.js` yeşil). "Model alınır, esnetilir" ifadesinin tamamı ev kâğıdına sığmadı; ayrıntı gövdededir. Makine için `node setup/setup-machine.js --uygula`.
- **Ölçülmedi:** ev kâğıdındaki tek kelimenin ("uyarlanır") ajanın "olduğu gibi" okumasını gerçekten önlediği; öteki projelerin bellek notlarında aynı yorum bulunup bulunmadığı.
- **Commit ve PR:** Genel Müdür'de.

### 2026-11-30 · Gözle onaylanan çıktıda son hâli göster, onaydan önce ilerleme (#217) — **KABUL (sahip kararı)**

- **Kimden:** haftalık bellek derleme görevi (2026-11-30, `docs/bellek-derleme/2026-11-30.md` §1), issue #217. Sahip aynı gün sohbette kuralı kalıcı yapma kararını verdi ("TAMAM BUNLARI KALICI HALE GETİRELİM").
- **Karar sahibindir.** Dört şart değerlendirmesi aşağıda kayıt içindir; sonuç kabul.
- **Dört şart:**
  1. Gerçek olay: **var, iki proje, iki bağımsız vaka.** SNN-Games-Pulmaca 2026-11-18 (bir kelimenin sesine verilen onay bütün videonun onayı sayıldı; stil güncellendi, PR açıldı; sahip: son hâli görmedim). Furkan-Ambalaj-Teklif 2026-11-28 (ekran turlarla düzeltilirken her turdan sonra commit ve PR'a geçildi; sahip: süreç tamamlanmadan PR'a geçme). Notlar bu işte açılıp okunmadı; vakalar #217'nin ve derleme raporunun aktardığı biçimdir. Akraba not (`ders-onayli-sablon.md`, Pulmaca, 2026-11-17: onaylı çıktı şablondur) kurala alınmadı.
  2. Ölçülmüş çıktı: **yok.** Onaysız ilerlemenin kaç oturumda yaşandığı sayılmadı; yalnız iki not. Kural makineyle zorlanamaz (çıktının "gözle onaylanan" olup olmadığını makine bilemez).
  3. Denenmiş alternatif: **kısmen.** Her proje kendi bellek notuna yazdı (iki not). `es-zamanli-calisma-standardi.md` madde 8 "tur bitince gönder" der ve gözle onaylanan işte onayı beklemeyi söylemez; ikisi çelişmesin diye yeni bölümde madde 8'e atıf var (o dosyaya dokunulmadı).
  4. Kaç projeyi etkiliyor: **2 projede görüldü; aile geneli ölçülmedi.** Video, ekran ya da belge üreten her proje kapsamda; kaçının üretmediği ölçülmedi.
- **Karar:** kabul. `standartlar/iletisim-standardi.md` işaretli bölümün hemen altına "Gözle onaylanan çıktı: son hâli göster, onaydan önce ilerleme" bölümü eklendi (üç kural cümlesi, atıf, iki tarihli vaka). Issue'nın önerdiği üç madde birleştirildi; kıyasın ayrıca verilmesi korundu. "Son hâli onaylıyor musun diye açıkça sor" maddesi "açıkça 'tamam' demeden geçilmez" biçiminde yazıldı.
- **Ev kâğıdı:** girmedi. Kelime bütçesi dolu (1199/1200) ve sahip yalnız standarda yazılmasını istedi. Sonuç: kural, standardı okuyan ajanda çalışır; her oturumda kendiliğinden okunmaz. Etkisi ölçülürse yer kararı yeniden açılabilir (`iletisim-standardi.md` "Nasıl ölçülür" bölümü).
- **Ölçülmedi:** kuralın ajan davranışını değiştirdiği (yeni kural, gözlem yok); ev kâğıdında olmamasının kuralın okunmasını azaltıp azaltmadığı.
- **Commit, PR, #217'ye yorum ve kapatma:** Genel Müdür'de.

### 2026-11-26 · Borç bekçisi yanlış dosya adını arıyordu: `teknik-debt.md` yerine `teknik-borc.md` — **KABUL (hata bildirimi; bir müşteri teklif sistemi projesinin oturumu)**

- **Kimden:** Bir müşteri teklif sistemi projesinin oturumu, kurulum hazırlığında ortak depoların kanca kodunu salt okuma ile okurken buldu.
- **Bulgu:** `hooks/stop-debt-push.js` teknik borç kütüğünü `docs/teknik-debt.md` ve `docs/teknik-debt-arsiv.md` adıyla arıyordu. Standart ad `docs/teknik-borc.md` ve `docs/teknik-borc-arsiv.md`. Kanca hiçbir projede kütük değişikliğini görmedi, hiç engellemedi. Sessiz kaldığı için fark edilmedi; testler de yanlış adı doğruluyordu, CI yakalamadı.
- **Kök neden:** 527093f (2026-09-19) kancalar depoya alınırken adlar İngilizceye taşındı; "borc" dosya yolu metninde de "debt" oldu. Ad kancada, `debt-sync/lib/debt.js` standart tablosundan ayrı, elle ikinci kez yazılmıştı.
- **Dört şart:** gerçek olay (yukarıdaki bulgu, 2026-11-26, kanca yazıldığı 2026-09-19'dan beri sessiz); ölçülmüş çıktı (testler eski kodla kırmızı, yeni kodla yeşil; sabotaj kırmızıya döndü; gerçek denemede kanca engelledi; 48 test dosyası yeşil); denenmiş alternatif (adı kancada elle düzeltmek aynı sapmayı yeniden doğurur, tek kaynak şart); etki: tüm aile.
- **Düzeltme:** kanca adları tek kaynaktan alıyor (`debt-sync/lib/debt.js`: `STANDARD_FILE`, yeni `STANDARD_ARCHIVE`, `LEDGER_GIT_PATHS`). Yükleme çağrı anında; canlı kopya eskiyse kanca çökmez, stderr'e yazar. Yeni testler: commit'siz kütük, push'lanmamış kütük, commit'siz arşiv engeller; temiz geçer; kancadaki adlar standart tablosuyla ve kurulum şablonuyla aynıdır.
- **Aile ölçümü** (`quality/remote-read.js`, 19 proje, ana dal): `docs/teknik-debt.md` 0 var, 19 yok, 0 okunamadı; `docs/teknik-borc.md` 19 var. Eski ad kaldırıldı, geçiş kodu yok.
- **Ders:** yeniden adlandırma taramasında dosya yolu ve dosya adı metinleri tanımlayıcı değildir; elle kopyalanan sabit tek kaynaktan alınmalı.
- **Kalan:** makinedeki kanca, sahip `node setup/setup-machine.js --uygula` çalıştırana kadar eski adı arar. Sıra: PR birleşir, canlı kopya tazelenir, makineye kopyalanır.

### 2026-11-16 · Ücretli üretim aracında kredi harcamadan önce sahibin onayı (#204) — **KABUL (Belge Müdürü; sahip vekâleti, Genel Müdür'ün kabul yönü); madde 4 sahip düzeltmesiyle değişti (2026-11-16)**

- **Kimden:** haftalık bellek derleme görevi (2026-11-16, `docs/bellek-derleme/2026-11-16.md` §1). Sahip bu oturumda "bu kaydı incele ve gereğini yap" dedi; Genel Müdür sahip vekâletiyle kabul yönünü verdi.
- **Vakasız, sahip kararı.** Onaysız harcama vakası yok. Üç not da sahibin önceden koyduğu sınırdır; kural çiğnenmedi, harcama yanlışlıkla yapılmadı. Bu karar çiğnenmiş bir kuralın cezası değil, tekrar eden sahip talimatının aile kuralına çevrilmesidir. Çiğnenme sayısı ölçülmedi.
- **Dört şart:**
  1. Gerçek olay: **var, ama başka türden.** Üç proje, üç tarih: SNN-Games-Umi 2026-09-30, EGO-Gayrimenkul 2026-11-06, SNN-Destek-Gundemi 2026-11-12. Sahip aynı sınırı üç projede ayrı ayrı koydu. Notlar bu depoda açılıp okunmadı; tablo #204'ün aktardığı biçimdir, bellek derleme raporu aynı üç notu sayıyor (2026-11-16). Karşı ağırlık: harcanan kredi geri alınmaz; geri alınamaz işlemde vaka beklenmez. Bu "ya şöyle olursa" senaryosu değil, sahibin üç projede ayrı ayrı söylediği yazılı talimattır.
  2. Ölçülmüş çıktı: **kısmen.** Üç notun varlığı derleme görevinin sayımıdır; bu işte yeniden sayılmadı. Kural metninin ev kâğıdına sığdığı ölçüldü (aşağıda). Ölçülmeyen: kuralın kaç aile projesinde ücretli üretim aracı bağlı olduğu.
  3. Denenmiş alternatif: **var.** Her proje kuralı kendi bellek notuna yazdı (üç kez). Çalışıyor ama her projede sahibin yeniden öğretmesini gerektiriyor; yeni ya da tek oturumlu projede not yoksa kural da yok. Yer alternatifi: `ekip-duzeni-standardi.md` yalnız bağımsız birimi kapsıyor; Genel Müdür düzeni olmayan projeleri kapsamıyor.
  4. Kaç projeyi etkiliyor: **3 projede görüldü; aile geneli ölçülmedi.** Higgsfield ya da ücretli API bağlayan öteki aile projeleri sayılmadı. Kural bağlı olmayan projede etkisizdir, iş düşürmez.
- **Karar:** kabul. `standartlar/alt-ajan-standardi.md` işaretli bölümüne "Ücretli üretim aracı" başlığı (üç madde ve giriş cümlesi) eklendi; ayrıntı, vaka tablosu ve kapsam aynı dosyada gövdede. Makineye kopyalanır (`~/.claude/CLAUDE.md`), çünkü kural tek oturumlu projeleri de kapsar.
  - **Kabul edilen:** beş maddenin hepsi: açık onay olmadan çağrılmaz; onay isterken üretim, model ve tahmini maliyet yazılır; okuma araçları serbest; alt ajan çağırmaz; gözetimsiz çalışmada harcama yok.
  - **Değiştirilen: madde 4.** Talep "bu araçlar alt ajana verilmez; verilecekse yasak yazılır" diyordu. Bu ortamda araç verilmemesi kendiliğinden olmuyor: 2026-11-16'da bu işi yapan Belge Müdürü ajanının araç listesinde Higgsfield'ın üretim araçları (`generate_image`, `generate_video`) vardı ve müdür kartları "tüm araçlar" tanımlı. Metin "alt ajan bu araçları çağırmaz; talimata yasak açıkça yazılır" oldu. Araç kısıtı olan kartın kısıtının MCP araçlarını gerçekten kapattığı bu depoda denenmedi.
  - **Değiştirilen: sıra.** Maddeler 1 ve 3 (okuma serbest) giriş cümlesinde birleşti; beş madde üçe indi. Anlam aynı, kelime bütçesi için.
  - **Eklenen (talepte yok):** `ekip-duzeni-standardi.md` bağımsız birim madde 5'ine tek satırlık atıf: birimin sınırı aile kuralından sıkıdır (birim hiç kullanmaz, onay istemek yetmez); çelişme olmasın diye yazıldı. Kapsam notu: reklam bütçesi ve bulut kaynağı açma gibi öteki harcamalar bu kuralda yok; o alanda vaka gelirse ayrı talep.
  - **Alınmayan:** bekçi (araç adlarına bakan kapı). Vaka yok, kural makineyle zorlanmaz; "Nasıl ölçülür" bölümüne yazıldı.
- **Sahip düzeltmesi (2026-11-16, #206 birleştikten sonra): madde 4 yanlıştı.** Yukarıdaki "Değiştirilen: madde 4" ve "alt ajan çağırmaz" metni geçersizdir; kural şu modele çevrildi. Sahibin sözü: "Alt ajan bu aracı çağırabilir. Ancak kullanılacak kredi miktarı Genel Müdür'e sahip tarafından verilir ya da izin alınır, ardından işi yine alt ajan yapar." Eski karar yanlış anlaşılmadı: talep "alt ajana verilmez" diyordu ve Destek notu da öyle; sahip kuralı kendisi düzeltti.
  - **Yeni model:** harcama yetkisi koordinatördedir (Genel Müdür ya da ana oturum). Sahip ya kredi bütçesi verir ya da o iş için izin verir (üretim, model, tahmini maliyet yazılarak). Alt ajan aracı çağırabilir; talimatına bütçe (ya da onaylı iş) ve "aşma" yasağı yazılır. Bütçe aşılacaksa alt ajan durur, koordinatör sahipten yeni izin alır. Okuma araçları serbest; gözetimsiz çalışmada harcama yok (ikisi değişmedi).
  - **Sonuç:** maddeler üçe iniyor (ilk yazımda da üçtü), ama içerik değişti. Bağımsız birimin "hiç kullanmaz" sınırı (`ekip-duzeni-standardi.md` madde 5) kalır; atıf satırı buna göre düzeltildi.
  - **Ölçülmedi:** alt ajanın verilen bütçeyi gerçekten sayıp aşmadan durduğu (yeni kural, gözlem yok); araç tarafında bütçe sınırı ya da sayaç bulunup bulunmadığı. Sınır talimattadır, makineyle zorlanmaz.
  - **Kelime bütçesi:** düzeltme sonrası işaretli bölümler toplamı 1199 (sınır 1200); toplam değişmedi; yeni bölüm eskisinden uzun olduğu için işaretli bölümde dört yerde birkaç kelime kısaldı (anlam aynı).
- **Kelime bütçesi:** işaretli bölümler toplamı 1198 idi (sınır 1200, `setup-machine.test.js`). Yeni kural 59 kelime (başlık dahil). Sınır yükseltilmedi; `alt-ajan-standardi.md` bölümünden dört cümle çıkarıldı (Kural 3, 8, 9, 11'in ikinci cümleleri; Kural 10'un "raporda" cümlesi Kural 2'ye birleşti; giriş cümlelerinden biri kısaldı). Çıkarılan her gerekçe aynı dosyanın gövdesinde duruyor; bilgi silinmedi. Toplam şimdi 1199. Sonraki ekleme için sınırı yükseltmek sahibin kararıdır (2026-10-15'te bir kez yükseltildi).
- **Ölçülmedi:** kuralın aile projelerindeki karşılığı (hangi projede hangi harcayan araç bağlı); araç kısıtlı kartın MCP araçlarını kapatıp kapatmadığı; üç notun şu anki içeriği (açılıp okunmadı); kuralın ajan davranışını gerçekten değiştirdiği (yeni kural, gözlem yok).
- **Sahibe kalan adım:** makinede `node setup/setup-machine.js --uygula` (ev kâğıdı bloğu değişti; kuru çalışmada "güncellenecek" görüldü).
- **Komut ve yazma işi Genel Müdür'de:** commit, PR, #204'e yorum ve kapatma. Üç projenin kendi notları bu depodan değiştirilmez; kural ev kâğıdına inince notlar bellek derleme görevinde yönlendirmeye çevrilir.


### 2026-11-13 · Bağımsız birim: Müşteri İlişkileri, sanal müşteri paneli (#198) — **KISMİ KABUL (Belge Müdürü taslağı; Genel Müdür ve sahip onayına açık)**

- **Kimden:** SNN-Destek-Gundemi. Sahip isteği (2026-11-13, sohbet): "bu uygulamanın diğer tüm projelerde de standart hale getirilmesi için gerekli talebi ilet". Proje PR'ları #68 (birim kuruldu) ve #69 (sahibin üç kararı) birleşti.
- **Dört şart:**
  1. Gerçek olay: **var.** 2026-11-13, destek listesi için altı PDF biçimi; Genel Müdür'ün izleyici okuması ve Uyum'un doğruluk denetiminden geçti, sahip "hiç beğenmedim" dedi. Sanal panel soruyu yakaladı.
  2. Ölçülmüş çıktı: **var, talep sahibinin ölçümü.** Sekiz sanal kişiden 0'ı "bana hangi destek uyar" diye anladı; ortak bulgular 8/8, 8/8, 5/8. Maliyet kişi başına 103.924–106.068 parça, toplam yaklaşık 840 bin. Rapor dosyası ve yöntem dosyası (`.claude/agents/musteri-iliskileri.md`, `ekip/musteri-iliskileri/YONTEM.md`, panel raporu) projeden salt okuma ile okundu (2026-11-13); sayılar tabloyla aynı çıktı. Bu depoda yeniden ölçülmedi, panel yeniden koşulmadı.
  3. Denenen alternatif: **var.** Destek Müdürü (gerçek kullanıcı sözü; iş farklı), Uyum (doğruluğa bakar, okurun anlamasına bakmaz), Genel Müdür'ün izleyici okuması (altı biçimde sorunu yakalamadı), proje notu (tek projeyi kapsar). Ad kalıbı projede çözülemez: kural standardın kendisinde.
  4. Kaç projeyi etkiliyor: **ölçülmedi, talep de "ölçmedim" diyor.** Bugün tek projede var. O proje `quality/data/family-projects.json` listesinde yok (2026-11-13). Kullanıcıya dönük içerik üreten aile projeleri sayılmadı.
- **Karar:** kısmi kabul. `standartlar/ekip-duzeni-standardi.md` içine "Bağımsız birimler" bölümü eklendi; "Ortak müdür adları" tablosundaki Destek satırına ve "Karışabilecek çiftler" listesine Müşteri İlişkileri notu, "Zorunlu değil" bölümüne bir madde girdi.
  - **Kabul edilen:** bağımsız birim sınıfı; ad ve kart adı (`musteri-iliskileri.md`) müdür kalıbının istisnası olarak; Destek ile karışmama notu; bağımsızlık maddeleri (yalnız Genel Müdür'den iş, yalnız ona rapor; öteki müdürlerle iş ve not alışverişi yok; içeriğe dokunmaz); tam panelin yöntemi (her kişi ayrı ajan, birim yönerge yazar ve sayar); panel büyüklüğünün projeye bırakılması; beş değişmez sınır; rapor içeriği.
  - **Daraltılan 1: panele gitmek zorunlu değil.** Talep (madde 6) "kullanıcıya gidecek içerik ya da ekran panele gider" diyordu. Bu her içerikte yaklaşık 840 bin parça demektir. Standart, panele gitme kararını Genel Müdür'e verdi; ilk kez seçilen biçim ya da şablon, sahibin geri çevirdiği içerik ve geri alınamaz içerik için gider; aynı şablonda yeni veri, yazım düzeltmesi ve iç belge için gitmez. Ölçüt tek vakadan türedi, sayılmadı; ikinci vakada gözden geçirilir. "Varsayılan tam panel" kuralı **panel yapılacaksa** geçerlidir (sahip kararı #69 korunur).
  - **Daraltılan 2: birim isteğe bağlı.** Hiçbir projeye birim kurma yükümü yok; kurmak isteyen projeye bölümdeki sınırlar geçer. Böylece kural iş düşürmez, makineye bir şey kopyalamaz, kapı eklemez.
  - **Daraltılan 3: "Yeri" genelleştirildi.** Talepteki "Tasarım'dan sonra, Uyum'dan önce" standartta "üretimi yapan müdürlerin işi bittikten sonra, varsa doğruluk ya da uygunluk denetiminden önce" oldu. Tasarım tabloda "kullanımda (1 proje)", Uyum "öneri"; her projede ikisi yok. Talepteki iki anlatım birbirini tutmuyor: gerçek olayda panel Uyum'dan **sonra** koştu, alternatif bölümü "Uyum'a gitmeden eledi" diyor. "Önce" sırasının gerekçesi mantıktır (panelin doğurduğu değişiklik son denetimden geçsin), vaka değil; standartta böyle yazıldı.
  - **Eklenen (talepte yok):** kişi ajanı taze açılır, `fork` olmaz (fork Genel Müdür'ün bağlamını taşır, bağımsızlığı bozar). Model Sonnet · orta, kişi başına yaklaşık 100 bin parça olduğu için Haiku'ya verilmez (`alt-ajan-standardi.md` Kural 9); "içerik kararı" satırı uygulanmaz. Alt ajan standardıyla çelişki yok: Kural 3, 4 ve 8 bölümde tek tek ele alındı; Kural 10'un 8'lik sınırı vakadaki panel büyüklüğüyle tutuyor (sınır varsayımdır).
  - **Alınmayan:** madde 7, ortak beceri. Yazılmadı; standartta yalnız adı anıldı. İkinci bir proje birim kurarsa ayrı iş olarak açılır.
- **Ad kalıbı değerlendirmesi:** istisna kabul edildi; gerekçesi sahibin kararı (ad farkı bağımsızlığı görünür kılar) ve zararının küçük olması: bu depoda kart adını `-muduru` ekine göre okuyan araç ya da kapı yok (2026-11-13 metin taraması; `skills/git-temizlik` kartları ada bakmadan okur). Risk: standartta "görev kartı adı serbest değildir" kuralının ilk istisnasıdır; ikincisi gelirse kalıp aşınır. Bu yüzden istisna yalnız sayılı birimler için yazıldı, yeni birim `standart-talep` ile gelir. Öteki aile projelerinin araçlarının kart adına bakıp bakmadığı ölçülmedi. Yönlendirme karışıklığı: "Müşteri Müdürü" Destek'e gider, "Müşteri İlişkileri" ayrı birimdir; Destek satırında ve "Karışabilecek çiftler" listesinde yazıldı.
- **Ölçülmedi:** panelin gerçek okurla uyumu (tek kanıt sahibin bir kabulü); tam ile hızlı panelin bulgu farkı (karşılaştırma yok, tam panel sahip kararı); hızlı panelin maliyeti; kaç aile projesi kullanıcıya dönük içerik üretiyor; aynı anda 8 kişi ajanının sorunsuz çalışıp çalışmadığı; alt ajanın alt ajan açamadığı iddiası (bu depoda doğrulanmadı); `Jakeschincariol/founder-skill` deposunun lisansı (talep MIT diyor, bu işte açılıp okunmadı).
- **Sahibe kalan adım:** yok (standart makineye kopyalanmaz). Sahip kararı gereken tek nokta: "panele gitmek zorunlu değil" daraltmasını onaylamak; Genel Müdür raporunda seçenekleri verir.
- **Komut ve yazma işi Genel Müdür'de:** commit, PR, #198'e yorum ve kapatma. SNN-Destek-Gundemi'nin aile listesine alınması Ölçüm Müdürü'nün işidir (`quality/data/family-projects.json` Belge'nin dosyası değil).

### 2026-11-10 · git-temizlik ilk deneme düzeltmeleri (#194) — **KABUL (Genel Müdür, talebin kapsamı içinde)**

- **Kimden:** SNN-Abacus-Core (açık depo), `/git-temizlik` becerisinin ilk denemesi, 2026-11-10.
- **Dört şart:** gerçek olay (ilk deneme: 0, 1 ve 2. adımlar komutları değiştirilmeden çalıştı, beş envanter komutu hata vermedi; pürüz çıktının ve talimatın içeriğinde), ölçülmüş çıktı (altı madde, her biri o projedeki çıktıyla), denenen alternatif (her pürüzün etrafından elle dolaşıldı; beceri ortak depodan geldiği için proje tarafında kalıcı çözüm yok), etki (beceriyi çalıştıran her proje; ölçüm yalnız SNN-Abacus-Core'da). Genel Müdür maddeleri SNN-Abacus-Core'da salt okuma ile yeniden üretti (2026-11-10); madde 5'te #69 o arada birleştiği için sayılar yeniden üretilemedi, mekanizma ölçüldü.
- **Karar, altı madde ve küçük not (hepsi `skills/git-temizlik/SKILL.md`):**
  1. KABUL. PR komutundaki `reviewDecision//"-"` boş metinde devreye girmiyordu (PR #74: boş metin). İfade `(if (.reviewDecision//"")=="" then "-" else .reviewDecision end)` oldu.
  2. KABUL. Adım 1'e "öteki dallar" satırı ve komutu eklendi: varsayılan dal dışında, açık PR'ı olmayan, ucu birleşmiş PR ucuyla aynı olmayan dallar. Silinmez, "karar" kutusuna gider. Tablo artık altı satır; `description`, başlangıç cümlesi ve brif şablonu aynı dilde tutuldu.
  3. KABUL. Alt bağımlılık uyarısında (`dependency.relationship = transitive`) "düzeltme var" yetmez: düzeltme üst paketin izin verdiği aralıkta mı denir; değilse "karar" kutusu. Vaka: uyarı #13, minimatch düzeltmesi 11.0.1, üç üst paketin son sürümü `^10.x` istiyor. Tablo komutuna `relationship` sütunu eklendi. Denetim Genel Müdür'ün sınıflandırmasındadır, müdüre verilmez (alt ajan standardı Kural 8).
  4. KABUL. Başlığında `TB-xxx` olan issue'nun kütük kaydı okunur; sahip kararıyla ertelenmişse dağıtıma girmez, tabloda "koddan kapanır, ertelenmiş" görünür. Vaka: TB-013 ve TB-015 ("bir sonraki ana sürüm").
  5. KABUL, kapsamı daraltılarak (aşağıda).
  6. KABUL. Kütük kapanışının sahibi projenin "Departmanlar" ve "Sınırlar" tablolarından bulunur; belge turunu yapan müdürden farklıysa kapanış o müdürün son PR'ına girer ya da ayrı tarife verilir. Adım 3.8 bölüm konumuna değil içeriğe ("commit ve PR adımlarını anlatan bölüm") atıf yapar. "Tek müdür" ifadesi "belge turunu tek müdür yapar" oldu; son turun kota etkisi korundu.
  - Küçük not: KABUL. Kota öngörüsü açık depoda (`isPrivate` false) atlanır.
- **Madde 5 daraltması ve gerekçesi:** Talep "geride olan ve denetimi eski PR birleştirmeden önce güncellensin" diyordu. Beceri bunu şöyle uygular: güncellik şartı olmayan depoda `BEHIND` görünmediği için geride kalma `compare` ile okunur (`behind_by`); geride olan PR'ın denetimleri **tur başlamadan önce** koşmuşsa birleştirmeden önce bir kez güncellenir. Bu turda denetimi koşmuş PR, yalnız geride diye yeniden güncellenmez. Gerekçe: aksi hâlde her PR yeniden güncellenir ve #191'in ilk pürüzü (her PR'da iki CI koşumu, Gunum-Var'da 14 PR için yaklaşık 70 dakika, talep sahibinin ölçümü) geri gelir. Ek karar: `compare` dal adıyla değil PR'ın uç commit'iyle (`headRefOid`) çağrılır. Dal adı dal silinince 404 verdi (SNN-Abacus-Core PR #74 birleşip dalı silinince ölçüldü); kısa SHA ile çağrı çalıştı. Çatal PR'ında SHA'nın bulunup bulunmadığı denenmedi; hata verirse beceri "okunamadı" yazar, geride saymaz.
- **Ölçülmedi:** öteki projeler ölçülmedi (yalnız SNN-Abacus-Core). Düzeltilmiş beceri yeniden koşulmadı. #69'un sayıları (denetim tarihi, geride kalma) yeniden üretilemedi. Çatal PR'ında `compare` çağrısı. "Öteki dallar" komutu SNN-Abacus-Core'da (sonuç boş) ve bu depoda (1 dal) çalıştı; kapatılmış-birleşmemiş PR'lı dalda denenmedi.
- **Sahibe kalan adım:** PR birleşince makinede canlı kopya tazelenir, sonra `node setup/setup-machine.js --uygula`.

### 2026-11-10 · /git-temizlik aile becerisi (#191) — **KABUL (sahip talimatı 2026-11-10)**

- **Kimden:** Gunum-Var.
- **Dört şart:** gerçek olay (2026-11-10, Gunum-Var: 33 açık issue, 4 açık PR ve 25 Dependabot uyarısı tek oturumda elle toplandı; süreç yazılı değildi, 14 PR birleşti, uyarı 0'a indi), ölçülmüş çıktı (oturum sonu `gh` sayımları; her PR'da iki CI koşumu, 14 PR için yaklaşık 70 dakika kota; `ekip/<müdür>/DURUM.md` 7 kez çakıştı; aile CI'ı iki PR'ı Türkçe dosya adı yüzünden kırdı), denenmiş alternatif (projede `ekip/genel-mudur.md` süreci kısmen anlatıyor; envanter, sınıflandırma, PR sırası ve brif şablonu yok; projeye özel beceri başka projeye taşınmaz), etki: en az dört proje, aynı gün (Gunum-Var, SNN-UI, SNN-ihale-ozet, SNN-Ihale-Maliyet-Teklif-Yonetimi). Sayılar talep sahibinin ölçümüdür; bu depoda yeniden ölçülmedi.
- **Karar:** kabul. `skills/git-temizlik/SKILL.md` (PR #192): envanter, sınıflandırma, dağıtım, PR döngüsü, belge turu, brif şablonu. Beceri projeye özel bilgiyi `ekip/genel-mudur.md` ve `.claude/agents/` dosyalarından okur; ekip düzeni yoksa `proje-kur`'a yönlendirir ve yalnız envanter çıkarır.
- **Standartla ayrışan yerler (standart kazandı):** (1) Talepteki "her PR güncelle, CI bekle, birleştir" sırası `es-zamanli-calisma-standardi.md` §7 ile birleşti: zorunlu denetimli depoda `--auto`, değilse elle birleştirme; dal yalnız sırası gelen PR için güncellenir, böylece ikinci CI koşumu doğmaz. (2) Dependabot uyarısının sınıflandırması Genel Müdür'de kalır, müdüre yalnız paket yükseltme kodu gider (`alt-ajan-standardi.md` Kural 8). (3) Dependabot PR'ını kapatma yalnız yerini alan PR için; başkasının PR'ına dokunulmaz (`es-zamanli-calisma-standardi.md` §1 madde 4).
- **Becerinin eklediği, talepte olmayan tek kural:** çalışan kapsamda, yüksek ya da kritik önemde, düzeltmesi olmayan Dependabot uyarısı kapatılmaz; sahibin kararına gider. Riski kabul etmek sahibin işidir. Beğenilmezse beceriden tek madde çıkarılır.
- **Kısıtlar:** Ölçülmedi: beceri uçtan uca koşulmadı; ilk deneme Gunum-Var'da olacak. Aynı anda kaç ajanın ağır testte güvenli olduğu, koşum başına kota ve `strict`'in kotaya etkisi de ölçülmedi.
- **Sahibe kalan adım:** makinede canlı kopya tazelendikten sonra `node setup/setup-machine.js --uygula` (beceri `~/.claude/skills` altına kopyalanır).

### 2026-11-10 · Jest kapanış hatası: yerel kontrol çıktıyı da okusun (#178) — **KABUL (Genel Müdür, sahip vekâleti 2026-11-10)**

- **Kimden:** SNN-Games-Pulmaca.
- **Dört şart:** gerçek olay (PR #147, 2026-11-05: `quality/local-check.js` üç commit için "geçti" dedi, CI üçünde kırmızı oldu; her koşum yaklaşık 8,5 dakika), ölçülmüş çıktı (CI `npx jest --ci` çıkış 1; yerel tam çalıştırma çıkış 0, kapanış hatası satırı 2; yerel tek dosya çıkış 1), denenmiş alternatif (Pulmaca PR #149: projede `jestGuard.cjs` Jest çıktısını okuyor, kasıtlı kaçak testle çıkış 1; bu yalnız Pulmaca'yı korur), etki (Jest kullanan diğer gerçek proje: Gunum-Var; Vitest kullanan 9 proje ölçülmedi).
- **Karar:** `quality/local-check.js` test komutunun çıktısını okur ve `Jest environment has been torn down` ile `Cannot log after tests are done` satırlarında kalır. Çıkış kodu 0 olsa da kalır. Kod işi Yazılım Müdürü'nde; bu kayıt yalnız kararı yazar.
- **Kısıtlar:** (1) Yalnız Jest'in bu iki ifadesi kapsanır. Vitest'te aynı körlük var mı ölçülmedi; Vitest kapsama alınmaz. (2) CI'ın tek süreçte koşmasının yerel/CI farkının sebebi olduğu talepte "en olası" diye geçiyor, ölçülmedi. (3) `--runInBand` seçeneğinin yerel süreyi ne kadar uzattığı ölçülmedi. (4) Pulmaca'daki `jestGuard.cjs` kopyasının kaldırılması o projenin işidir; bu depodan dokunulmaz.
- **Sahibe kalan adım:** yok.

### 2026-11-10 · Aynı hedefe ikinci yabancı anahtar PostgREST gömmesini kırar (#131) — **KABUL (Genel Müdür, sahip vekâleti 2026-11-10)**

- **Kimden:** haftalık bellek derleme görevi (2026-10-10). Önceki karar: aynı gün BEKLET (aşağıda 2026-10-10 kaydı).
- **Dört şart:** gerçek olay (Gunum-Var 2026-09-16 `group_members.pending_user_id → users`, ana sayfa, grup listesi ve grup detayı kırıldı; GHS-Panel 2026-10-01 `inbound_documents.archived_by → settings_users`, Gelen belgeler ve dekont işçisi yaklaşık 1 dakika kırıldı), ölçülmüş çıktı (PGRST201 "more than one relationship" hatası, iki projede), denenmiş alternatif (iki projenin kendi notu var; ikincisi birincinin dersini miras almadı), etki: iki proje.
- **Neden değişti:** Sahibin 2026-10-10 "beklet" kararı şunu şart koşuyordu: üçüncü projede görülürse ya da bir kez daha iş kaybı doğurursa standarda girer. 2026-11-09 sayımında hâlâ iki proje var; şart gerçekleşmedi. Karar, sahibin 2026-11-10 vekâletiyle Genel Müdür'ündür, sahibin kendi kararı değildir. Gerekçe: iki bağımsız canlı kırılma (15 gün arayla, ikincisi birincinin dersini almadı); kural üç satırlık kontrol listesi maddesi; projelere iş düşürmüyor; geri alması tek satır.
- **Karar:** `standartlar/kod-inceleme-kontrol-listesi.md` içine yeni "Veritabanı göçü" bölümü, üç madde: (1) yeni `REFERENCES` satırında ikinci ilişki ve yön belirtmeyen gömme araması, (2) gömme varsa düz `uuid` ya da bağ adıyla yazıp yayınlama, anahtarı sonra ekleme, (3) canlı göçten hemen sonra gerçek REST gömme sorgusu denemesi.
- **Kısıtlar:** `olcum-standardi.md`'ye "göç sonrası uygulama sorgusu" maddesi eklenmedi (talepte "isteğe bağlı"; vaka henüz üçüncü projede yok). Kapı kurulmadı; kural yalnız talimattır. Üçüncü proje ya da yeni iş kaybı olursa kapıya çevirme düşünülür.
- **Sahibe kalan adım:** yok. Vekâletle verilen karar, sahip isterse tek bölümün kaldırılmasıyla geri alınır.

### 2026-11-10 · Canlı veritabanı: adıyla anan onay (#167) ve bağlayıcı erişimi (#172) — **KABUL (Genel Müdür, sahip vekâleti 2026-11-10)**

- **Kimden:** haftalık bellek derleme görevi: #167 (2026-10-19), #172 (2026-11-02). İki talep tek bölümde, iki alt konu ayrı.
- **Dört şart, #167:** gerçek olay (Gunum-Var 2026-10-07: MCP `execute_sql` ile DELETE/UPDATE engellendi; SNN-Portfoy-Yonetimi 2026-10-12: `apply_migration` üç kez takıldı, TB-033), ölçülmüş çıktı (Gunum-Var'da okuma ve `begin … rollback` çalıştı; Portföy'de "hepsi evet" geçmedi, işlemi adıyla anan cümle geçti), denenmiş alternatif (SQL dosyası, sahip SQL Editor'de çalıştırır), etki: iki proje.
- **Dört şart, #172:** gerçek olay (SNN-Abacus-Core 2026-08-31, Gunum-Var 2026-10-20 ve GHS-Panel 2026-10-28 notları aynı olayı üç farklı yorumla yazıyor; ilk not "listeye bakma", üçüncü "önce listeye bak" diyor), ölçülmüş çıktı (2026-11-02, salt okuma: `list_projects` tek proje döndürdü; Gunum-Var koduyla `get_project` `MCP error -32600: You do not have permission` verdi), denenmiş alternatif (notları tek tek düzeltmek tek projeyi kapsar), etki: üç proje.
- **Karar:** `es-zamanli-calisma-standardi.md` §8 "Canlı veritabanı işlemi", §7'den sonra. İki alt konu ayrı: §8.1 işlemi adıyla anan onay (adıyla anma sahibin gerçek onayıdır, denetleyiciyi geçirme hilesi değildir; işlem önce `begin … rollback` ile sınanır; denetleyici yine engellerse işlem tek SQL dosyasında toplanır, sahip SQL Editor'de çalıştırır); §8.2 erişim (önce `list_projects`; "You do not have permission" sunucu yanıtıdır, denetleyici engeli sayılmaz; erişim yoksa sahibe iki seçenek; bellek notuna "erişim var/yok" yalnız tarihli ölçüm). Engeller farklı olduğu için çözümleri ayrı yazıldı.
- **Talepten fark:** #167 önerisindeki "Kural önce canlıda `begin … rollback` ile sınanır" ifadesi "İşlem önce `begin … rollback` ile sınanır" oldu: sınanan kural değil işlemdir.
- **Pano sorusu kapandı:** "Talep #167'ye Gunum-Var'ın yeni bilgisi (MCP ile okuma da engelli) eklensin mi?" sorusu. 2026-11-02 ölçümü o bilginin #172'ye ait olduğunu gösterdi: izin denetleyicisi değil, sunucu yanıtı. #167'ye eklenmez.
- **Ölçülmedi:** bağlayıcının hangi hesaba yetkili olduğu (GHS-Panel notundaki "başka hesap" doğrulanmadı); yeniden yetkilendirmenin sorunu çözdüğü. Standartta madde 3'ün birinci seçeneği "denenmemiş yol" diye yazıldı. Denetleyicinin canlı yazmayı geçirdiği eski tarihten (GHS-Panel 2026-09-26) bu yana ne zaman değiştiği de ölçülmedi.
- **Ev kâğıdı:** işaretli bloğa tek cümle eklendi ("Canlı veritabanına dokunmadan önce aynı standardın §8'i okunur."). Yeni blok ve başlık açılmadı. Toplam talimat sınırı (1200 kelime) aşılmasın diye "PR birleştirme" bölümünün giriş cümlesi kısaltıldı ("Aynı standart, §7. Proje sahibi 2026-10-17'de verdi (#164)."); davranış değişmedi, geçmiş bilgisi §7'de ve 2026-11-09 kararında duruyor. Toplam 1198 kelime; sınır yükseltilmedi.
- **Sahibe kalan adım:** `node setup/setup-machine.js --uygula` (işaretli blok değişti).

### 2026-11-10 · Ölçü standardı §3 madde 2: tam kare fotoğraf (#177) — **KABUL (Genel Müdür, sahip vekâleti 2026-11-10)**

- **Kimden:** SNN-Games-Pulmaca.
- **Dört şart:** gerçek olay (Pulmaca şehir videolarında fotoğraf tam kare; `konya-ig.mp4` 9. saniyede telefon gövdesi y 1770'e iner), ölçülmüş çıktı (`safe_zone.py` ile `konya-ig.mp4@1`, `@5`, `@9`, `@14`, `@17`: telefon ekranının altı yaklaşık y 1742, gövdesinin altı yaklaşık y 1772, `reels-bottom-left` y 1709'da başlıyor, okunması gereken en alt yazı yaklaşık y 1695'te bitiyor), denenmiş alternatif (proje rehberine istisna yazmak madde 4'e uymuyor, madde 4 yalnız yazıyı kapsıyor; fotoğrafı kırpmak tam kare 9:16'yı olanaksız kılıyor; telefonu yukarı almak 81 ilin videosunu yeniden üretmeyi gerektirebilir ve sahip 5 Kasım'da olduğu gibi kalmasına karar verdi), etki: tam kare fotoğraf ya da video kullanan her proje; başka proje ölçülmedi.
- **Karar:** `sosyal-medya-olcu-standardi.md` §3 madde 2 fotoğrafı ve okunması gerekmeyen görüntüyü dışarıda bırakır: "Düğmelerin altına girebilir, ama okunması gereken parçası girmez." Madde 3 değişmedi. Standarda gerekçe paragrafı ve §8'e sınır satırı eklendi.
- **Kısıtlar:** Kapsam yalnız Pulmaca'nın Konya videosunun ölçümüne dayanır. Öteki şehir videoları ve başka projeler ölçülmedi. Madde 2'deki "telefon görüntüsü" ifadesi metinden çıktı; telefon gövdesi "okunması gerekmeyen görüntü" sayılır, telefon ekranındaki okunan yazı madde 3'e tabi kalır.
- **Sahibe kalan adım:** yok. Bu standardın işaretli bloğu değişmedi.

### 2026-11-09 · CI yeşilse otomatik birleştirme ortak süreç — **KABUL (sahip kararı)**

- **Kimden:** proje sahibi: "ci yeşil ise otomatik birleşebilir. bunu artık ortak bir süreç haline getirelim. github da bir ayar yapılması gerekiyorsa yapılsın".
- **Dört şart:** gerçek olay (SNN-Standartlar PR #183: CI yeşildi, oturum bekledi, sahibin ayrıca "birleştir" demesi gerekti), ölçülmüş çıktı (2026-11-09 GitHub salt okuma, 16 aile projesinin birleştirme ayarı), denenmiş alternatif (elle birleştirme: oturum CI'ı beklemek ya da sahibin haber vermesi gerekiyor; `--auto` kapı tarafından reddediliyordu), etki: 16 projenin 9'unda açık, 7'sinde kapalı (ayar geri okundu).
- **Sahip eki:** "sen buraan yay": ayar bu oturumdan aile depolarına yayıldı, yalnız GitHub ayarı.
- **Karar:** `es-zamanli-calisma-standardi.md` işaretli bloğunda madde 5 ve 6 değişti. Depoda zorunlu denetim ve otomatik birleştirme açıksa Claude PR'ı açınca `gh pr merge <no> --auto` ve yöntem bayrağını kendisi çalıştırır; madde 2'deki engellerde açılmaz. Sahibe PR açılınca "CI yeşil olunca kendiliğinden birleşecek" denir. §7'ye gerekçe, depo ayarı (üç adım) ve ölçüm eklendi.
- **Talepten fark:** zorunlu denetimsiz depoda `--auto` yasak (denetim beklemeden birleşebilir); gizli depoda `strict` ("dal güncel olsun") şart. Elle birleştirmedeki tek mesaj kuralı aynen kaldı.
- **Sahibe kalan adım:** `node setup/setup-machine.js --uygula` (işaretli blok değişti).

### 2026-11-09 · Genel Müdür düzeni çerçeve standardı (#181) — **KABUL**

- **Kimden:** talep #181 (vakası iki projede: SNN-Games-Pulmaca, Gunum-Var); karar proje sahibinin.
- **Dört şart:** gerçek olay (SNN-Games-Pulmaca 2026-11-05 ve Gunum-Var 2026-11-08 aynı düzeni kurdu, Gunum-Var Pulmaca'yı örnek aldı; proje notları `pulmaca-ekip-duzeni.md` 2026-11-05, `ekip-duzeni-kuruldu.md` 2026-11-08), ölçülmüş çıktı (Genel Müdür'ün 2026-11-09 GitHub salt okuma ölçümü: üç projenin `ekip/` klasör listesi), denenmiş alternatif (proje notu tek projeyi kapsıyor; Gunum-Var düzeni Pulmaca'dan elle kopyaladı), etki: 16 aile projesinin 7'sinde müdür kartı var (2026-11-09).
- **Sahip eki (2026-11-09):** müdür adları ortak olsun; ad tablosu ve öneri rehberi eklendi. Veri ve Veritabanı müdürleri sahip kararıyla Veritabanı Müdürü adında birleşti; Portföy'e kart adı işi düşer.
- **Karar:** yeni `standartlar/ekip-duzeni-standardi.md`, çerçeve olarak: dört maddelik ortak iskelet, zorunlu departman listesi ya da dosya adı yok. Ayrı dosya, çünkü konu eş zamanlı çalışmadan farklı. İşaretli blok yok, ev kâğıdına gitmez, makineye iş düşmez. `alt-ajan-standardi.md` işaretli bloğun dışında tek cümleyle bağlandı.
- **Talepten fark:** talepteki "açılışta yalnız `genel-mudur.md` ve `PANO.md` okunur" maddesi iskelete girmedi. Sahip kararındaki dört maddede yok ve dosya adı dayatır. Standartta "projeye bırakılan" olarak anılır.
- **Sahibe kalan adım:** yok.
- **Sahip kararı, beceri (2026-11-09):** düzen `/proje-kur` içine gömülmedi; `skills/proje-kur/SKILL.md` kurulum sonunda tek soru sorar, evet denirse standarda göre ayrı PR'la kurar. Aynı değişiklikte beceriye otomatik birleştirme adımı eklendi ve eski birleştirme satırı (onay şartı koyan) §7'ye bağlandı.

### 2026-11-05 · Sosyal medya içerik ölçüleri aile standardı olsun (#175) — **KABUL (düzeltmeyle)**

- **Kimden:** SNN-Games-Pulmaca. Kapsamı proje sahibi seçti: standart + ortak araç.
- **Dört şart:** gerçek olay (2026-11-03 denetimi: Reels'te logo ve adres okunmuyor, şehir videolarında çipler arayüzün altında), ölçülmüş çıktı (Meta sayıları, canlı iPhone ölçümü), denenmiş alternatif (proje rehberi yalnız o projede görünür), etki: talep tek üretici diyordu; ölçümde ikinci üretici çıktı, `Sosyal-Medya/gunum-var/instagram` aynı biçimleri kullanıyor.
- **Karar:** `standartlar/sosyal-medya-olcu-standardi.md`, `quality/safe_zone.py`, `quality/data/social-media-sizes.json`. Yenileme `OLC-002` kaydıyla makineye bağlandı. Ev kâğıdına tek paragraf işaret gider.
- **Talepten fark:** (1) 122 piksel `turetilmis` etiketiyle girdi; Instagram sayısı değil. (2) Reklam sayısı ile canlı ölçüm ayrıldı, %20/%35 çelişkisi yazıldı. (3) Araç taşınırken sayılar koddan veri dosyasına alındı, ızgara kırpması ve 1440×2560 eklendi, test yazıldı. (4) `.py` dosyalarını kod dili tarayıcısı taramaz; araçtaki adlar elle İngilizce yazıldı.
- **Tüketiciye kalan:** Pulmaca oturumu kendi `guvenli-bolge.py` kopyasını kaldırır, rehberindeki yolları ve sayı kaynağını günceller. Bu depodan dokunulmaz.
- **Sahibe kalan adım:** ev kâğıdı için `node setup/setup-machine.js --uygula`.

### 2026-10-17 · CI yeşilse Claude PR'ı kendisi birleştirir (#164) — **KABUL**

- **Kimden:** SNN-Piyasa-Core; kuralı proje sahibi bütün oturumlar için istedi.
- **Dört şart:** gerçek olay (Piyasa-Core PR #71 birleştirmesi otomatik mod denetimine takıldı), ölçülmüş çıktı (`gh pr checks` ve engel mesajı), denenmiş alternatif (izni Claude'un eklemesi engellendi; proje rehberi tek projeyi kapsar), etki: kaç projede durduğu ölçülmedi.
- **Karar:** `es-zamanli-calisma-standardi.md` işaretli bloğuna "PR birleştirme" bölümü, §7 gerekçe. Ev kâğıdına mevcut kaynakla gider; yeni kaynak eklenmedi.
- **Talepten fark:** "oturumun kendi projesi" sınırı (oturum sınırı kuralı), auto-merge yasağı ve sahibe haber eklendi. SNN-Standartlar'ın 2026-10-14 tarihli proje belleğindeki koşullar buraya taşındı.
- **Sahibe kalan adım:** `~/.claude/settings.json` → `permissions.allow` → `"Bash(gh pr merge:*)"`. İznin otomatik mod denetimini aştığı ölçülmedi.


### 2026-10-15 · En küçük tam değişiklik kuralı (#160) — **KABUL (sahip kararıyla istisna)**

- **Kimden:** Proje sahibi; dış depo incelemesinden doğdu (Ponytail, `github.com/DietrichGebert/ponytail`, MIT, v5.2.0).
- **Karar:** Yeni `standartlar/en-kucuk-tam-degisiklik-standardi.md`; işaretli bölümü ev kâğıdına beşinci kaynak olarak kopyalanır ("Kod yazarken").
- **Dört şarttan istisna:** gerçek olay ve ölçülmüş çıktı yok. Sahip bilerek kabul etti: "bu benim kararım, ölçüye gerek yok." İstisna **emsal değildir**; başka talepler dört şartla değerlendirilmeye devam eder.
- **Vaka olmadığı için:** kural yalnız talimattır. Kontrol listesine madde eklenmedi (liste yalnız vakada yanmış konuları alır). Makineye bağlanabilecek üç madde standartta yazılı; ilk gerçek vakada kapıya çevrilir.
- **Alınmayanlar:** İngilizce `shortcut:` yorumu, ayrı borç defteri, alt ajan kancası, kipler, kendiliğinden güncellenen eklenti. Gerekçeler standartta.
- **Ölçüm:** yapılmadı; plan `docs/teknik-borc.md` → TB-009.

### 2026-10-12 · Bellek derleme görevinin açtığı iki talep (#140, #142)

- **Kimden:** Haftalık bellek derleme görevi (ikinci çalışma, PR #141); karar proje sahibinin ("1 ve 2 evet").
- **#140 Arayüzde amber/turuncu uyarı rengi yok — KABUL.** Yeni `arayuz-standardi.md`; işaretli bölümü ev kâğıdına dördüncü kaynak olarak kopyalanır + kontrol listesi maddesi. İki projede (GHS-Panel 2026-09-16, SNN-Siparis 2026-09-25). #131 de iki projedeydi ve BEKLET almıştı; fark: #131 teknik ders, bu sahibin kendi tercihi ve bedeli ölçülmüş (sahip ikinci projede yeniden söyledi, ekran geri çevrildi).
- **#142 Envanter işlenmiş notları tekrar adayı sayıyor — KABUL.** `quality/memory-inventory.js` emekli ve yönlendirme notlarını ayrı sayar, kopyaları ayrı gösterir (#143). Gerçek veride 130 not / 14 küme → 84 not / 1 küme / 2 kopya grubu; düşen kümelerin hepsi işlenmiş not ya da kopya.

### 2026-10-10 · Bellek derleme görevinin açtığı sekiz talep (#127–#134)

- **Kimden:** Haftalık bellek derleme görevi (ilk çalışma, 110 not, 14 küme); karar proje sahibinin ("önerdiğin gibi yap; #130'da kararı sen ver").
- **#127 Yan bulgu kütüğe, asıl işe dön — KABUL.** `teknik-borc-standardi.md` yeni bölüm + kontrol listesi. Üç projede dört uyarı.
- **#128 Oturum yalnız kendi projesinden sorumlu — KABUL.** `es-zamanli-calisma-standardi.md` §6, ev kâğıdına kopyalanır; açılış satırına "bilgi içindir" notu.
- **#129 "Çalıştır" düğmesi: klasör değişimi aynı blokta — KABUL.** `iletisim-standardi.md` komut bölümü; tek komut tek blok kuralının tek istisnası.
- **#130 Actions kotası: düzeltme turunda gönderim yok — KISMEN.** Madde 8'e "bitince = tur bitince, önce yerel kapı" eklendi. "Kota doluyken hiç gönderme" rejimi kalıcı kural **olmadı**: kota 2026-10-10'da %14, ödeme sorunu 2026-10-08'de çözülmüş; kota kapısı eşikte zaten uyarıyor, o günkü karar sahibin. Piyasa-Core'daki "sahip aksini söyleyene kadar push yok" notu emekliye ayrıldı.
- **#131 İkinci yabancı anahtar PostgREST gömmesini kırar — BEKLET.** Teknik Supabase dersi, iki proje. Üçüncü projede ya da ikinci iş kaybında girer; talep açık, görev her hafta sayar. **→ 2026-11-10'da KABUL oldu (sahip vekâleti), bkz. 2026-11-10 kaydı (#131).**
- **#132 Bekçi metni okur, dalı oturum klasöründen alır — KABUL.** `es-zamanli-calisma-standardi.md` §3 "Bilinen davranış". Görevin kendisi de aynı tuzağa düştü.
- **#133 Kapı yeşil mi: çıkış koduna bak — KABUL.** `olcum-standardi.md` Kural 1 altına "Komut çıktısı" + kontrol listesi. Üç projede aynı tuzak.
- **#134 Rol: kodu Claude yazar, Gemini emekli — RET.** Artık varsayılan durum; kural gerektirmez. İki not sonraki derleme turunda emekliye ayrılır.
- **Ders:** sekiz talebin altısı "beceri ya da tek projenin rehberi söylüyordu, standart yazmıyordu" biçimindeydi. Beceri metni kural değildir; projeler onu miras almaz.

### 2026-09-24 · Diff kapısı var olan adın kullanımını yeni ad sayıyor — **KABUL (uyarı olarak)**

- **Kimden:** SNN-Yonetici-Ozeti oturumu (issue #100)
- **Tür:** kural-degisikligi
- **Talep:** PR #29, yeni bir test dosyasında projede **zaten tanımlı** Türkçe tiplerin alanlarını
  kullandı (içe aktarma, nesne anahtarı, alan okuma). Kapı **62 bulgu / 23 ad** ile kırmızıydı; hiçbiri
  PR'da tanımlanmamıştı, PR'da yeni tanımlanan adların hepsi İngilizceydi. Türkçe tipli projede
  neredeyse her PR kırmızı yanıyordu.
- **Yeniden üretildi:** aynı dalda 62 / 23, birebir. 23 adın her biri tabanda 3 ile 813 kez geçiyor.
  PR'daki `for (const sinif of allSections)` satırı yeni tanım gibi görünüyordu; tabanda da vardı,
  yalnız dönülen liste değişmişti.
- **Kök neden:** hata değil, #88 kararının bilinçli sonucu. Kod "var olan Türkçe adın yeni kullanımı da
  yakalanmalıdır" diyordu. Yeni dosyada her kullanım, adın sayısını 0'dan yukarı çıkarıyordu.
- **Karar:** proje sahibi üç seçenek arasından **"kullanım uyarı olsun, PR'ı kırmızıya çevirmesin"**
  seçeneğini seçti. Bildirenin önerisi ("kullanım hiç sayılmasın") olduğu gibi alınmadı: borcun ne
  kadar yayıldığı görünmez olurdu. Sayısı artan ad artık üç sınıfa ayrılır:
  - **kırmızı:** tabanda depoda **tanımlayıcı olarak** hiç bulunmayan ad (yalnız yorumda ya da dizgede
    geçen kelime "var" sayılmaz), ya da var olan adın **yeni tanımı**;
  - **uyarı:** var olan adın kullanımı (içe aktarma, alan okuma, nesne anahtarı, çağrı);
  - SQL dosyalarında sınıflama yok, eski davranış.
- **Uygularken çıkan:** ilk sürüm tanımı yalnız `const/let/var/function/class/interface/type/enum`
  ile tanıyordu. Aile ölçümünde uyarıya kaçan gerçek yeni tanımlar bulundu: parametre
  (`saglikliDurum(piyasaZamani = …)`) ve yapı bozma (`const [yil, ay, gn] = …`). Tanım dedektörü
  genişletildi; kaçan 38 bulgu kırmızıya döndü.
- **Sonuç (10 tüketici, son 137 birleştirme, eski ve yeni tarayıcı gerçek dosyalar üzerinde):**
  kırmızı birleştirme 26 → 23; kırmızı bulgu 1.723 → 820; uyarıya taşınan 903; **kaybolan bulgu 0**.
  Yeşile dönenler: Piyasa-Core 54307f7, Yönetici-Özeti 671683f, trade-kasa 9827b4f. PR #29: kırmızı 0,
  uyarı 62. Uyarıya taşınan 903 bulgunun 42'si tek tek okundu, hepsi kullanım; tamamı okunmadı.
- **Bilinen sınır:** tanım dedektörü satır tabanlı bir sezgidir, ayrıştırıcı değildir. Yapı bozmadaki
  anahtar (`{ hesapKodu: code }`) da tanım sayılır; belirsizlikte kırmızıya düşer.
- **Yan gözlem de düzeltildi:** yeni dosyanın tabandaki hâli okunurken git'in `fatal: path … exists on
  disk, but not in <taban>` satırı her yeni dosyada CI günlüğüne sızıyordu. Artık susturuluyor (testli).
- **Tüketici doğru yaptı:** susturmayı, satır bölmeyi, `any` ile dolanmayı ve testi atlamayı ayrı ayrı
  gerekçelendirerek reddetti; kaç projeyi etkilediğini **ölçmediğini** açıkça yazdı.

### 2026-09-23 · Diff kapısı yeniden adlandırma PR'ını cezalandırıyor — **KABUL**

- **Kimden:** trade-kasa oturumu (issue #88)
- **Tür:** yanlış-alarm
- **Talep:** trade-kasa PR #44, 14 test dosyasında 56 Türkçe adı İngilizceye çevirdi (`--tumu`:
  464 → 194 bulgu). Diff kapısı yine de **kırmızıydı**: değişen satırda duran, PR'ın dokunmadığı
  eski adlar (`maxRiskYuzdesi` …) "eklendi" sayılıyordu. **Türkçe adı azaltan PR kırmızı yanıyordu.**
- **Kök neden:** satır bazlı diff "satır değişti" ile "ad eklendi" arasında ayrım yapmıyordu.
- **Karar:** **Kabul.** Bildiren iki ölçüt önerdi; **proje sahibi "sayı arttı mı"yı seçti**:
  eklenen satırdaki ad, yalnız **dosyadaki sayısı tabana (ortak ata) göre arttıysa** bulgudur.
  "Tabanda var mı" ölçütü seçilmedi: o ölçütle var olan Türkçe bir ad aynı dosyaya 50 kez daha
  yazılsa kapı sessiz kalırdı. Taşınan dosyada tabandaki eski yol okunur.
- **Bilinen sınır:** git taşımayı ancak içerik %50'den fazla aynıysa tanır. Hem taşınıp hem büyük
  ölçüde değişen dosyada eski davranış sürer. Kapı orada gevşemez, katı kalır.
- **Sonuç (11 proje, son 214 commit):** diff bulguları 6.087 → 5.694; **yeni çıkan 0**. Bildirilen
  PR: 34 → 0. Düşenler, değişen satırda sayısı artmadan duran eski adlar; `--tumu` hâlâ gösterir.
  393 düşen bulgunun hepsi okunmadı (Portföy ve trade-kasa tamamen, Piyasa-Core ~30,
  Yönetici-Özeti ~100 örnek).
- **Tüketici doğru yaptı:** satırları bölerek kuralı dolanmayı ve şema alanlarını sırasından önce
  çevirmeyi **reddetti**; "temizliğin sırasını turnike belirlememeli" dedi. Etki kapsamını
  ölçmediğini açıkça yazdı.
- PR #89.

### 2026-09-23 · Şablon ortasındaki satırda interpolasyon dizgesi taranıyor — **KABUL**

- **Kimden:** SNN-Ihale-Maliyet-Teklif-Yonetimi oturumu (issue #87 — #76'nın kalan ucu)
- **Tür:** yanlış-alarm
- **Talep:** `renderDemoReport.ts:55` — çok satırlı şablonun ortasında
  `${d.finding === null ? "Açıklanamadı" : …}`. Dizge ekran metnidir; projedeki **tek** bulguydu
  ve uyum ölçütünü (`kod-dili-kaydi`) boşuna tetikleyip issue açtırıyordu (İhale #101).
- **Kök neden:** satır şablonun **ortasında** başlayınca yalnız şablon soyucu çalışıyordu;
  `${…}` içindeki dizgeyi soyan kural yorum kesicideydi ve o yol hiç çağrılmıyordu. #76'nın
  tek satırlık durumu çözüp satırlar arası durumu atladığı yer. Yalnız `=` içeren
  interpolasyonda görünüyordu, çünkü `=` yoksa JSX ayıklayıcısı dizgeyi tesadüfen atıyordu.
- **Sonuç (11 proje, `--tumu`):** 19.622 → 19.608; **düşen 14 bulgunun 14'ü okundu**, hepsi
  `${…}` içindeki dizge değeri (`'Satışçı'`, `'gunluk'`, `'ARTIŞ'` …). Düşen gerçek ad: **0**.
- **Tüketici doğru yaptı:** kodu değiştirmeyi (ekran metnini İngilizceye çevirmek kurala aykırı),
  susturmayı (2026-09-18 reddi) ve olmayan borcu kütüğe yazmayı ayrı ayrı gerekçelendirerek
  reddetti; arama kalıbının dar olduğunu ve başka yazımları **ölçmediğini** yazdı.
- PR #89.

### 2026-09-23 · Yayılım yeni PR açarken eskileri kapatmıyor — **KABUL**

- **Kimden:** SNN-Abacus-Core oturumu (issue #79, 2026-09-19 · ek ölçüm 2026-09-23)
- **Tür:** yeni-kural
- **Talep:** Çekirdek bir günde beş sürüm yayımladı; her yayılım yeni PR açtı, **eskisini
  kapatmadı**. 8 tüketicide **25 açık PR** yığıldı; Gunum-Var'da altısı da aynı tabandan (3.2.0).
- **Zarar görsel değil:** listeden `4.0.0`'ı seçen bir gözden geçiren, `4.1.1`'deki düzeltmeyi
  **almamış** olur. O düzeltme `dotAsDecimal`'daki **1000 kat sapmayı** kapatıyordu ve risk
  hesabına giriyordu.
- **Karar:** **Kabul.** Kural tek cümle: *bir tüketicide aynı anda yalnız bir açık çekirdek
  güncelleme PR'ı bulunur — en güncel olan.*
- **Bana bırakılan iki karar:**
  1. **İnceleme görmüş PR ne olmalı?** İlk uygulamada "kapatma, bildir" seçilmişti; **proje sahibi
     2026-09-23'te bildirenin önerisini seçti: yine kapatılsın.** Gerekçe: açık kalan eski PR tam
     da bu talebin şikâyet ettiği riski sürdürür. Ama **sessizce kapatılmaz** — PR'ın dokunulmuş
     olduğu hem çıktıda hem kapatma yorumunda yazılır ve *"kaybolmasını istemediğiniz bir değişiklik
     varsa yeni PR'a taşıyın"* denir.
  2. **Dal silinsin mi?** **Hayır.** Bildiren silmenin bilgi kaybettirmediğini ölçmüştü ve haklı
     (göç notları yeni PR gövdesinde toplanıyor), ama silme **geri alınamaz** bir iştir ve bu
     aracın işi değildir. Araç kapatır, silmez.
- **İki önek birden aranır** (`core/` ve `cekirdek/`): bildiren elle temizlikte yalnız `core/`
  arayıp bir PR'ı kaçırmıştı (Gunum-Var #176).
- **Uygularken çıkan sessiz kusur:** `commits,reviews` alanlarını 100 PR için birden istemek
  GitHub'ın GraphQL düğüm sınırını aşıyor ve çağrı **komple** başarısız oluyor. İlk sürüm hatayı
  yutup boş liste döndürdü: temizlik *"aşılmış PR yok"* dedi ve **üç açık PR duran bir depoyu
  sessizce atladı**. İki adıma bölündü; okunamayan depo artık bildiriliyor ve çıkış kodu 1 veriyor.
- **Üçüncü karar (2026-09-23):** tüketici **zaten güncelse** ne olacak? Eski tasarımda o durumda
  yeni PR açılmadığı için eski açık PR'lar **sonsuza kadar** açık kalıyordu. Proje sahibi kararı:
  **onlar da kapatılsın.** Kurum deposundaki iki PR tam bu durumdaydı.
- **Kuru çalıştırma artık kapatmayı da yazar.** Eskiden yalnız `--temizle` kipinde görünüyordu;
  yayılımın kuru çalıştırmasında "şu PR'lar kapatılacak" satırı yoktu ve uygulama anı sürpriz olurdu.
- **Bugünkü yığılma kapandı:** bildiren `sinanbocek/*` tüketicilerini elle temizlemişti (14 PR +
  7 öksüz dal); kurum deposundaki üç PR'ı da o ekip 2026-09-23'te kendisi kapattı. Ölçüldü:
  `--temizle` artık *"aşılmış PR yok"* diyor.

### 2026-09-19 · Çok satırlı şablon dizgesinin gövdesi taranıyor — **KABUL**

- **Kimden:** SNN-Ihale-Maliyet-Teklif-Yonetimi oturumu (issue #76)
- **Tür:** yanlış-alarm
- **Talep:** `renderDemoReport.ts:66` — HTML üreten **çok satırlı** şablon dizgesinin ortasındaki
  satır taranıyor; satırda hiç tanımlayıcı yok, yalnız Türkçe ekran metni ve `${...}` var.
  Proje o gün geçişi bitirmişti: 32 bulgu → 3, kalan üçünün **hepsi** bu kusurdan.
- **Kök neden:** tarayıcı satır bazlıydı; çok satırlı şablonun orta satırlarında ters tırnak
  yoktur, o yüzden satır sıradan kod sanılıyordu.
- **İkinci kusur (bildirimde yoktu, düzeltirken çıktı):** `${...}` içindeki **kod hiç
  taranmıyordu**. `` `deger: ${toplamTutar}` `` satırındaki gerçek Türkçe ad **sessizce
  kaçıyordu**. Bildirimin istediği ayrım ikisini birden çözdü: *gövde atılır, `${...}` taranır.*
- **Sonuç:** **−22 yanlış alarm, +208 önceden kaçan gerçek ad** (11 proje).
- **Düzeltirken çıkan üç yapısal kusur — hepsini kendi kapımız yakaladı:**
  1. Yorumdaki ters tırnak şablon durumunu açıyordu (bu deponun kendi dosyası, 13 yanlış alarm).
  2. `` /`([^`\s]+)`/g `` gibi **düzenli ifade** gövdesindeki ters tırnak da öyle.
  3. Şablon içindeki **kesme işareti** (`%{pct}'si`) dizge sanılıp satırın kalanını yutuyordu;
     ölçümde gerçek bir ad (`eskiCariStr`) böyle kayboldu.
  Üçünün ortak sebebi **sabit sıralamaydı**: dizge, yorum ve düzenli ifade ayrı ayrı ve belirli
  bir sırada soyuluyordu; her sıralama bir diğerini bozuyordu. Üçü **tek yürüyüşe** alındı —
  hangi bağlamda olduğunu bilen bir geçiş, sıralama sorusunu ortadan kaldırır.
- **Bir yapay ad:** bitişik interpolasyonlar (`${a}/${b}`) arasındaki metin atılınca adlar
  yapışıp olmayan bir tanımlayıcı üretiyordu (`ceyrekStrt`). Ayırıcı eklendi.
- **Tüketici doğru yaptı:** susturmayı **denemediğini** ve **neden denemediğini** yazdı
  (2026-09-18 kararını okuyup farkını açıkladı), kendi projesindeki gerçek istisnaları ayrı
  gerekçelendirdi, ve kapsamı **abartmadı**: *"ayrıştırarak ölçmedim — sayı vermiyorum."*

### 2026-09-19 · Beceri kaynağı tek klasör — **KABUL**

- **Kimden:** SNN-Abacus-Core oturumu (issue #59)
- **Tür:** yeni-kural
- **Talep:** Çekirdek kendi `abacus-talep` becerisini yazdı, ama `~/.claude/skills` altına
  **yalnız SNN-Standartlar** yazıyor. Beceri kaynağı liste olsun.
- **Eleme gösterilmiş:** beceriyi SNN-Standartlar'a taşımak denendi ve elendi — beceri çekirdeğin
  defterine, `§4.1` ayıracına ve issue şablonuna atıf yapıyor; çekirdek sürüm atladığında beceri
  de değişmeli. İki depoda iki hızda ilerleyen tek bir metin olurdu.
- **Karar:** **Kabul.** Kaynak artık liste (`setup/data/skill-sources.json`).
- **Çakışma kuralı açıkça tanımlandı** (talep bunu özellikle istedi): aynı beceri adı iki kaynakta
  varsa **kurulum durur**, iki kaynağı da bildirir. Sessizce biri seçilmez — yanlış becerinin
  kurulması, hiç kurulmamasından pahalıdır, çünkü yanlış olan sessizce çalışır.
- **Kabul edilen ödün, görünür kılındı:** ek kaynaklar **yerel** çalışma kopyasından okunur
  (canlı kopya yalnız SNN-Standartlar içindir). Betik artık kaynağın **hangi dalda** olduğunu
  yazıyor. İlk çalıştırmada bu hemen işe yaradı: çekirdek `fix/borc-partisi-2` dalındaydı.
- **Tüketici doğru yaptı:** elle kopyalamanın yürürlükte olduğunu **söyledi** ve neden çözüm
  saymadığını yazdı; bedelini bu ailenin kendi ölçümüyle gösterdi (`borclar` ve `proje-kur`
  sürümsüz kaldıkları için sessizce bozulmuştu). Kapsamı abartmadı: *"diğer projelerin ileride
  beceri taşıyıp taşımayacağını ölçmedim — tahmin yazmıyorum."*

### 2026-09-19 · Proje istisnası sessizce ölü kalıyor — **KABUL**

- **Kimden:** SNN-Abacus-Core oturumu (issue #62)
- **Tür:** belge (bu türü de bildiren önerdi; listeye eklendi)
- **Talep:** Standardın belgelediği örnek `{ "name": "plaka" }` biçiminde, yani **kök** gibi
  görünüyor. Tarayıcı ise **tam tanımlayıcı** eşleştiriyor (`PLAKA_HARFLERI`). Bildiren kişi örneği
  birebir izledi; dosya geçerli JSON, gerekçe dolu, tarayıcı sessiz — **ve istisna hiçbir şey yapmadı.**
- **Ölçüm (bildirimden):** istisna dosyası yokken 43 ayrı ad; `{ "name": "plaka" }` yazıldıktan
  sonra **yine 43**. Beş adı tam tanımlayıcı olarak yazınca 38'e düştü.
- **Tuzağın kaynağı:** iki dosya, aynı alan adı, farklı anlam. Aile dosyası **kök** listeler ve
  bunu kendi içinde yazar; proje dosyası **tam ad** ister. Belgelenen örnek kök gibi görünen bir
  kelime taşıyordu.
- **Karar:** **Kabul.** Tam ad kuralı korundu (proje istisnası dar olmalı), ama iki şey düzeltildi:
  1. **Belgedeki örnek** gerçek biçimi gösteriyor ve iki dosyanın farkı açıkça yazıldı.
  2. **Sessizlik bitti:** hiçbir bulguyla eşleşmeyen istisna artık uyarı veriyor ve doğru biçimi
     söylüyor. Bulgu sayısı değişmedi (aile genelinde 0 düşüş / 0 artış) — yalnız uyarı eklendi.
- **Tüketici doğru yaptı:** "sessiz kalması en pahalı kısım" diyerek asıl zararı adlandırdı ve
  bunu ancak **önce/sonra sayıyı karşılaştırdığı için** fark ettiğini yazdı. Susturma talebiyle
  karıştırılmasın diye 2026-09-18'deki reddedilen kaydı okuyup farkını da açıkladı.

### 2026-09-19 · JSX ekran yazısı tanımlayıcı sanılıyor — **KABUL** (iki bildirim)

- **Kimden:** GHS-Panel oturumu (#64) ve SNN-Proje-ve-Nakit-Akis oturumu (#28)
- **Tür:** yanlış-alarm
- **Talep:** Kullanıcıya görünen Türkçe cümleler tanımlayıcı sanılıyor. Nakit-Akış ölçümünde
  **22 bulgunun 22'si** yanlış alarmdı. Üç ayrı boşluk bildirildi:
  1. Cümle ortasındaki **noktalı virgül** satırı kod yapıyordu — aynı cümlenin `;` taşıyan satırı
     yakalanıyor, alt satırı temiz geçiyordu.
  2. **"Parantez varsa koddur"** katılığı: `Kuruma Ait İhaleler ({projects.length})` (16 bulgu).
  3. **HTML varlığındaki `;`**: aynı cümle `&quot;` ile 6 bulgu, `&quot;` olmadan temiz (6 bulgu).
- **Karar:** **Kabul.** Üçü de yeniden üretildi.
- **Kök neden:** ölçüt yalnız *"`=` ya da `;` var mı"* idi. Noktalı virgül kodda deyimi
  **bitirir** (satır sonu ya da `}`/`)` önü); düzyazıda cümlenin ortasında durur. Parantez de
  ölçüt değil: ayırt eden şey parantezin **bir adın hemen ardından** gelmesi.
- **Ölçüm yolu — düzeltme üç kez daraltıldı:**
  | Deneme | Düşen | Yeni | Sorun |
  |---|---|---|---|
  | 1 — parantez katılığı tamamen kaldırıldı | 1.272 | 0 | Düşenlerin çoğu **gerçek ad**dı (`liste`, `zincirKur`, `konsolBulgulari`) |
  | 2 — çağrı/anahtar kelime ölçütü eklendi | 412 | 2.266 | **201 ekran yazısı** yanlış alarm verdi: Türkçe "var" ve üç nokta kod sanıldı |
  | 3 — ölçüt etiket arası / sarkan diye ayrıldı | 416 | 42 | ✓ |
- **Sonuç:** **−416 yanlış alarm, +42 gerçek ad** (önceden gizlenen `DURUM_METNI`, `OdemeTimeline`,
  `zincirler`). Düşenlerin örnekleri tek tek okundu; hepsi ekran cümlesi. 14 gerileme testi;
  bildirenin **koruma örneği** (`setSonucAlani` kaçmamalı) teste kondu. Sabotajda 5 + 1 test kırmızı.
- **Tüketiciler doğru yaptı:** ikisi de susturmadı. Nakit-Akış **çözüm yönü önerdi** ve
  *"kaldırılırsa şu gerçek ad kaçar"* diyerek **kendi önerisinin riskini** de gösterdi; o cümle
  olmasaydı 1. denemedeki aşırı genişlik ölçüm yapılana kadar fark edilmezdi.

### 2026-09-19 · Hassas desen issue açılmasını sessizce engelliyor — **KABUL**

- **Kimden:** SNN-Abacus-Core oturumu (issue #67)
- **Tür:** yanlış-alarm
- **Talep:** Kütük senkronundaki hassas içerik deseni, gövdede geçen masum kelimeleri yakalayıp
  issue açılmasını engelliyor. İki gerçek vaka: bir nesnenin **"ayar anahtarı"**, ve kütüğün
  **kendi öncelik tanımını** (*"veri/para/güvenlik/sessiz hata"*) kaydın içinde anmak.
- **Karar:** **Kabul.** Üç ayrı zarar doğrulandı:
  1. **Sessizdi.** Uyarı yalnız koşum kütüğüne yazılıyordu; koşum yeşil bitiyordu. Bildiren kişi
     ancak *"TB-011'in issue'su neden yok?"* diye özellikle arayınca buldu.
  2. **Etiketi de düşürüyordu.** Atlama, etiket mantığından önceydi: P2'den P1'e yükseltilmiş bir
     kayıt kütükte P1 görünüp panoda P2 kalıyordu.
  3. **Yazarın kararını elinden alıyordu.** Kaydın zaten `- **Hassas:** Evet` beyanı var; desen
     o beyanın üstünde çalışan ikinci ve otomatik bir mekanizmaydı.
- **Sonuç:** Desen artık **engellemiyor, soruyor**. Tek durdurucu ölçüt yazarın beyanı.
  Uyarılar görünür oldu: GitHub uyarı akışına ve iş özetine yazılıyor.
  11 gerileme testi, bildirilen iki gerçek cümleyle birlikte. Sabotajda 5 test kırmızıya döndü.
- **Tüketici doğru yaptı:** kelimeyi değiştirerek geçici olarak aştı ama **çözüm saymadı** ve
  neden saymadığını yazdı: *"bir sonraki masum kullanım yine vuracak; hem de sessizce."*
  Kapsamı da abartmadı — 11 deponun görünürlüğünü tek tek ölçüp "bugün fiilen 2 depo" dedi.

### 2026-09-19 · Kaçışlı bölü yanlış alarmı — **KABUL**

- **Kimden:** GHS-Panel oturumu
- **Tür:** yanlış-alarm
- **Talep:** `src/infrastructure/documentReader/bankReceipt/profiles.ts` için `İŞLEM`, `TUTARI`,
  `Açıklama` uyarısı geliyor. Bunlar Türkçe banka belgesini eşleştiren düzenli ifade metinleri,
  tanımlayıcı değil. Dosyadaki gerçek tanımlayıcıların hepsi İngilizce (`pick`, `amountOf`,
  `partyOf`, `vakifbank`, `PROFILES`).
- **Karar:** **Kabul.** Bildirim doğrulandı, yeniden üretildi, kök neden bulundu.
- **Kök neden:** Tarayıcı düzenli ifade gövdesini soyarken **kaçışlı bölüyü** (`\/`) kapanış
  sanıyordu. Gövde `(?:[^/\n]|\.)+` yazılmıştı; niyet "ters bölü + herhangi karakter" idi ama
  `\.` düz **nokta** demek. Bu yüzden `\/` görünce gövde erken kapanıyor, kalanı kod sayılıyordu.
  Aynı dosyada ikinci bir kusur da çıktı: açılış bağlamı listesinde `>` yoktu, bu yüzden
  `(part) => /[a-zçğıöşü]/i` hiç soyulmuyordu.
- **Ölçüm:** 11 projede 15.347 → 15.318 (−29). Düşen 29 bulgunun **hepsi tek tek okundu**;
  hepsi kaçışlı bölü içeren düzenli ifade gövdesiydi. Gerçek ad gizlenmedi.
- **Sonuç:** 5 gerileme testi eklendi (bildirilen gerçek satır dahil) + *"düzenli ifadeden
  sonraki ad yine taranır"* koruma testi. Düzeltme birleşti ve tüketiciye kendiliğinden ulaştı.
- **Tüketici doğru yaptı:** susturmadı, bildirdi; örnek verdi; dosyadaki gerçek adların kurala
  uygun olduğunu da gösterdi. Bu üçü olmasaydı yeniden üretmek çok daha pahalı olurdu.

### 2026-09-18 · Kelime listesinde eksik kökler — **KABUL**

- **Kimden:** trade-kasa oturumu
- **Tür:** eksik-kok
- **Talep:** `kasa`, `kur`, `yuzde`, `hedef`, `getiri`, `risksiz`, `pozisyon`, `bakiye` kökleri
  listede yok; Türkçe harf de taşımadıkları için tarayıcıdan sessizce geçiyorlar.
  `Settings` alanları (`bistKasaTL`, `usdTryKuru`, `maxRiskYuzdesi`) hiç görünmüyor — üstelik
  bu alanlar kullanıcının dışa aktardığı JSON yedeğinde, yani **dışa açık yüzeyde**.
- **Karar:** **Kabul ve genişletildi.** 8 kök bildirimden geldi; 13 kök daha 8 projede yapılan
  tarama ile bulundu. Her kök için en az bir gerçek örnek satır doğrulandı.
- **Sonuç:** Liste 143 → 164 kök. `docs/kod-dili-gecis.md` tablosu yenilendi.

### 2026-09-18 · `.snn-kod-dili.json` ile yanlış alarmı susturmak — **REDDEDİLDİ**

- **Kimden:** trade-kasa oturumu (soru olarak)
- **Karar:** **Yanlış alarm `paths` ile susturulmaz.** İki zarar üretir:
  (1) doğru olan bir şeye muafiyet yazmak kaydı kirletir,
  (2) dosyayı toptan muaf tutmak, yarın aynı dosyaya girecek **gerçek** bir Türkçe adı da kör eder.
- **Doğrusu:** durumu SNN-Standartlar'a bildirmek. Tarayıcı düzeltilir ve düzeltme **tüm
  projelere aynı anda** ulaşır. 2026-09-19'daki GHS bildirimi bu yolun işlediğini gösterdi.
- **Yeniden başvuru koşulu:** `paths` yalnız **gerçekten istisna olan gerçek adlar** içindir
  (canlıya uygulanmış migration, dış kaynağın alan adı gibi).

### 2026-09-19 · Aile geneli istisna: `kasa`, `kurus`, `beyanname`, `mizan` — **KABUL**

- **Kimden:** Proje sahibi (16.023 bulgu / 136 kök üzerinde yapılan teşhis sonrası)
- **Karar:** Dört kök **aile geneli istisna**. Ölçüt: bir kök ancak İngilizce karşılığı *yoksa*
  ya da karşılığı *yanlış şeyi* anlatıyorsa istisna olur. "Alışık olduğumuz" ya da "daha kısa"
  ölçüt değildir.
- **Reddedilen küme (hacmin %87'si):** İngilizce karşılığı net muhasebe terimleri
  (`bilanco` → `balanceSheet`, `aktif/pasif` → `assets/liabilities`, `ceyrek` → `quarter`) ve
  genel programlama kelimeleri (`satir`, `dosya`, `hata`, `sonuc`, `tablo`, `grup`).
- **Gerekçe:** istisna verilirse kod kalıcı olarak iki dilli kalır ve her yeni ajan hangi
  katmanda hangi dilin geçerli olduğunu ezberlemek zorunda kalır.
