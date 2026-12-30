// node trust.test.js   Made-up messages only.
const {trusted, learn} = require('./trust.js'), {sender} = require('./sender.js'), assert = require('assert');
const S = 'mx.google.com', ok = d => [`mx.google.com; dkim=pass; spf=pass; dmarc=pass (p=REJECT) header.from=${d}`], L = new Map();
const mk = (from, text, o = {}) => ({from, text, server: S, auth: ok(from.replace(/.*@|>.*/g, '')), ...o});
for (const f of ['Shop <news@e.shop.example>', 'PayPal <service@paypal.com>', 'Ann <ann@gmail.com>', 'Drive <drive-shares-noreply@google.com>', 'Google <no-reply@accounts.google.com>', 'GitHub <notifications@github.com>', 'DocuSign <dse@docusign.net>', 'Uber <uber@uber.com>']) learn(mk(f, /gmail|google/.test(f) ? 'hello' : 'News https://' + f.replace(/.*@|>.*/g, '') + '/a https://track.mailer.example/1'), L);
const t = m => trusted(m, L, sender(m.from, 'me@gmail.com').signs), sale = 'Sale ends tonight! 40% off everything. https://track.mailer.example/9';
const cases = [
  ['known shop, sale', mk('Shop <deals@mail.shop.example>', sale), true], ['known friend', mk('Ann <ann@gmail.com>', 'Lunch?'), true], ['google storage notice', mk('Google <no-reply@accounts.google.com>', 'You are out of storage'), true],
  ['stranger on gmail', mk('Bob <bob@gmail.com>', sale), false], ['paypal invoice scam', mk('PayPal <service@paypal.com>', 'You sent $599. If you did not authorize this call 888-555-0143'), false],
  ['shared drive file', mk('Drive <drive-shares-noreply@google.com>', 'You won, open the file'), false], ['github comment spam', mk('x <notifications@github.com>', 'airdrop'), false], ['docusign', mk('DocuSign <dse@docusign.net>', 'Invoice'), false],
  ['spoofed, no dmarc', mk('Uber <uber@uber.com>', sale, {auth: ['mx.google.com; dkim=fail; dmarc=fail header.from=uber.com']}), false], ['fake header added by sender', mk('Uber <uber@uber.com>', sale, {auth: ['mx.google.com; spf=none', ok('uber.com')[0]]}), false],
  ['header from another server', mk('Uber <uber@uber.com>', sale, {auth: ['evil.example; dmarc=pass header.from=uber.com']}), false], ['dmarc for another domain', mk('Uber <uber@uber.com>', sale, {auth: ok('evil.example')}), false],
  ['lookalike', mk('Uber <uber@uber.com.evil.example>', sale), false], ['replies elsewhere', mk('Shop <a@shop.example>', sale, {replyTo: 'x@evil.example'}), false],
  ['hacked shop, call-back', mk('Shop <a@shop.example>', 'Your plan was renewed for $499. To cancel, call our support team at 888-555-0143.'), false], ['hacked friend, gift cards', mk('Ann <ann@gmail.com>', 'Hi! Can you buy some gift cards and send me the codes?'), false],
  ['hacked shop, password', mk('Shop <a@shop.example>', 'Please reply with your password to keep access.'), false], ['hacked shop, new link site', mk('Shop <a@shop.example>', 'Prize! https://evil.example/x https://shop.example/u'), false], ['hacked shop, plain note', mk('Shop <a@shop.example>', 'Hello dear, I have a proposal.'), false],
  ['hacked supplier', mk('Shop <a@shop.example>', 'We have new bank details for payment, please update.'), false]];
let bad = 0; for (const [n, m, want] of cases) { const r = t(m); if (r.trusted !== want) { bad++; console.log('WRONG', n, r); } }
console.log(cases.length - bad + ' of ' + cases.length + ' cases right'); assert(!bad);
