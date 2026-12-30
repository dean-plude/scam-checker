// Run: node gmail-addon/test.js   (made-up emails only; not part of the Apps Script project)
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const ctx = {TextDecoder, atob}; vm.createContext(ctx);
for (const f of ['Engine.gs', 'Code.gs']) vm.runInContext(fs.readFileSync(__dirname + '/' + f, 'utf8'), ctx);

const FROM = '"HealthCare.gov Alerts" <news@healthcare.gov>', ME = 'pat.reader@gmail.com';
const PASS = 'mx.google.com; dkim=pass header.i=@healthcare.gov header.b="abc/1"; spf=pass (google.com: domain of b@healthcare.gov designates 192.0.2.1 as permitted sender) smtp.mailfrom=b@healthcare.gov; dmarc=pass (p=REJECT sp=REJECT dis=NONE) header.from=healthcare.gov';
const raw = (auth, extra) => `Delivered-To: ${ME}\r\nReceived: from mail.example by mx.google.com\r\n` + (auth ? `Authentication-Results: ${auth.replace(/; /g, ';\r\n       ')}\r\n` : '') + (extra || '') + `From: ${FROM}\r\nTo: ${ME}\r\n\r\nbody`;
const track = u => 'https://links-9.govdelivery.com/CL0/' + encodeURIComponent(u).replace('%3A', ':') + '/1/0000-example/abc=1';
const SITE = 'https://www.healthcare.gov/login?utm_source=govdelivery';
const body = (link, more) => `Time to choose a plan. Log in [ ${link} ] to update your information.\n${more || ''}\nCreated by the Centers for Medicare & Medicaid Services. Please contact help@cms.hhs.gov if you have questions or problems with your subscriptions.\n\nThis email was sent to patreader@gmail.com using Example Communications Cloud · 1-800-555-0100`;
const run = o => { const l = o.link || track(SITE); return ctx.checkMessage_(o.from || FROM, o.subject || 'Plans for next year', o.plain || body(l, o.more), `<a href="${l}">Log in</a><a href="https://public.govdelivery.com/accounts/TEST/edit">Preferences</a>`, 'en', 'raw' in o ? o.raw : raw(PASS)); };
const ids = r => Array.from(r.signs, s => s.id);
let n = 0; const test = (name, f) => { f(); n++; console.log('ok', name); };

test('a proven .gov email sent through GovDelivery has no warnings', () => { const r = run({}); assert.deepStrictEqual(ids(r), []); assert.strictEqual(r.level, 0); });
test('styling code left in the text is not a link', () => { const r = run({more: 'table.gd_box img {margin: 0} table.gd_box td {margin: 0}'}); assert.deepStrictEqual(ids(r), []); });
test('the reader\'s own address is not the sender, even without sender checks', () => {
  const r = run({raw: raw('')}); for (const id of ['freemail', 'tech']) assert(!ids(r).includes(id), id);
  assert(!r.signs.some(s => /Google/.test(s.t)));
});
// Imitations: the same email, but something doesn't add up
const flagged = (name, o, id) => test(name, () => { const r = run(o); assert(r.level >= 2, 'level ' + r.level); if (id) assert(ids(r).includes(id), ids(r).join()); });
flagged('no sender checks: GovDelivery alone earns no trust', {raw: raw('')}, 'govlink');
flagged('original email unreadable', {raw: ''}, 'govlink');
flagged('sender check failed', {raw: raw(PASS.replace('dmarc=pass', 'dmarc=fail'))}, 'govlink');
flagged('the check proves another domain', {raw: raw(PASS.replace('header.from=healthcare.gov', 'header.from=example.com'))}, 'govlink');
flagged('a forged result below Gmail\'s own', {raw: raw(PASS.replace('dmarc=pass', 'dmarc=fail'), `Authentication-Results: ${PASS}\r\n`)}, 'govlink');
flagged('a result from another server', {raw: raw(PASS.replace('mx.google.com', 'mx.example.com'))}, 'govlink');
flagged('a pass hidden in the quoted bounce address', {raw: raw('mx.google.com; spf=pass smtp.mailfrom="x; dmarc=pass header.from=healthcare.gov; y"@example.com')}, 'govlink');
flagged('a .gov name in front of another address', {from: '"news@healthcare.gov" <news@example.com>'}, 'govlink');
flagged('proven sender, tracking link to a site that isn\'t .gov', {link: track('https://healthcare-gov.example.com/login')}, 'govlink');
flagged('proven sender, .gov only before an @', {link: track('https://www.healthcare.gov@example.com/login')}, 'govlink');
flagged('proven sender, .gov in the middle of the name', {link: track('https://www.healthcare.gov.example.com/')}, 'govlink');
flagged('proven sender, direct link elsewhere', {link: 'https://example.com/login'}, 'govlink');
flagged('proven sender asking for gift cards', {more: 'Pay the fee with gift cards and send us the card numbers.'}, 'gift');
flagged('free email account posing as Medicare', {from: 'Medicare <medicare.help@gmail.com>', raw: raw(PASS.replace(/healthcare\.gov/g, 'gmail.com'))}, 'freemail');
flagged('fake device alert with a number to call', {from: 'Support <a@example.com>', raw: raw(''), plain: 'We received an error report from your computer. Call 1-800-555-0100 now.'}, 'tech');
flagged('fake cloud storage alert', {from: 'Support <a@example.com>', raw: raw(''), plain: 'Our system detected a virus in your cloud backup. Call 1-800-555-0100 now.'}, 'tech');
console.log(n + ' tests passed');
