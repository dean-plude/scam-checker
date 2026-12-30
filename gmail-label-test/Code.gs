// Hotspot test version for Gmail. It adds the label below to mail that looks like spam, and nothing else:
// it never moves, archives, deletes, sends or marks anything. Everything runs in your own Google account.
//   start()   learn the senders you already keep mail from, check recent mail, then check every 15 minutes
//   report()  show the counts (no names, no message text)
//   stop()    stop checking        forget()  stop and erase what it learned
var LABEL = 'Maybe spam (test)';
var DAY = 86400, LEARN_DAYS = 30, PER_DAY = 40, WAIT_DAYS = 2, FIRST_CHECK_DAYS = 3, MAX_SENDERS = 1200, MAX_SITES = 40;
var PACE = 640; // ms between reads: Google allows 6,000 units a minute and a full read costs 60

function start() {
  stop();
  ScriptApp.newTrigger('run').timeBased().everyMinutes(15).create();
  work_(270);
  report();
}
function run() { work_(load_().ready ? 50 : 170); }
function stop() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'run') ScriptApp.deleteTrigger(t); });
}
function forget() { stop(); PropertiesService.getUserProperties().deleteAllProperties(); console.log('Stopped, and erased everything it learned. Labels already in Gmail stay.'); }
function report() {
  var s = load_();
  console.log(s.ready ? 'Checking new mail every 15 minutes.' : 'Still learning your usual senders. It carries on by itself every 15 minutes, then starts labeling.');
  console.log('Checked ' + s.n.checked + ', labeled ' + s.n.labeled + ' (' + s.n.sender + ' for the sender, ' + s.n.wording + ' for the wording), let through as known senders ' + s.n.known +
    ', labels you removed ' + s.n.wrong + ', unreadable ' + s.n.errors + ', senders learned ' + s.list.size + '.');
}

function work_(seconds) {
  var lock = LockService.getUserLock(); if (!lock.tryLock(1000)) return;
  try {
    var until = Date.now() + seconds * 1000, s = load_();
    try {
      learn_(s, until);
      if (s.ready) { corrections_(s, until); check_(s, until); }
    } finally { save_(s); }
  } finally { lock.releaseLock(); }
}

// Learns from mail you kept: read, at least 2 days old, not in Spam or Trash, and not carrying our label. One day at a time.
function learn_(s, until) {
  var end = Math.floor(Date.now() / 1000) - WAIT_DAYS * DAY;
  while (s.learned + DAY <= end) {
    var span = ' after:' + s.learned + ' before:' + (s.learned + DAY), kept = ids_('is:read -in:spam -in:trash -in:sent -in:drafts -in:chats' + span, PER_DAY), junk = ids_('in:spam' + span, PER_DAY);
    for (var i = 0; i < kept.length; i++) { if (Date.now() > until) return; if (s.dayDone.indexOf(kept[i]) >= 0) continue;
      var m = read_(kept[i], s); s.dayDone.push(kept[i]); if (m && m.labels.indexOf(s.label) < 0 && !Sender.sender(m.from, m.to).signs.length) Trust.learn(m, s.list); }
    for (var j = 0; j < junk.length; j++) { if (Date.now() > until) return; if (s.dayDone.indexOf(junk[j]) >= 0) continue;
      var x = read_(junk[j], s); s.dayDone.push(junk[j]); if (x && Trust.proven(x.from, x.auth, x.server)) Trust.forget(x, s.list); }
    s.dayDone = []; s.learned += DAY;
  }
  s.ready = true;
}
// Checks new inbox mail, oldest first.
function check_(s, until) {
  if (typeof hotspotModel_ !== 'function') throw new Error('The Model file is missing. See step 4 in README.md.');
  var todo = ids_('in:inbox -in:sent after:' + Math.max(0, s.checked - 3600), 500).reverse(), model = null;
  for (var i = 0; i < todo.length && Date.now() < until; i++) {
    if (s.seen.some(function (x) { return x[0] === todo[i]; })) continue;
    var m = read_(todo[i], s);
    if (m) {
      model = model || hotspotModel_(); var r = null; try { r = Check.checkEmail(m, model, s.list); } catch (e) { s.n.errors++; }
      if (r) { s.n.checked++; if (r.trusted) s.n.known++; }
      if (r && r.spam) { addLabel_(todo[i], s.label); s.n.labeled++; s.n[r.reason]++; s.flagged.push([todo[i], Math.floor(m.date)]); }
      s.checked = Math.max(s.checked, Math.floor(m.date));
    }
    s.seen.push([todo[i], m ? Math.floor(m.date) : s.checked]);
  }
  s.seen = s.seen.filter(function (x) { return x[1] >= s.checked - 7200; }).slice(-250);
  s.flagged = s.flagged.slice(-250);
}
// If you take the label off, the sender counts as known from then on (if Gmail proved who it was).
function corrections_(s, until) {
  if (!s.flagged.length) return;
  var still = ids_('', 500, s.label), keep = [], old = Math.floor(Date.now() / 1000) - 30 * DAY;
  s.flagged.forEach(function (f) {
    if (f[1] < old) return;
    if (still.length >= 500 || still.indexOf(f[0]) >= 0 || Date.now() > until) { keep.push(f); return; }
    var m = read_(f[0], s); if (!m || m.labels.indexOf(s.label) >= 0) { if (m) keep.push(f); return; }
    if (m.labels.indexOf('SPAM') >= 0 || m.labels.indexOf('TRASH') >= 0) return;
    s.n.wrong++; Trust.learn(m, s.list);
  });
  s.flagged = keep;
}

// ---- Gmail: these four functions are the only ones that touch the mailbox, and addLabel_ is the only one that changes a message
function ids_(q, max, label) {
  var out = [], page = null;
  do { var r = Gmail.Users.Messages.list('me', { q: q || undefined, labelIds: label ? [label] : undefined, maxResults: Math.min(100, max - out.length), pageToken: page || undefined, includeSpamTrash: !!label || /^in:spam/.test(q) });
    (r.messages || []).forEach(function (m) { out.push(m.id); }); page = r.nextPageToken; } while (page && out.length < max);
  return out;
}
function addLabel_(id, label) { Gmail.Users.Messages.modify({ addLabelIds: [label] }, 'me', id); }
function label_() {
  var l = (Gmail.Users.Labels.list('me').labels || []).filter(function (x) { return x.name === LABEL; })[0];
  return (l || Gmail.Users.Labels.create({ name: LABEL, labelListVisibility: 'labelShow', messageListVisibility: 'show' }, 'me')).id;
}
var lastRead_ = 0;
function read_(id, s) {
  var wait = lastRead_ + PACE - Date.now(); if (wait > 0) Utilities.sleep(wait); lastRead_ = Date.now();
  var g; try { g = Gmail.Users.Messages.get('me', id, { format: 'full' }); } catch (e) { if (/not found/i.test(String(e))) return null; throw e; }
  try { return toMail_(g, s.me); } catch (e) { s.n.errors++; return null; }
}

// ---- turning a Gmail message into plain text, the same way the training mail was prepared
function toMail_(g, me) {
  var H = g.payload.headers || [], all = function (n) { return H.filter(function (h) { return h.name.toLowerCase() === n; }).map(function (h) { return h.value; }); };
  var T = {}; (function walk(p) { if (/^text\/(plain|html)$/.test(p.mimeType) && !p.filename && p.body && p.body.data && !(p.mimeType in T)) T[p.mimeType] = text_(p); (p.parts || []).forEach(walk); })(g.payload);
  var plain = clean_(T['text/plain'] || ''), body = plain; if (plain.length < 60) { var h = clean_(T['text/html'] || ''); if (h.length > plain.length) body = h; }
  var raw = decode_((T['text/plain'] || '') + ' ' + (T['text/html'] || '')), sites = {}; (raw.match(/https?:\/\/[^\s\/"'<>?#)\]]+/gi) || []).forEach(function (u) { sites[u.toLowerCase()] = 1; });
  return { from: all('from')[0] || '', to: me, replyTo: all('reply-to')[0] || '', auth: all('authentication-results'), server: 'mx.google.com', subject: clean_(all('subject')[0] || ''),
    text: body.slice(0, 6000), links: Object.keys(sites).join(' '), labels: g.labelIds || [], date: Number(g.internalDate) / 1000 };
}
function text_(p) {
  var d = p.body.data, bytes = typeof d === 'string' ? Utilities.base64DecodeWebSafe(d) : d; // the Gmail service hands over bytes already decoded
  var t = Utilities.newBlob(bytes).getDataAsString('UTF-8'); if (t.indexOf('\ufffd') < 0) return t;
  var c = (p.headers || []).map(function (h) { return /^content-type$/i.test(h.name) && /charset\s*=\s*"?([\w.:-]+)/i.exec(h.value); }).filter(Boolean)[0];
  try { return c ? Utilities.newBlob(bytes).getDataAsString(c[1]) : t; } catch (e) { return t; }
}
var ENT_ = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', zwnj: '', zwj: '', shy: '', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', ndash: '–', mdash: '—', hellip: '…', bull: '•', middot: '·', copy: '©', reg: '®', trade: '™', pound: '£', euro: '€', cent: '¢', yen: '¥' };
function decode_(s) { return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, function (m, e) { if (e[0] !== '#') { var v = ENT_[e.toLowerCase()]; return v === undefined ? m : v; } var n = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : ' '; }); }
function clean_(s) {
  s = s.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<(script|style|head|title)\b[\s\S]*?<\/\1\s*>/gi, ' ');
  s = s.replace(/<a\s[^>]*?href\s*=\s*["']?([^"'\s>]+)[^>]*>/gi, function (m, u) { return ' ' + (/^http/i.test(u) ? u : '') + ' '; });
  s = decode_(s.replace(/<[^<>]{1,2000}>/g, ' ')).replace(/[\u200b-\u200f\u2060\ufeff\u00ad\u034f\u2007]/g, '');
  return s.replace(/(https?:\/\/[^\/\s?#]+)\S*/gi, '$1/').replace(/\s+/g, ' ').trim();
}

// ---- memory: counts and the list of known senders, kept in this script's own storage in your account
function load_() {
  var P = PropertiesService.getUserProperties().getProperties(), s = JSON.parse(P.state || 'null'), now = Math.floor(Date.now() / 1000);
  if (!s) s = { me: Gmail.Users.getProfile('me').emailAddress, label: label_(), learned: now - LEARN_DAYS * DAY, checked: now - FIRST_CHECK_DAYS * DAY, ready: false, n: { checked: 0, labeled: 0, sender: 0, wording: 0, known: 0, wrong: 0, errors: 0 } };
  s.seen = JSON.parse(P.seen || '[]'); s.flagged = JSON.parse(P.flagged || '[]'); s.dayDone = JSON.parse(P.dayDone || '[]'); s.list = new Map(); s.stored = {};
  Object.keys(P).forEach(function (k) { if (k.slice(0, 2) !== 's:') return; var e = JSON.parse(P[k]); s.stored[k] = P[k]; s.list.set(k.slice(2), { sites: new Set(e[0]), mails: e[1], linked: e[2] }); });
  return s;
}
function save_(s) {
  var store = PropertiesService.getUserProperties(), out = { seen: JSON.stringify(s.seen), flagged: JSON.stringify(s.flagged), dayDone: JSON.stringify(s.dayDone) };
  // newest first, within the 500 KB that Google allows
  var room = 380000, left = MAX_SENDERS;
  Array.from(s.list).reverse().forEach(function (x) { var k = x[0], e = x[1], v = JSON.stringify([Array.from(e.sites).slice(-MAX_SITES), e.mails, e.linked]);
    room -= v.length + k.length + 2; if (room < 0 || --left < 0) { s.list.delete(k); return; } if (s.stored['s:' + k] !== v) out['s:' + k] = v; });
  Object.keys(s.stored).forEach(function (k) { if (!s.list.has(k.slice(2))) store.deleteProperty(k); });
  out.state = JSON.stringify({ me: s.me, label: s.label, learned: s.learned, checked: s.checked, ready: s.ready, n: s.n });
  store.setProperties(out);
}
