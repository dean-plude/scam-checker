// Gmail add-on: checks the open email with the same on-device rules as the web page.
// The email is read inside Google's Apps Script under your own Google account. Nothing is sent to anyone else.
var LV = {
  en: ['No common warning signs found', 'A little caution', 'Warning signs found', 'Strong signs of a scam'],
  es: ['No encontramos señales comunes de estafa', 'Un poco de cuidado', 'Hay señales de alerta', 'Señales fuertes de estafa']
};
var TX = {
  en: { signs: 'What we noticed', todo: 'What to do now', steps: 'Don’t click links or call numbers in this email.\nCheck it another way: open the company’s app, type its website yourself, or call the number on your card or bill.\nNever send money, gift cards, crypto or codes to someone who contacted you out of the blue.', none: 'This doesn’t prove it’s safe. If it asks for money, codes or passwords, check another way first.', report: 'Report it to the FTC', helper: 'This is a helper, not a verdict.', home: 'Open an email to check it.' },
  es: { signs: 'Lo que notamos', todo: 'Qué hacer ahora', steps: 'No haga clic en enlaces ni llame a los números de este correo.\nVerifique de otra forma: abra la aplicación de la empresa, escriba usted mismo su sitio web o llame al número de su tarjeta o factura.\nNunca envíe dinero, tarjetas de regalo, criptomonedas ni códigos a alguien que lo contactó sin esperarlo.', none: 'Esto no prueba que sea seguro. Si le pide dinero, códigos o contraseñas, verifique de otra forma primero.', report: 'Reportarlo a la FTC', helper: 'Esta es una ayuda, no un veredicto.', home: 'Abra un correo para revisarlo.' }
};

// Vietnamese, Chinese (Simplified) and Tagalog
LV.vi = ["Không thấy dấu hiệu cảnh báo thường gặp","Cần cẩn thận một chút","Có dấu hiệu cảnh báo","Dấu hiệu lừa đảo rõ ràng"];
TX.vi = {"signs":"Những gì chúng tôi thấy","todo":"Việc nên làm bây giờ","steps":"Đừng bấm link hay gọi số điện thoại trong email này.\nKiểm tra bằng cách khác: mở ứng dụng của công ty, tự gõ địa chỉ trang web, hoặc gọi số in trên thẻ hay hóa đơn của bạn.\nĐừng bao giờ gửi tiền, thẻ quà tặng, tiền mã hóa hay mã số cho người bất ngờ liên lạc với bạn.","none":"Như vậy chưa chắc là an toàn. Nếu email đòi tiền, mã số hay mật khẩu, hãy kiểm tra bằng cách khác trước.","report":"Báo cáo cho FTC (tiếng Anh)","helper":"Đây là công cụ hỗ trợ, không phải kết luận.","home":"Mở một email để kiểm tra."};
LV.zh = ["没有发现常见的警示迹象","稍加小心","发现警示迹象","诈骗迹象明显"];
TX.zh = {"signs":"我们注意到的","todo":"现在该怎么做","steps":"不要点这封邮件里的链接，也不要拨打里面的电话。\n用别的方式核实：打开该公司的应用，自己输入它的网址，或拨打您卡上或账单上的电话。\n对突然联系您的人，绝不要汇钱，也不要给礼品卡、加密货币或验证码。","none":"这并不能证明它安全。如果它要钱、验证码或密码，请先用别的方式核实。","report":"向 FTC 举报（英文网站）","helper":"这只是辅助工具，不是最终结论。","home":"打开一封邮件来检查。"};
LV.tl = ["Walang nakitang karaniwang babala","Mag-ingat nang kaunti","May nakitang mga babala","Malakas na palatandaan ng scam"];
TX.tl = {"signs":"Ang napansin namin","todo":"Ano ang gagawin ngayon","steps":"Huwag i-click ang mga link o tawagan ang mga numero sa email na ito.\nTiyakin sa ibang paraan: buksan ang app ng kompanya, i-type mismo ang website nila, o tawagan ang numero sa iyong card o bill.\nHuwag kailanman magpadala ng pera, gift card, crypto o code sa taong biglang kumontak sa iyo.","none":"Hindi nito napapatunayan na ligtas ito. Kung humihingi ito ng pera, code o password, tiyakin muna sa ibang paraan.","report":"I-report sa FTC (Ingles)","helper":"Pantulong lang ito, hindi hatol.","home":"Magbukas ng email para suriin ito."};
LV.ko = ["흔한 경고 신호가 보이지 않습니다","조금 조심하세요","경고 신호가 있습니다","사기일 가능성이 매우 높습니다"];
TX.ko = {"signs":"저희가 발견한 것","todo":"지금 할 일","steps":"이 이메일에 있는 링크를 누르거나 전화번호로 전화하지 마세요.\n다른 방법으로 확인하세요: 회사 앱을 열거나, 웹사이트 주소를 직접 입력하거나, 카드나 청구서에 적힌 번호로 전화하세요.\n갑자기 연락해 온 사람에게 돈, 기프트카드, 가상화폐, 인증번호를 절대 보내지 마세요.","none":"그렇다고 안전하다는 뜻은 아닙니다. 돈, 인증번호, 비밀번호를 요구하면 먼저 다른 방법으로 확인하세요.","report":"FTC에 신고하기 (영어 사이트)","helper":"이것은 도움을 주는 도구일 뿐, 최종 판단이 아닙니다.","home":"확인할 이메일을 여세요."};
// Portuguese (Brazil) and Russian (r8b)
LV.pt = ["Nenhum sinal de alerta comum encontrado","Um pouco de cuidado","Sinais de alerta encontrados","Sinais fortes de golpe"];
TX.pt = {"signs":"O que notamos","todo":"O que fazer agora","steps":"Não clique em links nem ligue para números deste e-mail.\nConfirme por outro meio: abra o aplicativo da empresa, digite o site você mesmo ou ligue para o número do seu cartão ou da sua conta.\nNunca mande dinheiro, cartões-presente, criptomoeda ou códigos para alguém que procurou você do nada.","none":"Isso não prova que é seguro. Se pedir dinheiro, códigos ou senhas, confirme antes por outro meio.","report":"Denunciar à FTC (site em inglês)","helper":"Isto é uma ajuda, não um veredito.","home":"Abra um e-mail para verificar."};
LV.ru = ["Обычных тревожных признаков не найдено","Немного осторожности","Найдены тревожные признаки","Явные признаки мошенничества"];
TX.ru = {"signs":"Что мы заметили","todo":"Что делать сейчас","steps":"Не нажимайте на ссылки и не звоните по номерам из этого письма.\nПроверьте другим способом: откройте приложение компании, сами наберите адрес её сайта или позвоните по номеру с вашей карты или счёта.\nНикогда не отправляйте деньги, подарочные карты, криптовалюту или коды тому, кто связался с вами сам, ни с того ни с сего.","none":"Это не доказывает, что письмо безопасно. Если в нём просят деньги, коды или пароли, сначала проверьте другим способом.","report":"Сообщить в FTC (сайт на английском)","helper":"Это подсказка, а не окончательный вывод.","home":"Откройте письмо, чтобы проверить его."};
// Arabic and Haitian Creole (r9b). Cards can't set a text direction: Gmail lays them out right to left itself when its
// interface is in Arabic, and phone numbers and web addresses inside the Arabic signs carry Unicode isolates.
// The FTC report site is in English (there is no Arabic or Creole version), and the button says so.
LV.ar = ["لم نجد علامات تحذير شائعة", "انتبه قليلاً", "وُجدت علامات تحذير", "علامات احتيال واضحة"];
TX.ar = {"signs": "ما لاحظناه", "todo": "ماذا تفعل الآن", "steps": "لا تضغط على الروابط ولا تتصل بالأرقام الموجودة في هذا البريد.\nتحقق بطريقة أخرى: افتح تطبيق الشركة، أو اكتب عنوان موقعها بنفسك، أو اتصل بالرقم المكتوب على بطاقتك أو فاتورتك.\nلا ترسل أبداً مالاً أو بطاقات هدايا أو عملات رقمية أو رموزاً لشخص تواصل معك فجأة دون أن تتوقع ذلك.", "none": "هذا لا يثبت أنه آمن. إذا طلب مالاً أو رموزاً أو كلمات مرور، فتحقق بطريقة أخرى أولاً.", "report": "أبلغ عنه لدى FTC (موقع باللغة الإنجليزية)", "helper": "هذه أداة مساعدة، وليست حكماً نهائياً.", "home": "افتح رسالة بريد لفحصها."};
LV.ht = ["Nou pa jwenn siy danje nou konn wè yo", "Fè yon ti atansyon", "Nou jwenn siy danje", "Gwo siy eskwokri"];
TX.ht = {"signs": "Sa nou remake", "todo": "Sa pou w fè kounye a", "steps": "Pa klike sou lyen yo epi pa rele nimewo ki nan imèl sa a.\nVerifye yon lòt jan: louvri aplikasyon konpayi a, tape sit entènèt li a ou menm, oswa rele nimewo ki sou kat ou oswa sou bòdwo ou.\nPa janm voye lajan, kat kado, kripto oswa kòd bay yon moun ki kontakte w san ou pa t ap tann.", "none": "Sa pa pwouve li san danje. Si l mande lajan, kòd oswa modpas, verifye yon lòt jan anvan.", "report": "Rapòte l bay FTC (sit an angle)", "helper": "Sa a se yon èd, se pa yon jijman final.", "home": "Louvri yon imèl pou tcheke l."};
// Hindi and French (r10b). The FTC report site is in English (there is no Hindi or French version), and the button says so.
LV.hi = ["कोई आम चेतावनी संकेत नहीं मिला", "थोड़ी सावधानी रखें", "चेतावनी संकेत मिले", "धोखे के पक्के संकेत"];
TX.hi = {"signs": "हमें क्या दिखा", "todo": "अब क्या करें", "steps": "इस ईमेल के लिंक न खोलें और इसमें दिए नंबरों पर कॉल न करें।\nकिसी दूसरे तरीके से पक्का करें: कंपनी का ऐप खोलें, उसकी वेबसाइट खुद टाइप करें, या अपने कार्ड या बिल पर लिखे नंबर पर कॉल करें।\nअचानक संपर्क करने वाले किसी को कभी पैसे, गिफ़्ट कार्ड, क्रिप्टो या कोड न भेजें।", "none": "इससे यह साबित नहीं होता कि यह सुरक्षित है। अगर इसमें पैसे, कोड या पासवर्ड माँगे गए हैं, तो पहले किसी दूसरे तरीके से पक्का करें।", "report": "FTC को रिपोर्ट करें (अंग्रेज़ी में साइट)", "helper": "यह एक मदद है, फ़ैसला नहीं।", "home": "जाँचने के लिए कोई ईमेल खोलें।"};
LV.fr = ["Aucun signe d’alerte courant trouvé", "Un peu de prudence", "Signes d’alerte trouvés", "Signes nets d’arnaque"];
TX.fr = {"signs": "Ce que nous avons remarqué", "todo": "Que faire maintenant", "steps": "N’ouvrez pas les liens et n’appelez pas les numéros de ce courriel.\nVérifiez par un autre moyen : ouvrez l’application de l’entreprise, tapez vous-même son site, ou appelez le numéro indiqué sur votre carte ou votre facture.\nN’envoyez jamais d’argent, de cartes-cadeaux, de crypto ou de codes à quelqu’un qui vous a contacté sans prévenir.", "none": "Cela ne prouve pas qu’il est sans danger. S’il demande de l’argent, des codes ou des mots de passe, vérifiez d’abord par un autre moyen.", "report": "Signaler à la FTC (site en anglais)", "helper": "C’est une aide, pas un verdict.", "home": "Ouvrez un courriel pour le vérifier."};
// German and Japanese (r12d). The FTC report site is in English only, and the link says so.
LV.de = ["Keine üblichen Warnzeichen gefunden","Etwas Vorsicht","Warnzeichen gefunden","Deutliche Zeichen für Betrug"];
TX.de = {"signs":"Was uns aufgefallen ist","todo":"Was Sie jetzt tun können","steps":"Öffnen Sie keine Links in dieser E-Mail und rufen Sie keine Nummern daraus an.\nPrüfen Sie es auf anderem Weg: Öffnen Sie die App der Firma, tippen Sie ihre Website selbst ein oder rufen Sie die Nummer auf Ihrer Karte oder Rechnung an.\nSchicken Sie niemals Geld, Gutscheinkarten, Krypto oder Codes an jemanden, der Sie unerwartet kontaktiert hat.","none":"Das beweist nicht, dass sie sicher ist. Wenn nach Geld, Codes oder Passwörtern gefragt wird, prüfen Sie es zuerst auf anderem Weg.","report":"Bei der FTC melden (Website auf Englisch)","helper":"Das ist eine Hilfe, kein Urteil.","home":"Öffnen Sie eine E-Mail, um sie zu prüfen."};
// Indonesian (r14). Machine-translated, not reviewed by a native speaker. The FTC report site is in English only, and the link says so.
LV.id = ["Tidak ditemukan tanda bahaya yang umum","Sedikit hati-hati","Ditemukan tanda bahaya","Tanda penipuan yang jelas"];
TX.id = {"signs":"Yang kami perhatikan","todo":"Yang bisa Anda lakukan sekarang","steps":"Jangan buka link di email ini dan jangan telepon nomor yang ada di dalamnya.\nPeriksa dengan cara lain: buka aplikasi perusahaan itu, ketik sendiri alamat situsnya, atau telepon nomor di kartu atau tagihan Anda.\nJangan pernah mengirim uang, kartu hadiah, kripto, atau kode kepada orang yang tiba-tiba menghubungi Anda.","none":"Ini tidak membuktikan bahwa email ini aman. Jika ada yang meminta uang, kode, atau kata sandi, periksa dulu dengan cara lain.","report":"Laporkan ke FTC (situs dalam bahasa Inggris)","helper":"Ini alat bantu, bukan keputusan.","home":"Buka sebuah email untuk memeriksanya."};
// Italian (r15). Machine-translated, not reviewed by a native speaker. The FTC report site is in English only, and the link says so.
LV.it = ["Nessun segnale di pericolo comune","Un po’ di attenzione","Trovati segnali di pericolo","Segni chiari di truffa"];
TX.it = {"signs":"Cosa abbiamo notato","todo":"Cosa fare adesso","steps":"Non apra i link di questa email e non chiami i numeri che contiene.\nControlli in un altro modo: apra l’app dell’azienda, scriva di persona l’indirizzo del sito o chiami il numero sulla sua carta o sulla bolletta.\nNon mandi mai soldi, carte regalo, cripto o codici a chi la contatta all’improvviso.","none":"Questo non prova che l’email sia sicura. Se qualcuno chiede soldi, codici o password, controlli prima in un altro modo.","report":"Segnala alla FTC (sito in inglese)","helper":"È un aiuto, non una decisione.","home":"Apra un’email per controllarla."};
// Polish (r16). Machine-translated, not reviewed by a native speaker. The FTC report site is in English only, and the link says so.
LV.pl = ["Brak typowych sygnałów ostrzegawczych","Trochę ostrożności","Znaleziono sygnały ostrzegawcze","Wyraźne oznaki oszustwa"];
TX.pl = {"signs":"Co zauważyliśmy","todo":"Co zrobić teraz","steps":"Nie otwieraj linków z tego e-maila i nie dzwoń pod podane w nim numery.\nSprawdź w inny sposób: otwórz aplikację firmy, wpisz adres strony ręcznie albo zadzwoń pod numer z karty lub rachunku.\nNigdy nie wysyłaj pieniędzy, kart podarunkowych, kryptowalut ani kodów komuś, kto odezwał się niespodziewanie.","none":"To nie dowodzi, że e-mail jest bezpieczny. Jeśli ktoś prosi o pieniądze, kody lub hasła, najpierw sprawdź to w inny sposób.","report":"Zgłoś do FTC (strona po angielsku)","helper":"To pomoc, nie decyzja.","home":"Otwórz e-mail, żeby go sprawdzić."};
LV.ja = ["よくある危険信号は見つかりませんでした","少し注意してください","危険信号が見つかりました","詐欺の可能性がとても高いです"];
TX.ja = {"signs":"気づいたこと","todo":"今すること","steps":"このメールのリンクを開かず、書かれている番号に電話しないでください。\n別の方法で確認しましょう。会社のアプリを開くか、サイトを自分で入力するか、カードや請求書にある番号に電話してください。\n突然連絡してきた相手に、お金、ギフトカード、暗号資産、コードを送ってはいけません。","none":"安全だという証明ではありません。お金、コード、パスワードを求められたら、まず別の方法で確認してください。","report":"FTCに報告する（英語のサイト）","helper":"これは手助けで、判定ではありません。","home":"チェックするメールを開いてください。"};
function lang_() {
  try { var L = Session.getActiveUserLocale() || ''; return /^es/i.test(L)?'es':/^vi/i.test(L)?'vi':/^zh/i.test(L)?'zh':/^(tl|fil)/i.test(L)?'tl':/^ko/i.test(L)?'ko':/^pt/i.test(L)?'pt':/^ru/i.test(L)?'ru':/^ar/i.test(L)?'ar':/^ht/i.test(L)?'ht':/^hi/i.test(L)?'hi':/^fr/i.test(L)?'fr':/^de/i.test(L)?'de':/^ja/i.test(L)?'ja':/^(id|in)([-_]|$)/i.test(L)?'id':/^it([-_]|$)/i.test(L)?'it':/^pl([-_]|$)/i.test(L)?'pl':'en'; } catch (e) { return 'en'; }
}
function linksFromHtml_(html) {
  var out = [], seen = {}, re = /href\s*=\s*["']([^"']+)["']/gi, m;
  while ((m = re.exec(html || '')) && out.length < 40) {
    var u = m[1].replace(/&amp;/g, '&');
    if (/^https?:\/\//i.test(u) && !seen[u]) { seen[u] = 1; out.push(u); }
  }
  return out;
}
// The top part of the original email, one entry per header, in order. Folded lines are joined.
function headers_(raw) {
  var top = String(raw || '').split(/\r?\n\r?\n/)[0].replace(/\r?\n[ \t]+/g, ' ');
  return top.split(/\r?\n/).map(function (l) { var i = l.indexOf(':'); return { n: l.slice(0, i).toLowerCase(), v: l.slice(i + 1).trim() }; });
}
function header_(hs, name) { for (var i = 0; i < hs.length; i++) if (hs[i].n === name) return hs[i].v; return ''; }
function address_(v) { var m = /<([^<>\s]+@[^<>\s]+)>\s*$/.exec(v || '') || /^\s*([^<>\s"]+@[^<>\s"]+)\s*$/.exec(v || ''); return m ? m[1].toLowerCase() : ''; }
// The From domain, only when Gmail's own check (DMARC) proved it. Gmail writes its result above anything the sender put
// in, so only the first one is read. Quoted text and comments can hold the sender's words and are dropped.
function provenDomain_(hs, from) {
  var v = header_(hs, 'authentication-results').replace(/"(?:[^"\\]|\\.)*"/g, '').replace(/\([^()]*\)/g, ' ');
  if (/["()]/.test(v)) return '';
  var parts = v.split(';').map(function (x) { return x.trim(); });
  if (parts[0] !== 'mx.google.com') return '';
  var d = parts.filter(function (x) { return /^dmarc\s*=/i.test(x); });
  var m = d.length === 1 && /^dmarc=pass\s+header\.from=([a-z0-9.-]+)$/i.exec(d[0]);
  var dom = address_(from).split('@')[1] || '';
  return m && m[1].toLowerCase() === dom ? dom : '';
}
// Gmail ignores dots and anything after a + in its own addresses.
function mailbox_(a) {
  var p = String(a).toLowerCase().split('@'), g = /^(gmail|googlemail)\.com$/.test(p[1]);
  return p[0].replace(/\+.*$/, '').replace(g ? /\./g : /$^/, '') + '@' + p[1];
}
// The reader's own address ("This email was sent to ...") says nothing about the sender, so the body is read without it.
function withoutReader_(s, me) {
  if (!me) return s || '';
  return String(s || '').replace(/[a-z0-9._%+-]+@(?:[a-z0-9-]+\.)+[a-z]{2,}/gi, function (a) { return mailbox_(a) === mailbox_(me) ? 'your address' : a; });
}
function textForCheck_(from, subject, plain, html) {
  var links = linksFromHtml_(html);
  var t = 'From: ' + (from || '') + '\nSubject: ' + (subject || '') + '\n\n' + (plain || '');
  if (links.length) t += '\n\nLinks in this email:\n' + links.join('\n');
  return t.slice(0, 30000);
}
function buildCard_(r, lang) {
  var T = TX[lang], L = LV[lang];
  var head = CardService.newCardHeader().setTitle(L[Math.max(0, r.level)]).setSubtitle(T.helper);
  var card = CardService.newCardBuilder().setHeader(head);
  var meter = ['○○○○', '●●○○', '●●●○', '●●●●'][Math.max(0, r.level)];
  if (r.level === 0) meter = '●○○○';
  var top = CardService.newCardSection().addWidget(CardService.newTextParagraph().setText('<b>' + meter + '</b>'));
  if (!r.signs.length) top.addWidget(CardService.newTextParagraph().setText(T.none));
  card.addSection(top);
  if (r.signs.length) {
    var s = CardService.newCardSection().setHeader(T.signs);
    r.signs.slice(0, 8).forEach(function (g, i) {
      s.addWidget(CardService.newDecoratedText().setTopLabel(String(i + 1)).setText('<b>' + esc_(g.t) + '</b>').setBottomLabel(g.y).setWrapText(true));
    });
    card.addSection(s);
  }
  var todo = CardService.newCardSection().setHeader(T.todo).addWidget(CardService.newTextParagraph().setText(esc_(T.steps).replace(/\n/g, '<br><br>')));
  todo.addWidget(CardService.newTextButton().setText(T.report).setOpenLink(CardService.newOpenLink().setUrl(lang === 'es' ? 'https://reportefraude.ftc.gov' : 'https://reportfraud.ftc.gov')));
  card.addSection(todo);
  return card.build();
}
function esc_(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function checkMessage_(from, subject, plain, html, lang, raw) {
  var hs = headers_(raw), me = address_(header_(hs, 'delivered-to'));
  var text = textForCheck_(from, withoutReader_(subject, me), withoutReader_(plain, me), html);
  var mail = { gov: /\.gov$/.test(provenDomain_(hs, from)) };
  var r;
  try { r = SC.check(text, lang, mail); } catch (e) { r = SC.check(text); }
  return r;
}
function onGmailMessage(e) {
  var lang = lang_();
  GmailApp.setCurrentMessageAccessToken(e.gmail.accessToken);
  var msg = GmailApp.getMessageById(e.gmail.messageId);
  var raw = '';
  try { raw = msg.getRawContent(); } catch (err) {} // without it nothing about the sender is taken as proven
  var r = checkMessage_(msg.getFrom(), msg.getSubject(), msg.getPlainBody(), msg.getBody(), lang, raw);
  return [buildCard_(r, lang)];
}
