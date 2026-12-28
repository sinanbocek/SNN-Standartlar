// Ekran dili İŞ SONU KAPISI: ajanın bu işte yazdığı metinde kesin hata (rules: blocking) kaldıysa iş bitmez.
//
// Yazma kancası dokunulan her dosyayı "ajan" anahtarıyla geçici klasöre kaydeder; dosya ilk görüldüğünde
// deposunun o anki HEAD'i taban olur. Kapı yalnız bu dosyalarda, tabana göre yeni metne bakar: ajan arada
// commit atsa da görülür; eski metin ve başka oturumun dosyası işi durdurmaz.
// KISAYOL: ilk dokunuştan önce commit'siz duran satırlar tabanda olmadığı için yeni sayılır;
// ayırmak gerekirse yazma ÖNCESİ kancasında dosyanın kopyası saklanmalı.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');

const scan = require('./ui-text-scan');
const { loadProfile, git } = require('./ui-text-profile');

const EMPTY_TREE = '4b825dc642cb6eb9a060e54bf8d69288fbee4904';
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_SHOWN = 15;

const stateDir = () => process.env.SNN_UI_STATE_DIR || path.join(os.tmpdir(), 'snn-ekran-dili-kapi');

// SAF: alt ajanın kimliği tek başına yeter (session_id'sinin üst oturumunki olup olmadığı belgede yok).
function keyFor({ agent_id: agent, session_id: session } = {}) {
  return (agent ? `agent-${agent}` : `session-${session || 'yok'}`).replace(/[^\w.-]/g, '_');
}

// SAF: engelleyen bulgular varsa kararı verir.
function decide({ findings, stopHookActive }) {
  if (!findings.length) return null;
  // İkinci turda asla yeniden engellenmez (hooks/lib/stop-gate-plan.js ile aynı davranış).
  if (stopHookActive) return { systemMessage: `⚠ Ekran dili: ${findings.length} kesin hata hâlâ duruyor. İş bitmiş sayılmaz.` };
  const lines = findings.slice(0, MAX_SHOWN).map((f) => `  ${f.file}:${f.line} [${f.rule}] "${f.text.slice(0, 120)}"\n    Doğrusu: ${f.good}`);
  if (findings.length > MAX_SHOWN) lines.push(`  ...ve ${findings.length - MAX_SHOWN} hata daha`);
  return {
    decision: 'block',
    reason: [
      `[ekran dili] Bu işte yazdığın kullanıcı metninde ${findings.length} kesin hata var. İşi bitirmeden düzelt:`,
      ...lines,
      'Metin bilerek böyleyse satıra ya da bir üstüne "ekran-dili-izin: <neden>" yorumu yaz; kapı açılır.',
      'İzin yazdıysan iş sonunda sahibe söyle.',
      'Kural: standartlar/ekran-dili-standardi.md',
    ].join('\n'),
  };
}

// IO: bir haftadan eski kayıtlar silinir.
function clean(dir, now = Date.now()) {
  let names = [];
  try { names = fs.readdirSync(dir); } catch { return; }
  for (const name of names) {
    const full = path.join(dir, name);
    try {
      if (now - fs.statSync(full).mtimeMs > MAX_AGE_MS) fs.rmSync(full, { recursive: true, force: true });
    } catch { /* başka süreç sildi */ }
  }
}

// IO: yazılan dosyayı kaydeder. Her dosya ayrı kayıttır: koşut yazmalar birbirini ezmez.
function record(input) {
  const filePath = input.tool_input?.file_path;
  if (!filePath) return;
  const resolved = path.resolve(input.cwd || process.cwd(), filePath);
  if (!fs.existsSync(resolved)) return;
  const full = fs.realpathSync.native(resolved);
  // Dosya başka bir çalışma ağacında olabilir: kök dosyanın kendisinden bulunur.
  const top = git(path.dirname(full), ['rev-parse', '--show-toplevel']);
  if (!top) return;
  const root = fs.realpathSync.native(top);
  const file = path.relative(root, full).split(path.sep).join('/');
  if (!scan.isScanned(file, [], { migrations: true })) return;
  const dir = path.join(stateDir(), keyFor(input));
  if (!fs.existsSync(dir)) clean(stateDir());
  fs.mkdirSync(dir, { recursive: true });
  const base = git(root, ['rev-parse', '--verify', '-q', 'HEAD']) || EMPTY_TREE;
  const entry = path.join(dir, `${crypto.createHash('sha1').update(full).digest('hex')}.json`);
  try {
    fs.writeFileSync(entry, JSON.stringify({ root, file, base }), { flag: 'wx' }); // ilk taban korunur
  } catch (e) {
    if (e.code !== 'EEXIST') throw e;
  }
}

// IO: bu ajanın dosyalarında tabandan bu yana eklenen kesin hatalar.
function blockingFindings(input) {
  const dir = path.join(stateDir(), keyFor(input));
  let names = [];
  try { names = fs.readdirSync(dir); } catch { return []; }
  const profiles = new Map();
  const out = [];
  for (const name of names) {
    try {
      const { root, file, base } = JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8'));
      if (!fs.existsSync(path.join(root, file)) || fs.statSync(path.join(root, file)).size > scan.MAX_SIZE) continue;
      if (!profiles.has(root)) profiles.set(root, loadProfile(root));
      const profile = profiles.get(root);
      if (profile.ownChecker || !scan.isScanned(file, profile.exclude, { migrations: true })) continue;
      if (base !== EMPTY_TREE && git(root, ['cat-file', '-t', base]) !== 'commit') continue; // taban yoksa ölçülemez
      out.push(...scan.findingsSince(root, file, base, profile).filter((f) => f.blocking));
    } catch { /* kapının kendi arızası işi durdurmaz */ }
  }
  return out.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
}

const evaluate = (input) => decide({ findings: blockingFindings(input), stopHookActive: Boolean(input.stop_hook_active) });

module.exports = { keyFor, decide, clean, record, evaluate, stateDir, EMPTY_TREE, MAX_AGE_MS };
