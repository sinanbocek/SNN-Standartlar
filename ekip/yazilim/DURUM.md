# Yazılım — durum

Son güncelleme: 2026-11-29

## Açık

Kütük senkronu yeniden deneme kodu yazıldı (aşağıda), commit/PR bekliyor. Aile listesi adımı iki düzeltmesi yazıldı (aşağıda), commit/PR bekliyor. Ayrıca talep #178 kodu yazıldı; commit/PR Genel Müdür'de bekliyor. Talebin kaydı Belge'de.

## Sahip kararı bekleyen

Yok.

## Biten (son 10)

- 2026-11-29 · Kütük senkronu geçici GitHub hatasında yeniden dener (`debt-sync/debt-sync.js` `gh()`, yeni `debt-sync/lib/retry.js`, test `debt-sync/test/retry.test.js`). Vaka: SNN-UI günlük senkronu 504 ile kırmızı (run 46266959303). 1 ilk + 3 yeniden deneme, bekleme 2/5/10 sn, yalnız 502/503/504, zaman aşımı, ECONNRESET, ETIMEDOUT; 4xx ve 403 hız sınırı denenmez. Yazan dört çağrı (label create, issue create, issue close, issue reopen) `{ retry: false }`: 504 dönse de işlem yapılmış olabilir. Okuyanlar, issue edit, board item-add/item-edit yeniden denenir. Sabotaj (504 ve zaman aşımı sınıflaması çıkarıldı) kırmızı, geri alınca yeşil. sync-e2e testi Windows'ta atlanıyor, CI Linux'ta koşmalı. Commit/PR Genel Müdür'de bekliyor.
- 2026-11-26 · Kütük kancası yanlış adı arıyordu, düzeltildi (`hooks/stop-debt-push.js`, `debt-sync/lib/debt.js`, test `hooks/test/stop-debt-push.test.js`): kanca `docs/teknik-debt*.md` arıyordu (527093f, 2026-09-19; "borc" yolda da "debt" olmuştu), standart ad `docs/teknik-borc.md` ve `docs/teknik-borc-arsiv.md`. Ad artık tek kaynaktan: `debt-sync/lib/debt.js` `STANDARD_ARCHIVE` ve `LEDGER_GIT_PATHS` (git için `/` ayıraçlı) dışa verir, kanca `./lib/debt` üzerinden çağrıldığında yükler; canlı kopya yoksa ya da eski sürümse kanca çökmez, stderr'e yazıp çıkış 0 verir (sessiz kapanma riski: bu durumda koruma yok, ama oturum da kilitlenmez). Yeni testler: arşiv dosyası, kanca adı = standartlar tablosu + setup şablonu, ortak depo okunamazsa çıkış 0. Eski kodla kırmızı, sabotajla (arşiv adı bozuldu) kırmızı. Aile ölçümü: eski ad 0/19 projede, standart ad 19/19. Önemli: kanca makineye `setup-machine.js --uygula` ile kopyalanır ve canlı kopya main'den tazelenmeden yeni kanca `LEDGER_GIT_PATHS` bulamaz; sıra: PR birleş, canlı kopyayı tazele, sonra makineye kopyala. Commit/PR Genel Müdür'de bekliyor.

- 2026-11-13 · Kurulum betiği aile listesi adımı (`setup/setup-project.js`, `setup/lib/setup-plan.js`, test `setup/test/setup-plan.test.js`): (1) yeniden adlandırılmış depo ikinci kez eklenmez; saf `familyLookup(raw, full, currentNames)` yeni durum `'renamed'` verir, `familyWithEntry` eski kaydın `repo` alanını metin düzeyinde değiştirir (diğer alanlar ve baytlar korunur), `familyPrText` başlık/gövdeyi üretir; IO tarafı `currentNames` her kayıt için `gh api repos/<ad> -q .full_name` çağırır, yalnız adla bulunamazsa; okunamayan kayıt eşlem dışı kalır ve "Uyarılar" altında yazılır. (2) Liste PR'ı açılınca `gh pr merge <no> --repo sinanbocek/SNN-Standartlar --auto --merge --delete-branch`; başarısızlık "otomatik birleştirme açılamadı: <ilk satır>" olur, kurulum düşmez. Sabotaj iki kez kırmızı. Commit/PR Genel Müdür'de bekliyor.

- 2026-11-13 · `.gitignore`'a `__pycache__/` ve `*.pyc` eklendi (canlı kopyada izlenmeyen .pyc yüzünden `refresh()` tazelemeyi durduruyordu). Doğrulandı: `.pyc` varken `git status --porcelain` boş; satırlar kalkınca `?? quality/__pycache__/` göründü (sabotaj). Kod dili taraması temiz. Commit/PR Genel Müdür'de bekliyor.

- 2026-11-10 · TB-010 koddan kapandı (`quality/merge-gate.js`): `fetchProtection` klasik korumaya ek olarak `repos/<repo>/rules/branches/<dal>` okur, denetim adlarını birleştirir, strict ikisinden biri yeterli. Ruleset 403/404 → yok sayılır; diğer hata fırlatır (kapı kapalı). `KISAYOL (TB-010)` yorumu kalktı. Kütük kaydı Belge'de. Commit/PR Genel Müdür'de bekliyor (dal `fix/merge-gate-ruleset`).
- 2026-11-10 · Yerel kontrol Jest kapanış hatasını görüyor (Talep #178, `quality/local-check.js`): çıktı canlı akarken taranır; kod 0 olsa da `Jest environment has been torn down` / `Cannot log after tests are done` görülürse komut kalır, damga yazılmaz. `run()` artık asenkron (çağıran: `command-gates.test.js` düzeltildi, `command-gates.js` yalnız `gate` çağırıyor). Yeni test `quality/test/local-check.test.js`, CI adımı eklendi. Commit/PR Genel Müdür'de bekliyor.
- 2026-11-09 · Birleştirme kapısı `--auto` desteği (`quality/merge-gate.js`): yalnız GitHub'ın zorunlu denetimi beklediği depoda izin; gizli depoda ayrıca "dal güncel olsun" (strict) şart. Commit/PR Genel Müdür'de bekliyor. TB kaydı (ruleset okunmuyor) açılmayı bekliyor.
- 2026-11-05 · `quality/safe_zone.py` ve sosyal medya ölçü denetimi (#175, PR #176). Kaynak: `git log`.
