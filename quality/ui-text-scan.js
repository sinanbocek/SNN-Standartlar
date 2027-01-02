// Ekran dili taraması: kullanıcının gördüğü metni çıkarır, aile kurallarıyla UYARIR. Bu komut hiçbir şeyi durdurmaz.
//   node quality/ui-text-scan.js <klasör>              özet + bulgular
//   node quality/ui-text-scan.js <klasör> --json
//   node quality/ui-text-scan.js <klasör> --diff <ref>  yalnız ref'e göre eklenen satırlar
//   node quality/ui-text-scan.js <klasör> --new-texts [--diff <ref>]  eklenen kullanıcı metinleri (ref yoksa HEAD)
// Kural: standartlar/ekran-dili-standardi.md · Profil: quality/data/ui-voice-profiles.json
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const { extract, extractorFor } = require('./ui-text-extract');
const { checkText, isNotText } = require('./ui-text-rules');
const { loadProfile } = require('./ui-text-profile');

const MAX_SIZE = 400000;
// Kullanıcının görmediği yerler: test, örnek ekran, tohum veri, araç, yabancı dil, istem, göç.
const SKIPPED = [
  /(^|\/)(node_modules|dist|build|coverage|vendor|\.next|playwright-report)\//,
  /(^|\/)(tests?|__tests__|__mocks__|__fixtures__|__samples__|fixtures|e2e|test-support|evidence)\//,
  /(^|\/)(mockups?|vitrin|demos?(-[\w-]+)?|tasarim|dev|seeds?|scripts|tools|docs|ekip|reference|migrations|eslint|prompts?|llm|\.claude|\.github)\//,
  /(^|\/)supabase\/(rollback|\.temp)\//,
  /(^|\/)(en\.[cm]?[jt]sx?|locales\/en\/.*)$/i,
  /(^|\/)[^/]*(seed|prompt|mock|logger)[^/]*\.[cm]?[jt]sx?$/i,
  /\.(test|spec|config|min|d)\.[cm]?[jt]sx?$|\.d\.mts$|(^|\/)eslint[^/]*$|-fixture\.ts$|test-helpers\.ts$/,
];
const LEGAL_PATH = /(gizlilik|kvkk|cerez|kullanim-?kosul|kosullar|privacy|terms|aydinlatma|legal|yasal|cookie-?policy)/i;

// SAF: "*" tek klasör içinde, "**" klasörler arasında.
function globToRegExp(glob) {
  const body = glob.split('**').map((part) => part.split('*').map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[^/]*')).join('.*');
  return new RegExp(`^${body}$`);
}

// SAF: göç (.sql) yalnız değişiklik denetiminde okunur; uygulanmış göç toplu taramada sayılmaz.
function isScanned(file, exclude = [], { migrations = false } = {}) {
  if (exclude.some((g) => globToRegExp(g).test(file))) return false;
  if (/\.sql$/i.test(file)) return migrations && /(^|\/)migrations\/[^/]+\.sql$/i.test(file) && !/(^|\/)(tests?|fixtures|seeds?|docs)\//.test(file);
  return Boolean(extractorFor(file)) && !SKIPPED.some((p) => p.test(file));
}

// SAF: aynı ya da bir üst satırda "ekran-dili-izin: <neden>". Nedensiz muafiyet sayılmaz.
function isExempt(lines, line) {
  return [lines[line - 1], lines[line - 2]].some((candidate) => {
    const match = /ekran-dili-izin\s*:(.*)/.exec(candidate ?? '');
    return Boolean(match) && match[1].replace(/(\*\/|-->|\}).*$/, '').trim() !== '';
  });
}

// SAF: tek dosyanın bulguları → [{ file, line, endLine, rule, good, text }]
function scanSource(file, source, profile = {}) {
  const lines = source.split('\n');
  const legal = LEGAL_PATH.test(file);
  const out = [];
  for (const item of extract(source, file)) {
    const hits = checkText(item, { ...profile, legal });
    if (!hits.length || isExempt(lines, item.line)) continue;
    for (const hit of hits) out.push({ file, line: item.line, endLine: item.endLine, ...hit, text: item.text });
  }
  return out;
}

// SAF: `git diff -U0` çıktısı → Map(dosya → eklenen satır numaraları)
function addedLines(diff) {
  const out = new Map();
  let file = null;
  for (const line of String(diff).split('\n')) {
    if (line.startsWith('+++ ')) { file = line.slice(4).replace(/^b\//, '').replace(/[\t\r]+$/, ''); continue; }
    const hunk = /^@@ -\S+ \+(\d+)(?:,(\d+))? @@/.exec(line);
    if (!hunk || !file) continue;
    const set = out.get(file) ?? out.set(file, new Set()).get(file);
    for (let i = 0; i < Number(hunk[2] ?? 1); i++) set.add(Number(hunk[1]) + i);
  }
  return out;
}

// SAF: metin eklenen satırlardan birine değiyor mu?
function touches(finding, added) {
  for (let i = finding.line; i <= finding.endLine; i++) if (added.has(i)) return true;
  return false;
}

const git = (root, args) => execFileSync('git', ['-c', 'core.quotepath=false', '-C', root, ...args], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] });
const listed = (root, args) => git(root, ['ls-files', '-z', '--exclude-standard', ...args]).split('\0').filter(Boolean);

// SAF: tabana göre yeni olanlar. Eklenen satıra değmeyen ve tabanda zaten duran (taşınan, yeniden
// girintilenen) öğe yeni sayılmaz; kopyalanan ikinci örnek yenidir.
function keepNew(items, baseItems, added, key) {
  const spare = new Map();
  for (const item of baseItems) spare.set(key(item), (spare.get(key(item)) ?? 0) + 1);
  const touched = [];
  for (const item of items) {
    if (touches(item, added)) touched.push(item);
    else spare.set(key(item), (spare.get(key(item)) ?? 0) - 1);
  }
  return touched.filter((item) => {
    const left = spare.get(key(item)) ?? 0;
    spare.set(key(item), left - 1);
    return left <= 0;
  });
}

// IO: taban commit'teki hâl; dosya tabanda yoksa null.
function baseSource(root, base, file) {
  try { return git(root, ['show', `${base}:${file}`]); } catch { return null; }
}

// IO: dosyadaki öğelerden yalnız tabana göre yeni olanlar. read: (kaynak) => öğeler
function newSince(root, file, base, read, key) {
  const items = read(fs.readFileSync(path.join(root, file), 'utf8'));
  if (!items.length) return items;
  const before = baseSource(root, base, file);
  if (before === null) return items; // tabanda olmayan dosyanın tamamı yenidir
  const added = addedLines(git(root, ['diff', '-U0', '--no-color', '--no-ext-diff', base, '--', file])).get(file) ?? new Set();
  return keepNew(items, read(before), added, key);
}

const findingsSince = (root, file, base, profile) =>
  newSince(root, file, base, (source) => scanSource(file, source, profile), (f) => `${f.rule} ${f.text}`);

// IO: tabandan bu yana değişen ve izlenmeyen dosyalar.
const changedSince = (root, base) => [...new Set([
  ...git(root, ['diff', '--name-only', '-z', '--no-ext-diff', base, '--']).split('\0').filter(Boolean),
  ...listed(root, ['--others']),
])];

const readable = (root, file) => {
  const full = path.join(root, file);
  return fs.existsSync(full) && fs.statSync(full).size <= MAX_SIZE;
};

const rootOf = (dir) => path.resolve(git(dir, ['rev-parse', '--show-toplevel']).trim());

// Alt klasör verildiyse yalnız o klasör taranır.
function within(root, dir, paths) {
  const sub = path.relative(root, fs.realpathSync.native(path.resolve(dir))).split(path.sep).join('/');
  return sub && !sub.startsWith('..') ? paths.filter((p) => p.startsWith(`${sub}/`)) : paths;
}

// IO: eklenen kullanıcı metinleri (yinelenen bir kez).
function newTexts(dir, { diffRef = 'HEAD' } = {}) {
  const root = rootOf(dir);
  const profile = loadProfile(root);
  const out = new Map();
  for (const file of within(root, dir, changedSince(root, diffRef))) {
    if (!isScanned(file, profile.exclude, { migrations: true }) || !readable(root, file)) continue;
    try {
      const read = (source) => extract(source, file).filter((t) => !isNotText(t.text));
      for (const item of newSince(root, file, diffRef, read, (t) => t.text)) {
        if (!out.has(item.text)) out.set(item.text, { file, line: item.line, text: item.text });
      }
    } catch (e) {
      process.stderr.write(`${file} okunamadı: ${e.message.split('\n')[0]}\n`);
    }
  }
  return [...out.values()];
}

// IO
function scanDirectory(dir, { diffRef = null } = {}) {
  const root = rootOf(dir);
  const profile = loadProfile(root);
  const result = { project: profile.name, address: profile.address, ownChecker: profile.ownChecker, files: 0, unread: [], findings: [] };
  if (profile.ownChecker) return result;

  const paths = within(root, dir, diffRef ? changedSince(root, diffRef) : listed(root, ['--cached', '--others']));
  for (const file of paths) {
    if (!isScanned(file, profile.exclude, { migrations: Boolean(diffRef) })) continue;
    try {
      if (!readable(root, file)) continue;
      const found = diffRef
        ? findingsSince(root, file, diffRef, profile)
        : scanSource(file, fs.readFileSync(path.join(root, file), 'utf8'), profile);
      result.files += 1;
      result.findings.push(...found);
    } catch (e) {
      result.unread.push(`${file}: ${e.message.split('\n')[0]}`);
    }
  }
  return result;
}

// SAF
function summarize(findings) {
  const by = {};
  for (const f of findings) by[f.rule] = (by[f.rule] ?? 0) + 1;
  return by;
}

const describe = (f) => `${f.file}:${f.line}  [${f.rule}] "${f.text.length > 160 ? `${f.text.slice(0, 160)}…` : f.text}"\n    Doğrusu: ${f.good}`;

// SAF
function report(result) {
  if (result.ownChecker) return `${result.project}: projenin kendi denetçisi var; ortak denetçi çalışmadı.`;
  const lines = result.findings.map(describe);
  lines.push(
    `Ekran dili · ${result.project} (hitap: ${result.address ?? 'karar yok'}): ${result.files} dosya, ${result.findings.length} uyarı. Uyarılar işi durdurmaz.`,
    ...Object.entries(summarize(result.findings)).sort((a, b) => b[1] - a[1]).map(([rule, n]) => `  ${rule}: ${n}`),
  );
  if (result.unread.length) lines.push(`Okunamayan dosya: ${result.unread.length}`, ...result.unread.slice(0, 10).map((u) => `  ${u}`));
  return lines.join('\n');
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const i = args.indexOf('--diff');
  const diffRef = i >= 0 ? args[i + 1] : null;
  const dir = args.find((a, k) => !a.startsWith('--') && (i < 0 || k !== i + 1));
  if (!dir || (i >= 0 && !diffRef)) {
    console.error('Kullanım: node quality/ui-text-scan.js <klasör> [--json] [--diff <ref>] [--new-texts]');
    process.exitCode = 2;
  } else {
    // process.exit çağrılmaz: borudan okunan uzun çıktı yarıda kesilir.
    if (args.includes('--new-texts')) {
      const texts = newTexts(dir, diffRef ? { diffRef } : {});
      console.log(args.includes('--json') ? JSON.stringify(texts, null, 1)
        : [...texts.map((t) => `${t.file}:${t.line}  "${t.text}"`), `${texts.length} yeni ekran metni.`].join('\n'));
    } else {
      const result = scanDirectory(dir, { diffRef });
      console.log(args.includes('--json') ? JSON.stringify(result, null, 1) : report(result));
    }
  }
}

module.exports = { scanSource, scanDirectory, newTexts, findingsSince, keepNew, isScanned, isExempt, addedLines, touches, globToRegExp, summarize, report, MAX_SIZE };
