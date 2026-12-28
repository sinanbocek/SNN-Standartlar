// PostToolUse (Edit|Write|MultiEdit): ekran dili UYARI kipi.
// Yonlendirme: kural ortak depoda (snn-standartlar/quality/ui-text-warn.js). Bkz. ./lib/shared.js
//
// BU BEKCI ASLA ENGELLEMEZ: yazma bitmistir, yalniz ajana not eklenir. Hata alirsa sessizce cikar.
'use strict';
const fs = require('fs');

try {
  const input = JSON.parse(fs.readFileSync(0, 'utf8').replace(/^\uFEFF/, '') || '{}');
  const shared = require('./lib/shared');
  const warning = require(shared.shared('quality/ui-text-warn.js'));
  const file = input.tool_input?.file_path;
  const { file: relative, findings } = warning.inspect(file && require('path').resolve(input.cwd || process.cwd(), file));
  if (findings.length) {
    process.stdout.write(JSON.stringify({
      hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: warning.warnMessage(findings, relative) },
    }));
  }
} catch {
  // Bu yalnizca bir uyari katmanidir; is durmaz.
}
