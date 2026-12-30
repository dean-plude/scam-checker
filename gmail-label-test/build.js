'use strict';
// node build.js              writes Hotspot.gs from engine/
// node build.js model.json   also writes Model.gs. Model.gs is not in this repository: see README.md.
const fs = require('fs'), path = require('path'), at = f => path.join(__dirname, f), src = f => fs.readFileSync(at('engine/' + f), 'utf8');
// Apps Script has no modules and one shared scope, so each file gets its own function
const wrap = (name, file, exports) => `var ${name} = (function () {\n${src(file).replace(/^'use strict';\n/, '').replace(/^if \(typeof module.*$/m, '')
  .replace("require('./letter-pairs.json')", src('letter-pairs.json').trim()).replace(/^const \{score\} = require.*$/m, 'const score = Hotspot.score, sender = Sender.sender, trusted = Trust.trusted;')
  .replace(/^const Hotspot = .*$/m, '')}\nreturn {${exports}};\n})();\n`;
const out = '// Built by build.js from engine/. Do not edit here.\n' + wrap('Hotspot', 'hotspot.js', 'score') + wrap('Sender', 'sender.js', 'sender') + wrap('Trust', 'trust.js', 'trusted, learn, forget, key, proven') + wrap('Check', 'check-email.js', 'checkEmail');
if (/\brequire\(/.test(out)) throw new Error('a require() was left in');
fs.writeFileSync(at('Hotspot.gs'), out);
if (process.argv[2]) {
  const m = JSON.stringify(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')));
  fs.writeFileSync(at('Model.gs'), 'function hotspotModel_() { return JSON.parse(' + JSON.stringify(m).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029') + '); }\n');
}
