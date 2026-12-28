// Kaynak koddan kullanıcının gördüğü metni çıkarır (SAF). Parçalı cümlede değişkenin yeri "{}" olur.
// Ayrıştırıcı quality/vendor/ altındaki @babel/parser kopyasıdır: canlı kopyada node_modules yoktur.
// Kaynak: Furkan-Ambalaj-Teklif scripts/ui-text/extract.mjs (2026-12-28, aileye taşındı).
'use strict';
const { parse } = require('./vendor/babel-parser');

const HOLE = '{}';
const MAX_VARIANTS = 16;
const TEXT_KEY = /^(title|label|aria-label|placeholder|description|message|alt|hint|help|text|heading|body|note|warning|caption|confirm\w*|\w+(Title|Label|Text|Message|Hint))$/;
const SKIP_KEY = /^(className|class|style|key|id|d|viewBox|href|src|to|type|role|variant|size|name|autoComplete|inputMode|data-.*|\w+ClassName)$/;
// İngilizce metin bloğu ve yapay zekâ istemi: ikisi de Türkçe ses kurallarının dışındadır.
const SKIP_SUBTREE = /^en$|prompt|instruction/i;
const LEGAL_KEY = /privacy|kvkk|gizlilik|terms|cookie|legal|aydinlatma/i;
const SKIP_CALL = /^(includes|startsWith|endsWith|indexOf|split|replace|replaceAll|match|test|from|select|eq|neq|is|in|order|filter|or|not|rpc|querySelector|querySelectorAll|getElementById|addEventListener|removeEventListener|setAttribute|getItem|setItem|removeItem|RegExp|matchMedia|get|set|has|append)$/;
const LOG_OBJECT = /^(console|logger|log)$|analytics|sentry/i;
const INLINE_TAGS = new Set(['strong', 'b', 'em', 'i', 'u', 'span', 'code', 'a', 'small', 'sup', 'sub', 'mark']);
const LETTER = /\p{L}/u;
const TURKISH = /[çğıöşüÇĞİÖŞÜ]/;
const MARKUP = /<\/?[a-zA-Z][\w:-]*(\s[^<>]*)?\/?>/;
const INLINE_MARKUP = /<\/?(strong|b|em|i|u|span|a|code|small|sup|sub|mark)(\s[^<>]*)?>/gi;
const MARKUP_SPLIT = /<[^<>]*>/;
const SKIP_TYPE = /^(ImportDeclaration|ExportAllDeclaration|TaggedTemplateExpression|TSTypeAliasDeclaration|TSInterfaceDeclaration|TSDeclareFunction)$/;
const TYPE_KEY = /^(typeAnnotation|typeArguments|typeParameters|returnType|superTypeArguments|superTypeParameters|implements|comments|leadingComments|trailingComments|innerComments|extra|loc)$/;

function looksLikeText(s) {
  const t = s.trim();
  if (!LETTER.test(t.replaceAll(HOLE, ''))) return false;
  if (/^(https?:|\/|\.\/|data:)/.test(t)) return false;
  // Sayıyla başlayan sayaç satırı Türkçe harf taşımasa da metindir ("3 teklif eski fiyatla").
  if (/^\d+ \p{Ll}{2,}( \p{L}+)+$/u.test(t.replaceAll(HOLE, '1'))) return true;
  if (!/\s/.test(t)) return TURKISH.test(t) ? !/[_/\\=]/.test(t) : /^(\p{Lu}\p{Ll}+:?|\p{Lu}?\p{Ll}+(\.\.\.|…|[.!?]))$/u.test(t);
  return TURKISH.test(t) || /\p{L}[.!?…]$/u.test(t) || /^\p{Lu}\p{Ll}+ [\p{L} ]+$/u.test(t);
}

const nameOf = (n) => (!n ? '' : /MemberExpression$/.test(n.type) ? nameOf(n.property) : n.type === 'JSXNamespacedName' ? '' : String(n.name ?? n.value ?? ''));
const unwrap = (n) => (n && /^(ParenthesizedExpression|TSAsExpression|TSNonNullExpression|TSSatisfiesExpression|TSTypeAssertion|ChainExpression)$/.test(n.type) ? unwrap(n.expression) : n);
const cross = (a, b) => a.flatMap((x) => b.map((y) => x + y)).slice(0, MAX_VARIANTS);

/** İfadenin alabileceği metinler; metin değilse null. */
function variants(node, scopes) {
  const n = unwrap(node);
  if (!n) return null;
  // Tek başına çizgi "değer yok" işaretidir, cümle çizgisi değil.
  if (n.type === 'Literal') return typeof n.value !== 'string' ? null : [n.value === '—' ? HOLE : n.value];
  if (n.type === 'TemplateLiteral') {
    return n.quasis.reduce((acc, q, i) => {
      const next = cross(acc, [q.value.cooked ?? q.value.raw]);
      return i < n.expressions.length ? cross(next, variants(n.expressions[i], scopes) ?? [HOLE]) : next;
    }, ['']);
  }
  if (n.type === 'BinaryExpression' && n.operator === '+') {
    const left = variants(n.left, scopes);
    const right = variants(n.right, scopes);
    return left || right ? cross(left ?? [HOLE], right ?? [HOLE]) : null;
  }
  if (n.type === 'ConditionalExpression' || n.type === 'LogicalExpression') {
    const [a, b] = n.type === 'ConditionalExpression' ? [n.consequent, n.alternate] : [n.left, n.right];
    const left = variants(a, scopes);
    const right = variants(b, scopes);
    return left || right ? [...new Set([...(left ?? [HOLE]), ...(right ?? [HOLE])])].slice(0, MAX_VARIANTS) : null;
  }
  if (n.type === 'Identifier') {
    for (let i = scopes.length - 1; i >= 0; i--) if (scopes[i].has(n.name)) return scopes[i].get(n.name);
  }
  return null;
}

const lineFinder = (source) => {
  const starts = [0];
  for (let i = source.indexOf('\n'); i !== -1; i = source.indexOf('\n', i + 1)) starts.push(i + 1);
  return (offset) => {
    let low = 0;
    let high = starts.length - 1;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (starts[mid] <= offset) low = mid;
      else high = mid - 1;
    }
    return low + 1;
  };
};

function parseScript(source, fileName) {
  // .ts dosyasında jsx eklentisi yok: <T>x dönüşümü bozulur.
  const plugins = ['estree', 'decorators-legacy'];
  if (/\.(ts|mts|cts)$/i.test(fileName)) plugins.push('typescript');
  else if (/\.tsx$/i.test(fileName)) plugins.push('typescript', 'jsx');
  else plugins.push('jsx');
  return parse(source, { sourceType: 'module', errorRecovery: true, allowReturnOutsideFunction: true, plugins }).program;
}

/**
 * [{ line, endLine, text, raw, ui, legal }]
 * raw yalnız tek parça sabitte doludur (çift boşluk denetimi). ui: JSX metni ya da metin özelliği.
 * legal: gizlilik / koşullar anahtarı altında.
 */
function extractScript(source, fileName) {
  const program = parseScript(source, fileName);
  const lineOf = lineFinder(source);
  const found = new Map();
  const scopes = [new Map()];
  let legalDepth = 0;

  const add = (offset, end, raw, forced, literal = false) => {
    // E-posta, sayfa ve Excel XML'i kod içinde kurulur: etiketler atılır, blok etiketi cümleyi böler.
    if (MARKUP.test(raw)) {
      for (const [, value] of raw.matchAll(/\s(?:alt|title|placeholder|aria-label)="([^"<>]*)"/g)) add(offset, end, value, forced);
      for (const part of raw.replace(INLINE_MARKUP, '').split(MARKUP_SPLIT)) add(offset, end, part, forced);
      return;
    }
    const text = raw.replace(/\s+/g, ' ').trim();
    if (!LETTER.test(text.replaceAll(HOLE, '')) || (!forced && !looksLikeText(text))) return;
    const line = lineOf(offset);
    found.set(`${line} ${text}`, {
      line, endLine: lineOf(Math.max(offset, end - 1)), text,
      raw: literal && !raw.includes('\n') ? raw.trim() : null, ui: forced, legal: legalDepth > 0,
    });
  };

  const eachChild = (node, fn) => {
    for (const [key, value] of Object.entries(node)) {
      if (TYPE_KEY.test(key)) continue;
      for (const child of Array.isArray(value) ? value : [value]) if (child && typeof child.type === 'string') fn(child);
    }
  };
  const children = (node) => eachChild(node, visit);

  // Birleşen cümlenin parçalarını yeniden yazmadan, içindeki öteki ifadeleri gezer.
  const holes = (node) => {
    const n = unwrap(node);
    if (!n || n.type === 'Literal' || n.type === 'Identifier') return;
    if (n.type === 'TemplateLiteral') n.expressions.forEach(holes);
    else if (n.type === 'BinaryExpression' && n.operator === '+') { holes(n.left); holes(n.right); }
    else if (n.type === 'ConditionalExpression') { visit(n.test); holes(n.consequent); holes(n.alternate); }
    else if (n.type === 'LogicalExpression') { holes(n.left); holes(n.right); }
    else visit(n);
  };

  const emit = (node, forced = false) => {
    const list = variants(node, scopes);
    if (!list) return visit(node);
    for (const text of list) add(node.start, node.end, text, forced, unwrap(node).type === 'Literal');
    holes(node);
  };

  // JSX: bir öğenin metni ve satır içi alt öğeleri tek cümledir; blok öğesi cümleyi böler.
  function jsx(element) {
    let parts = [''];
    let start = null;
    let end = 0;
    const append = (list, offset, stop) => {
      parts = cross(parts, list);
      if (offset !== undefined) { start ??= offset; end = Math.max(end, stop); }
    };
    const flush = () => {
      if (start !== null) for (const text of parts) add(start, end, text, true);
      parts = [''];
      start = null;
      end = 0;
    };
    const walk = (node) => {
      for (const child of node.children) {
        if (child.type === 'JSXText') {
          const text = child.value.replace(/\s*\n\s*/g, ' ');
          const lead = child.value.length - child.value.trimStart().length;
          append([text], text.trim() ? child.start + lead : undefined, child.start + child.value.trimEnd().length);
        } else if (child.type === 'JSXExpressionContainer') {
          const expression = child.expression;
          if (expression.type === 'JSXEmptyExpression') continue;
          const list = variants(expression, scopes);
          if (list) { append(list, list.some((t) => LETTER.test(t)) ? child.start : undefined, child.end); holes(expression); }
          else { append([HOLE]); visit(expression); }
        } else if (child.type === 'JSXElement' && INLINE_TAGS.has(nameOf(child.openingElement.name))) {
          child.openingElement.attributes.forEach(visit);
          walk(child);
        } else {
          flush();
          visit(child);
        }
      }
    };
    walk(element);
    flush();
  }

  const visitProperty = (node) => {
    const name = nameOf(node.key);
    if (node.computed) visit(node.key);
    if (SKIP_SUBTREE.test(name)) return;
    const legal = LEGAL_KEY.test(name);
    if (legal) legalDepth++;
    if (SKIP_KEY.test(name)) children(node);
    else emit(node.value, TEXT_KEY.test(name));
    if (legal) legalDepth--;
  };

  function visit(node) {
    if (SKIP_TYPE.test(node.type)) return;
    switch (node.type) {
      case 'JSXElement':
        node.openingElement.attributes.forEach(visit);
        return jsx(node);
      case 'JSXFragment':
        return jsx(node);
      case 'JSXAttribute': {
        const name = nameOf(node.name);
        const value = node.value?.type === 'JSXExpressionContainer' ? node.value.expression : node.value;
        if (!value) return;
        if (SKIP_KEY.test(name)) return children(value);
        return emit(value, TEXT_KEY.test(name));
      }
      case 'Property':
        return visitProperty(node);
      case 'CallExpression': case 'NewExpression': {
        const callee = node.callee;
        if (/MemberExpression$/.test(callee.type) && LOG_OBJECT.test(nameOf(callee.object))) return;
        if (SKIP_CALL.test(nameOf(callee))) {
          visit(callee);
          for (const argument of node.arguments) if (argument.type !== 'Literal') visit(argument);
          return;
        }
        return children(node);
      }
      case 'BinaryExpression':
        if (node.operator === '+' && variants(node, scopes)) return emit(node);
        for (const side of [node.left, node.right]) if (side.type !== 'Literal') visit(side);
        return;
      case 'Literal':
        if (typeof node.value === 'string') add(node.start, node.end, node.value, false, true);
        return;
      case 'TemplateLiteral':
        return emit(node);
      case 'SwitchCase':
        node.consequent.forEach(visit);
        return;
      case 'MemberExpression': case 'OptionalMemberExpression':
        visit(node.object);
        if (node.property.type !== 'Literal') visit(node.property);
        return;
      case 'VariableDeclarator': {
        const name = node.id.type === 'Identifier' ? node.id.name : null;
        if (name && SKIP_SUBTREE.test(name)) return;
        const legal = name && LEGAL_KEY.test(name);
        if (legal) legalDepth++;
        if (node.init) visit(node.init);
        if (legal) legalDepth--;
        if (name) scopes.at(-1).set(name, node.init ? variants(node.init, scopes) : null);
        return;
      }
      default: {
        const scoped = /Function|BlockStatement/.test(node.type);
        if (scoped) scopes.push(new Map((node.params ?? []).map((p) => [p.name, null])));
        children(node);
        if (scoped) scopes.pop();
      }
    }
  }

  visit(program);
  return [...found.values()];
}

const decodeEntities = (s) => s
  .replace(/&nbsp;/g, ' ')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&amp;/g, '&');

/** HTML: görünen yazı, metin özellikleri ve satır içi betik. HTML ayrıştırıcısı olmadığı için desenle okunur. */
function extractHtml(source) {
  const out = [];
  const keepLines = (s) => s.replace(/[^\n]/g, ' ');
  // lang="en" ile işaretli bölüm Türkçe ses kurallarının dışındadır.
  let rest = source
    .replace(/<(\w+)\b[^<>]*\slang="en\b[^<>]*>[\s\S]*?<\/\1>/gi, keepLines)
    .replace(/<!--[\s\S]*?-->/g, keepLines)
    .replace(/<style[\s\S]*?<\/style>/gi, keepLines);
  rest = rest.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi, (whole, open, body, _close, offset) => {
    if (body.trim() && !/type="application\/(ld\+)?json"/i.test(open)) {
      const shift = source.slice(0, offset + open.length).split('\n').length - 1;
      try {
        out.push(...extractScript(body, 'inline.js').map((t) => ({ ...t, line: t.line + shift, endLine: t.endLine + shift })));
      } catch { /* ayrıştırılamayan satır içi betik atlanır; sayfa yazısı yine okunur */ }
    }
    return keepLines(whole);
  });
  const lineOf = lineFinder(rest);
  const add = (offset, value) => {
    const text = decodeEntities(value.replace(/\{\{[^}]*\}\}/g, HOLE)).replace(/\s+/g, ' ').trim();
    if (!LETTER.test(text.replaceAll(HOLE, ''))) return;
    const line = lineOf(offset);
    out.push({ line, endLine: lineOf(offset + value.length), text, raw: null, ui: true, legal: false });
  };
  for (const m of rest.matchAll(/\s(?:alt|title|placeholder|aria-label)="([^"]*)"|<meta\s[^>]*name="(?:description|apple-mobile-web-app-title)"[^>]*content="([^"]*)"/g)) add(m.index, m[1] ?? m[2]);
  // Satır içi etiket cümleyi bölmez; art arda duran bağlantılar (menü) ayrı metindir.
  const flat = rest
    .replace(/<\/a>(\s*)<a\b/gi, (m) => m.replace('</a>', '<br>'))
    .replace(INLINE_MARKUP, keepLines);
  for (const m of flat.matchAll(/(?<=>|^)[^<>]+(?=<|$)/g)) add(m.index + (m[0].length - m[0].trimStart().length), m[0].trim());
  return out;
}

const plain = (lineOf, index, text) => ({ line: lineOf(index), endLine: lineOf(index), text, raw: text, ui: true, legal: false });

/** Uygulama bildirimi (manifest): ad ve açıklamalar. */
function extractManifest(source) {
  const lineOf = lineFinder(source);
  return [...source.matchAll(/"(?:name|short_name|description)"\s*:\s*"([^"]*)"/g)].map((m) => plain(lineOf, m.index, m[1]));
}

/** CSS'te ekrana yazı basan tek yer "content" özelliğidir. */
function extractCss(source) {
  const lineOf = lineFinder(source);
  return [...source.matchAll(/(?<![\w-])content\s*:\s*(["'])((?:\\.|(?!\1).)*)\1/g)]
    .filter((m) => LETTER.test(m[2].replace(/\\[0-9a-f]+/gi, '')))
    .map((m) => plain(lineOf, m.index, m[2]));
}

/**
 * Veritabanı göçünde kullanıcıya giden ileti: "raise exception '…'" ve "message = '…'".
 * "raise notice / log / debug" geliştirici iletisidir, okunmaz.
 */
function extractSql(source) {
  const lineOf = lineFinder(source);
  // Yorumlar boşlukla değiştirilir; dizge içindeki "--" korunur, satır numarası kaymaz.
  const code = source.replace(/'(?:[^']|'')*'|--[^\n]*|\/\*[\s\S]*?\*\//g, (m) => (m.startsWith("'") ? m : m.replace(/[^\n]/g, ' ')));
  const out = [];
  for (const m of code.matchAll(/(?:\braise\s+(?:exception\s+)?|\bmessage\s*=\s*)'((?:[^']|'')*)'/gi)) {
    const raw = m[1].replaceAll("''", "'").replace(/%%|%/g, (p) => (p === '%' ? HOLE : '%'));
    const text = raw.replace(/\s+/g, ' ').trim();
    if (!/\s/.test(text) || !looksLikeText(text)) continue;
    const start = m.index + m[0].indexOf("'");
    out.push({ line: lineOf(start), endLine: lineOf(m.index + m[0].length - 1), text, raw: raw.includes('\n') ? null : raw.trim(), ui: true, legal: false, sql: true });
  }
  return out;
}

const KINDS = [
  [/\.(ts|tsx|js|mjs|mts|jsx|cjs)$/i, extractScript],
  [/\.html$/i, extractHtml],
  [/\.css$/i, extractCss],
  [/\.webmanifest$/i, extractManifest],
  [/\.sql$/i, extractSql],
];

const extractorFor = (path) => KINDS.find(([pattern]) => pattern.test(path))?.[1] ?? null;

function extract(source, path) {
  const fn = extractorFor(path);
  return fn ? fn(source.replace(/^\uFEFF/, ''), path) : [];
}

module.exports = { extract, extractorFor, extractScript, extractHtml, extractCss, extractManifest, extractSql };
