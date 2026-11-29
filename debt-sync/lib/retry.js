'use strict';
// Geçici GitHub hatalarında yeniden deneme. Saf karar + eşzamanlı sarmalayıcı; ağ ve bekleme dışarıdan verilir.
// Vaka: 2026-11-29, SNN-UI günlük senkronu "HTTP 504: 504 Gateway Timeout (https://api.github.com/graphql)" ile
// kırmızı oldu; elle yeniden çalıştırınca yeşil oldu.

// 1 ilk deneme + 3 yeniden deneme; bekleme 2 sn, 5 sn, 10 sn
const RETRY_DELAYS_MS = [2000, 5000, 10000];

// HTTP 403 (hız sınırı dahil) ve 4xx bilerek YOK: kota mantığı lib/quota.js'te.
const TRANSIENT = /\bHTTP (502|503|504)\b|Bad Gateway|Service Unavailable|Gateway Timeout|timed out|timeout|ECONNRESET|ETIMEDOUT/i;

function isTransient(text) {
  return TRANSIENT.test(String(text || ''));
}

// Hatanın anlaşılır ilk satırı (gh stderr'i; yoksa message). Gövde ya da anahtar taşımaz.
function firstLine(err) {
  const raw = String((err && err.stderr) || (err && err.message) || err || '').trim();
  return raw.split('\n')[0].slice(0, 160);
}

// run() eşzamanlı çalışır; geçici hatada wait(ms) ile bekleyip tekrarlar, diğer hatada ya da deneme bitince aynı hatayı fırlatır.
function withRetry(run, { label = 'gh', retry = true, wait, log = () => {}, delays = RETRY_DELAYS_MS } = {}) {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return run();
    } catch (err) {
      const text = `${(err && err.stderr) || ''}\n${(err && err.message) || ''}`;
      if (!retry || attempt >= delays.length || !isTransient(text)) throw err;
      log(`  ↻ ${label}: yeniden deneme ${attempt + 1}/${delays.length} (${delays[attempt] / 1000} sn sonra) — ${firstLine(err)}`);
      wait(delays[attempt]);
    }
  }
}

module.exports = { isTransient, withRetry, firstLine, RETRY_DELAYS_MS };
