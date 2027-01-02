# Pano

Son güncelleme: 2027-01-02

**Kısa cevap:** Dört talep kabul edildi (sahip, 2026-12-21): #233 sorular seçenekli soru kartıyla sorulur, #228 işe başlamadan açık PR ve birleşmemiş dala bakılır, #229 görsel değişiklik hedef ölçüde görülür, #231 ekran sade olur. Metinler `iletisim-standardi.md`, `es-zamanli-calisma-standardi.md`, `arayuz-standardi.md`; ev kâğıdına iki satır girdi (1249/1250 kelime, bütçe dolu). Sahip makinede ev kâğıdını uygulayacak.

## Departmanlar

| Departman | Durum | En önemli açık iş | Sahip kararı bekleyen |
|---|---|---|---|
| Yazılım | Açık işi yok | Yok | 0 |
| Belge | Açık talep yok | Yok | 0 |
| Ölçüm | 2 ölçüm sırada | Alt ajan bekçisi sayımı (vadesi geçti) | 0 |

## Birleşmeyi bekleyen PR'lar

Yok.

## Sahibin yapacakları

### Karar

Yok.

### Elle

- Makineye uygula (#236 ve #228/#229/#231/#233; canlı kopya tazelenince): `node setup/setup-machine.js --uygula`. Ekran dili bekçisi için `settings.json` kaydı da gerekir (`ornek/claude-settings-hooks.json`, beş olay).

## Son bitenler

- 2027-01-02 · #236 ekran dili paketi kabul ve yayın (sahip): standart, proje şablonu, `ekran-dili` becerisi, denetçi, baştan hatırlatma, iş sonu kapısı. Hitap proje bazında: trade-kasa "sen"; Gunum-Var, SNN-ihale-ozet ve SNN-Portfoy-Yonetimi kendi oturumunda. Kapının gerçek işlerdeki haksız durdurma sayısı ölçülmedi.

- 2026-12-21 · #228, #229, #231, #233 kabul (sahip kararı). #233'ün ilk metni "bir mesajda tek soru" idi; sahip düzeltti: birden çok soru seçenekli kartlarla sorulur. #228 yalnız metin, bekçi yapılmadı. Ev kâğıdı 1228 → 1249 kelime (sınır 1250); sonraki ekleme kısaltma ya da sınır kararı ister. Etki ölçülmedi.

- 2026-12-06 · #221 kabul (sahip kararı): bağımsız kod denetimi standardı yazıldı, kapsam yalnız kademe 3. Önce kaçak hata ölçüldü (`docs/kacak-hata-olcumu.md`: 3/86 ve 36/541; 36'nın 27'si doğrulanmadı). Sahip önce pilot dedi, aynı gün pilottan vazgeçti; pilot tarifi kaldırıldı. Kalite Müdürü kartı hiçbir projede yok.
- 2026-12-06 · #221 dağıtımı (sahip kararı): ev kâğıdına tek satır, "Alt ajan açarken" madde 12. Toplam 1199 → 1228 kelime; sınır 1250 oldu (sayıyı Genel Müdür seçti). Sahip aynı gün makineye uyguladı; ev kâğıdı güncel, kanca testleri yeşil.

- 2026-11-29 · Node 20 uyarısı giderildi (#215): akışlar ve `ornek/` şablonları checkout/setup-node/setup-python@v7 (node24), `node-version: 24`. PR'ın CI'ında uyarı yok. Projelere daha önce kopyalanmış şablonlar eski sürümde kalır.

- 2026-11-29 · Kütük senkronuna geçici hata yeniden denemesi (#213). Vaka: SNN-UI 504 ile kırmızı oldu. issue create, close/reopen yorumu ve label create yeniden denenmez. Gerçek 504 ile uçtan uca denenmedi.

- 2026-11-26 · Borç bekçisi yanlış adı (`teknik-debt.md`) arıyordu; standart ada (`teknik-borc.md`) çevrildi, ad `debt-sync/lib/debt.js`'ten geliyor. Aile: 19 projenin 19'unda standart ad, eski ad 0.

- 2026-11-16 · #204 sahip düzeltmesi (#208): "alt ajan çağırmaz" yanlıştı; alt ajan sahibin bütçesi ya da izniyle çağırır.
- 2026-11-16 · #204 kabul (#206): ücretli üretim aracında harcama öncesi sahip onayı. Vakasız, sahip kararı. Ev kâğıdı bütçesi 1199/1200 kelime.
- 2026-11-16 · Bellek derleme raporu birleşti (#205).
- 2026-11-13 · #198 kısmi kabul: "Bağımsız birimler" bölümü, Müşteri İlişkileri birimi isteğe bağlı. Vaka projesi SNN-Destek-Gundemi aynı gün aile listesine eklendi.
- 2026-11-13 · SNN-Kosgeb ile SNN-Destek-Gundemi aynı depo (yeniden adlandırma). #197 ve #201 aynı projeyi iki kez ekledi; eski adlı kayıt çıkarıldı.

- 2026-11-10 · `/git-temizlik` ilk denemesinden çıkan altı düzeltme kabul edildi (#194). Düzeltilmiş beceri yeniden koşulmadı.
- 2026-11-10 · `/git-temizlik` aile becerisi kabul edildi ve birleşti (#191, #192).
- 2026-11-10 · Ev kâğıdı makineye uygulandı (§8 işareti), kanca testleri yeşil.
- 2026-11-10 · Beş talep kabul edildi (#131, #167, #172, #177, #178), Genel Müdür sahip vekâletiyle karar verdi. #131'de sahibin "beklet" şartı gerçekleşmeden karar değişti; kayıt `GERI-BILDIRIM-KAYDI.md`.
- 2026-11-10 · TB-009 ölçüldü, sonuç "ayırt edilemiyor" (`docs/tb-009-kural-etkisi-olcumu.md`). TB-010 kapandı.
- 2026-11-10 · Üç bekleyen PR birleşti (#173, #174, #179).
- 2026-11-09 · Ekip düzeni standardı ve ortak müdür adları (#183, #181 kapandı).
- 2026-11-09 · Otomatik birleştirme ortak süreç oldu (#184). 16 projenin 9'unda açık; 7'sinde neden kapalı olduğu `es-zamanli-calisma-standardi.md` §7'de.
