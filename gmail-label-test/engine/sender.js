'use strict';
/* Reads who an email claims to be from. Each sign adds a positive charge to the message's score (z).
 *  - brand:   the display name claims a well-known brand but the domain isn't that brand's
 *  - random:  the address looks like keyboard noise: its letter pairs are improbable in ordinary words
 *  - self:    the display name is the recipient's own address name
 *  - decor:   the display name is dressed up with stars, quotes or emoji
 *  - deep:    a long chain of subdomains under an unfamiliar domain
 *  - person:  a person's name on an account that belongs to someone else, such as a hacked school account
 *  brand and person are strong: they count on their own, because these scams keep their wording quiet.
 */
const PAIRS = require('./letter-pairs.json'); // mean log2 probability of each letter pair in ordinary words
// brand words -> domains the brand really sends from (any subdomain counts)
const BRANDS = {
  paypal: 'paypal.com', amazon: 'amazon.com amazon.co.uk amazon.de amazon.ca amazonses.com amazon.in', 'walmart': 'walmart.com', 'costco': 'costco.com', "lowe'?s": 'lowes.com', 'home ?depot': 'homedepot.com', 'ace ?hardware': 'acehardware.com',
  "sam'?s ?club": 'samsclub.com', 'target': 'target.com', 'best ?buy': 'bestbuy.com bestbuycanada.ca bestbuy.ca', 'netflix': 'netflix.com', 'paramount ?(plus)?': 'paramountplus.com paramount.com cbs.com viacomcbs.com', 'disney ?(plus)?': 'disneyplus.com disney.com', 'hulu': 'hulu.com hulumail.com', 'spotify': 'spotify.com',
  'norton': 'norton.com nortonlifelock.com gendigital.com', 'mcafee': 'mcafee.com', 'microsoft|outlook|office ?365': 'microsoft.com outlook.com office.com microsoftonline.com microsoftrewards.com office365.com live.com', 'apple|icloud': 'apple.com icloud.com', 'google|gmail': 'google.com gmail.com googlemail.com youtube.com', 'facebook|instagram': 'facebook.com facebookmail.com instagram.com meta.com fb.com', 'whatsapp': 'whatsapp.com', 'tiktok': 'tiktok.com', 'linkedin': 'linkedin.com',
  'ebay': 'ebay.com ebay.co.uk', 'fedex': 'fedex.com', 'dhl': 'dhl.com dhl.de', 'usps': 'usps.com usps.gov', 'chase( bank)?': 'chase.com jpmorgan.com', 'wells ?fargo': 'wellsfargo.com', 'bank of america': 'bankofamerica.com bofa.com', 'citi(bank)?': 'citi.com citibank.com', 'capital ?one': 'capitalone.com', 'american express|amex': 'americanexpress.com aexp.com', 'coinbase': 'coinbase.com', 'metamask': 'metamask.io', 'ledger ?(live|wallet|support|team)|^ledger$': 'ledger.com ledgerwallet.com', 'trezor': 'trezor.io satoshilabs.com', 'trust ?wallet': 'trustwallet.com', 'exodus ?(wallet|team|support)|^exodus$': 'exodus.com exodus.io', 'binance': 'binance.com binance.us', 'kraken': 'kraken.com',
  'docusign': 'docusign.com docusign.net', 'dropbox': 'dropbox.com dropboxmail.com', 'verizon': 'verizon.com verizonwireless.com vzw.com', 'at&t': 'att.com att-mail.com att.net', 't-?mobile': 't-mobile.com', 'comcast|xfinity': 'comcast.net comcast.com xfinity.com', 'geek ?squad': 'geeksquad.com bestbuy.com', 'mychart': 'mychart.com mychart.org epic.com', 'medicare': 'medicare.gov cms.gov cms.hhs.gov govdelivery.com', 'irs': 'irs.gov govdelivery.com', 'yeti': 'yeti.com', 'dewalt': 'dewalt.com', 'shein': 'shein.com sheinemail.com', 'temu': 'temu.com temuemail.com'};
const RULES = Object.entries(BRANDS).map(([k, d]) => [new RegExp('(^|[^a-z])(' + k + ')([^a-z]|$)'), d.split(' ')]);
const plain = s => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
function noise(s) { // average surprise per letter pair, in bits; ordinary words sit near 4 to 5
  const w = s.toLowerCase().split(/[^a-z]+/).sort((a, b) => b.length - a.length)[0]; if (w.length < 6) return 0;
  let t = 0; for (let i = 1; i < w.length; i++) t += PAIRS[w.slice(i - 1, i + 1)] ?? 11; return t / (w.length - 1); }
const FREE = /^(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|aol|icloud|me|mac|proton|protonmail|gmx|mail|att|comcast|verizon|sbcglobal|bellsouth|cox|charter|qq|163|126)\./;
const ORG = /^(the|and|for|from|via|at|by|of|inc|llc|co|corp|ltd|team|support|service|services|news|newsletter|customer|sales|info|club|shop|store|bank|school|university|alerts?|notifications?|rewards?|group|online|mail|admin|office|department|center|app|daily|weekly|digest|jobs?|careers?|events?|help|care|security|account|accounts|billing|orders?|updates?|marketing|studio|labs?|media|design|designs|events)$/;
// a person's name whose address is an id number or somebody else's first.last
function stranger(name, local, host) {
  const w = name.normalize('NFKD').replace(/\p{M}/gu, '').trim().split(/\s+/);
  if (FREE.test(host) || w.length < 2 || w.length > 3 || !w.every(x => /^[A-Z][a-z]{1,}$|^[A-Z]\.?$/.test(x)) || w.some(x => ORG.test(x.toLowerCase()))) return false;
  const names = w.map(x => x.toLowerCase().replace(/\W/g, '')).filter(x => x.length > 2), l = local.replace(/\+.*/, '');
  if (names.some(x => l.includes(x.slice(0, 4)))) return false;
  if (/^\d/.test(l)) return true;
  const p = l.split(/[._]/); return p.length === 2 && p.every(x => /^[a-z]{3,}$/.test(x) && !ORG.test(x) && !/^(reply|noreply|donotreply|email|contact|hello|press|web|no|not|member|members)$/.test(x));
}
// Apple's Hide My Email rewrites news@shop.com as news_at_shop_com_<10 letters>_<8 hex>@privaterelay.appleid.com
const real = a => { const m = /^(.+)_at_(.+)_[a-z0-9]{10}_[a-f0-9]{8}@privaterelay\.appleid\.com$/.exec(a); return m ? m[1] + '@' + m[2].replace(/_/g, '.') : a; };
function sender(from, to) {
  const m = /^\s*"?([\s\S]*?)"?\s*<([^<>]*)>\s*$/.exec(from || ''), name = m ? m[1] : '', addr = real((m ? m[2] : from || '').trim().toLowerCase());
  const at = addr.lastIndexOf('@'); if (at < 0) return {strong: false, charge: 0, signs: []};
  const local = addr.slice(0, at), host = addr.slice(at + 1), parts = host.split('.'), signs = [];
  const tidy = s => plain(s.replace(/[\[({](\w)[\])}]/g, '$1')).replace(/[^a-z0-9'&@.+-]+|[._*]+/g, ' ').replace(/(^| )\W+|\W+( |$)/g, ' ').replace(/\s+/g, ' ').trim(), clean = tidy(name), swap = tidy(name.replace(/I/g, 'l')); // capital I passes for a small L
  const from_ = d => host === d || host.endsWith('.' + d);
  // a company that names a partner next to its own name is not posing as the partner
  const own = parts.slice(0, -1).some(x => x.length > 4 && clean.replace(/ /g, '').includes(x) && !RULES.some(([re]) => re.test(x.replace(/[^a-z]+/g, ' '))));
  if (!own && !/ (via|from|at|on) /.test(' ' + clean + ' ')) for (const [re, ds] of RULES) if ((re.test(clean) || re.test(swap)) && !ds.some(from_)) { signs.push(['brand', 5]); break; }
  // people pick odd names at free mail services, and long ids with digits are often automatic mailers, so only the domain counts there
  const free = /^(gmail|googlemail|yahoo|hotmail|outlook|live|aol|icloud|proton(mail)?|gmx|mail)\./.test(host) || /\d{3}/.test(local);
  const worst = Math.max(free ? 0 : noise(local.replace(/\+.*/, '')), ...parts.slice(0, -1).map(noise));
  if (worst > 6.6) signs.push(['random', Math.min(3, 1.5 + (worst - 6.6))]);
  const me = (to || '').split('@')[0].replace(/^.*</, '').toLowerCase();
  if (me.length > 2 && clean === me && !(to || '').toLowerCase().includes(addr)) signs.push(['self', 2.5]);
  if (/[*#"~|★]{2,}|\p{Extended_Pictographic}|\uFFFD|[\u{1D400}-\u{1D7FF}]/u.test(name)) signs.push(['decor', 2.5]);
  if (parts.length >= 4 && !/\.(gov|edu|ac|co|com|org|net)\.[a-z]{2}$/.test(host) && worst > 5.6) signs.push(['deep', 1]);
  if (stranger(name, local, host)) signs.push(['person', 5]);
  return {strong: signs.some(x => x[0] === 'brand' || x[0] === 'person'), charge: Math.min(6, signs.reduce((s, x) => s + x[1], 0)), signs: signs.map(x => x[0])};
}
if (typeof module !== 'undefined') module.exports = {sender, noise};
