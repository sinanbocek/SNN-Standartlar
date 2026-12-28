// Ekran dili iş sonu kapısı testleri. Çalıştır: node quality/test/ui-text-gate.test.js
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const gate = require('../ui-text-gate');

let fail = 0;
const expect = (name, actual, wanted) => {
  const ok = JSON.stringify(actual) === JSON.stringify(wanted);
  if (!ok) fail += 1;
  console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : `\n    gelen: ${JSON.stringify(actual)}\n    beklenen: ${JSON.stringify(wanted)}`}`);
};

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'ekran-dili-kapi-'));
process.env.SNN_UI_STATE_DIR = path.join(temp, 'durum');
const root = path.join(temp, 'proje');
fs.mkdirSync(root);
const gitIn = (dir) => (...args) => execFileSync('git', ['-C', dir, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'core.autocrlf=false', ...args], { stdio: 'pipe' });
const git = gitIn(root);
const at = (file, base = root) => path.join(base, file);
const write = (file, text, base) => fs.writeFileSync(at(file, base), text);
const read = (file) => fs.readFileSync(at(file), 'utf8');
const main = { session_id: 's1' };
const agent = { session_id: 's1', agent_id: 'a1' };
const touched = (who, file, base) => gate.record({ ...who, tool_input: { file_path: at(file, base) } });
const blocked = (who, extra = {}) => (gate.evaluate({ ...who, ...extra }) || {}).decision === 'block';
const reason = (who) => (gate.evaluate(who) || {}).reason || '';

git('init', '-q');
write('a.ts', 'export const old = "Eski yükleniyor...";\n');
write('.snn-ekran-dili.json', '{ "address": "siz" }');
git('add', '.');
git('commit', '-qm', 'ilk');

console.log('— karar');
const sample = [{ file: 'a.ts', line: 1, rule: 'uc-nokta', text: 'x...', good: 'y' }];
expect('bulgu yoksa karar yok', gate.decide({ findings: [], stopHookActive: false }), null);
expect('bulgu varsa durdurur', gate.decide({ findings: sample }).decision, 'block');
expect('ikinci turda engellemez', gate.decide({ findings: sample, stopHookActive: true }).decision, undefined);
expect('ikinci turda hatırlatır', Boolean(gate.decide({ findings: sample, stopHookActive: true }).systemMessage), true);
expect('alt ajan anahtarı oturumdan bağımsız', gate.keyFor({ session_id: 'x', agent_id: 'a1' }), gate.keyFor(agent));

console.log('— eski metin');
write('a.ts', `${read('a.ts')}export const fine = "Kayıt açıldı.";\n`);
touched(main, 'a.ts');
expect('eski hatalı metin durdurmaz', blocked(main), false);
write('a.ts', `export const fine2 = 1;\n${read('a.ts').replace('export const old', '  export const old')}`);
expect('yeniden girintilenen eski metin durdurmaz', blocked(main), false);

console.log('— yaz, durdur, düzelt, geç');
write('a.ts', `${read('a.ts')}export const b = "Yeni yükleniyor...";\n`);
expect('yeni hatalı metin durdurur', blocked(main), true);
expect('gerekçe dosyayı ve muafiyeti söyler', [reason(main).includes('a.ts:'), reason(main).includes('ekran-dili-izin')], [true, true]);
expect('gerekçe izni sahibe söyletir', reason(main).includes('sahibe söyle'), true);
expect('stop_hook_active iken durdurmaz', blocked(main, { stop_hook_active: true }), false);
write('a.ts', read('a.ts').replace('Yeni yükleniyor...', 'Yeni yükleniyor…'));
expect('düzeltilince geçer', blocked(main), false);
write('a.ts', `${read('a.ts')}// ekran-dili-izin: cihazın kendi yazısı\nexport const c = "Açılıyor...";\n`);
expect('muafiyet kapıyı açar', blocked(main), false);
write('a.ts', `${read('a.ts')}export const d = "Sunucuya ulaşılamadı.";\n`);
expect('uyarı seviyesindeki kural durdurmaz', blocked(main), false);
write('a.ts', `${read('a.ts')}export const e = "Eski yükleniyor...";\n`);
expect('eski metnin kopyası yenidir', blocked(main), true);
git('checkout', '-q', '--', 'a.ts');

console.log('— arada commit');
touched(agent, 'a.ts');
write('a.ts', `${read('a.ts')}export const f = "Kaydediliyor...";\n`);
git('commit', '-qam', 'ara');
expect('commit edilen hatalı metin de durdurur', blocked(agent), true);
expect('başka ajanın işi ana oturumu durdurmaz', blocked({ session_id: 's2' }), false);
write('yeni.ts', 'export const g = "Siliniyor...";\n');
touched({ agent_id: 'a2' }, 'yeni.ts');
git('add', '.');
git('commit', '-qm', 'yeni dosya');
expect('commit edilen yeni dosya görülür', blocked({ agent_id: 'a2' }), true);

console.log('— ayrı çalışma ağacı');
const tree = path.join(temp, 'agac');
git('worktree', 'add', '-q', tree);
write('a.ts', `${fs.readFileSync(at('a.ts', tree), 'utf8')}export const h = "Gönderiliyor...";\n`, tree);
touched({ agent_id: 'a3' }, 'a.ts', tree);
gitIn(tree)('commit', '-qam', 'ağaçta');
// Ajan çalışma ağacında yazar; kapının girdisindeki cwd ana klasör olabilir.
expect('çalışma ağacındaki metin görülür', reason({ agent_id: 'a3', cwd: root }).includes('Gönderiliyor...'), true);

console.log('— veritabanı göçü');
fs.mkdirSync(at('supabase/migrations'), { recursive: true });
write('supabase/migrations/1.sql', "begin raise exception 'Kayıt bulunamadı...'; end;\n");
touched({ agent_id: 'a4' }, 'supabase/migrations/1.sql');
expect('göç iletisi kapıyı durdurmaz', blocked({ agent_id: 'a4' }), false);

console.log('— temizlik');
const state = process.env.SNN_UI_STATE_DIR;
gate.clean(state, Date.now() + gate.MAX_AGE_MS + 1000);
expect('bir haftalık kayıt silinir', fs.readdirSync(state), []);
expect('kayıt yoksa durdurmaz', blocked(main), false);
fs.rmSync(temp, { recursive: true, force: true });

console.log(fail ? `\n✗ ${fail} test başarısız` : '\n✓ tümü geçti');
process.exit(fail ? 1 : 0);
