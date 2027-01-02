// Ekran dili bekçisi; olaya göre davranır:
//   SessionStart, SubagentStart : kısa kural metni bağlama eklenir (ilk satır yazılmadan)
//   PostToolUse (Edit|Write|MultiEdit) : dosya kaydedilir, yeni metindeki bulgu not edilir (engellemez)
//   Stop, SubagentStop : bu ajanın yazdığı yeni metinde kesin hata kaldıysa iş bitmez
// Yonlendirme: kural ortak depoda (snn-standartlar/quality/ui-text-*.js). Bkz. ./lib/shared.js
// Kendi arızasında sessizce çıkar; işi durdurmaz.
'use strict';
const fs = require('fs');
const path = require('path');

const context = (event, text) => (text ? { hookSpecificOutput: { hookEventName: event, additionalContext: text } } : null);

function main() {
  const input = JSON.parse(fs.readFileSync(0, 'utf8').replace(/^\uFEFF/, '') || '{}');
  const shared = require('./lib/shared');
  const event = input.hook_event_name || 'PostToolUse';

  if (event === 'Stop' || event === 'SubagentStop') return require(shared.shared('quality/ui-text-gate.js')).evaluate(input);

  const notes = require(shared.shared('quality/ui-text-warn.js'));
  if (event === 'SessionStart' || event === 'SubagentStart') return context(event, notes.reminderFor(input.cwd || process.cwd()));

  const file = input.tool_input?.file_path;
  if (!file) return null;
  require(shared.shared('quality/ui-text-gate.js')).record(input);
  const { file: relative, findings } = notes.inspect(path.resolve(input.cwd || process.cwd(), file));
  return context(event, notes.warnMessage(findings, relative));
}

try {
  const out = main();
  if (out) process.stdout.write(JSON.stringify(out));
} catch {
  // Bekçinin arızası işi durdurmaz.
}
