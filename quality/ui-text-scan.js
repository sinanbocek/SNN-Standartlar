// Ekran dili taraması: kullanıcının gördüğü metni çıkarır, aile kurallarıyla UYARIR. Hiçbir şeyi durdurmaz.
//   node quality/ui-text-scan.js <klasör>              özet + bulgular
//   node quality/ui-text-scan.js <klasör> --json
//   node quality/ui-text-scan.js <klasör> --diff <ref>  yalnız ref'e göre eklenen satırlar
// Kural: standartlar/ekran-dili-standardi.md · Profil: quality/data/ui-voice-profiles.json
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const { extract, extractorFor } = require('./ui-text-extract');
const { checkText } = require('./ui-text-rules');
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

// SAF
function isScanned(file, exclude = []) {
  return Boolean(extractorFor(file)) && !SKIPPED.some((p) => p.test(file)) && !exclude.some((g) => globToRegExp(g).test(file));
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
    for (const hit of hits) out.push({ file, line: item.line, endLine: item.endLine, rule: hit.rule, good: hit.good, text: item.text });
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

// IO
function scanDirectory(dir, { diffRef = null } = {}) {
  const root = path.resolve(git(dir, ['rev-parse', '--show-toplevel']).trim());
  const profile = loadProfile(root);
  const result = { project: profile.name, address: profile.address, ownChecker: profile.ownChecker, files: 0, unread: [], findings: [] };
  if (profile.ownChecker) return result;

  let added = null;
  let paths = listed(root, ['--cached', '--others']);
  if (diffRef) {
    added = addedLines(git(root, ['diff', '-U0', '--no-color', '--no-ext-diff', diffRef, '--']));
    const untracked = new Set(listed(root, ['--others']));
    paths = paths.filter((p) => added.has(p) || untracked.has(p));
    for (const p of untracked) added.delete(p);
  }
  // Alt klasör verildiyse yalnız o klasör taranır.
  const within = path.relative(root, fs.realpathSync.native(path.resolve(dir))).split(path.sep).join('/');
  if (within && !within.startsWith('..')) paths = paths.filter((p) => p.startsWith(`${within}/`));

  for (const file of paths) {
    if (!isScanned(file, profile.exclude)) continue;
    const full = path.join(root, file);
    try {
      if (!fs.existsSync(full) || fs.statSync(full).size > MAX_SIZE) continue;
      let found = scanSource(file, fs.readFileSync(full, 'utf8'), profile);
      if (added?.has(file)) found = found.filter((f) => touches(f, added.get(file)));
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
    console.error('Kullanım: node quality/ui-text-scan.js <klasör> [--json] [--diff <ref>]');
    process.exitCode = 2;
  } else {
    const result = scanDirectory(dir, { diffRef });
    // process.exit çağrılmaz: borudan okunan uzun çıktı yarıda kesilir.
    console.log(args.includes('--json') ? JSON.stringify(result, null, 1) : report(result));
  }
}

module.exports = { scanSource, scanDirectory, isScanned, isExempt, addedLines, touches, globToRegExp, summarize, report, MAX_SIZE };
