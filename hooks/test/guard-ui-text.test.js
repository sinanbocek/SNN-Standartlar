// Ekran dili uyarı bekçisi testleri. Çalıştır: node hooks/test/guard-ui-text.test.js
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');

const HOOK = path.join(__dirname, '..', 'guard-ui-text.js');
const ROOT = path.join(__dirname, '..', '..');

let fail = 0;
const expect = (name, actual, wanted) => {
  const ok = JSON.stringify(actual) === JSON.stringify(wanted);
  if (!ok) fail += 1;
  console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : `\n    gelen: ${JSON.stringify(actual)}\n    beklenen: ${JSON.stringify(wanted)}`}`);
};

const project = fs.mkdtempSync(path.join(os.tmpdir(), 'ekran-dili-kanca-'));
execFileSync('git', ['-C', project, 'init', '-q']);
fs.writeFileSync(path.join(project, 'a.ts'), 'export const a = "Kaydediliyor...";\n');

const state = fs.mkdtempSync(path.join(os.tmpdir(), 'ekran-dili-durum-'));
const run = (input, standards = ROOT) => spawnSync('node', [HOOK], { input, encoding: 'utf8', env: { ...process.env, SNN_STANDARTLAR: standards, SNN_UI_STATE_DIR: state } });
const payload = (file) => JSON.stringify({ cwd: project, tool_name: 'Write', tool_input: { file_path: path.join(project, file) } });

const hit = run(payload('a.ts'));
const out = JSON.parse(hit.stdout || '{}').hookSpecificOutput || {};
expect('çıkış 0', hit.status, 0);
expect('olay PostToolUse', out.hookEventName, 'PostToolUse');
expect('kural adı notta', String(out.additionalContext).includes('uc-nokta'), true);
expect('engelleme ya da onay alanı yok', [out.permissionDecision, JSON.parse(hit.stdout || '{}').decision], [undefined, undefined]);

const send = (event, extra = {}) => JSON.parse(run(JSON.stringify({ cwd: project, hook_event_name: event, ...extra })).stdout || '{}');
for (const event of ['SessionStart', 'SubagentStart']) {
  const reminder = send(event).hookSpecificOutput || {};
  expect(`${event} hatırlatma verir`, [reminder.hookEventName, String(reminder.additionalContext).includes('[ekran dili]')], [event, true]);
}
expect('Stop kesin hatada durdurur', send('Stop').decision, 'block');
expect('SubagentStop başka ajanın dosyasıyla durdurmaz', send('SubagentStop', { agent_id: 'baska' }).decision, undefined);
expect('stop_hook_active iken durdurmaz', send('Stop', { stop_hook_active: true }).decision, undefined);
fs.writeFileSync(path.join(project, 'a.ts'), 'export const a = "Kaydediliyor…";\n');
expect('düzeltilince Stop sessiz', send('Stop'), {});
fs.writeFileSync(path.join(project, 'a.ts'), 'export const a = "Kaydediliyor...";\n');
expect('olmayan dosyada sessiz', [run(payload('yok.ts')).status, run(payload('yok.ts')).stdout], [0, '']);
expect('bozuk girdide sessiz', [run('bu JSON değil').status, run('bu JSON değil').stdout], [0, '']);
const missing = run(payload('a.ts'), path.join(project, 'yok'));
expect('ortak kod yoksa sessiz', [missing.status, missing.stdout, missing.stderr], [0, '', '']);
fs.rmSync(project, { recursive: true, force: true });
fs.rmSync(state, { recursive: true, force: true });

console.log(fail ? `\n✗ ${fail} test başarısız` : '\n✓ tümü geçti');
process.exit(fail ? 1 : 0);
