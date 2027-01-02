// Ekran dili uyarı kipi testleri. Çalıştır: node quality/test/ui-text-warn.test.js
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const warning = require('../ui-text-warn');

let fail = 0;
const expect = (name, actual, wanted) => {
  const ok = JSON.stringify(actual) === JSON.stringify(wanted);
  if (!ok) fail += 1;
  console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : `\n    gelen: ${JSON.stringify(actual)}\n    beklenen: ${JSON.stringify(wanted)}`}`);
};

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ekran-dili-uyari-'));
const git = (...args) => execFileSync('git', ['-C', root, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'core.autocrlf=false', ...args], { stdio: 'pipe' });
const write = (file, text) => fs.writeFileSync(path.join(root, file), text);
const lines = (file) => warning.inspect(path.join(root, file)).findings.map((f) => f.line);

git('init', '-q');
write('.gitignore', 'gizli.ts\n');
write('a.tsx', 'export const A = () => (\n  <p>\n    Teklif hâlâ\n    eski fiyatla.\n  </p>\n);\nexport const old = "Eski yükleniyor...";\n');
git('add', '.');
git('commit', '-qm', 'ilk');

expect('değişmeyen dosyada uyarı yok', lines('a.tsx'), []);
write('a.tsx', fs.readFileSync(path.join(root, 'a.tsx'), 'utf8') + 'export const added = "Yeni yükleniyor...";\n');
expect('yalnız eklenen satır bildirilir', lines('a.tsx'), [8]);
write('a.tsx', fs.readFileSync(path.join(root, 'a.tsx'), 'utf8').replace('eski fiyatla.', 'yeni fiyatla.'));
expect('çok satırlı metnin değişen satırı yakalanır', lines('a.tsx'), [3, 8]);
write('yeni.ts', 'export const b = "Açılıyor...";\n');
expect('izlenmeyen dosyanın tamamı yenidir', lines('yeni.ts'), [1]);
write('gizli.ts', 'export const c = "Açılıyor...";\n');
expect('gitignore dosyası atlanır', lines('gizli.ts'), []);
expect('olmayan dosya', lines('yok.ts'), []);

const note = warning.warnMessage(warning.inspect(path.join(root, 'yeni.ts')).findings, 'yeni.ts');
expect('not engel olmadığını söyler', note.includes('engel değildir'), true);
expect('not muafiyet yolunu söyler', note.includes('ekran-dili-izin:'), true);
expect('bulgu yoksa not yok', warning.warnMessage([], 'a.ts'), '');
expect('kesin bulgu işaretlenir', note.includes('uc-nokta · kesin'), true);

console.log('— hatırlatma');
const terms = Array.from({ length: 40 }, (_, i) => ({ avoid: `eski ad ${i}`, use: `yeni ad ${i}` }));
const full = warning.reminderText({ address: 'siz', terms }, { guide: 'docs/ses-rehberi.md' });
expect('hitap, rehber ve liste isteği var', ['"siz"', 'docs/ses-rehberi.md', 'liste olarak yaz', '"ekran-dili-izin" yorumlarını'].every((s) => full.includes(s)), true);
expect('uzun sözlükte bile kısa kalır', warning.wordCount(full) <= warning.MAX_WORDS, true);
expect('sözlük terimi girer', full.includes('"eski ad 0" yerine "yeni ad 0"'), true);
const undecided = warning.reminderText({ terms }, { guide: 'docs/ses-rehberi.md' });
expect('hitap kararı yoksa sahibe sorulur ve cevap dosyaya yazılır', ['önce sahibe sor', '"sen" mi "siz" mi', '.snn-ekran-dili.json', '{"address": "..."}', 'Soramıyorsan (alt ajan) dosyadaki hitabı sürdür'].every((s) => undecided.includes(s)), true);
expect('soru cümlesiyle de kısa kalır', warning.wordCount(undecided) <= warning.MAX_WORDS, true);
expect('hitap kararı varsa soru yok', full.includes('sahibe sor'), false);
expect('kendi denetçisi olan projede rehberine yönlendirir', warning.reminderText({ ownChecker: true }, { guide: 'docs/ses-rehberi.md' }).includes('kendi ses rehberine'), true);
expect('ekran metni olan projede hatırlatır', warning.reminderFor(root).includes('[ekran dili]'), true);
write('.snn-ekran-dili.json', '{ "exclude": ["**"] }');
expect('ekran metni olmayan projede sessiz', warning.reminderFor(root), '');
expect('git deposu değilse sessiz', warning.reminderFor(os.tmpdir()), '');
fs.rmSync(root, { recursive: true, force: true });

console.log(fail ? `\n✗ ${fail} test başarısız` : '\n✓ tümü geçti');
process.exit(fail ? 1 : 0);
