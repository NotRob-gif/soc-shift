import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
const read = file => fs.readFileSync(file, 'utf8');
const types = {png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',mp3:'audio/mpeg'};
const inline = file => 'data:' + types[file.split('.').pop()] + ';base64,' +
  fs.readFileSync('assets/' + file).toString('base64');
const art = Object.fromEntries(['lab','court','library','help','partners','threats']
  .map(key => [key, inline(key + '.png')]));
const css = ':root{--campus-sky:url(' + inline('sunset.png') + ')}\n' +
  read('src/style.css').replace(/url\(\.\.\/assets\/([^)]+)\)/g, (_, file) =>
    file === 'sunset.png' ? 'var(--campus-sky)' : 'url(' + inline(file) + ')');
const source = ['art','people','questions','case','world','main']
  .map(name => read('src/' + name + '.js').replace(/^import .*$/gm,'').replace(/^export /gm,''))
  .join('\n')
  .replace("'assets/' + room + '.png'", 'embedded[room]')
  .replace("'assets/partners.png'", 'embedded.partners')
  .replace(/href="assets\/[^"]+\.png"/, 'href="${embedded[i < 3 ? "partners" : "threats"]}"')
  .replace('assets/campus.mp3', inline('campus.mp3'));
assert(!source.includes('assets/'));
const app = '(()=>{"use strict";\nconst embedded=' + JSON.stringify(art) + ';\n' + source + '\n})();';
const phaser = read('vendor/phaser.min.js');
for (const script of [phaser,app]) {
  new vm.Script(script);
  assert(!/<\/script/i.test(script));
}
// The offline page may run these two scripts and nothing else. Browsers read
// Windows line endings as \n, so the fingerprints are taken the same way.
const allow = code => "'sha256-" + createHash('sha256')
  .update(code.replace(/\r\n?/g, '\n')).digest('base64') + "'";
const policy = "default-src 'none'; script-src " + allow(phaser) + ' ' + allow(app) +
  "; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data:; base-uri 'none'; form-action 'none'";
const licenses = fs.readdirSync('vendor').filter(f => f.includes('LICENSE'))
  .map(f => read('vendor/' + f)).join('\n').replaceAll('&','&amp;').replaceAll('<','&lt;');
const html = read('index.html')
  .replace(/(http-equiv="Content-Security-Policy"\s+content=")[^"]+/, (_, start) => start + policy)
  .replace('./assets/shield.svg', inline('shield.svg'))
  .replace(/<link rel="stylesheet".*?>/, () => '<style>' + css + '</style>')
  .replace(/<link rel="preload".*?>/,'')
  .replace(/<script (?:defer|type="module") src="[^"]*"><\/script>/g,'')
  .replace('</body>', () => '<template id="licenses"><pre>' + licenses + '</pre></template>\n<script>' +
    phaser + '</script>\n<script>' + app + '</script>\n</body>');
assert(!/<script[^>]* src=|<link[^>]*href="(?!data:)|url\((?!data:)/i.test(html.split('<script>')[0]));
assert(html.includes(policy));
const out = process.argv[2] || 'SOC-Shift-V1-Offline.html';
fs.writeFileSync(out,html,{flag:'wx'});
console.log(out,Buffer.byteLength(html),'bytes');
