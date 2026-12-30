'use strict';
// One call for an email. mail: {from, to, replyTo, auth: [Authentication-Results headers, top first], server, subject, text, links: 'every link site in the email'}
// to: the person's own address. trustList: a Map kept in the person's own account, filled by learn() in trust.js.
const {score} = require('./hotspot.js'), {sender} = require('./sender.js'), {trusted} = require('./trust.js');
// mail that claims to come from the person's own address, though the receiving server says it didn't
function forged(mail) {
  const a = /<([^<>]*)>\s*$/.exec(mail.from || ''), from = (a ? a[1] : mail.from || '').trim().toLowerCase(), h = String((mail.auth || [])[0] || '');
  return !!from && from === String(mail.to || '').trim().toLowerCase() && h.trim().toLowerCase().startsWith(mail.server) && !/\bdmarc=pass\b/i.test(h) && /\b(spf=(soft)?fail|dmarc=fail)\b/i.test(h);
}
function checkEmail(mail, model, trustList = new Map()) {
  const text = (mail.subject || '') + ' . ' + mail.text, s = sender(mail.from, mail.to), r = score(text, model, 'email', s.charge);
  const signs = s.signs.concat(forged(mail) ? ['forged'] : []), strong = s.strong || signs.includes('forged');
  const t = trusted({...mail, text: text + ' ' + (mail.links || '')}, trustList, signs);
  return {spam: (r.spam || strong) && !t.trusted, reason: strong ? 'sender' : r.spam ? 'wording' : '', trusted: t.trusted, trustReason: t.why, senderSigns: signs, score: r.p, hotspot: r.hotspot && r.hotspot.text};
}
if (typeof module !== 'undefined') module.exports = {checkEmail, forged};
