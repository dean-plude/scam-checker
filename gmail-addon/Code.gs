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
function lang_() {
  try { var l = Session.getActiveUserLocale() || ''; return /^es/i.test(l) ? 'es' : 'en'; } catch (e) { return 'en'; }
}
function linksFromHtml_(html) {
  var out = [], seen = {}, re = /href\s*=\s*["']([^"']+)["']/gi, m;
  while ((m = re.exec(html || '')) && out.length < 40) {
    var u = m[1].replace(/&amp;/g, '&');
    if (/^https?:\/\//i.test(u) && !seen[u]) { seen[u] = 1; out.push(u); }
  }
  return out;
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
function checkMessage_(from, subject, plain, html, lang) {
  var text = textForCheck_(from, subject, plain, html);
  var r;
  try { r = SC.check(text, lang); } catch (e) { r = SC.check(text); }
  return r;
}
function onGmailMessage(e) {
  var lang = lang_();
  GmailApp.setCurrentMessageAccessToken(e.gmail.accessToken);
  var msg = GmailApp.getMessageById(e.gmail.messageId);
  var r = checkMessage_(msg.getFrom(), msg.getSubject(), msg.getPlainBody(), msg.getBody(), lang);
  return [buildCard_(r, lang)];
}
