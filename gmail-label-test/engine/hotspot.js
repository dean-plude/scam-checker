'use strict';
/* Hotspot: finds spam the way geneticists find a gene inside a long strand of DNA.
 *
 *  1. Every token t (word, word pair, or shape such as a link or a price) has a charge q(t).
 *     Positive charges pull toward spam, negative ones toward normal conversation.
 *  2. The message is read as a sequence. Its hotspot is the contiguous stretch with the largest sum:
 *         S = max over i<=j of  sum_{k=i..j} (q(t_k) - drift)
 *  3. In a longer message a high stretch turns up by luck more often. For random sequences that lucky
 *     maximum grows like ln(n) (Karlin-Altschul), so the score is corrected for the length n:
 *         z = a*S - c*ln(n) + b          P(spam) = 1 / (1 + e^-z)
 *  Text outside the hotspot adds nothing except through ln(n), so padding spam with friendly
 *  words barely lowers its score.
 */
const LOOK = {'а':'a','е':'e','о':'o','р':'p','с':'c','х':'x','у':'y','і':'i','ѕ':'s','ԁ':'d','ո':'n','ɡ':'g','0':'o','1':'l','3':'e','4':'a','5':'s','7':'t','@':'a','$':'s'};
const RX = /(?:https?:\/\/|www\.)[^\s<>"]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|net|org|info|biz|xyz|top|club|shop|site|online|ru|cn|co|uk|io|ly|me|tk|vip)\b(?:\/\S*)?|[£$€]\s?\d[\d,.]*|\d[\d,.]*\s?(?:%|percent|p\b|usd|gbp|dollars|pounds)|\+?\d[\d\s().-]{7,}\d|\d+(?:[:.,]\d+)*|[\p{L}\p{M}\d@$]+(?:['’][\p{L}]+)?|[!?]+|\.{2,}/giu;

// Returns [{f:[features], a:start, b:end}], one entry per position in the message.
function read(text) {
  const out = []; let m, prev = '^'; RX.lastIndex = 0;
  while ((m = RX.exec(text))) {
    const raw = m[0]; let f;
    if (/^(https?:|www\.)/i.test(raw) || (/^[a-z0-9-]+(\.[a-z0-9-]+)+/i.test(raw) && /[a-z]/i.test(raw) && !/@/.test(raw))) {
      const host = raw.replace(/^https?:\/\//i, '').split(/[/?#:]/)[0].toLowerCase();
      const tld = host.split('.').pop(); f = tld === 'example' ? ['<link>'] : ['<link>', '<tld>' + tld];
    } else if (/@.*\./.test(raw)) f = ['<email>'];
    else if (/^[£$€]|(usd|gbp|dollars|pounds)$/i.test(raw)) f = ['<money>'];
    else if (/(%|percent)$/i.test(raw)) f = ['<percent>'];
    else if (/^\+?\d[\d\s().-]*$/.test(raw)) { const d = raw.replace(/\D/g, '').length; f = [d >= 9 ? '<phone>' : d >= 5 ? '<code>' : '<num>']; }
    else if (/^\d/.test(raw) && !/\p{L}{2}/u.test(raw)) f = ['<num>'];
    else if (/^[!?.]/.test(raw)) f = [raw[0] + (raw.length > 1 ? raw[0] : '')];
    else {
      let w = raw.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/’/g, "'");
      // undo look-alike letters only when a word mixes alphabets or hides digits between letters
      if (/[а-яіѕԁոɡ]/.test(w) && /[a-z]/.test(w) || /[a-z][0134578@$][a-z]/.test(w)) w = w.replace(/./gu, c => LOOK[c] || c);
      f = [w.slice(0, 24)];
      if (raw.length > 2 && raw === raw.toUpperCase() && /[A-Z]{3}/.test(raw)) f.push('<CAPS>');
    }
    const h = f[0]; f.push(prev + ' ' + h); prev = h;
    out.push({f, a: m.index, b: m.index + raw.length});
  }
  return out;
}

// The hotspot: Kadane's scan, one pass, no storage.
function hotspot(q) {
  let best = 0, bi = 0, bj = -1, run = 0, s = 0;
  for (let i = 0; i < q.length; i++) {
    if (run <= 0) { run = 0; s = i; }
    run += q[i];
    if (run > best) { best = run; bi = s; bj = i; }
  }
  return {S: best, i: bi, j: bj};
}

// channel: 'text', 'comment', 'email' or 'call'. Each type has its own alarm level when the model holds one.
// extra: charge from outside the text, such as sender(from, to).charge for email.
function score(text, M, channel, extra = 0) {
  const cut = M.cuts && M.cuts[channel] !== undefined ? M.cuts[channel] : M.cut;
  const T = read(text);
  const q = T.map(t => { let v = -M.drift; for (const f of t.f) v += M.q[f] || 0; return v; });
  const h = hotspot(q), z = M.a * h.S - M.c * Math.log(1 + T.length) + M.b + extra;
  const res = {p: 1 / (1 + Math.exp(-z)), spam: z >= cut, z, hotspot: null, why: []};
  if (h.j >= 0) {
    res.hotspot = {start: T[h.i].a, end: T[h.j].b, text: text.slice(T[h.i].a, T[h.j].b)};
    res.why = T.slice(h.i, h.j + 1).map((t, k) => ({text: text.slice(t.a, t.b), charge: q[h.i + k]}))
      .filter(x => x.charge > 0).sort((x, y) => y.charge - x.charge).slice(0, 6);
  }
  return res;
}
const Hotspot = {read, hotspot, score};
if (typeof module !== 'undefined') module.exports = Hotspot;
