'use strict';
// node test.js [model.json]   Runs the add-on against a made-up mailbox. No real mail, no network.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert'), at = f => path.join(__dirname, f);
const real = process.argv[2] && fs.readFileSync(process.argv[2], 'utf8');
const small = JSON.stringify({a: 1, b: -4, c: .5, drift: .05, cut: 0, cuts: {email: 0}, q: {winner: 4, claim: 3, prize: 4, lottery: 4, urgent: 2, sale: 6, '%': 2, off: 5, unsubscribe: 3}});
const now = Date.now() / 1000, D = 86400, box = new Map(), calls = {}, props = {}, triggers = []; const reads = []; let labels = [], n = 0, ms = 0, log = [];
const b64 = s => Buffer.from(s).toString('base64url');
function add(from, subject, text, o = {}) {
  const host = /@([\w.-]+)>?$/.exec(from)[1], id = 'm' + (++n);
  box.set(id, {id, internalDate: String((now - (o.days ?? .1) * D) * 1000), labelIds: o.labels || ['INBOX'], payload: {mimeType: 'multipart/alternative', body: {}, headers: [
    {name: 'Authentication-Results', value: o.auth || `mx.google.com; dkim=pass; dmarc=pass (p=NONE) header.from=${host}`}, {name: 'From', value: from}, {name: 'Subject', value: subject}],
    parts: o.html ? [{mimeType: 'text/html', headers: [], body: {data: [...Buffer.from(o.html)]}}] : [{mimeType: 'text/plain', headers: [], body: {data: b64(text)}}]}});
  return id;
}
const strict = (name, o) => new Proxy(o, {get(t, k) { if (typeof k === 'symbol') return t[k]; if (!(k in t)) throw new Error(`the add-on used ${name}.${k}`); calls[name + '.' + k] = (calls[name + '.' + k] || 0) + 1; return t[k]; }});
const Messages = strict('Messages', {
  list(me, o) { const q = o.q || '', N = r => { const m = r.exec(q); return m && +m[1]; }, a = N(/after:(\d+)/), b = N(/before:(\d+)/);
    let L = [...box.values()].filter(m => { const t = m.internalDate / 1000, l = m.labelIds, has = x => l.includes(x);
      if (o.labelIds && !o.labelIds.every(has)) return false; if (!o.includeSpamTrash && (has('SPAM') || has('TRASH'))) return false;
      if (/(^| )in:spam/.test(q) && !has('SPAM')) return false; if (/(^| )in:inbox/.test(q) && !has('INBOX')) return false; if (/is:read/.test(q) && has('UNREAD')) return false; if (/-in:sent/.test(q) && has('SENT')) return false;
      return (!a || t >= a) && (!b || t < b); }).sort((x, y) => y.internalDate - x.internalDate);
    const s = +(o.pageToken || 0), e = s + o.maxResults; return {messages: L.slice(s, e).map(m => ({id: m.id})), nextPageToken: e < L.length ? String(e) : undefined}; },
  get(me, id) { ms += 100; reads.push(Date.now() + ms); if (!box.has(id)) throw new Error('Requested entity was not found.'); return JSON.parse(JSON.stringify(box.get(id))); },
  modify(r, me, id) { assert.deepStrictEqual(Object.keys(r), ['addLabelIds'], 'only adds'); assert.deepStrictEqual([...r.addLabelIds], ['L1'], 'only our label'); box.get(id).labelIds.push('L1'); }});
const ctx = vm.createContext({console: {log: x => log.push(x)}, Date: class extends Date { static now() { return Date.now() + ms; } },
  Gmail: {Users: strict('Users', {Messages, Labels: strict('Labels', {list: () => ({labels}), create: l => (labels.push({...l, id: 'L1'}), labels[0])}), getProfile: () => ({emailAddress: 'me@example.com'})})},
  Utilities: {sleep: t => { ms += t; }, base64DecodeWebSafe: s => [...Buffer.from(s, 'base64url')], newBlob: b => ({getDataAsString: c => new TextDecoder(c).decode(Uint8Array.from(b))})}, LockService: {getUserLock: () => ({tryLock: () => true, releaseLock() {}})},
  PropertiesService: {getUserProperties: () => ({getProperties: () => ({...props}), setProperties: o => { for (const k in o) { assert(o[k].length < 9000, k + ' is too long'); props[k] = o[k]; } }, deleteProperty: k => delete props[k], deleteAllProperties: () => { for (const k in props) delete props[k]; }})},
  ScriptApp: {getProjectTriggers: () => triggers.slice(), deleteTrigger: t => triggers.splice(triggers.indexOf(t), 1), newTrigger: f => ({timeBased: () => ({everyMinutes: () => ({create: () => triggers.push({getHandlerFunction: () => f})})})})}});
const model = real || small; vm.runInContext(fs.readFileSync(at('Hotspot.gs'), 'utf8') + '\n' + fs.readFileSync(at('Code.gs'), 'utf8') + `\nfunction hotspotModel_() { return JSON.parse(${JSON.stringify(model)}); }`, ctx);
const has = id => box.get(id).labelIds.includes('L1'), run = () => ctx.run();
const sale = 'Big sale! 40% off everything, unsubscribe any time https://shop.example/s';
for (let d = 5; d < 30; d += 3) add('Shop <news@shop.example>', 'Sale', sale, {days: d});
const oldSpam = add('Bad <x@bad.example>', 'You are a winner', 'Winner! Claim your lottery prize now, urgent winner prize', {days: 10, labels: ['SPAM']});
const win = add('Lotto <a@lotto.example>', 'WINNER', real ? 'Congratulations! You have won $1,000,000 cash. Click here to claim your FREE prize now, limited time offer, act now! 100% guaranteed, no risk. Order now https://win.example/x' : 'You are a winner! Claim your lottery prize, urgent. Winner prize claim https://win.example/x'), known = add('Shop <news@shop.example>', 'Sale', sale), friend = add('Ann Lee <ann.lee@firm.example>', 'Lunch', 'Are you around for lunch on Friday?');
const school = add('Mary Example <123456789@school.example>', 'Re: photos', 'Have a look at these.'), wallet = add('"[L]edgerLive" <news@printer.example>', 'Sync', 'Please open your app.'), appled = add('eBay <ebay_at_ebay_com_abcdefghij_0123abcd@privaterelay.appleid.com>', 'Hello', 'Your weekly note.');
const self = add('me@example.com', 'Hi', 'hello there', {auth: 'mx.google.com; spf=softfail smtp.mailfrom=me@example.com'}), html = add('Lotto <b@lotto.example>', 'WINNER', '', {html: '<style>p{}</style><p>Winner! claim your&nbsp;lottery prize</p> <a href="https://win.example/a?b=1">claim prize winner</a>'});
const before = JSON.stringify([...box].map(([k, m]) => [k, m.labelIds]));
let done = 0; const ok = (name, x) => { assert(x, name); done++; console.log('ok  ' + name); };
ctx.start();
ok('labels wording spam', has(win) && (real || has(html))); ok('leaves a known shop alone', !has(known)); ok('leaves a friend alone', !has(friend)); ok("labels a person's name on a stranger's account", has(school)); ok('labels a fake wallet brand', has(wallet));
ok('labels a forged copy of your own address', has(self)); ok('leaves a Hide My Email address alone', !has(appled)); ok('never touches the Spam folder', !has(oldSpam)); ok('one trigger', triggers.length === 1);
const m1 = calls['Messages.modify']; run(); run(); ok('checks each email once', calls['Messages.modify'] === m1);
ctx.start(); ok('starting twice keeps one trigger', triggers.length === 1);
if (!real) { const s1 = add('New Shop <n@new.example>', 'Sale', sale.replace('shop.example', 'new.example')); run(); ok('labels a shop it has never seen', has(s1)); box.get(s1).labelIds = ['INBOX']; run(); const s2 = add('New Shop <n@new.example>', 'Sale', sale.replace('shop.example', 'new.example')); run(); ok('taking the label off teaches it', !has(s1) && !has(s2)); }
const late = add('Lotto <c@lotto.example>', 'WINNER', 'Winner! Claim your lottery prize, urgent winner prize', {days: .02}); run(); if (!real) ok('catches mail that arrives a little late', has(late));
box.delete(win); run(); ok('copes with a deleted email', true);
for (let i = 0; i < 700; i++) add(`S <s@site${i}.example>`, 'Note', 'https://a.example ' + 'https://t' + i + '.example/x', {days: 3 + i % 26}); ctx.forget(); ok('forget erases everything', !Object.keys(props).length && !triggers.length);
labels = labels.slice(); ms = 0; ctx.start(); for (let i = 0; i < 40 && !JSON.parse(props.state).ready; i++) run(); ok('learns 700 senders within Google storage limits', JSON.parse(props.state).ready && Object.entries(props).reduce((s, [k, v]) => s + k.length + v.length, 0) < 500000 && Object.keys(props).filter(k => k.startsWith('s:')).length >= 700);
ok('never changed anything but its own label', JSON.stringify([...box].filter(([k]) => +k.slice(1) <= html.slice(1)).map(([k, m]) => [k, m.labelIds.filter(x => x !== 'L1')])) === JSON.stringify(JSON.parse(before).filter(([k]) => box.has(k))));
ok('report holds only counts', log.every(x => !/@|example|Mary|shop/i.test(x)));
ok('stays under 100 reads a minute', reads.every((t, i) => i < 100 || t - reads[i - 100] >= 60000));
const touched = Object.keys(calls).filter(k => /^(Messages|Labels)\./.test(k)).sort(); assert.deepStrictEqual(touched, ['Labels.create', 'Labels.list', 'Messages.get', 'Messages.list', 'Messages.modify']); ok('used only these Gmail calls: ' + touched.join(', '), true);
console.log(done + ' checks passed'); console.log(log.slice(-2).join('\n'));
