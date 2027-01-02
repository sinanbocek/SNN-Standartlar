// Ekran dili taraması testleri. Çalıştır: node quality/test/ui-text-scan.test.js
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const scan = require('../ui-text-scan');
const profiles = require('../ui-text-profile');
const { extract } = require('../ui-text-extract');

let fail = 0;
const expect = (name, actual, wanted) => {
  const ok = JSON.stringify(actual) === JSON.stringify(wanted);
  if (!ok) fail += 1;
  console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : `\n    gelen: ${JSON.stringify(actual)}\n    beklenen: ${JSON.stringify(wanted)}`}`);
};

const siz = { address: 'siz' };
const sen = { address: 'sen' };
const literal = (text) => `export const a = ${JSON.stringify(text)};`;
const rules = (text, profile = siz, file = 'src/a.ts') => scan.scanSource(file, literal(text), profile).map((f) => f.rule);

console.log('— kaynak vakalar (2026-12-28)');
expect('yüklemsiz cümle yakalanır', rules('Teklif hâlâ eski fiyatla.'), ['yuklemsiz']);
const retry = 'İşiniz yarıda kaldı. Aynı dosyalarla yeniden başlatabilirsin.';
expect('siz profilinde sen hitabı yakalanır', rules(retry, siz), ['hitap']);
expect('sen profilinde aynı cümle geçer', rules(retry, sen), []);
expect('hitap kararı yoksa kural çalışmaz', rules(retry, { address: null }), []);
expect('sen profilinde siz hitabı yakalanır', rules('Lütfen tekrar deneyin.', sen), ['hitap']);
expect('kaçamak hata yakalanır', rules('Beklenmeyen bir hata oluştu'), ['kacamak-hata']);
expect('ne yapılacağını söyleyen hata geçer', rules('Beklenmeyen bir hata oluştu. Sayfayı yenileyin.'), []);
expect('yapay zekâ istemi yakalanmaz', rules('Sen uzman bir sigorta danışmanısın. Kısa bir analiz yaz...'), []);
expect('@keyframes yakalanmaz', rules('@keyframes livePulse { 0% { opacity: 1; } 50% { opacity: 0.5; } }'), []);
expect('function( dizgesi yakalanmaz', rules('(function () { var mesaj = "sunucu yok..."; })()'), []);

console.log('— öteki kurallar');
expect('teknik sözcük', rules('Sunucuya ulaşılamadı.'), ['teknik-sozcuk']);
expect('gizlilik sayfasında teknik sözcük serbest', rules('Bilgiler sunucumuza gider.', siz, 'site/gizlilik.ts'), []);
expect('tek başına İngilizce anahtar sayılmaz', rules('Settings'), []);
expect('ekrandaki İngilizce sözcük sayılır', scan.scanSource('src/a.tsx', 'export const A = () => <button>Submit</button>;', siz).map((f) => f.rule), ['teknik-sozcuk']);
expect('fiil -le emri yüklemdir', rules('Devam etmek için ekranı yenile.', sen), []);
expect('uzun cümle', rules(`${'çok '.repeat(21)}uzundur.`), ['uzun-cumle']);
expect('cümle ortasında uzun çizgi', rules('Bildirimler kapalı — açmak için dokunun.'), ['uzun-cizgi']);
expect('başlıktaki çizgi serbest', rules('Gizlilik Politikası — SNN Games'), []);
expect('alan adlı başlık serbest', rules('İhale Özeti — ihaleozeti.com'), []);
expect('üç nokta', rules('Kaydediliyor...'), ['uc-nokta']);
expect('çift boşluk', rules('Teklif  açılamadı.'), ['cift-bosluk']);
expect('proje sözlüğü', rules('İş emrini basın.', { terms: [{ avoid: 'iş emri', use: 'refakat kartı' }] }), ['sozluk']);
expect('korunan metin denetlenmez', rules('Teklif hâlâ eski fiyatla.', { protected: ['eski fiyatla'] }), []);

console.log('— hitapta yanlış alarmlar (2026-12-28 aile okuması)');
expect('büyük harfli veri sözcüğü', rules('SİZİN', sen), []);
expect('iki kişiye seslenen çoğul', rules('Aynı anda oynayın, kodla bağlanın', sen), []);
expect('kullanıcının sorduğu soru', rules('Bildirim gönderiyor musunuz?', sen), []);
expect('"istiyor musunuz" yine yakalanır', rules('Silmek istiyor musunuz?', sen), ['hitap']);

console.log('— veritabanı iletisi');
const sql = "-- raise exception 'Yorumdaki ileti...';\nraise notice 'Göç bitti...';\nraise exception 'Kayıt bulunamadı: %', v;";
expect('yalnız kullanıcı iletisi okunur', extract(sql, 'm.sql').map((t) => [t.line, t.text]), [[3, 'Kayıt bulunamadı: {}']]);
expect('göç toplu taramada sayılmaz', scan.isScanned('supabase/migrations/1.sql'), false);
expect('göç değişiklik denetiminde okunur', scan.isScanned('supabase/migrations/1.sql', [], { migrations: true }), true);
expect('göç iletisi durdurmaz', scan.scanSource('migrations/1.sql', "raise exception 'Kayıt açılamadı...';", siz).map((f) => f.blocking), [false]);
expect('kesin kurallar', scan.scanSource('a.ts', literal('Açılıyor...'), siz).map((f) => f.blocking), [true]);

console.log('— çıkarma');
const texts = (source, file) => extract(source, file).map((t) => t.text);
expect('JSX cümlesi birleşir', texts('export const A = () => <p>Teklif <b>{name}</b> için hazır.</p>;', 'a.tsx'), ['Teklif {} için hazır.']);
expect('.ts dosyasında <T>x dönüşümü bozulmaz', texts('const a = <string>x; const b = "Açıldı.";', 'a.ts'), ['Açıldı.']);
expect('console satırı okunmaz', texts('console.log("Sunucu açıldı.");', 'a.ts'), []);
expect('İngilizce blok okunmaz', texts('export default { en: { a: "Sign in here." }, tr: { a: "Giriş yapın." } };', 'a.ts'), ['Giriş yapın.']);
expect('HTML yazısı ve özelliği', texts('<p alt="x">Teklif hazır.</p><img alt="Depo görünümü">', 'a.html'), ['x', 'Depo görünümü', 'Teklif hazır.']);

console.log('— muafiyet');
const lines = (comment) => `${comment}\nexport const a = "Kaydediliyor...";`;
expect('nedenli muafiyet', scan.scanSource('a.ts', lines('// ekran-dili-izin: cihazın kendi metni'), siz).length, 0);
expect('nedensiz muafiyet sayılmaz', scan.scanSource('a.ts', lines('// ekran-dili-izin:'), siz).length, 1);
expect('JSX yorumunda nedensiz muafiyet sayılmaz', scan.isExempt(['{/* ekran-dili-izin: */}'], 1), false);

console.log('— kapsam');
for (const file of ['src/a.test.ts', 'tests/a.ts', 'src/vitrin/A.tsx', 'demos-x/a.tsx', 'src/i18n/en.ts', 'scripts/a.js', 'supabase/migrations/1.ts', 'db/seed.ts', 'vite.config.ts', 'README.md']) {
  expect(`${file} denetlenmez`, scan.isScanned(file), false);
}
expect('uygulama dosyası denetlenir', scan.isScanned('src/pages/Home.tsx'), true);
expect('profildeki yol kalıbı', scan.isScanned('magaza/sosyal/a.html', ['magaza/**']), false);

console.log('— proje adı');
const family = [{ repo: 'globalhedef/global-hedef-web-platform', dir: 'GHS-Panel' }];
expect('depo adresinden bulunur', profiles.projectName({ originUrl: 'https://github.com/globalhedef/global-hedef-web-platform.git', mainDir: '/x/agent-1' }, family), 'GHS-Panel');
expect('adres yoksa ana klasör adı', profiles.projectName({ originUrl: '', mainDir: '/x/SNN-UI' }, family), 'SNN-UI');
const pulmaca = require('../data/ui-voice-profiles.json').profiles['SNN-Games-Pulmaca'];
expect('Pulmaca SSS sayfası taranmaz', scan.isScanned('site/sss.html', pulmaca.exclude), false);
expect('Pulmaca öteki site sayfaları taranır', scan.isScanned('site/index.html', pulmaca.exclude), true);
expect('projenin dosyası önce gelir', profiles.mergeProfile({ address: 'siz', exclude: ['a/**'] }, { address: 'sen' }).address, 'sen');

console.log('— git üzerinde');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ekran-dili-'));
const git = (...args) => execFileSync('git', ['-C', root, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'core.autocrlf=false', ...args], { stdio: 'pipe' });
git('init', '-q');
fs.writeFileSync(path.join(root, 'a.ts'), 'export const old = "Eski yükleniyor...";\n');
git('add', '.');
git('commit', '-qm', 'ilk');
fs.appendFileSync(path.join(root, 'a.ts'), 'export const added = "Yeni yükleniyor...";\n');
fs.mkdirSync(path.join(root, 'yeni'));
fs.writeFileSync(path.join(root, 'yeni', 'b.ts'), 'export const b = "Açılıyor...";\n');
const found = (result) => result.findings.map((f) => `${f.file}:${f.line}`).sort();
expect('bütün tarama', found(scan.scanDirectory(root)), ['a.ts:1', 'a.ts:2', 'yeni/b.ts:1']);
expect('--diff yalnız eklenen ve izlenmeyen satırlar', found(scan.scanDirectory(root, { diffRef: 'HEAD' })), ['a.ts:2', 'yeni/b.ts:1']);
expect('yeni metin listesi', scan.newTexts(root).map((t) => `${t.file}:${t.line} ${t.text}`).sort(), ['a.ts:2 Yeni yükleniyor...', 'yeni/b.ts:1 Açılıyor...']);
fs.writeFileSync(path.join(root, '.snn-ekran-dili.json'), '{ "ownChecker": true }');
expect('projenin kendi denetçisi varsa çalışmaz', scan.scanDirectory(root).findings.length, 0);
fs.rmSync(root, { recursive: true, force: true });

console.log(fail ? `\n✗ ${fail} test başarısız` : '\n✓ tümü geçti');
process.exit(fail ? 1 : 0);
