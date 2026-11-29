// Geçici hata yeniden deneme testleri. Çalıştır: node debt-sync/test/retry.test.js
'use strict';
const { isTransient, withRetry, RETRY_DELAYS_MS } = require('../lib/retry');

let fail = 0;
function expect(name, actual, wanted) {
  const a = JSON.stringify(actual);
  const w = JSON.stringify(wanted);
  const ok = a === w;
  if (!ok) fail += 1;
  console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : `\n    gelen:    ${a}\n    beklenen: ${w}`}`);
}

// 2026-11-29 SNN-UI vakasının gerçek hata satırı
const CASE = 'debt-sync hatası: HTTP 504: 504 Gateway Timeout (https://api.github.com/graphql)';

console.log('— sınıflama');
expect('vaka satırı geçici', isTransient(CASE), true);
for (const t of ['HTTP 502: Bad Gateway', 'HTTP 503: Service Unavailable', 'read ECONNRESET', 'connect ETIMEDOUT 1.2.3.4:443', 'request timed out']) {
  expect(`geçici: ${t}`, isTransient(t), true);
}
for (const t of ['HTTP 401: Bad credentials', 'HTTP 403: API rate limit exceeded', 'HTTP 404: Not Found', 'HTTP 422: Validation Failed', 'bilinmeyen hata', '', null]) {
  expect(`geçici değil: ${t}`, isTransient(t), false);
}

// Sahte çağrı: sırayla verilen sonuçları döndürür/fırlatır; bekleme ve kayıt kaydedilir
function harness(outcomes, opts = {}) {
  const waits = [];
  const logs = [];
  let calls = 0;
  const run = () => {
    const o = outcomes[Math.min(calls, outcomes.length - 1)];
    calls += 1;
    if (o instanceof Error) throw o;
    return o;
  };
  let result;
  let error = null;
  try {
    result = withRetry(run, { label: 'gh issue list', wait: (ms) => waits.push(ms), log: (m) => logs.push(m), ...opts });
  } catch (e) {
    error = e;
  }
  return { result, error, calls, waits, logs };
}
const err = (text) => Object.assign(new Error(`Command failed: gh x\n${text}`), { stderr: text });

console.log('— yeniden deneme');
let h = harness([err(CASE), err(CASE), err(CASE), 'tamam']);
expect('3 yeniden denemede başarı', [h.result, h.calls, h.error], ['tamam', 4, null]);
expect('bekleme 2-5-10 sn', h.waits, [2000, 5000, 10000]);
expect('her denemede tek satır kayıt', h.logs.length, 3);
expect('kayıt alt komutu ve hatayı içerir', h.logs[0].includes('gh issue list') && h.logs[0].includes('1/3') && h.logs[0].includes('504'), true);

h = harness([err(CASE)]);
expect('deneme bitince son hatayla düşer', [h.calls, h.error && h.error.stderr], [4, CASE]);
expect('bekleme sayısı = yeniden deneme sayısı', h.waits.length, RETRY_DELAYS_MS.length);

h = harness([err('HTTP 404: Not Found'), 'tamam']);
expect('4xx tek deneme', [h.calls, h.waits.length, Boolean(h.error)], [1, 0, true]);
h = harness([err('HTTP 403: API rate limit exceeded'), 'tamam']);
expect('403 hız sınırı tek deneme', [h.calls, h.waits.length], [1, 0]);

h = harness([err(CASE), 'tamam'], { retry: false });
expect('retry:false çağrı tek deneme', [h.calls, h.waits.length, Boolean(h.error)], [1, 0, true]);

h = harness(['ilk']);
expect('başarıda beklemez', [h.result, h.calls, h.waits.length], ['ilk', 1, 0]);

process.exit(fail ? 1 : 0);
