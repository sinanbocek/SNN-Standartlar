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
expect('not engel olmadığını söyler', note.includes('ENGEL DEĞİLDİR'), true);
expect('not muafiyet yolunu söyler', note.includes('ekran-dili-izin:'), true);
expect('bulgu yoksa not yok', warning.warnMessage([], 'a.ts'), '');
fs.rmSync(root, { recursive: true, force: true });

console.log(fail ? `\n✗ ${fail} test başarısız` : '\n✓ tümü geçti');
process.exit(fail ? 1 : 0);
