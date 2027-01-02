// Ekran dili NOTLARI: işe başlarken hatırlatma, yazınca uyarı. Buradaki hiçbir şey ENGELLEMEZ;
// durduran tek yer iş sonu kapısıdır (quality/ui-text-gate.js).
// Yazım anında dosyanın tamamı ayrıştırılır; yalnız HEAD'e göre yeni metindeki bulgu bildirilir.
'use strict';
const fs = require('fs');
const path = require('path');

const scan = require('./ui-text-scan');
const { loadProfile, git } = require('./ui-text-profile');

const MAX_SHOWN = 6;
const MAX_TERMS = 15;
const MAX_WORDS = 130;
const GUIDE = 'docs/ses-rehberi.md';

const wordCount = (text) => text.split(/\s+/).filter(Boolean).length;

// SAF: işe başlarken verilen kısa kural metni.
function reminderText({ address = null, terms = [], ownChecker = false }, { guide = null } = {}) {
  const head = '[ekran dili] Kullanıcının okuyacağı metni baştan şöyle yaz:';
  const tail = 'İş sonunda yeni ekran metinlerini ve yazdığın "ekran-dili-izin" yorumlarını liste olarak yaz.';
  if (ownChecker) {
    return [head.replace(' baştan şöyle yaz:', ' bu projenin kendi ses rehberine göre yaz.'), guide ? `Önce oku: ${guide}` : 'Rehberi ve denetçiyi projede bul.', tail].join('\n');
  }
  const lines = [
    head,
    '- Ne göreceğini ya da ne yapacağını söyle; sistemin içini anlatma.',
    '- Gündelik sözcük kullan; "sunucu", "veritabanı" yazma.',
    '- Uyarı ve bilgi cümlesi yüklemle biter; hata ne oldu, ne yapılacak der.',
    '- En çok 20 sözcük; üç nokta tek karakter (…); cümle ortasında uzun çizgi yok.',
    address
      ? `Hitap: "${address}". Karıştırma.`
      : 'Hitap kararı yok. Ekran metni yazacaksan önce sahibe sor ("sen" mi "siz" mi); cevabı proje kökündeki .snn-ekran-dili.json dosyasına {"address": "..."} olarak yaz. Soramıyorsan (alt ajan) dosyadaki hitabı sürdür.',
    ...(guide ? [`Ses rehberi (önce oku): ${guide}`] : []),
  ];
  const pairs = [];
  for (const { avoid, use } of terms.filter((t) => t && t.avoid).slice(0, MAX_TERMS)) {
    const pair = use ? `"${avoid}" yerine "${use}"` : `"${avoid}" yazma`;
    if (wordCount([...lines, 'Sözlük:', ...pairs, pair, tail].join(' ')) > MAX_WORDS) break;
    pairs.push(pair);
  }
  if (pairs.length) lines.push(`Sözlük: ${pairs.join('; ')}.`);
  return [...lines, tail].join('\n');
}

// IO: ekran metni üreten projede hatırlatma metni; değilse boş.
function reminderFor(cwd) {
  const root = git(cwd, ['rev-parse', '--show-toplevel']);
  if (!root) return '';
  const profile = loadProfile(root);
  const files = git(root, ['ls-files', '-z', '--cached', '--others', '--exclude-standard']).split('\0');
  if (!files.some((f) => f && scan.isScanned(f, profile.exclude))) return '';
  return reminderText(profile, { guide: fs.existsSync(path.join(root, GUIDE)) ? GUIDE : null });
}

// SAF: ajana gösterilecek not.
function warnMessage(findings, file) {
  if (!findings.length) return '';
  const shown = findings.slice(0, MAX_SHOWN).map((f) => `  ${f.line}. satır [${f.rule}${f.blocking ? ' · kesin' : ''}] "${f.text.slice(0, 120)}"\n    Doğrusu: ${f.good}`);
  if (findings.length > MAX_SHOWN) shown.push(`  ...ve ${findings.length - MAX_SHOWN} uyarı daha`);
  return [
    `[ekran dili · uyarı] ${file} içine yazılan metin:`,
    ...shown,
    '',
    'Aile standardı: standartlar/ekran-dili-standardi.md. Yazma işlemi sürdü; şimdi engel değildir.',
    '"Kesin" olanlar düzelmeden iş bitmez. Eski metinleri bu iş için toplu değiştirme.',
    'Metin bilerek böyleyse satıra ya da üstüne "ekran-dili-izin: <neden>" yorumu yaz.',
  ].join('\n');
}

// IO: diskteki dosyanın yeni metnindeki bulgular. { file, findings }
function inspect(filePath) {
  const none = { file: '', findings: [] };
  if (!filePath || !fs.existsSync(filePath) || fs.statSync(filePath).size > scan.MAX_SIZE) return none;
  const full = fs.realpathSync.native(path.resolve(filePath));
  // Dosya başka bir çalışma ağacında olabilir: kök dosyanın kendisinden bulunur.
  const root = git(path.dirname(full), ['rev-parse', '--show-toplevel']);
  if (!root) return none;
  const file = path.relative(fs.realpathSync.native(root), full).split(path.sep).join('/');
  const profile = loadProfile(root);
  if (profile.ownChecker || !scan.isScanned(file, profile.exclude, { migrations: true })) return none;

  const tracked = git(root, ['ls-files', '--', file]);
  if (!tracked && git(root, ['ls-files', '--others', '--exclude-standard', '--', file]) === '') return none; // .gitignore
  return { file, findings: scan.findingsSince(root, file, 'HEAD', profile) };
}

module.exports = { reminderText, reminderFor, inspect, warnMessage, wordCount, MAX_SHOWN, MAX_WORDS };
