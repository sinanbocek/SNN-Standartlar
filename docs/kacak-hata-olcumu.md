# Kaçak hata ölçümü

Tarih: 2026-12-06. Kaynak: talep #221, "Beklenen sonuç" madde 1.

Bu belge iki bağımsız ölçümü yan yana verir. Karar önermez; karar metni Belge Müdürü'nündür.

**Kaçak hata:** birleşen bir değişikliğin kusuru, birleşmeden sonra başka bir değişiklikle düzeltilmişse o kusura kaçak hata denir. İki ölçüm de **vekil ölçüdür**: gerçek kaçağın alt sınırına yakındır, kesin değeri değildir.

## Özet

| | Birinci ölçüm (talep oturumu) | İkinci ölçüm (Ölçüm Müdürü) |
|---|---|---|
| Kapsam | 20 depo, 541 taban PR | 4 depo, 86 PR (Pulmaca ek pencereyle 121) |
| Kaçak taşıyan PR | 36 (%6,7) | 3 (%3,5); Pulmaca ek pencereyle 5 (%4,1) |
| Durum | **devralındı, doğrulanmadı** (aşağıda doğrulanan 9 PR hariç) | kendi ölçümüm |

İki ölçümün 4 ortak deposunda aynı yöntemi ikinci ölçümün vekiliyle birinci ölçümün pencerelerine uyguladım: birinci ölçümün 15 kaçak çiftinin 15'ini de yakaladı (bkz. karşılaştırma). Yani sayılar arasındaki fark çoğunlukla **pencere ve süzgeç farkından** geliyor, iki ölçüm de aynı kusurları "kaçak" diye tanıyor. Tek açık ayrışma: Pulmaca'da iki vaka (aşağıda).

## Birinci ölçüm (talep oturumu, 20 depo)

Kaynak: `kacak-hata-olcumu-2026-12-06.md` (talep oturumunun geçici çalışma klasörü) ve ham verisi `kacak/kacak-liste.json`, `pairs.json`, `sonuc1-3.json`, `out/*.json`. Betiği `kacak/olc.js` okudum; çalıştırmadım. Yalnız okuma.

Tanım (betikten): her depoda 2026-11-22'den önce birleşmiş, kod uzantılı dosyaya dokunan son 50 insan PR'ı taban; tabandan sonra 14 gün içinde başlığı `fix/hotfix/revert/düzelt/hatası/onar/geri al` diyen, aynı kod dosyasına dokunan PR aday. `TB-xxx` ve "borç" geçen başlıklar çıkarıldı. Kod uzantısı listesi `.json` ve `.md` içermiyor. Merkez dosya: PR'ların %25'inden fazlasında geçen dosya. Sınıflama: üç ajan (Sonnet · orta), 90 aday düzeltme PR'ı.

Sayılar (**devralındı, doğrulanmadı**, aşağıda "Doğrulananlar" hariç):

| Sayı | Değer |
|---|---|
| Taranan depo / taban PR | 20 / 541 |
| Aday düzeltme PR'ı | 90 |
| Kaçak (kaynağı belli) | 40 düzeltme, 36 kusurlu PR (%6,7) |
| Kaçak-eski (gerçek kusur, kaynağı belirsiz) | 27 |
| Kusur değil / belirsiz | 22 / 1 |
| Üst sınır (36+27)/541 | yaklaşık %12 |
| Ciddiyet (40 kaçak düzeltme): yüksek / orta / düşük | 2 / 21 / 17 |
| Kim buldu: sahip / oturum / talep / CI / bilinmiyor | 17 / 10 / 4 / 2 / 7 |
| Bağımsız göz yakalar mıydı: evet / belki / hayır | 5 / 24 / 11 |

Depo başına kusurlu PR / taban (devralındı): Gunum-Var 6/50, SNN-Ihale-Maliyet-Teklif-Yonetimi 6/50, SNN-UI 5/42, SNN-Standartlar 4/50, SNN-Abacus-Core 3/23, SNN-ihale-ozeti 3/19, SNN-Games-Pulmaca 2/50, SNN-Proje-ve-Nakit-Akis-Yonetimi 2/50, global-hedef-web-platform 1/50, SNN-Destek-Gundemi 1/50, SNN-Siparis 1/10, SNN-Portfoy-Yonetimi 1/28, SNN-Piyasa-Core 1/38; Furkan-Ambalaj-Teklif taban yok; 6 depoda aday yok.

Oturumun kendi saptadığı zayıflıklar: başlığında düzeltme demeyen düzeltmeler kaçar; PR'sız commit görülmez; sınıflama ajan kararı, yalnız 4 vaka elle denetlenmiş; "bağımsız göz yakalar mıydı" tahmindir; depolar arası fark karşılaştırılmamış.

## İkinci ölçüm (Ölçüm Müdürü, 4 depo)

Bu ölçüm birinci ölçümün sonuçlarına bakmadan tamamlandı; sonra karşılaştırıldı.

### Yöntem

1. **Proje seçimi.** `node quality/remote-read.js ekip/genel-mudur.md`: 19 aile projesinden 10'unda dosya var, 9'unda yok, 0 okunamadı. Birleşmiş PR sayısı: `gh api graphql` ile `pullRequests(states:MERGED){totalCount}`.

   | Proje | Birleşmiş PR | Seçildi |
   |---|---|---|
   | SNN-Games-Pulmaca | 218 | evet |
   | Gunum-Var | 205 | evet |
   | global-hedef-web-platform (GHS-Panel) | 205 | evet (Gunum-Var ile eşit) |
   | SNN-Standartlar | 167 | evet |
   | Furkan-Ambalaj-Teklif | 134 | hayır |
   | SNN-Piyasa-Core | 59 | hayır |
   | SNN-Abacus-Core | 53 | hayır |
   | SNN-Portfoy-Yonetimi | 49 | hayır |
   | trade-kasa | 28 | hayır |
   | EGO-Gayrimenkul | 21 | hayır |

2. **Pencere.** Proje başına tek GraphQL sorgusu: `pullRequests(states:MERGED, first:100, orderBy UPDATED_AT desc)`, alanlar: numara, başlık, `mergedAt`, yazar, dosya yolları (ilk 100), commit başlıkları (ilk 30). `mergedAt`'e göre sıralanıp en yeni 50'si alındı.

   ```bash
   gh api graphql -F query=@q.graphql -f o=<hesap> -f n=<depo>
   ```

   Pencere tarihleri: Pulmaca 2026-11-18..12-06, Gunum-Var 09-19..12-05, GHS 09-24..12-01, Standartlar 10-14..11-30.
3. **Sınıf.** Dependabot (yazar adı), salt belge (tüm dosyalar `.md`, `docs/` ya da bellek) ve kod ayrıldı. Paydada yalnız kod PR'ları. Üstünden 14 gün geçmemiş kod PR'ı "genç" ve paydadan çıkarıldı.
4. **İsabet vekili.** Olgun kod PR'ından sonra 14 gün içinde birleşen, başlığında ya da commit başlığında `fix/fixes/hotfix/revert/bugfix/düzelt/duzelt/onar` geçen, Dependabot olmayan bir PR aynı dosyalardan birine dokunuyorsa isabet. Süzgeç: penceredeki PR'ların en az %20'sinde geçen dosyalar ve yalnız `.md/.snap/.html` örtüşmeleri sayılmadı. Elenenler "ham isabet" sütununda.
5. **Okuma.** Süzgeçli her isabet için takipçi PR gövdesi, belirsizlerde ilgili diff okundu. (a) ilk PR'ın kusurunu düzeltiyor, (b) aynı dosyada ilgisiz düzeltme, (c) planlı devam. Yalnız (a) kaçak.
6. **Ters tarama.** Başlığında "düzeltme" geçen PR'lar (proje başına 7–10) gövdeden okunup nedeninin pencerede bir PR olup olmadığına bakıldı.
7. **PR'sız commit:** `defaultBranchRef.target.history(since:)` ile `associatedPullRequests` sayısı.

Geçici betikler geçici klasörde kaldı, depoya girmedi.

### Tablo (son 50 PR)

| Proje | Dependabot | Belge | Kod | Genç | **Payda** | Ham isabet | Süzgeçli isabet | Okunan | **Kaçak (a)** | Oran |
|---|---|---|---|---|---|---|---|---|---|---|
| SNN-Games-Pulmaca | 2 | 18 | 30 | 25 | 5 | 2 | 1 | 1 | 0 | 0/5 |
| Gunum-Var | 7 | 9 | 34 | 3 | 31 | 15 | 8 | 8 | 0 | 0/31 |
| global-hedef-web-platform | 2 | 9 | 39 | 3 | 36 | 32 | 17 | 17 | 1 | 1/36 |
| SNN-Standartlar | 0 | 31 | 19 | 5 | 14 | 11 | 5 | 5 | 2 (1 kusur) | 2/14 |
| **Toplam** | 11 | 67 | 122 | 36 | **86** | 60 | 31 | 31 | **3** | **%3,5** |

Ek ölçüm (Pulmaca'da payda 5 olduğu için son 100 PR, 2026-11-05..12-06):

| Proje | Dependabot | Belge | Kod | Genç | **Payda** | Ham isabet | Süzgeçli isabet | Okunan | **Kaçak (a)** | Oran |
|---|---|---|---|---|---|---|---|---|---|---|
| SNN-Games-Pulmaca (100) | 3 | 32 | 65 | 25 | 40 | 23 | 14 | 14 | 2 | 2/40 = %5 |

Pulmaca'yı bu pencereyle sayarsam toplam 121 PR'dan 5 kaçak, %4,1.

### İkinci ölçümün kaçakları

Gizli depolarda yalnız PR numarası ve genel tek cümle.

| Depo | İlk PR | Düzelten | Kusur | Kanıt |
|---|---|---|---|---|
| SNN-Standartlar (açık) | #197, #201 | #202 | Aynı depo iki adla aile listesine iki kez girdi (depo yeniden adlandırılmıştı) | #202, #203 gövdesi |
| GHS (gizli) | #254 | #255 | Bir ayar alanı yeniden açılışta eski değerine dönüyordu; sahibin ekran denemesiyle bulundu | #255 gövdesi |
| Pulmaca (gizli, ek pencere) | #169 | #173, #175 | Yeni sayaç ön yükleme isteklerini ve botları ziyaret sayıyordu | #173, #175 gövdesi |
| Pulmaca (gizli, ek pencere) | #188 | #192 | Hata izinin biçimi kusurluydu | #192 gövdesi "#188 ile giden hata izi kusurluydu" |

**Ayrışan iki vaka (sayıya girmedi).** Pulmaca #145/#147→#202 (onay kartında "şimdi değil" diyen oyuncuda reklam hiç başlamıyordu) ve #145→#180 (bir platformda reklam yerleşimi gösterimleri kaçırıyordu). İlk taslağımda bunları "çıkarım" etiketiyle kaçak saymıştım. Birinci ölçüm ikisini de "kusur değil" sınıfladı: #202 sahip kararı değişikliği, #180 veriye dayalı iyileştirme. #202 gövdesi gerçekten "sahip kararı" diyor; ilk PR'ın kusuru olduğu açıkça yazılı değil. Çıkarımı sayıdan çıkardım. Sınıflayıcılar burada ayrışıyor; kimin haklı olduğunu belirleyemedim.

### Kademe ve makineyle yakalanabilirlik (ikinci ölçümün kaçakları)

Kademe benim yargım (talepteki tabloya göre); "makine" sütunu o günkü CI/test/kapı.

| Kusur | Kademe | O gün makine yakaladı mı | Not (çıkarım, denenmedi) |
|---|---|---|---|
| Çift aile kaydı (#197, #201) | 1 (veri satırı) | Hayır | Kimliğe göre karşılaştıran kapı yakalardı. Okuyucu farktan göremezdi: iki ayrı ad var, aynı depo olduğunu bilmek gerekir |
| Ayar alanı geri okunmuyor (#254) | 2 | Hayır | Kaydet-yeniden-aç testi yakalardı; düzeltmeyle eklendi |
| Sayaç ön yükleme/bot (#169) | 2 | Hayır, testler yeşil | Gerçek istek başlıklarıyla test; kusuru gerçek trafik gösterdi |
| Hata izi biçimi (#188) | 2 | Hayır, testler yeşil | Gerçek kitaplık iletisiyle yazılmış test |

## Karşılaştırma: ortak 4 depo

| Depo | Birinci ölçüm | İkinci ölçüm | Ortak kusur | Fark sebebi |
|---|---|---|---|---|
| Gunum-Var | 6 kusurlu PR / 50, 09-17..11-19 (#157, #161, #174, #177, #181, #183) | 0 / 31, 09-19..12-05 | Yok | **Pencere:** 6 kusurlu PR'ın hepsi 09-17/18'de; benim penceremin başı 09-19. İki gün içinde onlarca "Fix" PR'ı birleşen yoğun bir hafta. Ortak tarih aralığında (09-19..11-19) iki ölçüm de kaçak bulmadı |
| SNN-Standartlar | 4 / 50, 09-19..11-13 (#70, #78, #83, #115) | 2 PR (1 kusur) / 14, 10-14..11-30 (#197, #201) | Yok | **Pencere:** onların dört PR'ı 09-19..09-29, benim pencerem 10-14'te başlıyor. #197/#201'i birinci ölçüm bulamadı: tabanındaki "kod" tanımı `.json` içermiyor (`family-projects.json`), ayrıca #202 pencere kenarında (11-13) |
| SNN-Games-Pulmaca | 2 / 50, 11-02..11-19 (#169, #188) | 0 / 5 (50 pencere); 2 / 40 (ek pencere): #169, #188 | **#169, #188 (ikisi de)** | Sayı aynı. Payda farkı (50 / 40): ben 11-22'den sonrasını ve ilk 3 günü kestim. #202/#180 ayrışması yukarıda |
| global-hedef-web-platform | 1 / 50, 09-24..11-09 (#240) | 1 / 36, 09-24..12-01 (#254) | Yok | #240 benim pencerem dışında (09-24 13:54, pencere 21:35'te başlıyor). #254→#255'i birinci ölçüm bulamadı: #255 başlığı "düzelt/hatası/fix" demiyor ve ilk PR'la tek ortak dosya `package.json` (kod uzantılı sayılmıyor) |

İki yönlü kontrol:
- **Benim vekilim, onların kaçaklarını yakalar mı?** Birinci ölçümün bu 4 depodaki kaçak çiftlerine benim vekilimi uyguladım (`gh api graphql`, 150 PR, kendi süzgecim): 15 çiftin 15'i isabet verdi (Gunum 6, GHS 1, Pulmaca 3, Standartlar 5). Benim vekilim aynı kusurları bulur.
- **Onların vekili benim kaçaklarımı yakalar mı?** Hayır, üç yerde: #255 (başlık + dosya), #197/#201 (`.json`), Gunum-Var #190→#192 (aşağıda; başlıkta `TB-048` geçtiği için borç sayılıp çıkarılmış).

Birinci ölçümün penceresinde ek olarak iki vaka doğruladım (ikinci ölçümün sayısına girmedi, çünkü birincil penceremin dışında): GHS #240→#241 (aşağıda), Gunum-Var #190→#192 (#192 gövdesi: "yayından sonra canlıda ölçüldü", kütüphane Node 20'de sessizce başarısız oluyordu; #190'ın kusuru, birinci ölçüm başlıktaki TB-048 yüzünden eledi).

Fark sebebi **açıklanamayan** yok: tüm fark pencere, kod-uzantısı tanımı ya da başlık süzgecinden geliyor. Bir tek ayrışma sınıflamada (Pulmaca #202/#180).

## Doğrulananlar (birinci ölçümün sayıları, uzaktan `gh pr view` / `gh pr diff` ile)

Komut: `gh pr view <no> --repo <depo> --json title,body,mergedAt,files`, `gh pr diff <no> --repo <depo>`.

**SNN-Abacus-Core #41 → #45: doğrulandı, ilk PR'ın kusuru.** #45 gövdesi "v4.1.0'da yazdığım kusur" diyor. `dotAsDecimal: true` açıkken `formatGroupedInput('1.234,56')` çıktısı `'1,23456'` (1000 kat sapma); girdi kütüphanenin kendi çıktı biçimi. #45 farkı iki koşullu kuralı ve gerileme testini ekliyor; #41'in 22 testinden hiçbiri karışık biçimi denemiyordu. Para yolunda: tutar giriş kutusu biçimlendiricisi. **Gerçekleşen zarar yok:** tüketici (trade-kasa) seçeneği açmadan kendi kırmızı-önce testiyle yakaladı ve bildirdi; #45 sürüm notu "v4.1.0 KULLANMAYIN" diyor. Yani "yüksek" ciddiyet potansiyel: açılsaydı canlıda 1000 katlık sapma olurdu. Kademe: 2; para girdisi olduğu için yol betiği `money/` yolunu 3 sayarsa 3. İlk ölçümün "makine/okuyucu yakalar mı: evet" notu makul: #45'in kendi metni kök nedeni "karışık biçim hiç ölçülmedi" diye veriyor; bir okuyucu o girdiyi sorabilirdi.

**Gunum-Var #181 → #183: doğrulandı, ilk PR'ın kusuru, ödeme verisinde.** #183 gövdesi: "Yanlış model düzeltildi: işaretleme düğmesi takvim satırına yani o turun alacaklısına asılmıştı." Bu, #181'in B-29 maddesi (yönetici işaretlemesi). Canlı sonuç: yanlışlıkla oluşan **iki ödeme kaydı** proje sahibinin onayıyla silindi (yedeklendi). İki PR arası 27 dakika. #181 aynı zamanda canlıya uygulanan bir yetki kuralı değişikliği (RLS) ve göç içeriyor; kusur o kısımda değil, işaretleme ekranında. Kademe 3 (ödeme verisi + RLS + göç). Makine yakalamadı: #183 gerçek bir kullanım modeli düzeltmesi; testler (#181'de PA-10..PA-17) yanlış modeli doğruluyordu. Bağımsız bir okuyucu "alacaklı satırına neden işaretle düğmesi" sorusunu sorabilirdi (çıkarım).

**SNN-Standartlar'ın dört kusurlu PR'ı: dördüne katılıyorum.**

| İlk PR | Düzelten | Katılıyor muyum | Sebep |
|---|---|---|---|
| #70 (JSX ekran yazısı ayıklayıcı, 09-19) | #104 (09-24), #116 (09-29) | Evet (#104 net; #116 çıkarım) | #104 gövdesi: ayıklayıcı her dosyada çalışıyor, JSX olmayan dosyada gerçek kod satırı siliniyordu. #116: ifadedeki `>` etiket sanılıyordu, aynı etiket mantığı. Kök #70'in kodu; #116'nın kökünü #104 de değiştirmiş olabilir, fark okunmadı |
| #78 (çok satırlı şablon + interpolasyon taraması, 09-19) | #89 (09-23) | Evet | #89 "#76'nın eklediği interpolasyon taramasının eksik yolu"; #78 interpolasyon taramasını eklemişti, şablon ortasındaki satır yolu eksik kaldı |
| #83 (haftalık rapor sadeleşti, 09-23) | #85 (aynı gün) | Evet | #85: "ilk gerçek koşumun altı kusuru", rapor başlığında hassas ayrıntı dahil. Kusur kod değil rapor biçimi/metni; makine yakalamazdı |
| #115 (oturum açılışında kota satırı, 09-29) | #117 (aynı gün) | Evet | #117: başka hesaptaki projede yanlış hesabın sayısı gösteriliyordu; satır #115'in eklediği |

Bu dört PR benim penceremin (10-14..11-30) dışındaydı; benim ölçümüm onları görmedi, çelişki yok.

**Pulmaca #169 (→#173, #175) ve #188 (→#192): kendi ölçümümde doğruladım**, birinci ölçümle aynı. **GHS #240 → #241: doğrulandı** (gövde: "v1.10.0 ekran testi madde 10 geçmedi"; Esc katmanı sırası ilk çizimde alınıyordu; #240 büyük bir sürüm paketi PR'ı).

**Doğrulanmayan (devralındı):** birinci ölçümün kalan 36 − 9 = 27 kusurlu PR'ı (Gunum-Var #157, #161, #174, #177, #183→#193 için kanıt cümlesini okudum ama farkı okumadım; Ihale-Maliyet 6, UI 5, ihale-ozeti 3, Abacus-Core #22 ve #33, Nakit-Akış 2, Destek-Gündemi 1, Siparis 1, Portfoy 1, Piyasa-Core 1), "kaçak-eski" 27, ciddiyet ve "bağımsız göz yakalar mıydı" dağılımları, "kim buldu" dağılımı ve %6,7 / %12 oranları.

## Ölçülmedi

- **14 günü dolmamış PR'lar** (ikinci ölçüm): 36 (Pulmaca 25, Standartlar 5, Gunum-Var 3, GHS 3).
- **Öteki 6 Genel Müdür düzenli proje** (Furkan-Ambalaj, Piyasa-Core, Abacus-Core, Portfoy, trade-kasa, EGO): ikinci ölçümde yok; birinci ölçümde var (devralındı).
- **PR'sız commit:** GHS'de 703 commit içinde 38 PR'sız commit (pencere başından beri); öteki üç projede 0. Bu 38 commit incelenmedi.
- **Belge PR'ları:** ikinci ölçümde 67 belge PR'ı paydadan ayrı, kusurları taranmadı. Başlıktan iki belge düzeltmesi görüldü (#195, #208); ilk PR'ları (#194, #204) pencerede bulunamadı.
- **14 günden sonra bulunan düzeltmeler**, iki ölçümde de sayılmadı.
- **Yeni düzenin etkisi:** hiç denenmedi; bu belge bugünkü durumun ölçüsüdür (talep madde 8'in "önce" sayısı).
- **Bulunma süresi ve zarar:** ölçülmedi (yalnız #255: 21 dakika; #183: iki yanlış kayıt).
- **Diff düzeyi okuma:** ikinci ölçümün sınıflaması çoğunlukla takipçi PR gövdesine dayanıyor. İlk PR'ın farkı yalnız #227, #238, #259, #264, #267, #287, #293, #278 (ve doğrulama bölümündeki #45, #183) için okundu.

## Yöntemin bilinen zayıflıkları

1. **Dosya örtüşmesi kaçırır** (iki ölçümde de). Düzeltme ilk PR'ın dokunmadığı dosyadaysa isabet çıkmaz. GHS #255 böyleydi; ikinci ölçümde yalnız commit başlığı eşleşmesi ve elle okuma sayesinde görüldü, birinci ölçüm kaçırdı.
2. **Başlık süzgeci:** birinci ölçüm yalnız PR başlığına bakıyor ve `TB-` başlıklarını eliyor (Gunum #192 örneği); ikinci ölçüm commit başlıklarına da bakıyor, bu da sürüm/yayın paketlerinde sahte isabet üretti (GHS'de 32 ham isabetin 17'si süzgeçten geçti, 1'i kaçak).
3. **Kod tanımı:** birinci ölçümde `.json` kod sayılmıyor, ikincide sayılıyor. `family-projects.json` gibi veri dosyalarındaki kusurlar bu yüzden farklı görünüyor.
4. **Süzgeç keyfi:** ikinci ölçümde %20 sıklık eşiği, birincide %25 ve tüm PR'lar üzerinden; farklı eşik farklı isabet verir.
5. **Sınıflama tek okuyucuda.** İkinci ölçümde sınıfı ben koydum; birincide ajanlar. Sahip kararı değişikliği ile hata ayrımı (Pulmaca #202) iki ölçümde farklı çıktı.
6. **14 gün sınırı ve tek yönlü zaman:** düzeltme ilk PR'dan iki saniye önce birleşebiliyor (GHS #247/#248), kural kaçırır.
7. **Küçük örneklem.** Birinci ölçümde ve ikincide bir kaçağın eklenmesi oranı %1-2 oynatır. Kaçaklar kümeleniyor: Gunum-Var'ın 6'sı iki güne sığıyor; oran dönem seçimine çok duyarlı.
8. **Dosya listesi kesildi.** İkinci ölçümün sorgusu PR başına ilk 100 dosyayı alıyor; 100'den fazla dosya değiştiren 5 PR'da eksik.
9. **Pencere seçimi.** İkinci ölçümde `UPDATED_AT` ile 100 PR çekip `mergedAt`'e göre kesmek; pencerelerin başı tarihle yazıldı, kontrol edilebilir.
10. **Gizli depo.** Bu belge gizli depo içeriğinden yalnız sayı, PR numarası ve genel tek cümle taşıyor.
