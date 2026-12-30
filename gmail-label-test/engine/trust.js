'use strict';
/* Trust for senders the person already gets mail from.
 * Trusted mail skips the text score only when ALL of these hold:
 *   1. the receiving server proved the sender (DMARC pass, read from its own header only)
 *   2. the person kept earlier mail from that sender (they didn't mark it as spam)
 *   3. strangers can't send through that sender: shared mail and "someone sent you" services never earn domain trust
 *   4. it looks like their earlier mail: every link goes to a site they linked to before (or their own), and a company
 *      that always sends links still does
 *   5. replies don't go somewhere else, and the message makes no dangerous ask
 * Otherwise the message is judged as if there were no trust. The list belongs to one person: keep it on their device.
 */
const PERSONAL = /^(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|aol|icloud|me|mac|proton|protonmail|pm|gmx|mail|zoho|yandex|comcast|att|verizon|sbcglobal|bellsouth|cox|charter)\./;
// services that let strangers put their own words in a genuine email (domain, optionally only some address names)
const RELAY = [
  [/(^|\.)paypal\.com$/, /./], [/(^|\.)(docusign\.(net|com)|dropbox\.com|dropboxsign\.com|hellosign\.com|adobesign\.com|wetransfer\.com|box\.com|smartsheet\.com|canva\.com|zoom\.us|calendly\.com|eventbrite\.com|evite\.com|intuit\.com|squareup\.com|stripe\.com|venmo\.com|xero\.com|bill\.com|sharepointonline\.com|surveymonkey\.com|typeform\.com|trello\.com|notion\.so|onmicrosoft\.com|firebaseapp\.com|appspotmail\.com|amazonses\.com|sendgrid\.net|mcsv\.net|mailchimpapp\.net|substack\.com|groups\.io)$/, /./],
  [/(^|\.)google\.com$/, /^(drive-shares|comments|forms|calendar|sites|classroom|groups|meet|chat)|(shares|receipts|notification)[a-z-]*noreply|^calendar-/], [/(^|\.)googlegroups\.com$/, /./], [/(^|\.)microsoft\.com$/, /^(no-?reply-?(forms|powerbi|invites?)|invites?|no-reply@sharepoint|powerbi)/],
  [/(^|\.)github\.com$/, /^(notifications|noreply)$/], [/(^|\.)linkedin\.com$/, /^(messaging|messages|invitations|hit-reply|inmail)/], [/(^|\.)facebookmail\.com$/, /./], [/(^|\.)apple\.com$/, /^noreply@(insideapple|email)|^noreply_at/]];
const TWO = /\.(co|com|org|net|gov|ac|edu)\.[a-z]{2}$/;
const site = h => { const p = h.split('.'); return p.slice(TWO.test('.' + h) ? -3 : -2).join('.'); };
const parse = s => { const m = /<([^<>]*)>\s*$/.exec(s || ''), a = (m ? m[1] : s || '').trim().toLowerCase(), i = a.lastIndexOf('@'); return i < 1 ? null : {addr: a, local: a.slice(0, i), host: a.slice(i + 1)}; };

// Only the first header, and only if the mailbox's own server wrote it: a sender can add fake ones below it.
function proven(from, authHeaders, server) {
  const h = String((authHeaders || [])[0] || ''), f = parse(from);
  if (!f || h.split(';')[0].trim().toLowerCase().split(/\s/)[0] !== server) return false;
  const d = /\bdmarc=pass\b[^;]*\bheader\.from=([\w.-]+)/i.exec(h); return !!d && site(d[1].toLowerCase()) === site(f.host);
}
const relay = f => RELAY.some(([h, l]) => h.test(f.host) && l.test(f.local));
// what gets remembered: the company's domain, or the exact address for personal mail. Relays earn nothing.
function key(from) { const f = parse(from); if (!f || relay(f)) return null; return PERSONAL.test(site(f.host)) ? f.addr : site(f.host); }

const TEL = String.raw`(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}`;
const DANGER = {
  'gift card codes': /\b(buy|purchase|pick up|grab|get|need)\b[^.!?]{0,60}\bgift ?cards?\b[\s\S]{0,200}\b(codes?|scratch|photos?|pictures?|send|text|email) /i,
  'call to stop a charge': new RegExp(String.raw`\b(refund|cancel|dispute|unauthori[sz]ed|did not (authori[sz]e|make|place|order)|didn['’]t (authori[sz]e|make|place|order)|charged|renew(ed|al)?|suspicious)\b[\s\S]{0,250}\b(call|phone|dial|contact|reach|helpline|toll.?free|support)\b[^\d]{0,80}` + TEL + String.raw`|\b(call|dial|helpline|toll.?free)\b[^\d]{0,80}` + TEL + String.raw`[\s\S]{0,200}\b(refund|cancel|dispute|unauthori[sz]ed|stop (the|this))\b`, 'i'),
  'secrets': /\b(reply|respond|send|text|email|provide|confirm|give|share|tell)\b[^.!?]{0,60}\b(password|passcode|pin|social security|ssn|card number|cvv|bank (details|account|login)|(verification|security|login|6.digit) code|seed phrase|recovery phrase)\b/i,
  'untraceable payment': /\b(send|pay|payment|deposit|transfer|buy)\b[^.!?]{0,60}\b(bitcoin|btc|usdt|crypto|wire|zelle|western union|moneygram|cash ?app)\b/i,
  'changed payment details': /\b(new|updated?|changed?|different)\b[^.!?]{0,30}\b(bank(ing)?|account|payment|remittance|wire)\b[^.!?]{0,20}\b(details?|information|instructions?|number)\b/i,
  'secret favor': /\b(keep (this|it) (between us|quiet|confidential|private)|don['’]t (tell|mention)|are you (available|free|at your desk)\b[^.!?]{0,60}\b(favou?r|task|urgent))/i};

const links = t => new Set((t.match(/https?:\/\/[^\s\/?#<>"')\]]+/gi) || []).map(u => site(u.replace(/^https?:\/\//i, '').replace(/^.*@|:\d+$/g, '').toLowerCase())));
function trusted({from, replyTo, auth, server, text}, list, senderSigns = []) {
  const k = key(from), f = parse(from), no = why => ({trusted: false, why});
  if (!k || !list.has(k)) return no(f && relay(f) ? 'shared service' : 'not a known sender');
  if (!proven(from, auth, server)) return no('sender not proven');
  if (senderSigns.length) return no('odd sender: ' + senderSigns.join(', '));
  const r = replyTo && parse(replyTo); if (r && site(r.host) !== site(f.host)) return no('replies go elsewhere');
  const seen = list.get(k), own = site(f.host), now = [...links(text)], odd = now.find(x => x !== own && !seen.sites.has(x));
  if (odd) return no('new link site: ' + odd);
  if (!now.length && seen.mails && seen.linked === seen.mails) return no('no links, unlike their other mail');
  for (const d in DANGER) if (DANGER[d].test(text)) return no('asks for ' + d);
  return {trusted: true, why: 'known sender'};
}
// call when the person keeps a message (reads it, leaves it in the inbox or presses "Not spam"), and forget() when they mark spam
// list is a Map: sender -> {sites linked to, mails kept, mails with links}
function learn(m, list) { const k = key(m.from); if (!k || !proven(m.from, m.auth, m.server)) return list;
  const e = list.get(k) || {sites: new Set(), mails: 0, linked: 0}, l = links(m.text || ''); l.forEach(x => e.sites.add(x)); e.mails++; e.linked += l.size > 0; list.set(k, e); return list; }
const forget = (m, list) => { list.delete(key(m.from)); return list; };
if (typeof module !== 'undefined') module.exports = {trusted, learn, forget, key, proven};
