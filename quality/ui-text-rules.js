// Ekran dili çekirdek kuralları (SAF). Yazarken hepsi uyarıdır. `blocking: true` olanlar kesin kurallardır:
// yeni metinde kaldıysa iş sonu kapısı (quality/ui-text-gate.js) durdurur.
// Kural metni: standartlar/ekran-dili-standardi.md · Projeye özel sözlük profilde durur (terms).
// Metinde "{}" değişkenin yeridir.
'use strict';

/** Sözcük sınırı Türkçe harfleri de sayar (\b saymaz). */
const words = (pattern, flags = 'iu') => new RegExp(`(?<![\\p{L}\\p{N}_])(?:${pattern})(?![\\p{L}\\p{N}_])`, flags);
/** Büyük İ/I küçük harfe Türkçe kurala göre çevrilir. */
const lower = (s) => s.replaceAll('İ', 'i').replaceAll('I', 'ı').toLowerCase();

const sentences = (text) =>
  text.split(/(?<=[.!?])["”')]*\s+(?=["“(]?[\p{Lu}{])|\s*[•·|]\s*|\s+-\s+(?=\p{Lu})/u).map((s) => s.trim()).filter(Boolean);
const tokens = (sentence) => sentence.split(/\s+/).filter((w) => /[\p{L}\p{N}{]/u.test(w));
const bare = (word) => lower(word ?? '').replace(/^[^\p{L}{]+|[^\p{L}}]+$/gu, '');
const lastWord = (sentence) => bare(tokens(sentence).at(-1));
const endsWithPeriod = (s) => /[^.]\.$/.test(s) && tokens(s).length >= 2;

// ─── Metin olmayanlar ───────────────────────────────────────────────────────

// Yapay zekâ istemi: modele yazılır, kullanıcı görmez.
const PROMPT = /^\s*(?:Sen(?![\p{L}])[\s\S]{0,160}?(?:asistan|uzman|editör|danışman|analist|yazar|koç|botu|yardımcı)\p{L}*(?:['’]\p{L}+)?(?:sın|sin|sun|sün)(?![\p{L}])|You are (?:a|an|the)\s|Analyze this\s)/u;
// Kod ya da CSS dizgesi, günlük satırı.
const CODE = /@keyframes|@media|@import|\bfunction\s*\w*\s*\(|=>|\{[^{}]*:[^{}]*;|\bvar\(--|^\[[\w:.-]+\]\s|^\s*(?:const|let|return|SELECT|INSERT|UPDATE|DELETE)\s/u;

// Adı listede olmayan görevle başlayan istem ("Sen … ön elemecisisin."): uzun olur, kullanıcı cümlesi kısadır.
const LONG_PROMPT = /^\s*Sen\s[^.!?]{0,120}\p{L}s[ıiuü]n[.!]/u;

const isNotText = (text) => PROMPT.test(text) || CODE.test(text) || (text.length > 150 && LONG_PROMPT.test(text));

// ─── hitap ──────────────────────────────────────────────────────────────────

const SECOND_SINGULAR = [
  words('sen|senin|sana|seni|sende|senden'),
  words('\\p{L}+(?:yor|[ae]bilir|m[ae]l[ıi]|[ae]c[ae]k)(?:sın|sin|sun|sün)'),
  words('\\p{L}{2,}(?:[ıiuü]rsan|[ıiuü]rsen|arsan|ersen)'),
  words('m[ıiuü]s[ıiuü]n'),
  /(?:tekrar|yeniden|daha sonra|bir daha|lütfen)\s+(?:dene|gir|seç|yükle|giriş yap|bak)[.!]/iu,
];
// Yalın emir. Cümle sonunda noktalama ile aranır; noktasız düğme adları serbesttir.
const BARE_IMPERATIVES = new Set([
  'gir', 'seç', 'yaz', 'bak', 'dene', 'sil', 'ekle', 'kaydet', 'gönder', 'indir', 'aç', 'kapat', 'bekle', 'tıkla',
  'yükle', 'güncelle', 'onayla', 'kopyala', 'temizle', 'değiştir', 'düzelt', 'düzenle', 'bildir', 'kullan', 'filtrele',
]);
const bareImperative = (text) =>
  sentences(text).some((s) => /[^.][.!]$/.test(s) && tokens(s).length >= 2 && BARE_IMPERATIVES.has(lastWord(s)));

const FORMAL_VERBS = 'deneyin|girin|seçin|yükleyin|yapın|edin|bekleyin|yazın|tıklayın|dokunun|kaydedin|silin|bakın|başlayın|oynayın|kontrol edin|yenileyin|ekleyin|açın|kapatın|gönderin|indirin|onaylayın|bildirin|kullanın|inceleyin|paylaşın|doldurun|belirleyin';
const SECOND_PLURAL = [
  words('siz|sizin|size|sizi|sizde|sizden'),
  words('\\p{L}+(?:yor|[ae]bilir|m[ae]l[ıi]|[ae]c[ae]k|m[ıiuü]ş)(?:sınız|siniz|sunuz|sünüz)'),
  words('m[ıiuü]s[ıiuü]n[ıiuü]z'),
  words(FORMAL_VERBS),
  words('\\p{L}{2,}(?:[ıiuü]rsanız|[ıiuü]rseniz|arsanız|erseniz)'),
];

// Birden çok kişiye seslenen "-in" çoğuldur, "siz" değil ("Aynı anda oynayın").
const PLURAL_AUDIENCE = /(?<![\p{L}])(?:aynı anda|birlikte|beraber|sırayla|ikiniz)(?![\p{L}])/u;
// Sık sorulan sorularda kullanıcının bize sorduğu soru ("Bildirim gönderiyor musunuz?"). "İstiyor musunuz?" sayılır.
const PROVIDER_QUESTION = /(?<!ist)[ıiuü]yor(?: mu)?sunuz\s*\?$/u;

function addressViolation(text, { address, legal }) {
  // Gizlilik ve koşul metinleri hukuk dilidir; "sen" diyen üründe de "siz" kalır.
  if (!address || legal) return false;
  // Tek başına büyük harfli sözcük veridir (bulmaca listesindeki "SİZİ"), hitap değil.
  if (/^\p{Lu}+$/u.test(text)) return false;
  const t = lower(text);
  if (address === 'siz') return SECOND_SINGULAR.some((p) => p.test(t)) || bareImperative(text);
  return !PLURAL_AUDIENCE.test(t) && !PROVIDER_QUESTION.test(t) && SECOND_PLURAL.some((p) => p.test(t));
}

// ─── teknik-sozcuk ──────────────────────────────────────────────────────────

const TECH_SYMBOL = words('null|undefined|NaN|RPC', 'u');
const TECH_TURKISH = words('veritaban\\p{L}*|sunucu\\p{L}*|senkron\\p{L}*|kayıt kimli\\p{L}*|eşleşme anahtarı\\p{L}*|satır pasif');
const TECH_ENGLISH = words('loading|submit|cancel|upload|download|login|logout|password|settings');

function technicalWord(text, { legal, ui }) {
  if (legal) return false;
  if (TECH_SYMBOL.test(text) || TECH_TURKISH.test(lower(text))) return true;
  // Tek başına İngilizce sözcük çoğu kez anahtar ya da simge adıdır; ekrana yazıldığı biliniyorsa sayılır.
  return TECH_ENGLISH.test(text) && (ui || /\s|…|\.\.\./.test(text.trim()));
}

// ─── kacamak-hata ───────────────────────────────────────────────────────────

const VAGUE = /(?:beklenmeyen|beklenmedik|bilinmeyen) (?:bir )?(?:hata|sorun)/u;
const ACTION = words('deneyin|dene|yenileyin|yenile|bildirin|bildir|başlatın|başlat|girin|gir|kontrol edin|kontrol et|ulaşın|ulaş|yazın|yaz|bekleyin|bekle|yükleyin|yükle');
const vagueError = (text) => { const t = lower(text); return VAGUE.test(t) && !ACTION.test(t); };

// ─── yuklemsiz ──────────────────────────────────────────────────────────────

const POSTPOSITIONS = new Set(['için', 'ile', 'göre', 'dolayı', 'rağmen', 'beri']);
// -la/-le ile biten ama hâl eki olmayan sözcükler
const NOT_INSTRUMENTAL = new Set([
  'fazla', 'böyle', 'şöyle', 'öyle', 'hala', 'hâlâ', 'bile', 'hele', 'aile', 'kale', 'tabela', 'parola', 'mesele',
  'mahalle', 'cümle', 'hamle', 'file', 'ihale', 'havale', 'vesile', 'iskele', 'müdahale', 'model', 'formüle',
  'tarla', 'yayla', 'kafile', 'silsile', 'nafile', 'gayrimenkule',
]);
// Addan türeyen fiilin emri de -la/-le ile biter ("Ekranı yenile."); yüklemdir.
const LA_VERBS = new Set([
  ...BARE_IMPERATIVES,
  'başla', 'yenile', 'incele', 'kutla', 'hatırla', 'topla', 'bağla', 'sakla', 'kapla', 'hesapla', 'planla', 'sırala',
  'listele', 'işaretle', 'belirle', 'yayınla', 'hazırla', 'tamamla', 'atla', 'denetle', 'zorla', 'anla', 'dinle',
  'söyle', 'izle', 'ilerle', 'yerleştir', 'ayarla', 'kokla', 'sula', 'yakala', 'sabitle', 'doğrula', 'tanımla',
  'açıkla', 'karşıla', 'selamla', 'grupla', 'sıfırla', 'engelle', 'destekle', 'sürükle', 'özetle', 'kilitle', 'besle',
  'gizle', 'gözle', 'fısılda', 'sorgula', 'oyla', 'puanla', 'postala', 'imzala', 'yolla', 'boya', 'fırçala', 'havla',
  'miyavla', 'zıpla', 'banla', 'vurgula', 'tetikle', 'parmakla', 'kucakla', 'yuvarla', 'salla', 'alkışla', 'fethetle', 'sayfala', 'eşle', 'gülümsele',
]);

const isFragmentWord = (w) =>
  /\p{L}{3,}['’]?(?:la|le)$/u.test(w) && !NOT_INSTRUMENTAL.has(w) && !LA_VERBS.has(w);

// Harf-puan dizisi ("N8 R7 L6") sözcük sayılmaz.
const longSentence = (text) =>
  sentences(text).some((s) => tokens(s).filter((w) => /\p{L}{2}|^\p{L}+\p{P}*$/u.test(w)).length > 20);

const ENGLISH = /(?<![\p{L}])(?:the|to|from|of|is|and|for|with)(?![\p{L}])/iu;

const noPredicate = (text) => {
  if (ENGLISH.test(text)) return false;
  const list = sentences(text);
  // Sayıyla başlayan sayaç satırı noktasız da olsa yüklem ister ("3 teklif eski fiyatla").
  if (/^(?:\{\}|\d+) .*\p{L}{2,} \p{L}+(?:yla|yle|la|le)$/u.test(text) && isFragmentWord(lastWord(text))) return true;
  return list.some((s) => {
    // "Etiket: değer" satırı ile yarım kalan alıntı cümle sayılmaz.
    if (!endsWithPeriod(s) || /^[^:.!?]{2,40}: /.test(s) || (s.match(/["“”]/g)?.length ?? 0) % 2 === 1) return false;
    const w = lastWord(s);
    return POSTPOSITIONS.has(w) || isFragmentWord(w);
  });
};

// ─── kurallar ───────────────────────────────────────────────────────────────

const RULES = [
  {
    name: 'hitap', blocking: true, good: 'Aynı üründe tek hitap: profildeki "sen" ya da "siz".',
    test: (text, ctx) => addressViolation(text, ctx),
  },
  { name: 'teknik-sozcuk', good: 'Şu an bağlanamıyoruz. Biraz sonra yeniden deneyin.', test: (text, ctx) => technicalWord(text, ctx) },
  { name: 'kacamak-hata', good: 'Ne olduğunu ve ne yapılacağını yaz: "Değişiklik kaydedilemedi. Bir daha deneyin."', test: vagueError },
  { name: 'yuklemsiz', good: 'Liste eski sıralamayla kaldı.', test: noPredicate },
  { name: 'uzun-cumle', good: 'Bir cümle, bir fikir (en çok 20 sözcük).', test: longSentence },
  {
    // Başlık ve sayfa adında ("Gizlilik — SNN Games") çizgiden sonra büyük harf ya da alan adı gelir.
    name: 'uzun-cizgi', blocking: true, good: 'Cümleyi noktayla ya da iki noktayla böl.',
    test: (text) => /\p{Ll}[)"”]? +— +(?![\p{Ll}-]+\.\p{Ll})[("“]?\p{Ll}/u.test(text),
  },
  { name: 'uc-nokta', blocking: true, good: 'Kaydediliyor…', test: (text) => /\p{L}\.\.\./u.test(text) },
  { name: 'cift-bosluk', blocking: true, good: 'Sözcükler arasında tek boşluk.', test: (_text, { raw }) => /\p{Ll} {2}\p{Ll}/u.test(raw ?? '') },
];

/** Projenin sözlüğü: [{ avoid, use }] → 'sozluk' bulgusu. Ek alan sözcüğü de kapsar. */
function termRules(terms = []) {
  return terms.filter((t) => t && t.avoid).map(({ avoid, use }) => {
    const escaped = lower(avoid).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(`(?<![\\p{L}\\p{N}_])${escaped}\\p{L}*`, 'u');
    return { name: 'sozluk', blocking: true, good: use ? `"${avoid}" yerine "${use}".` : `"${avoid}" yazılmaz.`, test: (text) => pattern.test(lower(text)) };
  });
}

/** Tek metnin bulguları → [{ rule, good, blocking }] */
function checkText(item, { address = null, terms = [], protected: kept = [], legal = false } = {}) {
  const { text, raw = null, ui = false } = item;
  if (isNotText(text) || kept.some((p) => text.includes(p))) return [];
  const ctx = { address, raw, ui, legal: legal || item.legal === true };
  const out = [];
  const seen = new Set();
  for (const rule of [...RULES, ...termRules(terms)]) {
    if (seen.has(rule.name) || !rule.test(text, ctx)) continue;
    seen.add(rule.name);
    // Veritabanı iletisinde geliştirici iletisi ayrılamaz: yalnız uyarı.
    out.push({ rule: rule.name, good: rule.good, blocking: rule.blocking === true && item.sql !== true });
  }
  return out;
}

module.exports = { RULES, checkText, termRules, sentences, isNotText };
