const SC = (() => {
const R = (s) => new RegExp(s, 'gi');
const RULES = [
 {id:'safeacct',w:4,t:'It tells you to move your money to a “safe” account',y:'No real bank, agency or police officer ever asks you to move your money to protect it. This is always a scam.',re:[R("\\b(move|transfer|withdraw|put)\\b[^.!?\\n]{0,40}\\b(money|funds|savings|cash|balance)\\b[^.!?\\n]{0,40}\\b(safe|secure|protected|new|government|federal)( holding)? (account|wallet|location)|\\b(safe|secure|protected)( holding)? account\\b|\\bprotect your (money|funds|savings) by (moving|transferring|withdrawing)")]},
 {id:'ticket',w:3,t:'It says you owe a traffic ticket or DMV fine',y:'The FTC warns that texts about overdue tickets, DMV fines or license suspension are scams. Courts and DMVs don’t demand payment by text link. Check with your state’s DMV or court using a number you already know.',re:[R("\\b(overdue|unpaid|outstanding|past[- ]due|pending) (traffic |parking )?(ticket|citation|fine|violation)s?\\b|\\bdmv (violation|database|final notice|notice)\\b|\\bdriving privileges\\b|\\bcitation notice\\b|\\b(vehicle|car) (was )?cited for\\b|\\btraffic (hearing|violation|ticket) notice\\b|\\b(parking|traffic|toll) fine\\b|\\b(missed|failed to (appear for|report for)) (jury duty|a court date|your court date)\\b|\\bfailure to appear\\b|\\b\\d{1,2}% service fee\\b")]},
 {id:'upgrade',w:3,t:'It says a payment is stuck until you upgrade or pay a fee',y:'Fake “payment app” emails claim money is on hold until you upgrade to a business account or refund a buyer. Zelle, Venmo and Cash App don’t work this way. Check your balance in the real app.',re:[R("\\b(upgrade|switch) (your account )?(to|your) (a )?(business|premium|merchant) account\\b|\\b(be )?upgraded (to|into) (a )?(business|premium|merchant) account\\b|\\b(business|premium|merchant) account (upgrade|fee)\\b|\\b(on hold|pending|limited) (due to|until)[^.!?\\n]{0,40}\\b(account limit|upgrade|business account|verification)\\b|\\baccount limit\\b|\\brefund the buyer\\b")]},
 {id:'buyer',w:2,t:'It has signs of a fake buyer',y:'Fake buyers offer more than you asked, can’t meet in person, send someone else to pick up, or ask for a code to “prove you’re real”. Meet in person and take cash, or use the site’s own checkout.',re:[R("\\b(my|a) (brother|cousin|wife|husband|son|daughter|mover|shipper|courier|assistant|agent) (will|can|is going to) (come|pick|collect|get)\\b|\\b(pay|give) you (more|extra) (than|for)\\b|\\bprove (you'?re|you are) (a )?real\\b|\\bmake sure you'?re (not a scam|real|legit)\\b")]},
 {id:'taxref',w:3,t:'It says you have a tax refund waiting',y:'The IRS and state tax offices don’t text or email links to claim refunds. Check your refund on irs.gov or your state’s tax site by typing it yourself.',re:[R("\\b(tax|irs|federal|state) refund\\b[^.!?\\n]{0,40}\\b(pending|available|ready|approved|waiting|claim|unclaimed|processed|eligible)\\b|\\b(claim|receive) your (tax )?refund\\b")]},
 {id:'points',w:2,t:'It says your reward points are about to expire',y:'Texts about expiring reward points with a link are a common phishing trick. Check your points in your bank’s or store’s own app.',re:[R("\\b(reward|rewards|loyalty|bonus|credit card|membership) points?\\b[^.!?\\n]{0,40}\\bexpir\\w*|\\bpoints (are |will )?(about to )?expir\\w*|\\bredeem (them|your points|now) before\\b")]},
 {id:'loan',w:2,t:'It says you’re approved for a loan you didn’t apply for',y:'Unexpected loan approvals often lead to an “upfront fee”. Real lenders don’t charge a fee before giving you a loan.',re:[R("\\b(your )?loan (application )?(has been|is|was) (approved|pre-?approved)\\b|\\bpre-?approved for (a |an )?(\\$[\\d,]+|loan|personal loan)\\b|\\bguaranteed (loan|approval)\\b|\\bno credit check\\b")]},
 {id:'utility',w:2,t:'It says your power, water or gas will be shut off',y:'Utility companies send written notices first and don’t demand instant payment by gift card, app or link. Call the number on your bill.',re:[R("\\b(power|electric|electricity|water|gas|service|utilities) (will be|is being|is scheduled to be|is going to be) (shut off|disconnected|cut off|turned off)\\b|\\bdisconnection notice\\b|\\b(disconnection|shut-?off|cut-?off) (is )?(scheduled|set|planned) (in|for|within)\\b|\\b(shut ?off|disconnect\\w*) (in|within) (\\d+|one|two|thirty|30|60) ?(minutes|mins|hours)\\b")]},
 {id:'medicare',w:2,t:'It’s about Medicare or free medical items',y:'Medicare won’t call, text or email to ask for your number or offer free gear or tests. Call 1-800-MEDICARE or check medicare.gov yourself.',re:[R("\\bnew (\\d{4} )?(plastic )?medicare card\\b|\\b(verify|confirm|need|give me|read me) (your )?medicare (number|id|card)\\b|\\bmedicare card with (a |the )?chip\\b|\\bmedicare (benefits?|card|number|plan)\\b[^.!?\\n]{0,40}\\b(verify|confirm|update|activate|expir\\w*|suspend\\w*)\\b|\\bfree (back brace|knee brace|genetic test|dna test|cancer screening|test kits?|medical alert)\\b")]},
 {id:'boss',w:2,t:'It’s an odd favor request, maybe from a “boss” or friend',y:'Scammers pose as a boss, pastor or friend who is “in a meeting” and needs a quick favor, usually gift cards. Call them on their known number to check.',re:[R("\\b(are you|r u) (available|free|around|at your desk)( right now| now)?\\s*\\?|\\b(i'?m|i am) (in a meeting|tied up|in meetings)[^.!?\\n]{0,60}\\b(favor|favour|gift|errand|purchase|card)s?\\b|\\b(quick|small|urgent) (favor|favour|errand)\\b")]},
 {id:'notmine',w:2,t:'It says you were charged for something you didn’t buy',y:'Fake invoices and receipts want you to panic and call their “support” number. Check your account in the real app or website instead.',re:[R("\\bif you (did ?n'?t|did not|do not|don'?t) (make|authori[sz]e|place|order|recogni[sz]e|initiate)\\b|\\bnot (authori[sz]ed|made|placed) by you\\b|\\bwas this you\\s*\\?|\\bif (this|it) (was ?n'?t|was not|is not|isn'?t) you\\b|\\b(did ?n'?t|did not) (authori[sz]e|order|make|request) (this|it)?\\s*\\?")]},
 {id:'qr',w:1,t:'It asks you to scan a QR code',y:'A QR code is a hidden link. Scammers put fake ones on parking meters and in messages. Type the website yourself instead.',re:[R("\\b(scan|use) (the |this |our |my |attached |below )?qr( code)?\\b|\\bqr code (below|attached|to pay)\\b")]},
 {id:'newnum',w:1,t:'It’s from a new number saying it’s someone you know',y:'Before you reply or send anything, check with the person on the number you already have.',re:[R("\\b(this is my new number|my new (phone )?number|got a new (phone )?number|texting (you )?from a new number)\\b")]},
 {id:'rental',w:3,t:'The landlord can’t show the home in person',y:'Fake rental listings use a real home’s photos. The “owner” is always away and asks for a deposit before you see inside. Only pay after you’ve been inside and checked who owns it.',re:[R("\\b((can'?t|cannot|unable to) (show|meet)[^.!?\\n]{0,25}\\b(it|the (house|home|apartment|property|place|unit))|drive by and (look|see)|look (in|through) the windows|(mail|ship|send) (you )?the keys|keys (will be )?(mailed|shipped|sent)|(out of (state|the country|town)|overseas|abroad) for (missionary|mission|work|military|ministry))\\b")]},
 {id:'pet',w:3,t:'It sells a pet you can’t see in person',y:'Puppy scams use stolen photos, then add “shipping”, “crate” or “insurance” fees. See the animal in person, or use a video call, before you pay anything.',re:[R("\\b(pet (airline|delivery|shipping|transport|courier|nanny)|(crate|shipping|transport|delivery|pet insurance|vaccination) fee for (the|your) (puppy|pup|kitten|dog|cat)|(puppy|pup|kitten|dog|cat)[^.!?\\n]{0,60}\\b(delivery|shipping|ship(ped)?) (by|via|through) (air|airline|plane)|(akc|ckc)[- ]registered[^.!?\\n]{0,80}\\b(zelle|cash ?app|apple pay|venmo|gift card))\\b")]},
 {id:'onlypay',w:2,t:'It only takes payment that can’t be undone',y:'Honest sellers take normal payments with buyer protection. “Zelle, Cash App or gift cards only” from a stranger is a common sign of a fake sale.',re:[R("\\b(we |i )?(only|just) (accept|take|do)( payment (by|through|with|via))? (zelle|cash ?app|venmo|apple pay|gift cards?|bitcoin|crypto|paypal friends)|(zelle|cash ?app|venmo|apple pay)( or (zelle|cash ?app|venmo|apple pay|paypal))* only\\b|\\bpaypal (friends|f&f|friends (and|&) family)\\b|\\bsend (the )?payment (on|through|via|with) (zelle|cash ?app|venmo|paypal)")]},
 {id:'fee',w:2,t:'It asks for a fee before you get something',y:'Paying a fee to receive a prize, grant, loan, job or refund is the scam itself. Real ones never charge to collect.',re:[R("\\b(one[- ]time|small|upfront|up-front|processing|enrollment|activation|release|clearance|unlock|consultation|registration) fee\\b[^.!?\\n]{0,40}\\b(\\$|to (claim|receive|release|unlock|get|start|process|enroll))|\\b(pay|send)\\b[^.!?\\n]{0,30}\\bfee\\b[^.!?\\n]{0,20}\\bto (claim|receive|release|unlock|get)\\b|\\b(consultation|processing|enrollment|release) fee (of )?\\$\\d|\\$[\\d,]+(\\.\\d\\d)? (\\w+ )?(clearance|release|customs|activation|unlock|processing|transfer) fee\\b|\\b(release|clearance|activation|unlock|processing) fee (is )?(required|needed|due)\\b")]},
 {id:'invoice',w:0,t:'It’s a surprise bill or renewal with a phone number',y:'Fake invoices from “Norton”, “Geek Squad”, “PayPal” or “Amazon” want you to call for a refund. The person who answers will try to get into your computer or bank. Check your account on the real website instead.',re:[R("\\b(auto[- ]?renew(al|ed)?|subscription|renewal|membership|invoice|order)\\b(?:[^.!?\\n]|\\.\\d){0,60}\\b(processed|charged|debited|renewed|billed|completed)\\b|\\b(geek squad|norton|mcafee|lifelock|avast)\\b[^.!?\\n]{0,40}\\b(renew\\w*|invoice|subscription|charged)\\b")]},
 {id:'payroll',w:3,t:'It asks you to change direct deposit or payroll details',y:'Criminals send fake “HR” or “payroll” emails to steal paychecks. Check with HR in person or by a number you already know before changing anything.',re:[R("\\b(update|change|re-?confirm|confirm|verify|re-?enter)\\b[^.!?\\n]{0,40}\\b(direct deposit|payroll|bank (account )?(info|information|details))\\b|\\bnew payroll portal\\b")]},
 {id:'charity',w:2,t:'It asks for donations through a payment app',y:'Real charities have their own website and give receipts. Disaster appeals that ask for Cash App, Zelle, gift cards or crypto are a common scam. Give through a charity you already know.',re:[R("\\b(donate|donation|give|help)\\b[^.!?\\n]{0,60}\\b(cash ?app|zelle|venmo|gift cards?|bitcoin|crypto)\\b|\\b(donate|donation)s?\\b[^.!?\\n]{0,60}(?<![\\w$])\\$[A-Za-z][A-Za-z0-9]{3,}\\b")]},
 {id:'remote',w:4,t:'It wants you to install a remote access app',y:'Apps like AnyDesk or TeamViewer let a stranger control your computer and bank accounts. Real support teams don’t contact you out of the blue and ask for this.',re:[R("\\b(anydesk|teamviewer|ultraviewer|logmein|screenconnect|quick ?assist|remote (access|desktop|control) (app|software|session|tool)|let (me|us|our (technician|agent)) (access|connect to|into) your (computer|device|screen|pc))\\b")]},
 {id:'sext',w:4,t:'It claims to have embarrassing video of you',y:'These blackmail emails go out to millions of people. They almost never have anything. Don’t reply and don’t pay.',re:[R("\\b(recorded (you|a video of you)|i (have|got|made) (a )?(video|recording|footage) of you|your (webcam|camera) (was|has been) (hacked|accessed|turned on)|while you (were )?(watching|visiting) adult|adult (sites?|websites?|videos?) .{0,40}(video|recorded|webcam)|(send|share|release|leak|post) (it|the video|the recording|this|them|the pics|the pictures|the screenshots?) to (all )?(of )?(your|ur) (contacts|friends|family|followers)|screenshots? of (our|the|your) (video|cam|facetime) (call|chat)|(post|send) (it|this|them) to (all )?(your|ur) (followers|friends|family))\\b")]},
 {id:'crypto',w:4,t:'It asks for cryptocurrency or a Bitcoin machine',y:'Only scammers ask you to pay with crypto or feed cash into a Bitcoin ATM. Once it’s sent, it’s gone.',re:[R("\\b(send|pay|deposit|transfer|buy|convert|move)\\b[^.!?\\n]{0,40}\\b(bitcoin|btc|crypto\\w*|usdt|tether|ethereum)\\b|\\b(bitcoin|btc|crypto) (atm|machine|kiosk)s?\\b|\\bwallet address\\b|\\b(seed|recovery|secret recovery|12[- ]word|24[- ]word) phrase\\b|\\bconnect (your )?wallet\\b|\\bairdrop\\b|\\bclaim (your )?(free )?tokens\\b|\\bapprove the transaction\\b")]},
 {id:'gift',w:4,t:'It asks you to pay with gift cards',y:'No real business, bank or government office takes payment in gift cards. Anyone asking for gift card numbers is a scammer.',re:[R("\\b(buy|purchase|pick up|send|pay(ment)?|paid|read|text|scratch)\\b[^.!?\\n]{0,40}\\b(gift|prepaid|prepaid debit|reloadable) ?cards?\\b|\\bgift ?cards?\\b[^.!?\\n]{0,40}\\b(numbers?|codes?|pins?|backs?|photos?|pictures?)\\b|\\b(itunes|google play|steam|razer gold|vanilla|apple) cards?\\b")]},
 {id:'secret',w:3,t:'It asks for private information',y:'Real banks and companies don’t ask for your password, PIN, Social Security number or the codes they text you. Anyone who asks for a code is trying to get into your account.',re:[R("\\b(send|give|tell|read|share|reply with|text (me|us|back)|provide|enter|confirm|verify|forward|what('?s| is)|need)\\b[^.!?\\n]{0,50}\\b(password|passcode|pin\\b|pin number|social security( number)?|ssn|one[- ]time (code|password|passcode|pin)|verification code|security code|(\\d|six|6)[- ]digit code|(the )?code (we|i|that was|you) (just )?(sent|received|got|get)|card number|cvv|cvc|expiration date|bank account( number| details)?|routing number|log ?in (details|info\\w*|credentials)|sign[- ]in (details|info\\w*)|mother'?s maiden)"),R("\\b(sending|sent|send|texting|texted|text) (you )?(a|the) (\\d[- ]digit |verification |google )?code\\b[^.!?\\n]{0,60}\\b(send|text|tell|read|give|forward)\\b (it|the code|that code|me|back)")],neg:true},
 {id:'wire',w:3,t:'It asks you to wire money or send cash',y:'Wired money and cash sent by courier or mail are almost impossible to get back. Scammers ask for them for that reason.',re:[R("\\b(wire (transfer|the money|money|funds|it)|western union|moneygram|(send|mail) cash (by|through|in the|via) (mail|courier|overnight|fedex|ups)|mail (the )?cash|cash (in|by|through) (the )?(mail|courier)|courier (will|to|can) (pick|collect)|overnight (the )?cash|(withdraw|take out) (the )?cash)\\b")]},
 {id:'threat',w:3,t:'It threatens you',y:'Talk of arrest, lawsuits or shutting off your account is meant to scare you into acting fast. Police and government agencies don’t threaten people by text, email or phone.',re:[R("\\b(arrest(ed)?|warrant|legal action|lawsuit|prosecut\\w*|court (date|summons)|deport(?!aci)\\w*|criminal (charges|investigation|case)|(account|card|service|license|licence|registration|number|benefits) (has been|will be|is|may be) (suspended|locked|closed|frozen|disabled|blocked|terminated|deactivated|revoked)|(suspend|lock|close|freeze|block|revoke)(ed)? your (account|card|license|licence|registration|benefits|service))\\b")]},
 {id:'delivery',w:3,t:'It says there’s a problem with a package',y:'Fake delivery texts are one of the most common scams. Carriers don’t text a link to pay a fee or fix your address. Check tracking in the carrier’s own app or website.',re:[R("\\b(package|parcel|shipment|delivery|item)\\b[^.!?\\n]{0,40}\\b(could ?n[o']t|can ?n[o']t|cannot|unable to|was not|failed|on hold|is held|been held|pending|suspended|be returned|returned to sender)\\b|\\bre-?deliver(y|ed)?\\b|\\b(incomplete|invalid|incorrect|missing|wrong) (shipping |delivery |street )?(address|house number|zip ?code)\\b|\\bupdate (your )?(shipping|delivery) (address|info\\w*|details)\\b|\\b(redelivery|delivery|shipping|customs|storage|handling) fee\\b")]},
 {id:'toll',w:3,t:'It says you owe an unpaid toll',y:'The FTC warns these toll texts are almost always scams. Check your toll account by typing your toll agency’s website yourself.',re:[R("\\b(unpaid|outstanding|overdue|pending|past[- ]due|owed) tolls?\\b|\\btolls? (balance|bill|charges?|fees?|violations?|notice|due|payment|invoice)\\b|\\btoll (road )?(services?|authority) (notice|alert)")]},
 {id:'prize',w:3,t:'It says you won something',y:'If you didn’t enter, you didn’t win. Real prizes never ask you to pay a fee or share bank details to collect.',re:[R("\\b(you('ve| have)? (won|been selected|been chosen)|you('re| are) (our|a|the) (lucky )?winner|claim (your|the) (prize|reward|gift|winnings|funds|money|cash)|(free|complimentary) (gift|iphone|ipad|cruise|vacation|trip|gift card)|lottery|sweepstakes|jackpot|cash prize|unclaimed (funds|money|prize|inheritance|package)|inheritance|next of kin|(name|number) (is|was) (also )?on the (list|winners)|list of winners)\\b")]},
 {id:'family',w:3,t:'It says it’s family with a new number or in trouble',y:'Scammers pretend to be a grandchild or other relative in a crisis. Call the person on the number you already have, or call another relative, before you send anything.',re:[R("\\b(lost my phone|(broke|dropped|smashed|cracked) my phone|it'?s me,? (your )?(grandson|granddaughter|son|daughter|nephew|niece)|(grandma|grandpa|granny|nana|papa|mom|mum|dad)[,!]? (it'?s|this is) me|i'?m in (jail|trouble|the hospital|a bad situation)|need (bail|money for bail)|(been|was|got) (in a car accident|arrested))\\b")]},
 {id:'invest',w:3,t:'It promises easy investment money',y:'Guaranteed or very high returns are the mark of investment scams, the costliest kind. Real investments never promise you can’t lose.',re:[R("\\b(guaranteed (returns?|profits?|income|gains)|double (your|the) (money|investment)|risk[- ]free (investment|returns?|profits?)|investment (opportunity|platform|plan|mentor)|trading (platform|app|signals?|group|mentor)|crypto (trading|investment|mentor|platform|opportunity)|\\d+(\\.\\d+)?\\s?% (daily|weekly|monthly|per (day|week|month))( (return|profit|interest))?|passive income|financial freedom|forex|(crypto|bitcoin) arbitrage|arbitrage trading|liquidity mining|mining pool|crypto investor|(i'?m|i am) (a|an) (crypto |bitcoin |forex |gold )?(investor|trader))\\b")]},
 {id:'job',w:3,t:'It offers easy money for simple work',y:'Job offers you didn’t apply for, paying a lot for liking videos or rating products, are task scams. They end with you paying to “unlock” your earnings. Never pay to get paid.',re:[R("\\b(work from home|remote (job|position|opportunity)|part[- ]time (job|work|position)|flexible hours|no experience (needed|required|necessary)|earn (up to )?\\$?\\d[\\d,]*\\+? ?(\\/|per|a|each) ?(day|hour|hr|week|task)|daily (pay|income|earnings)|(simple|easy|online) tasks|(like|rate|review|boost|optimi[sz]e) (videos|products|apps|data|hotels)|commission (per|for each|on each)|unlock (your )?withdrawals?|recharge your account|combo (order|task)|negative balance|set of tasks|task (balance|commission))\\b")]},
 {id:'recovery',w:3,t:'It offers to recover lost money',y:'People who lost money to a scam are often targeted again by fake “recovery” services. Real agencies don’t charge to get your money back.',re:[R("\\b(recover (your )?(lost |stolen )?(funds|money|crypto|investment)|fund recovery|asset recovery|scam victims? (compensation|fund|refund)|blockchain (investigators?|forensics?)|(trace|return|retrieve)[^.!?\\n]{0,20}\\b(your )?(lost |stolen )?(funds|money|crypto)|lost money (to|in) (a |an )?(crypto |investment |online )?(scam|fraud))\\b")]},
 {id:'overpay',w:3,t:'It says you were overpaid and should send money back',y:'In overpayment scams the first payment bounces later, and the money you sent back is yours. Wait for your bank to clear anything before returning money.',re:[R("\\b(overpaid|(sent|paid|transferred) (you )?too much|send (back|me) the (difference|extra|rest)|refund the (difference|extra|overpayment)|(check|cheque) for more than|(check|cheque)[^.!?\\n]{0,80}\\b(instead of|more than) \\$|(zelle|send|venmo|wire|cash ?app|transfer)( me)? the (extra|difference|rest|remaining)|(accidentally|mistakenly|by mistake|by accident) (sent|paid|transferred|venmoed|zelled)|sent (it|you|that|the money) (to you )?by (mistake|accident))\\b")]},
 {id:'tech',w:3,t:'It says your device is infected or you were charged',y:'Fake virus warnings and fake renewal bills try to get you to call “support”. Microsoft, Apple and stores don’t contact you to fix your computer.',re:[R("\\b(virus(es)? (detected|found)|(computer|device|pc|phone|mac|system) (has been|is|was|may be) (infected|hacked|compromised|locked|at risk)|(call|contact) (microsoft|apple|windows|geek squad|norton|mcafee) (support|help|security|team)|tech(nical)? support|refund department|(cancel|dispute) (this|the) (order|subscription|charge|renewal)[^.!?\\n]{0,20}(call|contact))\\b")]},
 {id:'p2p',w:2,t:'It asks you to pay through a payment app',y:'Payments by Zelle, Cash App or Venmo work like cash and are hard to undo. Only use them with people you know well.',re:[R("\\b(send|pay|transfer)\\b[^.!?\\n]{0,40}\\b(zelle|cash ?app|venmo|paypal friends)\\b")]},
 {id:'fraud',w:2,t:'It’s a “suspicious charge” alert',y:'Real banks send these too, which is why scammers copy them. Don’t use any number or link in the message. Call the number on the back of your card.',re:[R("\\b(suspicious (activity|charge|transaction|purchase|log ?in|sign[- ]in|attempt)|unusual (activity|sign[- ]in|log ?in)|unauthori[sz]ed (charge|purchase|transaction|access|log ?in|payment)|did you (make|authori[sz]e|attempt|approve) (a|this|the)|pending (withdrawal|transfer|charge|payment) of)\\b")]},
 {id:'verify',w:2,t:'It asks you to “verify” or “update” your account',y:'Phishing messages ask you to confirm details through their link. Open the company’s app or type its website yourself instead.',re:[R("\\b(verify|confirm|update|validate|unlock|reactivate|restore)\\b (your )?(identity|account|billing|payment (details|info\\w*|method)|card (details|info\\w*)|personal (details|info\\w*)|bank (details|info\\w*)|information|details)\\b")]},
 {id:'secrecy',w:2,t:'It tells you to keep it secret',y:'Scammers tell you not to talk to family or your bank, because they would spot the scam. Talk to someone you trust first.',re:[R("\\b((don'?t|do not|please don'?t|never) (tell|mention (this|it) to|inform|call|contact) (anyone|anybody|mom|mum|dad|your (bank|family|kids|children|husband|wife|son|daughter))|(don'?t|do not) discuss (this|it) with|(don'?t|do not) share (this|it) with (the )?(bank|branch|teller|your (bank|family|kids|children|husband|wife))|keep (this|it) (between us|a secret|secret|confidential|quiet)|gag order)\\b")]},
 {id:'relief',w:2,t:'It offers government money or debt relief',y:'Government agencies don’t text or call to give out grants, and never charge a fee to receive one.',re:[R("\\b(relief (check|payment|funds|program)|stimulus (check|payment)|(government|federal|cash|community|federal community|federal economic|economic relief) grant|(never|doesn'?t|does not|won'?t) (needs? to|have to) be (repaid|paid back)|relief fund|grant (money|program)|(didn'?t|don'?t|never) (have|need) to (pay|repay) (it )?back|you (qualify|are eligible|have been approved|were approved) for (a |an )?(grant|loan|relief|payment|refund|forgiveness|\\$)|(student )?loan forgiveness|eligible for (complete |full |total )?(loan )?forgiveness|debt (relief|forgiveness))\\b")]},
 {id:'romance',w:2,t:'It has signs of a romance scam',y:'Scammers posing as soldiers, doctors or workers overseas build trust, avoid video calls, then need money for fees or travel.',re:[R("\\b((deployed|stationed) (overseas|in)|oil rig|offshore (rig|platform)|peacekeeping|un mission|(customs|clearance|shipping) fee for (the|my|your) (package|gift|parcel|box)|can'?t (video ?call|meet in person|meet you yet)|army general|military doctor|customs (is )?(holding|has|seized|is keeping)|(gold|diamonds?|cash|funds) and (documents|papers)|contract payment)\\b")]},
 {id:'official',w:3,t:'It claims to be the police, an embassy or a government office',y:'Scammers pose as police, consulates and government agencies, often saying your ID, passport or bank account is tied to a crime. Real officials don’t call or text to demand money or private details. Hang up and look up the office’s number yourself.',re:[]},
 {id:'urgent',w:1,t:'It rushes you',y:'Scammers push you to act fast so you don’t stop and check. Real companies give you time.',re:[R("\\b(urgent(ly)?|immediately|right away|act now|asap|final (notice|warning|reminder)|last (chance|warning|notice)|within (\\d+|twenty[- ]four) ?(hours|hrs|h|minutes|mins)|(today|tonight) only|expires? (today|soon|tonight)|before midnight|time[- ]sensitive|as soon as possible|respond (now|today)|avoid (a |any )?(late fees?|penalt(y|ies)|suspension|additional (fees|charges)|being (charged|fined)))\\b")]},
 {id:'app',w:1,t:'It wants to move the chat to another app',y:'Moving to WhatsApp or Telegram gets you away from the platform that could warn you or block the scammer.',re:[R("\\b(whatsapp|telegram|wechat|signal app)\\b")]},
 {id:'stranger',w:1,t:'It’s a friendly message from a stranger',y:'Some scams start with a “wrong number” or a surprise hello, turn into friendship, then into an investment pitch. It’s safest not to reply.',re:[R("\\b(sorry,? (wrong number|i (think i )?(have|got) the wrong)|is this (still )?[a-z]+'?s? (number|phone)|^\\s*(hi|hello|hey),? is this [a-z]+\\s*\\?|long time no see|do you remember me|nice to (e-)?meet you)")]},
 {id:'generic',w:1,t:'It doesn’t use your name',y:'“Dear customer” messages go out to thousands at once. Companies you do business with usually know your name.',re:[R("\\b(dear (customer|user|client|member|account holder|valued (customer|member|client|user)|sir|madam|sir\\/madam|beneficiary)|valued customer)\\b")]},
 {id:'click',w:1,t:'It pushes you to tap a link',y:'Don’t tap. Go to the company’s app or type its website yourself.',re:[R("\\b(click|tap|follow|visit|open|use) (on )?(the |this |that |our |below |secure )?(link|here|button|url|website below)\\b")]},
 {id:'call',w:1,t:'It asks you to call a number in the message',y:'Scammers put their own number in the message. Look the number up yourself from a statement, your card or the official website.',re:[R("\\b(call|contact|dial|ring)\\b[^.!?\\n]{0,40}(\\+?1[\\s.-]?)?\\(?\\d{3}\\)?[\\s.-]?\\d{3}[\\s.-]?\\d{4}\\b|\\b(call|contact) (us|the number|this number|our (support|fraud|security|billing) (team|department|line))\\b")]},
];
// Spanish patterns. They run on an accent-folded copy of the text (á→a, ñ→n, same length),
// so write them without accents and they match both spellings.
const E = (s) => { const r = new RegExp(s, 'gi'); r.es = true; return r; };
const ESRE = {
 safeacct:["\\b(transferir|transfiera|mover|mueva|pasar|pase|retirar|retire|depositar|deposite|poner|ponga)\\b[^.!?\\n]{0,40}\\b(dinero|fondos|ahorros|efectivo|saldo)\\b[^.!?\\n]{0,40}\\bcuenta (segura|protegida|nueva|del gobierno|federal)\\b|\\b(a|en) (una|la|esta) cuenta (segura|protegida)\\b|\\bproteger (su|tu) (dinero|saldo|ahorros) (moviendolo|transfiriendolo|retirandolo)"],
 ticket:["\\bmultas? (de transito|de trafico|de estacionamiento|pendientes?|sin pagar|vencidas?|atrasadas?)\\b|\\binfraccion(es)? (de transito|pendientes?|sin pagar|vencidas?)\\b|\\b(multa|infraccion)\\b[^.!?\\n]{0,30}\\b(sin pagar|pendiente|vencida)\\b|\\baviso (final|ultimo) del dmv\\b|\\bdmv\\b[^.!?\\n]{0,30}\\b(aviso final|multa|infraccion)|\\bprivilegios de (conducir|manejo|manejar)\\b|\\bno se presento (a|en) (la corte|el tribunal|su cita)|\\b\\d{1,2}% de (cargo|recargo) por servicio\\b"],
 upgrade:["\\b(actuali[cz]\\w*|cambi\\w*|pase|pases|pasar) (su |tu )?(cuenta )?a (una )?cuenta (comercial|de negocios|empresarial|premium)\\b|\\b(reembolse|reembolsar|devuelva|devolver)(le)? (el dinero )?al comprador\\b"],
 buyer:["\\bmi (hermano|primo|prima|esposa|esposo|hijo|hija|transportista|chofer|asistente|agente|mudanza) (va a|puede|pasara a|vendra a|ira a) (pasar|recoger|buscar|venir)\\b|\\b(le|te) (pago|pagare|doy|dare) (mas|extra) de lo que\\b|\\b(saber|asegurarme|comprobar|verificar|confirmar) (de )?que (usted |tu )?(es|eres) (real|de verdad|una persona real)\\b"],
 taxref:["\\breembolso (de impuestos|del irs|federal|estatal)\\b[^.!?\\n]{0,40}\\b(pendiente|disponible|listo|aprobado|esperando|reclam\\w*|procesado|sin reclamar)|\\breclam(e|a|ar) (su|tu) reembolso\\b"],
 points:["\\b(sus|tus) puntos( de (recompensa|lealtad|bonificacion))?\\b[^.!?\\n]{0,30}\\b(vencen|venceran|expiran|expiraran|caducan|caducaran|por vencer|a punto de vencer)\\b|\\bcanje(e|a|ar) (sus|tus) puntos antes\\b"],
 loan:["\\b(su |tu )?prestamo (ha sido|fue|esta) (aprobado|preaprobado|pre-aprobado)\\b|\\bpre-?aprobado para un prestamo\\b|\\bprestamo garantizado\\b|\\bsin (revision|verificacion|chequeo|consulta) de credito\\b"],
 utility:["\\b(servicio|luz|electricidad|agua|gas)\\b[^.!?\\n]{0,25}\\b(sera|va a ser|seran|van a ser) (cortad[oa]s?|suspendid[oa]s?|desconectad[oa]s?)\\b|\\baviso de (corte|desconexion)\\b|\\b(corte|desconexion) (programad[oa]|en \\d+ (minutos|horas))"],
 medicare:["\\bnueva tarjeta de medicare\\b|\\b(confirme|verifique|necesito|denos|deme|confirmar|verificar|diganos) (su |tu )?numero de medicare\\b|\\b(tarjeta|beneficios|numero|plan) de medicare\\b[^.!?\\n]{0,40}\\b(verific\\w*|confirm\\w*|actualic\\w*|activ\\w*|vence\\w*|suspend\\w*)|\\b(rodillera|faja para la espalda|prueba genetica|prueba de adn|kits? de pruebas|alerta medica) gratis\\b"],
 boss:["\\b(esta|estas) (disponible|libre|en su escritorio)( ahora| ahorita)?\\s*\\?|\\bestoy en (una )?reunion\\b[^.!?\\n]{0,60}\\b(favor|tarjetas?|compra|regalo)|\\b(un )?favor (rapido|urgente|pequeno|rapidito)\\b"],
 notmine:["\\bsi (usted )?no (lo |la )?(reconoce|autorizo|hizo|realizo|solicito|ordeno)\\b|\\bno (fue|lo hizo|la hizo) usted\\b|\\bfue usted\\s*\\?|\\bsi no fue usted\\b"],
 qr:["\\b(escanee|escanea|escanear|use|usa) (el |este |nuestro )?(codigo )?qr\\b|\\bcodigo qr (de abajo|adjunto|para pagar)\\b"],
 newnum:["\\b(este es mi (numero nuevo|nuevo numero)|mi (numero nuevo|nuevo numero)|cambie de numero|tengo (un )?(numero nuevo|nuevo numero)|(te|le) escribo (desde|de) (un|otro) numero)\\b"],
 rental:["\\b(no (puedo|podemos|puede) (mostrar|ensenar)(le|te|la|lo)? (la casa|el apartamento|el departamento|la propiedad|el lugar)?|(le|te) (envio|enviare|mando|mandare|enviaremos|mandaremos) las llaves|(estoy|estamos) fuera del (pais|estado)[^.!?\\n]{0,20}\\b(mision|trabajo|ejercito|ministerio)|pase por fuera y (vea|mire))\\b"],
 pet:["\\b(envio|transporte|jaula|seguro|vacunas?) (del|para el|para la|de la) (cachorro|cachorrito|perrito|gatito|mascota)\\b[^.!?\\n]{0,40}(\\$|zelle|cash ?app|tarjetas? de regalo)|\\b(cachorro|cachorrito|perrito|gatito)\\b[^.!?\\n]{0,60}\\b(por avion|por aerolinea|en avion)\\b"],
 onlypay:["\\b(solo|solamente|unicamente|nada mas) (acepto|aceptamos|recibo|recibimos|tomo|tomamos)( pagos?)?( por| con| en| de)? (zelle|cash ?app|venmo|apple pay|tarjetas? de regalo|bitcoin|cripto\\w*)|\\b(zelle|cash ?app|venmo)( o (zelle|cash ?app|venmo))* (solamente|nada mas|unicamente)\\b|\\bpaypal (amigos|amigos y familia)\\b"],
 fee:["\\b(tarifa|cargo|cuota|pago) (unic[oa] |pequen[oa] )?(de )?(procesamiento|activacion|liberacion|desbloqueo|inscripcion|registro|tramite|aduana|transferencia)\\b[^.!?\\n]{0,40}(\\$|para (reclamar|recibir|liberar|cobrar|obtener|desbloquear))|\\b(pague|pagar|envie|enviar|mande|mandar)\\b[^.!?\\n]{0,30}\\b(tarifa|cuota|cargo)\\b[^.!?\\n]{0,30}\\bpara (reclamar|recibir|liberar|cobrar|obtener|desbloquear)|\\b(tarifa|cuota|cargo) de (procesamiento|activacion|liberacion|desbloqueo|aduana) de \\$\\d|\\$\\d[\\d,.]* (de|en) gastos de (tramite|envio|procesamiento|liberacion)\\b"],
 invoice:["\\b(renovacion|suscripcion|membresia|factura|pedido|orden)\\b[^.!?\\n]{0,60}\\b(procesad[oa]|cobrad[oa]|renovad[oa]|cargad[oa]|debitad[oa]|completad[oa])\\b|\\bse (realizo|proceso|cobro|renovo|cargo|debito) (un|una|su|el|la) (pedido|orden|cargo|pago|suscripcion|renovacion|compra)\\b"],
 payroll:["\\b(actualice|actualizar|actualiza|cambie|cambiar|cambia|confirme|confirmar|verifique|verificar|vuelva a ingresar)\\b[^.!?\\n]{0,40}\\b(deposito directo|nomina|datos bancarios|informacion bancaria|cuenta de deposito)\\b|\\bnuevo portal de nomina\\b"],
 charity:["\\b(done|donar|dona|donacion|donaciones|ayude|ayudar|ayuda)\\b[^.!?\\n]{0,60}\\b(cash ?app|zelle|venmo|tarjetas? de regalo|bitcoin|cripto\\w*)\\b|\\b(done|donar|donacion|donaciones)\\b[^.!?\\n]{0,60}(?<![\\w$])\\$[A-Za-z][A-Za-z0-9]{3,}\\b"],
 remote:["\\b(acceso remoto|control remoto|asistencia remota|conectarnos a su (computadora|equipo|pantalla|dispositivo)|(dejenos|deje que nuestro tecnico|permita que nuestro tecnico) (entre|entrar|acceda|acceder|se conecte|conectarse))\\b"],
 sext:["\\b(lo|la|te) (grabe|grabamos)\\b|\\btengo (un )?video (de usted|tuyo|suyo)\\b|\\bhacke(e|amos)? (su|tu) (camara|computadora|dispositivo|celular)\\b|\\bsitios (para|de) adultos\\b|\\b(enviare|mandare|compartire|publicare|enviaremos|mandaremos)\\b[^.!?\\n]{0,30}\\b(a )?(todos )?(sus|tus) (contactos|amigos|familiares|seguidores)\\b"],
 crypto:["\\b(envie|enviar|envia|pague|pagar|paga|deposite|depositar|deposita|depositelo|transfiera|transferir|compre|comprar|compra|convierta|convertir|mande|mandar|manda|meta|meter|ponga|poner)\\b[^.!?\\n]{0,40}\\b(bitcoin|btc|cripto\\w*|usdt|tether|ethereum)\\b|\\b(cajero|cajeros|maquina|maquinas|kiosco)s? (de |automatico de |automaticos de )?(bitcoin|btc|cripto\\w*)\\b|\\bdireccion de (la |su )?(billetera|cartera)\\b|\\bfrase (semilla|de recuperacion)\\b|\\bconecte (su )?billetera\\b"],
 gift:["\\b(compre|comprar|compra|compras|compres|comprame|compreme|envie|enviar|envia|mande|mandar|manda|mandes|pague|pagar|paga|lea|leer|lee|raspe|raspar|tome|toma|saque)\\b[^.!?\\n]{0,40}\\btarjetas? (de regalo|prepagadas?|de google play|de itunes|de steam|de apple|vanilla)\\b|\\btarjetas? de regalo\\b[^.!?\\n]{0,40}\\b(numeros?|codigos?|pin|parte de atras|reverso|fotos?)\\b|\\b(con|en) tarjetas? de regalo\\b|\\btarjetas? (de )?(google play|itunes|steam|razer gold|vanilla)\\b"],
 secret:["\\b(envie|enviar|envia|envieme|enviame|enviarme|mande|mandar|mandame|mandeme|mandarme|digame|dime|diga|decirme|lea|leame|comparta|compartir|comparte|proporcione|proporcionar|ingrese|ingresar|confirme|confirmar|verifique|verificar|reenvie|reenviar|reenviame|reenvieme|responda con|respondiendo con|responder con|necesito|cual es|pasame|paseme|deme|dame|darme|darnos|denos|diganos)\\b[^.!?\\n]{0,50}\\b(contrasena|clave|pin\\b|numero pin|(numero de )?seguro social|ssn|codigo (de verificacion|de seguridad|de un solo uso|que (le|te) (enviamos|envie|enviaron|mande|mandamos|llego))|codigo de (\\d|seis|cuatro) digitos|numero de (la |su )?tarjeta|cvv|cvc|fecha de vencimiento|numero de cuenta( bancaria)?|numero de ruta|usuario y contrasena|datos de (acceso|inicio de sesion)|apellido de soltera)","\\b(mandar|mande|mando|mandamos|mandare|enviar|envie|envio|enviamos|enviare|llego|llegara|llegar|recibio|recibira|recibir)\\b[^.!?\\n]{0,20}\\bcodigo\\b[^.!?\\n]{0,80}(\\b(re)?(envi|mand|pas|devuelv|dig|dim|le|dict)\\w*(me|melo|mela|noslo)\\b|\\bme lo (puede|puedes|podria|podrias) (re)?(enviar|mandar|pasar|dar|decir|leer))"],
 wire:["\\b((haga|hacer|realice|realizar|envie|enviar|mande|mandar) (una )?(transferencia (bancaria|electronica|cablegrafica)|giro( bancario| telegrafico)?)|(envie|enviar|mande|mandar|manda|mandes) (el )?efectivo (por|en) (correo|mensajeria|paqueteria|fedex|ups)|(mensajero|courier|chofer|alguien|un agente) (pasara|vendra|va a pasar|ira|puede pasar) (a|por)[^.!?\\n]{0,20}\\b(recoger|buscar)\\b[^.!?\\n]{0,20}\\b(efectivo|dinero)|(retire|saque) (todo )?(su |el )?(dinero|efectivo))\\b"],
 threat:["\\b(arresto|arrestad[oa]s?|arrestar(lo|la|le|los)?|orden de (arresto|captura|aprehension|deportacion)|accion(es)? legal(es)?|una demanda|demanda (legal|judicial|civil|en su contra)|evitar (una |la )?demanda|cargos criminales|investigacion criminal|(sera|va a ser|podria ser|puede ser) deportad[oa]|proceso de deportacion|evitar (la |su )?deportacion|deportacion (inmediata|a su nombre|en su contra)|(cuenta|tarjeta|servicio|licencia|registro|numero|beneficios) (de seguro social )?(ha sido|han sido|fue|fueron|sera|seran|esta|podria ser) (suspendid[oa]s?|bloquead[oa]s?|cerrad[oa]s?|congelad[oa]s?|desactivad[oa]s?|cancelad[oa]s?|revocad[oa]s?)|(cuenta|tarjeta) (suspendida|bloqueada|congelada)|(suspender|bloquear|cerrar|congelar|cancelar|revocar)(emos|an|a)? (su|tu) (cuenta|tarjeta|licencia|registro|beneficios|servicio))\\b"],
 delivery:["\\b(paquete|envio|pedido|entrega)\\b[^.!?\\n]{0,40}\\b(retenido|detenido|en espera|no (pudo|se pudo|pudimos|podemos) (ser )?entregar\\w*|suspendid[oa]|sera devuelto|devuelto al remitente)\\b|\\b(direccion|domicilio) (incompleta|invalida|incorrecta|equivocada)\\b|\\bactualice (su )?(direccion|informacion de envio|datos de envio)\\b|\\b(tarifa|cargo|cuota) de (reenvio|reentrega|aduana|almacenamiento)\\b|\\breprogram(e|ar) (la |su )?entrega\\b"],
 toll:["\\bpeajes? (sin pagar|pendientes?|vencid[oa]s?|atrasad[oa]s?|impag[oa]s?|no pagad[oa]s?)\\b|\\b(saldo|cargos?|factura|aviso|cobro|deuda|multa|pago|infraccion|cuenta) (pendiente )?(de|del|por) peajes?\\b"],
 prize:["\\b(usted |tu )(ha |has )?gan(o|aste|ado)\\b|\\b(ha|has) ganado\\b|^\\W*gan(o|aste) \\$?\\d|\\b(es|eres) (el|la|nuestr[oa]) (afortunad[oa] )?ganador(a)?\\b|\\breclam(e|a|ar) (su|tu|el) (premio|regalo|dinero|recompensa|herencia)\\b|\\b(gano|ganaste|ganador\\w*|ganado|premiad[oa])\\b[^.!?\\n]{0,40}\\b(sorteo|loteria|rifa)\\b|\\b(sorteo|loteria|rifa)\\b[^.!?\\n]{0,40}\\b(gano|ganaste|ganador\\w*|ganado|premio)\\b|\\b(herencia|fondos) no reclamad[oa]s?\\b|\\bpremio en efectivo\\b|(^|[.!?\\n]\\s*)gan(o|aste) (\\$\\d|(un|una|el|la) (premio|auto|carro|camioneta|viaje|crucero|iphone|ipad|tarjeta|bono|televisor|casa))|\\b(fue|ha sido) seleccionad[oa]\\b[^.!?\\n]{0,40}\\b(sorteo|premio|ganador\\w*|loteria)\\b"],
 family:["\\b(perdi mi (telefono|celular)|(se me rompio|rompi|se me cayo) (mi |el )?(telefono|celular)|(abuela|abuelita|abuelo|abuelito|abue|mama|mami|papa|papi|tia|tio)[,!]? (soy yo|es tu niet[oa])|soy yo,? (tu|su) (niet[oa]|hij[oa]|sobrin[oa])|soy (tu|su) niet[oa]|estoy en (problemas|la carcel|el hospital|un lio|apuros)|necesito (dinero para )?(la )?fianza|(me|lo|la|nos) (arrestaron|detuvieron)|fue (arrestad[oa]|detenid[oa]))\\b"],
 invest:["\\b(inversion(es)? garantizadas?|ganancias garantizadas|rendimientos? garantizados?|retornos? garantizados?|duplic(a|ar|ue) (su|tu) (dinero|inversion)|inversion sin riesgo|plataforma de (inversion|trading|criptomonedas)|oportunidad de inversion|\\d+(\\.\\d+)?\\s?% (diario|semanal|mensual|al dia|a la semana|al mes)|ingresos pasivos|libertad financiera)\\b"],
 job:["\\b((un|ofrecemos|oferta de|tenemos) (trabajo|empleo) desde (casa|su casa)|trabaje desde (su )?casa|(trabajo|empleo) desde casa (con|y|gan\\w*|sin|de medio|a medio|disponible)|(trabajo|empleo) (de|a) medio tiempo|horario flexible|(no|sin) (se )?(necesita|requiere|necesitas)? ?experiencia|gan(e|a|ar|es|aras|ara) (hasta )?\\$?\\d[\\d,]*\\+? ?(dolares )?(al|por|cada) (dia|hora|semana|tarea)|(tareas|trabajos) (sencill[oa]s|faciles|facil|en linea)|(dar me gusta|calificar|resenar) (a )?(videos|productos|aplicaciones|hoteles)|gan(a|e|ar|as|aras) (entre |hasta )?\\$?\\d[\\d,]*( y \\$?\\d[\\d,]*)? (dolares )?(diarios|al dia|por dia|semanales|a la semana)|dando (likes|me gusta)|dar likes|comision por (cada )?(tarea|pedido)|desbloquear (sus|tus) (ganancias|retiros)|recargue su cuenta)\\b"],
 recovery:["\\b(recuper(ar|amos|e|o) (su|tu|sus|tus) (dinero|fondos|inversion|criptomonedas)( perdid\\w*| robad\\w*)?|recuperacion de (fondos|activos|dinero)|compensacion para victimas)\\b"],
 overpay:["\\b(le|te) (pague|envie|mande|deposite|transferi) (de mas|demasiado|por error|por equivocacion)\\b|\\b(devuelvame|devuelveme|regreseme|regresame|envieme|enviame|mandeme|mandame) (la diferencia|el resto|lo que sobra|lo demas)\\b|\\bcheque por (mas|un monto mayor)\\b"],
 tech:["\\b(virus (detectado|encontrado)|(se )?detectaron? (\\d+ |varios |un )?virus|virus en su (equipo|computadora|dispositivo|telefono|celular)|(soporte|servicio) (tecnico )?de (microsoft|apple|windows)|no apague (su |la )?(computadora|equipo)|(su|tu) (computadora|equipo|pc|telefono|dispositivo|celular|sistema) (tiene (un )?virus|esta infectad[oa]|ha sido (infectad[oa]|hackead[oa]|bloquead[oa])|fue (infectad[oa]|hackead[oa]))|soporte tecnico|servicio tecnico de (microsoft|apple|windows)|departamento de reembolsos)\\b"],
 p2p:["\\b(envie|enviar|envia|envies|mande|mandar|manda|mandes|mandarme|mandame|pague|pagar|paga|pagues|pagas|transfiera|transferir|deposite|depositar)\\b[^.!?\\n]{0,40}\\b(zelle|cash ?app|venmo|paypal amigos)\\b"],
 fraud:["\\b(actividad (sospechosa|inusual)|cargos? (sospechosos?|no autorizados?)|compras? (sospechosas?|no autorizadas?)|transacci(on|ones) (sospechosas?|no autorizadas?)|acceso no autorizado|inicio de sesion (sospechoso|inusual)|(hizo|realizo|autorizo|intento) (usted )?(una|esta|la) (compra|transaccion|transferencia)|retiro pendiente de|movimientos? (inusual|inusuales|sospechosos?|no reconocidos?)|cargos? inusual(es)?)\\b"],
 verify:["\\b(verifique|verificar|verifica|confirme|confirmar|confirma|actualice|actualizar|actualiza|valide|validar|desbloquee|desbloquear|reactive|reactivar|restablezca|restablecer)\\b (su |tu |sus |tus )?(identidad|cuenta|datos de pago|informacion de pago|metodo de pago|datos de (la )?tarjeta|datos personales|informacion personal|datos bancarios|informacion bancaria|informacion|datos)\\b"],
 secrecy:["\\b((no|nunca) (le |les |se lo |se la )?(digas?|diga|cuentes?|cuente|comentes?|comente|menciones|mencione|llames|llame|hables|hable)( nada)?( (de|sobre) esto)? (a|con) (nadie|mama|papa|mi mama|mi papa|(su|tu) (banco|familia|hijos?|hijas?|esposo|esposa))|(no|nunca) (se lo |le )?(digas?|diga|cuentes?|cuente) a nadie|no (lo|le) (comente|comentes|diga|digas|cuente|cuentes|mencione) (con|a) (el personal|nadie|el banco|los empleados|la sucursal)|(mantenga|manten|mantengalo|mantenlo|guarde|guardalo|guardelo) (esto )?(en )?(secreto|entre nosotros|confidencial)|que quede entre nosotros|no hable con nadie)\\b"],
 relief:["\\b((cheque|pago) de (estimulo|alivio)|subvencion (del gobierno|federal)|(beca|subsidio|subvencion|ayuda) (del gobierno|federal)\\b[^.!?\\n]{0,40}\\b(no (tiene|tendra|necesita) que (devolver|pagar)|califica)|no (tiene|tendra|necesita) que (devolverl[oa]s?|pagarl[oa]s?)|usted (califica|es elegible|fue aprobad[oa]|ha sido aprobad[oa]) para (una|un) (subvencion|prestamo|ayuda|pago|reembolso|perdon)|perdon de (deudas|prestamos)|condonacion de (deudas|prestamos)|alivio de deudas)\\b"],
 romance:["\\b((estoy|estacionado|desplegado) en (el extranjero|una plataforma petrolera)|plataforma petrolera|mision de paz|no (puedo|podemos) hacer videollamada|aduana (retiene|tiene retenido|retuvo))\\b"],
 urgent:["\\b(urgente|urgentemente|de inmediato|inmediatamente|ahora mismo|lo antes posible|cuanto antes|ultimo aviso|aviso final|ultima oportunidad|en las proximas (\\d+|veinticuatro) ?(horas|hrs|minutos)|dentro de (las )?(\\d+|veinticuatro) ?(horas|hrs|minutos)|en (\\d+|veinticuatro) (horas|minutos)|solo (por )?hoy|vence hoy|antes de (la )?medianoche|responda (ahora|hoy)|evite (cargos|recargos|multas|penalidades|la suspension)|para evitar (un recargo|una multa|cargos|recargos|multas|la suspension|la desconexion))\\b"],
 stranger:["\\b(numero equivocado|me equivoque de numero|(te|se) acuerdas? de mi|hace mucho (tiempo )?que no (nos vemos|hablamos)|mucho gusto en conocerte)\\b"],
 generic:["\\b(estimad[oa] (cliente|usuari[oa]|miembro|titular|beneficiari[oa]|senor|senora|senor\\/a)|querid[oa] cliente|apreciad[oa] cliente)\\b"],
 click:["\\b(haga clic|haz clic|de clic|da clic|pulse|toque|toca|visite|abra|ingrese a|entre a) (en )?(el |este |nuestro |al )?(enlace|link|aqui|boton|sitio)\\b"],
 call:["\\b(llame|llamar|llama|llamenos|comuniquese|marque|contacte)\\b[^.!?\\n]{0,40}(\\+?1[\\s.-]?)?\\(?\\d{3}\\)?[\\s.-]?\\d{3}[\\s.-]?\\d{4}\\b|\\b(llamenos|comuniquese con nosotros|llame a nuestro (departamento|equipo) de (fraude|seguridad|soporte))\\b"],
};
for (const r of RULES) if (ESRE[r.id]) r.re.push(...ESRE[r.id].map(E));
const FOLD = {'á':'a','à':'a','â':'a','ä':'a','ã':'a','é':'e','è':'e','ê':'e','ë':'e','í':'i','ì':'i','î':'i','ï':'i','ó':'o','ò':'o','ô':'o','ö':'o','õ':'o','ú':'u','ù':'u','û':'u','ü':'u','ñ':'n','ç':'c'};
const fold = s => s.replace(/[áàâäãéèêëíìîïóòôöõúùûüñç]/gi, c => { const f = FOLD[c.toLowerCase()]; return c === c.toLowerCase() ? f : f.toUpperCase(); });
// Vietnamese, Chinese and Tagalog patterns. Each set runs only when the page is in that language or the text looks like it,
// so English and Spanish results never change. Vietnamese patterns are written without diacritics and run on a folded copy
// (tones and marks removed, đ→d), so messages typed with or without accents both match. Chinese has no spaces, so its
// patterns never use \b; they run on a copy where common Traditional characters are swapped for Simplified ones (same length).
// Tagalog runs on the same folded copy as Spanish. Every gap is bounded ({0,n}) so nothing can backtrack badly.
const G = '[^.!?\\n]', Z = '[^。！？!?\\n]';
const XRE = {
vi:{
 safeacct:["\\btai khoan (an toan|bao ve|tam giu|cua (chinh phu|cong an|toa an|kho bac))\\b|\\b(chuyen|rut|gui|dua)\\b"+G+"{0,40}\\b(vao|sang|qua) (mot )?(tai khoan|noi) (an toan|bao ve|tam giu)\\b|\\bde (bao ve|giu an toan cho) (so )?tien\\b"],
 official:["\\b(cong an|canh sat|vien kiem sat|toa an|fbi|so di tru|uscis|so thue|irs|so an sinh xa hoi|dai su quan|lanh su quan)\\b"+G+"{0,60}\\b(rua tien|lien quan (den|toi) (mot )?(vu|duong day)|dieu tra|truy na|lenh bat|truc xuat|bi mao danh|dung ten (quy vi|ban|ong|ba))\\b|\\b(day la|toi la|chung toi la|chung toi tu) (ben )?(cong an|canh sat|vien kiem sat|toa an|so di tru|so thue|lanh su quan|dai su quan)\\b"],
 secret:["\\b(gui( lai)?|cung cap|doc( lai)?|nhap|chia se|dua|bao|xin|cho (em|toi|anh|chi|minh|chung toi)( xin)?)\\b"+G+"{0,40}\\b(ma (otp|xac (nhan|minh|thuc)|pin|bao mat|kich hoat)|otp|mat khau|so an sinh( xa hoi)?|so the( tin dung| ngan hang)?|so tai khoan|ma cvv|cvv)\\b","\\b(doc|gui|nhan|chuyen) lai (cai )?ma\\b|\\bma (do|vua nhan|vua gui|ay)\\b"+G+"{0,15}\\bcho (em|toi|anh|chi|minh)\\b"],
 gift:["\\b(mua|gui|tra|thanh toan|nop|cao|chup( hinh| anh)?|doc)\\b"+G+"{0,40}\\bthe (qua tang|google play|itunes|apple|steam|razer|vanilla)\\b|\\bthe qua tang\\b"+G+"{0,40}\\b(so|ma|mat sau|chup|hinh|anh)\\b|\\bbang the (qua tang|google play|itunes|steam)\\b"],
 crypto:["\\b(may )?atm (bitcoin|btc|tien ao)\\b|\\bmay (bitcoin|btc)\\b|\\b(gui|chuyen|nap|mua|doi|tra|thanh toan|bo)\\b"+G+"{0,40}\\b(bitcoin|btc|tien ao|tien dien tu|tien ma hoa|usdt)\\b|\\bdia chi vi\\b|\\bcum tu (khoi phuc|bi mat)\\b"],
 wire:["\\b(chuyen tien qua (duong day|wire|western union|moneygram)|gui tien qua (western union|moneygram)|gui tien mat (qua|bang) (buu dien|nguoi giao|fedex|ups)|(nguoi|nhan vien|shipper) (se )?(den|toi) (nha )?(lay|nhan) tien|rut (het )?tien mat)\\b"],
 threat:["\\b(lenh bat( giu)?|bat giu|truy to|khoi to|kien (ra toa|toa)|trat bat|bi truc xuat|truc xuat|rua tien|tu giam)\\b|\\bbi bat\\b(?! dau)|\\b(tai khoan|so an sinh xa hoi|so an sinh|bang lai|quyen loi|the)\\b"+G+"{0,30}\\b(bi|da bi|se bi) (khoa|tam khoa|dong bang|phong toa|dinh chi|tam ngung|thu hoi|vo hieu hoa)\\b"],
 delivery:["\\b(buu kien|buu pham|goi hang|don hang|kien hang)\\b"+G+"{0,50}\\b(bi giu|tam giu|khong (the )?giao duoc|giao (hang )?khong thanh cong|giao that bai|bi hoan|hoan tra|tra ve)\\b|\\bdia chi (khong (day du|chinh xac|hop le)|chua (day du|chinh xac)|bi sai)\\b|\\bcap nhat (lai )?dia chi\\b|\\bphi (giao (hang )?lai|luu kho|hai quan|thong quan)\\b|\\bhai quan (dang )?(giu|tam giu|thu giu)\\b"],
 toll:["\\b(phi (cau duong|qua tram|duong bo)|tram thu phi|ve qua tram)\\b"+G+"{0,40}\\b(chua (thanh toan|tra|dong|nop)|qua han|con no)\\b|\\b(no|con no|chua thanh toan) (tien )?(phi )?(cau duong|qua tram)\\b"],
 ticket:["\\b(ve phat|giay phat|bien ban phat|tien phat) (giao thong|vi pham giao thong|dau xe|do xe)\\b|\\bvi pham giao thong\\b"+G+"{0,40}\\b(chua (nop|thanh toan|dong)|qua han)\\b|\\b(treo|tuoc|dinh chi) (bang lai|giay phep lai xe)\\b"],
 prize:["\\btrung (thuong|giai|xo so)\\b|\\b(ban|quy khach|quy vi) (da )?duoc chon\\b"+G+"{0,30}\\b(nhan|giai|thuong|qua)\\b|\\bnhan (giai|giai thuong|phan thuong)\\b"],
 fee:["\\b(dong|nop|tra|chuyen) (truoc )?(phi|le phi|tien phi|thue)\\b"+G+"{0,30}\\b(xu ly|kich hoat|thu tuc|giai ngan|nhan (giai|thuong|tien)|thong quan|mo khoa|rut tien)\\b|\\bphi (xu ly|kich hoat|giai ngan|thong quan|mo khoa)\\b"],
 family:["\\b(con|chau|em) (dang )?(gap (chuyen|nan|rac roi|tai nan)|bi (cong an bat|tai nan|giam|tam giam)|dang (o|trong) (tu|dong|benh vien|so canh sat))\\b|\\btien (bao lanh|tai ngoai)\\b|\\b(me|bo|ba|ong|ba noi|ba ngoai|cau|di|co|chu) oi,? (con|chau) (day|ne)\\b|\\b(tai nan|benh vien|cap cuu|bi bat|bi giam)\\b"+G+"{0,80}(\\d[\\d.,]* ?(do|usd)\\b|\\$ ?\\d|\\bvien phi\\b|\\btien (thuoc|coc|bao lanh)\\b)"],
 newnum:["\\b(day la|do la|nay la) so (dien thoai )?moi\\b|\\bso moi cua (con|chau|em|anh|chi|minh|toi)\\b|\\bdoi so (dien thoai|roi|moi)\\b|\\bluu (lai )?so (nay|moi)\\b|\\b(mat|hu|rot|be|vo) (cai )?dien thoai\\b"],
 invest:["\\b(loi nhuan|lai|lai suat)\\b"+G+"{0,20}\\d+([.,]\\d+)?\\s?% ?(moi|mot|\\/) ?(ngay|tuan|thang)\\b|\\b(cam ket|dam bao|bao dam|chac chan) (khong lo|loi nhuan|co lai)\\b|\\bchi lai khong lo\\b|\\bnen tang (dau tu|giao dich)\\b|\\b(dau tu|giao dich) (tien ao|tien dien tu|tien ky thuat so|coin|forex)\\b"],
 job:["\\b(tuyen|can tuyen)\\b"+G+"{0,30}\\b(tai nha|online|ban thoi gian|part ?time|cong tac vien)\\b|\\b(like|tha tim|danh gia|binh luan|xem) (video|san pham|clip|khach san|ung dung|app)\\b"+G+"{0,60}\\b(thu nhap|kiem|hoa hong|luong)\\b|\\b(thu nhap|kiem|luong|hoa hong)\\b"+G+"{0,25}\\d"+G+"{0,12}\\b(moi|mot) (ngay|gio)\\b|\\blam nhiem vu\\b|\\bhoa hong\\b"+G+"{0,20}\\b(moi|mot) (nhiem vu|don)\\b|\\b(moi|mot) (nhiem vu|don)\\b"+G+"{0,20}\\bhoa hong\\b|\\bnap tien (de )?(lam|mo khoa|rut)\\b"],
 recovery:["\\b(lay lai|thu hoi|doi lai) (so )?tien (da )?(bi )?(mat|lua)\\b"],
 overpay:["\\b(chuyen|gui|tra) (nham|lon|du|thua|qua tay)\\b|\\b(chuyen|gui|tra) (tra )?lai (giup|cho) (toi|em|anh|chi)\\b"],
 tech:["\\b(nhiem|dinh) (virus|ma doc|vi rut)\\b|\\b(may tinh|dien thoai|thiet bi) (cua (ban|quy khach|quy vi) )?(da )?bi (nhiem|hack|xam nhap)\\b|\\b(ho tro ky thuat|bo phan ho tro) (cua )?(microsoft|apple|windows)\\b|\\bkhong (duoc )?tat may\\b"],
 remote:["\\b(ung dung|phan mem) (dieu khien|truy cap) tu xa\\b|\\bdieu khien may tu xa\\b"],
 p2p:["\\b(gui|chuyen|tra|thanh toan|nap)\\b"+G+"{0,40}\\b(zelle|cash ?app|venmo)\\b"],
 fraud:["\\bgiao dich (dang ngo|bat thuong|kha nghi|dang nghi|trai phep)\\b|\\bhoat dong (bat thuong|dang ngo|kha nghi)\\b|\\bdang nhap (bat thuong|dang ngo)\\b|\\btruy cap trai phep\\b|\\bneu (do )?khong phai (la )?(quy khach|ban|quy vi)\\b|\\btu choi giao dich\\b|\\bdanh dau (la )?(dang ngo|bat thuong|kha nghi)\\b"],
 verify:["\\b(xac minh|xac thuc|cap nhat|kich hoat lai|mo khoa)\\b (lai )?(danh tinh|tai khoan|thong tin (ca nhan|tai khoan|the|ngan hang|thanh toan))\\b"],
 secrecy:["\\b(dung|khong duoc|dung co|khong nen) (noi|ke|bao) (voi |cho )?(ai|bat ky ai|bo|me|ba|ong|gia dinh|nguoi nha|ngan hang|nhan vien ngan hang|con cai|vo|chong)\\b|\\b(dung|khong duoc) (cho|de) (ai|bat ky ai|nguoi nha|gia dinh|bo|me) biet\\b|\\bgiu bi mat\\b"],
 relief:["\\b(tien|goi) (tro cap|ho tro|kich thich kinh te) (cua )?chinh phu\\b"+G+"{0,40}\\b(khong (phai|can) hoan tra|du dieu kien)\\b|\\bkhong (phai|can) hoan tra\\b|\\bxoa no\\b"],
 romance:["\\b(dong quan|lam viec) (o|tai) (nuoc ngoai|gian khoan)\\b|\\bkhong (the )?goi video\\b"],
 utility:["\\b(cat|ngung) (dien|nuoc|ga|dich vu dien)\\b"],
 taxref:["\\b(tien )?hoan thue\\b"+G+"{0,30}\\b(nhan|bam|link|truy cap)\\b"],
 loan:["\\b(khoan vay|vay)\\b"+G+"{0,20}\\b(da duoc )?(duyet|phe duyet)\\b"],
 qr:["\\bquet ma( qr)?\\b"],
 urgent:["\\b(gap lam|rat gap|khan cap|ngay lap tuc|ngay bay gio|trong vong \\d+ ?(gio|tieng|phut)|trong \\d+ ?(gio|tieng|phut)|chi trong hom nay|lan cuoi|thong bao cuoi( cung)?|canh bao cuoi( cung)?|de tranh (bi )?(phat|khoa|tinh phi|dinh chi|cat)|tranh bi (phat|khoa|tinh phi|hoan tra))\\b"],
 app:["\\bzalo\\b"],
 stranger:["\\b(nham so|nhan nham( so)?)\\b|\\bcon nho (em|toi|minh) khong\\b"],
 generic:["\\b(kinh gui|kinh chao) (quy khach|khach hang)\\b"],
 click:["\\b(bam|nhan|click|truy cap) (vao )?(duong )?(link|lien ket|duong dan)\\b"],
 call:["\\b(goi|lien he|lien lac)\\b"+G+"{0,40}(\\+?1[\\s.-]?)?\\(?\\d{3}\\)?[\\s.-]?\\d{3}[\\s.-]?\\d{4}\\b"]
},
zh:{
 safeacct:["安全账户|(转|转移|存|汇)"+Z+"{0,15}(安全|保护|监管|清查|指定)(账户|账号)|资金清查|资产核查"],
 official:["(大使馆|领事馆|使馆|公安局|警察局|派出所|检察院|法院|移民局|国税局|社安局|社会安全局|医保局|海关|联邦调查局|FBI)"+Z+"{0,40}(涉嫌|违法|犯罪|洗钱|冻结|逮捕|通缉|护照|身份证|按\\s?[0-9]|转人工|文件未领|未领取|包裹)|(这里是|我是|我们是)"+Z+"{0,10}(公安|警察|警官|检察|法院|领事馆|大使馆|移民局|国税局)"],
 secret:["(告诉|发给|发送|提供|输入|报给|念给|读给|回复|转发|给)(我|我们)?"+Z+"{0,15}(验证码|密码|PIN码?|社安号|社会安全号码?|卡号|安全码|CVV|动态码|校验码)","(验证码|密码|动态码|卡号)"+Z+"{0,8}(告诉|发给|发回给?|传给|报给|念给|读给|转发给|回复给?)(我|我们)"],
 gift:["(买|购买|发|拍|刮开|提供|付|支付|用)"+Z+"{0,20}(礼品卡|礼物卡|购物卡|充值卡|Google ?Play卡|iTunes卡|Apple卡|Steam卡)|(礼品卡|礼物卡|购物卡)"+Z+"{0,20}(号码|卡号|密码|背面|照片|拍照)"],
 crypto:["(比特币|加密货币|虚拟货币|数字货币|USDT)"+Z+"{0,6}(ATM|提款机|取款机|自动柜员机)|(转|付|支付|充值|存入?|买|购买|投入?|用|以)"+Z+"{0,15}(比特币|加密货币|虚拟货币|数字货币|泰达币|USDT)|钱包地址|助记词"],
 wire:["电汇|西联汇款|速汇金|(邮寄|快递)现金|(派人|快递员|专人)"+Z+"{0,10}(取|收)(现金|钱)|取出(所有|全部)?现金"],
 threat:["逮捕|拘捕|拘留|通缉|起诉|传票|刑事|立案|驱逐出境|遣返|递解|洗钱|(将|已|已经|会|被|遭)(被)?冻结|冻结(您的|你的)?(资产|账户|账号|资金)|(账户|账号|社安号|社会安全号|身份证|护照|医保卡|社安卡)"+Z+"{0,15}(暂停|停用|注销|吊销|违法|被冒用|涉嫌)|移交(公安|警方|司法)"],
 delivery:["(包裹|快递|邮件|货物)"+Z+"{0,30}(无法(派送|投递|配送|送达)|派送失败|投递失败|地址(不完整|不详|有误|错误|不全)|暂扣|扣留|扣押|滞留|退回)|(更新|补充|核实|确认)(您的)?(收货|派送|配送|收件)?地址|(重新派送|二次派送|仓储|清关)费"],
 toll:["(过路费|通行费|收费站|过桥费)"+Z+"{0,30}(未缴|未付|欠|逾期|滞纳)|(未缴|未付|拖欠|欠缴)(的)?(过路费|通行费)"],
 ticket:["(交通罚单|违章|罚单)"+Z+"{0,30}(未缴|未付|逾期|吊销|暂停)|(吊销|暂停|扣押)(您的|你的)?驾照"],
 prize:["中奖|一等奖|领奖|抽中|(恭喜|恭喜您)"+Z+"{0,20}(获得|获奖|选中)"],
 fee:["(领奖|领取|提现|解冻|放款|到账|清关)(前|之前)?"+Z+"{0,15}(支付|缴纳|付|交)"+Z+"{0,6}(手续费|保证金|激活费|解冻费|服务费|费用|税)|(先|需要?|请)(支付|缴纳|交|付)"+Z+"{0,6}(手续费|保证金|激活费|解冻费|清关费|处理费|海关费|关税)|(缴纳|支付)清关费"],
 family:["(爸|妈|爸爸|妈妈|爷爷|奶奶|外婆|外公|姥姥|姥爷|阿姨|叔叔)[，,]?(是)?我(啊|呀)?[，,。！!]|我(出了点事|出事了|出车祸了?|被(警察)?抓了?|被拘留|在(警察局|医院|监狱))|保释金|(车祸|住院|抢救|急诊|被抓|被拘留)"+Z+"{0,40}(急需|押金|医药费|\\d+\\s?美元)"],
 newnum:["(这是|这个是)(我的)?新(手机)?号码?|换(了)?(手机)?号(码)?了|存一下(这个|我的)?(新)?号|(手机|电话)(丢了|掉了|坏了|被偷了?)"],
 invest:["稳赚不赔|保本保息|保证(盈利|收益|获利|赚钱)|零风险|稳赚|带单|内幕消息|(每天|每日|日|每周|每月)(收益|回报|利润|利息)"+Z+"{0,6}\\d+(\\.\\d+)?%|\\d+(\\.\\d+)?%"+Z+"{0,4}(日|每天|每日)(收益|回报)|(投资|理财)(平台|项目|群)"],
 job:["高薪兼职|兼职(招聘|日结|日赚)|招(聘)?兼职|刷单|日赚|躺赚|动动手指|(点赞|好评|评分)"+Z+"{0,30}(赚|佣金|收入|美元)|无需经验|轻松月入|(每单|每个任务|每项任务|做任务)"+Z+"{0,10}佣金|诚聘"+Z+"{0,10}(评价员|点赞员|打字员|兼职)"],
 recovery:["(追回|挽回|找回)"+Z+"{0,10}(损失|被骗的?(钱|资金|款)|资金)"],
 overpay:["(多转|多付|多汇|转错|误转|打错)(了)?"+Z+"{0,20}(美元|元|钱|块)|(退还|退回|转回|还给)(给)?我"],
 tech:["(感染|中了?)(电脑)?病毒|(电脑|手机|设备)(已|已经)?(被)?(感染|入侵|黑客)|(微软|苹果)"+Z+"{0,6}(技术支持|安全警告)|(不要|请勿|切勿)关机"],
 remote:["远程(控制|协助|修复|操作|连接)|共享屏幕|屏幕共享"],
 p2p:["(转|付|支付|汇|打)"+Z+"{0,20}(Zelle|Cash ?App|Venmo)|(用|通过)(Zelle|Cash ?App|Venmo)(付|转|支付|缴)(?!给(你|您))"],
 fraud:["(异常|可疑|未经授权|不明)(的)?(交易|消费|登录|活动|扣款|转账)|账户(出现)?(异常|风险)|如(果)?(不是|非)(您|你)本人"],
 verify:["(验证|核实|确认|更新|激活|解冻|解锁)(您的|你的)?(身份|账户|账号|个人信息|银行卡|资料)"],
 secrecy:["(不要|别|千万别|不能|不可以|不准)(告诉|跟|和|对)"+Z+"{0,6}(任何人|别人|家人|爸|妈|叔叔|阿姨|爷爷|奶奶|银行|子女|孩子|老公|老婆|丈夫|妻子)|保密"],
 relief:["(政府|联邦)(补助|补贴|救济金|津贴)|无需(偿还|归还)|债务(减免|豁免)"],
 romance:["(海外|国外)(驻军|维和|执行任务|石油平台)|不能视频|驻"+Z+"{0,6}(叙利亚|阿富汗|伊拉克|海外)"+Z+"{0,6}(美军|军官|上尉|少校|中士|将军)"],
 utility:["(将|会)"+Z+"{0,10}(停电|断电|停水|断水|停气|切断(供电|供水|电|水|煤气|服务))"],
 taxref:["(您有|有一笔)"+Z+"{0,6}退税"],
 loan:["(贷款|借款)"+Z+"{0,10}(已)?(获批|批准|审批通过)"],
 points:["积分"+Z+"{0,10}(过期|到期|清零)"],
 qr:["扫(描)?(二维码|码)"],
 urgent:["立即|立刻|尽快|紧急|火速|(\\d+|二十四)(个)?小时内|\\d+分钟内|(今天|今日)(之内|内)?(必须|务必)|最后(通知|警告|期限)|以免|逾期(将|会)|否则(将|会)"],
 app:["微信|加我(微信|好友)"],
 stranger:["(发错|打错)(了)?(号码|人)|还记得我吗"],
 generic:["尊敬的(客户|用户|会员|先生|女士)|亲爱的(客户|用户|会员)"],
 click:["(点击|点开|打开)"+Z+"{0,4}(链接|网址|以下|下方)"],
 call:["(拨打|致电|联系|回电|呼叫|打)"+Z+"{0,15}(\\+?1[\\s.-]?)?\\(?\\d{3}\\)?[\\s.-]?\\d{3}[\\s.-]?\\d{4}|请?按\\s?[0-9#*]键?(转|进入|查询|了解)"]
},
tl:{
 safeacct:["\\b(ilipat|i-?transfer|ilagay|ideposito)\\b"+G+"{0,40}\\b(safe|ligtas na) account\\b|\\bpara (ma)?protektahan ang (pera|ipon)\\b"],
 official:["\\b(ito (ang|ay ang) )[a-z ]{0,25}\\b(consulate|embassy|konsulado|embahada|immigration|pulis|police)\\b"+G+"{0,10}|\\b(pulis|nbi|fbi|irs|uscis|immigration|embahada|konsulado|consulate|embassy|social security)\\b"+G+"{0,60}\\b(money laundering|kaso|kasong|warrant|aarestuhin|ma-?deport|ginamit sa)\\b|\\b(ito ay (mula|galing) sa|ako (po )?(ay )?(mula|galing) sa|tumatawag (po )?(kami|ako) mula sa) (pulis|nbi|fbi|irs|uscis|immigration|embahada|konsulado)\\b"],
 secret:["\\b(i-?send|isend|ipadala|ibigay|sabihin|i-?text|itext|i-?share|ibahagi|basahin|i-?type|ilagay|paki-?send|i-?forward)\\b"+G+"{0,40}\\b(code|otp|pin|password|social security( number)?|ssn|card number|cvv)\\b","\\b(code|otp|pin)\\b"+G+"{0,40}\\b(pakibalik|ibalik sa akin|ipadala pabalik|i-?send pabalik|i-?send back|send (it )?back)\\b"],
 gift:["\\b(bumili|bilhin|magbayad|bayaran|gamit ang)\\b"+G+"{0,40}\\bgift ?cards?\\b|\\bgift ?cards?\\b"+G+"{0,40}\\b(numero|code|likod|litrato|picture)\\b"],
 crypto:["\\b(ideposito|magdeposito|ipadala|magpadala|bumili|i-?convert|magbayad|ilagay)\\b"+G+"{0,40}\\b(bitcoin|btc|crypto|usdt)\\b"],
 wire:["\\b(i-?wire|magpadala (ng )?pera (sa|sa pamamagitan ng) (western union|moneygram)|i-?withdraw (ito|lahat|ang pera|ang ipon|ang cash)|kukunin ng courier)\\b"],
 threat:["\\b(aarestuhin|arestuhin|maaaresto|ipapaaresto|huhulihin|ikukulong|makukulong|kakasuhan|kasuhan|warrant of arrest|ma-?deport|ide-?deport|ipapa-?deport|deportasyon|money laundering|kasong? (nakabinbin|isinampa|kriminal))\\b|\\b(na-?lock|naka-?lock|na-?suspend|isinara|na-?freeze|na-?block) (ang )?(iyong |inyong |mong |ninyong )?(account|card|lisensya|benepisyo|social security number)\\b|\\b(account|card|lisensya|benepisyo|social security number)\\b"+G+"{0,30}\\b(na-?lock|naka-?lock|na-?suspend|masususpend|isasara|na-?freeze|na-?block)\\b"],
 delivery:["\\b(package|parcel|padala|balikbayan box|kahon)\\b"+G+"{0,40}\\b(naka-?hold|na-?hold|hindi (ma|na)?(i)?deliver|hindi maihatid|hindi naihatid|maibalik|ibabalik)\\b|\\b(kulang|mali|hindi kumpleto) ang (address|tirahan)\\b|\\b(i-?update|paki-?update|i-?confirm) (ang )?(address|tirahan)\\b|\\b(clearance|customs|redelivery|re-?delivery) fee\\b|\\bnaka-?hold sa customs\\b"],
 toll:["\\b(hindi pa nababayarang|hindi pa bayad na|unpaid na) toll\\b|\\btoll\\b"+G+"{0,30}\\b(hindi pa nababayaran|hindi bayad|utang)\\b"],
 ticket:["\\b(traffic )?(ticket|tiket)\\b"+G+"{0,30}\\b(hindi pa (nababayaran|bayad)|overdue)\\b|\\bma-?suspend (ang )?(lisensya|license)\\b"],
 prize:["\\b(nanalo (ka|kayo)|panalo ka|ikaw ang (nanalo|napili)|napili (ka|kayo))\\b|\\bpremyo\\b"],
 fee:["\\b(magbayad|bayaran)\\b"+G+"{0,30}\\bfee\\b"+G+"{0,30}\\b(para|bago)\\b|\\bpara (makuha|mailabas|matanggap|ma-?release|ma-?claim)\\b"+G+"{0,30}\\b(magbayad|bayaran|fee)\\b"],
 family:["\\b(ma|mama|pa|papa|lola|lolo|tita|tito|nanay|tatay|inay|itay)\\b,? ako (ito|to|po ito)\\b|\\b(nasa (presinto|kulungan|ospital) ako|naaksidente ako|nahuli ako|pang-?piyansa|piyansa)\\b|\\b(naaksidente|nasa ospital|na-?ospital|nahuli ng pulis)\\b"+G+"{0,80}(\\$ ?\\d|\\b(pera|deposit|pambayad)\\b)"],
 newnum:["\\b(bago (kong|ang) (number|numero)|bagong (number|numero) (ko|ito)|new number ko|nawala ang (phone|cellphone|cp|telepono) ko|nasira ang (phone|cellphone|cp) ko|nagpalit ako ng (number|numero)|i-?save (mo|ninyo) (na lang )?(ang |itong |ito |yung )?(number|numero))\\b"],
 invest:["\\b(siguradong (kita|tubo|walang talo)|walang talo|garantisadong (kita|tubo))\\b|\\d+(\\.\\d+)?\\s?% (na )?(kita|tubo|interest) (araw-?araw|kada araw|bawat araw|kada linggo)\\b|\\bmag-?invest (sa )?(crypto|bitcoin|forex)\\b"],
 job:["\\b(part-?time|trabaho sa bahay|online job)\\b"+G+"{0,60}\\b(kikita|kumita|sahod)\\b|\\bmag-?(like|rate|review)\\b"+G+"{0,40}\\b(videos?|products?|kikita)\\b|\\b(kikita|kumita) (ng )?\\$?\\d[\\d,]* (kada|bawat|isang) (araw|oras)\\b|\\bwalang (experience|karanasan) na kailangan\\b|\\b(commission|komisyon)\\b"+G+"{0,20}\\b(bawat|kada) (task|order)\\b|\\b(hotel|product|app) reviewers?\\b"],
 recovery:["\\b(mabawi|bawiin|maibalik) (ang )?(nawalang|nanakaw na|na-?scam na) pera\\b"],
 overpay:["\\b(napadala|naipadala|na-?send|nai-?send|na-?transfer)\\b"+G+"{0,40}(\\$ ?\\d|\\b(pera|zelle|cash ?app|venmo)\\b)"+G+"{0,30}\\b(by mistake|nang mali|sa maling)\\b|\\b(pakibalik|ibalik|isauli)\\b"+G+"{0,10}\\bang (pera|sobra)\\b"],
 tech:["\\bmay virus (ang |sa )?(computer|cellphone|phone|device|laptop)\\b|\\b(computer|phone|device) (mo|ninyo|nyo) (ay )?(may virus|na-?hack)\\b|\\bhuwag (itong |ninyong |mong )?(i-?off|patayin)\\b"],
 p2p:["\\b(magpadala|ipadala|magbayad|bayaran|i-?send|isend|mag-?send)\\b"+G+"{0,40}\\b(zelle|cash ?app|venmo)\\b"],
 fraud:["\\b(kahina-?hinalang?|kakaibang|hindi awtorisadong?) (transaksyon|transaction|aktibidad|activity|bili|charge|login|pag-?login)\\b|\\b(kung|kapag) hindi (ikaw|kayo|po kayo) ang (gumawa|bumili|nag-?transact)\\b|\\b(na-?flag|minarkahan) (bilang|na) kahina-?hinala\\b|\\b(kung|kapag) hindi (ikaw|kayo|po kayo) (ito|iyon|iyan)\\b"],
 verify:["\\b(i-?verify|i-?update|i-?confirm|beripikahin|kumpirmahin|i-?unlock)\\b (ang )?(iyong |inyong |mong |ninyong )?(account|identity|pagkakakilanlan|impormasyon|detalye|card|bank details)\\b"],
 secrecy:["\\b(huwag|wag)\\b (mo |mong |ninyo |ninyong |nyo |niyo |po |muna |munang |nang |na )*(itong |ito )?(sabihin|ipaalam|ikuwento|banggitin|ipagsabi)\\b|\\b(ilihim|sikreto lang|sa atin lang)\\b"],
 relief:["\\b(grant|ayuda|tulong) (mula sa|ng) gobyerno\\b"+G+"{0,40}\\b(hindi na (kailangang )?ibalik|qualified)\\b"],
 romance:["\\b(naka-?destino|nagtatrabaho) sa (ibang bansa|oil rig)\\b"+G+"{0,40}\\b(hindi (maka|puwedeng |pwedeng )?video call)\\b"],
 utility:["\\b(puputulan|puputulin|mapuputulan|ipuputol)\\b"+G+"{0,20}\\b(kuryente|tubig|gas|serbisyo)\\b"],
 urgent:["\\b(agad-?agad|ngayon din|kaagad|apurahan|sa loob ng \\d+ ?(oras|minuto)|ngayong araw lang|huling (paalala|babala|pagkakataon)|para maiwasan ang (multa|penalty|suspension|pagputol|late fee)|para hindi (maibalik|ma-?suspend|maputulan))\\b"],
 stranger:["\\b(maling numero|natatandaan mo pa ba ako)\\b"],
 generic:["\\bmahal na (customer|kliyente|miyembro)\\b"],
 click:["\\b(i-?click|pindutin|i-?tap|buksan) (ang )?(link|dito|button)\\b"],
 call:["\\b(tumawag|tawagan|i-?call|kontakin|i-?dial)\\b"+G+"{0,40}(\\+?1[\\s.-]?)?\\(?\\d{3}\\)?[\\s.-]?\\d{3}[\\s.-]?\\d{4}\\b"]
}};
const XL = (s, lg) => { const r = new RegExp(s, 'gi'); r.x = lg; return r; };
for (const r of RULES) for (const lg of ['vi','zh','tl']) if (XRE[lg][r.id]) r.re.push(...XRE[lg][r.id].map(s => XL(s, lg)));
// a request for a code right after "don't" / "never" is the safe kind ("Don't share this code")
const NEGX = {
 vi:/(\bkhong|\bdung|\bchua|\bnghiem cam|\bkhong bao gio|\bkhong duoc|\btuyet doi khong)\s+((nen|duoc|bao gio|bao gio duoc|tu y|voi ai|ai)\s+)*$/,
 zh:/(勿|不要|别|切勿|绝不|不会|严禁|不可|不得|不能)[将把向跟对给]?\s*$/,
 tl:/(\bhuwag|\bwag|\bhindi|\bnever|\bdi|\bbawal)\s+((po|itong|ito|nyo|mo|ninyo|niyo|kailanman|namin|kami)\s+)*$/
};
// Vietnamese: strip tones and marks (also from decomposed text), keep a map back to the original positions for highlights
function vfold(t){
 let s='',map=[];
 for(let i=0;i<t.length;i++){
  const c=t[i];
  if(c==='đ'||c==='Đ'){s+=c==='đ'?'d':'D';map.push(i);continue}
  const b=c.normalize('NFD').replace(/[̀-ͯ]/g,'');
  for(let k=0;k<b.length;k++){s+=b[k];map.push(i)}
 }
 return {s,map};
}
// Traditional to Simplified for characters the Chinese patterns use (one character each, so positions stay the same)
const T2S = {}; { const P = '關关遞递郵邮貨货無无達达敗败錯错誤误滯滞補补認认費费倉仓儲储過过繳缴納纳罰罚單单違违銷销駕驾獎奖領领續续證证啟启結结凍冻錢钱帳账賬账號号碼码國国稅税務务館馆檢检聯联調调護护緝缉訴诉傳传驅驱註注驗验發发給给輸输報报讀读覆复轉转禮礼購购買买幣币虛虚擬拟數数記记詞词匯汇電电現现員员專专點点贊赞讚赞評评賺赚傭佣職职經经輕轻鬆松損损騙骗還还腦脑機机設设備备軟软蘋苹術术遠远協协異异權权錄录動动風风險险實实鎖锁資资訊讯銀银別别對对媽妈爺爷禍祸醫医獄狱釋释這这個个換换壞坏穩稳賠赔內内週周潤润項项貼贴濟济償偿債债減减視视頻频執执斷断氣气貸贷審审積积掃扫維维儘尽盡尽緊紧時时鐘钟須须後后則则會会將将擊击開开網网鏈链撥拨繫系係系鍵键進进詢询請请裡里裏里們们戶户親亲愛爱嗎吗處处際际車车輛辆額额為为應应與与該该稱称盜盗價价業业營营臺台聽听說说話话謝谢線线問问題题識识憑凭'; for (let i = 0; i < P.length; i += 2) T2S[P[i]] = P[i + 1]; }
const zfold = t => t.replace(/[\u3400-\u9fff]/g, c => T2S[c] || c);
const VIC = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;
const VIW = /\b(vui long|quy khach|quy vi|tai khoan|cua ban|chung toi|khong|duoc|nguoi|dien thoai|ngan hang|xin chao|cam on|thong bao)\b/gi;
const TLW = /\b(ang|ng|mga|po|naman|lang|kayo|ninyo|nyo|niyo|ikaw|iyong|inyong|namin|natin|hindi|huwag|wag|opo|kasi|yung|ako|mong|kong|ninyong|akin|sakin|kailangan|pwede|puwede|salamat|paki)\b/gi;
const distinct = (re, s) => { const m = s.match(re); return m ? new Set(m.map(x => x.toLowerCase())).size : 0; };
// which extra languages to look for: the page language, plus any language the text itself is written in
function xlangs(text, lang){
 const on = {};
 if (lang === 'zh' || /[㐀-鿿]/.test(text)) on.zh = true;
 if (lang === 'vi' || VIC.test(text.normalize('NFC')) || distinct(VIW, fold(text)) >= 2) on.vi = true;
 if (lang === 'tl' || distinct(TLW, text) >= 2) on.tl = true;
 return on;
}
const XFAM = {vi:/\b(me|bo|ong|ba noi|ba ngoai|chau|con day|con ne)\b/i, zh:/(爸|妈|爷爷|奶奶|外婆|外公|姥姥|姥爷)/, tl:/\b(ma|mama|pa|papa|lola|lolo|nanay|tatay|inay|itay|tita|tito)\b/i};
const XGOV = {vi:/\b(chinh phu|cong an|canh sat|so thue|so di tru|so an sinh|toa an|dmv|lanh su quan|dai su quan)\b/i, zh:/(政府|国税局|移民局|社安局|社会安全局|警察|公安|法院|车管局|大使馆|领事馆)/, tl:/\b(gobyerno|pulis|korte|embahada|konsulado)\b/i};
const BRANDS = [
 ['MetaMask',/\bmeta ?mask\b/i,['metamask'],['metamask.io']],
 ['Regions',/\bregions (bank|alert|fraud)\b/i,['regions'],['regions.com']],
 ['Geek Squad',/\bgeek ?squad\b/i,['geeksquad'],['bestbuy.com']],
 ['USPS',/\b(usps|postal service|post office)\b/i,['usps'],['usps.com','usps.gov']],
 ['UPS',/\bUPS\b/,['ups'],['ups.com']],
 ['FedEx',/\bfed ?ex\b/i,['fedex'],['fedex.com']],
 ['DHL',/\bdhl\b/i,['dhl'],['dhl.com']],
 ['Amazon',/\bamazon\b/i,['amazon','amzn'],['amazon.com','amazon.co.uk','amazon.ca','a.co','amzn.to']],
 ['PayPal',/\bpaypal\b/i,['paypal'],['paypal.com','paypal.me']],
 ['Apple',/\b(apple|icloud|itunes)\b/i,['apple','icloud','itunes'],['apple.com','icloud.com']],
 ['Microsoft',/\b(microsoft|outlook|office ?365|windows)\b/i,['microsoft','outlook','office365'],['microsoft.com','live.com','office.com','microsoftonline.com','outlook.com']],
 ['Netflix',/\bnetflix\b/i,['netflix'],['netflix.com']],
 ['Chase',/\bchase\b/i,['chase'],['chase.com']],
 ['Wells Fargo',/\bwells ?fargo\b/i,['wellsfargo'],['wellsfargo.com']],
 ['Bank of America',/\b(bank of america|bofa)\b/i,['bankofamerica','bofa'],['bankofamerica.com','bofa.com']],
 ['Capital One',/\bcapital ?one\b/i,['capitalone'],['capitalone.com']],
 ['Walmart',/\bwalmart\b/i,['walmart'],['walmart.com']],
 ['Costco',/\bcostco\b/i,['costco'],['costco.com']],
 ['Best Buy',/\b(best ?buy|geek ?squad)\b/i,['bestbuy','geeksquad'],['bestbuy.com','geeksquad.com']],
 ['Norton',/\bnorton\b/i,['norton'],['norton.com']],
 ['McAfee',/\bmcafee\b/i,['mcafee'],['mcafee.com']],
 ['Coinbase',/\bcoinbase\b/i,['coinbase'],['coinbase.com']],
 ['Venmo',/\bvenmo\b/i,['venmo'],['venmo.com']],
 ['Zelle',/\bzelle\b/i,['zelle'],['zellepay.com']],
 ['Cash App',/\bcash ?app\b/i,['cashapp'],['cash.app','cash.me']],
 ['Facebook',/\b(facebook|meta)\b/i,['facebook','meta'],['facebook.com','fb.com','meta.com','facebookmail.com']],
 ['Instagram',/\binstagram\b/i,['instagram'],['instagram.com']],
 ['Google',/\b(google|gmail)\b/i,['google','gmail'],['google.com','g.co','goo.gl']],
 ['the IRS',/\b(irs|internal revenue)\b/i,['irs'],['irs.gov']],
 ['Social Security',/\b(social security administration|ssa|administraci[oó]n del seguro social)\b/i,['ssa'],['ssa.gov']],
 ['Medicare',/\bmedicare\b/i,['medicare'],['medicare.gov']],
];
const GOV = /\b(city of [a-z]+|county (court|clerk|sheriff|treasurer)|sheriff'?s (office|department)|irs|internal revenue|social security administration|ssa|medicare|dmv|department of (motor vehicles|transportation|revenue|justice|the treasury|labor)|treasury department|homeland security|seguro social|inmigraci[oó]n|uscis)\b/i;
const SHORT = ['bit.ly','tinyurl.com','cutt.ly','is.gd','rb.gy','shorturl.at','tiny.cc','ow.ly','s.id','t.ly','rebrand.ly','bl.ink','v.gd','qr.co','short.gy','lnkd.in','tiny.one'];
const TLDS = 'top xin xyz icu click live vip shop cc sbs cfd buzz win bond life online site rest cyou lol mom bar monster quest support help ink pw tk ml ga cf gq cn ru work today fun rest asia biz'.split(' ');
const LINK = /\b((?:https?:\/\/|www\.)[^\s<>"'\])]+|(?:[a-z0-9-]+\.)+(?:com|net|org|gov|us|info|top|xin|xyz|icu|click|live|vip|shop|cc|sbs|cfd|buzz|win|bond|life|online|site|me|co|io|link|app|ly|gd|cn|ru|biz|tk|ml|today|fun|support|help|pw|asia|work|lol|cyou|mom|quest|monster)(?:\/[^\s<>"'\])]*)?)/gi;
const ASKS = ['official','invoice','payroll','charity','onlypay','fee','safeacct','ticket','upgrade','taxref','points','loan','utility','notmine','qr','secret','gift','crypto','wire','p2p','delivery','toll','fraud','verify','click','call','prize','threat','urgent','tech','relief'];
const norm = s => s.replace(/0/g,'o').replace(/1/g,'l').replace(/3/g,'e').replace(/5/g,'s').replace(/4/g,'a').replace(/rn/g,'m').replace(/vv/g,'w');
function reg(host){const p=host.split('.');if(p.length>2&&/^(co|com|org|net|gov|ac)$/.test(p[p.length-2])&&p[p.length-1].length===2)return p.slice(-3).join('.');return p.slice(-2).join('.');}
function links(text){
 const out=[];let m;LINK.lastIndex=0;
 while((m=LINK.exec(text))){
  let s=m[0],i=m.index;
  if(i>0&&text[i-1]==='@')continue;
  s=s.replace(/[.,!?;:]+$/,'');
  let h=s.replace(/^https?:\/\//i,'').split(/[\/?#]/)[0].toLowerCase();
  let at=false;if(h.includes('@')){at=true;h=h.split('@').pop();}
  h=h.replace(/:\d+$/,'').replace(/^www\./,'');
  if(!h.includes('.'))continue;
  out.push({s,i,e:i+s.length,h,r:reg(h),tld:h.split('.').pop(),at});
 }
 return out;
}
// Spanish sign text, keyed by sign id. Templated ones are functions of the values the English text uses.
const NOMBRE = {'the IRS':'el IRS','Social Security':'el Seguro Social'};
const nom = b => NOMBRE[b] || b;
const deN = b => { const n = nom(b); return n.startsWith('el ') ? 'del ' + n.slice(3) : 'de ' + n; };
const aN = b => { const n = nom(b); return n.startsWith('el ') ? 'al ' + n.slice(3) : 'a ' + n; };
const Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const ES = {
 safeacct:{t:'Le pide mover su dinero a una cuenta “segura”',y:'Ningún banco, agencia ni policía de verdad le pide mover su dinero para protegerlo. Esto siempre es una estafa.'},
 ticket:{t:'Dice que usted debe una multa de tránsito o del DMV',y:'La FTC advierte que los mensajes sobre multas vencidas, cargos del DMV o suspensión de la licencia son estafas. Las cortes y el DMV no cobran con un enlace por mensaje de texto. Consulte con el DMV o la corte de su estado usando un número que usted ya conozca.'},
 upgrade:{t:'Dice que un pago está detenido hasta que usted pague o cambie de cuenta',y:'Los correos falsos de “aplicaciones de pago” dicen que el dinero está retenido hasta que usted cambie a una cuenta de negocios o le devuelva dinero al comprador. Zelle, Venmo y Cash App no funcionan así. Revise su saldo en la aplicación verdadera.'},
 buyer:{t:'Tiene señales de un comprador falso',y:'Los compradores falsos ofrecen más de lo que usted pide, no pueden verse en persona, mandan a otra persona a recoger o piden un código para “comprobar que usted es real”. Véanse en persona y acepte efectivo, o use el sistema de pago del mismo sitio.'},
 taxref:{t:'Dice que tiene un reembolso de impuestos esperándole',y:'El IRS y las oficinas de impuestos del estado no mandan enlaces por texto ni por correo para cobrar reembolsos. Revise su reembolso en irs.gov o en el sitio de impuestos de su estado, escribiendo la dirección usted mismo.'},
 points:{t:'Dice que sus puntos de recompensa están por vencer',y:'Los mensajes sobre puntos que vencen, con un enlace, son un truco común para robar datos. Revise sus puntos en la aplicación de su banco o de la tienda.'},
 loan:{t:'Dice que le aprobaron un préstamo que usted no pidió',y:'Los préstamos aprobados de sorpresa suelen terminar en una “tarifa por adelantado”. Los prestamistas de verdad no cobran una tarifa antes de darle el préstamo.'},
 utility:{t:'Dice que le van a cortar la luz, el agua o el gas',y:'Las compañías de servicios mandan avisos por escrito primero y no exigen pagos inmediatos con tarjetas de regalo, aplicaciones o enlaces. Llame al número que aparece en su factura.'},
 medicare:{t:'Es sobre Medicare o artículos médicos gratis',y:'Medicare no le llama ni le manda textos o correos para pedirle su número ni para ofrecerle aparatos o pruebas gratis. Llame al 1-800-MEDICARE o visite medicare.gov usted mismo.'},
 boss:{t:'Es un favor extraño, quizás de un “jefe” o un amigo',y:'Los estafadores se hacen pasar por un jefe, un pastor o un amigo que está “en una reunión” y necesita un favor rápido, casi siempre tarjetas de regalo. Llame a esa persona a su número de siempre para confirmar.'},
 notmine:{t:'Dice que le cobraron algo que usted no compró',y:'Las facturas y los recibos falsos quieren asustarle para que llame a su número de “soporte”. Mejor revise su cuenta en la aplicación o el sitio web verdadero.'},
 qr:{t:'Le pide escanear un código QR',y:'Un código QR es un enlace escondido. Los estafadores ponen códigos falsos en parquímetros y en mensajes. Mejor escriba el sitio web usted mismo.'},
 newnum:{t:'Viene de un número nuevo y dice ser alguien que usted conoce',y:'Antes de responder o mandar algo, confirme con esa persona al número que usted ya tiene.'},
 rental:{t:'El dueño no puede mostrarle la casa en persona',y:'Los anuncios falsos de alquiler usan fotos de casas reales. El “dueño” siempre está lejos y pide un depósito antes de que usted la vea por dentro. Pague solo después de entrar y de confirmar quién es el dueño.'},
 pet:{t:'Vende una mascota que usted no puede ver en persona',y:'Las estafas de cachorros usan fotos robadas y luego agregan cargos de “envío”, “jaula” o “seguro”. Vea al animal en persona, o por videollamada, antes de pagar nada.'},
 onlypay:{t:'Solo acepta pagos que no se pueden deshacer',y:'Los vendedores honestos aceptan pagos normales que le protegen como comprador. “Solo Zelle, Cash App o tarjetas de regalo” de parte de un desconocido es una señal común de venta falsa.'},
 fee:{t:'Le pide pagar una tarifa antes de recibir algo',y:'Pagar una tarifa para recibir un premio, una ayuda, un préstamo, un trabajo o un reembolso es la estafa misma. Lo que es de verdad nunca le cobra para recibirlo.'},
 invoice:{t:'Es una factura o renovación inesperada con un número de teléfono',y:'Las facturas falsas de “Norton”, “Geek Squad”, “PayPal” o “Amazon” quieren que usted llame para pedir un reembolso. Quien conteste tratará de entrar a su computadora o a su banco. Mejor revise su cuenta en el sitio web verdadero.'},
 payroll:{t:'Le pide cambiar su depósito directo o sus datos de nómina',y:'Los delincuentes mandan correos falsos de “Recursos Humanos” o de “nómina” para robarse los cheques de pago. Confirme con Recursos Humanos en persona o a un número que ya conozca antes de cambiar algo.'},
 charity:{t:'Pide donaciones por una aplicación de pago',y:'Las organizaciones benéficas de verdad tienen su propio sitio web y dan recibos. Las campañas por desastres que piden Cash App, Zelle, tarjetas de regalo o criptomonedas son una estafa común. Done por medio de una organización que usted ya conozca.'},
 remote:{t:'Quiere que instale una aplicación de acceso remoto',y:'Aplicaciones como AnyDesk o TeamViewer dejan que un desconocido controle su computadora y sus cuentas de banco. Los equipos de soporte de verdad no le contactan de sorpresa para pedirle esto.'},
 sext:{t:'Dice tener un video vergonzoso de usted',y:'Estos correos de chantaje se mandan a millones de personas. Casi nunca tienen nada. No responda y no pague.'},
 crypto:{t:'Le pide criptomonedas o usar un cajero de Bitcoin',y:'Solo los estafadores le piden pagar con criptomonedas o meter efectivo en un cajero de Bitcoin. Una vez enviado, el dinero se pierde.'},
 gift:{t:'Le pide pagar con tarjetas de regalo',y:'Ningún negocio, banco ni oficina del gobierno de verdad acepta pagos con tarjetas de regalo. Quien le pida los números de una tarjeta de regalo es un estafador.'},
 secret:{t:'Le pide información privada',y:'Los bancos y las compañías de verdad no le piden su contraseña, su PIN, su número de Seguro Social ni los códigos que le mandan por mensaje. Quien le pida un código está tratando de entrar a su cuenta.'},
 wire:{t:'Le pide enviar dinero por giro o mandar efectivo',y:'El dinero enviado por giro y el efectivo mandado por mensajero o por correo son casi imposibles de recuperar. Por eso los estafadores los piden.'},
 threat:{t:'Le amenaza',y:'Hablar de arresto, demandas, deportación o de cerrar su cuenta busca asustarle para que actúe rápido. La policía y las agencias del gobierno no amenazan a nadie por mensaje, correo o teléfono.'},
 delivery:{t:'Dice que hay un problema con un paquete',y:'Los mensajes falsos de entregas son de las estafas más comunes. Las compañías de envíos no mandan un enlace para pagar un cargo o corregir su dirección. Revise el rastreo en la aplicación o el sitio web de la compañía.'},
 toll:{t:'Dice que usted debe un peaje sin pagar',y:'La FTC advierte que estos mensajes de peajes casi siempre son estafas. Revise su cuenta de peaje escribiendo usted mismo el sitio web de su agencia de peajes.'},
 prize:{t:'Dice que usted ganó algo',y:'Si no participó, no ganó. Los premios de verdad nunca le piden pagar una tarifa ni dar datos de su banco para cobrarlos.'},
 family:{t:'Dice ser un familiar con número nuevo o en problemas',y:'Los estafadores se hacen pasar por un nieto u otro familiar en apuros. Llame a esa persona al número que usted ya tiene, o a otro familiar, antes de mandar nada.'},
 invest:{t:'Promete dinero fácil con inversiones',y:'Las ganancias garantizadas o muy altas son la marca de las estafas de inversión, las que más dinero roban. Las inversiones de verdad nunca prometen que usted no puede perder.'},
 job:{t:'Ofrece dinero fácil por un trabajo sencillo',y:'Las ofertas de trabajo que usted no pidió y que pagan mucho por dar “me gusta” a videos o calificar productos son estafas de tareas. Terminan con usted pagando para “desbloquear” sus ganancias. Nunca pague para que le paguen.'},
 recovery:{t:'Ofrece recuperar dinero perdido',y:'A quienes perdieron dinero en una estafa a menudo los vuelven a buscar con servicios falsos de “recuperación”. Las agencias de verdad no cobran por devolverle su dinero.'},
 overpay:{t:'Dice que le pagaron de más y que devuelva dinero',y:'En las estafas de pago de más, el primer pago rebota después, y el dinero que usted devolvió era suyo. Espere a que su banco confirme cualquier pago antes de devolver dinero.'},
 tech:{t:'Dice que su aparato tiene un virus o que le cobraron',y:'Los avisos falsos de virus y las facturas falsas de renovación buscan que usted llame a “soporte”. Microsoft, Apple y las tiendas no le contactan para arreglar su computadora.'},
 p2p:{t:'Le pide pagar por una aplicación de pago',y:'Los pagos por Zelle, Cash App o Venmo son como dar efectivo y es difícil deshacerlos. Úselos solo con personas que conoce bien.'},
 fraud:{t:'Es una alerta de “cargo sospechoso”',y:'Los bancos de verdad también mandan estas alertas, y por eso los estafadores las copian. No use ningún número ni enlace del mensaje. Llame al número que está detrás de su tarjeta.'},
 verify:{t:'Le pide “verificar” o “actualizar” su cuenta',y:'Los mensajes que buscan robar datos le piden confirmar su información en su propio enlace. Mejor abra la aplicación de la compañía o escriba su sitio web usted mismo.'},
 secrecy:{t:'Le pide que lo mantenga en secreto',y:'Los estafadores le piden no hablar con su familia ni con su banco, porque ellos se darían cuenta de la estafa. Hable primero con alguien de confianza.'},
 relief:{t:'Ofrece dinero del gobierno o alivio de deudas',y:'Las agencias del gobierno no mandan mensajes ni llaman para regalar subvenciones, y nunca cobran una tarifa para recibirlas.'},
 romance:{t:'Tiene señales de una estafa de romance',y:'Los estafadores que dicen ser soldados, médicos o trabajadores en el extranjero se ganan su confianza, evitan las videollamadas y luego necesitan dinero para cargos o viajes.'},
 official:{t:'Dice ser la policía, una embajada o una oficina del gobierno',y:'Los estafadores se hacen pasar por policías, consulados y agencias del gobierno, y a menudo dicen que su identificación, su pasaporte o su cuenta bancaria está ligada a un delito. Los funcionarios de verdad no llaman ni mandan mensajes para exigir dinero o datos privados. Cuelgue y busque usted mismo el número de la oficina.'},
 urgent:{t:'Le apura',y:'Los estafadores le presionan para que actúe rápido y no se detenga a confirmar. Las compañías de verdad le dan tiempo.'},
 app:{t:'Quiere pasar la conversación a otra aplicación',y:'Pasarse a WhatsApp o Telegram le aleja de la plataforma que podría advertirle o bloquear al estafador.'},
 stranger:{t:'Es un mensaje amistoso de un desconocido',y:'Algunas estafas empiezan con un “número equivocado” o un saludo de sorpresa, se vuelven amistad y luego una propuesta de inversión. Lo más seguro es no responder.'},
 generic:{t:'No usa su nombre',y:'Los mensajes de “Estimado cliente” se mandan a miles de personas a la vez. Las compañías con las que usted hace negocios normalmente saben su nombre.'},
 click:{t:'Le presiona para tocar un enlace',y:'No lo toque. Abra la aplicación de la compañía o escriba su sitio web usted mismo.'},
 call:{t:'Le pide llamar a un número que viene en el mensaje',y:'Los estafadores ponen su propio número en el mensaje. Busque el número usted mismo en un estado de cuenta, en su tarjeta o en el sitio web oficial.'},
 ip:{t:'El enlace es una serie de números, no el nombre de un sitio web',y:'Las compañías de verdad usan el nombre de su propio sitio web, no una dirección hecha solo de números. Esto esconde quién está detrás del enlace.'},
 puny:{t:'El enlace usa letras disfrazadas',y:'La dirección web usa caracteres especiales que pueden verse igual que el nombre de un sitio real.'},
 atsign:{t:'El enlace está hecho para engañar a la vista',y:'En un enlace, todo lo que va antes del signo @ no cuenta. El sitio verdadero es lo que va después.'},
 short:{t:'El enlace está acortado y no se ve a dónde lleva',y:'Los enlaces cortos esconden la dirección verdadera. Las compañías casi nunca los usan en mensajes sobre cuentas o pagos.'},
 tld:a=>({t:'La dirección web tiene una terminación poco común',y:'Las terminaciones como .'+a.tld+' son baratas y populares entre los estafadores. Las grandes compañías y las agencias usan direcciones que usted reconocería, como .com o .gov.'}),
 fakename:a=>({t:'El enlace escribe mal el nombre de una compañía',y:'La dirección imita '+aN(a.b)+' cambiando letras o números. Es un sitio falso hecho para parecer real.'}),
 lookalike:a=>({t:'El enlace se hace pasar por el sitio web '+deN(a.b),y:'Usa el nombre '+deN(a.b)+', pero en realidad el sitio es '+a.r+'. El sitio verdadero '+deN(a.b)+' es '+a.real+'.'}),
 mismatch:a=>({t:'Dice que es '+deN(a.b)+', pero el enlace lleva a otro lugar',y:'El mensaje menciona '+aN(a.b)+', pero el enlace lleva a '+a.r+', no a '+a.real+'.'}),
 govlink:a=>({t:'Dice que es de una agencia del gobierno, pero el enlace no es un sitio .gov',y:'Los sitios web del gobierno de EE. UU. terminan en .gov. Este enlace lleva a '+a.r+'.'}),
 fakesender:a=>({t:'La dirección de correo escribe mal el nombre de una compañía',y:'La dirección de quien lo envía imita '+aN(a.b)+' cambiando letras o números.'}),
 lookalikesender:a=>({t:'El correo no es realmente '+deN(a.b),y:'Usa el nombre '+deN(a.b)+', pero se envió desde '+a.r+'. '+Cap(nom(a.b))+' manda sus correos desde '+a.real+'.'}),
 freemail:a=>({t:'Dice ser una compañía o una agencia, pero usa un correo gratuito',y:'Quien lo envía usa una dirección personal de '+a.r+'. Las compañías y las oficinas del gobierno de verdad mandan correos desde su propio dominio.'}),
};
// Vietnamese sign text
const VN = b => ({'the IRS':'IRS','Social Security':'Sở An Sinh Xã Hội'})[b] || b;
const VI = {
 safeacct:{t:'Bảo quý vị chuyển tiền sang một tài khoản “an toàn”',y:'Không có ngân hàng, cơ quan hay cảnh sát thật nào bảo quý vị chuyển tiền để bảo vệ tiền. Đây luôn là lừa đảo.'},
 ticket:{t:'Nói quý vị còn nợ tiền phạt giao thông hoặc tiền phạt của DMV',y:'FTC cảnh báo rằng tin nhắn về giấy phạt quá hạn, tiền phạt DMV hay bị treo bằng lái là lừa đảo. Tòa án và DMV không đòi trả tiền qua đường link trong tin nhắn. Hãy hỏi DMV hoặc tòa án của tiểu bang qua số điện thoại quý vị đã biết.'},
 upgrade:{t:'Nói một khoản tiền bị giữ lại cho đến khi quý vị nâng cấp hoặc trả phí',y:'Email giả mạo “ứng dụng thanh toán” nói tiền bị giữ cho đến khi quý vị nâng cấp lên tài khoản doanh nghiệp hoặc hoàn tiền cho người mua. Zelle, Venmo và Cash App không làm như vậy. Hãy xem số dư trong ứng dụng thật.'},
 buyer:{t:'Có dấu hiệu của người mua giả',y:'Người mua giả trả nhiều hơn giá quý vị đưa ra, không gặp mặt được, nhờ người khác đến lấy hàng, hoặc xin một mã số để “chứng minh quý vị là người thật”. Hãy gặp mặt và nhận tiền mặt, hoặc dùng cách thanh toán của chính trang web đó.'},
 taxref:{t:'Nói quý vị có tiền hoàn thuế đang chờ',y:'IRS và sở thuế tiểu bang không gửi link qua tin nhắn hay email để nhận tiền hoàn thuế. Hãy tự gõ địa chỉ irs.gov hoặc trang thuế của tiểu bang để kiểm tra.'},
 points:{t:'Nói điểm thưởng của quý vị sắp hết hạn',y:'Tin nhắn kèm link về điểm thưởng sắp hết hạn là mánh lừa phổ biến để lấy thông tin. Hãy xem điểm trong ứng dụng của ngân hàng hoặc cửa hàng.'},
 loan:{t:'Nói quý vị được duyệt một khoản vay mà quý vị không xin',y:'Khoản vay được duyệt bất ngờ thường dẫn đến “phí trả trước”. Bên cho vay thật không thu phí trước khi cho vay.'},
 utility:{t:'Nói sẽ cắt điện, nước hoặc ga của quý vị',y:'Công ty điện, nước, ga gửi thông báo bằng thư trước và không đòi trả ngay bằng thẻ quà tặng, ứng dụng hay link. Hãy gọi số in trên hóa đơn.'},
 medicare:{t:'Nói về Medicare hoặc dụng cụ y tế miễn phí',y:'Medicare không gọi điện, nhắn tin hay gửi email để hỏi số Medicare của quý vị hay tặng dụng cụ, xét nghiệm miễn phí. Hãy tự gọi 1-800-MEDICARE hoặc vào medicare.gov.'},
 boss:{t:'Nhờ một việc lạ, có thể giả làm “sếp” hoặc bạn bè',y:'Kẻ gian giả làm sếp, mục sư hoặc bạn bè đang “bận họp” và cần nhờ gấp, thường là mua thẻ quà tặng. Hãy gọi người đó qua số quý vị đã có để hỏi lại.'},
 notmine:{t:'Nói quý vị bị tính tiền cho món quý vị không mua',y:'Hóa đơn và biên nhận giả muốn quý vị hoảng sợ rồi gọi số “hỗ trợ” của họ. Hãy kiểm tra tài khoản trong ứng dụng hoặc trang web thật.'},
 qr:{t:'Bảo quý vị quét mã QR',y:'Mã QR là một đường link bị giấu. Kẻ gian dán mã giả lên máy đỗ xe và gửi trong tin nhắn. Hãy tự gõ địa chỉ trang web.'},
 newnum:{t:'Từ một số mới, tự nhận là người quen của quý vị',y:'Trước khi trả lời hay gửi gì, hãy hỏi lại người đó qua số điện thoại quý vị đã có.'},
 rental:{t:'Chủ nhà không cho xem nhà tận nơi',y:'Tin cho thuê nhà giả dùng hình của nhà thật. “Chủ nhà” luôn ở xa và đòi tiền cọc trước khi quý vị vào xem. Chỉ trả tiền sau khi đã vào xem nhà và biết chắc ai là chủ.'},
 pet:{t:'Bán thú cưng mà quý vị không xem tận mắt được',y:'Lừa đảo bán chó con dùng hình ăn cắp, rồi đòi thêm phí “vận chuyển”, “lồng” hay “bảo hiểm”. Hãy xem con vật tận mắt, hoặc gọi video, trước khi trả bất cứ tiền gì.'},
 onlypay:{t:'Chỉ nhận cách trả tiền không lấy lại được',y:'Người bán đàng hoàng nhận cách trả tiền bình thường có bảo vệ người mua. Người lạ nói “chỉ nhận Zelle, Cash App hoặc thẻ quà tặng” là dấu hiệu thường gặp của vụ bán hàng giả.'},
 fee:{t:'Đòi trả phí trước khi quý vị nhận được gì đó',y:'Phải trả phí để nhận giải thưởng, trợ cấp, khoản vay, việc làm hay tiền hoàn lại chính là trò lừa. Thứ thật không bao giờ thu phí để quý vị nhận.'},
 invoice:{t:'Là hóa đơn hoặc gia hạn bất ngờ, kèm số điện thoại',y:'Hóa đơn giả từ “Norton”, “Geek Squad”, “PayPal” hay “Amazon” muốn quý vị gọi để xin hoàn tiền. Người nghe máy sẽ tìm cách vào máy tính hoặc tài khoản ngân hàng của quý vị. Hãy kiểm tra tài khoản trên trang web thật.'},
 payroll:{t:'Bảo quý vị đổi thông tin nhận lương',y:'Kẻ gian gửi email giả từ “phòng nhân sự” hoặc “bộ phận lương” để lấy cắp tiền lương. Hãy hỏi phòng nhân sự tận mặt hoặc qua số quý vị đã biết trước khi thay đổi gì.'},
 charity:{t:'Xin quyên góp qua ứng dụng chuyển tiền',y:'Hội từ thiện thật có trang web riêng và có biên nhận. Lời kêu gọi cứu trợ đòi Cash App, Zelle, thẻ quà tặng hay tiền ảo là lừa đảo thường gặp. Hãy quyên góp qua hội từ thiện quý vị đã biết.'},
 remote:{t:'Muốn quý vị cài ứng dụng điều khiển máy từ xa',y:'Những ứng dụng như AnyDesk hay TeamViewer cho người lạ điều khiển máy tính và tài khoản ngân hàng của quý vị. Bộ phận hỗ trợ thật không tự liên lạc bất ngờ để đòi việc này.'},
 sext:{t:'Nói có video đáng xấu hổ của quý vị',y:'Những email tống tiền này được gửi cho hàng triệu người. Họ hầu như không có gì cả. Đừng trả lời và đừng trả tiền.'},
 crypto:{t:'Đòi tiền ảo hoặc bảo dùng máy ATM Bitcoin',y:'Chỉ kẻ lừa đảo mới bảo quý vị trả bằng tiền ảo hoặc nhét tiền mặt vào máy ATM Bitcoin. Gửi đi rồi là mất luôn.'},
 gift:{t:'Bảo quý vị trả bằng thẻ quà tặng',y:'Không doanh nghiệp, ngân hàng hay cơ quan chính phủ thật nào nhận tiền bằng thẻ quà tặng. Ai đòi số thẻ quà tặng là kẻ lừa đảo.'},
 secret:{t:'Đòi thông tin riêng tư',y:'Ngân hàng và công ty thật không hỏi mật khẩu, mã PIN, số An Sinh Xã Hội hay mã số họ nhắn cho quý vị. Ai đòi mã số là đang tìm cách vào tài khoản của quý vị.'},
 wire:{t:'Bảo quý vị chuyển tiền qua đường dây hoặc gửi tiền mặt',y:'Tiền chuyển qua đường dây và tiền mặt gửi qua người giao hay qua bưu điện gần như không thể lấy lại. Vì vậy kẻ gian mới đòi cách này.'},
 threat:{t:'Đe dọa quý vị',y:'Nói đến bắt giữ, kiện tụng, trục xuất hay khóa tài khoản là để làm quý vị sợ mà làm vội. Cảnh sát và cơ quan chính phủ không đe dọa người dân qua tin nhắn, email hay điện thoại.'},
 delivery:{t:'Nói có vấn đề với bưu kiện',y:'Tin nhắn giao hàng giả là một trong những trò lừa phổ biến nhất. Hãng vận chuyển không nhắn link để đòi phí hay sửa địa chỉ. Hãy xem tình trạng gói hàng trong ứng dụng hoặc trang web của chính hãng đó.'},
 toll:{t:'Nói quý vị còn nợ phí cầu đường',y:'FTC cảnh báo tin nhắn về phí cầu đường hầu như luôn là lừa đảo. Hãy kiểm tra tài khoản bằng cách tự gõ trang web của cơ quan thu phí.'},
 prize:{t:'Nói quý vị trúng thưởng',y:'Không tham gia thì không thể trúng. Giải thưởng thật không bao giờ đòi trả phí hay cho số tài khoản ngân hàng để nhận.'},
 family:{t:'Tự nhận là người nhà, có số mới hoặc đang gặp chuyện',y:'Kẻ gian giả làm cháu hoặc người thân đang gặp nạn. Hãy gọi người đó qua số quý vị đã có, hoặc gọi một người thân khác, trước khi gửi bất cứ thứ gì.'},
 invest:{t:'Hứa kiếm tiền dễ dàng từ đầu tư',y:'Lời hứa lãi chắc chắn hoặc lãi rất cao là dấu hiệu của lừa đảo đầu tư, loại làm mất nhiều tiền nhất. Đầu tư thật không bao giờ hứa là không thể lỗ.'},
 job:{t:'Mời làm việc đơn giản mà kiếm nhiều tiền',y:'Lời mời làm việc quý vị không nộp đơn, trả nhiều tiền chỉ để thả tim video hay đánh giá sản phẩm, là lừa đảo “làm nhiệm vụ”. Cuối cùng quý vị phải nộp tiền để “mở khóa” tiền công. Đừng bao giờ trả tiền để được trả tiền.'},
 recovery:{t:'Hứa lấy lại tiền đã mất',y:'Người đã mất tiền vì lừa đảo thường bị nhắm lại bằng dịch vụ “lấy lại tiền” giả. Cơ quan thật không thu phí để trả lại tiền cho quý vị.'},
 overpay:{t:'Nói chuyển dư tiền cho quý vị và bảo gửi trả lại',y:'Trong trò chuyển dư tiền, khoản tiền đầu tiên sau đó bị hủy, và số tiền quý vị gửi trả là tiền của chính quý vị. Hãy chờ ngân hàng xác nhận trước khi trả lại tiền.'},
 tech:{t:'Nói máy của quý vị bị nhiễm virus hoặc bị tính tiền',y:'Cảnh báo virus giả và hóa đơn gia hạn giả muốn quý vị gọi “hỗ trợ”. Microsoft, Apple và các cửa hàng không tự liên lạc để sửa máy tính cho quý vị.'},
 p2p:{t:'Bảo quý vị trả tiền qua ứng dụng chuyển tiền',y:'Chuyển tiền qua Zelle, Cash App hay Venmo giống như đưa tiền mặt, rất khó lấy lại. Chỉ dùng với người quý vị biết rõ.'},
 fraud:{t:'Là thông báo “giao dịch đáng ngờ”',y:'Ngân hàng thật cũng gửi những thông báo này, nên kẻ gian bắt chước. Đừng dùng số điện thoại hay link nào trong tin nhắn. Hãy gọi số ở mặt sau thẻ của quý vị.'},
 verify:{t:'Bảo quý vị “xác minh” hoặc “cập nhật” tài khoản',y:'Tin nhắn lừa lấy thông tin bảo quý vị xác nhận chi tiết qua link của họ. Hãy mở ứng dụng của công ty hoặc tự gõ địa chỉ trang web.'},
 secrecy:{t:'Bảo quý vị giữ bí mật',y:'Kẻ gian bảo quý vị đừng nói với gia đình hay ngân hàng, vì họ sẽ nhận ra trò lừa. Hãy nói với người quý vị tin trước đã.'},
 relief:{t:'Hứa cho tiền chính phủ hoặc xóa nợ',y:'Cơ quan chính phủ không nhắn tin hay gọi điện để phát tiền trợ cấp, và không bao giờ thu phí để quý vị nhận.'},
 romance:{t:'Có dấu hiệu lừa đảo tình cảm',y:'Kẻ gian giả làm lính, bác sĩ hay người làm việc ở nước ngoài để lấy lòng tin, tránh gọi video, rồi cần tiền đóng phí hoặc đi lại.'},
 official:{t:'Tự xưng là công an, lãnh sự quán hoặc cơ quan chính phủ',y:'Kẻ gian giả làm công an, lãnh sự quán và cơ quan nhà nước, thường nói giấy tờ hay tài khoản ngân hàng của quý vị dính đến tội phạm. Người làm việc cho cơ quan thật không gọi điện hay nhắn tin để đòi tiền hay thông tin riêng. Hãy cúp máy và tự tìm số điện thoại của cơ quan đó.'},
 urgent:{t:'Hối thúc quý vị',y:'Kẻ gian hối thúc để quý vị không kịp dừng lại kiểm tra. Công ty thật cho quý vị thời gian.'},
 app:{t:'Muốn chuyển cuộc trò chuyện sang ứng dụng khác',y:'Chuyển sang WhatsApp, Telegram hay Zalo khiến quý vị rời khỏi nơi có thể cảnh báo hoặc chặn kẻ gian.'},
 stranger:{t:'Là tin nhắn thân thiện từ người lạ',y:'Có trò lừa bắt đầu bằng “nhắn nhầm số” hay một lời chào bất ngờ, rồi thành bạn bè, rồi rủ đầu tư. An toàn nhất là không trả lời.'},
 generic:{t:'Không gọi tên quý vị',y:'Tin nhắn “Kính gửi quý khách” được gửi cho hàng ngàn người cùng lúc. Công ty quý vị giao dịch thường biết tên quý vị.'},
 click:{t:'Hối thúc quý vị bấm vào đường link',y:'Đừng bấm. Hãy mở ứng dụng của công ty hoặc tự gõ địa chỉ trang web.'},
 call:{t:'Bảo quý vị gọi một số có trong tin nhắn',y:'Kẻ gian để số của chính họ trong tin nhắn. Hãy tự tìm số trên bảng sao kê, trên thẻ hoặc trang web chính thức.'},
 ip:{t:'Đường link là một dãy số, không phải tên trang web',y:'Công ty thật dùng tên trang web của họ, không dùng địa chỉ toàn số. Cách này che giấu ai đứng sau đường link.'},
 puny:{t:'Đường link dùng chữ cái ngụy trang',y:'Địa chỉ web dùng ký tự đặc biệt có thể trông y hệt tên một trang web thật.'},
 atsign:{t:'Đường link được làm để đánh lừa mắt',y:'Trong một đường link, mọi thứ trước dấu @ đều không tính. Trang web thật là phần phía sau dấu @.'},
 short:{t:'Đường link bị rút gọn nên không thấy nó dẫn đến đâu',y:'Link rút gọn che giấu địa chỉ thật. Công ty hiếm khi gửi loại link này trong tin nhắn về tài khoản hay thanh toán.'},
 tld:a=>({t:'Địa chỉ web có đuôi lạ',y:'Những đuôi như .'+a.tld+' rẻ và được kẻ gian ưa dùng. Công ty lớn và cơ quan chính phủ dùng địa chỉ quý vị nhận ra được, như .com hoặc .gov.'}),
 fakename:a=>({t:'Đường link viết sai tên một công ty',y:'Địa chỉ này bắt chước '+VN(a.b)+' bằng cách đổi chữ hoặc số. Đó là trang giả làm cho giống thật.'}),
 lookalike:a=>({t:'Đường link giả làm trang web của '+VN(a.b),y:'Nó dùng tên '+VN(a.b)+' nhưng trang web thật ra là '+a.r+'. Trang thật của '+VN(a.b)+' là '+a.real+'.'}),
 mismatch:a=>({t:'Nói là từ '+VN(a.b)+', nhưng đường link dẫn đến nơi khác',y:'Tin nhắn nhắc đến '+VN(a.b)+' nhưng đường link dẫn đến '+a.r+', không phải '+a.real+'.'}),
 govlink:a=>({t:'Nói là từ cơ quan chính phủ, nhưng đường link không phải trang .gov',y:'Trang web của chính phủ Mỹ có đuôi .gov. Đường link này dẫn đến '+a.r+'.'}),
 fakesender:a=>({t:'Địa chỉ email viết sai tên một công ty',y:'Địa chỉ người gửi bắt chước '+VN(a.b)+' bằng cách đổi chữ hoặc số.'}),
 lookalikesender:a=>({t:'Email này không thật sự từ '+VN(a.b),y:'Nó dùng tên '+VN(a.b)+' nhưng được gửi từ '+a.r+'. '+VN(a.b)+' gửi email từ '+a.real+'.'}),
 freemail:a=>({t:'Tự nhận là công ty hoặc cơ quan nhưng dùng email miễn phí',y:'Người gửi dùng địa chỉ cá nhân '+a.r+'. Công ty và cơ quan chính phủ thật gửi email từ tên miền riêng của họ.'}),
};
// Simplified Chinese sign text
const ZN = b => ({'the IRS':'国税局（IRS）','Social Security':'社会安全局'})[b] || b;
const ZH = {
 safeacct:{t:'要您把钱转到“安全账户”',y:'真正的银行、政府机构或警察绝不会要您转钱来“保护”它。这一定是诈骗。'},
 ticket:{t:'说您欠交通罚单或车管局（DMV）罚款',y:'FTC提醒：关于逾期罚单、DMV罚款或吊销驾照的短信都是诈骗。法院和DMV不会用短信链接要您付款。请用您已知的电话号码联系您所在州的DMV或法院核实。'},
 upgrade:{t:'说有一笔钱被扣住，要您升级账户或付费才能领取',y:'假冒“支付App”的邮件说钱被扣住，要您升级为商业账户或先退钱给买家。Zelle、Venmo和Cash App都不是这样运作的。请在真正的App里查看余额。'},
 buyer:{t:'有假买家的迹象',y:'假买家会出比您要价更高的钱、不能见面、派别人来取货，或要一个验证码来“证明您是真人”。请当面交易收现金，或使用网站自己的付款方式。'},
 taxref:{t:'说您有一笔退税等着领',y:'国税局和州税务局不会用短信或邮件发链接让您领退税。请自己输入irs.gov或您所在州的税务网站查询。'},
 points:{t:'说您的积分快要过期',y:'带链接的积分过期短信是常见的钓鱼手法。请在银行或商店自己的App里查看积分。'},
 loan:{t:'说您没申请的贷款已获批准',y:'突然获批的贷款往往会要求“预付费用”。正规的放贷机构不会在放款前收费。'},
 utility:{t:'说要停您的电、水或煤气',y:'公用事业公司会先寄书面通知，也不会要求您马上用礼品卡、App或链接付款。请拨打账单上的电话。'},
 medicare:{t:'与Medicare或免费医疗用品有关',y:'Medicare不会打电话、发短信或邮件来问您的号码，也不会送免费器材或检测。请自己拨打1-800-MEDICARE或访问medicare.gov。'},
 boss:{t:'是一个奇怪的请求，可能冒充“老板”或朋友',y:'骗子会冒充正在“开会”的老板、牧师或朋友，要您急着帮个忙，通常是买礼品卡。请打对方您已知的号码确认。'},
 notmine:{t:'说您为没买过的东西被扣了钱',y:'假发票和假收据想让您慌张，然后打他们的“客服”电话。请在真正的App或网站上查看您的账户。'},
 qr:{t:'要您扫描二维码',y:'二维码就是隐藏的链接。骗子会把假二维码贴在停车收费表上或放在信息里。请自己输入网址。'},
 newnum:{t:'用新号码发来，说是您认识的人',y:'回复或寄任何东西之前，请先打您已有的号码向本人确认。'},
 rental:{t:'房东不能带您实地看房',y:'假租房广告使用真房子的照片。“房东”总是在外地，要您看房前先付押金。请先进屋看过、确认房主是谁之后再付钱。'},
 pet:{t:'出售您无法亲眼看到的宠物',y:'小狗诈骗使用盗来的照片，然后加收“运费”“笼子费”或“保险费”。付任何钱之前，请亲眼看看动物，或视频通话。'},
 onlypay:{t:'只接受无法撤回的付款方式',y:'诚实的卖家接受有买家保障的普通付款方式。陌生人说“只收Zelle、Cash App或礼品卡”，是假买卖的常见迹象。'},
 fee:{t:'要您先付费才能拿到东西',y:'要先付费才能领奖品、补助、贷款、工作或退款，这本身就是诈骗。真正的不会向您收费。'},
 invoice:{t:'是突如其来的账单或续费通知，附有电话号码',y:'冒充“Norton”“Geek Squad”“PayPal”或“Amazon”的假发票想让您打电话要退款。接电话的人会设法进入您的电脑或银行账户。请到真正的网站查看您的账户。'},
 payroll:{t:'要您更改工资直存或薪资资料',y:'犯罪分子会发假冒“人事部”或“薪资部”的邮件来偷工资。更改任何资料前，请当面或用已知的号码向人事部确认。'},
 charity:{t:'通过支付App募捐',y:'真正的慈善机构有自己的网站，也会开收据。要求用Cash App、Zelle、礼品卡或加密货币捐款的救灾募捐是常见诈骗。请通过您已了解的慈善机构捐款。'},
 remote:{t:'要您安装远程控制软件',y:'AnyDesk或TeamViewer这类软件能让陌生人控制您的电脑和银行账户。真正的客服不会突然联系您提出这种要求。'},
 sext:{t:'声称有您的不雅视频',y:'这种勒索邮件会群发给几百万人，他们几乎什么都没有。不要回复，也不要付钱。'},
 crypto:{t:'要您付加密货币或使用比特币ATM机',y:'只有骗子才会要您用加密货币付款，或把现金投进比特币ATM机。一旦转出，钱就没了。'},
 gift:{t:'要您用礼品卡付款',y:'真正的商家、银行或政府机构都不收礼品卡付款。向您要礼品卡号码的人就是骗子。'},
 secret:{t:'向您索要私人信息',y:'真正的银行和公司不会问您的密码、PIN码、社安号或发给您的验证码。向您要验证码的人是想进入您的账户。'},
 wire:{t:'要您电汇或寄现金',y:'电汇的钱和交给快递员或邮寄的现金几乎无法追回。骗子正是因此才要这些方式。'},
 threat:{t:'威胁您',y:'说要逮捕、起诉、遣返或冻结账户，是为了吓您赶快行动。警察和政府机构不会用短信、邮件或电话威胁人。'},
 delivery:{t:'说您的包裹出了问题',y:'假快递短信是最常见的诈骗之一。快递公司不会发链接要您付费或改地址。请在快递公司自己的App或网站查询物流。'},
 toll:{t:'说您欠过路费',y:'FTC提醒：这类过路费短信几乎都是诈骗。请自己输入收费机构的网址查看您的账户。'},
 prize:{t:'说您中奖了',y:'您没有参加，就不可能中奖。真正的奖品绝不会要您付费或提供银行资料才能领取。'},
 family:{t:'自称是家人，换了新号码或遇到麻烦',y:'骗子会冒充遇到急事的孙子孙女或其他亲人。寄任何东西前，请打您已有的号码给本人，或打给其他亲人确认。'},
 invest:{t:'承诺轻松赚钱的投资',y:'保证获利或回报极高是投资诈骗的标志，这类诈骗造成的损失最大。真正的投资绝不会保证您不会亏。'},
 job:{t:'用简单的工作许诺轻松赚钱',y:'您没申请过的工作，给视频点赞或给商品评分就能拿高薪，这是“刷单任务”诈骗。最后会要您付钱“解冻”收入。永远不要为了拿钱而先付钱。'},
 recovery:{t:'说可以帮您追回损失的钱',y:'被骗过的人常常会再被假冒的“追款服务”盯上。真正的机构不会收费帮您追回钱。'},
 overpay:{t:'说多付了钱给您，要您退回',y:'在多付款诈骗中，第一笔钱后来会被退回，您退出去的其实是您自己的钱。退钱之前，请等银行确认到账。'},
 tech:{t:'说您的设备中毒或被扣费',y:'假病毒警告和假续费账单是想让您打“客服”电话。微软、苹果和商店不会主动联系您修电脑。'},
 p2p:{t:'要您通过支付App付款',y:'用Zelle、Cash App或Venmo付款就像给现金，很难撤回。只和您很熟的人用。'},
 fraud:{t:'是“可疑交易”提醒',y:'真正的银行也会发这种提醒，所以骗子会模仿。不要用信息里的任何电话或链接。请打您卡背面的电话。'},
 verify:{t:'要您“验证”或“更新”账户',y:'钓鱼信息会要您通过他们的链接确认资料。请打开公司的App，或自己输入网址。'},
 secrecy:{t:'要您保密',y:'骗子叫您不要告诉家人或银行，因为他们会看穿骗局。请先和您信任的人商量。'},
 relief:{t:'提供政府补助或债务减免',y:'政府机构不会发短信或打电话来发放补助，也绝不会收费才让您领取。'},
 romance:{t:'有感情诈骗的迹象',y:'骗子冒充在海外的军人、医生或工人，取得您的信任，避免视频通话，然后说需要钱付费用或路费。'},
 official:{t:'自称是警察、使领馆或政府机关',y:'骗子常冒充警察、中国使领馆和政府机关，说您的身份证、护照或银行账户涉及犯罪。真正的官员不会打电话或发信息向您要钱或私人资料。请挂断，自己查找该机关的电话核实。'},
 urgent:{t:'催促您',y:'骗子催您赶快行动，让您来不及停下来核实。真正的公司会给您时间。'},
 app:{t:'想把聊天转到别的App',y:'转到WhatsApp、Telegram或微信，会让您离开原本能提醒您或封锁骗子的平台。'},
 stranger:{t:'是陌生人发来的友好信息',y:'有些诈骗从“发错号码”或突然的问候开始，慢慢变成朋友，最后推荐投资。最安全的做法是不回复。'},
 generic:{t:'没有称呼您的名字',y:'“尊敬的客户”这类信息是一次群发给成千上万人的。和您有往来的公司通常知道您的名字。'},
 click:{t:'催您点链接',y:'不要点。请打开公司的App或自己输入网址。'},
 call:{t:'要您拨打信息里的电话号码',y:'骗子会在信息里放他们自己的电话。请自己从账单、银行卡或官方网站上找号码。'},
 ip:{t:'链接是一串数字，不是网站名称',y:'真正的公司使用自己的网站名称，不会用纯数字地址。这样做是为了隐藏链接背后的人。'},
 puny:{t:'链接使用了伪装的字母',y:'这个网址使用了特殊字符，看起来可能和真网站的名字一模一样。'},
 atsign:{t:'链接是故意做来骗眼睛的',y:'在链接中，@符号前面的部分都不算数。真正的网站是@后面的部分。'},
 short:{t:'链接被缩短了，看不出会去哪里',y:'短链接会隐藏真实地址。公司很少在账户或付款信息里用短链接。'},
 tld:a=>({t:'网址结尾不常见',y:'像.'+a.tld+'这样的结尾便宜，很受骗子欢迎。大公司和政府机构用的是您认得的结尾，比如.com或.gov。'}),
 fakename:a=>({t:'链接拼错了公司的名字',y:'这个网址把字母或数字换掉来模仿'+ZN(a.b)+'。这是做得像真的假网站。'}),
 lookalike:a=>({t:'链接冒充'+ZN(a.b)+'的网站',y:'它用了'+ZN(a.b)+'的名字，但网站其实是'+a.r+'。'+ZN(a.b)+'真正的网站是'+a.real+'。'}),
 mismatch:a=>({t:'说是'+ZN(a.b)+'发的，但链接去了别的地方',y:'信息提到'+ZN(a.b)+'，但链接去的是'+a.r+'，不是'+a.real+'。'}),
 govlink:a=>({t:'说是政府机构发的，但链接不是.gov网站',y:'美国政府网站都以.gov结尾。这个链接去的是'+a.r+'。'}),
 fakesender:a=>({t:'邮件地址拼错了公司的名字',y:'发件人的地址把字母或数字换掉来模仿'+ZN(a.b)+'。'}),
 lookalikesender:a=>({t:'这封邮件并不是'+ZN(a.b)+'发的',y:'它用了'+ZN(a.b)+'的名字，但是从'+a.r+'发出的。'+ZN(a.b)+'的邮件来自'+a.real+'。'}),
 freemail:a=>({t:'自称是公司或机构，却用免费邮箱',y:'发件人用的是个人'+a.r+'邮箱。真正的公司和政府机构会用自己的域名发邮件。'}),
};
// Tagalog sign text
const TN = b => ({'the IRS':'IRS'})[b] || b;
const TL = {
 safeacct:{t:'Pinalilipat kayo ng pera sa isang “ligtas” na account',y:'Walang totoong bangko, ahensya o pulis na mag-uutos sa inyong ilipat ang pera para maprotektahan ito. Laging scam ito.'},
 ticket:{t:'Sinasabing may utang kayong traffic ticket o multa sa DMV',y:'Nagbababala ang FTC na scam ang mga text tungkol sa overdue na ticket, multa sa DMV o suspensyon ng lisensya. Hindi naniningil ang korte at DMV sa pamamagitan ng link sa text. Tumawag sa DMV o korte ng inyong estado gamit ang numerong alam na ninyo.'},
 upgrade:{t:'Sinasabing naka-hold ang bayad hangga’t hindi kayo nag-a-upgrade o nagbabayad ng fee',y:'Sinasabi ng mga pekeng email ng “payment app” na naka-hold ang pera hanggang mag-upgrade kayo sa business account o mag-refund sa buyer. Hindi ganito gumagana ang Zelle, Venmo at Cash App. Tingnan ang balanse ninyo sa totoong app.'},
 buyer:{t:'May mga palatandaan ng pekeng buyer',y:'Ang pekeng buyer ay nag-aalok ng higit sa hinihingi ninyo, hindi makipagkita nang personal, nagpapadala ng ibang kukuha, o humihingi ng code para “patunayang totoo kayo”. Makipagkita nang personal at tumanggap ng cash, o gamitin ang sariling checkout ng site.'},
 taxref:{t:'Sinasabing may tax refund na naghihintay sa inyo',y:'Hindi nagte-text o nag-e-email ng link ang IRS at ang tax office ng estado para kunin ang refund. Tingnan ang refund ninyo sa irs.gov o sa tax website ng inyong estado, na kayo mismo ang nag-type.'},
 points:{t:'Sinasabing mag-e-expire na ang reward points ninyo',y:'Karaniwang panloloko ang mga text tungkol sa nag-e-expire na points na may kasamang link. Tingnan ang points ninyo sa sariling app ng bangko o tindahan.'},
 loan:{t:'Sinasabing aprubado kayo sa loan na hindi ninyo inaplayan',y:'Ang biglaang aprubadong loan ay kadalasang humahantong sa “upfront fee”. Hindi naniningil ng fee ang totoong nagpapautang bago ibigay ang loan.'},
 utility:{t:'Sinasabing puputulan kayo ng kuryente, tubig o gas',y:'Nagpapadala muna ng sulat ang mga utility company at hindi humihingi ng agarang bayad sa gift card, app o link. Tawagan ang numerong nasa bill ninyo.'},
 medicare:{t:'Tungkol ito sa Medicare o libreng gamit pang-medikal',y:'Hindi tatawag, magte-text o mag-e-email ang Medicare para hingin ang numero ninyo o mag-alok ng libreng gamit o test. Kayo mismo ang tumawag sa 1-800-MEDICARE o pumunta sa medicare.gov.'},
 boss:{t:'Kakaibang pakiusap, baka mula sa isang “boss” o kaibigan',y:'Nagpapanggap ang mga scammer na boss, pastor o kaibigan na “nasa meeting” at may mabilis na pakiusap, kadalasan gift cards. Tawagan sila sa numerong alam na ninyo para makasiguro.'},
 notmine:{t:'Sinasabing siningil kayo sa bagay na hindi ninyo binili',y:'Gusto ng mga pekeng invoice at resibo na mataranta kayo at tumawag sa kanilang “support” number. Tingnan na lang ang account ninyo sa totoong app o website.'},
 qr:{t:'Pinapa-scan kayo ng QR code',y:'Ang QR code ay nakatagong link. Naglalagay ang mga scammer ng peke sa mga parking meter at sa mga mensahe. Kayo na mismo ang mag-type ng website.'},
 newnum:{t:'Galing sa bagong numero at nagsasabing kakilala ninyo',y:'Bago sumagot o magpadala ng kahit ano, kumpirmahin sa taong iyon gamit ang numerong mayroon na kayo.'},
 rental:{t:'Hindi maipakita ng may-ari ang bahay nang personal',y:'Gumagamit ng litrato ng totoong bahay ang mga pekeng paupahan. Laging malayo ang “may-ari” at humihingi ng deposito bago ninyo makita ang loob. Magbayad lang kapag nakapasok na kayo at alam na ninyo kung sino ang may-ari.'},
 pet:{t:'Nagbebenta ng alagang hayop na hindi ninyo makikita nang personal',y:'Gumagamit ng nakaw na litrato ang mga puppy scam, saka magdadagdag ng bayad sa “shipping”, “crate” o “insurance”. Tingnan ang hayop nang personal, o sa video call, bago magbayad ng kahit ano.'},
 onlypay:{t:'Tumatanggap lang ng bayad na hindi na mababawi',y:'Tumatanggap ng karaniwang bayad na may proteksyon sa buyer ang tapat na nagbebenta. Ang “Zelle, Cash App o gift cards lang” mula sa hindi kakilala ay karaniwang palatandaan ng pekeng benta.'},
 fee:{t:'Humihingi ng bayad bago kayo makatanggap ng isang bagay',y:'Ang pagbabayad ng fee para makuha ang premyo, grant, loan, trabaho o refund ay mismong ang scam. Hindi naniningil ang totoo para makuha ninyo ito.'},
 invoice:{t:'Biglaang bill o renewal na may kasamang phone number',y:'Gusto ng mga pekeng invoice mula sa “Norton”, “Geek Squad”, “PayPal” o “Amazon” na tumawag kayo para sa refund. Susubukan ng sasagot na makapasok sa computer o bangko ninyo. Tingnan na lang ang account ninyo sa totoong website.'},
 payroll:{t:'Pinapapalitan ang direct deposit o payroll details ninyo',y:'Nagpapadala ang mga kriminal ng pekeng email mula sa “HR” o “payroll” para nakawin ang sahod. Kumpirmahin muna sa HR nang personal o sa numerong alam na ninyo bago magpalit ng kahit ano.'},
 charity:{t:'Humihingi ng donasyon sa payment app',y:'May sariling website at nagbibigay ng resibo ang totoong charity. Karaniwang scam ang mga panawagan para sa sakuna na humihingi ng Cash App, Zelle, gift cards o crypto. Mag-donate sa charity na kilala na ninyo.'},
 remote:{t:'Gusto nitong mag-install kayo ng remote access app',y:'Ang mga app tulad ng AnyDesk o TeamViewer ay nagpapahintulot sa hindi kakilala na kontrolin ang computer at bank account ninyo. Hindi kayo biglang kokontakin ng totoong support para hingin ito.'},
 sext:{t:'Sinasabing may nakakahiyang video sila ninyo',y:'Ipinapadala ang mga blackmail email na ito sa milyon-milyong tao. Halos wala talaga silang hawak. Huwag sumagot at huwag magbayad.'},
 crypto:{t:'Humihingi ng crypto o pinapagamit kayo ng Bitcoin machine',y:'Mga scammer lang ang nagpapabayad sa crypto o nagpapasok ng cash sa Bitcoin ATM. Kapag naipadala na, wala na.'},
 gift:{t:'Pinababayad kayo gamit ang gift cards',y:'Walang totoong negosyo, bangko o opisina ng gobyerno na tumatanggap ng bayad sa gift cards. Scammer ang sinumang humihingi ng numero ng gift card.'},
 secret:{t:'Humihingi ng pribadong impormasyon',y:'Hindi hinihingi ng totoong bangko at kompanya ang password, PIN, Social Security number ninyo o ang mga code na tine-text nila sa inyo. Ang humihingi ng code ay sinusubukang pasukin ang account ninyo.'},
 wire:{t:'Pinapa-wire kayo ng pera o pinapapadala ng cash',y:'Halos imposibleng mabawi ang perang na-wire at ang cash na ipinadala sa courier o koreo. Kaya ito ang hinihingi ng mga scammer.'},
 threat:{t:'Tinatakot kayo',y:'Ang pagbanggit ng pag-aresto, demanda, deportasyon o pagsasara ng account ay para matakot kayo at kumilos agad. Hindi nananakot ang pulis at mga ahensya ng gobyerno sa text, email o telepono.'},
 delivery:{t:'Sinasabing may problema sa isang package',y:'Isa sa pinakakaraniwang scam ang pekeng delivery text. Hindi nagte-text ng link ang mga carrier para magbayad ng fee o ayusin ang address. Tingnan ang tracking sa sariling app o website ng carrier.'},
 toll:{t:'Sinasabing may hindi pa nababayarang toll kayo',y:'Nagbababala ang FTC na halos laging scam ang mga text na ito tungkol sa toll. Tingnan ang toll account ninyo sa website ng toll agency, na kayo mismo ang nag-type.'},
 prize:{t:'Sinasabing nanalo kayo',y:'Kung hindi kayo sumali, hindi kayo nanalo. Hindi kailanman pinababayad ng fee o hinihingi ang bank details para makuha ang totoong premyo.'},
 family:{t:'Nagsasabing kapamilya ninyo na may bagong numero o may problema',y:'Nagpapanggap ang mga scammer na apo o ibang kamag-anak na nasa gipit. Tawagan ang taong iyon sa numerong mayroon na kayo, o tumawag sa ibang kamag-anak, bago magpadala ng kahit ano.'},
 invest:{t:'Nangangako ng madaling kita sa investment',y:'Ang garantisado o napakalaking kita ay tanda ng investment scam, ang pinakamalaki ang nananakaw. Walang totoong investment na nangangakong hindi kayo malulugi.'},
 job:{t:'Nag-aalok ng madaling pera para sa simpleng trabaho',y:'Ang alok na trabahong hindi ninyo inaplayan, na malaki ang bayad sa pag-like ng videos o pag-rate ng products, ay task scam. Nauuwi ito sa pagbabayad ninyo para “ma-unlock” ang kita. Huwag kailanman magbayad para mabayaran.'},
 recovery:{t:'Nag-aalok na bawiin ang nawalang pera',y:'Ang mga nawalan ng pera sa scam ay madalas tinatarget ulit ng pekeng “recovery” service. Hindi naniningil ang totoong ahensya para maibalik ang pera ninyo.'},
 overpay:{t:'Sinasabing nasobrahan ang bayad sa inyo at pinapabalik ang pera',y:'Sa overpayment scam, tatalbog mamaya ang unang bayad, at sarili ninyong pera ang naibalik ninyo. Hintaying makumpirma ng bangko ang bayad bago magbalik ng pera.'},
 tech:{t:'Sinasabing may virus ang device ninyo o siningil kayo',y:'Gusto ng mga pekeng babala ng virus at pekeng renewal bill na tumawag kayo sa “support”. Hindi kayo kinokontak ng Microsoft, Apple o mga tindahan para ayusin ang computer ninyo.'},
 p2p:{t:'Pinababayad kayo sa payment app',y:'Parang cash ang bayad sa Zelle, Cash App o Venmo at mahirap bawiin. Gamitin lang ang mga ito sa mga taong kilalang-kilala ninyo.'},
 fraud:{t:'Isang alerto tungkol sa “kahina-hinalang singil”',y:'Nagpapadala rin nito ang totoong bangko, kaya ginagaya ito ng mga scammer. Huwag gamitin ang anumang numero o link sa mensahe. Tawagan ang numero sa likod ng card ninyo.'},
 verify:{t:'Pinapa-“verify” o pinapa-“update” ang account ninyo',y:'Pinakukumpirma ng mga phishing na mensahe ang detalye ninyo sa link nila. Buksan na lang ang app ng kompanya o kayo mismo ang mag-type ng website nila.'},
 secrecy:{t:'Pinalilihim ito sa inyo',y:'Sinasabihan kayo ng mga scammer na huwag sabihin sa pamilya o sa bangko, dahil mahahalata nila ang scam. Kausapin muna ang taong pinagkakatiwalaan ninyo.'},
 relief:{t:'Nag-aalok ng pera mula sa gobyerno o pag-aalis ng utang',y:'Hindi nagte-text o tumatawag ang mga ahensya ng gobyerno para mamigay ng grant, at hindi kailanman naniningil ng fee para matanggap ito.'},
 romance:{t:'May mga palatandaan ng romance scam',y:'Ang mga scammer na nagpapanggap na sundalo, doktor o manggagawa sa ibang bansa ay kumukuha ng tiwala, umiiwas sa video call, saka mangangailangan ng pera para sa fees o pamasahe.'},
 official:{t:'Nagsasabing pulis, embahada o opisina ng gobyerno',y:'Nagpapanggap ang mga scammer na pulis, konsulado at ahensya ng gobyerno, at madalas sinasabing sangkot sa krimen ang ID o bank account ninyo. Hindi tumatawag o nagte-text ang totoong opisyal para humingi ng pera o pribadong impormasyon. Ibaba ang telepono at hanapin ninyo mismo ang numero ng opisina.'},
 urgent:{t:'Minamadali kayo',y:'Minamadali kayo ng mga scammer para hindi kayo makahinto at makapag-check. Binibigyan kayo ng oras ng totoong kompanya.'},
 app:{t:'Gusto nitong ilipat ang usapan sa ibang app',y:'Kapag lumipat sa WhatsApp o Telegram, napapalayo kayo sa platform na puwedeng magbabala sa inyo o mag-block sa scammer.'},
 stranger:{t:'Magiliw na mensahe mula sa hindi kakilala',y:'May mga scam na nagsisimula sa “maling numero” o biglaang pagbati, nagiging pagkakaibigan, saka alok na investment. Pinakaligtas na huwag sumagot.'},
 generic:{t:'Hindi nito ginagamit ang pangalan ninyo',y:'Sabay-sabay na ipinapadala sa libo-libong tao ang mga mensaheng “Mahal na customer”. Kadalasan alam ng mga kompanyang kinakausap ninyo ang pangalan ninyo.'},
 click:{t:'Pinipilit kayong i-tap ang link',y:'Huwag i-tap. Buksan ang app ng kompanya o kayo mismo ang mag-type ng website nila.'},
 call:{t:'Pinapatawag kayo sa numerong nasa mensahe',y:'Inilalagay ng mga scammer ang sarili nilang numero sa mensahe. Hanapin ninyo mismo ang numero sa statement, sa card ninyo o sa opisyal na website.'},
 ip:{t:'Ang link ay sunud-sunod na numero, hindi pangalan ng website',y:'Ginagamit ng totoong kompanya ang pangalan ng sarili nilang website, hindi address na puro numero. Itinatago nito kung sino ang nasa likod ng link.'},
 puny:{t:'Gumagamit ang link ng mga nakabalatkayong letra',y:'Gumagamit ang web address ng mga espesyal na character na puwedeng magmukhang kapareho ng pangalan ng totoong site.'},
 atsign:{t:'Ginawa ang link para linlangin ang mata',y:'Sa isang link, hindi binibilang ang lahat ng nasa unahan ng @. Ang totoong site ay ang bahagi pagkatapos nito.'},
 short:{t:'Pinaikli ang link kaya hindi makita kung saan ito papunta',y:'Itinatago ng maiikling link ang totoong address. Bihirang gumamit nito ang mga kompanya sa mensahe tungkol sa account o bayad.'},
 tld:a=>({t:'Kakaiba ang dulo ng web address',y:'Ang mga dulong tulad ng .'+a.tld+' ay mura at gustong-gusto ng mga scammer. Ang malalaking kompanya at ahensya ay gumagamit ng address na makikilala ninyo, gaya ng .com o .gov.'}),
 fakename:a=>({t:'Mali ang baybay ng pangalan ng kompanya sa link',y:'Ginagaya ng address ang '+TN(a.b)+' sa pagpapalit ng mga letra o numero. Pekeng site ito na ginawang mukhang totoo.'}),
 lookalike:a=>({t:'Nagpapanggap ang link na website ng '+TN(a.b),y:'Ginagamit nito ang pangalang '+TN(a.b)+' pero ang website ay talagang '+a.r+'. Ang totoong site ng '+TN(a.b)+' ay '+a.real+'.'}),
 mismatch:a=>({t:'Sinasabing galing sa '+TN(a.b)+', pero iba ang pinupuntahan ng link',y:'Binabanggit ng mensahe ang '+TN(a.b)+' pero papunta ang link sa '+a.r+', hindi sa '+a.real+'.'}),
 govlink:a=>({t:'Sinasabing galing sa ahensya ng gobyerno, pero hindi .gov site ang link',y:'Nagtatapos sa .gov ang mga website ng gobyerno ng US. Papunta ang link na ito sa '+a.r+'.'}),
 fakesender:a=>({t:'Mali ang baybay ng pangalan ng kompanya sa email address',y:'Ginagaya ng address ng nagpadala ang '+TN(a.b)+' sa pagpapalit ng mga letra o numero.'}),
 lookalikesender:a=>({t:'Hindi talaga galing sa '+TN(a.b)+' ang email',y:'Ginagamit nito ang pangalang '+TN(a.b)+' pero ipinadala mula sa '+a.r+'. Ang '+TN(a.b)+' ay nag-e-email mula sa '+a.real+'.'}),
 freemail:a=>({t:'Nagsasabing kompanya o ahensya pero gumagamit ng libreng email',y:'Personal na '+a.r+' address ang gamit ng nagpadala. Ang totoong kompanya at opisina ng gobyerno ay nag-e-email mula sa sarili nilang domain.'}),
};
// Phone numbers. Area codes from the FTC's "one-ring" scam warning: they look like U.S. numbers but are
// international, often in the Caribbean. Places are their standard North American Numbering Plan assignments.
// The FCC also warns about late-night calls from the +222 (West African) country code.
// Names per language: [en, es, vi, zh, tl]. PLIN adds the article a sentence needs ("in the Dominican Republic").
const PLACES = {
 '268':['Antigua and Barbuda','Antigua y Barbuda','Antigua và Barbuda','安提瓜和巴布达','Antigua at Barbuda'],
 '284':['British Virgin Islands','Islas Vírgenes Británicas','Quần đảo Virgin thuộc Anh','英属维尔京群岛','British Virgin Islands'],
 '473':['Grenada','Granada','Grenada','格林纳达','Grenada'],
 '649':['Turks and Caicos Islands','Islas Turcas y Caicos','Quần đảo Turks và Caicos','特克斯和凯科斯群岛','Turks at Caicos Islands'],
 '664':['Montserrat','Montserrat','Montserrat','蒙特塞拉特','Montserrat'],
 '767':['Dominica','Dominica','Dominica','多米尼克','Dominica'],
 '809':['Dominican Republic','República Dominicana','Cộng hòa Dominica','多米尼加共和国','Dominican Republic'],
 '829':['Dominican Republic','República Dominicana','Cộng hòa Dominica','多米尼加共和国','Dominican Republic'],
 '849':['Dominican Republic','República Dominicana','Cộng hòa Dominica','多米尼加共和国','Dominican Republic'],
 '876':['Jamaica','Jamaica','Jamaica','牙买加','Jamaica']
};
const PLX = {en:0, es:1, vi:2, zh:3, tl:4};
const THE_EN = ['284','649','809','829','849'], ART_ES = {'284':'las ','649':'las ','809':'la ','829':'la ','849':'la '};
function place(code, lang, withArticle){
 const p = PLACES[code]; if (!p) return null;
 const l = PLX[lang] == null ? 0 : PLX[lang], n = p[l];
 if (!withArticle) return n;
 return l === 0 ? (THE_EN.includes(code) ? 'the ' : '') + n : l === 1 ? (ART_ES[code] || '') + n : n;
}
// A phone number written U.S. style: optional +1 or 1, then (876) or 876 with a separator, 555, separator, 0123.
// With +1 the separators may be left out. Not inside a longer run of digits, and not after $ # / . , @ or a letter,
// so prices, dates, zip codes, order and tracking numbers don't count.
const NANP = /(?<![\w$#\/.,@+]|\d[\s.-])(?:\+\s?1[\s.-]?(?:\((\d{3})\)|(\d{3}))[\s.-]?\d{3}[\s.-]?\d{4}|(?:1[\s.-]?)?(?:\((\d{3})\)[\s.-]?|(\d{3})[\s.-])\d{3}[\s.-]\d{4})(?![\w]|[.-]\d|\s\d)/g;
const CC222 = /(?<![\w$#\/.,@+]|\d[\s.-])(?:\+\s?|011[\s.-]?)222[\s.-]?(?:\d[\s.-]?){6,9}\d(?![\w]|[.-]\d|\s\d)/g;
function phoneSigns(text, add){
 let m; NANP.lastIndex = 0;
 while ((m = NANP.exec(text))) { const c = m[1] || m[2] || m[3] || m[4]; if (PLACES[c]) add(c, [m.index, m.index + m[0].length]); }
 CC222.lastIndex = 0;
 while ((m = CC222.exec(text))) add('+222', [m.index, m.index + m[0].length]);
}
const INTL_EN = a => a.code === '+222'
 ? {t:'It has a phone number with the +222 country code, in West Africa', y:'The FCC warns about late-night calls from the +222 country code. It’s an international number, so calling back can cost you money. Don’t call back a number you don’t know.'}
 : {t:'It has a phone number with area code ' + a.code + ', which is in ' + place(a.code, 'en', true), y:'Area code ' + a.code + ' looks like a U.S. number, but it’s an international number. The FTC warns about “one-ring” scam calls from area codes like this, often in the Caribbean. Calling back can cost you money. Don’t call back a number you don’t know.'};
// A number someone typed in. kind: caribbean (an area code on the FTC list), intl222, intl (+ or 011 and not +1), us (an ordinary
// 10-digit number), bad (not a phone number). Nothing here says an ordinary number is safe: caller ID can be faked.
function phone(str, lang){
 const s = String(str == null ? '' : str).replace(/[  ]/g, ' ').replace(/[‐-―−]/g, '-').trim();
 const bad = {ok:false, kind:'bad'};
 if (!s || !/^\+?[\d\s().-]+$/.test(s) || /\+/.test(s.slice(1))) return bad;
 const d = s.replace(/\D/g, ''), plus = s[0] === '+';
 const nanp = n => { const c = n.slice(0, 3); if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(n)) return bad;
  return PLACES[c] ? {ok:true, kind:'caribbean', code:c, place:place(c, lang), placeIn:place(c, lang, true), digits:n} : {ok:true, kind:'us', code:c, digits:n}; };
 if (plus || /^011/.test(d)) {
  const n = plus ? d : d.slice(3);
  if (plus && n[0] === '1') return n.length === 11 ? nanp(n.slice(1)) : bad;
  if (/^222/.test(n)) return n.length >= 9 && n.length <= 13 ? {ok:true, kind:'intl222', code:'222', digits:n} : bad;
  return n.length >= 7 && n.length <= 15 && n[0] !== '0' ? {ok:true, kind:'intl', digits:n} : bad;
 }
 if (d.length === 11 && d[0] === '1') return nanp(d.slice(1));
 if (d.length === 10) return nanp(d);
 return bad;
}
ES.intlcode = a => a.code === '+222'
 ? {t:'Tiene un número de teléfono con el código de país +222, de África Occidental', y:'La FCC advierte sobre llamadas a altas horas de la noche desde el código de país +222. Es un número internacional, así que devolver la llamada le puede costar dinero. No devuelva llamadas a números que no conoce.'}
 : {t:'Tiene un número de teléfono con código de área ' + a.code + ', que está en ' + place(a.code, 'es', true), y:'El código de área ' + a.code + ' parece de EE. UU., pero es un número internacional. La FTC advierte sobre llamadas de estafa de “un solo timbre” desde códigos de área como este, a menudo del Caribe. Devolver la llamada le puede costar dinero. No devuelva llamadas a números que no conoce.'};
VI.intlcode = a => a.code === '+222'
 ? {t:'Có số điện thoại mang mã quốc gia +222, ở Tây Phi', y:'FCC cảnh báo về những cuộc gọi lúc khuya từ mã quốc gia +222. Đây là số quốc tế, nên gọi lại có thể làm quý vị tốn tiền. Đừng gọi lại số mà quý vị không biết.'}
 : {t:'Có số điện thoại mang mã vùng ' + a.code + ', thuộc ' + place(a.code, 'vi', true), y:'Mã vùng ' + a.code + ' trông giống số ở Mỹ, nhưng thật ra là số quốc tế. FTC cảnh báo về các cuộc gọi lừa đảo “đổ chuông một tiếng” từ những mã vùng như thế này, thường ở vùng Caribe. Gọi lại có thể làm quý vị tốn tiền. Đừng gọi lại số mà quý vị không biết.'};
ZH.intlcode = a => a.code === '+222'
 ? {t:'含有国家代码为+222的电话号码，属于西非', y:'FCC提醒大家小心深夜来自+222国家代码的电话。这是国际号码，回拨可能会让您花钱。不认识的号码不要回拨。'}
 : {t:'含有区号为' + a.code + '的电话号码，这个区号属于' + place(a.code, 'zh', true), y:'区号' + a.code + '看起来像美国号码，其实是国际号码。FTC提醒，有一种“响一声”的诈骗电话就来自这样的区号，常常在加勒比地区。回拨可能会让您花钱。不认识的号码不要回拨。'};
TL.intlcode = a => a.code === '+222'
 ? {t:'May numero ng telepono na may +222 na country code, sa West Africa', y:'Nagbababala ang FCC tungkol sa mga tawag sa dis-oras ng gabi mula sa +222 na country code. International number ito, kaya puwede kayong magastusan kapag tumawag pabalik. Huwag tawagan pabalik ang numerong hindi ninyo kilala.'}
 : {t:'May numero ng telepono na may area code ' + a.code + ', na nasa ' + place(a.code, 'tl', true), y:'Mukhang numero sa U.S. ang area code ' + a.code + ', pero international number ito. Nagbababala ang FTC tungkol sa mga “one-ring” na scam call mula sa mga area code na tulad nito, madalas sa Caribbean. Puwede kayong magastusan kapag tumawag pabalik. Huwag tawagan pabalik ang numerong hindi ninyo kilala.'};
// ---- Hidden sender details ----
// People can paste an email's full original text (Gmail "Show original", Outlook "View message source" or
// "View message details", Apple Mail "All Headers"). A header block is a run of "Name: value" lines (with folded
// continuation lines that start with a space or tab) that has a From line, at least three fields, and at least
// one field only real mail headers have (Received, Authentication-Results, Message-ID and so on), or Gmail's
// SPF/DKIM/DMARC summary. Header-like lines anywhere else, like a forwarded "From:" in a message, are ignored.
const HSTRONG = /^(received|authentication-results|arc-authentication-results|received-spf|return-path|message-id|dkim-signature|delivered-to|mime-version|x-originating-ip|x-received|x-google-smtp-source|arc-seal|arc-message-signature|x-ms-exchange-[a-z0-9-]+|x-mailer)$/i;
const HSUMMARY = /^(SPF|DKIM|DMARC)$/;
const HFIELD = /^([A-Za-z][A-Za-z0-9-]{0,60}):(?!\/\/)[ \t]*(.*)$/;
const FREEMAIL = ['gmail.com','googlemail.com','yahoo.com','hotmail.com','outlook.com','aol.com','icloud.com','me.com','proton.me','protonmail.com','mail.com','gmx.com','live.com','msn.com','ymail.com','zoho.com','yandex.com'];
// Other domains a brand really sends email from, beyond the ones in BRANDS.
const HMORE = {'Cash App':['square.com','squareup.com'],'Apple':['me.com'],'Chase':['jpmorgan.com','jpmchase.com'],'Microsoft':['microsoftstore.com','xbox.com'],'Google':['youtube.com','googlemail.com'],'Facebook':['instagram.com'],'Instagram':['facebookmail.com','facebook.com'],'Norton':['nortonlifelock.com'],'Medicare':['hhs.gov','cms.gov'],'Venmo':['paypal.com']};
const HSAFE = b => b[3].concat(HMORE[b[0]] || []);
// Words that can sit next to a company name in a sender name without making it a person's name ("Chase Online Banking").
const HGENERIC = /^(the|from|of|and|by|at|on|for|team|support|service|services|customer|customers|care|help|helpdesk|desk|center|centre|alert|alerts|security|account|accounts|billing|notification|notifications|notice|notices|no-?reply|do-?not-?reply|online|bank|banking|official|department|dept|fraud|prevention|protection|info|information|mail|email|update|updates|payment|payments|rewards|card|cards|member|members|prime|store|shop|shipping|delivery|express|tracking|order|orders|support-team|inc|llc|corp|co|com|net|org|us|usa|america|na|n\.a|id|pay|cloud|wallet|verification|verify|admin|administrator|safety|sign-?in|login|secure|services?)$/i;
function hdecode(s){
 // =?UTF-8?B?...?= and =?UTF-8?Q?...?= words in names and subjects
 return s.replace(/\?=\s+=\?/g, '?==?').replace(/=\?([\w-]+)\?([BbQq])\?([^?]*)\?=/g, (all, cs, enc, data) => {
  try {
   let bytes;
   if (enc === 'B' || enc === 'b') { const bin = typeof atob === 'function' ? atob(data) : Buffer.from(data, 'base64').toString('binary'); bytes = Uint8Array.from(bin, c => c.charCodeAt(0)); }
   else { const q = data.replace(/_/g, ' '); const out = []; for (let i = 0; i < q.length; i++) { if (q[i] === '=' && /^[0-9a-f]{2}$/i.test(q.substr(i + 1, 2))) { out.push(parseInt(q.substr(i + 1, 2), 16)); i += 2; } else out.push(q.charCodeAt(i) & 255); } bytes = Uint8Array.from(out); }
   return new TextDecoder(cs.toLowerCase()).decode(bytes);
  } catch (e) { return all; }
 });
}
function haddr(v){
 // "Name" <a@b.com>, Name <a@b.com>, a@b.com (Name), a@b.com
 const out = [];
 const re = /<\s*([^<>\s@]+@[^<>\s@]+)\s*>|([A-Za-z0-9._%+'=-]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,})/g; let m;
 while ((m = re.exec(v))) {
  const addr = (m[1] || m[2]).toLowerCase().replace(/[>.,;]+$/, ''), dom = addr.split('@').pop();
  if (!/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/.test(dom)) continue;
  let name = '';
  if (m[1]) { const before = v.slice(0, m.index); const cut = before.lastIndexOf(','); name = before.slice(cut + 1).trim().replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1').trim(); }
  else { const after = /^\s*\(([^)]*)\)/.exec(v.slice(m.index + m[0].length)); if (after) name = after[1].trim(); }
  out.push({addr, domain: dom, reg: reg(dom), name: hdecode(name)});
 }
 return out;
}
function hblocks(text){
 const lines = []; let at = 0;
 for (const l of text.split('\n')) { lines.push({s: l.replace(/\r$/, ''), a: at, b: at + l.length}); at += l.length + 1; }
 const blocks = []; let cur = null;
 const close = () => { if (cur) blocks.push(cur); cur = null; };
 for (const ln of lines) {
  const m = HFIELD.exec(ln.s);
  if (m) { if (!cur) cur = {fields: [], a: ln.a, b: ln.b}; cur.fields.push({name: m[1], low: m[1].toLowerCase(), value: m[2], a: ln.a, b: ln.b}); cur.b = ln.b; continue; }
  if (cur && /^[ \t]+\S/.test(ln.s)) { const f = cur.fields[cur.fields.length - 1]; f.value += ' ' + ln.s.trim(); f.b = ln.b; cur.b = ln.b; continue; }
  close();
 }
 close();
 return blocks.filter(bk => bk.fields.length >= 3 && bk.fields.some(f => f.low === 'from') && bk.fields.some(f => HSTRONG.test(f.name) || HSUMMARY.test(f.name)));
}
const HRES = v => { const m = /^\W*([a-z]+)/i.exec(v || ''); return m ? m[1].toLowerCase() : ''; };
function hparse(text){
 if (!/:/.test(text) || !/^from:/im.test(text)) return null;
 const blocks = hblocks(text);
 if (!blocks.length) return null;
 const fields = blocks.flatMap(b => b.fields);
 const first = n => fields.find(f => f.low === n);
 const fromF = first('from'), subjF = first('subject');
 const from = fromF ? haddr(fromF.value)[0] || null : null;
 const replyF = first('reply-to'), reply = replyF ? haddr(replyF.value) : [];
 const retF = first('return-path'), ret = retF ? haddr(retF.value)[0] || null : null;
 // Sender checks. The topmost Authentication-Results is the one the receiving mail service added; lower ones can be faked.
 const auth = {spf: '', dkim: '', dmarc: '', source: '', span: null};
 const ar = first('authentication-results');
 if (ar) {
  const v = ar.value.replace(/\([^()]*\)/g, ' '); let m; const dk = []; const re = /\b(spf|dkim|dmarc)\s*=\s*([a-z]+)/gi;
  while ((m = re.exec(v))) { const k = m[1].toLowerCase(), r = m[2].toLowerCase(); if (k === 'dkim') dk.push(r); else if (!auth[k]) auth[k] = r; }
  auth.dkim = dk.includes('pass') ? 'pass' : dk[0] || '';
  auth.source = 'Authentication-Results'; auth.span = [ar.a, ar.b];
 }
 const rs = first('received-spf');
 if (!auth.spf && rs) { auth.spf = HRES(rs.value); if (!auth.span) { auth.source = 'Received-SPF'; auth.span = [rs.a, rs.b]; } }
 for (const k of ['spf', 'dkim', 'dmarc']) {
  const f = fields.find(x => x.name === k.toUpperCase());
  if (!auth[k] && f) { auth[k] = HRES(f.value); if (!auth.span) { auth.source = 'summary'; auth.span = [f.a, f.b]; } }
 }
 // Sender checks that point at different lines: highlight each failing line.
 const authSpans = k => { const out = []; if (ar && new RegExp('\\b' + k + '\\s*=', 'i').test(ar.value)) out.push([ar.a, ar.b]); else if (k === 'spf' && rs) out.push([rs.a, rs.b]); else { const f = fields.find(x => x.name === k.toUpperCase()); if (f) out.push([f.a, f.b]); } return out; };
 const findings = [];
 const brandOf = d => BRANDS.find(b => HSAFE(b).includes(d));
 const officialAll = BRANDS.flatMap(HSAFE);
 const fromBrandish = from && officialAll.includes(from.reg) ? BRANDS.filter(b => HSAFE(b).includes(from.reg)) : [];
 const BAD = ['fail', 'hardfail', 'permerror'];
 const strong = [], mild = [], spans = [];
 const dmarcPass = auth.dmarc === 'pass';
 if (auth.dmarc === 'fail') { strong.push('DMARC'); spans.push(...authSpans('dmarc')); }
 if (BAD.includes(auth.spf)) { (dmarcPass ? mild : strong).push('SPF'); spans.push(...authSpans('spf')); }
 if (BAD.includes(auth.dkim)) { (dmarcPass ? mild : strong).push('DKIM'); spans.push(...authSpans('dkim')); }
 if (auth.spf === 'softfail' && !dmarcPass) { mild.push('SPF'); spans.push(...authSpans('spf')); }
 if ((auth.dmarc === 'none' || auth.dmarc === 'softfail') && fromBrandish.length) { mild.push('DMARC'); spans.push(...authSpans('dmarc')); }
 const uniq = s => [...new Set(s)].sort((a, b) => ['SPF', 'DKIM', 'DMARC'].indexOf(a) - ['SPF', 'DKIM', 'DMARC'].indexOf(b));
 const dspans = s => s.filter((x, i) => s.findIndex(y => y[0] === x[0] && y[1] === x[1]) === i);
 if (strong.length) findings.push({id: 'hdrfail', w: 3, args: {which: uniq(strong)}, spans: dspans(spans)});
 else if (mild.length) findings.push({id: 'hdrweak', w: 1, args: {which: uniq(mild)}, spans: dspans(spans)});
 if (from) {
  // Replies go somewhere else. For free mail (gmail.com and the like) compare the whole address.
  for (const r of reply) {
   const free = FREEMAIL.includes(from.reg) && r.reg === from.reg;
   const differs = free ? r.addr !== from.addr : r.reg !== from.reg;
   const sameBrand = BRANDS.some(b => HSAFE(b).includes(from.reg) && HSAFE(b).includes(r.reg));
   if (differs && !sameBrand) { findings.push({id: 'hdrreply', w: 2, args: {from: free ? from.addr : from.reg, reply: free ? r.addr : r.reg}, spans: [[replyF.a, replyF.b]]}); break; }
  }
  // Bounces go somewhere else: common with mailing services, so only a note.
  if (ret && ret.reg !== from.reg && !BRANDS.some(b => HSAFE(b).includes(from.reg) && HSAFE(b).includes(ret.reg)))
   findings.push({id: 'hdrreturn', w: 0, note: true, args: {from: from.reg, ret: ret.reg}, spans: [[retF.a, retF.b]]});
  // The name shown says it's a company, but the address isn't that company's.
  const nm = from.name;
  if (nm && !officialAll.includes(from.reg)) {
   const b = BRANDS.find(x => x[1].test(nm));
   if (b) {
    const rest = nm.replace(b[1], ' ').replace(/[®™©]/g, ' ').split(/[\s,.:;|&()\/'"!-]+/).filter(Boolean);
    if (rest.every(w => HGENERIC.test(w) || /^\d+$/.test(w) || BRANDS.some(x => x[1].test(w))))
     findings.push({id: 'hdrbrand', w: 3, args: {b: b[0], d: from.reg, real: b[3][0]}, spans: [[fromF.a, fromF.b]], fromSpan: [fromF.a, fromF.b]});
   }
  }
 }
 // The body scan sees the From and Subject lines but not the rest of the header blocks.
 const keep = [fromF, subjF].filter(Boolean).map(f => [f.a, f.b]);
 let masked = '';
 { let at = 0; const hide = blocks.map(b => [b.a, b.b]);
  for (const [a, b] of hide) {
   masked += text.slice(at, a); let seg = '';
   for (let i = a; i < b; i++) { const c = text[i]; seg += c === '\n' || keep.some(k => i >= k[0] && i < k[1]) ? c : ' '; }
   masked += seg; at = b;
  }
  masked += text.slice(at);
 }
 return {from, replyTo: reply, returnPath: ret, subject: subjF ? hdecode(subjF.value) : '', auth: {spf: auth.spf, dkim: auth.dkim, dmarc: auth.dmarc, source: auth.source}, blocks: blocks.map(b => [b.a, b.b]), findings, masked, fromSpan: fromF ? [fromF.a, fromF.b] : null};
}
const HDR_EN = {
 hdrfail: a => ({t: 'The email failed the checks that show who really sent it', y: 'The hidden details show it failed ' + a.which.join(' and ') + '. These checks confirm an email really came from the address in the “From” line. A failure often means someone is pretending to be that sender.'}),
 hdrweak: a => ({t: 'One sender check didn’t fully pass', y: 'The hidden details show a weak result for ' + a.which.join(' and ') + '. Some real emails have this too, so on its own it’s only a small sign.'}),
 hdrreply: a => ({t: 'Replies would go to a different address', y: 'It comes from ' + a.from + ', but if you reply, your answer goes to ' + a.reply + '. Scammers do this so your reply reaches them.'}),
 hdrbrand: a => ({t: 'The sender name says ' + a.b + ', but the email address doesn’t', y: 'The name shown is ' + a.b + ', but the email came from ' + a.d + '. ' + a.b + ' sends email from ' + a.real + '. Anyone can type any name in the “From” line.'}),
 hdrreturn: a => ({t: 'Bounced mail goes to a different address', y: 'Copies that can’t be delivered go to ' + a.ret + ', not ' + a.from + '. Mailing services often do this, so on its own it’s usually fine.'})
};
Object.assign(ES, {
 hdrfail: a => ({t: 'El correo no pasó las pruebas que muestran quién lo envió de verdad', y: 'Los detalles ocultos muestran que falló ' + a.which.join(' y ') + '. Estas pruebas confirman que un correo de verdad viene de la dirección que aparece en la línea “From”. Si fallan, muchas veces alguien se está haciendo pasar por ese remitente.'}),
 hdrweak: a => ({t: 'Una prueba del remitente no pasó del todo', y: 'Los detalles ocultos muestran un resultado débil en ' + a.which.join(' y ') + '. Algunos correos de verdad también lo tienen, así que por sí solo es una señal pequeña.'}),
 hdrreply: a => ({t: 'Las respuestas irían a otra dirección', y: 'El correo viene de ' + a.from + ', pero si usted responde, su respuesta va a ' + a.reply + '. Los estafadores hacen esto para que su respuesta les llegue a ellos.'}),
 hdrbrand: a => ({t: 'El nombre del remitente dice ' + nom(a.b) + ', pero la dirección de correo no', y: 'El nombre que aparece es ' + nom(a.b) + ', pero el correo vino de ' + a.d + '. ' + Cap(nom(a.b)) + ' manda sus correos desde ' + a.real + '. Cualquiera puede escribir cualquier nombre en la línea “From”.'}),
 hdrreturn: a => ({t: 'El correo rebotado va a otra dirección', y: 'Las copias que no se pueden entregar van a ' + a.ret + ', no a ' + a.from + '. Los servicios de envío de correos hacen esto a menudo, así que por sí solo normalmente no es nada.'})
});
Object.assign(VI, {
 hdrfail: a => ({t: 'Email này không vượt qua các bước kiểm tra cho biết ai thật sự gửi nó', y: 'Phần thông tin ẩn cho thấy email không đạt ' + a.which.join(' và ') + '. Các bước kiểm tra này xác nhận email thật sự đến từ địa chỉ ghi ở dòng “From”. Nếu không đạt, thường là có người đang giả làm người gửi đó.'}),
 hdrweak: a => ({t: 'Một bước kiểm tra người gửi chưa đạt hẳn', y: 'Phần thông tin ẩn cho thấy kết quả yếu ở ' + a.which.join(' và ') + '. Một số email thật cũng bị như vậy, nên riêng điều này chỉ là dấu hiệu nhỏ.'}),
 hdrreply: a => ({t: 'Thư trả lời sẽ đi đến một địa chỉ khác', y: 'Email này gửi từ ' + a.from + ', nhưng nếu quý vị trả lời, thư sẽ đi đến ' + a.reply + '. Kẻ lừa đảo làm vậy để thư trả lời của quý vị đến tay họ.'}),
 hdrbrand: a => ({t: 'Tên người gửi ghi là ' + VN(a.b) + ', nhưng địa chỉ email thì không phải', y: 'Tên hiện ra là ' + VN(a.b) + ', nhưng email được gửi từ ' + a.d + '. ' + VN(a.b) + ' gửi email từ ' + a.real + '. Ai cũng có thể gõ bất kỳ tên nào vào dòng “From”.'}),
 hdrreturn: a => ({t: 'Thư bị trả lại sẽ đi đến một địa chỉ khác', y: 'Những bản không gửi được của email này sẽ đi đến ' + a.ret + ', không phải ' + a.from + '. Các dịch vụ gửi thư hàng loạt thường làm vậy, nên riêng điều này thường không sao.'})
});
Object.assign(ZH, {
 hdrfail: a => ({t: '这封邮件没有通过证明真实发件人的检查', y: '隐藏的邮件详情显示它没有通过' + a.which.join('和') + '检查。这些检查用来确认邮件确实来自“From”一栏里的地址。没有通过，常常说明有人在冒充这个发件人。'}),
 hdrweak: a => ({t: '有一项发件人检查没有完全通过', y: '隐藏的邮件详情显示' + a.which.join('和') + '的结果不够可靠。有些真的邮件也会这样，所以单看这一点只是个小迹象。'}),
 hdrreply: a => ({t: '回信会寄到另一个地址', y: '这封邮件来自' + a.from + '，但如果您回复，回信会寄到' + a.reply + '。骗子这样做，是为了让您的回信落到他们手里。'}),
 hdrbrand: a => ({t: '发件人名字写的是' + ZN(a.b) + '，但邮件地址不是', y: '显示的名字是' + ZN(a.b) + '，但邮件是从' + a.d + '发出的。' + ZN(a.b) + '的邮件是从' + a.real + '发出的。任何人都可以在“From”一栏随便写名字。'}),
 hdrreturn: a => ({t: '退回的邮件会寄到另一个地址', y: '这封邮件如果送不到，退信会寄到' + a.ret + '，而不是' + a.from + '。群发邮件的服务常常这样做，所以单看这一点通常没问题。'})
});
Object.assign(TL, {
 hdrfail: a => ({t: 'Hindi pumasa ang email sa mga pagsusuring nagpapakita kung sino talaga ang nagpadala', y: 'Ipinapakita ng mga nakatagong detalye na hindi ito pumasa sa ' + a.which.join(' at ') + '. Kinukumpirma ng mga pagsusuring ito na talagang galing ang email sa address na nasa linyang “From”. Kapag hindi pumasa, kadalasan may nagpapanggap na siya ang nagpadala.'}),
 hdrweak: a => ({t: 'May isang pagsusuri sa nagpadala na hindi lubos na pumasa', y: 'Ipinapakita ng mga nakatagong detalye na mahina ang resulta ng ' + a.which.join(' at ') + '. Nangyayari din ito sa ilang totoong email, kaya maliit na palatandaan lang ito kung ito lang.'}),
 hdrreply: a => ({t: 'Sa ibang address mapupunta ang sagot ninyo', y: 'Galing ito sa ' + a.from + ', pero kapag sumagot kayo, mapupunta ang sagot ninyo sa ' + a.reply + '. Ginagawa ito ng mga scammer para sa kanila mapunta ang sagot ninyo.'}),
 hdrbrand: a => ({t: TN(a.b) + ' ang nakasulat na pangalan ng nagpadala, pero hindi ang email address', y: TN(a.b) + ' ang pangalang nakikita, pero galing ang email sa ' + a.d + '. Sa ' + a.real + ' nagpapadala ng email ang ' + TN(a.b) + '. Kahit sino ay puwedeng mag-type ng kahit anong pangalan sa linyang “From”.'}),
 hdrreturn: a => ({t: 'Sa ibang address napupunta ang mga bumalik na email', y: 'Ang mga kopyang hindi maihatid ay napupunta sa ' + a.ret + ', hindi sa ' + a.from + '. Madalas itong gawin ng mga mailing service, kaya kadalasan ayos lang ito kung ito lang.'})
});
// SC.headers(text, lang): the hidden sender details, or null when the text has no email header block.
function headers(text, lang){
 const H = hparse(String(text == null ? '' : text));
 if (!H) return null;
 const D = {es: ES, vi: VI, zh: ZH, tl: TL}[lang];
 const findings = H.findings.map(f => { const e = (D && D[f.id]) || HDR_EN[f.id], o = e(f.args); return {id: f.id, w: f.w, note: !!f.note, t: o.t, y: o.y, args: f.args, spans: f.spans}; });
 return {from: H.from, replyTo: H.replyTo, returnPath: H.returnPath, subject: H.subject, auth: H.auth, blocks: H.blocks, findings};
}
const TR = {es:ES, vi:VI, zh:ZH, tl:TL};
function check(text,lang){
 // Phones type curly quotes (’ “ ”) and no-break spaces; match them like plain ones. Same length, so highlights still line up.
 text=String(text==null?'':text).replace(/[\u2018\u2019\u201B\u02BC\u2032]/g,"'").replace(/[\u201C\u201D\u201E\u2033]/g,'"').replace(/[\u00A0\u202F]/g,' ');
 // A pasted email's full original: the body rules read only the From and Subject lines of its header block (same length, so highlights line up).
 const H0=hparse(text),orig=text;if(H0)text=H0.masked;
 const fired=[],args={};const add=(id,w,t,y,spans,a)=>{const f=fired.find(x=>x.id===id);if(f){f.spans.push(...spans);return}fired.push({id,w,t,y,spans:[...spans]});if(a)args[id]=a;};
 const ft=fold(text);
 const xon=xlangs(text,lang),vf=xon.vi?vfold(text):null,zt=xon.zh?zfold(text):null;
 for(const r of RULES){
  const spans=[];
  for(const re of r.re){if(re.x&&!xon[re.x])continue;const src=re.x==='vi'?vf.s:re.x==='zh'?zt:(re.es||re.x)?ft:text;re.lastIndex=0;let m;while((m=re.exec(src))){if(!m[0].length){re.lastIndex++;continue}
   if(r.neg&&!re.es&&!re.x){const pre=text.slice(Math.max(0,m.index-14),m.index).toLowerCase();if(/(not|never|n't|no one|nobody|will never)\s*$/.test(pre))continue;if(/wi-?fi|garage|door|gate|locker|alarm|guest network/i.test(m[0]))continue;}
   if(r.neg&&re.es){const pre=ft.slice(Math.max(0,m.index-24),m.index).toLowerCase();if(/(\bno|\bnunca|\bjamas|\bnadie|\bni)\s+((le|les|te|se|lo|la|nos|me|lo|vamos a|va a|debe|debes)\s+)*$/.test(pre))continue;if(/wi-?fi|garaje|puerta|porton|candado|casillero|alarma|red de invitados/i.test(m[0]))continue;}
   if(r.neg&&re.x&&NEGX[re.x].test(src.slice(Math.max(0,m.index-24),m.index).toLowerCase()))continue;
   let a=m.index,b=m.index+m[0].length;if(re.x==='vi'){a=vf.map[a];b=b<vf.s.length?vf.map[b]:text.length;}
   if(!spans.some(x=>x[0]===a&&x[1]===b))spans.push([a,b]);}}
  if(spans.length)add(r.id,r.w,r.t,r.y,spans);
 }
 phoneSigns(text,(code,sp)=>{const o=INTL_EN({code});add('intlcode',3,o.t,o.y,[sp],{code});});
 const has=id=>fired.some(f=>f.id===id);
 const L=links(text);
 const brandsInText=BRANDS.filter(b=>b[1].test(text));
 const asks=ASKS.some(has);
 const officialAll=BRANDS.flatMap(b=>b[3]);
 const xgov=Object.keys(xon).some(lg=>XGOV[lg].test(lg==='vi'?vf.s:lg==='zh'?zt:ft)),gov=GOV.test(text)||xgov;
 for(const l of L){
  const sp=[[l.i,l.e]];
  if(/^\d+\.\d+\.\d+\.\d+$/.test(l.h))add('ip',3,'The link is a string of numbers, not a website name','Real companies use their own website name, not a bare number address. This hides who is behind the link.',sp);
  if(l.h.split('.').some(p=>p.startsWith('xn--')))add('puny',3,'The link uses disguised letters','The web address uses special characters that can look exactly like a real site’s name.',sp);
  if(l.at)add('atsign',3,'The link is built to trick the eye','Everything before the @ sign in a link is ignored. The real site is the part after it.',sp);
  if(SHORT.includes(l.r)||SHORT.includes(l.h))add('short',2,'The link is shortened, so you can’t see where it goes','Short links hide the real address. Companies rarely send them in account or payment messages.',sp);
  if(TLDS.includes(l.tld))add('tld',2,'The web address has an unusual ending','Endings like .'+l.tld+' are cheap and popular with scammers. Big companies and agencies use addresses you’d recognise, like .com or .gov.',sp,{tld:l.tld});
  const toks=l.h.split(/[.-]/);
  if(!officialAll.includes(l.r)){
   for(const b of BRANDS){
    const hit=toks.some(t=>b[2].some(k=>t===k||(k.length>=5&&t.includes(k))));
    const fake=!hit&&toks.some(t=>{const n=norm(t);return n!==t&&b[2].some(k=>n===k||(k.length>=5&&n.includes(k)))});
    if(fake){add('fakename',4,'The link misspells a company name','The address imitates '+b[0]+' with swapped letters or numbers. That’s a fake site made to look real.',sp,{b:b[0]});break;}
    if(hit&&!b[3].includes(l.r)){add('lookalike',4,'The link pretends to be '+b[0]+'’s website','It uses the name '+b[0]+' but the website is really '+l.r+'. '+b[0]+'’s real site is '+b[3][0]+'.',sp,{b:b[0],r:l.r,real:b[3][0]});break;}
   }
  }
  if(asks&&!SHORT.includes(l.r)&&!has('lookalike')&&!has('fakename')){
   const mb=brandsInText.find(b=>!b[3].includes(l.r));
   if(mb&&!brandsInText.some(b=>b[3].includes(l.r)))add('mismatch',3,'It says it’s from '+mb[0]+', but the link goes somewhere else','The message names '+mb[0]+' but the link goes to '+l.r+', not '+mb[3][0]+'.',sp,{b:mb[0],r:l.r,real:mb[3][0]});
  }
  if(asks&&gov&&!/\.gov$/.test(l.h))add('govlink',3,'It says it’s from a government agency, but the link isn’t a .gov site','US government websites end in .gov. This one goes to '+l.r+'.',sp,{r:l.r});
 }
 const FREE=['gmail.com','yahoo.com','hotmail.com','outlook.com','aol.com','icloud.com','proton.me','protonmail.com','mail.com','gmx.com','live.com','msn.com','ymail.com','zoho.com','yandex.com'];
 const EM=/\b[a-z0-9._%+-]+@((?:[a-z0-9-]+\.)+[a-z]{2,})\b/gi;let em;
 const official=BRANDS.flatMap(b=>b[3]);
 while((em=EM.exec(text))){
  const dom=em[1].toLowerCase(),r=reg(dom),sp=[[em.index,em.index+em[0].length]];
  const local=em[0].split('@')[0].toLowerCase();
  const toks=dom.split(/[.-]/);
  if(!official.includes(r)&&!FREE.includes(r)){
   for(const b of BRANDS){
    const hit=toks.some(t=>b[2].some(k=>t===k||(k.length>=5&&t.includes(k))));
    const fake=!hit&&toks.some(t=>{const n=norm(t);return n!==t&&b[2].some(k=>n===k||(k.length>=5&&n.includes(k)))});
    if(fake){add('fakesender',4,'The email address misspells a company name','The sender’s address imitates '+b[0]+' with swapped letters or numbers.',sp,{b:b[0]});break;}
    if(hit){add('lookalikesender',4,'The email address isn’t really from '+b[0],'It uses the name '+b[0]+' but was sent from '+r+'. '+b[0]+' sends email from '+b[3][0]+'.',sp,{b:b[0],r,real:b[3][0]});break;}
   }
  }
  if(FREE.includes(r)){
   const claims=BRANDS.find(b=>b[2].some(k=>local.includes(k)))||(brandsInText.length&&asks?brandsInText[0]:null);
   if(claims||(gov&&asks))add('freemail',3,'It claims to be a company or agency but uses a free email account','The sender is a personal '+r+' address. Real companies and government offices email from their own domain.',sp,{r});
  }
 }
 if(H0)for(const f of H0.findings){
  // a name-versus-address mismatch the sender-address checks already reported on the same From line
  if(f.id==='hdrbrand'&&fired.some(x=>['lookalikesender','fakesender','freemail'].includes(x.id)&&x.spans.some(s=>s[0]<f.fromSpan[1]&&s[1]>f.fromSpan[0])))continue;
  const o=HDR_EN[f.id](f.args);add(f.id,f.w,o.t,o.y,f.spans,f.args);if(f.note)fired.find(x=>x.id===f.id).note=true;
 }
 // weights that depend on context
 const strong=fired.some(f=>f.w>=2&&!['urgent','app','stranger','generic','click','call'].includes(f.id));
 for(const f of fired){
  if(f.id==='urgent'&&(asks&&fired.length>1||L.length))f.w=2;
  if(f.id==='app'&&(has('job')||has('invest')||has('romance')||has('stranger')||has('prize')))f.w=2;
  if((f.id==='call'||f.id==='click'||f.id==='generic')&&!strong&&!L.length&&f.id!=='generic')f.w=0;
  if(f.id==='qr'&&(asks&&fired.length>1))f.w=2;
  if(f.id==='notmine'&&(/\b(you can|please)( safely)? ignore (this|it)\b|password (won'?t|will not) (change|be changed)/i.test(text)||/\bpuede ignorar (este|el) (mensaje|correo)\b/i.test(ft)))f.w=0;
  if(f.id==='newnum'&&(has('p2p')||has('gift')||has('wire')||has('crypto')||has('secret')||/\b(mom|mum|mama|dad|papa|grandma|grandpa|granny|nana|auntie?|uncle)\b/i.test(text)||/\b(mami|papi|abuel[oa]|abuelit[oa]|abue|tia|tio)\b/i.test(ft)||(xon.vi&&XFAM.vi.test(vf.s))||(xon.zh&&XFAM.zh.test(zt))||(xon.tl&&XFAM.tl.test(ft))))f.w=3;
  if(f.id==='p2p'&&(has('rental')||has('pet')||has('onlypay')||/\b(tickets?|for sale|still available|deposit|puppy|puppies|kitten|rent is)\b/i.test(text)||/\b(boletos?|entradas|se vende|en venta|todavia (esta )?disponible|deposito|cachorros?|perritos?|gatitos?|la renta)\b/i.test(ft))&&!/\b(i('ll| will)|we('ll| will)|i just|i already) (send|pay|venmo|zelle)\b/i.test(text)&&!/\b(ya )?(te|le) (lo |los |las )?(mande|envie|pague|pago|devuelvo|hago)\b/i.test(ft))f.w=3;
  if(f.id==='invoice'&&(/\b(geek ?squad|norton|mcafee|lifelock|avast)\b/i.test(text)||/\b(did ?n'?t|did not|not) (authori[sz]e|order|make|recogni[sz]e)|\b(refund|cancel|dispute)\b/i.test(text)||/\bno (autorizo|reconoce|hizo|realizo)\b|\b(reembolso|cancelar\w*|disputa\w*)\b/i.test(ft))&&(has('call')||/\b\d{3}[-. )]\d{3}[-. ]\d{4}\b|\b1 ?8\d\d ?\d{3} ?\d{4}\b/.test(text)))f.w=3;
  if(f.id==='charity'&&(/(?<![\w$])\$[A-Za-z][A-Za-z0-9]{3,}\b|cash ?app|gift card|bitcoin|crypto/i.test(text)||/tarjetas? de regalo|cripto/i.test(ft)))f.w=3;
  if(f.id==='stranger'&&(has('invest')||has('crypto')||has('romance')))f.w=2;
  if(f.id==='secrecy'&&(has('gift')||has('wire')||has('crypto')||has('p2p')||has('family')))f.w=3;
 }
 const sig=fired.filter(f=>f.w>0||f.note).sort((a,b)=>b.w-a.w);
 const score=sig.reduce((a,f)=>a+f.w,0);
 const max=sig.length?sig[0].w:0;
 const level=!orig.trim()?-1:(score>=6||max>=4)?3:score>=3?2:score>=1?1:0;
 const D=TR[lang];if(D)for(const f of sig){const e=D[f.id];if(!e)continue;const o=typeof e==='function'?e(args[f.id]||{}):e;f.t=o.t;f.y=o.y;}
 return {level,score,signs:sig,links:L,brands:brandsInText.map(b=>b[0])};
}
return {check,phone,place,headers,ES,VI,ZH,TL};
})();
if(typeof module!=='undefined')module.exports=SC;
