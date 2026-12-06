# Pano

Son güncelleme: 2026-12-06

**Kısa cevap:** Talep #221 (bağımsız kod denetimi) için kaçak hata ölçüldü: iki ölçümde %3,5 ve %6,7. İki ağır vaka para ve ödeme yolunda. Sahip kararı: Gunum-Var'da yalnız kademe 3 için dört haftalık pilot. Tarif `docs/kalite-pilotu-kademe-3.md`. Pilot başlamadı; onu Gunum-Var'ın oturumu yürütür.

## Departmanlar

| Departman | Durum | En önemli açık iş | Sahip kararı bekleyen |
|---|---|---|---|
| Yazılım | Açık işi yok | Yok | 0 |
| Belge | 1 açık talep | #221: pilot sayıları gelince standart yazılacak | 0 |
| Ölçüm | 2 ölçüm sırada | Alt ajan bekçisi sayımı (vadesi geçti) | 0 |

## Birleşmeyi bekleyen PR'lar

Yok.

## Sahibin yapacakları

### Karar

Yok.

### Elle

- #221 pilotunu başlat: Gunum-Var'da oturum aç, `docs/kalite-pilotu-kademe-3.md` tarifini göster.
- Ev kâğıdını ve kancaları tazele: `node setup/setup-machine.js --uygula` (#204 kuralı ve borç bekçisi düzeltmesi).

## Son bitenler

- 2026-12-06 · #221 dört yan soru karara bağlandı (sahip): pilot Gunum-Var, model Sonnet · orta, kademe betiği pilot projesinde, kademe 3'te son söz sahipte. Pilot tarifi yazıldı.
- 2026-12-06 · #221 kısmi kabul (sahip kararı): bağımsız göz yalnız kademe 3 (para, yetki kuralı, göç, canlı veri) için denenecek. Kademe 2 ajan denetimi kapsam dışı. Standart pilot sayılarından sonra yazılır.
- 2026-12-06 · #221 madde 1: kaçak hata ölçümü (`docs/kacak-hata-olcumu.md`). İkinci ölçüm 3/86; birinci ölçüm 36/541, 27 PR'ı doğrulanmadı. Bağımsız gözün yakalama oranı ölçülmedi. Standart yazılmadı.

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
