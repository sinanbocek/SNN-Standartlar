// Ekran dili UYARI KİPİ: ajan bir dosyaya kullanıcıya görünen metin yazınca not düşer. ENGELLEMEZ.
// Dosyanın tamamı ayrıştırılır; yalnız HEAD'e göre eklenen satırlardaki bulgu bildirilir.
'use strict';
const fs = require('fs');
const path = require('path');

const scan = require('./ui-text-scan');
const { loadProfile, git } = require('./ui-text-profile');

const MAX_SHOWN = 6;

// SAF: ajana gösterilecek not.
function warnMessage(findings, file) {
  if (!findings.length) return '';
  const shown = findings.slice(0, MAX_SHOWN).map((f) => `  ${f.line}. satır [${f.rule}] "${f.text.slice(0, 120)}"\n    Doğrusu: ${f.good}`);
  if (findings.length > MAX_SHOWN) shown.push(`  ...ve ${findings.length - MAX_SHOWN} uyarı daha`);
  return [
    `[ekran dili · uyarı] ${file} içine yazılan metin:`,
    ...shown,
    '',
    'Aile standardı: standartlar/ekran-dili-standardi.md. Bu bir ENGEL DEĞİLDİR; yazma işlemi sürdü.',
    'Yeni yazdığın metni düzelt; dosyadaki eski metinleri bu iş için toplu değiştirme.',
    'Metin bilerek böyleyse satıra ya da üstüne "ekran-dili-izin: <neden>" yorumu yaz.',
  ].join('\n');
}

// IO: diskteki dosyanın yeni satırlarındaki bulgular. { file, findings }
function inspect(filePath) {
  const none = { file: '', findings: [] };
  if (!filePath || !fs.existsSync(filePath) || fs.statSync(filePath).size > scan.MAX_SIZE) return none;
  const full = fs.realpathSync.native(path.resolve(filePath));
  // Dosya başka bir çalışma ağacında olabilir: kök dosyanın kendisinden bulunur.
  const root = git(path.dirname(full), ['rev-parse', '--show-toplevel']);
  if (!root) return none;
  const file = path.relative(fs.realpathSync.native(root), full).split(path.sep).join('/');
  const profile = loadProfile(root);
  if (profile.ownChecker || !scan.isScanned(file, profile.exclude)) return none;

  const tracked = git(root, ['ls-files', '--', file]);
  if (!tracked && git(root, ['ls-files', '--others', '--exclude-standard', '--', file]) === '') return none; // .gitignore
  let findings = scan.scanSource(file, fs.readFileSync(full, 'utf8'), profile);
  if (tracked && findings.length) {
    const added = scan.addedLines(git(root, ['-c', 'core.quotepath=false', 'diff', '-U0', '--no-color', '--no-ext-diff', 'HEAD', '--', file])).get(file) ?? new Set();
    findings = findings.filter((f) => scan.touches(f, added));
  }
  return { file, findings };
}

module.exports = { inspect, warnMessage, MAX_SHOWN };
