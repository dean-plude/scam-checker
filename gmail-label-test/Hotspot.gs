// Built by build.js from engine/. Do not edit here.
var Hotspot = (function () {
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



return {score};
})();
var Sender = (function () {
/* Reads who an email claims to be from. Each sign adds a positive charge to the message's score (z).
 *  - brand:   the display name claims a well-known brand but the domain isn't that brand's
 *  - random:  the address looks like keyboard noise: its letter pairs are improbable in ordinary words
 *  - self:    the display name is the recipient's own address name
 *  - decor:   the display name is dressed up with stars, quotes or emoji
 *  - deep:    a long chain of subdomains under an unfamiliar domain
 *  - person:  a person's name on an account that belongs to someone else, such as a hacked school account
 *  brand and person are strong: they count on their own, because these scams keep their wording quiet.
 */
const PAIRS = {"aa": 10.72, "ab": 5.39, "ac": 4.1, "ad": 4.65, "ae": 8.56, "af": 6.74, "ag": 5.25, "ah": 7.21, "ai": 4.54, "aj": 9.27, "ak": 6.13, "al": 3.08, "am": 4.78, "an": 2.71, "ao": 8.19, "ap": 5.01, "aq": 10.2, "ar": 2.93, "as": 4.11, "at": 2.59, "au": 5.75, "av": 5.98, "aw": 6.66, "ax": 8.42, "ay": 5.35, "az": 8.3, "ba": 2.8, "bb": 6.29, "bc": 7.1, "bd": 11.24, "be": 2.54, "bf": 11.24, "bg": 9.13, "bh": 8.31, "bi": 3.31, "bj": 6.45, "bk": 11.24, "bl": 2.65, "bm": 6.85, "bn": 8.31, "bo": 3.46, "bp": 9.13, "bq": 11.24, "br": 3.2, "bs": 4.41, "bt": 5.77, "bu": 3.55, "bv": 8.31, "bw": 11.24, "bx": 11.24, "by": 5.89, "bz": 11.24, "ca": 3.12, "cb": 9.38, "cc": 5.26, "cd": 9.0, "ce": 2.85, "cf": 8.45, "cg": 9.38, "ch": 3.1, "ci": 4.03, "cj": 12.84, "ck": 4.36, "cl": 4.5, "cm": 8.24, "cn": 9.9, "co": 2.15, "cp": 9.0, "cq": 8.7, "cr": 4.71, "cs": 6.33, "ct": 3.26, "cu": 4.59, "cv": 12.84, "cw": 10.72, "cx": 12.84, "cy": 6.69, "cz": 12.84, "da": 3.36, "db": 8.6, "dc": 8.6, "dd": 5.61, "de": 1.71, "df": 8.6, "dg": 5.55, "dh": 8.22, "di": 2.3, "dj": 7.67, "dk": 12.06, "dl": 5.85, "dm": 6.7, "dn": 6.83, "do": 3.74, "dp": 7.92, "dq": 9.12, "dr": 4.34, "ds": 4.11, "dt": 7.27, "du": 4.07, "dv": 6.59, "dw": 7.27, "dx": 9.95, "dy": 5.23, "dz": 9.95, "ea": 4.27, "eb": 7.27, "ec": 4.29, "ed": 3.07, "ee": 5.08, "ef": 5.99, "eg": 5.77, "eh": 7.89, "ei": 6.5, "ej": 10.65, "ek": 8.18, "el": 3.93, "em": 4.97, "en": 2.92, "eo": 7.11, "ep": 5.52, "eq": 7.5, "er": 2.52, "es": 2.93, "et": 4.71, "eu": 8.64, "ev": 5.47, "ew": 6.53, "ex": 5.29, "ey": 6.01, "ez": 8.43, "fa": 3.47, "fb": 9.17, "fc": 8.35, "fd": 11.28, "fe": 2.76, "ff": 3.07, "fg": 9.17, "fh": 9.17, "fi": 2.22, "fj": 11.28, "fk": 11.28, "fl": 4.11, "fm": 7.82, "fn": 9.17, "fo": 2.75, "fp": 8.35, "fq": 11.28, "fr": 3.87, "fs": 6.05, "ft": 4.83, "fu": 4.05, "fv": 11.28, "fw": 9.17, "fx": 9.17, "fy": 5.71, "fz": 11.28, "ga": 3.11, "gb": 11.53, "gc": 8.07, "gd": 8.07, "ge": 2.02, "gf": 8.59, "gg": 5.03, "gh": 3.45, "gi": 3.33, "gj": 11.53, "gk": 11.53, "gl": 5.19, "gm": 6.93, "gn": 4.61, "go": 3.81, "gp": 7.14, "gq": 11.53, "gr": 3.18, "gs": 4.7, "gt": 5.77, "gu": 4.06, "gv": 9.42, "gw": 8.59, "gx": 11.53, "gy": 5.86, "gz": 11.53, "ha": 2.3, "hb": 11.72, "hc": 8.78, "hd": 7.58, "he": 2.11, "hf": 11.72, "hg": 9.61, "hh": 9.61, "hi": 2.69, "hj": 11.72, "hk": 9.61, "hl": 5.96, "hm": 6.15, "hn": 5.96, "ho": 2.56, "hp": 7.33, "hq": 11.72, "hr": 5.02, "hs": 6.77, "ht": 4.07, "hu": 4.39, "hv": 11.72, "hw": 7.12, "hx": 9.61, "hy": 5.87, "hz": 11.72, "ia": 4.74, "ib": 6.27, "ic": 3.78, "id": 4.9, "ie": 4.17, "if": 5.64, "ig": 5.02, "ih": 10.28, "ii": 10.8, "ij": 11.62, "ik": 7.81, "il": 4.16, "im": 5.1, "in": 1.82, "io": 3.3, "ip": 5.81, "iq": 8.95, "ir": 5.1, "is": 3.72, "it": 3.63, "iu": 9.35, "iv": 4.8, "iw": 13.74, "ix": 8.5, "iy": 10.28, "iz": 6.16, "ja": 2.27, "jb": 9.1, "jc": 6.99, "jd": 9.1, "je": 2.15, "jf": 9.1, "jg": 9.1, "jh": 6.99, "ji": 4.71, "jj": 9.1, "jk": 9.1, "jl": 9.1, "jm": 6.16, "jn": 9.1, "jo": 2.07, "jp": 6.99, "jq": 9.1, "jr": 9.1, "js": 6.16, "jt": 9.1, "ju": 2.27, "jv": 9.1, "jw": 9.1, "jx": 9.1, "jy": 9.1, "jz": 9.1, "ka": 3.43, "kb": 7.41, "kc": 7.41, "kd": 7.41, "ke": 1.51, "kf": 7.41, "kg": 8.24, "kh": 6.51, "ki": 2.31, "kj": 10.35, "kk": 7.41, "kl": 4.99, "km": 8.24, "kn": 4.59, "ko": 4.88, "kp": 8.24, "kq": 10.35, "kr": 5.25, "ks": 3.28, "kt": 5.75, "ku": 5.96, "kv": 10.35, "kw": 8.24, "kx": 10.35, "ky": 5.25, "kz": 10.35, "la": 2.92, "lb": 7.95, "lc": 7.14, "ld": 5.33, "le": 2.36, "lf": 7.43, "lg": 9.44, "lh": 9.44, "li": 2.59, "lj": 10.79, "lk": 7.43, "ll": 2.9, "lm": 6.9, "ln": 8.51, "lo": 3.38, "lp": 7.23, "lq": 12.9, "lr": 9.06, "ls": 4.93, "lt": 5.23, "lu": 4.91, "lv": 6.45, "lw": 9.96, "lx": 12.9, "ly": 3.33, "lz": 9.96, "ma": 2.25, "mb": 5.25, "mc": 5.98, "md": 10.02, "me": 2.02, "mf": 8.67, "mg": 8.67, "mh": 10.02, "mi": 2.68, "mj": 12.13, "mk": 9.19, "ml": 7.99, "mm": 4.24, "mn": 7.74, "mo": 3.29, "mp": 3.41, "mq": 12.13, "mr": 7.99, "ms": 5.21, "mt": 7.03, "mu": 5.17, "mv": 10.02, "mw": 8.29, "mx": 12.13, "my": 7.18, "mz": 12.13, "na": 3.85, "nb": 9.58, "nc": 3.89, "nd": 3.59, "ne": 3.17, "nf": 6.29, "ng": 2.36, "nh": 9.03, "ni": 4.11, "nj": 8.32, "nk": 6.36, "nl": 7.5, "nm": 8.32, "nn": 4.98, "no": 4.72, "np": 9.97, "nq": 9.28, "nr": 8.07, "ns": 3.38, "nt": 2.62, "nu": 6.63, "nv": 6.07, "nw": 8.32, "nx": 9.28, "ny": 6.51, "nz": 10.49, "oa": 6.31, "ob": 5.9, "oc": 5.08, "od": 5.08, "oe": 7.71, "of": 6.02, "og": 6.2, "oh": 8.42, "oi": 6.38, "oj": 8.59, "ok": 6.27, "ol": 4.08, "om": 3.88, "on": 1.88, "oo": 4.96, "op": 4.72, "oq": 11.26, "or": 2.74, "os": 4.56, "ot": 4.59, "ou": 3.92, "ov": 5.21, "ow": 4.79, "ox": 8.02, "oy": 6.92, "oz": 8.77, "pa": 2.92, "pb": 10.11, "pc": 8.08, "pd": 7.27, "pe": 2.57, "pf": 8.76, "pg": 7.12, "ph": 5.15, "pi": 4.27, "pj": 10.11, "pk": 10.11, "pl": 3.35, "pm": 7.43, "pn": 9.28, "po": 3.14, "pp": 3.93, "pq": 12.22, "pr": 2.42, "ps": 5.15, "pt": 4.29, "pu": 4.65, "pv": 10.11, "pw": 9.28, "px": 12.22, "py": 8.08, "pz": 12.22, "qa": 8.31, "qb": 8.31, "qc": 8.31, "qd": 8.31, "qe": 8.31, "qf": 6.19, "qg": 8.31, "qh": 8.31, "qi": 8.31, "qj": 8.31, "qk": 8.31, "ql": 6.19, "qm": 8.31, "qn": 8.31, "qo": 8.31, "qp": 8.31, "qq": 8.31, "qr": 8.31, "qs": 8.31, "qt": 8.31, "qu": 0.16, "qv": 8.31, "qw": 8.31, "qx": 8.31, "qy": 8.31, "qz": 8.31, "ra": 2.99, "rb": 7.47, "rc": 5.62, "rd": 5.07, "re": 1.98, "rf": 7.9, "rg": 5.45, "rh": 9.63, "ri": 3.03, "rj": 13.47, "rk": 6.06, "rl": 6.06, "rm": 5.24, "rn": 5.21, "ro": 3.31, "rp": 6.97, "rq": 10.54, "rr": 4.83, "rs": 4.06, "rt": 4.13, "ru": 5.66, "rv": 6.24, "rw": 8.52, "rx": 13.47, "ry": 5.02, "rz": 9.33, "sa": 4.37, "sb": 8.32, "sc": 4.57, "sd": 7.97, "se": 2.61, "sf": 7.25, "sg": 9.08, "sh": 3.81, "si": 3.2, "sj": 10.81, "sk": 6.0, "sl": 5.93, "sm": 6.22, "sn": 7.97, "so": 3.85, "sp": 4.39, "sq": 10.81, "sr": 7.97, "ss": 3.6, "st": 2.3, "su": 3.82, "sv": 9.08, "sw": 6.26, "sx": 12.92, "sy": 7.35, "sz": 12.92, "ta": 3.41, "tb": 9.19, "tc": 6.45, "td": 9.87, "te": 2.17, "tf": 8.73, "tg": 8.94, "th": 3.92, "ti": 2.02, "tj": 13.33, "tk": 11.22, "tl": 5.66, "tm": 7.05, "tn": 8.38, "to": 3.95, "tp": 8.54, "tq": 13.33, "tr": 3.69, "ts": 4.05, "tt": 4.63, "tu": 4.76, "tv": 11.22, "tw": 7.57, "tx": 10.39, "ty": 5.08, "tz": 8.54, "ua": 4.24, "ub": 4.84, "uc": 4.31, "ud": 4.9, "ue": 4.2, "uf": 6.76, "ug": 4.93, "uh": 10.11, "ui": 4.33, "uj": 10.11, "uk": 10.11, "ul": 3.49, "um": 4.35, "un": 3.07, "uo": 7.83, "up": 4.4, "uq": 12.23, "ur": 2.65, "us": 3.25, "ut": 3.49, "uu": 12.23, "uv": 10.11, "uw": 10.11, "ux": 12.23, "uy": 6.87, "uz": 7.62, "va": 2.83, "vb": 11.12, "vc": 8.19, "vd": 9.01, "ve": 0.97, "vf": 11.12, "vg": 11.12, "vh": 11.12, "vi": 2.05, "vj": 11.12, "vk": 8.19, "vl": 7.28, "vm": 9.01, "vn": 11.12, "vo": 3.86, "vp": 9.01, "vq": 11.12, "vr": 7.28, "vs": 11.12, "vt": 9.01, "vu": 11.12, "vv": 11.12, "vw": 11.12, "vx": 11.12, "vy": 7.67, "vz": 11.12, "wa": 2.23, "wb": 7.76, "wc": 7.76, "wd": 7.24, "we": 2.24, "wf": 10.7, "wg": 10.7, "wh": 3.67, "wi": 2.71, "wj": 8.58, "wk": 8.58, "wl": 5.75, "wm": 10.7, "wn": 3.86, "wo": 3.07, "wp": 10.7, "wq": 10.7, "wr": 5.12, "ws": 4.09, "wt": 7.24, "wu": 8.58, "wv": 10.7, "ww": 7.76, "wx": 10.7, "wy": 6.56, "wz": 10.7, "xa": 3.74, "xb": 9.09, "xc": 3.16, "xd": 9.09, "xe": 3.24, "xf": 9.09, "xg": 6.98, "xh": 9.09, "xi": 3.01, "xj": 9.09, "xk": 9.09, "xl": 6.16, "xm": 6.98, "xn": 9.09, "xo": 5.64, "xp": 1.79, "xq": 9.09, "xr": 9.09, "xs": 9.09, "xt": 2.7, "xu": 6.98, "xv": 9.09, "xw": 6.98, "xx": 4.7, "xy": 6.16, "xz": 9.09, "ya": 3.68, "yb": 5.3, "yc": 5.3, "yd": 4.59, "ye": 2.62, "yf": 7.58, "yg": 9.69, "yh": 7.58, "yi": 3.41, "yj": 9.69, "yk": 7.58, "yl": 4.12, "ym": 4.46, "yn": 3.48, "yo": 3.41, "yp": 5.09, "yq": 9.69, "yr": 5.55, "ys": 2.85, "yt": 4.9, "yu": 6.75, "yv": 7.58, "yw": 5.55, "yx": 9.69, "yy": 9.69, "yz": 7.58, "za": 2.62, "zb": 4.79, "zc": 8.63, "zd": 8.63, "ze": 1.46, "zf": 8.63, "zg": 5.69, "zh": 5.17, "zi": 2.42, "zj": 8.63, "zk": 8.63, "zl": 8.63, "zm": 8.63, "zn": 8.63, "zo": 4.49, "zp": 6.52, "zq": 8.63, "zr": 8.63, "zs": 8.63, "zt": 8.63, "zu": 5.69, "zv": 8.63, "zw": 8.63, "zx": 8.63, "zy": 5.17, "zz": 4.03}; // mean log2 probability of each letter pair in ordinary words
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


return {sender};
})();
var Trust = (function () {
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


return {trusted, learn, forget, key, proven};
})();
var Check = (function () {
// One call for an email. mail: {from, to, replyTo, auth: [Authentication-Results headers, top first], server, subject, text, links: 'every link site in the email'}
// to: the person's own address. trustList: a Map kept in the person's own account, filled by learn() in trust.js.
const score = Hotspot.score, sender = Sender.sender, trusted = Trust.trusted;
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


return {checkEmail};
})();
