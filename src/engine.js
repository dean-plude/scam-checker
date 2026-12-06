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
// r8c: a pattern for one of these languages is kept as its text and turned into a RegExp only the first time a text in
// that language is checked (xre below), so a page used in English or Spanish never builds the others. Same patterns, same order.
const XL = (s, lg) => ({x: lg, s, rx: null});
const xre = d => { if (!d.rx) { d.rx = new RegExp(d.s, 'gi'); d.rx.x = d.x; } return d.rx; };
for (const r of RULES) for (const lg of ['vi','zh','tl']) if (XRE[lg][r.id]) r.re.push(...XRE[lg][r.id].map(s => XL(s, lg)));
// a request for a code right after "don't" / "never" is the safe kind ("Don't share this code")
const NEGX = {
 vi:/(\bkhong|\bdung|\bchua|\bnghiem cam|\bkhong bao gio|\bkhong duoc|\btuyet doi khong)\s+((nen|duoc|bao gio|bao gio duoc|tu y|voi ai|ai)\s+)*$/,
 zh:/(勿|不要|别|切勿|绝不|不会|严禁|不可|不得|不能)[将把向跟对给]?\s*$/,
 tl:/(\bhuwag|\bwag|\bhindi|\bnever|\bdi|\bbawal)\s+((po|itong|ito|nyo|mo|ninyo|niyo|kailanman|namin|kami)\s+)*$/
};
// Korean patterns (r7b). They run only when the page is in Korean or the text has Hangul in it, so results in the other
// languages never change. Korean is written with or without spaces between words ("안전 계좌", "안전계좌"), so the
// patterns run on a copy with the spaces between two Hangul letters taken out (kfold, with a map back for highlights),
// and are written with no spaces. No \b: it doesn't work with Hangul. Every gap is bounded ({0,n}).
const K = '[^.!?。\\n]';
XRE.ko = {
 safeacct:["안전(한)?계좌|보호계좌|국가안전계좌|(검찰|경찰|금감원|금융감독원|국가|정부)"+K+"{0,8}(지정|관리|보호)?(계좌|통장)(로|으로)"+K+"{0,10}(이체|송금|옮기|옮겨)|(자산|예금|재산|돈|현금)"+K+"{0,12}(보호|안전하게)"+K+"{0,20}(이체|송금|옮기|옮겨|인출)"],
 official:["(검찰|지검|지방검찰청|검사|수사관|경찰|경찰청|경찰서|사이버수사대|수사팀|금융감독원|금감원|법원|대사관|영사관|총영사관|이민국|국세청|IRS|FBI|사회보장국|사회보장청|Social ?Security)"+K+"{0,40}(연루|범죄에|범죄와|사건에|명의(가)?도용|대포통장|돈세탁|자금세탁|구속|체포|영장|출석|불법활동|1번을?누르)","(저는|여기는|저희는)"+K+"{0,12}(지방검찰청|지검|검찰청|경찰청|사이버수사대|금융감독원|금감원|대사관|영사관|이민국|사회보장국)","(지방검찰청|지검|검찰청|경찰청|사이버수사대|수사관|금융감독원|금감원|대사관|영사관|이민국|사회보장국|사회보장청)"+K+"{0,25}(입니다|에서알려드립니다|에서연락드립니다|에서안내드립니다)"],
 secret:["(인증번호|인증코드|확인코드|비밀번호|비번|OTP|보안카드|카드번호|계좌번호와?비밀번호|주민(등록)?번호|사회보장번호|SSN|CVC|CVV|핀번호|PIN)(?:(?!법|어떻게)[^.!?。\\n]){0,20}(알려|보내|불러|말해|전달|전송|회신|찍어)(주세요|주십시오|주시|주실|줘|줄래|줄수|달라|봐)","(신분증|주민등록증|운전면허증|여권)"+K+"{0,10}(사진|촬영|찍어)"+K+"{0,15}(보내|전송|올려)"],
 gift:["(기프트카드|상품권|문화상품권|구글플레이|구글카드|아이튠즈|애플카드|스팀카드|Google ?Play|iTunes)"+K+"{0,30}(핀번호|PIN|핀|코드|뒷면|사진|찍어|보내|번호를?알려)|(기프트카드|상품권|문화상품권|구글플레이|구글카드|아이튠즈|애플카드|스팀카드|Google ?Play|iTunes)(으로|로)"+K+"{0,10}(납부|결제|지불|계산|내주|내세요)","(사서|사다|구매해서|구입해서|사와서)"+K+"{0,10}(기프트카드|상품권)"+K+"{0,10}(번호|코드|사진|보내)"],
 crypto:["(비트코인|코인|가상화폐|가상자산|암호화폐|테더|USDT|BTC)"+K+"{0,6}(ATM|자판기)|(비트코인|코인|가상화폐|가상자산|암호화폐|테더|USDT|BTC)(으로|로)"+K+"{0,10}(입금|송금|이체|전송|보내|결제|지불)|(지갑주소|전자지갑주소)(로|으로)|시드구문|복구구문"],
 wire:["웨스턴유니온|머니그램|(현금)"+K+"{0,15}(인출|찾아)"+K+"{0,25}(전달|직원에게|퀵|택배|보내|맡기)|현금을?(택배|우편|퀵)(으로|로)"],
 threat:["구속영장|체포영장|구속|체포|압수수색|기소|형사처벌|법적(조치|처벌)|출국금지|추방|(계좌|통장|자산|재산)"+K+"{0,12}(동결|압류)|(동결|압류|정지)(됩니다|될수|될예정|예정|조치|처리됩니다)|(사회보장번호|SSN|명의)"+K+"{0,15}(정지|도용|불법)"],
 delivery:["(택배|소포|물품|상품|배송|화물|우편물|패키지|package)"+K+"{0,30}(보관중"+K+"{0,30}(주소|확인|수정|링크|재배송|반송|수수료|보관료)|반송|배송불가|배달불가|주소불일치|주소불명|주소오류|주소가?(불일치|잘못|불완전|부정확|확인되지)|미배송|배송실패|배달실패|통관보류|보류중)|(주소|배송지|수령지)"+K+"{0,6}(수정|확인|변경|업데이트|재입력|재등록)(해주|하세요|하십시오|바랍|부탁|하지않으면)|(재배송|반송|통관|보관)(료|비|수수료)"],
 toll:["(통행료|하이패스|톨비|유료도로|toll)"+K+"{0,30}(미납|연체|미지불|체납|미결제|미정산)|(미납|연체|체납)(된|한)?(통행료|톨비)"],
 ticket:["(교통위반|과태료|범칙금|주차위반|속도위반|교통딱지|딱지|티켓)"+K+"{0,30}(미납|연체|체납|납부기한|기한내|정지|취소|압류)|(면허|운전면허|운전자격)"+K+"{0,10}(정지|취소|박탈)|미납(된|한)?(주차|교통|속도)?(위반)?(딱지|벌금|과태료|범칙금|티켓)"],
 prize:["당첨(되셨|되었습니다|자로|자입니다|을축하|을알려|금수령|금지급|상품)|경품(수령|지급|발송|당첨)|(축하합니다|축하드립니다)"+K+"{0,30}(선정|받으실|수령)|(이벤트|추첨)"+K+"{0,20}(선정|뽑히)"],
 fee:["(수령|지급|대출|출금|해제|인출|환급|통관|배송|발송|받으시)"+K+"{0,15}(위해|하려면|하시려면|위한|전에|먼저)"+K+"{0,20}(수수료|보증금|선납금|선입금|배송비|통관비|관세|세금|인지세|보험료|공탁금|비용)"+K+"{0,15}(결제|납부|입금|송금|내야|지불|보내)","(수수료|보증금|선납금|선입금|배송비|통관비|통관료|관세|공탁금|인지세)"+K+"{0,20}(내야|납부해야|결제해야|입금해야|보내야|먼저)"+K+"{0,12}(받을|수령|가능|출금|진행|지급|해제)"],
 family:["(엄마|아빠|어머니|아버지|할머니|할아버지|이모|고모|삼촌)[,!]?(나야|나에요|나예요|저예요|저에요|저야)|(교통사고|사고가?났|합의금|병원비|수술비|보석금|경찰서에|유치장|구치소|응급실)"+K+"{0,40}(급하게|급히|당장|필요해|보내줘|보내주|송금|입금|\\d+만원|\\$ ?\\d)"],
 newnum:["(새|바뀐|변경된|임시)(번호|폰|핸드폰|휴대폰)|번호(가|를)?(바꿨|바뀌었|바꾸었|변경했)|(폰|핸드폰|휴대폰|휴대전화|전화기|액정)"+K+"{0,10}(고장|깨져|깨졌|망가|분실|잃어버|수리)(?![가-힣]{0,2}대(요)?([.!?,\\s]|$))|이번호로"+K+"{0,6}(카톡|연락|문자|저장|추가)|번호저장(해|좀)"],
 invest:["원금보장|원금손실(이|은)?(전혀|절대)?없|손실(은|이)?(전혀|절대)?없|원금의\\d+배|\\d+배(의)?수익|자동매매(프로그램)?(으로|로)|수익보장|고수익보장|확정수익|무조건수익|수익률"+K+"{0,6}\\d+(\\.\\d+)?%"+K+"{0,6}보장|리딩방|주식리딩|코인리딩|급등주(추천|정보)|(하루|일|매일|매주|월)(수익|수익률|이자)?\\d+(\\.\\d+)?%"+K+"{0,6}(수익|보장)|투자(플랫폼|사이트|방)(에)?(가입|초대)"],
 job:["재택부업|재택알바|고수익알바|꿀알바|부업모집|알바모집|부업(을)?(하실|원하)|(상품|리뷰|좋아요|구독|평점|별점)"+K+"{0,20}(일당|수당|건당|만원지급|달러)|경험무관|경험(은|이)?(필요없|없어도|불필요)|초보가능|(좋아요|평가|평가하|리뷰|별점)"+K+"{0,30}(하루|일당|시간당|건당)\\s?\\$?\\d|(하루|일)\\d+분"+K+"{0,20}(만원|수익|일당|달러)"],
 recovery:["(피해금|잃은돈|사기당한돈|손실금|투자손실|투자금)"+K+"{0,15}(회수|복구|돌려받|환급|되찾)"],
 overpay:["(잘못|실수로|착오로)"+K+"{0,10}(입금|송금|이체|보냈)"+K+"{0,30}(돌려|반환|다시보내|되돌려|환불)"],
 tech:["바이러스"+K+"{0,10}(감염|발견|탐지)|(해킹을?당|해킹되)|(컴퓨터|PC|휴대폰|기기|핸드폰)"+K+"{0,10}(감염|해킹)|(컴퓨터|PC|전원)(를|을)?끄지마|(마이크로소프트|Microsoft|애플|Apple|윈도우|Windows)"+K+"{0,10}(보안경고|기술지원|고객지원팀|보안팀)"],
 remote:["원격(제어|지원|접속|조종|앱|어플|프로그램)|팀뷰어|애니데스크|화면공유"],
 p2p:["(보내|송금|이체|결제|입금|지불)"+K+"{0,20}(Zelle|젤|캐시앱|Cash ?App|벤모|Venmo)","(Zelle|캐시앱|Cash ?App|벤모|Venmo)(으로|로)"+K+"{0,20}(보내|송금|이체|결제|입금|지불)(주세요|해주|하세요|해줘|바랍|부탁|해야)"],
 fraud:["이상거래|부정거래|부정사용|해외결제|국외결제|해외승인|비정상(적인)?(로그인|접속|거래)|무단(사용|로그인|접속|결제)|의심(스러운)?거래"],
 notmine:["본인이?(아닐|아니)(경우|시|시면|라면)|본인이?미사용(시|인경우|일경우)|본인이?(결제|구매|요청|사용)(하지|한게)?(않|아니)"],
 verify:["(본인인증|본인확인|실명인증|계정인증|보안인증|인증절차)"+K+"{0,20}(하지않으면|해주|하세요|하십시오|바랍|부탁|진행해)|(계정|계좌|카드|개인)정보"+K+"{0,8}(확인|업데이트|갱신|재등록|입력)(해주세요|하세요|하십시오|바랍니다)"],
 secrecy:["(아무에게도|누구에게도|아무한테도|누구한테도|가족(에게|한테)?(도|는)?|은행(에|에게|직원에게|한테)(도|는)?|아빠(한테|에게)(는|도)?|엄마(한테|에게)(는|도)?|자녀(에게|한테)(도|는)?)"+K+"{0,6}(말하지|알리지|얘기하지|이야기하지)(마|말|않)|비밀유지|보안유지|외부(에)?(누설|발설)"],
 relief:["(정부|국가|국민|재난|긴급|생활안정|소상공인)?(지원금|보조금|재난지원금|국민지원금|장려금|생계비)"+K+"{0,30}(대상|지급|신청|선정|조회|수령)|\\[정부지원\\]|(정부|국가)(지원|보증)"+K+"{0,15}대출"],
 romance:["(파병|주둔|해외근무|평화유지군|석유시추|시추선|해상플랫폼)"+K+"{0,40}(군인|대위|소령|장군|의사|엔지니어|미군|소포|송금|돈)|영상통화(는|를)?"+K+"{0,10}(할수없|못해|안돼|불가)"],
 utility:["(전기|수도|가스|전력)"+K+"{0,20}(차단|끊|중단|단전|단수)(됩니다|될|예정|조치)|(단전|단수)(예정|됩니다|조치)"],
 taxref:["(세금|국세|소득세|연말정산|IRS|세무)"+K+"{0,10}환급(금)?"+K+"{0,20}(대상|조회|신청|수령|받으세요|지급|미수령)"],
 loan:["(대출|대환대출|저금리대출|서민대출|햇살론)"+K+"{0,20}(승인|대상자|선정|한도조회)|(무직자|신용불량|저신용)"+K+"{0,10}대출|기존대출"+K+"{0,15}(상환|갚)"],
 points:["포인트"+K+"{0,15}(소멸|만료|사라)"],
 qr:["QR(코드)?"+K+"{0,6}(스캔|찍어|인식)"],
 boss:["(회의|미팅)중"+K+"{0,40}(부탁|구매|사서|사줄|결제|기프트|상품권)|급한부탁|부탁하나(만)?(해도|들어)|부탁좀들어줄"],
 sext:["몸캠|(영상|동영상|사진)"+K+"{0,20}(유포|퍼뜨|뿌리)|(지인|가족|연락처)"+K+"{0,20}(유포|뿌리|보내겠|전송하겠)|성인사이트"],
 rental:["(집|방|매물|아파트|주택)"+K+"{0,20}(보여드릴수없|보여줄수없|못보여)|(해외|외국|다른주)에있어서"+K+"{0,30}(열쇠|계약|보증금)"],
 pet:["(강아지|고양이|분양)"+K+"{0,40}(항공|배송비|운송비|케이지|보험료)"],
 onlypay:["(Zelle|캐시앱|Cash ?App|벤모|기프트카드|상품권|코인)(으로|로)만(결제|받|거래)"],
 upgrade:["(비즈니스|사업자)계정(으로)?(업그레이드|전환)"],
 buyer:["(제|저희)?(기사님?|직원|동생|사촌|용달|이삿짐센터)(이|가)?(가지러|픽업|수거하러)|(진짜|실제)(판매자|사람)인지확인"],
 medicare:["(메디케어|Medicare|메디케이드|Medicaid)"+K+"{0,30}(번호|새카드|무료|알려)"],
 payroll:["(급여|월급)(계좌|입금계좌)"+K+"{0,15}(변경|업데이트|수정)"],
 charity:["(기부|후원|성금)"+K+"{0,40}(Zelle|캐시앱|Cash ?App|Venmo|기프트카드|상품권|비트코인|코인)"],
 urgent:["즉시|당장|긴급|급히|급하게|지금바로|바로지금|서둘러|최종(안내|통보|경고)|마지막(기회|경고|안내)|(오늘|금일)(까지|중으로|내로|안에)|\\d+시간(이내|내|안에|내로)|\\d+분(이내|내|안에)|하지않으(면|실경우)|않을경우|미납시|자동소멸"],
 app:["텔레그램|Telegram|왓츠앱|WhatsApp|위챗|오픈채팅|(카톡|카카오톡|라인)\\s?(아이디|ID)"],
 stranger:["(문자|번호)(를)?잘못(보냈|보낸)|잘못보냈|기억(하세요|나세요|하시나요|나시나요)\\?"],
 generic:["(친애하는|존경하는)(고객|회원|사용자)"],
 click:["(링크|URL|주소|버튼)"+K+"{0,6}(클릭|누르|눌러|접속|터치)|(아래|하단)링크(에서|를통해|로)|(클릭|접속)(하세요|하여|해서|해주세요|하시면)"],
 call:["(전화|연락|문의|상담|통화)"+K+"{0,30}(\\+?1[\\s.-]?)?\\(?\\d{3}\\)?[\\s.-]?\\d{3}[\\s.-]?\\d{4}|(\\+?1[\\s.-]?)?\\(?\\d{3}\\)?[\\s.-]?\\d{3}[\\s.-]?\\d{4}"+K+"{0,15}(전화|연락|문의|상담)|(0\\d{1,2}|1[5-9]\\d{2})[\\s.-]?\\d{3,4}[\\s.-]?\\d{4}"+K+"{0,15}(전화|연락|문의|상담)|(전화|연락|문의|상담)"+K+"{0,30}(0\\d{1,2}|1[5-9]\\d{2})[\\s.-]?\\d{3,4}[\\s.-]?\\d{4}|\\d번(을)?(누르|눌러)"]
};
for (const r of RULES) if (XRE.ko[r.id]) r.re.push(...XRE.ko[r.id].map(s => XL(s, 'ko')));
NEGX.ko = /(?!)/;
// Korean puts "don't" after the verb ("알려주지 마세요"), so a request for a code is the safe kind when one follows it
const NEGKA = /^(지|진|게|면)?(마|말|않|안돼|안됩|못)/;
// Portuguese patterns (r8b). Brazilian Portuguese, as written by people from Brazil living in the U.S. They run only when
// the page is in Portuguese or the text looks Portuguese, on the same folded copy as Spanish (accents removed, ç→c), so
// messages typed with or without accents both match. Every gap is bounded ({0,n}).
XRE.pt = {
 safeacct:["\\bconta (segura|protegida|de seguranca|cofre|de protecao|transitoria|reserva)\\b|\\b(transfir[ao]|transferir|transfere|mova|mover|sacar|saque|passe|passar|coloque|colocar)\\b"+G+"{0,40}\\b(para|pra) (uma )?(conta|carteira) (segura|protegida|de seguranca|nova|do governo|do banco central)\\b|\\bpara proteger (o )?seu dinheiro\\b"],
 official:["\\b(setor|departamento|central|equipe|area) de (seguranca|fraudes?|prevencao a fraudes?) (do|da) ([a-z]+ )?(banco|bank|chase|wells|citi)\\b","\\b(policia|policia federal|fbi|uscis|imigracao|irs|receita federal|consulado|embaixada|tribunal|juiz|promotor|ministerio publico|seguro social|previdencia social|social security)\\b"+G+"{0,60}\\b(lavagem de dinheiro|investigacao|mandado|deportad[oa]s?|deportacao|envolvid[oa]|seu nome (foi )?usado|fraude em seu nome|processo criminal|crime)\\b"],
 secret:["\\b(me )?(passa|passe|envie|envia|mande|manda|informe|informa|digite|fala|fale|diga|confirme|repasse|compartilhe|dita|dite)\\b"+G+"{0,30}\\b(codigo|senha|token|pin|cvv|numero do cartao|numero do seguro social|ssn|social security)\\b","\\bcodigo\\b"+G+"{0,40}\\b((voce )?me (passa|manda|envia|fala|diz|informa|informe|confirma|dita)|manda pra mim|passa pra mim|envia pra mim)\\b"],
 gift:["\\b(compr[ae]|comprar|mande|manda|envie|envia|pague|pagar|raspe|raspar|tire foto|fotografe)\\b"+G+"{0,40}\\b(cart(ao|oes)[- ]presente|gift ?cards?|google play|itunes|steam|vanilla)\\b|\\bcart(ao|oes)[- ]presente\\b"+G+"{0,40}\\b(codigos?|numeros?|foto|verso)\\b|\\bem (cart(ao|oes)[- ]presente|gift ?cards?)\\b"],
 crypto:["\\b(caixa eletronico|atm|maquina) (de )?(bitcoin|btc|cripto)\\b|\\b(envie|enviar|deposite|depositar|transfira|transferir|pague|pagar|compre|comprar|investir|invista|aplicar|aplique)\\b"+G+"{0,40}\\b(bitcoin|btc|usdt|tether|cripto|criptomoedas?)\\b|\\bendereco da carteira\\b|\\bfrase de recuperacao\\b"],
 wire:["\\b(western union|moneygram)\\b|\\b(motoboy|portador|mensageiro|funcionario|agente|alguem) (vai|ira|vem) (ate (a )?sua casa )?(buscar|retirar|pegar) (o )?(dinheiro|cartao)\\b|\\bsac(ar|ue) (todo o |o )?dinheiro (em especie|vivo)\\b"],
 threat:["\\b(mandado de prisao|sera pres[oa]|vai ser pres[oa]|ordem de prisao|deportad[oa]s?|deportacao|processad[oa]|acao judicial|bloqueio judicial|lavagem de dinheiro)\\b|\\b(conta|cpf|cartao|beneficio|green card|visto|seguro social)\\b"+G+"{0,30}\\b(sera|vai ser|foi|serao|esta|estao|sera) (bloquead[oa]s?|suspens[oa]s?|cancelad[oa]s?|congelad[oa]s?|encerrad[oa]s?)\\b"],
 delivery:["\\b(encomenda|pacote|objeto|remessa|entrega|pedido|mercadoria)\\b"+G+"{0,50}\\b(retid[oa]|nao (pode|pôde|foi|pode ser) (ser )?entregue|devolvid[oa]|aguardando pagamento|taxad[oa]|tributad[oa]|na alfandega)\\b|\\bendereco (incompleto|incorreto|invalido|errado)\\b|\\batualiz[ae]r? (o |seu )?endereco\\b|\\btaxa (de importacao|alfandegaria|de entrega|de reenvio|de liberacao|postal)\\b"],
 toll:["\\b(pedagio|pedagios|ez ?pass|e-?zpass|sunpass|fastrak|toll)\\b"+G+"{0,40}\\b(pendentes?|nao pag[oa]s?|em aberto|atrasad[oa]s?|vencid[oa]s?|em atraso|devid[oa]s?)\\b"],
 ticket:["\\b(multa|infracao) (de transito|de estacionamento|de velocidade)\\b"+G+"{0,40}\\b(pendente|nao paga|vencida|em aberto|em atraso)\\b|\\b(suspensao|cassacao) (da|de sua|da sua) (carteira|licenca|habilitacao|cnh)\\b|\\bdmv\\b"+G+"{0,40}\\b(multa|pendente|suspens)"],
 prize:["\\b(foi|e o|e a) (sorteado|sorteada|ganhador|ganhadora|premiad[oa]|contemplad[oa])\\b|\\b(voce|vc) ganhou\\b"+G+"{0,30}\\b(premio|iphone|sorteio|carro|dinheiro|vale|cartao)|\\bresgat(ar|e) (o |seu )?premio\\b"],
 fee:["\\b(pag(ar|ue)|deposit(ar|e)|transfir(a|o)|transferir)\\b"+G+"{0,30}\\b(taxa|tarifa|imposto|deposito|caucao)\\b"+G+"{0,30}\\b(liberar|liberacao|sacar|saque|receber|resgatar|desbloquear|ativar|retirar)\\b|\\btaxa (de liberacao|de saque|de desbloqueio|de ativacao|administrativa)\\b"],
 family:["\\b(mae|mamae|pai|papai|vo|vovo|vozinha|avo|tia|tio),? (sou eu|e eu|e o seu neto|e a sua neta|e seu neto|e sua neta)\\b|\\b(filh[oa]|net[oa]),? (e|aqui e|sou) (o|a) (papai|mamae|seu pai|sua mae|vovo|vo|sua avo|seu avo)\\b|\\bfianca\\b|\\b(acidente|bati o carro|fui pres[oa]|estou pres[oa]|to pres[oa]|delegacia|cadeia|hospital|advogado)\\b"+G+"{0,60}\\b(dinheiro|me manda|manda|transfere|zelle|pix|urgente|\\$\\s?\\d|r\\$)"],
 newnum:["\\b(troquei|mudei) de (numero|celular|telefone|chip)\\b|\\b(perdi|quebrei|quebrou|roubaram|caiu) (o |meu )?(celular|telefone)\\b|\\b(esse|este) (e )?(o )?meu (numero )?novo\\b|\\bmeu (numero )?novo( numero)?\\b|\\bnumero novo\\b|\\b(celular|telefone|numero) (de|do|da) (um|uma|meu|minha) (amig[oa]|colega)\\b|\\bsalva (ai|esse|este|meu)( numero| contato)?\\b"],
 invest:["\\b(lucro|rendimento|retorno|ganho)s?\\b"+G+"{0,30}\\d+([.,]\\d+)?\\s?% ?(ao|por|\\/) ?(dia|semana|mes)\\b|\\d+([.,]\\d+)?\\s?% (ao|por) (dia|semana)\\b|\\b(lucro|retorno|rendimento) garantido\\b|\\bsem (nenhum )?risco\\b|\\bplataforma de (investimento|trading|negociacao|cripto)\\b|\\b(investir|invista|investe|investiu|investindo|investimentos?) (em )?(cripto|bitcoin|usdt|forex|ouro)\\b|\\b(dobrar|triplicar|multiplicar) (o |seu )?dinheiro\\b"],
 job:["\\b(curtir|curtindo|curtidas|dar like|avaliar|avaliacoes|assistir|seguir)\\b"+G+"{0,40}\\b(videos?|produtos?|hoteis|canais|perfis|youtube|tiktok|instagram)\\b"+G+"{0,60}(\\bganh|\\bpag|r\\$|\\$|\\bcomissao|\\brenda)","\\b(ganh(e|ar|a)|renda de|pagamos)\\b"+G+"{0,15}(r\\$|us\\$|\\$)\\s?\\d[\\d.,]*"+G+"{0,20}\\b(por dia|ao dia|diari[oa]s?|por hora|por tarefa)\\b","\\b(renda extra|trabalho remoto|trabalhe de casa|trabalho em casa|meio periodo)\\b"+G+"{0,60}(r\\$|\\$|\\bpor dia\\b|\\bwhats ?app\\b|\\btelegram\\b)"],
 recovery:["\\brecuperar (o |seu )?(dinheiro|valor|investimento) (perdido|roubado|do golpe)\\b"],
 overpay:["\\b(transferi|mandei|enviei|depositei|paguei) (a mais|errado|por engano|demais)\\b|\\b(devolva|devolver|me devolve|manda de volta) (a diferenca|o excesso|o valor a mais)\\b"],
 tech:["\\b(virus|malware|hacker|hackead[oa]|invadid[oa])\\b"+G+"{0,40}\\b(computador|celular|dispositivo|aparelho|pc)\\b|\\b(computador|celular|dispositivo|aparelho|pc)\\b"+G+"{0,30}\\b(infectad[oa]|com virus|hackead[oa]|invadid[oa])\\b|\\b(suporte|seguranca|equipe) (tecnic[oa] )?(da )?(microsoft|apple|windows)\\b|\\bnao (desligue|desligar) (o )?(computador|pc)\\b"],
 remote:["\\b(anydesk|any desk|teamviewer|team viewer|ultraviewer|acesso remoto|controle remoto)\\b"],
 p2p:["(?<!\\b(te|eu|lhe|ja) )\\b(faz|faca|fazer|manda|mande|envia|envie|transfere|transfira|paga|pague)\\b"+G+"{0,30}\\b(um |o )?(zelle|pix|cash ?app|venmo)\\b"],
 fraud:["\\b(compra|transacao|movimentacao|atividade|acesso|login) (suspeita|incomum|nao reconhecida|nao autorizada|estranha)\\b|\\btentativa de (transferencia|compra|acesso|login|saque|pagamento)\\b"],
 notmine:["\\bse (voce )?nao (reconhece|reconhecer|fez|realizou|autorizou)\\b|\\bnao foi voce\\b"],
 verify:["\\b(confirme|confirmar|atualize|atualizar|verifique|verificar|valide|validar|regularize|regularizar|recadastre|recadastrar)\\b"+G+"{0,20}\\b(dados|cadastro|conta|identidade|informacoes)\\b"],
 secrecy:["\\b(nao|nem) (conta|conte|fala|fale|diga|diz|comenta|comente) (nada )?(pra|para|a|ao|com) ?(ninguem|mae|pai|minha mae|meu pai|sua familia|familia|seu banco|banco|gerente|seus filhos)\\b|\\b(mantenha|deixe) (isso )?em (segredo|sigilo)\\b|\\bsigilo absoluto\\b"],
 relief:["\\b(auxilio|beneficio|subsidio|bolsa|ajuda) (do governo|federal|emergencial|governamental)\\b"+G+"{0,40}\\b(liberad|disponivel|aprovad|receber|resgat|cadastr)|\\bperdao de dividas?\\b"],
 romance:["\\b(militar|soldado|medic[oa]|engenheir[oa])\\b"+G+"{0,40}\\b(no exterior|em missao|na siria|no iemen|plataforma de petroleo|da onu)\\b|\\bnao (posso|consigo) (fazer )?(chamada de video|videochamada|ligar a camera)\\b"],
 utility:["\\b(luz|energia|agua|gas)\\b"+G+"{0,30}\\b(sera|vai ser|serao) (cortad[oa]|desligad[oa]|suspens[oa])\\b|\\bcorte (de|da|do) (luz|energia|agua|gas)\\b"],
 taxref:["\\b(restituicao|reembolso) (de |do )?(imposto|irs)\\b|\\b(irs|receita)\\b"+G+"{0,30}\\b(restituicao|reembolso)\\b"],
 loan:["\\bemprestimo (pre-?)?aprovado\\b|\\b(credito|emprestimo) (liberado|aprovado) (em seu nome|para voce)\\b"],
 points:["\\b(pontos|milhas)\\b"+G+"{0,20}\\b(expiram|vao expirar|vencem|vao vencer|expirando)\\b"],
 qr:["\\b(escaneie|escanear|leia|ler) (o )?(qr ?code|codigo qr)\\b"],
 boss:["\\b(estou|to) (numa|em uma|em) reuniao\\b"+G+"{0,60}\\b(favor|comprar|compra|cartao|gift|presente)\\b|\\bpreciso de um favor (rapido|urgente)\\b"],
 sext:["\\b(videos?|fotos)\\b"+G+"{0,30}\\b(intim[oa]s?|comprometedor(es|as)?|vergonhos[oa]s?)\\b|\\b(espalhar|divulgar|enviar|mandar)\\b"+G+"{0,30}\\b(seus contatos|sua familia|seus amigos)\\b"],
 rental:["\\bnao (posso|consigo) (te |lhe )?mostrar (o |a )?(apartamento|casa|imovel)\\b|\\b(estou|moro) (fora|no exterior|em outro estado)\\b"+G+"{0,40}\\b(chaves?|deposito|caucao|aluguel)\\b"],
 pet:["\\b(filhotes?|cachorrinhos?|gatinhos?)\\b"+G+"{0,50}\\b(frete|envio|transporte|caixa de transporte|seguro)\\b"],
 onlypay:["\\bso (aceito|recebo|aceitamos) (zelle|pix|cash ?app|venmo|cart(ao|oes)[- ]presente|gift ?cards?|cripto)\\b"],
 upgrade:["\\b(atualize|atualizar|mude|mudar|migre|migrar) (para )?(uma )?conta (comercial|empresarial|business)\\b"],
 buyer:["\\b(vou mandar|vai mandar|mando) (um |o |meu )?(motorista|transportadora|primo|funcionario) (buscar|pegar|retirar)\\b|\\bconfirmar que (voce )?e real\\b"],
 medicare:["\\b(medicare|medicaid)\\b"+G+"{0,40}\\b(numero|cartao novo|novo cartao|gratis|gratuit[oa]s?)\\b"],
 payroll:["\\b(alterar|atualizar|mudar|trocar)\\b"+G+"{0,20}\\b(deposito direto|conta salario|conta (para|do) (o )?salario|dados (bancarios )?(do|para o) salario)\\b"],
 charity:["\\b(doacao|doacoes|doe|doar|ajude as vitimas)\\b"+G+"{0,40}\\b(zelle|cash ?app|venmo|pix|cart(ao|oes)[- ]presente|bitcoin|cripto)\\b"],
 urgent:["\\b(urgente|imediatamente|agora mesmo|o quanto antes|ultimo aviso|aviso final|ultima chance|hoje mesmo|em ate \\d+ ?(horas|h|minutos)|nas proximas \\d+ ?(horas|h|minutos)|dentro de \\d+ ?(horas|h|minutos))\\b"],
 app:["\\b(me chama|chama|fala comigo|adiciona|adicione|me adiciona|continuar|conversar|falar|chame)\\b"+G+"{0,20}\\b(no|pelo|via) (whats ?app|zap|telegram|signal)\\b"],
 stranger:["\\b(vi|achei|encontrei) (o )?seu perfil\\b|\\b(numero errado|mandei (pra|para a?) pessoa errada|voce (ainda )?se lembra de mim)\\b"],
 generic:["\\b(prezad[oa]|car[oa]) (client[ea]|usuari[oa]|correntista|beneficiari[oa])\\b"],
 click:["\\b(clique|toque|acesse|aperte|entre) (no |neste |nesse |o |este )?(link|aqui|botao)\\b|\\bacesse (agora|ja)\\b"],
 call:["\\b(ligue|ligar|liga|entre em contato|contate)\\b"+G+"{0,40}(\\+?1[\\s.-]?)?\\(?\\d{3}\\)?[\\s.-]?\\d{3}[\\s.-]?\\d{4}\\b"]
};
for (const r of RULES) if (XRE.pt[r.id]) r.re.push(...XRE.pt[r.id].map(s => XL(s, 'pt')));
NEGX.pt = /(\bnao|\bnunca|\bjamais|\bninguem|\bnem)\s+((o|a|os|as|lhe|te|se|me|nos|para|pra|ninguem|esse|este|seu|sua|jamais|nunca)\s+)*$/;
// Russian patterns (r8b). They run only when the page is in Russian or the text has Russian words in it (Cyrillic letters
// in a web address alone don't count). They run on a copy with ё written as е (same length). No \b: it doesn't work with
// Cyrillic, so each pattern starts after a non-letter and uses stems with [а-я]* endings. Every gap is bounded ({0,n}).
const RG = '[^.!?\\n]', RB = '(?<![а-яa-z0-9])';
XRE.ru = {
 safeacct:["(безопасн|защищенн|резервн|специальн|страхов|временн)[а-я]* (сч[её]т|ячейк)|(перевести|переведите|переводите|снимите|снять|положите|положить|внесите|внести)"+RG+"{0,40}(безопасн|защищенн|резервн|специальн|новый|нов[а-я]+|временн)[а-я]* (сч[её]т|ячейк)|(сохранить|защитить|уберечь) (ваши |свои )?(деньги|сбережения|средства)"],
 official:["(служба безопасности|полици|фсб|мвд|следовател|прокуратур|центробанк|центрального банка|фбр|fbi|uscis|иммиграционн|налогов[а-я]* служб|irs|консульств|посольств|суд)[а-я]*"+RG+"{0,60}(отмывани|мошенническ|расследовани|уголовн|ордер|депорт|ваши данные|оформить кредит|кредит на ваше имя|на ваше имя)","служба безопасности ([а-я]*банк|bank|chase|wells|citi|сбер|тинькофф|втб|альфа)"],
 secret:["(сообщите|назовите|продиктуйте|скажите|пришлите|отправьте|перешлите|скиньте|введите|подтвердите|дайте|напишите|диктуйте|скажи|пришли|скинь|продиктуй|назови|перешли)"+RG+"{0,30}(код|пароль|пин|cvv|cvc|номер карты|данные карты|номер социального страхования|ssn)","(код|пароль)"+RG+"{0,30}(сообщите|назовите|продиктуйте|скажите|пришлите|отправьте|скиньте|перешлите|скажи|пришли|скинь|продиктуй|назови|перешли|назовете|скажете|продиктуете|сообщите|пришлете|перешлете)"],
 gift:["(купите|купить|оплатите|оплатить|пришлите|отправьте|сфотографируйте|продиктуйте|сотрите|купи|пришли)"+RG+"{0,40}(подарочн[а-я]* карт|гифт[- ]?карт|google play|itunes|steam)|подарочн[а-я]* карт[а-я]*"+RG+"{0,40}(код|номер|фото|оборот|оплат|залог|штраф)|подарочными картами"],
 crypto:["(биткоин|bitcoin|крипто)[а-я]*[- ]?банкомат|(переведите|перевести|отправьте|отправить|купите|купить|внесите|внести|вложите|вложить|инвестир)[а-я]*"+RG+"{0,40}(биткоин|bitcoin|btc|криптовалют|крипт|usdt|тезер|tether)|адрес (кошелька|криптокошелька)|сид-?фраз"],
 wire:["western union|вестерн юнион|moneygram|манигрант|золотая корона|(курьер|наш сотрудник|сотрудник|человек)[а-я]*"+RG+"{0,20}(заберет|забрать|приедет за|подъедет)|(снимите|снять) (все )?(деньги|наличные)|передайте (деньги|наличные)|передать (деньги|наличные) курьеру"],
 threat:["(арест|задержани|уголовн[а-я]* дел|уголовн[а-я]* ответственност|депортац|депортир|отмывани|ордер на арест|судебн[а-я]* иск)[а-я]*|(сч[её]т|карт|аккаунт|учетн[а-я]* запис|госуслуг|грин[- ]?карт)[а-я]*"+RG+"{0,30}(заблокир|заморож|приостановл|аннулир|арестован)[а-я]*"],
 delivery:["(посылк|отправлени|заказ|груз|бандерол)[а-я]*"+RG+"{0,50}(задержан|не (может быть|удалось|был|была) (доставлен|вручен|доставить)|возвращен|на таможне|ожидает оплат|не доставлен)|адрес"+RG+"{0,10}(неполн|неверн|некорректн|не указан|неправильн)|(обновите|уточните|подтвердите) (ваш |свой )?адрес|(таможенн[а-я]* пошлин|пошлин[а-я]*|таможенн[а-я]* сбор)"+RG+"{0,40}(оплат|заплат|ссылк)"],
 toll:["(платн[а-я]* дорог|проезд|toll|ez ?pass|sunpass)[а-я]*"+RG+"{0,40}(неоплач|задолженн|долг|просроч)|(неоплач|просроч)[а-я]* (проезд|toll)"],
 ticket:["(неоплаченн|просроченн)[а-я]* штраф|штраф[а-я]* (за|по) (парковк|нарушени|превышени)[а-я]*"+RG+"{0,40}(оплат|просроч|неоплач)|(лишени|приостановлени)[а-я]* (водительск|прав)"],
 prize:["вы (выиграли|победили|стали (победител|обладател))|ваш (приз|выигрыш)|получи(те|ть) (ваш |свой )?(приз|выигрыш)"],
 fee:["(оплатите|оплатить|заплатите|заплатить|внесите|внести|перевести|переведите)"+RG+"{0,30}(комисси|сбор|налог|пошлин|страховк|депозит|залог)[а-я]*"+RG+"{0,30}(получени|вывод|разблокир|снят|выплат|активац|освобожд|достав)|(комисси|сбор)[а-я]* за (вывод|получение|разблокировку|активацию|выплату)"],
 family:["(мама|мам|мамочка|папа|пап|бабушка|бабуль|бабуля|дедушка|деда|тетя|дядя)[,!]? (это )?я(?=\s*([,.!?]|$))|(сынок|сына|доча|доченька|дочка|внучек|внучок|внученька|внучка)[,!]? (это )?(папа|мама|бабушка|дедушка)(?![а-я])|(попал|попала) в (беду|аварию|дтп|больницу|полицию|неприятност)|(сбил|сбила) (человека|пешехода)|(авари|дтп|больниц|полици|залог|адвокат)[а-я]*"+RG+"{0,60}(деньги|денег|перевед|отправ|срочно|\\$|долларов|zelle)"],
 newnum:["(это|вот) мой новый|мой новый номер|новый номер|(сменил|сменила|поменял|поменяла) (номер|телефон|симк)|(потерял|потеряла|разбил|разбила|утопил|утопила|сломал|сломала|украли)[а-я]* (телефон|мобильн|смартфон)|сохрани(те)? (этот |мой )?(номер|контакт)|пиши(те)? (мне )?на этот номер|(пишу|звоню) с (телефона|номера) (друга|подруги|товарища|знакомого|знакомой|коллеги)|с чужого (телефона|номера)"],
 invest:["(доход|прибыл)[а-я]*"+RG+"{0,30}\\d+([.,]\\d+)?\\s?% (в|за) (день|сутки|неделю|месяц)|\\d+([.,]\\d+)?\\s?% (в|за) (день|сутки|неделю)|(гарантированн|стабильн)[а-я]* (доход|прибыл)|без (риска|рисков)|(инвестиционн|торгов|криптовалютн)[а-я]* платформ|(удвоить|утроить|приумножить) (ваши |свои )?(деньги|сбережения|капитал)|(инвестици[а-я]*|зарабатывать|заработать|инвестировать|вкладывать|вложить) (на|в) (usdt|тезер|крипт|биткоин|bitcoin|forex|форекс|золот)"],
 job:["(лайк|отзыв|оценк)[а-я]*"+RG+"{0,60}(\\$|долларов|руб|заработ|оплат|платим|доход)","(заработ|доход|платим|оплата)[а-я]*"+RG+"{0,15}(\\$\\s?\\d+|\\d+\\s?(\\$|долларов|руб))"+RG+"{0,15}(в день|за день|в час|ежедневно|за задание)","(удаленн[а-я]* работ|работ[а-я]* на дому|подработк|работа из дома)[а-я]*"+RG+"{0,60}(\\$|долларов|в день|telegram|телеграм|whatsapp|ватсап)"],
 recovery:["вернуть (ваши )?(потерянные|украденные) (деньги|средства)|возврат (потерянных|украденных) средств|вернем (ваши )?деньги"],
 overpay:["(перевел|перевела|отправил|отправила|скинул|скинула) (вам )?(по ошибке|лишн|больше|случайно)|(верните|вернуть) (разницу|лишнее|излишек)"],
 tech:["(вирус|вредоносн|взлом)[а-я]*"+RG+"{0,40}(компьютер|телефон|устройств|аккаунт)|(компьютер|телефон|устройств)[а-я]*"+RG+"{0,30}(заражен|взломан)|(техподдержк|техническ[а-я]* поддержк|служба поддержки|служба безопасности) (microsoft|майкрософт|apple|эппл|windows)|не выключайте (компьютер|телефон)"],
 remote:["anydesk|teamviewer|энидеск|тимвьюер|rustdesk|удаленн[а-я]* доступ"],
 p2p:["(переведите|перевести|отправьте|отправить|скиньте|скинуть|оплатите|оплатить|кинь|переведи|отправь|скинь|сделай|сделайте)"+RG+"{0,30}(zelle|зелл|cash ?app|кэш ?апп|venmo|венмо)"],
 fraud:["(подозрительн|необычн|несанкционированн)[а-я]* (операци|транзакци|покупк|вход|активност|перевод|списани)|попытк[а-я]* (списания|входа|перевода|оформления кредита)|(оформить|оформлен[а-я]*|оформляют) (кредит|заявк[а-я]* на кредит)"],
 notmine:["если (это )?(были )?не вы|если вы не (совершали|делали|оформляли|подтверждали)"],
 verify:["(подтвердите|подтвердить|обновите|обновить|верифицируйте|уточните|пройдите (верификацию|проверку))"+RG+"{0,20}(данные|личност|аккаунт|учетн|сч[её]т|информаци|карт)"],
 secrecy:["(не говори|не говорите|не рассказывай|не рассказывайте|ничего не говори)[а-я]* (никому|маме|папе|родным|родственникам|семье|в банке|банку|сотрудникам банка|детям|мужу|жене)|(маме|папе|родным|семье|банку|в банке|детям)"+RG+"{0,10}(не говори|не рассказывай|ничего не говори)|(держите|сохраняйте) (это )?в (тайне|секрете)"],
 relief:["(государственн|социальн|федеральн)[а-я]* (выплат|пособи|компенсаци|помощ|субсиди)[а-я]*"+RG+"{0,40}(положен|получит|оформит|доступн|одобрен)|(вам )?(положена|положено|полагается) (выплата|компенсация|пособие)"],
 romance:["(военн|солдат|врач|инженер|хирург)[а-я]*"+RG+"{0,40}(за границей|в сирии|в йемене|нефтян[а-я]* платформ|миротворч|оон)|не (могу|получается) (по )?(видео|видеозвонок|позвонить по видео|включить камеру)"],
 utility:["(свет|электричеств|газ|вод)[а-я]*"+RG+"{0,30}(отключ|отрежут)|отключени[а-я]* (света|электричества|газа|воды)"],
 taxref:["(налогов|irs)[а-я]*"+RG+"{0,20}(возврат|вычет|возмещени)|возврат (налога|налогов)"],
 loan:["(кредит|займ)[а-я]* (одобрен|предодобрен)|(одобрен|предодобрен)[а-я]* (кредит|займ)"],
 points:["(баллы|бонусы|мили|бонусные баллы)"+RG+"{0,20}(сгорят|сгорают|истекают|аннулируются)"],
 qr:["(отсканируйте|сканируйте|отсканировать) (этот )?(qr|кьюар)"],
 boss:["я на (совещании|встрече|собрании)"+RG+"{0,60}(просьб|купи|карт|одолжени)|срочная просьба|можешь сделать одолжение"],
 sext:["(интимн|компрометир|откровенн)[а-я]* (видео|фото)|(разошлю|отправлю|опубликую)"+RG+"{0,30}(контакт|родственник|друз|коллег)"],
 rental:["не (могу|смогу) показать (квартиру|дом|жиль)|(я сейчас|нахожусь|живу) (за границей|в другом штате)"+RG+"{0,40}(ключ|депозит|залог|аренд)"],
 pet:["(щен|котен|котят)[а-я]*"+RG+"{0,50}(доставк|перевозк|транспортировк|страховк|клетк)"],
 onlypay:["(принимаю|принимаем|беру) только (zelle|cash ?app|venmo|подарочн|крипт|биткоин)"],
 upgrade:["(перейдите|перейти|обновите|обновить) на (бизнес|коммерческ)[а-я]*[- ]?(аккаунт|сч[её]т)"],
 buyer:["(пришлю|отправлю) (курьера|водителя|брата|родственника) (забрать|за товаром)|убедиться,? что вы (реальн|настоящ)"],
 medicare:["(medicare|медикэр|медикер|medicaid|медикейд)"+RG+"{0,40}(номер|новую карт|бесплатн)"],
 payroll:["(измените|обновите|смените|изменить|обновить|сменить)"+RG+"{0,20}(зарплатн|прямой депозит|прямого депозита|direct deposit|реквизиты для зарплаты)"],
 charity:["(пожертвовани|помощь пострадавшим|сбор средств|благотворительн)[а-я]*"+RG+"{0,40}(zelle|cash ?app|venmo|подарочн|биткоин|крипт)"],
 urgent:["срочно|немедленно|прямо сейчас|как можно скорее|последнее (предупреждение|уведомление)|последний шанс|в течение \\d+ ?(часов|часа|час|минут|мин)|в ближайшие \\d+ ?(часов|часа|минут)|сегодня же"],
 app:["(пиши|пишите|напиши|напишите|добавь|добавьте|перейдем|переходите|продолжим|свяжитесь)"+RG+"{0,20}(telegram|телеграм|whatsapp|ватсап|вацап|вотсап|signal|viber|вайбер)"],
 stranger:["(увидел|увидела|нашел|нашла) (ваш|твой) профиль|(ошиблись|ошибся|ошиблась) номером|не туда (написал|написала|отправил|отправила)|вы меня (помните|не помните)"],
 generic:["(уважаемый|уважаемая|дорогой|дорогая) (клиент|пользователь|абонент|держатель карты|вкладчик)"],
 click:["(перейдите|нажмите|кликните|откройте|зайдите) (по |на )?(ссылк|кнопк|сайт)"],
 call:["(позвоните|звоните|свяжитесь|наберите)"+RG+"{0,40}(\\+?1[\\s.-]?)?\\(?\\d{3}\\)?[\\s.-]?\\d{3}[\\s.-]?\\d{4}"]
};
for (const r of RULES) if (XRE.ru[r.id]) r.re.push(...XRE.ru[r.id].map(s => XL(RB + '(?:' + s + ')', 'ru')));
NEGX.ru = /(?:^|[^а-я])(не|никогда|никому|ни)\s+((не|никому|никогда|этот|его|код)\s+)*$/;
const ruf = t => t.replace(/ё/g, 'е').replace(/Ё/g, 'Е');
// r9b: Arabic and Haitian Creole. Arabic patterns run on a folded copy (no tashkeel or tatweel, أ إ آ ٱ → ا, ى → ي, ة → ه,
// Arabic-Indic digits → 0-9) with a map back to the original positions for highlights. The patterns are written in ordinary
// spelling and folded the same way when they are added. An Arabic word may carry a joined و ف ب ل ك or ال in front, so a
// pattern may start after one of those, but not in the middle of a longer word. Haitian Creole patterns run on the
// accent-folded copy like Spanish and Portuguese (è ò à fold to e o a), and are written with or without accents.
// Each set runs only when the page is in that language or the text is written in it, so other results never change.
function afold(t){
 let s='',map=[];
 for(let i=0;i<t.length;i++){
  const c=t.charCodeAt(i);
  if((c>=0x64B&&c<=0x652)||c===0x670||c===0x640)continue;
  let o=t[i];
  if(c===0x623||c===0x625||c===0x622||c===0x671)o='ا';
  else if(c===0x649||c===0x6CC)o='ي';
  else if(c===0x629)o='ه';
  else if(c===0x6A9)o='ك';
  else if(c>=0x660&&c<=0x669)o=String.fromCharCode(48+c-0x660);
  else if(c>=0x6F0&&c<=0x6F9)o=String.fromCharCode(48+c-0x6F0);
  else if(c===0x66A)o='%';
  else if(c===0x66B)o='.';
  else if(c===0x66C)o=',';
  s+=o;map.push(i);
 }
 return {s,map};
}
const afs = s => afold(s).s;
const ARL = 'ء-يٱ-ۓ';
const AG = '[^.!?؟\\n]', AB = '(?<=(?:^|[^'+ARL+'])(?:و|ف|ب|ل|ك|ال|وال|بال|فال|كال|لل|ول|وب|فب|ولل)?)';
// an Arabic imperative, with the endings it can take (حوّليهم, ابعتلي, أعطني), but not a past or present form (حوّلت, ترسل)
const AIMP = v => '(?:'+v+')(?:ي|وا|ه|ها|يه|يها|هم|يهم|لي|يلي|ني|نا|ولي|ولنا|لنا)?(?!['+ARL+'])';
const APAY = AIMP('حول|ارسل|ابعث|ابعت|ادفع|اشحن|انقل|اودع');
const ANUM = '(\\+?1[\\s.-]?)?\\(?\\d{3}\\)?[\\s.-]?\\d{3}[\\s.-]?\\d{4}';
XRE.ar = {
 safeacct:[APAY+AG+"{0,50}حساب (امن|آمن|محمي|احتياطي|مؤقت|خاص|بديل|جديد)|(لحماية|لتأمين|لحفظ) (اموالك|أموالك|مدخراتك|رصيدك|فلوسك)"+AG+"{0,60}"+AIMP('حول|انقل|اسحب|ضع|اودع')+"|"+AIMP('حول|انقل|اسحب|ضع|اودع')+AG+"{0,60}(لحماية|لتأمين|لحفظ) (اموالك|أموالك|مدخراتك|رصيدك|فلوسك)"],
 official:["(الشرطة|شرطة|المباحث|مكتب التحقيقات|اف بي اي|fbi|uscis|مكتب الهجرة|دائرة الهجرة|مصلحة الهجرة|الهجرة الأمريكية|irs|مصلحة الضرائب|دائرة الضرائب|السفارة|القنصلية|المحكمة|الضمان الاجتماعي|إدارة الضمان)"+AG+"{0,80}(غسيل (اموال|الأموال)|نشاط إجرامي|جريمة|تحقيق|قضية|(فيها|فيه|في|عندك|لديك|يوجد) مشكلة|تعليق|مذكرة|اعتقال|ترحيل|معلق|موقوف|متورط)"],
 secret:[AIMP('ارسل|ابعث|ابعت|اعط|اعطي|عط|زود|اخبر|قول|قل|بلغ')+AG+"{0,30}(رمز|الرمز|كود|الكود|كلمة المرور|كلمة السر|الرقم السري|رقم البطاقة|cvv|رقم الضمان|الباسورد|باسورد)",
  "(رمز|كود) (التحقق|التفعيل|الأمان)"+AG+"{0,40}(بالغلط|بالخطأ|عن طريق الخطأ|بالغلطة)|(بالغلط|بالخطأ|عن طريق الخطأ)"+AG+"{0,40}(رمز|كود)"+AG+"{0,40}(ترسله|ترجعه|تبعته|تعطيني|ارسله|ابعته|ارجعه)",
  "(رمز|الرمز|كود|الكود)"+AG+"{0,40}"+AIMP('ارسل|ابعث|ابعت|اعط|قول|قل'),
  "(ممكن|أرجو|ارجو|رجاء|من فضلك|لو سمحت|لو سمحتي)"+AG+"{0,10}(ترسل|تبعت|تبعث|تعطي|تعطين|تقول)(ي|ين)?(لي|ني|ه|ها|يه|يها)?"+AG+"{0,20}(الرمز|رمز|الكود|كود|كلمة المرور|الرقم السري)"],
 gift:[AIMP('ادفع|اشتر|اشتري|ارسل|ابعث|ابعت|صور|امسح|اكشط')+AG+"{0,40}(بطاق|كرت|كروت)"+AG+"{0,6}(هدايا|هدية|جوجل بلاي|google play|ايتونز|آيتونز|itunes|ستيم|steam|أمازون|امازون|amazon|آبل|ابل|apple|target|تارجت|walmart|وولمارت|ebay|visa|فيزا|best buy)",
  "(بطاقات|بطاقة|كروت|كرت) (هدايا|هدية|جوجل بلاي|google play|ايتونز|آيتونز|itunes|steam|ستيم)"+AG+"{0,40}(الأرقام|ارقام|الرقم|صور|صورة|الكود|اكواد|أكواد|خلف)"],
 crypto:["(جهاز|صراف|ماكينة|مكينة|آلة) (بيتكوين|البيتكوين|bitcoin|العملات الرقمية|عملات رقمية|الكريبتو)",
  AIMP('حول|ارسل|ابعث|اودع|ادفع|اشتر|اشتري|استثمر|ضع')+AG+"{0,40}(بيتكوين|bitcoin|btc|usdt|تيثر|عملات رقمية|العملات الرقمية|العملة الرقمية|كريبتو|الكريبتو)|عنوان (المحفظة|محفظة|محفظتك)"],
 wire:["ويسترن يونيون|western union|موني ?جرام|moneygram|"+AIMP('اسحب')+" (كل )?(اموالك|أموالك|فلوسك|مدخراتك|رصيدك|المبلغ)|(مندوب|موظف|ساعي|شخص|سائق)"+AG+"{0,20}(سيأتي|سيمر|يأتي|جاي|رح ييجي|لاستلام|لأخذ|ياخذ|يستلم) (المبلغ|النقود|الفلوس|الكاش|الأموال)"],
 threat:["((لتجنب|تجنب|لتفادي|لتفادى) (الترحيل|الاعتقال|السجن|المحكمة)|مذكرة (اعتقال|توقيف|قبض)|إلقاء القبض|القبض عليك|سيتم اعتقالك|اعتقالك|ترحيلك|سيتم ترحيل|دعوى قضائية|ملاحقة قضائية|غسيل (اموال|الأموال))",
  "(تم|سيتم|سوف يتم|رح يتم) (إيقاف|ايقاف|إغلاق|اغلاق|تجميد|حظر|تعليق|تقييد|إلغاء|الغاء) (حسابك|بطاقتك|رقم|الحساب|البطاقة|اقامتك|إقامتك|البطاقة الخضراء)|(حسابك|بطاقتك)"+AG+"{0,20}(سيتم|سوف يتم) (إيقاف|ايقاف|إغلاق|اغلاق|تجميد|حظر|تعليق)"],
 delivery:["(شحنتك|طردك|الطرد|الشحنة|طلبك|طرد|شحنة)"+AG+"{0,50}(معلق|معلقة|متوقف|متوقفة|لم يتم توصيل|تعذر (توصيل|تسليم)|عنوان غير (مكتمل|صحيح|كامل)|رسوم (إعادة|اعادة|التوصيل|الشحن|الجمارك)|إعادة (التوصيل|الجدولة)|في الجمارك)",
  "(دفع|ادفع|سداد|تسديد) رسوم (إعادة |اعادة )?(التوصيل|الشحن|الجمارك)"],
 toll:["(رسوم|رسم) (طريق|الطريق|الطرق|عبور)"+AG+"{0,40}(غير مدفوعة|متأخرة|مستحقة)|(ez ?pass|sunpass|toll|إي زي باس)"+AG+"{0,40}(غير مدفوع|مستحق|متأخر)"],
 ticket:["(مخالفة|مخالفات|غرامة) (مرور|مرورية|وقوف|ركن|سير)"+AG+"{0,40}(غير مدفوعة|متأخرة|ادفع|سحب الرخصة)|(سحب|تعليق|إيقاف|ايقاف) (رخصة|الرخصة|رخصتك|رخصة القيادة)"],
 prize:["(ربحت|فزت|كسبت)"+AG+"{0,15}(جائزة|الجائزة|مبلغ|سيارة|ايفون|آيفون|\\d|بطاقة|رحلة|السحب)|جائزتك|(استلام|لاستلام|استلم|تسلم|لتسلم) (الجائزة|جائزتك|ارباحك|أرباحك)|(مليون|ملايين) (دولار|جنيه|يورو)"+AG+"{0,60}(معك|ميراث|إرث|ارث|تركة|وصية|أستثمرها|استثمرها)"],
 fee:[AIMP('ادفع|سدد|حول|ارسل|ابعث|ابعت')+AG+"{0,30}(رسوم|رسم|ضريبة|عمولة|تأمين|ايداع)"+AG+"{0,40}(استلام|لاستلام|تحرير|فك|الإفراج|سحب|التحويل|تحويل|تفعيل|التوصيل|توصيل)",
  "(لاستلام|لتحرير|لفك|للإفراج عن|لسحب|لتفعيل)"+AG+"{0,60}("+AIMP('ادفع|سدد|حول')+"|رسوم|رسم)"],
 family:["(ماما|يما|يمه|امي|أمي|بابا|يابا|ابي|أبي|جدتي|جدي|تيتا|ستي|خالتي|عمتي)[،, ]+(انا |هذا |هاد |هذه )?(رقمي الجديد|انا ابنك|انا بنتك|انا حفيدك|انا حفيدتك|هذا انا|هاد انا)",
  "(في ورطة|في مشكلة|انسجنت|مسجون|مسجونة|عملت حادث|صار معي حادث|(الشرطة|البوليس) (مسكتني|ماسكيني|ماسكتني|قبضت علي|اخدتني|أخذتني)|محتاج محامي|محتاجة محامي|(ابنك|بنتك|حفيدك|حفيدتك|ابوك|أبوك|امك|أمك|زوجك|اخوك|أخوك) (تعبان|تعبانة|في المستشفى|بالمستشفى|عمل حادث|مسجون|في مشكلة|في ورطة))[^\\n]{0,100}("+APAY+"|فلوس|المبلغ|مبلغ|دولار|كفالة)",
  "(انا|أنا) (ابنك|بنتك|حفيدك|حفيدتك|ابن ابنك|بنت بنتك)(?!["+ARL+"])[^\\n]{0,100}(فلوس|المبلغ|مبلغ|دولار|كفالة|محامي|"+APAY+")"],
 newnum:["رقمي الجديد|هذا رقمي|هاد رقمي|رقم جديد|غيرت (رقمي|الرقم|تلفوني|جوالي)|(تلفوني|جوالي|موبايلي|هاتفي|تلفونه|جواله|موبايله|هاتفه|تلفونها|جوالها)"+AG+"{0,10}(انكسر|ضاع|انسرق|خرب|سقط|طاح|وقع|تعطل|مكسور|مكسورة|ضايع)|"+AIMP('احفظ|سجل')+" (الرقم|رقمي|هذا الرقم)"],
 invest:["\\d+([.,]\\d+)?\\s?%"+AG+"{0,6}(يوميا|يومياً|في اليوم|باليوم|اسبوعيا|أسبوعياً|في الأسبوع|يومي)|(أرباح|ارباح|ربح|عائد|عوائد|دخل) (مضمون|مضمونة|ثابت|ثابتة|يومي|يومية)|بدون (أي |اي )?(مخاطرة|مخاطر|خسارة)|(منصة|منصات) (تداول|استثمار|العملات الرقمية|الاستثمار)|ضاعف (اموالك|أموالك|فلوسك)"],
 job:["(كل|لكل) (مهمة|مهمه|طلب|فيديو|تقييم)"+AG+"{0,30}(دولار|\\$)","(تكسب|تكسبك|تربح|تربحك|تكسبي|تربحي|الراتب|راتبك|دخلك)"+AG+"{0,25}\\d+"+AG+"{0,20}(في الأسبوع|اسبوعيا|أسبوعياً|في اليوم|يوميا|يومياً|بالساعة)","(إعجاب|اعجاب|لايك|لايكات|تقييم|مشاهدة)"+AG+"{0,60}(دولار|\\$|اربح|ربح|دخل|عمولة)","(اربح|اكسب|دخل|راتب)"+AG+"{0,20}\\d+"+AG+"{0,20}(يوميا|يومياً|في اليوم|باليوم|يومي|بالساعة|في الساعة)","(عمل|وظيفة|شغل) (من المنزل|من البيت|عن بعد|اونلاين|أونلاين)"+AG+"{0,60}(دولار|\\$|يوميا|يومياً|بدون خبرة)"],
 recovery:["(استرداد|استرجاع|إعادة|اعادة) (اموالك|أموالك|الأموال|فلوسك) (المسروقة|المفقودة|الضائعة)"],
 overpay:["(حولت|ارسلت|دفعت|بعتت|بعثت)(لك)?"+AG+"{0,30}(بالغلط|بالخطأ|زيادة|مبلغ زائد)"+AG+"{0,40}"+AIMP('رجع|ارجع|اعد|حول')+"|"+AIMP('ارجع|رجع|اعد')+" (الفرق|المبلغ الزائد|الزيادة)"],
 tech:["(فيروس|فايروس|اختراق|برنامج ضار|برمجيات خبيثة)"+AG+"{0,40}(جهاز|كمبيوتر|الكمبيوتر|هاتف|حاسوب|الحاسوب)|(جهاز|كمبيوتر|الكمبيوتر|حاسوب|الحاسوب|هاتف|جوال)"+AG+"{0,30}(مصاب|مخترق|تم اختراقه)|(الدعم الفني|الدعم التقني) (ل|لشركة |من )?(مايكروسوفت|microsoft|آبل|ابل|apple)|تم اختراق (حسابك|جهازك|هاتفك|كمبيوترك)[^\\n]{0,80}"+AIMP('اتصل|كلم')+"|لا (تغلق|تطفئ|تقفل) (هذه الصفحة|الصفحة|المتصفح|جهازك|الكمبيوتر)"],
 remote:["anydesk|teamviewer|اني ?ديسك|ني ?ديسك|تيم ?فيوور|تيم ?فيور|الوصول عن بعد|التحكم عن بعد"],
 p2p:[APAY+AG+"{0,30}(zelle|زيل|زيلي|cash ?app|كاش ?اب|venmo|فينمو)"],
 fraud:["(عملية|معاملة|نشاط|حركة|دخول|تسجيل دخول|محاولة دخول|عملية شراء|شراء) (مشبوه|مشبوهة|غير معتاد|غير معتادة|غير مصرح|احتيالي|احتيالية)|(عملية شراء|عملية|معاملة|شراء)"+AG+"{0,60}(على انها|على أنها|كعملية) (مشبوهة|احتيالية|غير معتادة)"],
 notmine:["(إذا|اذا|ان|إن) (لم تقم|لم تكن انت|لم تطلب|لم تجر|لم تقم انت)"],
 verify:["(يرجى|الرجاء|يجب|عليك) (تحديث|تأكيد|توثيق|التحقق من)"+AG+"{0,15}(بيانات|معلومات|حساب|هوية)|"+AIMP('حدث|اكد|وثق')+" (بيانات|معلومات|حساب|هوية)|(تحديث|تأكيد) (بياناتك|معلوماتك|حسابك|هويتك)"],
 secrecy:["(لا|ما|إياك|اياك|بلاش) (تخبر|تخبري|تقول|تقولي|تحكي|تحكيلي|تعلم|تبلغ)"+AG+"{0,15}(أحدا|أحداً|احد|أحد|لأحد|بابا|ماما|لبابا|لماما|البنك|للبنك|موظف البنك|موظفي البنك|عائلتك|أهلك|اهلك|زوجك|زوجتك|اولادك|أولادك|لأمي|لامي|امي|أمي|لأبوي|لابوي|ابوي|لأبي|امك|لأمك|ابوك|لأبوك|لجدك|لجدتك|حدا|لحدا|حد|لحد)"],
 relief:["(منحة|مساعدة|دعم|تعويض) (حكومية|حكومي|مالية|مالي|فيدرالية|فيدرالي)"+AG+"{0,40}(تستحق|مؤهل|مؤهلة|تمت الموافقة|استلم|لاستلام)"],
 romance:["(جندي|ضابط|طبيب|مهندس)"+AG+"{0,40}(في الخارج|في سوريا|في اليمن|منصة نفط|منصة بترول|الأمم المتحدة|مهمة)|لا (أستطيع|استطيع|اقدر|أقدر|يمكنني) (عمل |إجراء |اجراء )?(مكالمة فيديو|فيديو|اتصال فيديو|فتح الكاميرا)"],
 utility:["(الكهرباء|الماء|المياه|الغاز)"+AG+"{0,30}(قطع|فصل|إيقاف|ايقاف)|(قطع|فصل) (الكهرباء|الماء|المياه|الغاز)"],
 taxref:["(استرداد|استرجاع) (ضريبي|الضرائب|ضريبة)"],
 loan:["(قرض|تمويل)[ء-ي]*"+AG+"{0,40}(تمت الموافقة|معتمد|موافق عليه)|تمت الموافقة على (قرض|تمويل)"],
 points:["(نقاط|النقاط)"+AG+"{0,20}(تنتهي|ستنتهي|ستسقط|ستنتهي صلاحيتها)"],
 qr:[AIMP('امسح')+" (رمز |كود )?(qr|كيو ار|الباركود)"],
 boss:["(انا|أنا|انني|إنني) (في|ب) (اجتماع|الاجتماع)|خدمة سريعة|أريد منك خدمة|اريد منك خدمة"],
 sext:["(فيديو|صور|فيديوهات) (فاضح|فاضحة|خاص|خاصة|حميمة|محرج|محرجة)"+AG+"{0,40}(سأنشر|سانشر|سأرسل|سارسل|نشر|أهلك|اهلك|اصدقائك|أصدقائك|جهات الاتصال)"],
 rental:["لا (أستطيع|استطيع|اقدر|أقدر) (أن )?(أريك|اريك|اوريك|أوريك) (الشقة|البيت|المنزل)|(انا|أنا) (خارج البلد|في الخارج|مسافر)"+AG+"{0,40}(المفتاح|المفاتيح|عربون|تأمين|الإيجار)"],
 pet:["(جرو|جراء|قطة|قطط|كلب)"+AG+"{0,50}(شحن|توصيل|قفص|تأمين)"],
 onlypay:["(أقبل|اقبل|نقبل) (فقط )?(zelle|زيل|cash ?app|venmo|بطاقات هدايا|عملات رقمية|بيتكوين) فقط|(الدفع|ادفع) (فقط )?(عن طريق|عبر|ب) (zelle|زيل|cash ?app|بطاقات هدايا|بيتكوين) فقط"],
 upgrade:["(ترقية|تحويل) (حسابك|الحساب) (إلى|الى) (حساب )?(تجاري|أعمال|اعمال)"],
 buyer:["(سأرسل|سارسل|ببعت) (مندوب|سائق|أخي|اخي|شخص) (لاستلام|لأخذ|ياخذ)|(لأتأكد|لاتأكد|للتأكد) (أنك|انك) (حقيقي|حقيقية)"],
 medicare:["(medicare|ميديكير|ميديكيد|medicaid)"+AG+"{0,40}(رقم|بطاقة جديدة|مجاني|مجانية)"],
 payroll:["(تغيير|تحديث|غير|حدث) (بيانات )?(الإيداع المباشر|direct deposit|حساب الراتب|بيانات الراتب)"],
 charity:["(تبرع|تبرعات|التبرع|مساعدة المتضررين)"+AG+"{0,40}(zelle|زيل|cash ?app|بطاقات هدايا|بيتكوين|عملات رقمية)"],
 urgent:["فورا|فوراً|حالا|حالاً|عاجل|على الفور|بأسرع وقت|خلال \\d+ ?(ساعة|ساعات|دقيقة|دقائق|يوم)|آخر (فرصة|تحذير|إنذار)|اخر (فرصة|تحذير|انذار)"],
 app:[AIMP('تواصل|راسل|كلم|اضف|ضيف|انتقل|حمل|نزل')+AG+"{0,25}(واتساب|واتس اب|واتس|whatsapp|تيليجرام|تلغرام|تليجرام|telegram|سيجنال|signal)|(نتحدث|نتكلم|نحكي|التحدث|الحديث|نكمل|نتواصل) (على|عبر|في|ب) (واتساب|واتس اب|واتس|whatsapp|تيليجرام|تلغرام|تليجرام|telegram|سيجنال|signal)"],
 stranger:["(وجدت|رأيت|رايت|شفت|لقيت) (ملفك|حسابك|بروفايلك|صفحتك|صورتك)|(رقم|الرقم|للرقم) (خطأ|غلط|الخطأ|الغلط)|هل تتذكرني|تتذكرني|(سعيد|سعيدة) بالتعرف عليك|تشرفت بمعرفتك|(أرسلت|ارسلت) (الرسالة|رسالة|رسالتي) (بالغلط|بالخطأ)"],
 generic:["عميلنا (العزيز|الكريم)|(عزيزي|عزيزتي) (العميل|المستخدم|المشترك)"],
 click:[AIMP('اضغط|انقر|افتح|ادخل')+" (على )?(الرابط|الزر|هنا)|(عبر|على|من خلال) الرابط"],
 call:[AIMP('اتصل|كلم|رن')+AG+"{0,40}"+ANUM]
};
for (const r of RULES) if (XRE.ar[r.id]) r.re.push(...XRE.ar[r.id].map(s => XL(AB + '(?:' + afs(s) + ')', 'ar')));
NEGX.ar = new RegExp(afs('(?:^|[^'+ARL+'])(و?لا|لن|ما|إياك|اياك|ممنوع|عدم|أبدا|ابدا)\\s+((تشارك|تعطي|ترسل|تخبر|هذا|الرمز|الكود|مع|احد|أحد|لأحد|اي|أي|ابدا|أبدا)\\s+)*$'));
const HG = '[^.!?\\n]';
// Haitian: the "I sent" forms (m voye, mwen te voye) aren't asks
const HNOT = '(?<!\\b(?:m|mwen|m te|mwen te|m deja|mwen deja|m fin|mwen fin|m sot|mwen sot|li|li te|m ap|mwen ap|map|m pral|mwen pral|m a|m va|n ap|nou ap)\\s)';
XRE.ht = {
 safeacct:["\\b(transfere|voye|mete|depoze|retire)\\b"+HG+"{0,40}\\b(nan|sou) (yon )?kont (sekirite|an sekirite|pwoteje|tanporè|espesyal|apa)\\b|\\bkont (sekirite|an sekirite|pwoteje|tanporè)\\b"+HG+"{0,40}\\b(transfere|voye|mete|depoze)\\b"],
 official:["\\b(polis|lapolis|fbi|uscis|imigrasyon|irs|anbasad|konsila|tribinal|sekirite sosyal)\\b"+HG+"{0,60}\\b(pwoblèm|depòte|arete|kriminèl|ankèt|lajan sal|sispann|manda|dosye w)\\b"],
 secret:["\\b(voye|bay|di)\\b"+HG+"{0,30}\\b(kòd|modpas|mo de pas|pin|cvv|nimewo kat)\\b"+HG+"{0,30}\\b(ban|ba|bay) (m|mwen|nou)\\b","\\b(kòd|modpas|pin)\\b"+HG+"{0,60}\\b(voye l|voye li|ban m|ban mwen|ba m|ban nou|ba nou)\\b","\\b(voye|bay)\\b"+HG+"{0,15}\\b(kòd|modpas|pin)\\b"+HG+"{0,30}\\b(ou|w) (jis |fèk |fenk )?resevwa\\b"],
 gift:["\\b(achte|peye|voye|pran foto)\\b"+HG+"{0,40}\\bkat (kado|google play|itunes|steam|apple|amazon)\\b","\\bkat (kado|google play|itunes|steam)\\b"+HG+"{0,40}\\b(kòd|foto|nimewo|dèyè)\\b"],
 crypto:["\\b(machin|atm) (bitcoin|kripto)\\b|\\b(envesti|depoze|voye|achte|peye|mete)\\b"+HG+"{0,40}\\b(bitcoin|btc|kripto|usdt|tether)\\b|\\badrès (wallet|bous|pòtfèy)\\b"],
 wire:["\\b(retire|rale) tout (lajan|kòb) (ou|w)\\b|\\b(kourye|yon moun|mesaje)\\b"+HG+"{0,20}\\b(ap vin pran|pral vin pran|vin chèche) (lajan|kòb)\\b"],
 threat:["\\b(polis|lapolis)\\b"+HG+"{0,20}\\barete\\b|\\b(arete w|ap arete|depòte w|ap depòte|depòtasyon|manda arestasyon|lajan sal)\\b|\\b(kont|kat)\\b"+HG+"{0,30}\\b(bloke|fèmen|sispann|jele)\\b"],
 delivery:["\\b(pake|koli|kòmand)\\b"+HG+"{0,50}\\b(bloke|pa ka livre|retni|an reta|pa konplè|frè livrezon|ladwàn)\\b|\\b(peye|frè) (frè )?livrezon\\b"],
 toll:["\\b(peyaj|peaj|toll|ez ?pass|sunpass)\\b"+HG+"{0,40}\\b(pa peye|ki pa peye|dwe|an reta|amann)\\b"],
 ticket:["\\b(kontravansyon|tikè|amann) (pakin|sikilasyon|vitès)\\b"+HG+"{0,40}\\b(peye|an reta)\\b|\\b(sispann|retire) (lisans|pèmi kondwi)\\b"],
 prize:["\\bou (genyen|gagne|te genyen|fèk genyen|fenk genyen)\\b"+HG+"{0,40}\\b(lotri|tiraj|konkou|gwo pri|gayan)\\b|\\b(lotri|tiraj|konkou)\\b"+HG+"{0,40}\\b(genyen|gagne|gayan)\\b|\\bfelisitasyon\\b"+HG+"{0,40}\\b(genyen|gagne|gayan)\\b"],
 fee:["\\b(peye|voye)\\b"+HG+"{0,30}\\b(frè|taks|komisyon|asirans|depo)\\b"+HG+"{0,40}\\b(resevwa|debloke|libere|retire|tretman|aplikasyon|rezève|livrezon|transfè)\\b","\\bpou ((w|ou|nou) )?(ka )?(resevwa|debloke|touche) (lajan|pri|kòb)\\b"+HG+"{0,40}\\bpeye\\b","\\b(tps|pèmi travay|parol|kat vèt|green card|azil|viza|imigrasyon)\\b[^\\n]{0,100}\\b(peye|voye)\\b"+HG+"{0,30}(\\d|dola|\\$)|\\bpeye\\b"+HG+"{0,60}\\b(tps|parol|imigrasyon|aplikasyon)\\b"],
 family:["\\b(manmi|manman|papi|papa|grann|granmè|granpapa|tonton|matant)[, ]+(se mwen|se mwen menm|se pitit ou|se pitit pitit ou)\\b","\\b((mwen|m) (te )?fè (yon )?aksidan|(polis|lapolis) (la )?(kenbe|arete|fèmen) (m|mwen)|se pitit pitit ou|(mwen|m) nan prizon)\\b[^\\n]{0,100}\\b(voye|bezwen|dola|lajan|kòb|kosyon)\\b","\\b(mwen|m) (nan|gen yon|gen) (pwoblèm|ka|aksidan|prizon|tèt chaje)\\b"+HG+"{0,60}\\b(voye|bezwen|dola|lajan|kòb|kosyon)\\b"],
 newnum:["\\b(mwen|m) chanje nimewo\\b|\\bnouvo nimewo\\b|\\btelefòn (mwen|m) (kraze|pèdi|tonbe|vole)\\b|\\bsere nimewo (sa a|mwen)\\b"],
 invest:["\\d+([.,]\\d+)?\\s?%"+HG+"{0,15}\\b(chak jou|pa jou|chak semèn|pa semèn)\\b|\\b(pwofi|benefis|retou) (garanti|chak jou)\\b|\\bgaranti\\b"+HG+"{0,20}\\bpwofi\\b|\\b(pa gen|san) (okenn )?risk\\b|\\bplatfòm (envestisman|tranzaksyon|kripto|trading)\\b"],
 job:["\\b(peye|touche|fè)\\b"+HG+"{0,10}(\\d+|\\$) ?(dola )?pou chak (tach|travay|videyo|like|komand)\\b","\\b(like|lay?ke|bay nòt|evalye)\\b"+HG+"{0,60}(dola|\\$|\\btouche\\b|\\bpeye\\b)","\\btouche\\b"+HG+"{0,20}\\d+"+HG+"{0,15}\\b(pa jou|chak jou|pa lè|pa èdtan)\\b","\\btravay (lakay|sou entènèt|a distans)\\b"+HG+"{0,60}(dola|\\$|\\bpa bezwen eksperyans\\b)"],
 recovery:["\\b(rekipere|jwenn|remèt) (lajan|kòb) (ou|w) (ou te pèdi|yo te vòlè|ki te pèdi)\\b"],
 overpay:["\\b(voye|peye)\\b"+HG+"{0,40}\\b(twòp|pa erè|an plis)\\b[^\\n]{0,60}\\b(remèt|voye (l|li|yo) tounen|retounen)\\b"],
 tech:["\\b(viris|virus|pirate|piraj)\\b"+HG+"{0,40}\\b(òdinatè|odinatè|telefòn|aparèy|kont)\\b|\\b(sipò teknik|sèvis teknik) (microsoft|apple)\\b"],
 remote:["\\b(anydesk|teamviewer)\\b"],
 p2p:[HNOT+"\\b(voye|peye|transfere)\\b"+HG+"{0,40}\\b(zelle|cash ?app|venmo|moncash|natcash)\\b"],
 fraud:["\\baktivite (sispèk|dwòl|etranj)\\b|\\b(tranzaksyon|acha) (sispèk|dwòl|ou pa otorize)\\b|\\b(koneksyon|konekte) (sispèk|etranj)\\b|\\b(acha|tranzaksyon|peman)\\b"+HG+"{0,60}\\b(make|konsidere) (kòm|tankou) (sispèk|dwòl|fwod)\\b"],
 notmine:["\\bsi se pa (ou|w) ki (fè|te fè|mande|te mande|otorize)\\b|\\bsi se pa (ou|w)( menm)?(?=\\s*[,.;:!]|\\s+rele\\b)"],
 verify:["\\b(mete|met)\\b"+HG+"{0,15}\\b(enfòmasyon|kont)\\b"+HG+"{0,10}\\bajou\\b|\\b(verifye|konfime) (kont|enfòmasyon|idantite|done)\\b"],
 secrecy:["\\bpa (di|pale ak|pale avè|pale avèk|rakonte)\\b"+HG+"{0,15}\\b(pèsonn|papi|manmi|papa|manman|bank|labank|fanmi|moun)\\b"],
 relief:["\\b(èd|lajan) (gouvènman|federal)\\b"+HG+"{0,40}\\b(kalifye|resevwa|apwouve)\\b|\\b(ou|w) kalifye pou\\b"+HG+"{0,30}\\b(èd|lajan|sibvansyon|asistans)\\b"],
 romance:["\\b(sòlda|doktè|enjenyè|enjenye)\\b"+HG+"{0,40}\\b(platfòm petwòl|lòt bò dlo|nasyonzini|misyon)\\b|\\bpa ka fè (apèl|apel) videyo\\b"],
 utility:["\\b(kouran|limyè|dlo|gaz)\\b"+HG+"{0,30}\\b(koupe|fèmen)\\b"],
 taxref:["\\b(ranbousman|kòb) taks\\b"],
 loan:["\\b(prè|kredi) (apwouve|aksepte)\\b"],
 points:["\\bpwen\\b"+HG+"{0,20}\\b(ap ekspire|pral ekspire)\\b"],
 qr:["\\b(eskane|skane) (kòd )?qr\\b"],
 boss:["\\bmwen nan (yon )?reyinyon\\b"+HG+"{0,60}\\b(achte|kat|sèvis)\\b|\\bfè m yon ti sèvis\\b"],
 sext:["\\b(videyo|foto) (prive|entim|sal)\\b"+HG+"{0,40}\\b(voye bay|pibliye|fanmi|zanmi)\\b"],
 rental:["\\bmwen pa ka montre w (kay|apatman)\\b"],
 pet:["\\b(ti chen|chyen|chat)\\b"+HG+"{0,50}\\b(transpò|livrezon|kaj|asirans)\\b"],
 onlypay:["\\bse (zelle|cash ?app|moncash|kat kado) sèlman\\b"],
 upgrade:["\\bkont biznis\\b"+HG+"{0,30}\\b(peye|debloke)\\b"],
 buyer:["\\bvoye (yon )?(kourye|chofè|moun) (vin )?pran\\b"],
 medicare:["\\b(medicare|medicaid)\\b"+HG+"{0,40}\\b(nimewo|nouvo kat|gratis)\\b"],
 payroll:["\\b(chanje|mete ajou) (enfòmasyon )?(depo dirèk|direct deposit)\\b"],
 charity:["\\b(don|kontribisyon)\\b"+HG+"{0,40}\\b(zelle|cash ?app|moncash|kat kado|bitcoin)\\b"],
 urgent:["\\b(touswit|kounye a la menm|ijan|ijans|plas yo limite|dènye chans|dènye avi|avi final)\\b|\\bnan \\d+ ?(èdtan|minit)\\b"],
 app:["\\b(ekri|pale|kontakte|ajoute|kontinye)\\b"+HG+"{0,25}\\b(whatsapp|telegram|signal)\\b"],
 stranger:["\\b(mwen )?(wè|jwenn) (pwofil|kont|foto) (ou|w)\\b|\\b(move|mal) nimewo\\b|\\bou sonje m\\b"],
 generic:["\\b(kliyan (nou )?(renmen|cheri)|chè kliyan)\\b"],
 click:["\\b(klike|klik|peze|louvri) (sou )?(lyen|bouton)\\b"],
 call:["\\b(rele|kontakte)\\b"+HG+"{0,40}"+ANUM]
};
for (const r of RULES) if (XRE.ht[r.id]) r.re.push(...XRE.ht[r.id].map(s => XL(fold(s), 'ht')));
NEGX.ht = /(\bpa|\bpa janm|\bpesonn|\bjanm)\s+((janm|bay|voye|pataje|di|pesonn|ka|dwe)\s+)*$/;
// Haitian words that English, Spanish, Portuguese and Tagalog don't use (checked on the folded copy)
const HTW = /\b(mwen|nou|yon|kounye|lajan|kob|tanpri|mesi|anpil|bezwen|konnen|voye|peye|labank|jodi|demen|rele|travay|lakay|avek|epi|kijan|poukisa|fanmi|pitit|manmi|nimewo|dola|kont|kod|pou|ki|sa a|ou a|ap|bonjou|felisitasyon|edtan|frè|fre|pake|ozetazini|ayiti)\b/gi;
// r10b: Hindi and French. Hindi patterns run on a folded copy of the accent-folded text: no nukta (क़ → क, ड़ → ड),
// chandrabindu → anusvara (हूँ → हूं), no zero-width joiners, Devanagari digits → 0-9, with a map back to the original
// positions for highlights. Each pattern is written in ordinary spelling and folded the same way when it is added. Hindi
// patterns cover Devanagari and the common Romanized Hindi (Hinglish) spellings ("aapka account block ho gaya", "OTP share
// karein"). French patterns run on the accent-folded copy like Spanish and Haitian Creole (é è ê à ç fold to e a c) and
// are written without accents; they cover US and Canadian French (Interac, Agence du revenu). Each set runs only when the
// page is in that language or the text is written in it, so other results never change. Every gap is bounded.
function hfold(t){
 let s='',map=[];
 for(let i=0;i<t.length;i++){
  const c=t.charCodeAt(i);
  if(c===0x93C||c===0x200C||c===0x200D)continue;
  let o=t[i];
  if(c>=0x958&&c<=0x95F)o='कखगजडढफय'[c-0x958];
  else if(c===0x901)o='ं';
  else if(c>=0x966&&c<=0x96F)o=String.fromCharCode(48+c-0x966);
  s+=o;map.push(i);
 }
 return {s,map};
}
const hfs = s => hfold(s).s;
const IG = '[^.!?।\\n]';
// a gap that doesn't cross a "don't" (मत, न, नहीं, mat, na, nahi): "OTP किसी को न बताएं" is the safe kind
const IGN = '(?:(?!मत|नही|(?<![\\u0900-\\u097F])न(?![\\u0900-\\u097F])|\\bmat\\b|\\bnahi|\\bna\\b)[^.!?।\\n])';
const IV_SEND = 'भेजें|भेजो|भेजिए|भेजिये|भेज दो|भेज दें|भेज दीजिए|भेज दीजिये|भेज देना|bhejo|bhejein|bhejen|bhejiye|bhej do|bhej dein|bhej dijiye|bhej dena|send karo|send karein|send kar do';
const IV_TELL = 'बताएं|बताओ|बताइए|बताइये|बता दो|बता दें|बता दीजिए|बता दीजिये|बोलो|बोलिए|पढ़कर सुनाइए|batao|bataiye|bataye|batayein|bata do|bata dein|bata dijiye|bolo|boliye|padh ke sunao|padhkar sunao';
const IV_SHARE = 'शेयर करें|शेयर करो|शेयर कीजिए|शेयर कीजिये|शेयर कर दें|शेयर कर दो|साझा करें|साझा कीजिए|share karein|share karen|share kare|share karo|share kijiye|share kar do|share kar dein|share kar dijiye';
const IV_GIVE = 'दीजिए|दीजिये|दे दो|दे दें|दे दीजिए|दे दीजिये|dijiye|de do|de dein|de dijiye';
const ICODE = 'ओटीपी|otp|कोड|code|पिन|pin|पासवर्ड|password|सीवीवी|cvv|कार्ड नंबर|card number|card no|आधार नंबर|aadhaar number|aadhar number|पैन नंबर|ssn|सोशल सिक्योरिटी नंबर|social security number';
const IMONEY = '(पैसे|पैसा|रुपये|रुपए|रुपया|डॉलर|paise|paisa|pese|rupaye|rupay|rupees|rs\\.?|dollar|dollars|\\$ ?\\d|₹ ?\\d)';
XRE.hi = {
 safeacct:["(सुरक्षित|सेफ|safe|secure|सरकारी|sarkari|आरबीआई|rbi)( के| ke)? (खाते|खाता|अकाउंट|account)"+IG+"{0,30}(ट्रांसफर|जमा|भेज|डाल|transfer|jama|bhej|daal|dal)","(ट्रांसफर|जमा|भेज|transfer|jama|bhej)"+IG+"{0,40}(सुरक्षित|सेफ|safe|secure|सरकारी|आरबीआई|rbi) (खाते|खाता|अकाउंट|account)","(पैसे|पैसा|paise|रकम|rakam|raqam)"+IG+"{0,30}(सुरक्षित|safe) (रखने|करने|rakhne|karne) (के लिए|ke liye)"],
 official:["(पुलिस|police|सीबीआई|cbi|क्राइम ब्रांच|crime branch|कस्टम्स|कस्टम|customs|नारकोटिक्स|narcotics|एनसीबी|ncb|आयकर विभाग|income tax|irs|uscis|इमिग्रेशन|immigration|दूतावास|एम्बेसी|embassy|ट्राई|trai|साइबर सेल|cyber cell|साइबर क्राइम|cyber crime)"+IG+"{0,60}(मनी लॉन्ड्रिंग|money laundering|ड्रग्स|drugs|गिरफ्तार|giraftar|giraftaar|arrest|अरेस्ट|वारंट|warrant|केस दर्ज|case darj|case file|एफआईआर|fir|जांच|jaanch|janch|investigation|डिपोर्ट|deport|अवैध|illegal|डिजिटल अरेस्ट|digital arrest|गड़बड़ी|gadbadi)","(डिजिटल अरेस्ट|digital arrest)","(पार्सल|parcel|पैकेट|packet|कूरियर|courier)"+IG+"{0,60}(ड्रग्स|drugs|पासपोर्ट|passport|अवैध|illegal|ज़ब्त|jabt|zabt|seize)","(मैं|main|mai|हम|hum) (सीबीआई|cbi|पुलिस|police|कस्टम्स|customs|आयकर|income tax|irs|uscis|ट्राई|trai)"+IG+"{0,30}(से|se|अधिकारी|officer|ऑफिसर|inspector|इंस्पेक्टर)"],
 secret:["("+ICODE+")"+IGN+"{0,40}("+IV_SEND+"|"+IV_TELL+"|"+IV_SHARE+"|"+IV_GIVE+")","("+IV_SEND+"|"+IV_TELL+"|"+IV_SHARE+") (वह |वो |wo |woh |apna |अपना )?(ओटीपी|otp|कोड|code|पिन|pin|पासवर्ड|password)"],
 gift:["(गिफ्ट कार्ड|गिफ्ट कार्ड्स|gift card|gift cards|giftcard|गूगल प्ले|google play|आईट्यून्स|itunes|steam|स्टीम|ऐप्पल कार्ड|एप्पल कार्ड|apple card)"+IG+"{0,60}(खरीदें|खरीदो|खरीदिए|खरीद कर|खरीदकर|khareedo|kharido|khareed kar|kharid kar|khareedein|kharidein|khareed ke|kharid ke|भेजें|भेजो|भेजिए|bhejo|bhejiye|bhejein|से करें|से भुगतान|se karein|se pay|के नंबर|ke number|का कोड|ka code|के कोड|ke code)","(भुगतान|पेमेंट|payment|pay)"+IG+"{0,30}(गिफ्ट कार्ड|gift card)","(कार्ड|card) (के|का|ke|ka) (पीछे|peeche|piche|pichhe)"+IG+"{0,30}(कोड|code|फोटो|photo)","(कार्ड|card) (के|का|ke|ka) (पीछे|peeche|piche|pichhe)"+IG+"{0,15}(नंबर|number)"+IG+"{0,15}(भेज|bhej|बता|bata|फोटो|photo)"],
 crypto:["(बिटकॉइन|bitcoin) (एटीएम|atm|मशीन|machine)","(निवेश करें|निवेश करो|invest karein|invest karo|invest kare|जमा करें|jama karein|jama karo|भेजें|bhejo|bhejein|खरीदें|khareedo|kharido|deposit karein|deposit karo)"+IG+"{0,30}(बिटकॉइन|bitcoin|btc|क्रिप्टो|crypto|usdt|यूएसडीटी|tether)","(बिटकॉइन|bitcoin|btc|क्रिप्टो|crypto|usdt|यूएसडीटी)"+IG+"{0,40}(में निवेश करें|mein invest karein|mein invest karo|में भेजें|mein bhejo|me bhejo|में जमा करें|mein jama karein|deposit karein|deposit karo|jama karein|jama karo)"],
 wire:["(वेस्टर्न यूनियन|मनीग्राम)","(कूरियर|courier|आदमी|aadmi|बंदा|banda)"+IG+"{0,30}(पैसे|paise|कैश|cash|नकद|nakad) (लेने|lene) (आएगा|aayega|ayega|aaega)","(सारे|सारा|saare|sare|पूरे|poore|pure) (पैसे|paise|पैसा|paisa) (निकाल|nikal)"],
 threat:["(गिरफ्तार|giraftar|giraftaar|arrest|अरेस्ट)"+IG+"{0,20}(कर लिया जाएगा|किया जाएगा|किया जायेगा|हो जाएंगे|हो जाओगे|करेगी|करेंगे|कर लेंगे|karegi|karenge|kar lenge|ho jaoge|ho jayenge|kiya jayega|kar liya jayega)","(डिपोर्ट|deport|निर्वासित)"+IG+"{0,20}(कर दिया जाएगा|किया जाएगा|कर दिए जाएंगे|kar diya jayega|kiya jayega|ho jaoge|कर देंगे|kar denge|हो जाएंगे|ho jayenge)","(खाता|खाते|अकाउंट|account|सिम|sim|नंबर|number|कनेक्शन|connection)"+IG+"{0,30}(ब्लॉक|block|बंद|band|निलंबित|suspend|फ्रीज|freeze)"+IG+"{0,10}(हो जाएगा|हो जाएगी|हो गया|हो गयी|हो गई|कर दिया|कर दी|किया जाएगा|ho jayega|ho jaayega|ho jayegi|ho gaya|ho gayi|kar diya|kar di|kiya jayega)","(वारंट|warrant)","(डिजिटल अरेस्ट|digital arrest)"],
 delivery:["(पार्सल|parcel|पैकेज|package|शिपमेंट|shipment|ऑर्डर|order)"+IG+"{0,50}(रुका|रोका|रोक दिया|अटका|ruka|roka|atka|पता अधूरा|अधूरे पते|adhura|गलत पता|galat pata|डिलीवर नहीं|deliver nahi|कस्टम ड्यूटी|custom duty|डिलीवरी शुल्क|डिलीवरी चार्ज|delivery charge|delivery fee|redelivery|री-डिलीवरी)"],
 toll:["(टोल|toll|ई-?जेड ?पास|ez ?pass|sunpass)"+IG+"{0,40}(बकाया|bakaya|बाकी|baki|baaki|जुर्माना|jurmana|unpaid|अदा नहीं)","(फास्टैग|fastag)"+IG+"{0,40}(केवाईसी|kyc|ब्लॉक|block|बंद|band)"],
 ticket:["(चालान|challan|ट्रैफिक टिकट|traffic ticket)"+IG+"{0,40}(भुगतान|भरें|भर दें|bharein|bhar do|pay|लाइसेंस|license|निलंबित|suspend|बकाया|pending|लंबित)","(लाइसेंस|license|ड्राइविंग लाइसेंस) (निलंबित|रद्द|suspend|cancel)"],
 prize:["(आपने|aapne|apne|आप ने|aap)"+IG+"{0,30}(लॉटरी|lottery|इनाम|inaam|prize|प्राइज|लाख|lakh|करोड़|crore|रुपये|rupaye|rupay|\\$|डॉलर|dollar|आईफोन|iphone|कार|car)"+IG+"{0,20}(जीते|जीता|जीती|जीत लिए|जीत लिया|jeete|jeeta|jeeti|jite|jita|jeet liye|jeet liya)","(लॉटरी|lottery|kbc|केबीसी|कौन बनेगा करोड़पति|kaun banega crorepati|lucky draw|लकी ड्रॉ|इनामी)"+IG+"{0,60}(जीत|jeet|jit|विजेता|winner|लगी|lagi|निकली|nikli|चुने गए|chune gaye|selected)","(बधाई|badhai|मुबारक|mubarak|congratulations|congrats)"+IG+"{0,60}(लॉटरी|lottery|इनाम|inaam|prize|प्राइज|लाख|lakh|करोड़|crore|cash prize|चुने गए|chune gaye|selected|lucky)"],
 fee:["(पाने|लेने|प्राप्त करने|निकालने|छुड़ाने|पाने|paane|pane|lene|nikalne|prapt karne|chhudane|release karne|unlock karne)"+IG+"{0,10}(के लिए|ke liye|ke liy)"+IG+"{0,40}(फीस|fee|शुल्क|shulk|चार्ज|charge|टैक्स|tax|जीएसटी|gst)","(फीस|fee|शुल्क|shulk|चार्ज|charge|टैक्स|tax)"+IG+"{0,40}(पाने|लेने|प्राप्त करने|निकालने|paane|lene|nikalne|prapt karne) (के लिए|ke liye)","(लॉटरी|lottery|इनाम|inaam|prize|लोन|loan|नौकरी|naukri|job|रिफंड|refund|वीज़ा|visa|ग्रीन कार्ड|green card)"+IG+"{0,60}(प्रोसेसिंग फीस|processing fee|registration fee|रजिस्ट्रेशन फीस|शुल्क|shulk)"+IG+"{0,30}(जमा|jama|भरें|bharein|भेजें|bhejein|bhejo|पे करें|pay karein|pay karo)"],
 family:["(मम्मी|माँ|मां|पापा|नानी|नाना|दादी|दादा|mummy|mumma|mom|maa|papa|nani|dadi|dada|nana)[, ]+(मैं हूं|मैं हूँ|मैं बोल रहा|मैं बोल रही|main hoon|main hun|main hu|mai hu|mai hoon|main bol raha|main bol rahi)","(मैं|main|mai) (मुसीबत|musibat|museebat|परेशानी|pareshani|problem|प्रॉब्लम|जेल|jail|अस्पताल|hospital|थाने|thane|हवालात|lockup)( में| mein| me)[^\\n]{0,100}(पैसे|पैसा|paise|रुपये|rupaye|\\$|डॉलर|dollar|भेज|bhej|चाहिए|chahiye|जमानत|zamanat|jamanat|वकील|vakil|wakil)","(एक्सीडेंट|accident|दुर्घटना)[^\\n]{0,100}(पैसे|paise|\\$|चाहिए|chahiye|भेज|bhej|जमानत|jamanat|zamanat)","(पुलिस|police) (ने )?(पकड़ लिया|पकड़ा|गिरफ्तार कर|pakad liya|pakda|arrest kar)[^\\n]{0,100}(पैसे|paise|\\$|चाहिए|chahiye|भेज|bhej|जमानत|jamanat|zamanat)"],
 newnum:["(नया नंबर|नए नंबर|naya number|naye number|naya no)","(मेरा|mera) (फोन|फ़ोन|phone|mobile|मोबाइल)"+IG+"{0,10}(खो गया|टूट गया|गिर गया|चोरी हो गया|खराब हो गया|kho gaya|toot gaya|tut gaya|gir gaya|chori ho gaya|kharab ho gaya)"],
 invest:["\\d+([.,]\\d+)?\\s?%"+IG+"{0,20}(रोज़|रोज|roz|rozana|daily|प्रतिदिन|हर दिन|har din|हर हफ्ते|har hafte|har week|weekly|साप्ताहिक|हर महीने|har mahine|monthly|रिटर्न|return|मुनाफा|munafa|profit)","(गारंटीड|गारंटी|guaranteed|guarantee|पक्का|pakka|फिक्स्ड|fixed)"+IG+"{0,20}(रिटर्न|return|मुनाफा|munafa|profit|प्रॉफिट|लाभ|labh|कमाई|kamai)","(कोई|koi|zero|ज़ीरो|बिना|bina|no) (रिस्क|risk|जोखिम|jokhim)","(स्टॉक|stock|शेयर मार्केट|share market|ट्रेडिंग|trading|आईपीओ|ipo|क्रिप्टो|crypto|निवेश|investment|vip)"+IG+"{0,20}(ग्रुप|group|क्लब|club)"],
 job:["(लाइक|like|सब्सक्राइब|subscribe|रिव्यू|review|रेटिंग|rating|वीडियो देख|video dekh)"+IG+"{0,60}(रुपये|रुपए|rupaye|rupay|rs|₹|\\$|डॉलर|dollar|कमाएं|kamayein|kamaye|kamao|कमाओ|कमाई|kamai)","(घर बैठे|ghar baithe|ghar se kaam|work from home|पार्ट टाइम|part time|part-time)"+IG+"{0,80}(रुपये|rupaye|₹|\\$|कमाएं|kamayein|kamao|कमाओ|कमाई|kamai|अनुभव नहीं|anubhav nahi|experience nahi|no experience)","(हर|har|प्रति|prati|per) (टास्क|task|लाइक|like|वीडियो|video|रिव्यू|review)"+IG+"{0,20}(\\d|रुपये|rupaye|\\$)"],
 recovery:["(खोए|खोया|डूबे|डूबा|ठगे|लूटे|khoye|khoya|dube|doobe|thage)"+IG+"{0,20}(पैसे|paise|रकम|rakam|फंड|funds)"+IG+"{0,30}(वापस|wapas|vapas|रिकवर|recover)","(पैसे|paise|रकम|funds)"+IG+"{0,20}(वापस दिला|wapas dila|vapas dila|रिकवर कर|recover kar)"],
 overpay:["(गलती से|galti se|ज़्यादा|ज्यादा|zyada|jyada|extra|एक्स्ट्रा)"+IG+"{0,40}"+IMONEY+IG+"{0,40}(भेज दिए|भेजे|bhej diye|transfer|ट्रांसफर|आ गए|aa gaye)[^\\n]{0,80}(वापस|wapas|vapas|लौटा|lauta|return)"],
 tech:["(वायरस|virus|हैक|hack|मैलवेयर|malware)"+IG+"{0,40}(कंप्यूटर|computer|मोबाइल|mobile|फोन|phone|डिवाइस|device|अकाउंट|account|लैपटॉप|laptop)","(कंप्यूटर|computer|मोबाइल|फोन|phone|device|डिवाइस|लैपटॉप|laptop)"+IG+"{0,30}(वायरस|virus|हैक|hack)","(माइक्रोसॉफ्ट|microsoft|एप्पल|ऐप्पल|apple|विंडोज|windows) (सपोर्ट|support|टेक्निकल|technical|टेक सपोर्ट|tech support)"],
 remote:["(एनीडेस्क|anydesk|टीमव्यूअर|teamviewer|quick ?support|क्विक सपोर्ट|rustdesk|स्क्रीन शेयर|screen share)"],
 p2p:["(zelle|cash ?app|venmo|कैश ऐप|वेनमो)"+IG+"{0,20}(कर दो|कर दीजिए|कर दें|करें|kar do|kar dijiye|kar dein|karein|karo|से भेजें|से भेजो|se bhejo|se bhejein|se bhej do|पर भेजें|par bhejo|se pay karo|se payment karo|se payment karein)","(भेजें|भेजो|bhejo|bhejein|bhej do|पे करें|pay karo|pay karein)"+IG+"{0,30}(zelle|cash ?app|venmo)"],
 fraud:["(संदिग्ध|sandigdh|suspicious|अनधिकृत|unauthorized|असामान्य|unusual) (गतिविधि|गतिविधियों|लेनदेन|लेन-देन|ट्रांजैक्शन|transaction|activity|लॉगिन|login|खरीद)","(गतिविधि|लेनदेन|ट्रांजैक्शन|transaction|activity)"+IG+"{0,10}(संदिग्ध|suspicious)"],
 notmine:["(अगर|agar|यदि|yadi)"+IG+"{0,20}(आपने नहीं|आप ने नहीं|aapne nahi|apne nahi|aapne nahin)"+IG+"{0,10}(किया|की|किए|kiya|ki|kiye)"],
 verify:["(केवाईसी|kyc)"+IG+"{0,30}(अपडेट|update|पूरा करें|पूरी करें|verify|वेरिफाई|सत्यापित)","(अपनी|apni|आपकी|aapki) (जानकारी|jankari|jaankari|details|डिटेल्स|पहचान|pehchan)"+IG+"{0,20}(सत्यापित|verify|वेरिफाई|अपडेट|update|confirm|कन्फर्म)","(खाता|खाते|अकाउंट|account)"+IG+"{0,20}(सत्यापित करें|verify karein|verify karo|वेरिफाई करें)"],
 secrecy:["(किसी को|kisi ko|किसी से|kisi se)"+IG+"{0,10}(मत|न|नहीं|nahi|mat|na) ?(बताना|बताइए|बताइये|बताएं|बताओ|batana|bataiye|batao|bataye|कहना|kehna|बोलना|bolna)","(मम्मी|पापा|घर वालों|घरवालों|परिवार|बैंक|mummy|papa|ghar walon|gharwalon|parivar|bank|family)"+IG+"{0,15}(को|ko|से|se)"+IG+"{0,5}(मत|न|mat|na|nahi) ?(बताना|बताइए|बताएं|बताओ|batana|bataiye|batao|kehna|bolna)","(गुप्त|gupt|secret|सीक्रेट) (रखें|रखना|रखिए|रखो|rakhna|rakhein|rakho|rakhiye)"],
 relief:["(सरकारी|sarkari|government)"+IG+"{0,10}(योजना|yojana|सहायता|sahayata|मदद|madad|grant|ग्रांट|सब्सिडी|subsidy)"+IG+"{0,40}(पात्र|eligible|मिलेगी|milegi|मिलेगा|milega|स्वीकृत|approved|पंजीकरण|registration)"],
 romance:["(सैनिक|फौजी|fauji|soldier|आर्मी ऑफिसर|army officer|डॉक्टर|doctor|इंजीनियर|engineer)"+IG+"{0,40}(विदेश|videsh|abroad|सीरिया|syria|यूएन मिशन|un mission|ऑयल रिग|oil rig)","(वीडियो कॉल|video call) (नहीं कर सकता|नहीं कर सकती|nahi kar sakta|nahi kar sakti)"],
 utility:["(बिजली|bijli|इलेक्ट्रिसिटी|electricity|लाइट|light|गैस|gas|पानी|pani)"+IG+"{0,40}(काट दी जाएगी|काट दी जायेगी|काट दिया जाएगा|काट दिया जायेगा|कट जाएगी|कट जाएगा|काटी जाएगी|kaat di jayegi|kat di jayegi|kat jayegi|kaat diya jayega|kat diya jayega|kat jayega|disconnect)","(बिजली|bijli) (बिल|bill)"+IG+"{0,60}(अपडेट नहीं|update nahi|बकाया|bakaya)"],
 taxref:["(टैक्स|tax|आयकर|income tax|irs) (रिफंड|refund|वापसी)"+IG+"{0,30}(पेंडिंग|pending|लंबित|तैयार|taiyar|मंजूर|approved|क्लिक|click|claim|क्लेम)"],
 loan:["(लोन|loan|ऋण)"+IG+"{0,30}(मंजूर|स्वीकृत|approved|approve|pre-?approved|प्री-अप्रूव्ड)"],
 points:["(पॉइंट्स|points|रिवॉर्ड|reward)"+IG+"{0,30}(एक्सपायर|expire|समाप्त|खत्म|khatam)"],
 qr:["(क्यूआर|qr) ?(कोड|code)? ?(स्कैन|scan)"],
 boss:["(मीटिंग|meeting) (में|mein|me) (हूं|हैं|hoon|hu|hain|hai)"+IG+"{0,80}(गिफ्ट|gift|कार्ड|card|खरीद|khareed|kharid)","(सीईओ|ceo|बॉस|boss|डायरेक्टर|director|मैनेजर|manager)"+IG+"{0,40}(गिफ्ट कार्ड|gift card)"],
 sext:["(वीडियो|video|फोटो|photo)"+IG+"{0,10}(अश्लील|ashleel|प्राइवेट|private|न्यूड|nude|गंदी|gandi)"+IG+"{0,40}(भेज|bhej|वायरल|viral|परिवार|family|दोस्तों|doston|contacts)"],
 rental:["(घर|मकान|फ्लैट|flat|apartment|अपार्टमेंट)"+IG+"{0,30}(नहीं दिखा सकता|nahi dikha sakta|dikha nahi sakta)"],
 pet:["(पिल्ला|पिल्ले|puppy|kutta|कुत्ता|बिल्ली|billi|kitten)"+IG+"{0,50}(शिपिंग|shipping|डिलीवरी|delivery|पिंजरा|cage|बीमा|insurance)"],
 onlypay:["(सिर्फ|केवल|sirf|keval|only) (zelle|cash ?app|venmo|गिफ्ट कार्ड|gift card)"],
 upgrade:["(बिज़नेस|बिजनेस|business) (अकाउंट|खाते|खाता|account)"+IG+"{0,30}(अपग्रेड|upgrade|भुगतान|pay|शुल्क|fee)","(अपग्रेड|upgrade)"+IG+"{0,30}(बिज़नेस|बिजनेस|business) (अकाउंट|खाते|खाता|account)","(भुगतान|पेमेंट|payment)"+IG+"{0,20}(अटका|रुका|atka|ruka|pending)"+IG+"{0,60}(अपग्रेड|upgrade)"],
 buyer:["(कूरियर|courier|ड्राइवर|driver)"+IG+"{0,20}(लेने आएगा|lene aayega|lene ayega|pick ?up kar)"],
 medicare:["(medicare|मेडिकेयर|medicaid|मेडिकेड)"+IG+"{0,40}(नंबर|number|नया कार्ड|naya card|मुफ्त|muft|free|फ्री)"],
 payroll:["(डायरेक्ट डिपॉजिट|direct deposit|सैलरी अकाउंट|salary account|पेरोल|payroll)"+IG+"{0,20}(बदल|badal|अपडेट|update|change)"],
 charity:["(दान|daan|donation|डोनेशन|चंदा|chanda)"+IG+"{0,40}(zelle|cash ?app|gift card|गिफ्ट कार्ड|bitcoin|बिटकॉइन|crypto)"],
 urgent:["(तुरंत|turant|फौरन|fauran|तत्काल|tatkal|आज ही|aaj hi|immediately|अर्जेंट|अंतिम मौका|antim mauka|आखिरी मौका|aakhri mauka|last chance|सीमित समय)","\\d+ ?(घंटे|घंटों|ghante|ghanton|मिनट|minute) (के अंदर|के भीतर|में|mein|ke andar|ke bheetar)"],
 app:["(व्हाट्सएप|व्हाट्सऐप|whatsapp|टेलीग्राम|telegram|सिग्नल|signal)"+IG+"{0,20}(पर|par|pe) (जुड़ें|जुड़ो|जुड़िए|judein|judiye|judo|join|बात करें|बात करो|baat karein|baat karo|संपर्क करें|sampark karein|मैसेज करें|message karein|message karo)","(ग्रुप|group) (में|mein|me) (जुड़ें|जुड़िए|judiye|judein|join karein|join karo|शामिल हों|shamil ho)"],
 stranger:["(wrong number|रॉन्ग नंबर|गलत नंबर|galat number)","(आपकी|आपका|aapki|aapka) (प्रोफाइल|profile|फोटो|photo)"+IG+"{0,20}(देखी|देखा|dekhi|dekha|पसंद|pasand)","(क्या आप मुझे|kya aap mujhe) (याद|yaad)"],
 generic:["(प्रिय|priya) (ग्राहक|उपभोक्ता|सदस्य|उपयोगकर्ता|grahak|customer)"],
 click:["(लिंक|link)"+IG+"{0,10}(क्लिक|click|टैप|tap)","(क्लिक|click) (करें|करके|कीजिए|karein|karke|kare|karo|kijiye)"],
 call:["(कॉल|call|फोन|phone|संपर्क|sampark)"+IG+"{0,40}"+ANUM,ANUM+IG+"{0,10}(पर )?(कॉल|call|फोन|phone|संपर्क) (करें|कीजिए|karein|karo|kijiye)"]
};
for (const r of RULES) if (XRE.hi[r.id]) r.re.push(...XRE.hi[r.id].map(s => XL(hfs(s), 'hi')));
NEGX.hi = new RegExp(hfs('(?:^|[^a-z\\u0900-\\u097F])(मत|न|नहीं|कभी|कभी भी|mat|na|nahi|nahin|kabhi|kabhi bhi)\\s+$'));
const FG = '[^.!?\\n]';
XRE.fr = {
 safeacct:["\\b(transferez|virez|deplacez|mettez|deposez|retirez|transferer|virer|deplacer|mettre|deposer|transfere|vire|transfert)\\b"+FG+"{0,40}\\bcompte (securise|protege|temporaire|de securite|sur|special|de protection|tampon)\\b","\\bcompte (securise|protege|de securite) (de la |du |de l')?(banque de france|banque centrale|tresor|gouvernement|police|reserve federale)\\b","\\bpour (proteger|securiser|mettre a l'abri) (votre|ton|vos|tes) (argent|epargne|fonds|economies)\\b"],
 official:["\\b(police|gendarmerie|fbi|uscis|immigration|irs|ambassade|consulat|tribunal|douane|douanes|interpol|grc|securite sociale|social security)\\b"+FG+"{0,60}\\b(blanchiment|implique|impliquee|enquete|mandat|expulse|expulsee|expulsion|poursuites?|plainte|usurpation|frauduleu\\w*|irregularite|stupefiants|drogue)\\b","\\b(je suis|ici|nous sommes) (l'|le |la )?(agent|agente|inspecteur|inspectrice|officier|commissaire|lieutenant|sergent|enqueteur)\\b"],
 secret:["\\b(envoyez|renvoyez|envoie|renvoie|envoyer|renvoyer|donnez|donne|donner|communiquez|communique|communiquer|transmettez|transmets|transmettre|dites|dis|indiquez|lisez|lis|lire|partagez|partage|partager|confirmez)\\b(-(moi|nous|le|la|les)(-(moi|nous))?)?"+FG+"{0,40}\\b(code|codes|mot de passe|nip|pin|cvv|cryptogramme|numero de carte|numero d'assurance sociale|nas|numero de securite sociale|ssn|identifiants)\\b","\\b(code|mot de passe|nip|pin)\\b"+FG+"{0,60}\\b((me|nous) (le |la |les )?(renvoyer|envoyer|donner|transmettre|communiquer|dire|lire)|(envoyez|renvoyez|envoie|renvoie|donnez|donne|transmettez|communiquez|dites|dis|lisez|lis)[ -](le[ -]|la[ -])?(moi|nous))\\b","\\b(entrez|saisissez|tapez|entrer|saisir)\\b"+FG+"{0,30}\\b(code|mot de passe|nip)\\b"+FG+"{0,40}\\b(sur (notre|ce|le) (site|lien|page|formulaire)|via (le|ce) lien|ici)\\b"],
 gift:["\\b(achetez|acheter|achete|achetes|payez|payer|reglez|envoyez|envoyer|envoie|grattez|gratte|photographiez|prenez)\\b"+FG+"{0,40}\\bcartes? (cadeaux?|google play|itunes|apple|steam|amazon|target|walmart|ebay|vanilla|prepayees?)\\b","\\bcartes? (cadeaux?|google play|itunes|steam|apple)\\b"+FG+"{0,40}\\b(code|codes|numero|numeros|photo|dos|verso|gratte)\\b","\\ben cartes? (cadeaux?|google play|itunes|steam|apple)\\b"],
 crypto:["\\b(guichet|distributeur|atm|machine) (automatique )?(bitcoin|crypto)\\b","\\b(investissez|investir|deposez|deposer|envoyez|envoyer|envoie|achetez|acheter|payez|payer|virez|convertissez|mettez)\\b"+FG+"{0,40}\\b(bitcoin|btc|crypto\\w*|usdt|tether|ethereum)\\b","\\b(adresse|portefeuille) (bitcoin|crypto|usdt|wallet)\\b"],
 wire:["\\bun (coursier|livreur|agent|chauffeur) (va passer|viendra|passera|va venir) (chercher|recuperer) (l'argent|le liquide|les especes|l'enveloppe|le cash)\\b","\\bretirez (tout )?(votre|ton) argent (en liquide|en especes|en cash)\\b"],
 threat:["\\b(vous serez|tu seras|vous allez etre|tu vas etre|il sera|elle sera) (arrete|arretee|expulse|expulsee|poursuivi|poursuivie|emprisonne|emprisonnee|detenu|detenue)\\b","\\bmandat d'(arret|amener)\\b|\\bpoursuites (judiciaires|penales)\\b|\\b(arrestation|expulsion)\\b","\\b(compte|carte|acces|ligne|abonnement)\\b"+FG+"{0,30}\\b(bloque|bloquee|suspendu|suspendue|desactive|desactivee|ferme|fermee|gele|gelee|resilie|resiliee)\\b"],
 delivery:["\\b(colis|paquet|envoi|commande|livraison)\\b"+FG+"{0,50}\\b(en attente|bloque|bloquee|retenu|retenue|suspendu|suspendue|n'a pas pu etre (livre|livree)|ne peut pas etre (livre|livree)|impossible a livrer|adresse incomplete|adresse incorrecte|frais de (livraison|douane|reexpedition|reprogrammation|port)|douane)\\b","\\b(payez|regler|reglez|payer|acquittez)\\b"+FG+"{0,15}\\bfrais de (livraison|douane|reexpedition|port)\\b"],
 toll:["\\b(peage|peages|ez ?pass|e-?zpass|sunpass|407 etr|autoroute 407)\\b"+FG+"{0,40}\\b(impaye|impayes|impayee|non paye|en retard|solde|amende|penalite|du)\\b"],
 ticket:["\\b(contravention|amende|infraction|constat) (de stationnement|de circulation|routiere|pour exces de vitesse|de vitesse)\\b"+FG+"{0,50}\\b(payer|payez|reglez|regler|impayee|en retard|suspension|suspendu)\\b","\\b(suspension|retrait|annulation) (de |du )?(votre |ton )?(permis|permis de conduire)\\b"],
 prize:["\\b(vous avez|tu as) (ete )?(gagne|remporte|selectionne|selectionnee|tire au sort|tiree au sort)\\b","\\b(heureux gagnant|heureuse gagnante|grand gagnant)\\b","\\bfelicitations\\b"+FG+"{0,60}\\b(gagne|remporte|selectionne|selectionnee|cadeau|prix|lot|tirage|gagnant|gagnante)\\b","\\b(loterie|tirage au sort|tombola|jeu concours)\\b"+FG+"{0,40}\\b(gagne|remporte|gagnant|gagnante)\\b"],
 fee:["\\b(payez|payer|reglez|regler|versez|verser|envoyez|envoyer)\\b"+FG+"{0,30}\\b(frais|taxe|taxes|commission|depot|assurance)\\b"+FG+"{0,40}\\b(recevoir|debloquer|liberer|retirer|traitement|dossier|reserver|expedition|livraison|transfert|cadeau|prix|gain|gains|pret)\\b","\\bpour (recevoir|debloquer|toucher|retirer|obtenir|liberer) (votre|ton|vos|tes|le|la|les) (argent|prix|cadeau|gain|gains|pret|remboursement|fonds|colis|lot)\\b"+FG+"{0,40}\\b(payez|payer|reglez|regler|frais|versez|verser)\\b","\\b(tps|permis de travail|parole|carte verte|green card|asile|visa|immigration|residence permanente)\\b[^\\n]{0,100}\\b(payez|payer|envoyez|envoyer|reglez|regler)\\b"+FG+"{0,30}(\\d|\\$|dollars)"],
 family:["\\b(maman|papa|mamie|mamy|papi|papy|grand-mere|grand-pere|grand-maman|grand-papa|grand maman|grand papa|tata|tonton|tante|oncle)[, ]+(c'est moi|c est moi|c'est ton|c'est votre)\\b","\\b(j'ai eu un accident|j'ai fait un accident|j'ai eu un accrochage|je suis (en prison|au poste|en garde a vue|arrete|arretee|a l'hopital)|la police m'a (arrete|arretee)|j'ai (un gros |de gros |un )?(probleme|problemes|ennuis|souci|soucis))\\b[^\\n]{0,100}\\b(envoie|envoyer|besoin|dollars|argent|caution|avocat|avocate)\\b"],
 newnum:["\\b(c'est|voici|voila) mon nouveau numero\\b|\\bnouveau numero\\b","\\bj'ai (change de numero|perdu mon (telephone|tel|portable|cellulaire|cell)|casse mon (telephone|tel|portable|cellulaire|cell))\\b","\\bmon (telephone|tel|portable|cellulaire|cell) (est (casse|tombe|perdu|brise)|a ete vole)\\b"],
 invest:["\\d+([.,]\\d+)?\\s?%"+FG+"{0,15}\\b(par jour|par semaine|par mois|chaque jour|chaque semaine|quotidien|hebdomadaire)\\b","\\b(rendement|profit|benefice|gain|retour|revenu)s? (garanti|garantie|garantis|garanties|assure|assures)\\b","\\bgaranti\\w*\\b"+FG+"{0,20}\\b(rendement|profit|benefice|gains?)\\b","\\b(sans|aucun|zero|pas de) (aucun )?risques?\\b","\\bplateforme (d'investissement|de trading|crypto|de placement)\\b|\\bgroupe (d'investissement|de trading|vip)\\b"],
 job:["\\b(aimer|liker|noter|evaluer|regarder) (des |les )?(videos|produits|publications|commentaires|avis)\\b"+FG+"{0,80}(\\$|\\bdollars\\b|\\bpaye|\\bgagne|\\bremuner)","\\b(gagnez|gagner|touchez|toucher)\\b"+FG+"{0,20}\\d+"+FG+"{0,15}\\b(par jour|par heure|chaque jour|par tache|par semaine)\\b","\\btravail (a domicile|en ligne|a distance|depuis chez vous|depuis la maison)\\b"+FG+"{0,80}(\\$|\\bdollars\\b|\\baucune experience\\b|\\bpar jour\\b)"],
 recovery:["\\b(recuperer|recuperez|recuperation de|recouvrer|recouvrement de)\\b"+FG+"{0,20}\\b(argent|fonds|sommes)\\b"+FG+"{0,20}\\b(perdu|perdus|vole|voles|escroqu\\w*|arnaqu\\w*)\\b"],
 overpay:["\\b(envoye|paye|verse|vire|transfere|depose)\\b"+FG+"{0,40}(\\$|\\bdollars\\b|\\bargent\\b|\\bsomme\\b|\\bmontant\\b)"+FG+"{0,30}\\b(trop|par erreur|en trop|de plus)\\b[^\\n]{0,60}\\b(rembourser|remboursez|renvoyer|renvoyez|retourner|retournez|renvoie|rends|rendre|rendez)\\b"],
 tech:["\\b(virus|logiciel malveillant|malware|piratage|pirate|infecte|infectee|compromis)\\b"+FG+"{0,40}\\b(ordinateur|pc|appareil|telephone|compte|mac)\\b","\\b(ordinateur|appareil|pc|telephone)\\b"+FG+"{0,20}\\b(infecte|pirate|compromis)\\b","\\b(support|service|assistance) (technique )?(microsoft|apple|windows)\\b","\\bne l'eteignez pas\\b|\\bn'eteignez pas\\b","\\b(ordinateur|appareil|pc|windows)\\b"+FG+"{0,30}\\b(bloque|verrouille)\\b[^\\n]{0,100}\\b(appelez|contactez|composez)\\b","\\b(microsoft|windows|apple)\\b"+FG+"{0,30}\\b(alerte|avertissement)\\b"],
 remote:["\\b(anydesk|teamviewer|ultraviewer|rustdesk|quick ?support)\\b","\\b(acces|controle|assistance|prise en main) a distance\\b"],
 p2p:["\\b(envoyez|envoie|envoyer|payez|payer|paie|virez|transferez|faites|(?:me|nous|lui) faire)\\b"+FG+"{0,40}\\b(zelle|cash ?app|venmo|interac|e-?transfer)\\b","\\b(acceptez|accepter|deposez|reclamez|recevez)\\b"+FG+"{0,20}\\b(virement|transfert) (interac|electronique)\\b","\\b(cliquez|appuyez|touchez)\\b"+FG+"{0,20}\\b(accepter|deposer|recevoir|reclamer) (le |la |votre |ce |cet )?(depot|virement|transfert|paiement|argent|fonds)\\b"],
 fraud:["\\b(activite|transaction|achat|operation|connexion|tentative de connexion|paiement)s? (suspecte?s?|inhabituelle?s?|frauduleu(x|se|ses)|non autorisee?s?)\\b"],
 notmine:["\\bsi (ce n'est pas|ce n'etait pas) (vous|toi)\\b|\\bsi vous n'avez pas (effectue|autorise|fait|demande|reconnu)\\b|\\bsi tu n'as pas (fait|autorise|demande)\\b"],
 verify:["\\b(veuillez|merci de|vous devez|vous devrez)\\b"+FG+"{0,20}\\b(confirmer|verifier|mettre a jour|actualiser|valider|authentifier)\\b","\\b(confirmez|verifiez|validez|actualisez|authentifiez)\\b"+FG+"{0,20}\\b(votre|ton|vos|tes) (identite|compte|informations|coordonnees|donnees|carte)\\b","\\bmettez a jour (vos|votre) (informations|coordonnees|donnees|compte)\\b"],
 secrecy:["\\b(n'en|ne) (parle|parlez|dis|dites|raconte|racontez)( rien| pas| a personne)?\\b"+FG+"{0,20}\\b(personne|papa|maman|famille|banque|ta femme|ton mari|tes enfants|vos enfants|votre famille|ta famille)\\b","\\bgarde(z)? (ca|cela|le|la) (secret|pour (toi|vous)|entre nous)\\b","\\bne (le|la|lui|leur) (dis|dites) (rien|pas)\\b"],
 relief:["\\b(subvention|aide|allocation|credit|cheque|remboursement) (gouvernementale?|federale?|du gouvernement|d'urgence)\\b"+FG+"{0,40}\\b(eligible|admissible|recevoir|approuve|approuvee|droit)\\b","\\bvous (etes|avez ete) (eligible|admissible)\\b"+FG+"{0,40}\\b(aide|subvention|allocation|remboursement|argent|prestation)\\b"],
 romance:["\\b(soldat|militaire|medecin|ingenieur|docteur)\\b"+FG+"{0,40}\\b(plateforme petroliere|a l'etranger|en mission|onu|nations unies|syrie|afghanistan|yemen|irak)\\b","\\b(je ne peux pas|impossible de) (faire )?(d'|un |une |des )?(appel video|appels video|appel en video|videoconference)\\b"],
 utility:["\\b(facture|paiement|solde|retard)\\b[^\\n]{0,100}\\b(coupe|coupee|couper|coupure|interrompu|interrompue)\\b","\\b(coupe|coupee|couper|coupure)\\b[^\\n]{0,80}\\b(payez|payer|reglez|regler|paiement immediat)\\b"],
 taxref:["\\bremboursement (d'impot|d'impots|de taxes|fiscal|de l'irs|de l'arc)\\b"+FG+"{0,40}\\b(en attente|disponible|pret|approuve|reclamez|acceptez|cliquez)\\b","\\b(reclamez|acceptez|recevez)\\b"+FG+"{0,30}\\bremboursement (d'impot|d'impots|de taxes|fiscal)\\b"],
 loan:["\\b(pret|credit|financement)\\b"+FG+"{0,30}\\b(approuve|preapprouve|accorde|accepte)\\b"],
 points:["\\b(points|milles|recompenses)\\b"+FG+"{0,30}\\b(expirent|expireront|vont expirer|expirera)\\b"],
 qr:["\\b(scannez|scanner|scanne|numerisez) (le |ce |notre )?(code )?qr\\b"],
 boss:["\\bje suis (en|a une|dans une) (reunion|conference)\\b"+FG+"{0,80}\\b(achete|achetes|acheter|cartes?|service|faveur)\\b","\\b(peux-tu|pouvez-vous|tu peux|vous pouvez) me rendre (un )?(petit )?service\\b"],
 sext:["\\b(videos?|photos?) (intimes?|compromettantes?|privees?)\\b"+FG+"{0,60}\\b(envoyer|diffuser|publier|famille|amis|contacts)\\b","\\bj'ai (pirate|hacke) (votre|ton) (appareil|ordinateur|telephone|webcam|camera)\\b"],
 rental:["\\bje ne (peux|pourrai) pas (vous|te) (faire visiter|montrer) (la maison|l'appartement|le logement)\\b"],
 pet:["\\b(chiot|chiots|chaton|chatons|chien|chienne)\\b"+FG+"{0,50}\\b(transport|livraison|cage|assurance|vaccins|expedition)\\b"],
 onlypay:["\\b(seulement|uniquement) (par )?(zelle|cash ?app|venmo|interac|cartes? cadeaux?|bitcoin)\\b","\\bj'accepte (seulement |uniquement )?(zelle|cash ?app|les cartes cadeaux)\\b"],
 upgrade:["\\bcompte (professionnel|entreprise|business)\\b"+FG+"{0,40}\\b(payez|payer|debloquer|mettre a niveau)\\b","\\b(passer|passez|mettre a niveau|convertir|convertissez)\\b"+FG+"{0,30}\\bcompte (zelle |venmo |cash app )?(affaires|professionnel|entreprise|business)\\b"],
 buyer:["\\b(j'envoie|je vais envoyer|j'enverrai) (un |mon )?(coursier|chauffeur|livreur|transporteur|cousin|frere|agent)\\b"],
 medicare:["\\b(medicare|medicaid|ramq|carte soleil)\\b"+FG+"{0,40}\\b(numero|nouvelle carte|gratuit|gratuite|verifier|confirmer)\\b"],
 payroll:["\\b(changer|modifier|mettre a jour|mettez a jour|modifiez|changez)\\b"+FG+"{0,20}\\b(depot direct|depot de paie|coordonnees bancaires|informations bancaires|rib)\\b"],
 charity:["\\b(don|dons|donation|contribution)\\b"+FG+"{0,40}\\b(zelle|cash ?app|interac|cartes? cadeaux?|bitcoin|crypto)\\b"],
 urgent:["\\b(immediatement|tout de suite|de toute urgence|urgent|urgente|derniere chance|dernier avis|dernier rappel|avis final|places limitees|sans delai|des maintenant|au plus vite|le plus vite possible)\\b","\\b(dans|sous|d'ici) (les )?\\d+ ?(heures|h|minutes|min)\\b"],
 app:["\\b(ecrivez|ecris|contactez|contacte|ajoutez|ajoute|rejoignez|rejoins|parlons|continuons|discutons|ecrire|contacter|joindre|retrouvez|parler|discuter|montrer)\\b"+FG+"{0,30}\\b(whatsapp|telegram|signal|wechat)\\b"],
 stranger:["\\b(mauvais numero|faux numero|erreur de numero|je me suis trompe de numero|je me suis trompee de numero)\\b","\\bj'ai (vu|trouve) (votre|ton) (profil|compte|photo)\\b","\\b(vous vous souvenez|tu te souviens) de moi\\b"],
 generic:["\\b(cher|chere) (client|cliente|utilisateur|utilisatrice|membre|abonne|abonnee|titulaire)\\b","\\b(chers clients|madame, monsieur|madame/monsieur)\\b"],
 click:["\\b(cliquez|clique|cliquer|appuyez|touchez|ouvrez)\\b"+FG+"{0,15}\\b(lien|ici|bouton)\\b","\\b(cliquez|appuyez|touchez) (pour|sur)\\b"],
 call:["\\b(appelez|appelle|appeler|contactez|composez|joignez|telephonez)\\b"+FG+"{0,40}"+ANUM]
};
for (const r of RULES) if (XRE.fr[r.id]) r.re.push(...XRE.fr[r.id].map(s => XL(fold(s), 'fr')));
NEGX.fr = /(?:^|[^a-z])(ne|n'|jamais|personne)\s*((le|la|les|lui|leur|jamais|pas|ce|cet|cette|votre|vos|ton|tes|ni|a)\s+)*$/;
// Hindi words that the other languages don't use (Romanized Hindi, checked on the folded copy), and French words that
// English, Spanish, Portuguese and Haitian Creole don't use
const HIW = /\b(aap|aapka|aapki|aapke|aapko|apka|apki|apke|apko|hai|hain|nahi|nahin|kya|kripya|turant|karein|kijiye|kariye|karo|bhejo|bhejein|bhejiye|mera|meri|mujhe|paise|rupaye|jaldi|chahiye|gaya|raha|rahi|hoga|liye|jayega|hoon|batana|bhai|didi|dadi)\b/gi;
const FRW = /\b(vous|votre|vos|veuillez|nous|avec|merci|bonjour|compte|colis|cliquez|maintenant|aujourd'hui|c'est|n'est|j'ai|sont|avez|etes|dans|je|moi|toi|chez|suis)\b/gi;
// Korean: take out the spaces between two Hangul letters; keep a map back to the original positions for highlights
const HANGUL = /[가-힣ㄱ-ㆎ]/;
function kfold(t){
 let s='',map=[];
 for(let i=0;i<t.length;i++){
  const c=t[i];
  if((c===' '||c==='\t')&&s.length&&HANGUL.test(s[s.length-1])){let j=i;while(j<t.length&&(t[j]===' '||t[j]==='\t'))j++;if(j<t.length&&HANGUL.test(t[j])){i=j-1;continue}}
  s+=c;map.push(i);
 }
 return {s,map};
}
// Vietnamese: strip tones and marks (also from decomposed text), keep a map back to the original positions for highlights
function vfold(t){
 let s='',map=[];
 for(let i=0;i<t.length;i++){
  const c=t[i];
  if(c<'\u0080'){s+=c;map.push(i);continue}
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
// Portuguese words that Spanish, Tagalog and folded Vietnamese don't use; Russian letters with no Latin look-alike,
// so a web address spelled with Cyrillic look-alike letters doesn't count as Russian
const PTW = /\b(voce|voces|vc|nao|seu|sua|seus|suas|meu|minha|obrigad[oa]|ola|tambem|agora|hoje|mae|pai|uma|isso|esse|essa|tudo|dinheiro|conta|pra|estou)\b/gi;
const RUC = /[бгджзийлпфцчшщъыьэюя]/i;
const distinct = (re, s) => { const m = s.match(re); return m ? new Set(m.map(x => x.toLowerCase())).size : 0; };
// which extra languages to look for: the page language, plus any language the text itself is written in
function xlangs(text, lang, ft){
 const on = {}, f = () => ft == null ? (ft = fold(text)) : ft;
 if (lang === 'zh' || /[㐀-鿿]/.test(text)) on.zh = true;
 if (lang === 'vi' || VIC.test(text.normalize('NFC')) || distinct(VIW, f()) >= 2) on.vi = true;
 if (lang === 'tl' || distinct(TLW, text) >= 2) on.tl = true;
 if (lang === 'ko' || HANGUL.test(text)) on.ko = true;
 if (lang === 'pt' || distinct(PTW, f()) + (R12E ? distinct(R12EPTW, f()) : 0) >= 2) on.pt = true; // r12e: and R12EPTW
 if (lang === 'ru' || new Set((text.match(/[а-яё]{2,}/gi) || []).filter(w => RUC.test(w)).map(w => w.toLowerCase())).size >= 2) on.ru = true;
 if (lang === 'ar' || (text.match(/[\u0621-\u064A]{2,}/g) || []).length >= 2) on.ar = true;
 if (lang === 'ht' || distinct(HTW, f()) >= 2) on.ht = true;
 if (lang === 'hi' || (text.match(/[\u0900-\u097F]{2,}/g) || []).length >= 2 || distinct(HIW, f()) >= 2) on.hi = true;
 if (lang === 'fr' || distinct(FRW, f()) >= 2) on.fr = true;
 // r12d: German and Japanese
 if (R12D && (lang === 'de' || distinct(DEW, f()) >= 2)) on.de = true;
 if (R14ON && (lang === 'id' || distinct(IDW, f()) >= 2)) on.id = true; // r14: Indonesian
 if (R15ON && (lang === 'it' || distinct(ITW, f()) >= 2)) on.it = true; // r15: Italian
 if (R12D && (lang === 'ja' || (text.match(JAKANA) || []).length >= 3)) on.ja = true;
 return on;
}
const XFAM = {vi:/\b(me|bo|ong|ba noi|ba ngoai|chau|con day|con ne)\b/i, zh:/(爸|妈|爷爷|奶奶|外婆|外公|姥姥|姥爷)/, tl:/\b(ma|mama|pa|papa|lola|lolo|nanay|tatay|inay|itay|tita|tito)\b/i, ko:/(엄마|아빠|어머니|아버지|할머니|할아버지|이모|고모|삼촌|손주|손자|손녀)/, pt:/\b(mae|mamae|pai|papai|vo|vovo|vozinha|avo|tia|tio)\b/i, ru:/(?<![а-я])(мама|мам|мамочка|папа|пап|бабушка|бабуля|бабуль|дедушка|деда|тетя|дядя)(?![а-я])/i, ar:/(ماما|يما|يمه|امي|بابا|يابا|ابي|جدتي|جدي|تيتا|ستي|خالتي|عمتي)(?![ء-ي])/, ht:/\b(manmi|manman|papi|papa|grann|granpapa|tonton|matant)\b/i};
const XGOV = {vi:/\b(chinh phu|cong an|canh sat|so thue|so di tru|so an sinh|toa an|dmv|lanh su quan|dai su quan)\b/i, zh:/(政府|国税局|移民局|社安局|社会安全局|警察|公安|法院|车管局|大使馆|领事馆)/, tl:/\b(gobyerno|pulis|korte|embahada|konsulado)\b/i, ko:/(정부|검찰|지검|경찰|국세청|법원|대사관|영사관|이민국|사회보장국|사회보장청|차량국|주정부|연방)/, pt:/\b(governo|policia|irs|uscis|imigracao|receita federal|tribunal|seguro social|previdencia social|consulado|embaixada|dmv)\b/i, ru:/(?<![а-я])(правительств|полици|налогов[а-я]* служб|иммиграц|uscis|irs|суд|консульств|посольств|госуслуг|dmv)/i, ar:/(الحكومه|الشرطه|مصلحه الضرائب|دائره الضرائب|irs|uscis|الهجره|المحكمه|السفاره|القنصليه|الضمان الاجتماعي)/i, ht:/\b(gouvenman|polis|lapolis|irs|uscis|imigrasyon|tribinal|anbasad|konsila|sekirite sosyal|dmv)\b/i};
// Hindi (on its folded copy) and French (r10b)
XFAM.hi = new RegExp(hfs('(?<![\\u0900-\\u097Fa-z])(मम्मी|माँ|मां|पापा|नानी|नाना|दादी|दादा|mummy|mumma|mom|maa|papa|nani|nana|dadi|dada)(?![\\u0900-\\u097Fa-z])'), 'i');
XFAM.fr = /\b(maman|papa|papi|papy|mamie|mamy|grand-mere|grand-pere|grand-maman|grand-papa|tata|tonton|tante|oncle)\b/i;
XGOV.hi = new RegExp(hfs('(सरकार|सरकारी|पुलिस|सीबीआई|आयकर विभाग|इमिग्रेशन|अदालत|कोर्ट|दूतावास|सोशल सिक्योरिटी|(?<![a-z])(police|cbi|income tax|irs|uscis|immigration|court|embassy|social security|dmv|sarkar|sarkari)(?![a-z]))'), 'i');
XGOV.fr = /\b(gouvernement|police|gendarmerie|tribunal|ambassade|consulat|irs|uscis|immigration|securite sociale)\b/i;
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
const TLDS = 'top xin xyz icu click live vip shop cc sbs cfd buzz win bond life online site rest cyou lol mom bar monster quest support help ink pw tk ml ga cf gq cn ru work today fun rest asia biz'.split(' ').concat(['store']); // r9a: .store, popular with fake shops
const LINK = /\b((?:https?:\/\/|www\.)[^\s<>"'\])]+|(?:[a-z0-9-]+\.)+(?:com|net|org|gov|us|info|top|xin|xyz|icu|click|live|vip|shop|cc|sbs|cfd|buzz|win|bond|life|online|site|me|co|io|link|app|ly|gd|cn|ru|biz|tk|ml|today|fun|support|help|pw|asia|work|lol|cyou|mom|quest|monster|store)(?:\/[^\s<>"'\])]*)?)/gi;
const ASKS = ['official','invoice','payroll','charity','onlypay','fee','safeacct','ticket','upgrade','taxref','points','loan','utility','notmine','qr','secret','gift','crypto','wire','p2p','delivery','toll','fraud','verify','click','call','prize','threat','urgent','tech','relief'];
const norm = s => s.replace(/0/g,'o').replace(/1/g,'l').replace(/3/g,'e').replace(/5/g,'s').replace(/4/g,'a').replace(/rn/g,'m').replace(/vv/g,'w');
function reg(host){const p=host.split('.');if(p.length>2&&/^(co|com|org|net|gov|ac)$/.test(p[p.length-2])&&p[p.length-1].length===2)return p.slice(-3).join('.');return p.slice(-2).join('.');}
// A web address that is only a number: 192.168.4.20, or the same written as one big number or in hex (3232236564, 0xc0a80414).
const IPV4 = /^\d{1,3}(?:\.\d{1,3}){3}$/;
const NUMHOST = /^(?:\d{8,10}|0x[0-9a-f]{1,8})$/i;
// a bare number address with a path, typed without http:// (like 192.168.4.20/login); not a version number like 1.2.3.4/5
const IPLINK = /(?<![\w.\/@:-])(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)(?::\d{1,5})?\/(?:[A-Za-z~_%?#=&][^\s<>"'\])]*|(?=[\s<>"')\]]|$))/g;
function links(text){
 const out=[];let m;LINK.lastIndex=0;
 while((m=LINK.exec(text))){
  let s=m[0],i=m.index;
  if(i>0&&text[i-1]==='@')continue;
  s=s.replace(/[.,!?;:]+$/,'');
  let h=s.replace(/^https?:\/\//i,'').split(/[\/?#]/)[0].toLowerCase();
  let at=false;if(h.includes('@')){at=true;h=h.split('@').pop();}
  h=h.replace(/:\d+$/,'').replace(/^www\./,'');
  if(!h.includes('.')&&!NUMHOST.test(h))continue;
  out.push({s,i,e:i+s.length,h,r:IPV4.test(h)?h:reg(h),tld:h.split('.').pop(),at});
 }
 let more=false;IPLINK.lastIndex=0;
 while((m=IPLINK.exec(text))){
  const s=m[0].replace(/[.,!?;:]+$/,''),i=m.index;
  if(out.some(o=>i<o.e&&i+s.length>o.i))continue;
  const h=s.split(/[\/?#:]/)[0];
  out.push({s,i,e:i+s.length,h,r:h,tld:h.split('.').pop(),at:false});more=true;
 }
 if(R13&&r13Links(text,out))more=true; // r13: country endings after .co/.com, newer endings, text after a link
 if(more)out.sort((a,b)=>a.i-b.i);
 return out;
}
// Letters from other alphabets that can pass for Latin ones (Greek, Cyrillic, Armenian, Cherokee), and accented Latin letters.
const LOOKCH = /[Ͱ-ϿЀ-ԯ԰-֏Ꭰ-᏿]/, LATX = /[À-ɏḀ-ỿ]/;
// A site name written with disguised letters: xn-- (how browsers spell such names), or look-alike letters mixed into a name.
// The last part is left out, so text written right after a link (in Chinese or Vietnamese, say) doesn't count.
function disguised(h){const p=h.split('.');return p.some(x=>x.startsWith('xn--'))||p.slice(0,-1).some(x=>LOOKCH.test(x)||(LATX.test(x)&&/[a-z]/.test(x)));}
// Which scripts a site-name part is written in. Latin with Cyrillic, Greek, Armenian or Cherokee in one part is a disguise;
// a name written wholly in another language's letters (Chinese, Vietnamese, Russian) is normal for sites in that language.
const SCRS = [/[a-zÀ-ɏḀ-ỿ]/, /[Ѐ-ԯ]/, /[Ͱ-Ͽ]/, /[԰-֏]/, /[Ꭰ-᏿]/];
// 'bad' (an xn-- name that doesn't decode), 'mixed' (look-alike letters mixed into one part) or 'native'.
function idnKind(h){
 const p=h.split('.');let k='native';
 p.forEach((x,i)=>{
  let y=x;
  if(x.startsWith('xn--')){let d=null;try{d=unpuny(x)}catch(e){}if(d==null||!/[^\x00-\x7f]/.test(d)){k='bad';return}y=d.toLowerCase();}
  else if(i===p.length-1)return;
  if(k!=='bad'&&SCRS.filter(r=>r.test(y)).length>=2)k='mixed';
 });
 return k;
}
// The company a site name imitates: a misspelling (paypa1, rnicrosoft) or the name used on a site that isn't the company's.
// A part of a site name counts as a company's name only when it is that name, or the name joined to words scammers add
// (appleid, paypalsecure, amazon2024, securechase). pineapple, snapple, applebees and chaseoutdoors are other names.
const LURE = 'login|logon|signin|secure|security|verify|verification|support|account|accounts|id|billing|update|updates|help|alert|alerts|service|services';
const LURES = new RegExp('^(?:' + LURE + '|\\d)*$');
function kmatch(t,k){
 if(t===k)return true;
 if(k.length<5)return false;
 const i=t.indexOf(k);
 return i>=0&&LURES.test(t.slice(0,i))&&LURES.test(t.slice(i+k.length));
}
function brandLook(h,r){
 if(BRANDS.some(b=>b[3].includes(r)))return null;
 const toks=h.split(/[.-]/),nt=toks.map(norm);
 for(const b of BRANDS){
  const hit=toks.some(t=>b[2].some(k=>kmatch(t,k)));
  const fake=!hit&&toks.some((t,i)=>{const n=nt[i];return n!==t&&b[2].some(k=>kmatch(n,k))});
  if(fake)return {id:'fakename',b};
  if(hit&&!b[3].includes(r))return {id:'lookalike',b};
 }
 return null;
}
// javascript:, vbscript: and data: links run code or show a page made inside the link itself, not a website.
const SCRIPTRE = /\b(?:javascript|vbscript):[^\s<>"']+|\bdata:text\/html[^\s<>"']*/gi;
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
// Korean sign text (r7b). A company or website name is never followed directly by a particle (이/가, 을/를), because the
// right one depends on how the name ends; the sentences are built so the name stands before a noun or at the end.
const KN = b => ({'the IRS':'국세청(IRS)','Social Security':'사회보장국(Social Security)'})[b] || b;
const KO = {
 safeacct:{t:'돈을 “안전한 계좌”로 옮기라고 합니다',y:'진짜 은행, 정부 기관, 경찰은 돈을 보호해 준다며 옮기라고 하지 않습니다. 이것은 언제나 사기입니다.'},
 ticket:{t:'교통 위반 벌금이나 차량국(DMV) 과태료가 밀렸다고 합니다',y:'FTC는 밀린 벌금, DMV 과태료, 면허 정지에 관한 문자가 사기라고 경고합니다. 법원과 DMV는 문자 속 링크로 돈을 내라고 하지 않습니다. 이미 알고 있는 번호로 거주하는 주의 DMV나 법원에 직접 확인하세요.'},
 upgrade:{t:'계정을 바꾸거나 수수료를 내야 돈을 받을 수 있다고 합니다',y:'가짜 “송금 앱” 이메일은 돈이 묶여 있으니 비즈니스 계정으로 바꾸거나 구매자에게 먼저 돈을 돌려주라고 합니다. Zelle, Venmo, Cash App은 이렇게 하지 않습니다. 진짜 앱을 열어 잔액을 확인하세요.'},
 buyer:{t:'가짜 구매자의 특징이 있습니다',y:'가짜 구매자는 부른 값보다 더 주겠다고 하거나, 직접 만나지 못하거나, 다른 사람을 보내 물건을 가져가거나, “진짜 사람인지 확인”한다며 인증번호를 달라고 합니다. 직접 만나 현금으로 받거나, 사이트 자체의 결제 방법을 쓰세요.'},
 taxref:{t:'받을 세금 환급금이 있다고 합니다',y:'국세청(IRS)과 주 세무 기관은 환급금을 받으라며 문자나 이메일로 링크를 보내지 않습니다. irs.gov나 거주하는 주의 세무 사이트 주소를 직접 입력해서 확인하세요.'},
 points:{t:'포인트가 곧 사라진다고 합니다',y:'포인트가 곧 소멸된다며 링크를 보내는 문자는 흔한 피싱 수법입니다. 은행이나 가게의 공식 앱에서 직접 포인트를 확인하세요.'},
 loan:{t:'신청하지 않은 대출이 승인되었다고 합니다',y:'갑자기 승인된 대출은 대개 “선납 수수료”를 요구합니다. 정식 대출 기관은 돈을 빌려주기 전에 수수료를 받지 않습니다.'},
 utility:{t:'전기, 수도, 가스를 끊겠다고 합니다',y:'공공요금 회사는 먼저 서면으로 알리고, 기프트카드나 앱, 링크로 당장 돈을 내라고 하지 않습니다. 고지서에 적힌 번호로 전화하세요.'},
 medicare:{t:'Medicare나 무료 의료용품에 관한 내용입니다',y:'Medicare는 전화, 문자, 이메일로 번호를 묻거나 무료 기기나 검사를 주겠다고 하지 않습니다. 1-800-MEDICARE로 직접 전화하거나 medicare.gov에서 확인하세요.'},
 boss:{t:'이상한 부탁입니다. “상사”나 지인을 사칭했을 수 있습니다',y:'사기꾼은 “회의 중”인 상사, 목사님, 친구인 척하며 급한 부탁을 합니다. 대개 기프트카드를 사 달라고 합니다. 이미 알고 있는 번호로 본인에게 전화해서 확인하세요.'},
 notmine:{t:'사지도 않은 물건값이 결제되었다고 합니다',y:'가짜 청구서와 영수증은 놀라게 해서 그들의 “고객센터”로 전화하게 만듭니다. 진짜 앱이나 웹사이트에서 직접 계정을 확인하세요.'},
 qr:{t:'QR코드를 스캔하라고 합니다',y:'QR코드는 숨겨진 링크입니다. 사기꾼은 주차 요금기나 메시지에 가짜 QR코드를 붙입니다. 웹사이트 주소를 직접 입력하세요.'},
 newnum:{t:'새 번호로 와서 아는 사람이라고 합니다',y:'답장하거나 무엇이든 보내기 전에, 원래 알고 있는 번호로 본인에게 확인하세요.'},
 rental:{t:'집주인이 집을 직접 보여 줄 수 없다고 합니다',y:'가짜 임대 광고는 진짜 집 사진을 씁니다. “집주인”은 늘 멀리 있고, 집 안을 보기도 전에 보증금을 달라고 합니다. 직접 들어가 보고 집주인이 누구인지 확인한 뒤에만 돈을 내세요.'},
 pet:{t:'직접 볼 수 없는 반려동물을 판다고 합니다',y:'강아지 분양 사기는 훔친 사진을 쓰고, 나중에 “운송비”, “케이지 값”, “보험료”를 더 요구합니다. 돈을 내기 전에 동물을 직접 보거나 영상통화로 확인하세요.'},
 onlypay:{t:'되돌릴 수 없는 결제 방법만 받는다고 합니다',y:'정직한 판매자는 구매자 보호가 되는 보통 결제 방법을 받습니다. 모르는 사람이 “Zelle, Cash App, 기프트카드만 받는다”고 하면 가짜 거래의 흔한 신호입니다.'},
 fee:{t:'무엇을 받기 전에 수수료부터 내라고 합니다',y:'상금, 지원금, 대출, 일자리, 환급금을 받으려고 수수료를 내야 한다면 그 자체가 사기입니다. 진짜는 받는 데 돈을 요구하지 않습니다.'},
 invoice:{t:'뜻밖의 청구서나 갱신 안내에 전화번호가 있습니다',y:'“Norton”, “Geek Squad”, “PayPal”, “Amazon”을 사칭한 가짜 청구서는 환불을 받으려면 전화하라고 합니다. 전화를 받은 사람은 컴퓨터나 은행 계좌에 들어가려고 합니다. 진짜 웹사이트에서 계정을 확인하세요.'},
 payroll:{t:'급여 입금 계좌나 급여 정보를 바꾸라고 합니다',y:'범죄자는 “인사팀”이나 “급여 담당”을 사칭한 이메일로 월급을 가로챕니다. 무엇이든 바꾸기 전에 인사팀에 직접 찾아가거나 이미 알고 있는 번호로 확인하세요.'},
 charity:{t:'송금 앱으로 기부해 달라고 합니다',y:'진짜 자선 단체는 자체 웹사이트가 있고 영수증을 줍니다. Cash App, Zelle, 기프트카드, 암호화폐로 기부하라는 재난 모금은 흔한 사기입니다. 이미 알고 있는 자선 단체를 통해 기부하세요.'},
 remote:{t:'원격 제어 앱을 설치하라고 합니다',y:'AnyDesk나 TeamViewer 같은 앱을 깔면 모르는 사람이 컴퓨터와 은행 계좌를 마음대로 다룰 수 있습니다. 진짜 고객지원팀은 갑자기 연락해서 이런 것을 요구하지 않습니다.'},
 sext:{t:'창피한 영상을 가지고 있다고 협박합니다',y:'이런 협박 메일은 수백만 명에게 똑같이 보내집니다. 실제로는 거의 아무것도 없습니다. 답장하지 말고 돈도 보내지 마세요.'},
 crypto:{t:'암호화폐나 비트코인 ATM으로 돈을 보내라고 합니다',y:'암호화폐로 돈을 내라거나 비트코인 ATM에 현금을 넣으라고 하는 것은 사기꾼뿐입니다. 한번 보내면 돌려받을 수 없습니다.'},
 gift:{t:'기프트카드로 돈을 내라고 합니다',y:'진짜 회사, 은행, 정부 기관은 기프트카드로 돈을 받지 않습니다. 기프트카드 번호를 달라는 사람은 사기꾼입니다.'},
 secret:{t:'개인 정보를 달라고 합니다',y:'진짜 은행과 회사는 비밀번호, PIN, 사회보장번호, 문자로 받은 인증번호를 묻지 않습니다. 인증번호를 달라는 사람은 계정에 들어가려는 것입니다.'},
 wire:{t:'송금(와이어)이나 현금을 보내라고 합니다',y:'와이어로 보낸 돈이나 택배·우편·심부름꾼에게 준 현금은 거의 돌려받을 수 없습니다. 그래서 사기꾼이 이 방법을 원합니다.'},
 threat:{t:'겁을 주며 협박합니다',y:'체포, 소송, 계좌 동결 같은 말은 겁을 줘서 서두르게 하려는 것입니다. 경찰과 정부 기관은 문자, 이메일, 전화로 사람을 협박하지 않습니다.'},
 delivery:{t:'택배에 문제가 있다고 합니다',y:'가짜 택배 문자는 가장 흔한 사기 중 하나입니다. 택배 회사는 수수료를 내거나 주소를 고치라며 문자로 링크를 보내지 않습니다. 택배 회사의 공식 앱이나 웹사이트에서 직접 배송 조회를 하세요.'},
 toll:{t:'통행료가 밀렸다고 합니다',y:'FTC는 이런 통행료 문자가 거의 다 사기라고 경고합니다. 통행료 기관의 웹사이트 주소를 직접 입력해서 계정을 확인하세요.'},
 prize:{t:'무엇에 당첨되었다고 합니다',y:'응모한 적이 없다면 당첨될 수도 없습니다. 진짜 경품은 받는 데 수수료나 은행 정보를 요구하지 않습니다.'},
 family:{t:'가족이라며 새 번호로 연락했거나 곤란한 일이 생겼다고 합니다',y:'사기꾼은 급한 일을 당한 손주나 다른 가족인 척합니다. 무엇이든 보내기 전에 이미 알고 있는 번호로 본인에게 전화하거나, 다른 가족에게 전화해서 확인하세요.'},
 invest:{t:'쉽게 돈을 번다는 투자를 권합니다',y:'수익 보장이나 아주 높은 수익률은 투자 사기의 특징이며, 가장 피해가 큰 사기입니다. 진짜 투자는 절대 손해 보지 않는다고 약속하지 않습니다.'},
 job:{t:'간단한 일로 큰돈을 번다고 합니다',y:'지원하지도 않은 일자리에서 영상에 “좋아요”를 누르거나 상품을 평가하는 것만으로 큰돈을 준다면 “과제 사기”입니다. 결국 번 돈을 “찾으려면” 돈을 먼저 내라고 합니다. 돈을 받으려고 돈을 내지 마세요.'},
 recovery:{t:'잃어버린 돈을 찾아 주겠다고 합니다',y:'사기를 당한 사람은 가짜 “피해금 회수” 업체의 표적이 되기 쉽습니다. 진짜 기관은 돈을 찾아 준다며 수수료를 받지 않습니다.'},
 overpay:{t:'돈을 더 보냈으니 돌려 달라고 합니다',y:'초과 입금 사기에서는 처음 들어온 돈이 나중에 취소되고, 돌려준 돈은 결국 내 돈이 됩니다. 돈을 돌려주기 전에 은행에서 입금이 확정되었는지 기다려 확인하세요.'},
 tech:{t:'기기가 바이러스에 감염되었거나 요금이 청구되었다고 합니다',y:'가짜 바이러스 경고와 가짜 갱신 청구서는 “고객지원”에 전화하게 만들려는 것입니다. Microsoft, Apple, 가게는 컴퓨터를 고쳐 주겠다며 먼저 연락하지 않습니다.'},
 p2p:{t:'송금 앱으로 돈을 보내라고 합니다',y:'Zelle, Cash App, Venmo로 보낸 돈은 현금과 같아서 되돌리기 어렵습니다. 잘 아는 사람에게만 쓰세요.'},
 fraud:{t:'“이상 거래” 또는 “해외 결제” 알림입니다',y:'진짜 은행도 이런 알림을 보내기 때문에 사기꾼이 흉내 냅니다. 메시지에 있는 번호나 링크는 쓰지 마세요. 카드 뒷면에 있는 번호로 전화하세요.'},
 verify:{t:'계정을 “인증”하거나 “업데이트”하라고 합니다',y:'피싱 메시지는 그들의 링크로 정보를 확인하라고 합니다. 대신 회사의 공식 앱을 열거나 웹사이트 주소를 직접 입력하세요.'},
 secrecy:{t:'비밀로 하라고 합니다',y:'사기꾼은 가족이나 은행에 말하지 말라고 합니다. 그들이 사기를 알아챌 것이기 때문입니다. 먼저 믿을 수 있는 사람과 이야기하세요.'},
 relief:{t:'정부 지원금이나 빚 탕감을 해 준다고 합니다',y:'정부 기관은 지원금을 주겠다며 문자나 전화를 하지 않고, 지원금을 받는 데 수수료를 받지도 않습니다.'},
 romance:{t:'로맨스 사기의 특징이 있습니다',y:'사기꾼은 해외에 있는 군인, 의사, 기술자인 척하며 믿음을 쌓고, 영상통화는 피하다가, 수수료나 여비가 필요하다며 돈을 요구합니다.'},
 official:{t:'경찰, 검찰, 영사관, 정부 기관이라고 합니다',y:'사기꾼은 경찰, 검찰, 한국 영사관, 정부 기관을 사칭하며 신분증, 여권, 은행 계좌가 범죄에 연루되었다고 말합니다. 진짜 공무원은 전화나 문자로 돈이나 개인 정보를 요구하지 않습니다. 전화를 끊고 그 기관의 번호를 직접 찾아서 확인하세요.'},
 urgent:{t:'서두르라고 재촉합니다',y:'사기꾼은 멈춰서 확인할 틈이 없도록 서두르게 합니다. 진짜 회사는 시간을 줍니다.'},
 app:{t:'다른 앱으로 대화를 옮기자고 합니다',y:'WhatsApp, Telegram, 카카오톡 오픈채팅으로 옮기면 경고해 주거나 사기꾼을 차단할 수 있는 곳에서 벗어나게 됩니다.'},
 stranger:{t:'모르는 사람이 친근하게 보낸 메시지입니다',y:'어떤 사기는 “번호를 잘못 보냈다”거나 뜬금없는 인사로 시작해서, 친구가 된 뒤 투자를 권합니다. 답장하지 않는 것이 가장 안전합니다.'},
 generic:{t:'이름을 부르지 않습니다',y:'“친애하는 고객님” 같은 메시지는 수천 명에게 한꺼번에 보내집니다. 거래하는 회사는 대개 이름을 압니다.'},
 click:{t:'링크를 누르라고 재촉합니다',y:'누르지 마세요. 회사의 공식 앱을 열거나 웹사이트 주소를 직접 입력하세요.'},
 call:{t:'메시지 속 번호로 전화하라고 합니다',y:'사기꾼은 메시지에 자기 번호를 넣습니다. 명세서, 카드, 공식 웹사이트에서 번호를 직접 찾으세요.'},
 ip:{t:'링크가 웹사이트 이름이 아니라 숫자로 되어 있습니다',y:'진짜 회사는 숫자 주소가 아니라 자기 웹사이트 이름을 씁니다. 숫자 주소는 링크 뒤에 누가 있는지 숨깁니다.'},
 puny:{t:'링크에 위장한 글자가 들어 있습니다',y:'이 웹 주소에는 진짜 사이트 이름과 똑같아 보일 수 있는 특수 문자가 들어 있습니다.'},
 atsign:{t:'눈을 속이도록 만든 링크입니다',y:'링크에서 @ 기호 앞부분은 무시됩니다. 진짜 사이트는 @ 뒤에 있는 부분입니다.'},
 short:{t:'줄인 링크라서 어디로 가는지 보이지 않습니다',y:'짧게 줄인 링크는 진짜 주소를 숨깁니다. 회사는 계정이나 결제 관련 메시지에 이런 링크를 거의 쓰지 않습니다.'},
 tld:a=>({t:'웹 주소의 끝부분이 흔하지 않습니다',y:'.'+a.tld+' 같은 끝부분은 값이 싸서 사기꾼이 많이 씁니다. 큰 회사와 정부 기관은 .com이나 .gov처럼 익숙한 주소를 씁니다.'}),
 fakename:a=>({t:'링크에 회사 이름이 틀리게 적혀 있습니다',y:'이 주소는 글자나 숫자를 바꿔서 '+KN(a.b)+' 이름을 흉내 냅니다. 진짜처럼 보이게 만든 가짜 사이트입니다.'}),
 lookalike:a=>({t:'링크가 '+KN(a.b)+' 웹사이트인 척합니다',y:KN(a.b)+' 이름을 쓰지만, 실제 웹사이트 주소는 '+a.r+' 입니다. '+KN(a.b)+'의 진짜 사이트 주소: '+a.real}),
 mismatch:a=>({t:KN(a.b)+'에서 보냈다고 하지만, 링크는 다른 곳으로 갑니다',y:'메시지에는 '+KN(a.b)+' 이름이 나오지만, 링크는 '+a.real+' 주소가 아닌 '+a.r+' 주소로 갑니다.'}),
 govlink:a=>({t:'정부 기관이라고 하지만, 링크가 .gov 사이트가 아닙니다',y:'미국 정부 웹사이트 주소는 .gov로 끝납니다. 이 링크가 가는 곳: '+a.r}),
 fakesender:a=>({t:'이메일 주소에 회사 이름이 틀리게 적혀 있습니다',y:'보낸 사람 주소가 글자나 숫자를 바꿔서 '+KN(a.b)+' 이름을 흉내 냅니다.'}),
 lookalikesender:a=>({t:'이 이메일은 실제로 '+KN(a.b)+'에서 온 것이 아닙니다',y:KN(a.b)+' 이름을 쓰지만, 보낸 곳은 '+a.r+' 주소입니다. '+KN(a.b)+'의 이메일은 '+a.real+' 주소에서 옵니다.'}),
 freemail:a=>({t:'회사나 기관이라면서 무료 이메일 계정을 씁니다',y:'보낸 사람은 개인용 '+a.r+' 주소입니다. 진짜 회사와 정부 기관은 자기 도메인 주소로 이메일을 보냅니다.'}),
};
// Phone numbers. Area codes from the FTC's "one-ring" scam warning: they look like U.S. numbers but are
// international, often in the Caribbean. Places are their standard North American Numbering Plan assignments.
// The FCC also warns about late-night calls from the +222 (West African) country code.
// Names per language: [en, es, vi, zh, tl, ko, pt, ru]. PLIN adds the article a sentence needs ("in the Dominican Republic").
const PLACES = {
 '268':['Antigua and Barbuda','Antigua y Barbuda','Antigua và Barbuda','安提瓜和巴布达','Antigua at Barbuda','앤티가 바부다'],
 '284':['British Virgin Islands','Islas Vírgenes Británicas','Quần đảo Virgin thuộc Anh','英属维尔京群岛','British Virgin Islands','영국령 버진아일랜드'],
 '473':['Grenada','Granada','Grenada','格林纳达','Grenada','그레나다'],
 '649':['Turks and Caicos Islands','Islas Turcas y Caicos','Quần đảo Turks và Caicos','特克斯和凯科斯群岛','Turks at Caicos Islands','터크스 케이커스 제도'],
 '664':['Montserrat','Montserrat','Montserrat','蒙特塞拉特','Montserrat','몬트세랫'],
 '767':['Dominica','Dominica','Dominica','多米尼克','Dominica','도미니카 연방'],
 '809':['Dominican Republic','República Dominicana','Cộng hòa Dominica','多米尼加共和国','Dominican Republic','도미니카 공화국'],
 '829':['Dominican Republic','República Dominicana','Cộng hòa Dominica','多米尼加共和国','Dominican Republic','도미니카 공화국'],
 '849':['Dominican Republic','República Dominicana','Cộng hòa Dominica','多米尼加共和国','Dominican Republic','도미니카 공화국'],
 '876':['Jamaica','Jamaica','Jamaica','牙买加','Jamaica','자메이카']
};
// Portuguese and Russian names (r8b) are added as the 7th and 8th
{const X={'268':['Antígua e Barbuda','Антигуа и Барбуда'],'284':['Ilhas Virgens Britânicas','Британские Виргинские острова'],'473':['Granada','Гренада'],'649':['Ilhas Turcas e Caicos','острова Теркс и Кайкос'],'664':['Montserrat','Монтсеррат'],'767':['Dominica','Доминика'],'809':['República Dominicana','Доминиканская Республика'],'829':['República Dominicana','Доминиканская Республика'],'849':['República Dominicana','Доминиканская Республика'],'876':['Jamaica','Ямайка']};for(const c in X)PLACES[c].push(...X[c]);}
// Arabic and Haitian Creole names (r9b) are added as the 9th and 10th
{const X={'268':['أنتيغوا وبربودا','Antigua ak Babouda'],'284':['جزر العذراء البريطانية','Zile Vyèj Britanik yo'],'473':['غرينادا','Grenad'],'649':['جزر تركس وكايكوس','Zile Tik ak Kaykòs'],'664':['مونتسيرات','Monsera'],'767':['دومينيكا','Dominik'],'809':['جمهورية الدومينيكان','Repiblik Dominikèn'],'829':['جمهورية الدومينيكان','Repiblik Dominikèn'],'849':['جمهورية الدومينيكان','Repiblik Dominikèn'],'876':['جامايكا','Jamayik']};for(const c in X)PLACES[c].push(...X[c]);}
// Hindi and French names (r10b) are added as the 11th and 12th
{const X={'268':['एंटीगुआ और बारबुडा','Antigua-et-Barbuda'],'284':['ब्रिटिश वर्जिन द्वीप समूह','îles Vierges britanniques'],'473':['ग्रेनाडा','Grenade'],'649':['टर्क्स और कैकोस द्वीप समूह','îles Turques-et-Caïques'],'664':['मोंटसेराट','Montserrat'],'767':['डोमिनिका','Dominique'],'809':['डोमिनिकन गणराज्य','République dominicaine'],'829':['डोमिनिकन गणराज्य','République dominicaine'],'849':['डोमिनिकन गणराज्य','République dominicaine'],'876':['जमैका','Jamaïque']};for(const c in X)PLACES[c].push(...X[c]);}
const PLX = {en:0, es:1, vi:2, zh:3, tl:4, ko:5, pt:6, ru:7, ar:8, ht:9, hi:10, fr:11};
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
KO.intlcode = a => a.code === '+222'
 ? {t:'서아프리카의 +222 국가번호로 된 전화번호가 있습니다', y:'FCC는 밤늦게 +222 국가번호로 걸려 오는 전화를 조심하라고 경고합니다. 국제 전화번호라서 다시 걸면 요금이 나올 수 있습니다. 모르는 번호로는 다시 걸지 마세요.'}
 : {t:'지역번호가 ' + a.code + '번(' + place(a.code, 'ko', true) + ')인 전화번호가 있습니다', y:'지역번호 ' + a.code + '번은 미국 번호처럼 보이지만 사실은 국제 전화번호입니다. FTC는 이런 지역번호, 흔히 카리브해 지역에서 오는 “한 번 울리고 끊는” 사기 전화를 경고합니다. 다시 걸면 요금이 나올 수 있습니다. 모르는 번호로는 다시 걸지 마세요.'};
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
// ---- Coded email text (r7a) ----
// Emails often store the subject and body in a coded form: =?utf-8?B?...?= words in a header (RFC 2047), and base64 or
// quoted-printable bodies, sometimes in several parts (plain text and a web-page version). These turn them back into
// plain text with the browser's own atob and TextDecoder (Node's Buffer only where atob is missing). Work is capped.
const MIMEMAX = 2000000, MIMEOUT = 300000;
const latin1 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return s; };
// Used where the browser has no TextDecoder: UTF-8 read by hand, and Windows-1252 (what iso-8859-1 means on the web).
function utf8(u){
 let s = '', i = 0; const ok = k => k < u.length && (u[k] & 0xc0) === 0x80;
 while (i < u.length) {
  const b = u[i++]; let c = 0xfffd;
  if (b < 0x80) c = b;
  else if (b >= 0xc2 && b < 0xe0 && ok(i)) c = ((b & 0x1f) << 6) | (u[i++] & 0x3f);
  else if (b >= 0xe0 && b < 0xf0 && ok(i) && ok(i + 1)) { c = ((b & 0x0f) << 12) | ((u[i] & 0x3f) << 6) | (u[i + 1] & 0x3f); i += 2; if (c < 0x800 || (c >= 0xd800 && c < 0xe000)) c = 0xfffd; }
  else if (b >= 0xf0 && b < 0xf5 && ok(i) && ok(i + 1) && ok(i + 2)) { c = ((b & 0x07) << 18) | ((u[i] & 0x3f) << 12) | ((u[i + 1] & 0x3f) << 6) | (u[i + 2] & 0x3f); i += 3; if (c < 0x10000 || c > 0x10ffff) c = 0xfffd; }
  s += String.fromCodePoint(c);
 }
 return s;
}
const CP1252 = '€\u0081‚ƒ„…†‡ˆ‰Š‹Œ\u008DŽ\u008F\u0090‘’“”•–—˜™š›œ\u009DžŸ';
const cp1252 = u => latin1(u).replace(/[\u0080-\u009f]/g, c => CP1252[c.charCodeAt(0) - 128]);
function bytesText(u, cs){
 cs = String(cs || 'utf-8').toLowerCase().replace(/\*.*$/, '').replace(/^["']|["']$/g, '').trim();
 if (/^(us-)?ascii$/.test(cs)) cs = 'windows-1252';
 if (typeof TextDecoder === 'function') {
  try { return new TextDecoder(cs).decode(u); } catch (e) {}
  if (/8859|1252|latin/.test(cs)) return cp1252(u);
  try { return new TextDecoder('utf-8').decode(u); } catch (e) {}
 }
 return /8859|1252|latin/.test(cs) ? cp1252(u) : utf8(u);
}
// A letter as UTF-8 bytes (for the odd non-ASCII letter left unencoded in quoted-printable text).
const enc8 = c => c < 0x80 ? [c] : c < 0x800 ? [0xc0 | c >> 6, 0x80 | c & 63] : c < 0x10000 ? [0xe0 | c >> 12, 0x80 | c >> 6 & 63, 0x80 | c & 63] : [0xf0 | c >> 18, 0x80 | c >> 12 & 63, 0x80 | c >> 6 & 63, 0x80 | c & 63];
function b64bytes(s){
 s = s.replace(/[-_]/g, c => c === '-' ? '+' : '/').replace(/[^A-Za-z0-9+\/]/g, '');
 const r = s.length % 4; if (r === 1) s = s.slice(0, -1); else if (r) s += '=='.slice(0, 4 - r);
 let bin;
 if (typeof atob === 'function') bin = atob(s);
 else if (typeof Buffer !== 'undefined') bin = Buffer.from(s, 'base64').toString('binary');
 else return null;
 const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
 return u;
}
function qpbytes(s, hdr){
 if (!hdr) s = s.replace(/=[ \t]*\r?\n/g, '');
 const out = [];
 for (let i = 0; i < s.length; i++) {
  const c = s[i];
  if (c === '=' && /^[0-9a-f]{2}$/i.test(s.substr(i + 1, 2))) { out.push(parseInt(s.substr(i + 1, 2), 16)); i += 2; }
  else if (hdr && c === '_') out.push(32);
  else { const k = s.codePointAt(i); if (k < 128) out.push(k); else { out.push(...enc8(k)); if (k > 0xffff) i++; } }
 }
 return Uint8Array.from(out);
}
function hdecode(s){
 // =?UTF-8?B?...?= and =?UTF-8?Q?...?= words in names and subjects; neighbouring words in one character set are joined first,
 // so a letter split across two words still comes out right
 if (!/=\?/.test(s)) return s;
 return s.replace(/\?=\s+=\?/g, '?==?').replace(/(?:=\?[\w-]+(?:\*[\w-]+)?\?[BbQq]\?[^?]*\?=)+/g, run => {
  try {
   const W = /=\?([\w-]+)(?:\*[\w-]+)?\?([BbQq])\?([^?]*)\?=/g; let m, cs = null, buf = [], out = '';
   const flush = () => { if (!buf.length) return; const n = buf.reduce((a, x) => a + x.length, 0), u = new Uint8Array(n); let o = 0; for (const x of buf) { u.set(x, o); o += x.length; } out += bytesText(u, cs); buf = []; };
   while ((m = W.exec(run))) { const c = m[1].toLowerCase(); if (cs !== null && c !== cs) flush(); cs = c; const u = /b/i.test(m[2]) ? b64bytes(m[3]) : qpbytes(m[3], true); if (!u) return run; buf.push(u); }
   flush(); return out;
  } catch (e) { return run; }
 });
}
const ENT = {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',rsquo:'’',lsquo:'‘',rdquo:'”',ldquo:'“',ndash:'–',mdash:'—',hellip:'…',copy:'©',reg:'®',trade:'™',bull:'•',middot:'·',eacute:'é',aacute:'á',iacute:'í',oacute:'ó',uacute:'ú',ntilde:'ñ',euro:'€',pound:'£',zwnj:'',zwj:'',shy:'',ensp:' ',emsp:' ',thinsp:' '};
const ents = s => s.replace(/&(#x[0-9a-f]{1,6}|#\d{1,7}|[a-z][a-z0-9]{1,10});?/gi, (m, e) => {
 if (e[0] === '#') { const n = /x/i.test(e[1]) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return n > 0 && n < 0x110000 && !(n >= 0xd800 && n < 0xe000) ? String.fromCodePoint(n) : ''; }
 const v = ENT[e] != null ? ENT[e] : ENT[e.toLowerCase()]; return v != null ? v : m;
});
// A web-page email as plain text. Each link keeps where it really goes, written after its words: "Pay now (https://...)".
function htmlText(h){
 h = h.slice(0, MIMEMAX).replace(/\u0000/g, '').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<(script|style|head|title|template)\b[\s\S]*?<\/\1\s*>/gi, ' ');
 const keep = [];
 h = h.replace(/<a\b([^>]*)>([\s\S]*?)<\/a\s*>/gi, (all, at, inner) => {
  const hm = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(at);
  let href = hm ? ents(hm[1] != null ? hm[1] : hm[2] != null ? hm[2] : hm[3]).replace(/\s+/g, '') : '';
  if (/^mailto:/i.test(href)) href = href.slice(7).split('?')[0];
  else if (!/^(https?:|www\.|javascript:|vbscript:|data:)/i.test(href)) href = '';
  const t = ents(inner.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
  const bare = x => x.toLowerCase().replace(/^https?:\/\//, '').replace(/\/$/, '');
  if (R12C && R12CANCH && href && t && bare(t) !== bare(href)) R12CANCH.push({t, href}); // r12c
  keep.push(!href ? t : t && bare(t) !== bare(href) ? t + ' (' + href + ')' : href);
  return ' \u0000' + (keep.length - 1) + '\u0000 ';
 });
 h = h.replace(/<\/?(br|p|div|tr|li|h[1-6]|table|ul|ol|blockquote|center|section|article|header|footer)\b[^>]*>/gi, '\n').replace(/<[^>]*>/g, '');
 h = ents(h).replace(/\u0000(\d+)\u0000/g, (m, i) => keep[+i]);
 return h.replace(/[ \t\f\v ]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
const garbled = t => { const n = (t.match(/[\uFFFD\u0000-\u0008\u000B\u000E-\u001F]/g) || []).length; return n >= 2 && n > t.length * 0.05; };
function mparam(v, k){ const m = new RegExp('(?:^|;)\\s*' + k + '\\s*=\\s*(?:"([^"]*)"|([^;\\s]+))', 'i').exec(v || ''); return m ? (m[1] != null ? m[1] : m[2]) : ''; }
function mfields(lines){
 const f = {}; let last = null;
 for (const l of lines) {
  if (/^[ \t]/.test(l) && last) { f[last] += ' ' + l.trim(); continue; }
  const m = /^([A-Za-z][A-Za-z0-9-]*):\s*(.*)$/.exec(l);
  if (m) { last = m[1].toLowerCase(); if (!(last in f)) f[last] = m[2]; else last = null; }
 }
 return f;
}
function msplit(body, bd){
 const lines = body.split(/\r?\n/);
 if (!bd) { const f = lines.find(l => /^--[^\s-][^\s]{0,199}\s*$/.test(l)); if (!f) return null; bd = f.trim().slice(2).replace(/--$/, ''); }
 const open = '--' + bd, close = open + '--', parts = []; let cur = null, seen = false;
 for (const l of lines) {
  const t = l.replace(/\s+$/, '');
  if (t === close) { if (cur) parts.push(cur); cur = null; break; }
  if (t === open) { seen = true; if (cur) parts.push(cur); cur = []; if (parts.length >= 50) { cur = null; break; } continue; }
  if (cur) cur.push(l);
 }
 if (cur && parts.length < 50) parts.push(cur);
 if (!seen) return null;
 return parts.map(ls => {
  const i = ls.findIndex(x => x.trim() === ''), hl = i < 0 ? ls : ls.slice(0, i);
  return hl.length && /^[A-Za-z][A-Za-z0-9-]*:/.test(hl[0]) ? {f: mfields(hl), body: i < 0 ? '' : ls.slice(i + 1).join('\n')} : {f: {}, body: ls.join('\n')};
 });
}
// One part of an email: {text} once decoded, or null when it is already plain text.
function mpart(ct, cte, body, depth, st){
 const type = ((/^\s*([\w.+-]+\/[\w.+-]+)/.exec(ct || '') || [])[1] || 'text/plain').toLowerCase();
 if (type.startsWith('multipart/')) {
  if (depth >= 4) return null;
  const parts = msplit(body, mparam(ct, 'boundary')); if (!parts) return null;
  const T = p => (p.f['content-type'] || 'text/plain').trim().toLowerCase();
  let pick = parts.filter(p => /^(text\/|multipart\/)/.test(T(p)) && !/^\s*attachment/i.test(p.f['content-disposition'] || ''));
  if (type === 'multipart/alternative') { const x = pick.find(p => T(p).startsWith('text/plain')) || pick.find(p => T(p).startsWith('multipart/')) || pick.find(p => T(p).startsWith('text/html')); pick = x ? [x] : []; }
  const out = [];
  for (const p of pick) { if (st.n > MIMEOUT) break; const r = mpart(p.f['content-type'], p.f['content-transfer-encoding'], p.body, depth + 1, st); const t = r ? r.text : p.body.replace(/\s+$/, ''); st.n += r ? 0 : t.length; if (t) out.push(t); }
  return {text: out.join('\n\n')};
 }
 const enc = String(cte || '').trim().toLowerCase(), cs = mparam(ct, 'charset') || 'utf-8';
 let s = body, changed = false;
 if (enc === 'base64' || enc === 'quoted-printable') {
  // text that isn't base64 at all (more than a few letters base64 never uses) is left as it is
  const junk = enc === 'base64' && body.slice(0, 20000).replace(/[\sA-Za-z0-9+\/=_-]/g, '').length > Math.min(body.length, 20000) * 0.05 + 2;
  if (!junk) try { const u = enc === 'base64' ? b64bytes(body.slice(0, MIMEMAX)) : qpbytes(body.slice(0, MIMEMAX), false); if (u) { const t = bytesText(u, cs); if (!garbled(t)) { s = t; changed = true; } } } catch (e) {}
 }
 if (type === 'text/html') { s = htmlText(s); changed = true; }
 if (!changed) return null;
 s = s.replace(/\r\n?/g, '\n'); if (s.length > MIMEOUT) s = s.slice(0, MIMEOUT); st.n += s.length;
 return {text: s};
}
// A pasted email's full original with its subject and body decoded, or null when nothing in it is coded.
// The header lines stay exactly as they were, except a coded Subject line, which is written out in plain words.
function mrebuild(text, H){
 const bk = H._bk, has = (b, re) => b.fields.some(f => re.test(f.low));
 const main = bk.find(b => has(b, /^content-(type|transfer-encoding)$/)) || bk.find(b => has(b, /^mime-version$/)) || bk[bk.length - 1];
 const fv = n => { const f = main.fields.find(x => x.low === n); return f ? f.value : ''; };
 let head = text.slice(0, main.b), rest = text.slice(main.b), changed = false;
 const ct = fv('content-type'), cte = fv('content-transfer-encoding');
 if (ct || cte) {
  const lead = /^(?:[ \t]*\r?\n)*/.exec(rest)[0];
  const r = mpart(ct, cte, rest.slice(lead.length, lead.length + MIMEMAX), 0, {n: 0});
  if (r) { rest = lead + r.text; changed = true; }
 }
 const sf = H._subj;
 if (sf && sf.b <= main.b && /=\?[^?]+\?[bq]\?/i.test(sf.value)) {
  const d = hdecode(sf.value).replace(/[\r\n\t]+/g, ' ');
  if (d !== sf.value) { head = head.slice(0, sf.a) + sf.name + ': ' + d + head.slice(sf.b); changed = true; }
 }
 return changed ? head + rest : null;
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
 return {_bk: blocks, _subj: subjF, from, replyTo: reply, returnPath: ret, subject: subjF ? hdecode(subjF.value) : '', auth: {spf: auth.spf, dkim: auth.dkim, dmarc: auth.dmarc, source: auth.source}, blocks: blocks.map(b => [b.a, b.b]), findings, masked, fromSpan: fromF ? [fromF.a, fromF.b] : null};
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
Object.assign(KO, {
 hdrfail: a => ({t: '진짜 보낸 사람을 확인하는 검사를 통과하지 못한 이메일입니다', y: '숨겨진 정보를 보면 ' + a.which.join(', ') + ' 검사를 통과하지 못했습니다. 이 검사는 이메일이 “From”(보낸 사람) 줄의 주소에서 정말 왔는지 확인합니다. 통과하지 못했다면 누군가 그 사람인 척하는 경우가 많습니다.'}),
 hdrweak: a => ({t: '보낸 사람 검사 하나가 완전히 통과하지는 못했습니다', y: '숨겨진 정보를 보면 ' + a.which.join(', ') + ' 결과가 약합니다. 진짜 이메일에도 이런 경우가 있어서, 이것만으로는 작은 신호입니다.'}),
 hdrreply: a => ({t: '답장이 다른 주소로 갑니다', y: '보낸 곳은 ' + a.from + ' 주소이지만, 답장을 하면 ' + a.reply + ' 주소로 갑니다. 사기꾼은 답장이 자기에게 오도록 이렇게 합니다.'}),
 hdrbrand: a => ({t: '보낸 사람 이름에 ' + KN(a.b) + ' 이름이 쓰였지만, 이메일 주소는 다릅니다', y: '보이는 이름은 ' + KN(a.b) + ' 이름이지만, 이메일은 ' + a.d + ' 주소에서 왔습니다. ' + KN(a.b) + '의 이메일은 ' + a.real + ' 주소에서 옵니다. “From” 줄에는 누구나 아무 이름이나 쓸 수 있습니다.'}),
 hdrreturn: a => ({t: '전달되지 못한 메일이 다른 주소로 돌아갑니다', y: '전달되지 못한 메일은 ' + a.from + ' 주소가 아니라 ' + a.ret + ' 주소로 돌아갑니다. 단체 메일 서비스는 흔히 이렇게 하므로, 이것만으로는 대개 문제없습니다.'})
});
// SC.headers(text, lang): the hidden sender details, or null when the text has no email header block.
function headers(text, lang){
 const T = String(text == null ? '' : text);
 const H = hparse(T);
 if (!H) return null;
 const decoded = mrebuild(T, H) != null;
 const D = {es: ES, vi: VI, zh: ZH, tl: TL, ko: KO, pt: PT, ru: RU, ar: AR, ht: HT, hi: HI, fr: FR, ...(R12D ? {de: DE, ja: JA} : {}), ...(R14ON ? {id: ID} : {}), ...(R15ON ? {it: IT} : {})}[lang];
 const findings = H.findings.map(f => { const e = (D && D[f.id]) || HDR_EN[f.id], o = e(f.args); return {id: f.id, w: f.w, note: !!f.note, t: o.t, y: o.y, args: f.args, spans: f.spans}; });
 return {from: H.from, replyTo: H.replyTo, returnPath: H.returnPath, subject: H.subject, auth: H.auth, blocks: H.blocks, findings, decoded};
}
// ---- Check one link (r7a) ----
// SC.link(str, lang) reads one web address without opening it: where it really goes, and the same warning signs the
// message check looks for in links. Nothing is fetched; it is all worked out from the letters of the address.
// Two-part endings, where the site's own name is the part before both (example.co.uk, example.com.au).
const SFX2 = ('co.uk org.uk gov.uk ac.uk me.uk ltd.uk plc.uk net.uk nhs.uk com.au net.au org.au gov.au edu.au com.mx org.mx gob.mx net.mx edu.mx '+
 'co.jp ne.jp or.jp ac.jp go.jp co.nz org.nz govt.nz net.nz co.za org.za gov.za com.br net.br org.br gov.br co.in net.in org.in gov.in '+
 'co.kr or.kr go.kr com.cn net.cn org.cn gov.cn com.tw org.tw gov.tw com.hk org.hk gov.hk com.sg gov.sg edu.sg com.ph gov.ph org.ph '+
 'com.vn gov.vn net.vn edu.vn com.ar gob.ar com.co gov.co com.pe gob.pe com.tr gov.tr co.il gov.il com.my gov.my co.id go.id com.pk '+
 'com.ng gov.ng co.ke com.eg com.sa gov.sa com.es gob.es co.th go.th com.ua gov.ua com.pl co.at or.at gv.at com.gt com.sv com.hn '+
 'com.ni com.do com.pr com.ec com.uy com.py com.bo com.ve gob.ve com.cu').split(' ');
function siteOf(h){
 if (IPV4.test(h) || h[0] === '[') return h;
 const p = h.split('.');
 if (p.length >= 3 && SFX2.includes(p.slice(-2).join('.'))) return p.slice(-3).join('.');
 return reg(h);
}
// English text for link findings. ip, puny, atsign, short, tld, fakename and lookalike say the same as the message check's
// signs, so their Spanish, Vietnamese, Chinese and Tagalog texts are shared too.
const LK_EN = {
 script: {t:'The link isn’t a normal web address', y:'Links that start with “javascript:” or “data:” don’t go to a website. They can run hidden code or show a made-up page right on your screen.'},
 ip: {t:'The link is a string of numbers, not a website name', y:'Real companies use their own website name, not a bare number address. This hides who is behind the link.'},
 puny: {t:'The link uses disguised letters', y:'The web address uses special characters that can look exactly like a real site’s name.'},
 atsign: {t:'The link is built to trick the eye', y:'Everything before the @ sign in a link is ignored. The real site is the part after it.'},
 short: {t:'The link is shortened, so you can’t see where it goes', y:'Short links hide the real address. Companies rarely send them in account or payment messages.'},
 tld: a => ({t:'The web address has an unusual ending', y:'Endings like .'+a.tld+' are cheap and popular with scammers. Big companies and agencies use addresses you’d recognise, like .com or .gov.'}),
 fakename: a => ({t:'The link misspells a company name', y:'The address imitates '+a.b+' with swapped letters or numbers. That’s a fake site made to look real.'}),
 lookalike: a => ({t:'The link pretends to be '+a.b+'’s website', y:'It uses the name '+a.b+' but the website is really '+a.r+'. '+a.b+'’s real site is '+a.real+'.'}),
 brandpath: a => ({t:'The link mentions '+a.b+', but goes to a different website', y:'This link really goes to '+a.r+'. Having '+a.b+' later in the link doesn’t make it '+a.b+'’s website.'}),
 http: {t:'The link isn’t secure, and it looks like a sign-in or payment page', y:'It starts with http, not https. Sign-in and payment pages normally use https. On its own this is a small sign.'},
 idn: {t:'The website name uses letters from outside the English alphabet', y:'Many real websites in other languages are written this way. Just make sure the name is the one you expect. On its own this is a small sign.'},
 odd: {t:'The website name is very long or looks random', y:'Scammers often use long or jumbled names they can set up quickly. On its own this is a small sign.'}
};
Object.assign(ES, {
 idn: {t:'El nombre del sitio web usa letras que no están en el alfabeto inglés', y:'Muchos sitios web reales en otros idiomas se escriben así. Solo asegúrese de que el nombre sea el que usted espera. Por sí sola, es una señal pequeña.'},
 script: {t:'El enlace no es una dirección web normal', y:'Los enlaces que empiezan con “javascript:” o “data:” no llevan a un sitio web. Pueden ejecutar código escondido o mostrar una página inventada en su pantalla.'},
 brandpath: a => ({t:'El enlace menciona '+aN(a.b)+', pero lleva a otro sitio web', y:'En realidad este enlace lleva a '+a.r+'. Que aparezca el nombre '+deN(a.b)+' más adelante en el enlace no lo convierte en el sitio web '+deN(a.b)+'.'}),
 http: {t:'El enlace no es seguro y parece una página para iniciar sesión o pagar', y:'Empieza con http, no con https. Las páginas para iniciar sesión o pagar normalmente usan https. Por sí sola, es una señal pequeña.'},
 odd: {t:'El nombre del sitio web es muy largo o parece hecho al azar', y:'Los estafadores muchas veces usan nombres largos o revueltos que pueden crear rápido. Por sí sola, es una señal pequeña.'}
});
Object.assign(VI, {
 idn: {t:'Tên trang web dùng chữ cái không có trong bảng chữ cái tiếng Anh', y:'Nhiều trang web thật bằng ngôn ngữ khác được viết như vậy. Quý vị chỉ cần chắc chắn tên đó đúng là tên quý vị mong đợi. Nếu chỉ có dấu hiệu này thì đây là dấu hiệu nhỏ.'},
 script: {t:'Đường link không phải là địa chỉ web bình thường', y:'Những đường link bắt đầu bằng “javascript:” hoặc “data:” không dẫn đến trang web nào. Chúng có thể chạy mã ẩn hoặc hiện ra một trang bịa đặt ngay trên màn hình của quý vị.'},
 brandpath: a => ({t:'Đường link có nhắc đến '+VN(a.b)+', nhưng dẫn đến trang web khác', y:'Đường link này thật ra dẫn đến '+a.r+'. Có tên '+VN(a.b)+' ở phía sau trong link không làm cho nó thành trang web của '+VN(a.b)+'.'}),
 http: {t:'Đường link không an toàn, mà lại giống trang đăng nhập hoặc thanh toán', y:'Nó bắt đầu bằng http, không phải https. Trang đăng nhập và thanh toán thường dùng https. Riêng điều này chỉ là dấu hiệu nhỏ.'},
 odd: {t:'Tên trang web rất dài hoặc trông lộn xộn', y:'Kẻ gian thường dùng những tên dài hoặc lộn xộn mà họ có thể tạo ra nhanh chóng. Riêng điều này chỉ là dấu hiệu nhỏ.'}
});
Object.assign(ZH, {
 idn: {t:'网站名称用了英文字母以外的文字', y:'很多其他语言的真实网站都是这样写的。只要确认这个名字是您预期的那个就可以。单独出现时，这只是一个小迹象。'},
 script: {t:'这个链接不是正常的网址', y:'以“javascript:”或“data:”开头的链接不会打开任何网站。它们可能会运行隐藏的代码，或者直接在您的屏幕上显示一个编造的页面。'},
 brandpath: a => ({t:'链接里提到了'+ZN(a.b)+'，但去的是别的网站', y:'这个链接其实去的是'+a.r+'。链接后面出现'+ZN(a.b)+'的名字，并不代表它就是'+ZN(a.b)+'的网站。'}),
 http: {t:'链接不安全，看起来又像登录或付款页面', y:'它以http开头，而不是https。登录和付款页面通常都用https。单看这一点只是个小迹象。'},
 odd: {t:'网站名称很长，或者看起来是乱打的', y:'骗子常用又长又乱、可以很快弄出来的名字。单看这一点只是个小迹象。'}
});
Object.assign(TL, {
 idn: {t:'Gumagamit ang pangalan ng website ng mga letrang wala sa alpabetong Ingles', y:'Maraming totoong website sa ibang wika ang ganito ang pagkakasulat. Siguraduhin lang na ito ang pangalang inaasahan ninyo. Maliit na palatandaan lang ito kung ito lang.'},
 script: {t:'Hindi karaniwang web address ang link', y:'Ang mga link na nagsisimula sa “javascript:” o “data:” ay hindi papunta sa isang website. Puwede silang magpatakbo ng nakatagong code o magpakita ng gawa-gawang page sa screen ninyo.'},
 brandpath: a => ({t:'Binabanggit ng link ang '+TN(a.b)+', pero ibang website ang pinupuntahan nito', y:'Ang totoo, papunta ang link na ito sa '+a.r+'. Kahit may '+TN(a.b)+' sa bandang hulihan ng link, hindi ito nagiging website ng '+TN(a.b)+'.'}),
 http: {t:'Hindi secure ang link, at mukha itong page para mag-log in o magbayad', y:'Nagsisimula ito sa http, hindi https. Karaniwang https ang gamit ng mga page para mag-log in at magbayad. Maliit na palatandaan lang ito kung ito lang.'},
 odd: {t:'Napakahaba o mukhang random ang pangalan ng website', y:'Madalas gumamit ang mga scammer ng mahahaba o gulo-gulong pangalan na mabilis nilang magagawa. Maliit na palatandaan lang ito kung ito lang.'}
});
Object.assign(KO, {
 idn: {t:'웹사이트 이름에 영어 알파벳이 아닌 글자가 쓰였습니다', y:'다른 언어로 된 진짜 웹사이트도 이렇게 씁니다. 기대한 이름이 맞는지만 확인하세요. 이것만으로는 작은 신호입니다.'},
 script: {t:'보통의 웹 주소가 아닌 링크입니다', y:'“javascript:”나 “data:”로 시작하는 링크는 웹사이트로 가지 않습니다. 숨겨진 코드를 실행하거나, 화면에 바로 가짜 페이지를 보여 줄 수 있습니다.'},
 brandpath: a => ({t:'링크에 '+KN(a.b)+' 이름이 있지만, 다른 웹사이트로 갑니다', y:'이 링크가 실제로 가는 곳은 '+a.r+' 주소입니다. 링크 뒷부분에 '+KN(a.b)+' 이름이 있다고 해서 그 회사 웹사이트가 되는 것은 아닙니다.'}),
 http: {t:'안전하지 않은 링크인데, 로그인이나 결제 페이지처럼 보입니다', y:'https가 아니라 http로 시작합니다. 로그인과 결제 페이지는 보통 https를 씁니다. 이것만으로는 작은 신호입니다.'},
 odd: {t:'웹사이트 이름이 아주 길거나 아무렇게나 지은 것 같습니다', y:'사기꾼은 빨리 만들 수 있는 길고 뒤죽박죽인 이름을 자주 씁니다. 이것만으로는 작은 신호입니다.'}
});
// Reads an xn-- name back into its letters (the Punycode in RFC 3492), or null if it isn't valid.
function unpuny(label){
 const s = label.slice(4), base = 36, tmin = 1, tmax = 26;
 const adapt = (d, num, first) => { d = first ? Math.floor(d / 700) : d >> 1; d += Math.floor(d / num); let k = 0; while (d > 455) { d = Math.floor(d / 35); k += base; } return k + Math.floor(36 * d / (d + 38)); };
 const dg = c => c >= 48 && c <= 57 ? c - 22 : c >= 65 && c <= 90 ? c - 65 : c >= 97 && c <= 122 ? c - 97 : base;
 const d = s.lastIndexOf('-'), out = d > 0 ? [...s.slice(0, d)].map(c => c.charCodeAt(0)) : [];
 let n = 128, i = 0, bias = 72, p = d > 0 ? d + 1 : 0;
 while (p < s.length) {
  const old = i; let w = 1;
  for (let k = base; ; k += base) {
   if (p >= s.length) return null;
   const v = dg(s.charCodeAt(p++)); if (v >= base) return null;
   i += v * w; const t = k <= bias ? tmin : k >= bias + tmax ? tmax : k - bias;
   if (v < t) break; w *= base - t; if (w > 1e9 || i > 1e9) return null;
  }
  bias = adapt(i - old, out.length + 1, old === 0); n += Math.floor(i / (out.length + 1)); i %= out.length + 1;
  if (n > 0x10ffff || out.length > 63) return null; out.splice(i, 0, n); i++;
 }
 return String.fromCodePoint(...out);
}
// Letters from other alphabets that look like Latin ones, so a disguised name can be compared with real company names.
const CONF = {'а':'a','е':'e','о':'o','р':'p','с':'c','у':'y','х':'x','і':'i','ј':'j','ѕ':'s','ԁ':'d','ӏ':'l','һ':'h','к':'k','м':'m','н':'h','т':'t','в':'b','ԛ':'q','ԝ':'w','ɡ':'g','ο':'o','α':'a','ν':'v','ρ':'p','τ':'t','ι':'i','κ':'k','υ':'u','ε':'e','ı':'i','ɑ':'a','ł':'l','ø':'o','đ':'d'};
const skeleton = h => h.split('.').map(x => { if (x.startsWith('xn--')) { try { const y = unpuny(x); if (y != null) x = y; } catch (e) {} } return x; }).join('.')
 .replace(/[^\x00-\x7f]/g, c => CONF[c] || c).normalize('NFD').replace(/[̀-ͯ]/g, '');
// Disguised letters that spell a company's name (аpple.com with a Cyrillic а): {id:'fakename', b} or {id:'lookalike', b}.
function skelLook(h){
 const sk = skeleton(h);
 if (sk === h || !/^[a-z0-9.-]+$/.test(sk)) return null;
 const ss = siteOf(sk), real = BRANDS.find(b => b[3].includes(ss) || b[3].includes(sk));
 return real ? {id: 'fakename', b: real} : brandLook(sk, ss);
}
// A company's name in front of the @ sign, which the browser ignores (https://www.amazon.com@evil.top/).
function atLook(addr, r){
 const auth = addr.replace(/^[a-z][a-z0-9+.\-]*:[\/\\]*/i, '').split(/[\/\\?#]/)[0], k = auth.lastIndexOf('@');
 if (k < 0) return null;
 let ui = auth.slice(0, k).toLowerCase(); try { ui = decodeURIComponent(ui); } catch (e) {}
 const toks = ui.split(/[^a-z0-9]+/);
 const b = BRANDS.find(x => x[3].some(d => ui.includes(d)) || x[2].some(t => toks.includes(t)));
 return b && !b[3].includes(r) ? {id: 'lookalike', b} : null;
}
// Portuguese sign text (r8b), Brazilian Portuguese. Company names get the article Portuguese needs ("do IRS").
const PNOME = {'the IRS':'o IRS','Social Security':'a Previdência Social (Social Security)'};
const PN = b => PNOME[b] || b;
const deP = b => { const n = PN(b); return n.startsWith('o ') ? 'do ' + n.slice(2) : n.startsWith('a ') ? 'da ' + n.slice(2) : 'de ' + n; };
const aP = b => { const n = PN(b); return n.startsWith('o ') ? 'ao ' + n.slice(2) : n.startsWith('a ') ? 'à ' + n.slice(2) : n; };
const PT = {
 safeacct:{t:'Pede para você passar seu dinheiro para uma conta “segura”',y:'Nenhum banco, órgão do governo ou policial de verdade pede para você mover seu dinheiro para protegê-lo. Isso é sempre golpe.'},
 ticket:{t:'Diz que você tem uma multa de trânsito ou do DMV',y:'A FTC avisa que mensagens sobre multas atrasadas, taxas do DMV ou suspensão da carteira de motorista são golpes. Tribunais e o DMV não cobram por link em mensagem de texto. Confirme com o DMV ou o tribunal do seu estado por um número que você já conhece.'},
 upgrade:{t:'Diz que um pagamento está parado até você mudar de conta ou pagar uma taxa',y:'E-mails falsos de “aplicativos de pagamento” dizem que o dinheiro está retido até você mudar para uma conta comercial ou devolver dinheiro a um comprador. Zelle, Venmo e Cash App não funcionam assim. Confira seu saldo no aplicativo verdadeiro.'},
 buyer:{t:'Tem sinais de um comprador falso',y:'Compradores falsos oferecem mais do que você pediu, não podem se encontrar pessoalmente, mandam outra pessoa buscar ou pedem um código para “provar que você é real”. Encontre a pessoa pessoalmente e receba em dinheiro, ou use o pagamento do próprio site.'},
 taxref:{t:'Diz que você tem uma restituição de imposto esperando',y:'O IRS e as secretarias de impostos dos estados não mandam links por mensagem ou e-mail para você receber restituição. Confira sua restituição em irs.gov ou no site de impostos do seu estado, digitando o endereço você mesmo.'},
 points:{t:'Diz que seus pontos de recompensa vão expirar',y:'Mensagens sobre pontos que vão expirar, com um link, são um truque comum para roubar dados. Confira seus pontos no aplicativo do seu banco ou da loja.'},
 loan:{t:'Diz que você foi aprovado para um empréstimo que não pediu',y:'Empréstimos aprovados de surpresa costumam terminar numa “taxa adiantada”. Quem empresta de verdade não cobra taxa antes de liberar o empréstimo.'},
 utility:{t:'Diz que sua luz, água ou gás vai ser cortado',y:'As empresas de luz, água e gás mandam aviso por escrito primeiro e não exigem pagamento na hora com cartão-presente, aplicativo ou link. Ligue para o número que está na sua conta.'},
 medicare:{t:'É sobre o Medicare ou produtos médicos grátis',y:'O Medicare não liga, não manda mensagem nem e-mail pedindo o seu número ou oferecendo aparelhos ou exames grátis. Ligue você mesmo para 1-800-MEDICARE ou entre em medicare.gov.'},
 boss:{t:'É um pedido de favor estranho, talvez de um “chefe” ou amigo',y:'Golpistas fingem ser um chefe, um pastor ou um amigo que está “numa reunião” e precisa de um favor rápido, quase sempre cartões-presente. Ligue para a pessoa no número que você já conhece para confirmar.'},
 notmine:{t:'Diz que você foi cobrado por algo que não comprou',y:'Faturas e recibos falsos querem que você se assuste e ligue para o número de “suporte” deles. Confira sua conta no aplicativo ou no site verdadeiro.'},
 qr:{t:'Pede para você escanear um código QR',y:'Um código QR é um link escondido. Golpistas colam códigos falsos em parquímetros e mandam em mensagens. Digite o endereço do site você mesmo.'},
 newnum:{t:'Vem de um número novo dizendo ser alguém que você conhece',y:'Antes de responder ou mandar qualquer coisa, confirme com a pessoa no número que você já tem.'},
 rental:{t:'O dono não pode mostrar o imóvel pessoalmente',y:'Anúncios falsos de aluguel usam fotos de casas de verdade. O “dono” está sempre longe e pede um depósito antes de você ver o imóvel por dentro. Só pague depois de entrar e confirmar quem é o dono.'},
 pet:{t:'Vende um animal que você não pode ver pessoalmente',y:'Golpes de filhotes usam fotos roubadas e depois cobram taxas de “frete”, “caixa de transporte” ou “seguro”. Veja o animal pessoalmente, ou por chamada de vídeo, antes de pagar qualquer coisa.'},
 onlypay:{t:'Só aceita pagamento que não pode ser desfeito',y:'Vendedores honestos aceitam pagamentos normais, que protegem quem compra. “Só Zelle, Cash App ou cartão-presente” vindo de um desconhecido é um sinal comum de venda falsa.'},
 fee:{t:'Pede uma taxa antes de você receber algo',y:'Pagar uma taxa para receber um prêmio, um auxílio, um empréstimo, um emprego ou uma restituição é o próprio golpe. O que é de verdade nunca cobra para você receber.'},
 invoice:{t:'É uma cobrança ou renovação inesperada com um número de telefone',y:'Faturas falsas da “Norton”, da “Geek Squad”, do “PayPal” ou da “Amazon” querem que você ligue para pedir reembolso. Quem atender vai tentar entrar no seu computador ou no seu banco. Confira sua conta no site verdadeiro.'},
 payroll:{t:'Pede para você mudar o depósito direto ou os dados do salário',y:'Criminosos mandam e-mails falsos do “RH” ou da “folha de pagamento” para roubar salários. Confirme com o RH pessoalmente ou por um número que você já conhece antes de mudar qualquer coisa.'},
 charity:{t:'Pede doações por um aplicativo de pagamento',y:'Instituições de caridade de verdade têm site próprio e dão recibo. Campanhas para desastres que pedem Cash App, Zelle, cartões-presente ou criptomoeda são um golpe comum. Doe por uma instituição que você já conhece.'},
 remote:{t:'Quer que você instale um aplicativo de acesso remoto',y:'Aplicativos como AnyDesk ou TeamViewer deixam um desconhecido controlar seu computador e suas contas no banco. Equipes de suporte de verdade não procuram você do nada para pedir isso.'},
 sext:{t:'Diz ter um vídeo constrangedor de você',y:'Esses e-mails de chantagem são mandados para milhões de pessoas. Quase nunca têm nada. Não responda e não pague.'},
 crypto:{t:'Pede criptomoeda ou um caixa eletrônico de Bitcoin',y:'Só golpistas pedem para você pagar com criptomoeda ou colocar dinheiro num caixa eletrônico de Bitcoin. Depois de enviado, o dinheiro não volta.'},
 gift:{t:'Pede para você pagar com cartões-presente',y:'Nenhuma empresa, banco ou órgão do governo de verdade aceita pagamento em cartão-presente. Quem pede os números de um cartão-presente é golpista.'},
 secret:{t:'Pede informações pessoais',y:'Bancos e empresas de verdade não pedem sua senha, seu PIN, seu número do Seguro Social nem os códigos que mandam por mensagem. Quem pede um código está tentando entrar na sua conta.'},
 wire:{t:'Pede transferência internacional ou dinheiro vivo',y:'Dinheiro enviado por transferência e dinheiro vivo entregue a um portador ou pelo correio são quase impossíveis de recuperar. É por isso que golpistas pedem assim.'},
 threat:{t:'Faz ameaças',y:'Falar em prisão, processo ou bloqueio da sua conta serve para assustar você e fazer você agir rápido. A polícia e os órgãos do governo não ameaçam ninguém por mensagem, e-mail ou telefone.'},
 delivery:{t:'Diz que há um problema com uma encomenda',y:'Mensagens falsas de entrega estão entre os golpes mais comuns. As transportadoras não mandam link para pagar taxa ou corrigir endereço. Confira o rastreamento no aplicativo ou no site da própria transportadora.'},
 toll:{t:'Diz que você tem um pedágio sem pagar',y:'A FTC avisa que essas mensagens de pedágio quase sempre são golpe. Confira sua conta de pedágio digitando você mesmo o site da sua empresa de pedágio.'},
 prize:{t:'Diz que você ganhou alguma coisa',y:'Se você não participou, não ganhou. Prêmios de verdade nunca pedem que você pague uma taxa ou passe dados do banco para receber.'},
 family:{t:'Diz ser da família, com número novo ou em apuros',y:'Golpistas fingem ser um neto ou outro parente numa emergência. Antes de mandar qualquer coisa, ligue para a pessoa no número que você já tem, ou para outro parente.'},
 invest:{t:'Promete dinheiro fácil com investimento',y:'Lucro garantido ou muito alto é a marca dos golpes de investimento, os que mais tiram dinheiro das pessoas. Investimentos de verdade nunca prometem que você não pode perder.'},
 job:{t:'Oferece dinheiro fácil por um trabalho simples',y:'Ofertas de emprego que você não pediu, pagando muito para curtir vídeos ou avaliar produtos, são golpes de tarefas. Terminam com você pagando para “liberar” seus ganhos. Nunca pague para receber.'},
 recovery:{t:'Oferece recuperar dinheiro perdido',y:'Quem perdeu dinheiro num golpe muitas vezes é procurado de novo por falsos serviços de “recuperação”. Órgãos de verdade não cobram para devolver o seu dinheiro.'},
 overpay:{t:'Diz que pagaram a mais e pede para você devolver',y:'No golpe do pagamento a mais, o primeiro pagamento volta depois, e o dinheiro que você devolveu era seu. Espere o banco confirmar qualquer pagamento antes de devolver dinheiro.'},
 tech:{t:'Diz que seu aparelho está com vírus ou que você foi cobrado',y:'Avisos falsos de vírus e cobranças falsas de renovação tentam fazer você ligar para o “suporte”. A Microsoft, a Apple e as lojas não procuram você para consertar seu computador.'},
 p2p:{t:'Pede pagamento por um aplicativo de pagamento',y:'Pagamentos por Zelle, Cash App ou Venmo funcionam como dinheiro vivo e são difíceis de desfazer. Use só com pessoas que você conhece bem.'},
 fraud:{t:'É um alerta de “compra suspeita”',y:'Os bancos de verdade também mandam esses alertas, e é por isso que os golpistas copiam. Não use nenhum número nem link da mensagem. Ligue para o número que está no verso do seu cartão.'},
 verify:{t:'Pede para você “confirmar” ou “atualizar” sua conta',y:'Mensagens para roubar dados pedem que você confirme suas informações pelo link delas. Abra o aplicativo da empresa ou digite o site você mesmo.'},
 secrecy:{t:'Pede para você guardar segredo',y:'Golpistas pedem para você não falar com a família nem com o banco, porque eles perceberiam o golpe. Converse primeiro com alguém de confiança.'},
 relief:{t:'Oferece dinheiro do governo ou perdão de dívidas',y:'Órgãos do governo não mandam mensagem nem ligam para dar auxílios, e nunca cobram taxa para você receber.'},
 romance:{t:'Tem sinais de um golpe amoroso',y:'Golpistas que dizem ser soldados, médicos ou trabalhadores no exterior ganham sua confiança, evitam chamadas de vídeo e depois precisam de dinheiro para taxas ou viagens.'},
 official:{t:'Diz ser a polícia, uma embaixada ou um órgão do governo',y:'Golpistas fingem ser policiais, consulados e órgãos do governo e muitas vezes dizem que seu documento, seu passaporte ou sua conta no banco está ligado a um crime. Autoridades de verdade não ligam nem mandam mensagem exigindo dinheiro ou dados pessoais. Desligue e procure você mesmo o número do órgão.'},
 urgent:{t:'Apressa você',y:'Golpistas pressionam para você agir rápido e não parar para confirmar. Empresas de verdade dão tempo.'},
 app:{t:'Quer levar a conversa para outro aplicativo',y:'Ir para o WhatsApp ou o Telegram afasta você da plataforma que poderia avisar você ou bloquear o golpista.'},
 stranger:{t:'É uma mensagem simpática de um desconhecido',y:'Alguns golpes começam com um “número errado” ou um oi de surpresa, viram amizade e depois uma proposta de investimento. O mais seguro é não responder.'},
 generic:{t:'Não usa o seu nome',y:'Mensagens de “Prezado cliente” são enviadas para milhares de pessoas de uma vez. As empresas com quem você tem negócio normalmente sabem o seu nome.'},
 click:{t:'Pressiona você a tocar num link',y:'Não toque. Abra o aplicativo da empresa ou digite o site você mesmo.'},
 call:{t:'Pede para você ligar para um número da mensagem',y:'Golpistas colocam o próprio número na mensagem. Procure o número você mesmo num extrato, no seu cartão ou no site oficial.'},
 ip:{t:'O link é uma sequência de números, não o nome de um site',y:'Empresas de verdade usam o nome do próprio site, não um endereço só de números. Isso esconde quem está por trás do link.'},
 puny:{t:'O link usa letras disfarçadas',y:'O endereço usa caracteres especiais que podem parecer exatamente o nome de um site verdadeiro.'},
 atsign:{t:'O link foi feito para enganar os olhos',y:'Num link, tudo o que vem antes do sinal @ não conta. O site verdadeiro é a parte depois dele.'},
 short:{t:'O link é encurtado, então não dá para ver para onde vai',y:'Links curtos escondem o endereço verdadeiro. As empresas quase nunca mandam esse tipo de link em mensagens sobre contas ou pagamentos.'},
 tld:a=>({t:'O endereço do site tem um final incomum',y:'Finais como .'+a.tld+' são baratos e populares entre golpistas. Grandes empresas e órgãos do governo usam endereços que você reconheceria, como .com ou .gov.'}),
 fakename:a=>({t:'O link escreve errado o nome de uma empresa',y:'O endereço imita o nome '+deP(a.b)+' trocando letras ou números. É um site falso feito para parecer verdadeiro.'}),
 lookalike:a=>({t:'O link finge ser o site '+deP(a.b),y:'Usa o nome '+deP(a.b)+', mas o site na verdade é '+a.r+'. O site verdadeiro '+deP(a.b)+' é '+a.real+'.'}),
 mismatch:a=>({t:'Diz que é '+deP(a.b)+', mas o link vai para outro lugar',y:'A mensagem fala '+deP(a.b)+', mas o link vai para '+a.r+', e não para '+a.real+'.'}),
 govlink:a=>({t:'Diz ser de um órgão do governo, mas o link não é um site .gov',y:'Os sites do governo dos EUA terminam em .gov. Este link vai para '+a.r+'.'}),
 fakesender:a=>({t:'O endereço de e-mail escreve errado o nome de uma empresa',y:'O endereço de quem enviou imita o nome '+deP(a.b)+' trocando letras ou números.'}),
 lookalikesender:a=>({t:'O e-mail não é realmente '+deP(a.b),y:'Usa o nome '+deP(a.b)+', mas foi enviado de '+a.r+'. Os e-mails '+deP(a.b)+' vêm de '+a.real+'.'}),
 freemail:a=>({t:'Diz ser uma empresa ou órgão, mas usa um e-mail gratuito',y:'Quem enviou usa um endereço pessoal do '+a.r+'. Empresas e órgãos do governo de verdade mandam e-mails do próprio domínio.'}),
 intlcode:a => a.code === '+222'
  ? {t:'Tem um número de telefone com o código de país +222, da África Ocidental', y:'A FCC avisa sobre ligações tarde da noite do código de país +222. É um número internacional, então ligar de volta pode custar dinheiro. Não ligue de volta para um número que você não conhece.'}
  : {t:'Tem um número de telefone com o código de área ' + a.code + ' (' + place(a.code, 'pt', true) + ')', y:'O código de área ' + a.code + ' parece dos EUA, mas é um número internacional. A FTC avisa sobre ligações de golpe que “tocam uma vez só” de códigos de área como este, muitas vezes no Caribe. Ligar de volta pode custar dinheiro. Não ligue de volta para um número que você não conhece.'},
 hdrfail: a => ({t: 'O e-mail não passou nas verificações que mostram quem o enviou de verdade', y: 'Os detalhes ocultos mostram que ele falhou em ' + a.which.join(' e ') + '. Essas verificações confirmam que um e-mail veio mesmo do endereço que aparece na linha “From” (remetente). Uma falha muitas vezes quer dizer que alguém está fingindo ser esse remetente.'}),
 hdrweak: a => ({t: 'Uma verificação do remetente não passou totalmente', y: 'Os detalhes ocultos mostram um resultado fraco em ' + a.which.join(' e ') + '. Alguns e-mails verdadeiros também têm isso, então sozinho é só um sinal pequeno.'}),
 hdrreply: a => ({t: 'As respostas iriam para outro endereço', y: 'Ele vem de ' + a.from + ', mas se você responder, sua resposta vai para ' + a.reply + '. Golpistas fazem isso para que a sua resposta chegue a eles.'}),
 hdrbrand: a => ({t: 'O nome do remetente diz ' + PN(a.b) + ', mas o endereço de e-mail não', y: 'O nome que aparece é ' + PN(a.b) + ', mas o e-mail veio de ' + a.d + '. Os e-mails ' + deP(a.b) + ' vêm de ' + a.real + '. Qualquer pessoa pode escrever qualquer nome na linha “From” (remetente).'}),
 hdrreturn: a => ({t: 'E-mails devolvidos vão para outro endereço', y: 'As cópias que não puderem ser entregues vão para ' + a.ret + ', e não para ' + a.from + '. Serviços de envio de e-mails fazem muito isso, então sozinho normalmente não é nada.'}),
 idn: {t:'O nome do site usa letras de fora do alfabeto inglês', y:'Muitos sites verdadeiros em outros idiomas são escritos assim. Só confira se o nome é o que você espera. Sozinho, é um sinal pequeno.'},
 script: {t:'O link não é um endereço normal de site', y:'Links que começam com “javascript:” ou “data:” não levam a um site. Eles podem rodar um código escondido ou mostrar uma página inventada direto na sua tela.'},
 brandpath: a => ({t:'O link fala '+deP(a.b)+', mas vai para outro site', y:'Na verdade, este link vai para '+a.r+'. Ter o nome '+deP(a.b)+' mais adiante no link não faz dele o site '+deP(a.b)+'.'}),
 http: {t:'O link não é seguro e parece uma página de login ou de pagamento', y:'Ele começa com http, não com https. Páginas de login e de pagamento normalmente usam https. Sozinho, é um sinal pequeno.'},
 odd: {t:'O nome do site é muito longo ou parece feito ao acaso', y:'Golpistas muitas vezes usam nomes longos ou embaralhados que conseguem criar rápido. Sozinho, é um sinal pequeno.'}
};
// Russian sign text (r8b). A company or website name always stands after a noun ("сайт Amazon", "название IRS (…)"),
// so it never has to change its ending.
const RN = b => ({'the IRS':'IRS (налоговая служба США)','Social Security':'Social Security (социальное обеспечение США)'})[b] || b;
const RU = {
 safeacct:{t:'Просит перевести деньги на «безопасный» счёт',y:'Ни один настоящий банк, госорган или полицейский не просит переводить деньги, чтобы их защитить. Это всегда мошенничество.'},
 ticket:{t:'Говорит, что у вас неоплаченный штраф за нарушение ПДД или штраф DMV',y:'FTC предупреждает, что сообщения о просроченных штрафах, сборах DMV или приостановке водительских прав — это мошенничество. Суды и DMV не требуют оплаты по ссылке в сообщении. Уточните в DMV или суде своего штата по номеру, который вы уже знаете.'},
 upgrade:{t:'Говорит, что платёж задержан, пока вы не смените тип счёта или не заплатите сбор',y:'Поддельные письма от «платёжных приложений» сообщают, что деньги заморожены, пока вы не перейдёте на бизнес-аккаунт или не вернёте деньги покупателю. Zelle, Venmo и Cash App так не работают. Проверьте баланс в настоящем приложении.'},
 buyer:{t:'Есть признаки поддельного покупателя',y:'Поддельные покупатели предлагают больше, чем вы просили, не могут встретиться лично, присылают кого-то другого забрать вещь или просят код, чтобы «убедиться, что вы настоящий». Встречайтесь лично и берите наличные или пользуйтесь оплатой на самом сайте.'},
 taxref:{t:'Говорит, что вас ждёт возврат налога',y:'IRS и налоговые службы штатов не присылают ссылки в сообщениях или письмах, чтобы получить возврат. Проверьте возврат на irs.gov или на налоговом сайте своего штата, набрав адрес сами.'},
 points:{t:'Говорит, что ваши бонусные баллы скоро сгорят',y:'Сообщения о сгорающих баллах со ссылкой — частая уловка для кражи данных. Проверьте баллы в приложении своего банка или магазина.'},
 loan:{t:'Говорит, что вам одобрили кредит, о котором вы не просили',y:'Неожиданное одобрение кредита обычно заканчивается «предоплатой». Настоящие кредиторы не берут плату до выдачи кредита.'},
 utility:{t:'Говорит, что вам отключат свет, воду или газ',y:'Коммунальные компании сначала присылают письменное уведомление и не требуют срочной оплаты подарочными картами, через приложение или по ссылке. Позвоните по номеру, указанному в вашем счёте.'},
 medicare:{t:'Это про Medicare или бесплатные медицинские товары',y:'Medicare не звонит, не пишет сообщений и писем, чтобы спросить ваш номер или предложить бесплатные приборы или анализы. Позвоните сами по номеру 1-800-MEDICARE или зайдите на medicare.gov.'},
 boss:{t:'Странная просьба об одолжении, возможно от «начальника» или друга',y:'Мошенники выдают себя за начальника, священника или друга, который «на совещании» и просит о быстром одолжении — обычно купить подарочные карты. Позвоните этому человеку по номеру, который вы знаете, и проверьте.'},
 notmine:{t:'Говорит, что с вас списали деньги за то, что вы не покупали',y:'Поддельные счета и чеки хотят, чтобы вы испугались и позвонили в их «службу поддержки». Лучше проверьте свой аккаунт в настоящем приложении или на сайте.'},
 qr:{t:'Просит отсканировать QR-код',y:'QR-код — это скрытая ссылка. Мошенники наклеивают поддельные коды на паркоматы и присылают их в сообщениях. Лучше наберите адрес сайта сами.'},
 newnum:{t:'Пишет с нового номера и называет себя вашим знакомым',y:'Прежде чем отвечать или что-то отправлять, свяжитесь с этим человеком по номеру, который у вас уже есть.'},
 rental:{t:'Хозяин не может показать жильё лично',y:'Поддельные объявления об аренде используют фотографии настоящих домов. «Хозяин» всегда в отъезде и просит залог до того, как вы увидите жильё изнутри. Платите только после того, как побываете внутри и проверите, кто владелец.'},
 pet:{t:'Продаёт животное, которое нельзя увидеть лично',y:'Мошенники со щенками используют украденные фотографии, а потом добавляют плату за «доставку», «переноску» или «страховку». Посмотрите на животное лично или по видеосвязи, прежде чем что-то платить.'},
 onlypay:{t:'Принимает только оплату, которую нельзя отменить',y:'Честные продавцы принимают обычные платежи, которые защищают покупателя. «Только Zelle, Cash App или подарочные карты» от незнакомца — частый признак поддельной продажи.'},
 fee:{t:'Просит заплатить сбор, прежде чем вы что-то получите',y:'Платить сбор, чтобы получить приз, пособие, кредит, работу или возврат денег, — это и есть мошенничество. Настоящие выплаты никогда не требуют платы за получение.'},
 invoice:{t:'Неожиданный счёт или продление подписки с номером телефона',y:'Поддельные счета от «Norton», «Geek Squad», «PayPal» или «Amazon» хотят, чтобы вы позвонили за возвратом денег. Тот, кто ответит, попытается получить доступ к вашему компьютеру или банку. Лучше проверьте свой аккаунт на настоящем сайте.'},
 payroll:{t:'Просит изменить данные для зарплаты или прямого депозита',y:'Преступники присылают поддельные письма от «отдела кадров» или «бухгалтерии», чтобы украсть зарплату. Прежде чем что-то менять, уточните в отделе кадров лично или по номеру, который вы уже знаете.'},
 charity:{t:'Просит пожертвования через платёжное приложение',y:'У настоящих благотворительных организаций есть свой сайт, и они выдают квитанции. Сборы на помощь пострадавшим, которые просят Cash App, Zelle, подарочные карты или криптовалюту, — частое мошенничество. Жертвуйте через организацию, которую вы уже знаете.'},
 remote:{t:'Хочет, чтобы вы установили приложение для удалённого доступа',y:'Такие приложения, как AnyDesk или TeamViewer, позволяют незнакомцу управлять вашим компьютером и банковскими счетами. Настоящая служба поддержки не связывается с вами неожиданно и не просит об этом.'},
 sext:{t:'Утверждает, что у них есть позорное видео с вами',y:'Такие письма с шантажом рассылают миллионам людей. Почти никогда у них ничего нет. Не отвечайте и не платите.'},
 crypto:{t:'Просит криптовалюту или биткоин-банкомат',y:'Только мошенники просят платить криптовалютой или вносить наличные в биткоин-банкомат. Отправленные деньги уже не вернуть.'},
 gift:{t:'Просит заплатить подарочными картами',y:'Ни одна настоящая компания, банк или госучреждение не принимает оплату подарочными картами. Кто просит номера подарочной карты — мошенник.'},
 secret:{t:'Просит личную информацию',y:'Настоящие банки и компании не спрашивают ваш пароль, PIN-код, номер социального страхования или коды, которые они присылают в сообщениях. Кто просит код, тот пытается войти в ваш аккаунт.'},
 wire:{t:'Просит отправить денежный перевод или наличные',y:'Деньги, отправленные переводом, и наличные, переданные курьеру или отправленные почтой, почти невозможно вернуть. Поэтому мошенники их и просят.'},
 threat:{t:'Вам угрожают',y:'Разговоры об аресте, суде или блокировке счёта нужны, чтобы напугать вас и заставить действовать быстро. Полиция и госорганы не угрожают людям в сообщениях, письмах или по телефону.'},
 delivery:{t:'Говорит, что с посылкой проблема',y:'Поддельные сообщения о доставке — одно из самых частых мошенничеств. Службы доставки не присылают ссылку, чтобы оплатить сбор или исправить адрес. Проверьте отслеживание в приложении или на сайте самой службы доставки.'},
 toll:{t:'Говорит, что у вас неоплаченный проезд по платной дороге',y:'FTC предупреждает, что такие сообщения о платных дорогах почти всегда мошеннические. Проверьте свой аккаунт, набрав сами адрес сайта вашей службы платных дорог.'},
 prize:{t:'Говорит, что вы что-то выиграли',y:'Если вы не участвовали, вы не выиграли. Настоящие призы никогда не требуют заплатить сбор или сообщить банковские данные, чтобы их получить.'},
 family:{t:'Пишет родственник с нового номера или в беде',y:'Мошенники выдают себя за внука или другого родственника, попавшего в беду. Прежде чем что-то отправлять, позвоните этому человеку по номеру, который у вас уже есть, или другому родственнику.'},
 invest:{t:'Обещает лёгкие деньги на инвестициях',y:'Гарантированный или очень высокий доход — признак инвестиционного мошенничества, самого дорогого вида обмана. Настоящие инвестиции никогда не обещают, что вы не можете потерять.'},
 job:{t:'Предлагает лёгкие деньги за простую работу',y:'Предложения работы, на которые вы не откликались, с большой оплатой за лайки видео или оценку товаров, — это мошенничество с заданиями. В конце вас просят заплатить, чтобы «разблокировать» заработок. Никогда не платите, чтобы получить деньги.'},
 recovery:{t:'Предлагает вернуть потерянные деньги',y:'Людей, потерявших деньги из-за мошенников, часто снова находят поддельные службы по «возврату средств». Настоящие ведомства не берут плату за возврат ваших денег.'},
 overpay:{t:'Говорит, что вам переплатили, и просит вернуть деньги',y:'При мошенничестве с переплатой первый платёж потом отменяется, а деньги, которые вы вернули, были вашими. Подождите, пока банк подтвердит любой платёж, прежде чем возвращать деньги.'},
 tech:{t:'Говорит, что ваше устройство заражено или с вас списали деньги',y:'Поддельные предупреждения о вирусах и поддельные счета за продление хотят, чтобы вы позвонили в «поддержку». Microsoft, Apple и магазины не связываются с вами, чтобы чинить ваш компьютер.'},
 p2p:{t:'Просит заплатить через платёжное приложение',y:'Платежи через Zelle, Cash App или Venmo — как наличные, их трудно отменить. Пользуйтесь ими только с людьми, которых хорошо знаете.'},
 fraud:{t:'Это оповещение о «подозрительной операции»',y:'Настоящие банки тоже присылают такие оповещения, поэтому мошенники их копируют. Не пользуйтесь номерами и ссылками из сообщения. Позвоните по номеру на обороте своей карты.'},
 verify:{t:'Просит «подтвердить» или «обновить» аккаунт',y:'Фишинговые сообщения просят подтвердить данные по их ссылке. Лучше откройте приложение компании или наберите адрес её сайта сами.'},
 secrecy:{t:'Просит держать всё в секрете',y:'Мошенники просят ничего не говорить семье или банку, потому что те распознали бы обман. Сначала поговорите с тем, кому доверяете.'},
 relief:{t:'Предлагает деньги от государства или списание долгов',y:'Госорганы не пишут и не звонят, чтобы раздавать пособия, и никогда не берут плату за их получение.'},
 romance:{t:'Есть признаки романтической аферы',y:'Мошенники, которые называют себя военными, врачами или работниками за границей, завоёвывают доверие, избегают видеозвонков, а потом просят деньги на сборы или поездку.'},
 official:{t:'Называет себя полицией, посольством или госорганом',y:'Мошенники выдают себя за полицию, консульства и госорганы и часто говорят, что ваше удостоверение, паспорт или банковский счёт связаны с преступлением. Настоящие чиновники не звонят и не пишут, чтобы требовать деньги или личные данные. Положите трубку и сами найдите номер этого учреждения.'},
 urgent:{t:'Вас торопят',y:'Мошенники торопят вас, чтобы вы не остановились и не проверили. Настоящие компании дают время.'},
 app:{t:'Хочет перенести разговор в другое приложение',y:'Переход в WhatsApp или Telegram уводит вас с площадки, которая могла бы предупредить вас или заблокировать мошенника.'},
 stranger:{t:'Дружелюбное сообщение от незнакомца',y:'Некоторые аферы начинаются с «ошиблись номером» или неожиданного привета, перерастают в дружбу, а потом в предложение инвестировать. Безопаснее всего не отвечать.'},
 generic:{t:'Вас не называют по имени',y:'Сообщения «Уважаемый клиент» рассылают тысячам людей сразу. Компании, с которыми вы работаете, обычно знают ваше имя.'},
 click:{t:'Торопит вас нажать на ссылку',y:'Не нажимайте. Откройте приложение компании или наберите адрес её сайта сами.'},
 call:{t:'Просит позвонить по номеру из сообщения',y:'Мошенники указывают в сообщении свой номер. Найдите номер сами в выписке, на своей карте или на официальном сайте.'},
 ip:{t:'Ссылка — это набор цифр, а не название сайта',y:'Настоящие компании используют название своего сайта, а не адрес из одних цифр. Так скрывают, кто стоит за ссылкой.'},
 puny:{t:'В ссылке замаскированные буквы',y:'В адресе есть особые символы, которые могут выглядеть точно как название настоящего сайта.'},
 atsign:{t:'Ссылка сделана так, чтобы обмануть глаз',y:'В ссылке всё, что стоит перед знаком @, не учитывается. Настоящий сайт — это часть после него.'},
 short:{t:'Ссылка сокращена, поэтому не видно, куда она ведёт',y:'Короткие ссылки скрывают настоящий адрес. Компании почти никогда не присылают их в сообщениях о счетах и платежах.'},
 tld:a=>({t:'У адреса сайта необычное окончание',y:'Окончания вроде .'+a.tld+' дешёвые и популярны у мошенников. Крупные компании и госорганы пользуются привычными адресами, например .com или .gov.'}),
 fakename:a=>({t:'В ссылке с ошибкой написано название компании',y:'Адрес подражает названию '+RN(a.b)+', заменяя буквы или цифры. Это поддельный сайт, сделанный под настоящий.'}),
 lookalike:a=>({t:'Ссылка выдаёт себя за сайт '+RN(a.b),y:'Она использует название '+RN(a.b)+', но на самом деле ведёт на сайт '+a.r+'. Настоящий сайт '+RN(a.b)+': '+a.real+'.'}),
 mismatch:a=>({t:'Сообщение якобы от имени '+RN(a.b)+', но ссылка ведёт в другое место',y:'В сообщении упоминается название '+RN(a.b)+', но ссылка ведёт на '+a.r+', а не на '+a.real+'.'}),
 govlink:a=>({t:'Называет себя госорганом, но ссылка ведёт не на сайт .gov',y:'Сайты правительства США оканчиваются на .gov. Эта ссылка ведёт на '+a.r+'.'}),
 fakesender:a=>({t:'В адресе электронной почты с ошибкой написано название компании',y:'Адрес отправителя подражает названию '+RN(a.b)+', заменяя буквы или цифры.'}),
 lookalikesender:a=>({t:'Это письмо на самом деле не от компании '+RN(a.b),y:'Оно использует название '+RN(a.b)+', но отправлено с адреса '+a.r+'. Письма от имени '+RN(a.b)+' приходят с адреса '+a.real+'.'}),
 freemail:a=>({t:'Называет себя компанией или госорганом, но пишет с бесплатной почты',y:'Отправитель пишет с личного адреса на '+a.r+'. Настоящие компании и госучреждения отправляют письма со своего домена.'}),
 intlcode:a => a.code === '+222'
  ? {t:'Есть номер телефона с кодом страны +222, это Западная Африка', y:'FCC предупреждает о поздних ночных звонках с кодом страны +222. Это международный номер, поэтому обратный звонок может стоить денег. Не перезванивайте на незнакомые номера.'}
  : {t:'Есть номер телефона с кодом региона ' + a.code + ' (' + place(a.code, 'ru', true) + ')', y:'Код региона ' + a.code + ' похож на американский, но это международный номер. FTC предупреждает о мошеннических звонках «в один гудок» с таких кодов, часто из Карибского региона. Обратный звонок может стоить денег. Не перезванивайте на незнакомые номера.'},
 hdrfail: a => ({t: 'Письмо не прошло проверки, которые показывают, кто его на самом деле отправил', y: 'Скрытые данные показывают, что оно не прошло ' + a.which.join(' и ') + '. Эти проверки подтверждают, что письмо действительно пришло с адреса в строке «From» (отправитель). Если проверка не пройдена, часто это значит, что кто-то выдаёт себя за этого отправителя.'}),
 hdrweak: a => ({t: 'Одна проверка отправителя пройдена не полностью', y: 'Скрытые данные показывают слабый результат по ' + a.which.join(' и ') + '. Так бывает и у настоящих писем, поэтому само по себе это лишь небольшой признак.'}),
 hdrreply: a => ({t: 'Ответы уйдут на другой адрес', y: 'Письмо пришло с ' + a.from + ', но если вы ответите, ответ уйдёт на ' + a.reply + '. Мошенники так делают, чтобы ваш ответ попал к ним.'}),
 hdrbrand: a => ({t: 'В имени отправителя указано ' + RN(a.b) + ', но адрес почты другой', y: 'Показано имя ' + RN(a.b) + ', но письмо пришло с ' + a.d + '. Письма от имени ' + RN(a.b) + ' приходят с адреса ' + a.real + '. В строке «From» (отправитель) кто угодно может написать любое имя.'}),
 hdrreturn: a => ({t: 'Недоставленные письма возвращаются на другой адрес', y: 'Копии, которые не удалось доставить, уходят на ' + a.ret + ', а не на ' + a.from + '. Службы рассылок часто так делают, поэтому само по себе это обычно нормально.'}),
 idn: {t:'В названии сайта есть буквы не из английского алфавита', y:'Многие настоящие сайты на других языках пишутся так. Просто убедитесь, что это то название, которое вы ожидаете. Само по себе это небольшой признак.'},
 script: {t:'Это не обычный адрес сайта', y:'Ссылки, которые начинаются с «javascript:» или «data:», не ведут на сайт. Они могут запустить скрытый код или показать выдуманную страницу прямо на экране.'},
 brandpath: a => ({t:'В ссылке упоминается '+RN(a.b)+', но она ведёт на другой сайт', y:'На самом деле эта ссылка ведёт на '+a.r+'. Название '+RN(a.b)+' дальше в ссылке не делает её сайтом этой компании.'}),
 http: {t:'Ссылка незащищённая и похожа на страницу входа или оплаты', y:'Она начинается с http, а не с https. Страницы входа и оплаты обычно используют https. Само по себе это небольшой признак.'},
 odd: {t:'Название сайта очень длинное или выглядит случайным', y:'Мошенники часто используют длинные или беспорядочные названия, которые можно быстро создать. Само по себе это небольшой признак.'}
};
// r9b: Arabic and Haitian Creole sign texts. In Arabic text, web addresses, codes and numbers are wrapped in Unicode
// isolates (LRI ... PDI) so they keep their left-to-right order inside a right-to-left sentence.
const AI = s => '⁦' + s + '⁩';
const AN = b => ({'the IRS':'مصلحة الضرائب الأمريكية (IRS)','Social Security':'الضمان الاجتماعي الأمريكي (Social Security)'})[b] || AI(b);
const AR = {
 safeacct:{t:'يطلب منك نقل أموالك إلى حساب «آمن»',y:'لا يوجد بنك حقيقي أو جهة حكومية أو شرطي يطلب منك نقل أموالك لحمايتها. هذا احتيال دائماً.'},
 ticket:{t:'يقول إن عليك مخالفة مرورية أو غرامة من DMV',y:'تحذّر هيئة التجارة الفيدرالية (FTC) من أن الرسائل عن مخالفات متأخرة أو غرامات DMV أو سحب رخصة القيادة احتيال. المحاكم وDMV لا تطلب الدفع عبر رابط في رسالة. تحقق من DMV أو محكمة ولايتك برقم تعرفه أنت.'},
 upgrade:{t:'يقول إن دفعة متوقفة حتى تغيّر نوع حسابك أو تدفع رسوماً',y:'رسائل مزيفة باسم «تطبيقات الدفع» تقول إن المال محجوز حتى تحوّل إلى حساب تجاري أو تعيد مالاً لمشترٍ. Zelle وVenmo وCash App لا تعمل بهذه الطريقة. افتح التطبيق الحقيقي وتحقق من رصيدك.'},
 buyer:{t:'فيه علامات مشترٍ مزيف',y:'المشترون المزيفون يعرضون أكثر مما طلبت، ولا يستطيعون اللقاء، ويرسلون شخصاً آخر لاستلام الغرض، أو يطلبون رمزاً «للتأكد أنك حقيقي». قابل المشتري شخصياً وخذ نقداً، أو استخدم الدفع داخل الموقع نفسه.'},
 taxref:{t:'يقول إن لك استرداداً ضريبياً ينتظرك',y:'مصلحة الضرائب (IRS) ومكاتب الضرائب في الولايات لا ترسل روابط في رسائل لاستلام استرداد. تحقق من استردادك على '+AI('irs.gov')+' أو موقع ضرائب ولايتك بكتابة العنوان بنفسك.'},
 points:{t:'يقول إن نقاط المكافآت ستنتهي قريباً',y:'الرسائل عن نقاط ستنتهي مع رابط حيلة شائعة لسرقة البيانات. تحقق من نقاطك في تطبيق البنك أو المتجر نفسه.'},
 loan:{t:'يقول إنه تمت الموافقة على قرض لم تطلبه',y:'الموافقة المفاجئة على قرض تنتهي غالباً بطلب «رسوم مقدمة». المقرضون الحقيقيون لا يأخذون رسوماً قبل إعطائك القرض.'},
 utility:{t:'يقول إن الكهرباء أو الماء أو الغاز سيُقطع عنك',y:'شركات الخدمات ترسل إشعاراً مكتوباً أولاً، ولا تطلب الدفع الفوري ببطاقات هدايا أو تطبيق أو رابط. اتصل بالرقم المكتوب على فاتورتك.'},
 medicare:{t:'الرسالة عن Medicare أو أدوات طبية مجانية',y:'برنامج Medicare لا يتصل ولا يرسل رسائل ليسأل عن رقمك أو ليعرض أجهزة أو فحوصاً مجانية. اتصل بنفسك على '+AI('1-800-MEDICARE')+' أو ادخل إلى '+AI('medicare.gov')+'.'},
 boss:{t:'طلب خدمة غريب، ربما من «مدير» أو صديق',y:'ينتحل المحتالون شخصية مدير أو إمام أو صديق «في اجتماع» يحتاج خدمة سريعة، غالباً شراء بطاقات هدايا. اتصل بالشخص على رقم تعرفه وتأكد.'},
 notmine:{t:'يقول إنه تم خصم مبلغ منك مقابل شيء لم تشتره',y:'الفواتير والإيصالات المزيفة تريد أن تخاف وتتصل بـ«خدمة العملاء» الخاصة بهم. تحقق من حسابك في التطبيق أو الموقع الحقيقي بدلاً من ذلك.'},
 qr:{t:'يطلب منك مسح رمز QR',y:'رمز QR رابط مخفي. يضع المحتالون رموزاً مزيفة على عدادات المواقف وفي الرسائل. اكتب عنوان الموقع بنفسك بدلاً من ذلك.'},
 newnum:{t:'من رقم جديد يقول إنه شخص تعرفه',y:'قبل أن ترد أو ترسل أي شيء، تأكد من الشخص على الرقم الذي عندك من قبل.'},
 rental:{t:'صاحب البيت لا يستطيع أن يريك المكان شخصياً',y:'إعلانات الإيجار المزيفة تستخدم صور بيوت حقيقية. «المالك» دائماً مسافر ويطلب عربوناً قبل أن ترى البيت من الداخل. لا تدفع قبل أن تدخل البيت وتتأكد من هو المالك.'},
 pet:{t:'يبيع حيواناً لا يمكنك رؤيته شخصياً',y:'محتالو الحيوانات الأليفة يستخدمون صوراً مسروقة، ثم يضيفون رسوم «شحن» أو «قفص» أو «تأمين». شاهد الحيوان شخصياً أو بمكالمة فيديو قبل أن تدفع أي شيء.'},
 onlypay:{t:'يقبل فقط دفعاً لا يمكن استرجاعه',y:'البائعون الصادقون يقبلون طرق دفع عادية تحمي المشتري. عبارة «Zelle أو Cash App أو بطاقات هدايا فقط» من شخص غريب علامة شائعة على بيع مزيف.'},
 fee:{t:'يطلب رسوماً قبل أن تحصل على شيء',y:'دفع رسوم لاستلام جائزة أو منحة أو قرض أو وظيفة أو استرداد هو الاحتيال نفسه. الأشياء الحقيقية لا تطلب رسوماً لاستلامها.'},
 invoice:{t:'فاتورة أو تجديد اشتراك مفاجئ مع رقم هاتف',y:'الفواتير المزيفة باسم «Norton» أو «Geek Squad» أو «PayPal» أو «Amazon» تريد أن تتصل لاسترداد المال. من يرد سيحاول الدخول إلى جهازك أو بنكك. تحقق من حسابك على الموقع الحقيقي بدلاً من ذلك.'},
 payroll:{t:'يطلب تغيير بيانات الراتب أو الإيداع المباشر',y:'يرسل المجرمون رسائل مزيفة باسم «الموارد البشرية» أو «الرواتب» لسرقة الرواتب. تأكد من قسم الموارد البشرية شخصياً أو برقم تعرفه قبل تغيير أي شيء.'},
 charity:{t:'يطلب تبرعات عبر تطبيق دفع',y:'الجمعيات الخيرية الحقيقية لها موقعها الخاص وتعطي إيصالات. نداءات الكوارث التي تطلب Cash App أو Zelle أو بطاقات هدايا أو عملات رقمية احتيال شائع. تبرع عبر جمعية تعرفها.'},
 remote:{t:'يريد منك تثبيت برنامج تحكم عن بعد',y:'برامج مثل AnyDesk أو TeamViewer تسمح لشخص غريب بالتحكم في جهازك وحساباتك البنكية. فرق الدعم الحقيقية لا تتصل بك فجأة لتطلب ذلك.'},
 sext:{t:'يدّعي أن لديه فيديو محرجاً لك',y:'رسائل الابتزاز هذه تُرسل لملايين الناس، وغالباً لا يوجد عندهم شيء. لا ترد ولا تدفع.'},
 crypto:{t:'يطلب عملات رقمية أو جهاز بيتكوين',y:'المحتالون وحدهم يطلبون الدفع بالعملات الرقمية أو وضع نقود في جهاز بيتكوين. بعد الإرسال يضيع المال.'},
 gift:{t:'يطلب الدفع ببطاقات هدايا',y:'لا توجد شركة أو بنك أو جهة حكومية حقيقية تقبل الدفع ببطاقات الهدايا. من يطلب أرقام بطاقة هدايا محتال.'},
 secret:{t:'يطلب معلومات خاصة',y:'البنوك والشركات الحقيقية لا تطلب كلمة المرور أو الرقم السري أو رقم الضمان الاجتماعي أو الرموز التي ترسلها لك. من يطلب الرمز يحاول الدخول إلى حسابك.'},
 wire:{t:'يطلب تحويل مال أو إرسال نقود',y:'المال المرسل بالحوالة والنقود المسلّمة لمندوب أو المرسلة بالبريد يكاد يكون مستحيلاً استرجاعها. لهذا يطلبها المحتالون.'},
 threat:{t:'يهددك',y:'الكلام عن الاعتقال أو القضايا أو إيقاف حسابك هدفه تخويفك لتتصرف بسرعة. الشرطة والجهات الحكومية لا تهدد الناس برسائل أو مكالمات.'},
 delivery:{t:'يقول إن هناك مشكلة في طرد',y:'رسائل التوصيل المزيفة من أكثر أنواع الاحتيال شيوعاً. شركات الشحن لا ترسل رابطاً لدفع رسوم أو تصحيح العنوان. تتبّع الطرد في تطبيق شركة الشحن أو موقعها.'},
 toll:{t:'يقول إن عليك رسوم طريق غير مدفوعة',y:'تحذّر FTC من أن رسائل رسوم الطرق هذه احتيال في أغلب الأحيان. تحقق من حسابك بكتابة موقع جهة رسوم الطرق بنفسك.'},
 prize:{t:'يقول إنك ربحت شيئاً',y:'إذا لم تشارك، فلم تربح. الجوائز الحقيقية لا تطلب منك أبداً دفع رسوم أو إعطاء بيانات بنكية لاستلامها.'},
 family:{t:'يقول إنه من العائلة برقم جديد أو في ورطة',y:'يتظاهر المحتالون بأنهم حفيد أو قريب في أزمة. اتصل بالشخص على الرقم الذي عندك، أو بقريب آخر، قبل أن ترسل أي شيء.'},
 invest:{t:'يعد بأرباح سهلة من الاستثمار',y:'الأرباح المضمونة أو العالية جداً علامة احتيال الاستثمار، وهو أكثر أنواع الاحتيال تكلفة. الاستثمار الحقيقي لا يعدك أبداً بأنك لن تخسر.'},
 job:{t:'يعرض مالاً سهلاً مقابل عمل بسيط',y:'عروض العمل التي لم تتقدم لها، وتدفع كثيراً مقابل الإعجاب بالفيديوهات أو تقييم المنتجات، احتيال «مهام». في النهاية يطلبون منك دفع مال «لفتح» أرباحك. لا تدفع أبداً لتحصل على مال.'},
 recovery:{t:'يعرض استرجاع مال ضاع منك',y:'من خسروا مالاً في احتيال يستهدفهم كثيراً محتالون جدد باسم خدمات «الاسترداد». الجهات الحقيقية لا تأخذ رسوماً لإعادة أموالك.'},
 overpay:{t:'يقول إنه دفع لك زيادة ويطلب أن تعيد الفرق',y:'في احتيال الدفع الزائد تُرفض الدفعة الأولى لاحقاً، والمال الذي أعدته كان مالك. انتظر حتى يؤكد بنكك أي دفعة قبل أن تعيد شيئاً.'},
 tech:{t:'يقول إن جهازك مصاب أو إنه تم خصم مبلغ منك',y:'تحذيرات الفيروسات المزيفة وفواتير التجديد المزيفة تريد أن تتصل بـ«الدعم». مايكروسوفت وآبل والمتاجر لا تتصل بك لإصلاح جهازك.'},
 p2p:{t:'يطلب الدفع عبر تطبيق دفع',y:'الدفع عبر Zelle أو Cash App أو Venmo مثل النقد، ويصعب التراجع عنه. استخدمها فقط مع أشخاص تعرفهم جيداً.'},
 fraud:{t:'تنبيه عن «عملية مشبوهة»',y:'البنوك الحقيقية ترسل هذه التنبيهات أيضاً، ولهذا يقلدها المحتالون. لا تستخدم أي رقم أو رابط في الرسالة. اتصل بالرقم الموجود خلف بطاقتك.'},
 verify:{t:'يطلب منك «تأكيد» أو «تحديث» حسابك',y:'رسائل التصيد تطلب تأكيد بياناتك عبر رابطها. افتح تطبيق الشركة أو اكتب عنوان موقعها بنفسك بدلاً من ذلك.'},
 secrecy:{t:'يطلب منك إبقاء الأمر سراً',y:'يطلب المحتالون ألا تخبر عائلتك أو بنكك، لأنهم سيكتشفون الاحتيال. تكلم مع شخص تثق به أولاً.'},
 relief:{t:'يعرض مالاً حكومياً أو إعفاءً من الديون',y:'الجهات الحكومية لا ترسل رسائل ولا تتصل لتوزيع منح، ولا تأخذ أبداً رسوماً مقابل استلامها.'},
 romance:{t:'فيه علامات احتيال عاطفي',y:'يتظاهر المحتالون بأنهم جنود أو أطباء أو عمال في الخارج، يكسبون ثقتك ويتجنبون مكالمات الفيديو، ثم يحتاجون مالاً لرسوم أو سفر.'},
 official:{t:'يدّعي أنه الشرطة أو سفارة أو جهة حكومية',y:'ينتحل المحتالون صفة الشرطة والقنصليات والجهات الحكومية، ويقولون غالباً إن هويتك أو جوازك أو حسابك البنكي مرتبط بجريمة. الموظفون الحقيقيون لا يتصلون أو يرسلون رسائل لطلب المال أو البيانات الشخصية. أغلق الخط وابحث عن رقم الجهة بنفسك.'},
 urgent:{t:'يستعجلك',y:'يستعجلك المحتالون حتى لا تتوقف وتتحقق. الشركات الحقيقية تعطيك وقتاً.'},
 app:{t:'يريد نقل المحادثة إلى تطبيق آخر',y:'الانتقال إلى واتساب أو تيليجرام يبعدك عن المنصة التي كانت ستحذرك أو تحظر المحتال.'},
 stranger:{t:'رسالة ودية من شخص غريب',y:'بعض الاحتيالات تبدأ بـ«رقم خطأ» أو تحية مفاجئة، تتحول إلى صداقة، ثم إلى عرض استثمار. الأسلم ألا ترد.'},
 generic:{t:'لا يذكر اسمك',y:'رسائل «عزيزي العميل» تُرسل لآلاف الناس في وقت واحد. الشركات التي تتعامل معها تعرف اسمك عادة.'},
 click:{t:'يدفعك للضغط على رابط',y:'لا تضغط. افتح تطبيق الشركة أو اكتب عنوان موقعها بنفسك.'},
 call:{t:'يطلب منك الاتصال برقم موجود في الرسالة',y:'يضع المحتالون رقمهم في الرسالة. ابحث عن الرقم بنفسك في كشف الحساب أو على بطاقتك أو في الموقع الرسمي.'},
 ip:{t:'الرابط مجموعة أرقام، وليس اسم موقع',y:'الشركات الحقيقية تستخدم اسم موقعها، لا عنواناً من الأرقام فقط. هذا يخفي من يقف وراء الرابط.'},
 puny:{t:'الرابط فيه حروف متنكرة',y:'عنوان الموقع فيه رموز خاصة قد تبدو تماماً مثل اسم موقع حقيقي.'},
 atsign:{t:'الرابط مصنوع لخداع العين',y:'كل ما قبل علامة @ في الرابط يتم تجاهله. الموقع الحقيقي هو الجزء الذي بعدها.'},
 short:{t:'الرابط مختصر، فلا ترى إلى أين يذهب',y:'الروابط المختصرة تخفي العنوان الحقيقي. نادراً ما ترسلها الشركات في رسائل عن الحسابات أو الدفع.'},
 tld:a=>({t:'عنوان الموقع له نهاية غير معتادة',y:'نهايات مثل '+AI('.'+a.tld)+' رخيصة ومنتشرة بين المحتالين. الشركات الكبيرة والجهات الحكومية تستخدم عناوين تعرفها، مثل '+AI('.com')+' أو '+AI('.gov')+'.'}),
 fakename:a=>({t:'الرابط يكتب اسم شركة بشكل خاطئ',y:'العنوان يقلد اسم '+AN(a.b)+' بتبديل حروف أو أرقام. هذا موقع مزيف مصنوع ليبدو حقيقياً.'}),
 lookalike:a=>({t:'الرابط يتظاهر بأنه موقع '+AN(a.b),y:'يستخدم اسم '+AN(a.b)+' لكن الموقع في الحقيقة هو '+AI(a.r)+'. الموقع الحقيقي لـ'+AN(a.b)+' هو '+AI(a.real)+'.'}),
 mismatch:a=>({t:'يقول إنه من '+AN(a.b)+'، لكن الرابط يذهب إلى مكان آخر',y:'الرسالة تذكر '+AN(a.b)+' لكن الرابط يذهب إلى '+AI(a.r)+'، وليس إلى '+AI(a.real)+'.'}),
 govlink:a=>({t:'يقول إنه من جهة حكومية، لكن الرابط ليس موقع '+AI('.gov'),y:'مواقع الحكومة الأمريكية تنتهي بـ'+AI('.gov')+'. هذا الرابط يذهب إلى '+AI(a.r)+'.'}),
 fakesender:a=>({t:'عنوان البريد يكتب اسم شركة بشكل خاطئ',y:'عنوان المرسل يقلد اسم '+AN(a.b)+' بتبديل حروف أو أرقام.'}),
 lookalikesender:a=>({t:'هذا البريد ليس فعلاً من '+AN(a.b),y:'يستخدم اسم '+AN(a.b)+' لكنه أُرسل من '+AI(a.r)+'. '+AN(a.b)+' يرسل البريد من '+AI(a.real)+'.'}),
 freemail:a=>({t:'يدّعي أنه شركة أو جهة حكومية لكنه يستخدم بريداً مجانياً',y:'المرسل عنوان شخصي على '+AI(a.r)+'. الشركات والجهات الحكومية الحقيقية ترسل البريد من نطاقها الخاص.'}),
 intlcode:a => a.code === '+222'
  ? {t:'فيه رقم هاتف بمفتاح الدولة '+AI('+222')+'، وهو في غرب أفريقيا', y:'تحذّر لجنة الاتصالات الفيدرالية (FCC) من مكالمات في آخر الليل بمفتاح الدولة '+AI('+222')+'. هذا رقم دولي، والاتصال به قد يكلفك مالاً. لا تعاود الاتصال بأرقام لا تعرفها.'}
  : {t:'فيه رقم هاتف بمفتاح منطقة '+AI(a.code)+' ('+place(a.code, 'ar', true)+')', y:'مفتاح المنطقة '+AI(a.code)+' يبدو كرقم أمريكي، لكنه رقم دولي. تحذّر FTC من مكالمات «الرنة الواحدة» الاحتيالية من هذه المفاتيح، وكثير منها من منطقة الكاريبي. الاتصال به قد يكلفك مالاً. لا تعاود الاتصال بأرقام لا تعرفها.'},
 hdrfail: a => ({t:'البريد فشل في الفحوص التي تبيّن من أرسله فعلاً', y:'البيانات المخفية تُظهر أنه فشل في '+a.which.map(AI).join(' و')+'. هذه الفحوص تؤكد أن البريد جاء فعلاً من العنوان المكتوب في سطر «From» (المرسل). الفشل يعني غالباً أن شخصاً ينتحل صفة هذا المرسل.'}),
 hdrweak: a => ({t:'أحد فحوص المرسل لم ينجح تماماً', y:'البيانات المخفية تُظهر نتيجة ضعيفة في '+a.which.map(AI).join(' و')+'. هذا يحدث أيضاً لرسائل حقيقية، فهو وحده علامة صغيرة.'}),
 hdrreply: a => ({t:'الردود ستذهب إلى عنوان مختلف', y:'جاء البريد من '+AI(a.from)+'، لكن إذا رددت سيذهب ردك إلى '+AI(a.reply)+'. يفعل المحتالون ذلك ليصل ردك إليهم.'}),
 hdrbrand: a => ({t:'اسم المرسل يقول '+AN(a.b)+'، لكن عنوان البريد مختلف', y:'الاسم الظاهر هو '+AN(a.b)+'، لكن البريد جاء من '+AI(a.d)+'. '+AN(a.b)+' يرسل البريد من '+AI(a.real)+'. أي شخص يستطيع كتابة أي اسم في سطر «From» (المرسل).'}),
 hdrreturn: a => ({t:'الرسائل التي لم تصل تعود إلى عنوان مختلف', y:'النسخ التي لم تصل تذهب إلى '+AI(a.ret)+'، وليس إلى '+AI(a.from)+'. خدمات البريد الجماعي تفعل ذلك كثيراً، فهو وحده غالباً لا بأس به.'}),
 idn: {t:'اسم الموقع فيه حروف ليست من الأبجدية الإنجليزية', y:'كثير من المواقع الحقيقية بلغات أخرى تُكتب هكذا. فقط تأكد أن هذا هو الاسم الذي تتوقعه. وحده علامة صغيرة.'},
 script: {t:'هذا ليس عنوان موقع عادياً', y:'الروابط التي تبدأ بـ«javascript:» أو «data:» لا تذهب إلى موقع. قد تشغّل كوداً مخفياً أو تعرض صفحة مزيفة على شاشتك مباشرة.'},
 brandpath: a => ({t:'الرابط يذكر '+AN(a.b)+'، لكنه يذهب إلى موقع آخر', y:'هذا الرابط يذهب في الحقيقة إلى '+AI(a.r)+'. وجود اسم '+AN(a.b)+' في باقي الرابط لا يجعله موقع تلك الشركة.'}),
 http: {t:'الرابط غير آمن ويبدو كصفحة دخول أو دفع', y:'يبدأ بـ'+AI('http')+' وليس '+AI('https')+'. صفحات الدخول والدفع تستخدم عادة '+AI('https')+'. وحده علامة صغيرة.'},
 odd: {t:'اسم الموقع طويل جداً أو يبدو عشوائياً', y:'كثيراً ما يستخدم المحتالون أسماء طويلة أو عشوائية يمكن إنشاؤها بسرعة. وحده علامة صغيرة.'}
};
const HN = b => ({'the IRS':'IRS (biwo taks Ozetazini)','Social Security':'Sekirite Sosyal (Social Security)'})[b] || b;
const HT = {
 safeacct:{t:'Li mande w deplase lajan w nan yon kont “an sekirite”',y:'Pa gen okenn vrè bank, biwo gouvènman oswa polisye ki mande w deplase lajan w pou pwoteje l. Se toujou yon eskwokri.'},
 ticket:{t:'Li di ou dwe yon kontravansyon oswa yon amann DMV',y:'FTC avèti mesaj sou kontravansyon an reta, amann DMV oswa lisans sispann se eskwokri. Tribinal ak DMV pa mande w peye pa yon lyen nan mesaj. Tcheke ak DMV oswa tribinal eta w la nan yon nimewo ou deja konnen.'},
 upgrade:{t:'Li di yon peman bloke jiskaske ou chanje kont ou oswa peye yon frè',y:'Fo imèl “aplikasyon peman” di lajan an bloke jiskaske ou pase nan yon kont biznis oswa ou ranbouse yon achtè. Zelle, Venmo ak Cash App pa mache konsa. Tcheke balans ou nan vrè aplikasyon an.'},
 buyer:{t:'Li gen siy yon fo achtè',y:'Fo achtè ofri plis pase sa ou mande, yo pa ka rankontre w, yo voye yon lòt moun vin pran bagay la, oswa yo mande yon kòd pou “pwouve ou se yon vrè moun”. Rankontre an pèsòn epi pran lajan kach, oswa sèvi ak peman sou sit la menm.'},
 taxref:{t:'Li di gen yon ranbousman taks k ap tann ou',y:'IRS ak biwo taks eta yo pa voye lyen nan mesaj pou w resevwa yon ranbousman. Tcheke ranbousman w sou irs.gov oswa sou sit taks eta w la, ou menm tape adrès la.'},
 points:{t:'Li di pwen rekonpans ou yo pral ekspire',y:'Mesaj sou pwen k ap ekspire ak yon lyen se yon ke trik pou vòlè enfòmasyon. Tcheke pwen ou yo nan aplikasyon bank ou oswa magazen an menm.'},
 loan:{t:'Li di yo apwouve yon prè ou pa t mande',y:'Yon prè apwouve san ou pa t mande souvan fini ak yon “frè davans”. Vrè moun ki prete lajan pa mande frè anvan yo ba w prè a.'},
 utility:{t:'Li di yo pral koupe kouran, dlo oswa gaz ou',y:'Konpayi sèvis yo voye yon avi alekri anvan, epi yo pa mande peman touswit ak kat kado, aplikasyon oswa lyen. Rele nimewo ki sou bòdwo w la.'},
 medicare:{t:'Se sou Medicare oswa bagay medikal gratis',y:'Medicare pa rele, pa voye tèks ni imèl pou mande nimewo w oswa pou ofri w aparèy oswa tès gratis. Ou menm rele 1-800-MEDICARE oswa ale sou medicare.gov.'},
 boss:{t:'Se yon demann sèvis ki dwòl, petèt nan men yon “bòs” oswa yon zanmi',y:'Eskwo yo fè tankou yon bòs, yon pastè oswa yon zanmi ki “nan reyinyon” epi ki bezwen yon ti sèvis vit, souvan achte kat kado. Rele moun nan nan yon nimewo ou konnen pou w verifye.'},
 notmine:{t:'Li di yo debite w pou yon bagay ou pa t achte',y:'Fo fakti ak fo resi vle fè w pè pou w rele “sèvis kliyan” pa yo. Pito tcheke kont ou nan vrè aplikasyon an oswa sou vrè sit la.'},
 qr:{t:'Li mande w eskane yon kòd QR',y:'Yon kòd QR se yon lyen kache. Eskwo yo mete fo kòd sou pakmèt ak nan mesaj. Pito ou menm tape adrès sit la.'},
 newnum:{t:'Li soti nan yon nouvo nimewo epi li di se yon moun ou konnen',y:'Anvan ou reponn oswa voye anyen, verifye ak moun nan nan nimewo ou te genyen deja a.'},
 rental:{t:'Mèt kay la pa ka montre w kay la an pèsòn',y:'Fo anons lokasyon sèvi ak foto vrè kay. “Mèt kay la” toujou lwen epi li mande yon depo anvan ou wè anndan kay la. Pa peye anyen anvan ou antre anndan epi verifye kiyès ki mèt li.'},
 pet:{t:'Li vann yon bèt ou pa ka wè an pèsòn',y:'Eskwo ti chen yo sèvi ak foto yo vòlè, epi yo ajoute frè “transpò”, “kaj” oswa “asirans”. Gade bèt la an pèsòn oswa nan yon apèl videyo anvan ou peye anyen.'},
 onlypay:{t:'Li aksepte sèlman peman ou pa ka anile',y:'Vandè onèt aksepte peman nòmal ki pwoteje achtè a. “Zelle, Cash App oswa kat kado sèlman” nan men yon moun ou pa konnen se yon siy fo vant.'},
 fee:{t:'Li mande yon frè anvan ou resevwa yon bagay',y:'Peye yon frè pou resevwa yon pri, yon sibvansyon, yon prè, yon travay oswa yon ranbousman se eskwokri a menm. Vrè bagay pa janm mande frè pou w resevwa yo.'},
 invoice:{t:'Se yon fakti oswa yon renouvèlman ou pa t atann ak yon nimewo telefòn',y:'Fo fakti “Norton”, “Geek Squad”, “PayPal” oswa “Amazon” vle pou w rele pou yon ranbousman. Moun ki reponn nan ap eseye antre nan òdinatè w oswa nan bank ou. Pito tcheke kont ou sou vrè sit la.'},
 payroll:{t:'Li mande w chanje enfòmasyon pou salè w oswa depo dirèk',y:'Kriminèl voye fo imèl “resous imen” oswa “pewòl” pou vòlè salè. Verifye ak resous imen an pèsòn oswa nan yon nimewo ou konnen anvan ou chanje anyen.'},
 charity:{t:'Li mande don pa yon aplikasyon peman',y:'Vrè òganizasyon charitab gen pwòp sit pa yo epi yo bay resi. Apèl pou katastwòf ki mande Cash App, Zelle, kat kado oswa kripto se yon eskwokri komen. Bay don nan yon òganizasyon ou deja konnen.'},
 remote:{t:'Li vle ou enstale yon aplikasyon pou kontwole aparèy ou a distans',y:'Aplikasyon tankou AnyDesk oswa TeamViewer kite yon etranje kontwole òdinatè w ak kont bank ou. Vrè sèvis sipò pa kontakte w konsa pou mande sa.'},
 sext:{t:'Li di yo gen yon videyo ki ka fè w wont',y:'Imèl chantaj sa yo ale bay plizyè milyon moun. Prèske toujou yo pa gen anyen. Pa reponn epi pa peye.'},
 crypto:{t:'Li mande kripto oswa yon machin Bitcoin',y:'Se sèlman eskwo ki mande w peye ak kripto oswa mete lajan kach nan yon machin Bitcoin. Yon fwa ou voye l, li pèdi.'},
 gift:{t:'Li mande w peye ak kat kado',y:'Pa gen okenn vrè biznis, bank oswa biwo gouvènman ki aksepte peman ak kat kado. Nenpòt moun ki mande nimewo kat kado se yon eskwo.'},
 secret:{t:'Li mande enfòmasyon prive',y:'Vrè bank ak konpayi pa mande modpas ou, PIN ou, nimewo Sekirite Sosyal ou oswa kòd yo voye ba ou. Moun ki mande kòd la ap eseye antre nan kont ou.'},
 wire:{t:'Li mande w fè yon transfè lajan oswa voye lajan kach',y:'Lajan ou transfere ak lajan kach ou bay yon kourye oswa voye pa lapòs prèske enposib pou jwenn tounen. Se pou sa eskwo yo mande l.'},
 threat:{t:'Li menase w',y:'Pale sou arestasyon, pwosè oswa fèmen kont ou se pou fè w pè pou w aji vit. Polis ak biwo gouvènman pa menase moun pa tèks, imèl oswa telefòn.'},
 delivery:{t:'Li di gen yon pwoblèm ak yon pake',y:'Fo mesaj livrezon se youn nan eskwokri ki pi komen. Konpayi livrezon pa voye lyen pou w peye yon frè oswa korije adrès ou. Swiv pake a nan aplikasyon oswa sit konpayi livrezon an menm.'},
 toll:{t:'Li di ou dwe yon peyaj wout',y:'FTC avèti mesaj peyaj sa yo prèske toujou se eskwokri. Tcheke kont peyaj ou, ou menm tape sit ajans peyaj ou a.'},
 prize:{t:'Li di ou genyen yon bagay',y:'Si ou pa t patisipe, ou pa genyen. Vrè pri pa janm mande w peye yon frè oswa bay enfòmasyon bank pou w resevwa l.'},
 family:{t:'Li di se yon fanmi ak yon nouvo nimewo oswa ki nan pwoblèm',y:'Eskwo yo fè tankou se yon pitit pitit oswa yon lòt fanmi ki nan pwoblèm. Rele moun nan nan nimewo ou genyen deja a, oswa yon lòt fanmi, anvan ou voye anyen.'},
 invest:{t:'Li pwomèt lajan fasil nan envestisman',y:'Pwofi garanti oswa pwofi ki twò wo se siy eskwokri envestisman, kalite ki koute pi chè a. Vrè envestisman pa janm pwomèt ou p ap pèdi.'},
 job:{t:'Li ofri lajan fasil pou yon travay senp',y:'Òf travay ou pa t aplike pou yo, ki peye anpil pou like videyo oswa bay nòt pwodwi, se eskwokri “tach”. Nan fen yo mande w peye pou “debloke” lajan ou fè. Pa janm peye pou resevwa lajan.'},
 recovery:{t:'Li ofri jwenn lajan ou te pèdi tounen',y:'Moun ki te pèdi lajan nan yon eskwokri souvan vin sib fo sèvis “rekiperasyon”. Vrè ajans pa mande frè pou yo remèt ou lajan w.'},
 overpay:{t:'Li di yo peye w twòp epi ou dwe voye diferans lan tounen',y:'Nan eskwokri sa a, premye peman an anile apre, e lajan ou te voye tounen an se pa w li te ye. Tann bank ou konfime nenpòt peman anvan ou voye anyen tounen.'},
 tech:{t:'Li di aparèy ou gen viris oswa yo debite w',y:'Fo avètisman viris ak fo fakti renouvèlman vle pou w rele “sipò”. Microsoft, Apple ak magazen pa kontakte w pou ranje òdinatè w.'},
 p2p:{t:'Li mande w peye pa yon aplikasyon peman',y:'Peman pa Zelle, Cash App oswa Venmo se tankou lajan kach, li difisil pou anile. Sèvi ak yo sèlman ak moun ou byen konnen.'},
 fraud:{t:'Se yon alèt “aktivite sispèk”',y:'Vrè bank voye alèt sa yo tou, se pou sa eskwo yo kopye yo. Pa sèvi ak okenn nimewo oswa lyen ki nan mesaj la. Rele nimewo ki dèyè kat ou.'},
 verify:{t:'Li mande w “verifye” oswa “mete ajou” kont ou',y:'Mesaj pou vòlè enfòmasyon mande w konfime done ou pa lyen pa yo. Pito louvri aplikasyon konpayi an oswa ou menm tape adrès sit li.'},
 secrecy:{t:'Li mande w kenbe sa an sekrè',y:'Eskwo yo di w pa di fanmi w ni bank ou anyen, paske yo ta wè se yon eskwokri. Pale ak yon moun ou fè konfyans anvan.'},
 relief:{t:'Li ofri lajan gouvènman oswa èd pou dèt',y:'Biwo gouvènman pa voye tèks ni rele pou bay sibvansyon, epi yo pa janm mande frè pou w resevwa youn.'},
 romance:{t:'Li gen siy yon eskwokri damou',y:'Eskwo ki fè tankou yo se sòlda, doktè oswa travayè lòt bò dlo genyen konfyans ou, evite apèl videyo, epi apre sa yo bezwen lajan pou frè oswa vwayaj.'},
 official:{t:'Li di se polis, yon anbasad oswa yon biwo gouvènman',y:'Eskwo yo fè tankou se polis, konsila ak biwo gouvènman, epi souvan yo di kat idantite w, paspò w oswa kont bank ou mele nan yon krim. Vrè ofisyèl pa rele ni ekri pou mande lajan oswa enfòmasyon pèsonèl. Rakwoche epi ou menm chèche nimewo biwo a.'},
 urgent:{t:'Li prese w',y:'Eskwo yo prese w pou w pa kanpe tcheke. Vrè konpayi ba w tan.'},
 app:{t:'Li vle mennen konvèsasyon an nan yon lòt aplikasyon',y:'Ale sou WhatsApp oswa Telegram retire w sou platfòm ki ta ka avèti w oswa bloke eskwo a.'},
 stranger:{t:'Se yon mesaj janti nan men yon etranje',y:'Gen eskwokri ki kòmanse ak yon “move nimewo” oswa yon bonjou sanzatann, ki vin tounen amitye, epi apre sa yon pwopozisyon envestisman. Pi bon bagay se pa reponn.'},
 generic:{t:'Li pa sèvi ak non w',y:'Mesaj “Chè kliyan” yo ale bay plizyè milye moun an menm tan. Konpayi ou fè biznis avè yo konn non w nòmalman.'},
 click:{t:'Li pouse w peze yon lyen',y:'Pa peze. Louvri aplikasyon konpayi an oswa ou menm tape adrès sit li.'},
 call:{t:'Li mande w rele yon nimewo ki nan mesaj la',y:'Eskwo yo mete pwòp nimewo pa yo nan mesaj la. Chèche nimewo a ou menm sou yon relve, sou kat ou oswa sou sit ofisyèl la.'},
 ip:{t:'Lyen an se yon pakèt chif, se pa non yon sit',y:'Vrè konpayi sèvi ak non sit yo, pa ak yon adrès ki fèt ak chif sèlman. Sa kache kiyès ki dèyè lyen an.'},
 puny:{t:'Lyen an gen lèt ki degize',y:'Adrès sit la gen karaktè espesyal ki ka sanble egzakteman ak non yon vrè sit.'},
 atsign:{t:'Lyen an fèt pou twonpe je w',y:'Nan yon lyen, tout sa ki anvan siy @ la pa konte. Vrè sit la se pati ki apre l la.'},
 short:{t:'Lyen an kout, kidonk ou pa ka wè kote l ale',y:'Lyen kout kache vrè adrès la. Konpayi raman voye yo nan mesaj sou kont oswa peman.'},
 tld:a=>({t:'Adrès sit la gen yon fen ki pa nòmal',y:'Fen tankou .'+a.tld+' pa koute chè e eskwo yo renmen yo. Gwo konpayi ak biwo gouvènman sèvi ak adrès ou ta rekonèt, tankou .com oswa .gov.'}),
 fakename:a=>({t:'Lyen an ekri non yon konpayi mal',y:'Adrès la imite '+HN(a.b)+' ak lèt oswa chif yo chanje. Se yon fo sit yo fè pou l sanble vre.'}),
 lookalike:a=>({t:'Lyen an fè kòmsi se sit '+HN(a.b),y:'Li sèvi ak non '+HN(a.b)+' men vrè sit la se '+a.r+'. Vrè sit '+HN(a.b)+' se '+a.real+'.'}),
 mismatch:a=>({t:'Li di li soti nan '+HN(a.b)+', men lyen an ale yon lòt kote',y:'Mesaj la nonmen '+HN(a.b)+' men lyen an ale sou '+a.r+', pa sou '+a.real+'.'}),
 govlink:a=>({t:'Li di li soti nan yon biwo gouvènman, men lyen an pa yon sit .gov',y:'Sit gouvènman Ozetazini fini ak .gov. Lyen sa a ale sou '+a.r+'.'}),
 fakesender:a=>({t:'Adrès imèl la ekri non yon konpayi mal',y:'Adrès moun ki voye l la imite '+HN(a.b)+' ak lèt oswa chif yo chanje.'}),
 lookalikesender:a=>({t:'Imèl sa a pa vrèman soti nan '+HN(a.b),y:'Li sèvi ak non '+HN(a.b)+' men yo voye l soti nan '+a.r+'. '+HN(a.b)+' voye imèl soti nan '+a.real+'.'}),
 freemail:a=>({t:'Li di se yon konpayi oswa yon biwo gouvènman, men li sèvi ak yon imèl gratis',y:'Moun ki voye l la gen yon adrès pèsonèl '+a.r+'. Vrè konpayi ak biwo gouvènman voye imèl soti nan pwòp domèn pa yo.'}),
 intlcode:a => a.code === '+222'
  ? {t:'Li gen yon nimewo telefòn ak kòd peyi +222, ki nan Lafrik de Lwès', y:'FCC avèti sou apèl ta nan nwit ak kòd peyi +222. Se yon nimewo entènasyonal, kidonk si w rele l tounen sa ka koute w lajan. Pa rele nimewo ou pa konnen tounen.'}
  : {t:'Li gen yon nimewo telefòn ak kòd zòn ' + a.code + ' (' + place(a.code, 'ht', true) + ')', y:'Kòd zòn ' + a.code + ' sanble ak yon nimewo Ozetazini, men se yon nimewo entènasyonal. FTC avèti sou eskwokri “yon sèl kout sonnen” ki soti nan kòd sa yo, souvan nan Karayib la. Si w rele l tounen sa ka koute w lajan. Pa rele nimewo ou pa konnen tounen.'},
 hdrfail: a => ({t: 'Imèl la pa pase tès ki montre kiyès ki vrèman voye l', y: 'Done kache yo montre li pa pase ' + a.which.join(' ak ') + '. Tès sa yo konfime imèl la vrèman soti nan adrès ki nan liy “From” (moun ki voye l) la. Lè li pa pase, souvan sa vle di yon moun ap fè kòmsi se moun sa a.'}),
 hdrweak: a => ({t: 'Youn nan tès moun ki voye l la pa pase nèt', y: 'Done kache yo montre yon rezilta fèb pou ' + a.which.join(' ak ') + '. Sa rive vrè imèl tou, kidonk pou kont li se yon ti siy sèlman.'}),
 hdrreply: a => ({t: 'Repons yo ap ale nan yon lòt adrès', y: 'Imèl la soti nan ' + a.from + ', men si ou reponn, repons ou ap ale nan ' + a.reply + '. Eskwo yo fè sa pou repons ou rive jwenn yo.'}),
 hdrbrand: a => ({t: 'Non moun ki voye l la di ' + HN(a.b) + ', men adrès imèl la diferan', y: 'Non ki parèt la se ' + HN(a.b) + ', men imèl la soti nan ' + a.d + '. ' + HN(a.b) + ' voye imèl soti nan ' + a.real + '. Nenpòt moun ka ekri nenpòt non nan liy “From” (moun ki voye l) la.'}),
 hdrreturn: a => ({t: 'Imèl ki pa rive yo retounen nan yon lòt adrès', y: 'Kopi ki pa rive yo ale nan ' + a.ret + ', pa nan ' + a.from + '. Sèvis imèl an mas fè sa souvan, kidonk pou kont li sa nòmal anjeneral.'}),
 idn: {t:'Non sit la gen lèt ki pa nan alfabè anglè a', y:'Anpil vrè sit nan lòt lang ekri konsa. Jis asire w se non ou t ap tann nan. Pou kont li se yon ti siy.'},
 script: {t:'Sa a se pa yon adrès sit nòmal', y:'Lyen ki kòmanse ak “javascript:” oswa “data:” pa mennen sou yon sit. Yo ka fè yon kòd kache mache oswa montre yon fo paj dirèkteman sou ekran w.'},
 brandpath: a => ({t:'Lyen an nonmen '+HN(a.b)+', men li ale sou yon lòt sit', y:'An reyalite lyen sa a ale sou '+a.r+'. Non '+HN(a.b)+' pi lwen nan lyen an pa fè l tounen sit konpayi sa a.'}),
 http: {t:'Lyen an pa an sekirite epi li sanble yon paj pou konekte oswa peye', y:'Li kòmanse ak http, pa https. Paj pou konekte ak peye sèvi ak https nòmalman. Pou kont li se yon ti siy.'},
 odd: {t:'Non sit la twò long oswa li sanble o aza', y:'Eskwo yo souvan sèvi ak non long oswa an dezòd yo ka kreye vit. Pou kont li se yon ti siy.'}
};
// r10b: Hindi and French sign texts, keyed like the others
const HIN = b => ({'the IRS':'IRS (अमेरिका का टैक्स विभाग)','Social Security':'सोशल सिक्योरिटी (Social Security)'})[b] || b;
const HI = {
 safeacct:{t:'यह आपसे पैसे किसी “सुरक्षित” खाते में डालने को कहता है',y:'कोई असली बैंक, सरकारी दफ़्तर या पुलिस अधिकारी कभी आपके पैसे बचाने के लिए उन्हें दूसरे खाते में डालने को नहीं कहता। यह हमेशा धोखा होता है।'},
 ticket:{t:'यह कहता है कि आप पर ट्रैफ़िक चालान या DMV जुर्माना बाकी है',y:'FTC चेतावनी देता है कि बकाया चालान, DMV जुर्माने या लाइसेंस निलंबन वाले मैसेज धोखा हैं। अदालतें और DMV मैसेज के लिंक से भुगतान नहीं माँगते। अपने राज्य के DMV या अदालत से उस नंबर पर पूछें जो आपको पहले से पता है।'},
 upgrade:{t:'यह कहता है कि भुगतान तब तक अटका है जब तक आप खाता अपग्रेड न करें या शुल्क न दें',y:'नकली “पेमेंट ऐप” ईमेल कहते हैं कि पैसा तब तक रुका है जब तक आप बिज़नेस खाते में न बदलें या खरीदार को पैसे वापस न करें। Zelle, Venmo और Cash App ऐसे काम नहीं करते। असली ऐप में अपना बैलेंस देखें।'},
 buyer:{t:'इसमें नकली खरीदार के लक्षण हैं',y:'नकली खरीदार माँगी कीमत से ज़्यादा देते हैं, आमने-सामने नहीं मिल सकते, सामान लेने किसी और को भेजते हैं, या “आप असली हैं यह साबित करने” के लिए कोड माँगते हैं। आमने-सामने मिलें और नकद लें, या साइट का अपना भुगतान तरीका इस्तेमाल करें।'},
 taxref:{t:'यह कहता है कि आपका टैक्स रिफ़ंड इंतज़ार कर रहा है',y:'IRS और राज्य के टैक्स दफ़्तर रिफ़ंड लेने के लिए मैसेज या ईमेल में लिंक नहीं भेजते। irs.gov या अपने राज्य की टैक्स साइट खुद टाइप करके अपना रिफ़ंड देखें।'},
 points:{t:'यह कहता है कि आपके रिवॉर्ड पॉइंट्स खत्म होने वाले हैं',y:'खत्म होते पॉइंट्स वाले लिंक के मैसेज एक आम फ़िशिंग चाल है। अपने बैंक या दुकान के अपने ऐप में पॉइंट्स देखें।'},
 loan:{t:'यह कहता है कि आपका लोन मंज़ूर हो गया, जबकि आपने आवेदन नहीं किया',y:'अचानक लोन मंज़ूरी के पीछे अक्सर “पहले फ़ीस” की माँग होती है। असली लोन देने वाले लोन देने से पहले फ़ीस नहीं लेते।'},
 utility:{t:'यह कहता है कि आपकी बिजली, पानी या गैस काट दी जाएगी',y:'बिजली-पानी की कंपनियाँ पहले लिखित नोटिस भेजती हैं और गिफ़्ट कार्ड, ऐप या लिंक से तुरंत भुगतान नहीं माँगतीं। अपने बिल पर छपे नंबर पर कॉल करें।'},
 medicare:{t:'यह Medicare या मुफ़्त मेडिकल सामान के बारे में है',y:'Medicare आपका नंबर माँगने या मुफ़्त सामान या टेस्ट देने के लिए कॉल, मैसेज या ईमेल नहीं करता। 1-800-MEDICARE पर कॉल करें या medicare.gov खुद खोलें।'},
 boss:{t:'यह किसी “बॉस” या दोस्त की अजीब मदद की माँग है',y:'धोखेबाज़ बॉस, पंडित-पुजारी या दोस्त बनकर कहते हैं कि वे “मीटिंग में हैं” और जल्दी एक काम चाहिए, अक्सर गिफ़्ट कार्ड। उनके जाने-पहचाने नंबर पर कॉल करके पूछें।'},
 notmine:{t:'यह कहता है कि आपसे किसी ऐसी चीज़ के पैसे लिए गए जो आपने नहीं खरीदी',y:'नकली बिल और रसीदें चाहती हैं कि आप घबराकर उनके “सपोर्ट” नंबर पर कॉल करें। इसके बजाय असली ऐप या वेबसाइट में अपना खाता देखें।'},
 qr:{t:'यह आपसे QR कोड स्कैन करने को कहता है',y:'QR कोड एक छिपा हुआ लिंक है। धोखेबाज़ पार्किंग मीटर और मैसेज में नकली QR कोड लगाते हैं। इसके बजाय वेबसाइट खुद टाइप करें।'},
 newnum:{t:'यह किसी नए नंबर से है और कहता है कि यह कोई जान-पहचान वाला है',y:'जवाब देने या कुछ भेजने से पहले, उस व्यक्ति से उस नंबर पर पूछें जो आपके पास पहले से है।'},
 rental:{t:'मकान मालिक घर आमने-सामने नहीं दिखा सकता',y:'किराये के नकली विज्ञापन असली घर की फ़ोटो इस्तेमाल करते हैं। “मालिक” हमेशा बाहर होता है और अंदर देखने से पहले डिपॉज़िट माँगता है। अंदर जाकर देखने और असली मालिक की जाँच करने के बाद ही पैसे दें।'},
 pet:{t:'यह ऐसा पालतू जानवर बेचता है जिसे आप खुद नहीं देख सकते',y:'पिल्लों वाले धोखे चुराई गई फ़ोटो इस्तेमाल करते हैं, फिर “शिपिंग”, “पिंजरे” या “बीमे” की फ़ीस जोड़ते हैं। कुछ भी देने से पहले जानवर को खुद या वीडियो कॉल पर देखें।'},
 onlypay:{t:'यह सिर्फ़ ऐसा भुगतान लेता है जो वापस नहीं हो सकता',y:'ईमानदार विक्रेता खरीदार की सुरक्षा वाले आम भुगतान लेते हैं। किसी अनजान से “सिर्फ़ Zelle, Cash App या गिफ़्ट कार्ड” नकली बिक्री का आम लक्षण है।'},
 fee:{t:'यह कुछ पाने से पहले फ़ीस माँगता है',y:'इनाम, सरकारी मदद, लोन, नौकरी या रिफ़ंड पाने के लिए फ़ीस देना ही असल धोखा है। असली चीज़ें लेने के लिए कभी पैसे नहीं लगते।'},
 invoice:{t:'यह फ़ोन नंबर के साथ अचानक आया बिल या रिन्यूअल है',y:'“Norton”, “Geek Squad”, “PayPal” या “Amazon” के नकली बिल चाहते हैं कि आप रिफ़ंड के लिए कॉल करें। फ़ोन उठाने वाला आपके कंप्यूटर या बैंक में घुसने की कोशिश करेगा। इसके बजाय असली वेबसाइट पर अपना खाता देखें।'},
 payroll:{t:'यह आपसे डायरेक्ट डिपॉज़िट या सैलरी की जानकारी बदलने को कहता है',y:'अपराधी तनख़्वाह चुराने के लिए नकली “HR” या “पेरोल” ईमेल भेजते हैं। कुछ भी बदलने से पहले HR से आमने-सामने या पहले से पता नंबर पर पूछें।'},
 charity:{t:'यह पेमेंट ऐप से दान माँगता है',y:'असली संस्थाओं की अपनी वेबसाइट होती है और वे रसीद देती हैं। आपदा के नाम पर Cash App, Zelle, गिफ़्ट कार्ड या क्रिप्टो से दान माँगना आम धोखा है। ऐसी संस्था को दान दें जिसे आप पहले से जानते हैं।'},
 remote:{t:'यह आपसे रिमोट एक्सेस ऐप इंस्टॉल करवाना चाहता है',y:'AnyDesk या TeamViewer जैसे ऐप से अनजान व्यक्ति आपका कंप्यूटर और बैंक खाते चला सकता है। असली सपोर्ट टीमें अचानक संपर्क करके यह नहीं माँगतीं।'},
 sext:{t:'यह दावा करता है कि उसके पास आपका शर्मनाक वीडियो है',y:'ये ब्लैकमेल ईमेल लाखों लोगों को भेजे जाते हैं। उनके पास लगभग कभी कुछ नहीं होता। जवाब न दें और पैसे न दें।'},
 crypto:{t:'यह क्रिप्टोकरेंसी या बिटकॉइन मशीन से भुगतान माँगता है',y:'सिर्फ़ धोखेबाज़ ही क्रिप्टो में भुगतान या बिटकॉइन ATM में नकद डालने को कहते हैं। एक बार भेजा तो पैसा गया।'},
 gift:{t:'यह गिफ़्ट कार्ड से भुगतान माँगता है',y:'कोई असली कंपनी, बैंक या सरकारी दफ़्तर गिफ़्ट कार्ड से भुगतान नहीं लेता। जो भी गिफ़्ट कार्ड के नंबर माँगे, वह धोखेबाज़ है।'},
 secret:{t:'यह निजी जानकारी माँगता है',y:'असली बैंक और कंपनियाँ आपका पासवर्ड, PIN, Social Security नंबर या उनके भेजे OTP कोड नहीं माँगतीं। कोड माँगने वाला आपके खाते में घुसना चाहता है।'},
 wire:{t:'यह वायर ट्रांसफ़र या नकद भेजने को कहता है',y:'वायर से भेजा पैसा और कूरियर या डाक से भेजा नकद लगभग कभी वापस नहीं मिलता। इसी वजह से धोखेबाज़ इन्हें माँगते हैं।'},
 threat:{t:'यह आपको धमकी देता है',y:'गिरफ़्तारी, मुक़दमे या खाता बंद करने की बातें आपको डराकर जल्दी कुछ करवाने के लिए होती हैं। पुलिस और सरकारी विभाग मैसेज, ईमेल या फ़ोन पर लोगों को धमकाते नहीं, और “डिजिटल अरेस्ट” जैसी कोई चीज़ नहीं होती।'},
 delivery:{t:'यह कहता है कि किसी पार्सल में समस्या है',y:'नकली डिलीवरी मैसेज सबसे आम धोखों में से हैं। डिलीवरी कंपनियाँ फ़ीस भरने या पता ठीक करने के लिए लिंक नहीं भेजतीं। कंपनी के अपने ऐप या वेबसाइट पर ट्रैकिंग देखें।'},
 toll:{t:'यह कहता है कि आप पर टोल बकाया है',y:'FTC चेतावनी देता है कि टोल वाले ये मैसेज लगभग हमेशा धोखा होते हैं। अपनी टोल एजेंसी की वेबसाइट खुद टाइप करके अपना खाता देखें।'},
 prize:{t:'यह कहता है कि आपने कुछ जीता है',y:'अगर आपने हिस्सा नहीं लिया, तो आप जीते नहीं। असली इनाम लेने के लिए कभी फ़ीस या बैंक की जानकारी नहीं माँगी जाती।'},
 family:{t:'यह कहता है कि यह परिवार का कोई है, नए नंबर से या मुसीबत में',y:'धोखेबाज़ पोता-पोती या किसी रिश्तेदार बनकर मुसीबत का बहाना करते हैं। कुछ भी भेजने से पहले उस व्यक्ति को उस नंबर पर कॉल करें जो आपके पास पहले से है, या परिवार के किसी और को कॉल करें।'},
 invest:{t:'यह आसान कमाई वाले निवेश का वादा करता है',y:'गारंटी वाला या बहुत ऊँचा मुनाफ़ा निवेश धोखे की पहचान है, और यह सबसे महँगा धोखा है। असली निवेश कभी नुकसान न होने का वादा नहीं करते।'},
 job:{t:'यह आसान काम के बदले आसान पैसे देता है',y:'बिना आवेदन मिली नौकरी, जिसमें वीडियो लाइक करने या प्रोडक्ट को रेटिंग देने के बहुत पैसे मिलें, “टास्क” धोखा है। अंत में अपनी कमाई “अनलॉक” करने के लिए आपसे पैसे माँगे जाते हैं। पैसे पाने के लिए कभी पैसे न दें।'},
 recovery:{t:'यह खोए हुए पैसे वापस दिलाने का दावा करता है',y:'जिन लोगों ने किसी धोखे में पैसे गँवाए, उन्हें नकली “रिकवरी” सेवाएँ फिर से निशाना बनाती हैं। असली सरकारी विभाग पैसे वापस दिलाने की फ़ीस नहीं लेते।'},
 overpay:{t:'यह कहता है कि आपको ज़्यादा पैसे मिल गए और आपको वापस भेजने हैं',y:'ऐसे धोखे में पहला भुगतान बाद में वापस हो जाता है, और आपने जो पैसे लौटाए वे आपके अपने थे। कुछ भी लौटाने से पहले बैंक में पैसा पक्का होने का इंतज़ार करें।'},
 tech:{t:'यह कहता है कि आपके डिवाइस में वायरस है या आपसे पैसे काटे गए',y:'नकली वायरस चेतावनी और नकली रिन्यूअल बिल चाहते हैं कि आप “सपोर्ट” को कॉल करें। Microsoft, Apple और दुकानें आपका कंप्यूटर ठीक करने के लिए खुद संपर्क नहीं करतीं।'},
 p2p:{t:'यह पेमेंट ऐप से भुगतान माँगता है',y:'Zelle, Cash App या Venmo से भुगतान नकद जैसा है और वापस होना मुश्किल है। इन्हें सिर्फ़ अच्छी तरह जानने वालों के साथ इस्तेमाल करें।'},
 fraud:{t:'यह “संदिग्ध लेनदेन” की चेतावनी है',y:'असली बैंक भी ऐसी चेतावनी भेजते हैं, इसीलिए धोखेबाज़ इनकी नकल करते हैं। मैसेज में दिया कोई नंबर या लिंक इस्तेमाल न करें। अपने कार्ड के पीछे लिखे नंबर पर कॉल करें।'},
 verify:{t:'यह आपसे खाता “वेरिफ़ाई” या KYC “अपडेट” करने को कहता है',y:'फ़िशिंग मैसेज अपने लिंक से जानकारी पक्की करवाते हैं। बैंक लिंक भेजकर KYC अपडेट नहीं करवाते। इसके बजाय कंपनी का ऐप खोलें या उसकी वेबसाइट खुद टाइप करें।'},
 secrecy:{t:'यह आपसे बात छिपाने को कहता है',y:'धोखेबाज़ कहते हैं कि परिवार या बैंक से बात न करें, क्योंकि वे धोखा पहचान लेंगे। पहले किसी भरोसेमंद व्यक्ति से बात करें।'},
 relief:{t:'यह सरकारी पैसे या कर्ज़ माफ़ी का वादा करता है',y:'सरकारी विभाग अनुदान देने के लिए मैसेज या कॉल नहीं करते, और उसे देने की कभी फ़ीस नहीं लेते।'},
 romance:{t:'इसमें प्रेम-जाल वाले धोखे के लक्षण हैं',y:'धोखेबाज़ विदेश में तैनात सैनिक, डॉक्टर या कर्मचारी बनकर भरोसा जीतते हैं, वीडियो कॉल से बचते हैं, फिर फ़ीस या सफ़र के लिए पैसे माँगते हैं।'},
 official:{t:'यह पुलिस, CBI, दूतावास या किसी सरकारी दफ़्तर से होने का दावा करता है',y:'धोखेबाज़ पुलिस, CBI, कस्टम्स, दूतावास और सरकारी विभाग बनकर कहते हैं कि आपका पहचान पत्र, पासपोर्ट, पार्सल या बैंक खाता किसी अपराध से जुड़ा है। असली अधिकारी पैसे या निजी जानकारी माँगने के लिए कॉल या मैसेज नहीं करते। फ़ोन रखें और दफ़्तर का नंबर खुद ढूँढें।'},
 urgent:{t:'यह आपको जल्दबाज़ी करवाता है',y:'धोखेबाज़ जल्दी करवाते हैं ताकि आप रुककर जाँच न करें। असली कंपनियाँ आपको समय देती हैं।'},
 app:{t:'यह बातचीत किसी दूसरे ऐप पर ले जाना चाहता है',y:'WhatsApp या Telegram पर जाने से आप उस प्लेटफ़ॉर्म से दूर हो जाते हैं जो आपको चेतावनी दे सकता था या धोखेबाज़ को ब्लॉक कर सकता था।'},
 stranger:{t:'यह किसी अनजान व्यक्ति का दोस्ताना मैसेज है',y:'कुछ धोखे “रॉन्ग नंबर” या अचानक नमस्ते से शुरू होते हैं, फिर दोस्ती बनती है, फिर निवेश की बात आती है। जवाब न देना सबसे सुरक्षित है।'},
 generic:{t:'इसमें आपका नाम नहीं है',y:'“प्रिय ग्राहक” वाले मैसेज एक साथ हज़ारों लोगों को जाते हैं। जिन कंपनियों से आपका काम है, वे आम तौर पर आपका नाम जानती हैं।'},
 click:{t:'यह आपको लिंक पर टैप करने के लिए उकसाता है',y:'टैप न करें। कंपनी का ऐप खोलें या उसकी वेबसाइट खुद टाइप करें।'},
 call:{t:'यह आपसे मैसेज में दिए नंबर पर कॉल करने को कहता है',y:'धोखेबाज़ मैसेज में अपना ही नंबर डालते हैं। नंबर खुद ढूँढें: स्टेटमेंट, अपने कार्ड या असली वेबसाइट से।'},
 ip:{t:'लिंक वेबसाइट का नाम नहीं, बस अंकों की कतार है',y:'असली कंपनियाँ अपनी वेबसाइट का नाम इस्तेमाल करती हैं, सिर्फ़ अंकों वाला पता नहीं। इससे छिपता है कि लिंक के पीछे कौन है।'},
 puny:{t:'लिंक में छिपे हुए अक्षर हैं',y:'वेब पते में ऐसे खास अक्षर हैं जो बिल्कुल असली साइट के नाम जैसे दिख सकते हैं।'},
 atsign:{t:'लिंक आँखों को धोखा देने के लिए बनाया गया है',y:'लिंक में @ से पहले का सब कुछ अनदेखा होता है। असली साइट @ के बाद वाला हिस्सा है।'},
 short:{t:'लिंक छोटा किया गया है, इसलिए पता नहीं चलता कि वह कहाँ जाता है',y:'छोटे लिंक असली पता छिपाते हैं। कंपनियाँ खाते या भुगतान वाले मैसेज में शायद ही इन्हें भेजती हैं।'},
 tld:a=>({t:'वेब पते का अंत अजीब है',y:'.'+a.tld+' जैसे अंत सस्ते होते हैं और धोखेबाज़ों को पसंद हैं। बड़ी कंपनियाँ और सरकारी विभाग पहचाने हुए पते इस्तेमाल करते हैं, जैसे .com या .gov।'}),
 fakename:a=>({t:'लिंक में किसी कंपनी का नाम गलत लिखा है',y:'यह पता अक्षर या अंक बदलकर '+HIN(a.b)+' की नकल करता है। यह असली दिखाने के लिए बनाई गई नकली साइट है।'}),
 lookalike:a=>({t:'लिंक '+HIN(a.b)+' की वेबसाइट होने का दिखावा करता है',y:'इसमें '+HIN(a.b)+' का नाम है, लेकिन असल वेबसाइट '+a.r+' है। '+HIN(a.b)+' की असली साइट '+a.real+' है।'}),
 mismatch:a=>({t:'यह कहता है कि यह '+HIN(a.b)+' से है, लेकिन लिंक कहीं और जाता है',y:'मैसेज में '+HIN(a.b)+' का नाम है, लेकिन लिंक '+a.real+' पर नहीं, '+a.r+' पर जाता है।'}),
 govlink:a=>({t:'यह सरकारी विभाग से होने का दावा करता है, लेकिन लिंक .gov साइट नहीं है',y:'अमेरिकी सरकार की वेबसाइटें .gov पर खत्म होती हैं। यह लिंक '+a.r+' पर जाता है।'}),
 fakesender:a=>({t:'ईमेल पते में किसी कंपनी का नाम गलत लिखा है',y:'भेजने वाले का पता अक्षर या अंक बदलकर '+HIN(a.b)+' की नकल करता है।'}),
 lookalikesender:a=>({t:'यह ईमेल असल में '+HIN(a.b)+' से नहीं है',y:'इसमें '+HIN(a.b)+' का नाम है, लेकिन यह '+a.r+' से भेजा गया। '+HIN(a.b)+' के ईमेल '+a.real+' से आते हैं।'}),
 freemail:a=>({t:'यह कंपनी या सरकारी विभाग होने का दावा करता है, लेकिन मुफ़्त ईमेल खाता इस्तेमाल करता है',y:'भेजने वाले का पता निजी '+a.r+' पता है। असली कंपनियाँ और सरकारी दफ़्तर अपने डोमेन से ईमेल भेजते हैं।'}),
 intlcode:a => a.code === '+222'
  ? {t:'इसमें +222 देश कोड वाला फ़ोन नंबर है, जो पश्चिम अफ़्रीका का है', y:'FCC देर रात +222 देश कोड से आने वाली कॉल के बारे में चेतावनी देता है। यह अंतरराष्ट्रीय नंबर है, इसलिए वापस कॉल करने में आपके पैसे लग सकते हैं। अनजान नंबर पर वापस कॉल न करें।'}
  : {t:'इसमें एरिया कोड ' + a.code + ' वाला फ़ोन नंबर है (' + place(a.code, 'hi', true) + ')', y:'एरिया कोड ' + a.code + ' अमेरिकी नंबर जैसा दिखता है, लेकिन यह अंतरराष्ट्रीय नंबर है। FTC ऐसे एरिया कोड से आने वाली “एक घंटी” वाली धोखेबाज़ कॉल के बारे में चेतावनी देता है, जो अक्सर कैरिबियन से होती हैं। वापस कॉल करने में आपके पैसे लग सकते हैं। अनजान नंबर पर वापस कॉल न करें।'},
 hdrfail: a => ({t: 'ईमेल उन जाँचों में फ़ेल हुआ जो बताती हैं कि इसे असल में किसने भेजा', y: 'छिपी जानकारी दिखाती है कि यह ' + a.which.join(' और ') + ' में फ़ेल हुआ। ये जाँचें पक्का करती हैं कि ईमेल सच में “From” (भेजने वाला) लाइन के पते से आया। फ़ेल होने का मतलब अक्सर यह होता है कि कोई उस भेजने वाले का दिखावा कर रहा है।'}),
 hdrweak: a => ({t: 'भेजने वाले की एक जाँच पूरी तरह पास नहीं हुई', y: 'छिपी जानकारी में ' + a.which.join(' और ') + ' का नतीजा कमज़ोर है। कुछ असली ईमेल में भी ऐसा होता है, इसलिए अकेले यह छोटा संकेत है।'}),
 hdrreply: a => ({t: 'जवाब किसी दूसरे पते पर जाएँगे', y: 'यह ' + a.from + ' से आया है, लेकिन जवाब देने पर आपका जवाब ' + a.reply + ' पर जाएगा। धोखेबाज़ ऐसा करते हैं ताकि आपका जवाब उन तक पहुँचे।'}),
 hdrbrand: a => ({t: 'भेजने वाले का नाम ' + HIN(a.b) + ' बताता है, लेकिन ईमेल पता अलग है', y: 'दिखने वाला नाम ' + HIN(a.b) + ' है, लेकिन ईमेल ' + a.d + ' से आया। ' + HIN(a.b) + ' के ईमेल ' + a.real + ' से आते हैं। “From” (भेजने वाला) लाइन में कोई भी कोई भी नाम लिख सकता है।'}),
 hdrreturn: a => ({t: 'न पहुँचने वाले ईमेल किसी दूसरे पते पर लौटते हैं', y: 'जो कॉपी नहीं पहुँचतीं वे ' + a.from + ' पर नहीं, ' + a.ret + ' पर जाती हैं। बड़े पैमाने पर ईमेल भेजने वाली सेवाएँ अक्सर ऐसा करती हैं, इसलिए अकेले यह आम तौर पर ठीक है।'}),
 idn: {t:'वेबसाइट के नाम में अंग्रेज़ी वर्णमाला के बाहर के अक्षर हैं', y:'दूसरी भाषाओं की कई असली वेबसाइटें ऐसे ही लिखी जाती हैं। बस पक्का करें कि नाम वही है जिसकी आपको उम्मीद है। अकेले यह छोटा संकेत है।'},
 script: {t:'यह आम वेब पता नहीं है', y:'“javascript:” या “data:” से शुरू होने वाले लिंक किसी वेबसाइट पर नहीं जाते। वे छिपा हुआ कोड चला सकते हैं या आपकी स्क्रीन पर ही नकली पेज दिखा सकते हैं।'},
 brandpath: a => ({t:'लिंक में '+HIN(a.b)+' का नाम है, लेकिन यह दूसरी वेबसाइट पर जाता है', y:'यह लिंक असल में '+a.r+' पर जाता है। लिंक में आगे '+HIN(a.b)+' का नाम होने से यह उस कंपनी की वेबसाइट नहीं बन जाती।'}),
 http: {t:'लिंक सुरक्षित नहीं है, और यह लॉग-इन या भुगतान पेज जैसा दिखता है', y:'यह https से नहीं, http से शुरू होता है। लॉग-इन और भुगतान पेज आम तौर पर https इस्तेमाल करते हैं। अकेले यह छोटा संकेत है।'},
 odd: {t:'वेबसाइट का नाम बहुत लंबा है या बेतरतीब दिखता है', y:'धोखेबाज़ अक्सर लंबे या उलझे नाम इस्तेमाल करते हैं जो जल्दी बनाए जा सकते हैं। अकेले यह छोटा संकेत है।'}
};
const FRN = b => ({'the IRS':'l’IRS (le fisc américain)','Social Security':'la Sécurité sociale américaine (Social Security)'})[b] || b;
const FR = {
 safeacct:{t:'Il vous demande de déplacer votre argent vers un compte « sécurisé »',y:'Aucune vraie banque, aucun organisme ni aucun policier ne vous demande de déplacer votre argent pour le protéger. C’est toujours une arnaque.'},
 ticket:{t:'Il dit que vous devez une contravention ou une amende du DMV',y:'La FTC prévient que les textos au sujet de contraventions impayées, d’amendes du DMV ou de permis suspendu sont des arnaques. Les tribunaux et le DMV ne demandent pas de payer par un lien dans un texto. Vérifiez auprès du DMV ou du tribunal de votre État, à un numéro que vous connaissez déjà.'},
 upgrade:{t:'Il dit qu’un paiement est bloqué tant que vous ne changez pas de compte ou ne payez pas des frais',y:'De faux courriels d’« appli de paiement » prétendent que l’argent est bloqué jusqu’à ce que vous passiez à un compte professionnel ou remboursiez un acheteur. Zelle, Venmo et Cash App ne fonctionnent pas ainsi. Vérifiez votre solde dans la vraie appli.'},
 buyer:{t:'Il montre des signes d’un faux acheteur',y:'Les faux acheteurs offrent plus que le prix demandé, ne peuvent pas se déplacer, envoient quelqu’un d’autre chercher l’objet ou demandent un code pour « prouver que vous êtes réel ». Rencontrez l’acheteur en personne et prenez de l’argent comptant, ou utilisez le paiement du site.'},
 taxref:{t:'Il dit qu’un remboursement d’impôt vous attend',y:'L’IRS, l’Agence du revenu et les bureaux d’impôt des États n’envoient pas de lien par texto ou courriel pour réclamer un remboursement. Vérifiez votre remboursement sur irs.gov (ou canada.ca) en tapant l’adresse vous-même.'},
 points:{t:'Il dit que vos points de récompense vont expirer',y:'Les textos avec un lien au sujet de points qui expirent sont un piège courant. Vérifiez vos points dans l’appli de votre banque ou du magasin.'},
 loan:{t:'Il dit qu’un prêt que vous n’avez pas demandé est approuvé',y:'Les approbations de prêt inattendues mènent souvent à des « frais à payer d’avance ». Les vrais prêteurs ne demandent pas de frais avant de vous prêter.'},
 utility:{t:'Il dit que votre électricité, votre eau ou votre gaz sera coupé',y:'Les fournisseurs envoient d’abord un avis écrit et n’exigent pas de paiement immédiat par carte cadeau, appli ou lien. Appelez le numéro imprimé sur votre facture.'},
 medicare:{t:'Il parle de Medicare ou de matériel médical gratuit',y:'Medicare n’appelle pas, n’envoie pas de texto ni de courriel pour demander votre numéro ou offrir du matériel ou des tests gratuits. Appelez le 1-800-MEDICARE ou allez vous-même sur medicare.gov.'},
 boss:{t:'C’est une demande de service bizarre, peut-être d’un « patron » ou d’un ami',y:'Les escrocs se font passer pour un patron, un pasteur ou un ami qui est « en réunion » et a besoin d’un petit service, souvent des cartes cadeaux. Appelez la personne à son numéro habituel pour vérifier.'},
 notmine:{t:'Il dit qu’on vous a facturé un achat que vous n’avez pas fait',y:'Les fausses factures et faux reçus veulent vous faire paniquer pour que vous appeliez leur « service client ». Vérifiez plutôt votre compte dans la vraie appli ou le vrai site.'},
 qr:{t:'Il vous demande de scanner un code QR',y:'Un code QR est un lien caché. Les escrocs en collent de faux sur les parcomètres et en mettent dans des messages. Tapez plutôt l’adresse du site vous-même.'},
 newnum:{t:'Il vient d’un nouveau numéro et dit être quelqu’un que vous connaissez',y:'Avant de répondre ou d’envoyer quoi que ce soit, vérifiez auprès de la personne au numéro que vous avez déjà.'},
 rental:{t:'Le propriétaire ne peut pas faire visiter le logement en personne',y:'Les fausses annonces de location utilisent les photos d’un vrai logement. Le « propriétaire » est toujours absent et demande un dépôt avant la visite. Ne payez qu’après être entré et avoir vérifié à qui appartient le logement.'},
 pet:{t:'Il vend un animal que vous ne pouvez pas voir en personne',y:'Les arnaques aux chiots utilisent des photos volées, puis ajoutent des frais de « transport », de « cage » ou d’« assurance ». Voyez l’animal en personne, ou par appel vidéo, avant de payer quoi que ce soit.'},
 onlypay:{t:'Il n’accepte que des paiements impossibles à annuler',y:'Les vendeurs honnêtes acceptent des paiements normaux avec protection de l’acheteur. « Seulement Zelle, Cash App ou cartes cadeaux » de la part d’un inconnu est un signe courant de fausse vente.'},
 fee:{t:'Il demande des frais avant de vous donner quelque chose',y:'Payer des frais pour recevoir un prix, une aide, un prêt, un emploi ou un remboursement, c’est justement l’arnaque. Les vrais ne font jamais payer pour les recevoir.'},
 invoice:{t:'C’est une facture ou un renouvellement surprise avec un numéro de téléphone',y:'Les fausses factures de « Norton », « Geek Squad », « PayPal » ou « Amazon » veulent que vous appeliez pour un remboursement. La personne qui répond essaiera d’entrer dans votre ordinateur ou votre compte bancaire. Vérifiez plutôt votre compte sur le vrai site.'},
 payroll:{t:'Il vous demande de changer votre dépôt direct ou vos informations de paie',y:'Des criminels envoient de faux courriels « RH » ou « paie » pour voler des salaires. Vérifiez auprès des RH en personne ou à un numéro que vous connaissez avant de changer quoi que ce soit.'},
 charity:{t:'Il demande des dons par une appli de paiement',y:'Les vrais organismes de bienfaisance ont leur propre site et donnent des reçus. Les appels aux dons après une catastrophe par Cash App, Zelle, cartes cadeaux ou crypto sont une arnaque courante. Donnez à un organisme que vous connaissez déjà.'},
 remote:{t:'Il veut que vous installiez une appli de contrôle à distance',y:'Des applis comme AnyDesk ou TeamViewer permettent à un inconnu de contrôler votre ordinateur et vos comptes bancaires. Les vrais services d’assistance ne vous contactent pas à l’improviste pour demander cela.'},
 sext:{t:'Il prétend avoir une vidéo gênante de vous',y:'Ces courriels de chantage sont envoyés à des millions de personnes. Ils n’ont presque jamais rien. Ne répondez pas et ne payez pas.'},
 crypto:{t:'Il demande des cryptomonnaies ou un guichet Bitcoin',y:'Seuls les escrocs vous demandent de payer en crypto ou de mettre de l’argent comptant dans un guichet Bitcoin. Une fois envoyé, l’argent est perdu.'},
 gift:{t:'Il vous demande de payer avec des cartes cadeaux',y:'Aucune vraie entreprise, banque ou administration n’accepte de paiement en cartes cadeaux. Quiconque demande des numéros de cartes cadeaux est un escroc.'},
 secret:{t:'Il demande des informations privées',y:'Les vraies banques et entreprises ne demandent pas votre mot de passe, votre NIP, votre numéro de Social Security ou les codes qu’elles vous envoient par texto. Quiconque demande un code essaie d’entrer dans votre compte.'},
 wire:{t:'Il vous demande de faire un virement ou d’envoyer de l’argent comptant',y:'L’argent viré et l’argent comptant envoyé par coursier ou par la poste sont presque impossibles à récupérer. C’est pour ça que les escrocs les demandent.'},
 threat:{t:'Il vous menace',y:'Parler d’arrestation, de poursuites ou de fermeture de compte sert à vous faire peur pour que vous agissiez vite. La police et les administrations ne menacent pas les gens par texto, courriel ou téléphone.'},
 delivery:{t:'Il dit qu’il y a un problème avec un colis',y:'Les faux textos de livraison sont parmi les arnaques les plus courantes. Les transporteurs n’envoient pas de lien pour payer des frais ou corriger votre adresse. Suivez le colis dans l’appli ou sur le site du transporteur.'},
 toll:{t:'Il dit que vous devez un péage impayé',y:'La FTC prévient que ces textos de péage sont presque toujours des arnaques. Vérifiez votre compte de péage en tapant vous-même le site de votre agence de péage.'},
 prize:{t:'Il dit que vous avez gagné quelque chose',y:'Si vous n’avez pas participé, vous n’avez pas gagné. Les vrais prix ne demandent jamais de payer des frais ni de donner vos informations bancaires pour les recevoir.'},
 family:{t:'Il dit être de la famille, avec un nouveau numéro ou en difficulté',y:'Les escrocs se font passer pour un petit-enfant ou un autre proche en détresse. Appelez la personne au numéro que vous avez déjà, ou un autre membre de la famille, avant d’envoyer quoi que ce soit.'},
 invest:{t:'Il promet de l’argent facile en investissant',y:'Les rendements garantis ou très élevés sont la marque des arnaques à l’investissement, les plus coûteuses. Les vrais placements ne promettent jamais qu’on ne peut pas perdre.'},
 job:{t:'Il offre de l’argent facile pour un travail simple',y:'Les offres d’emploi que vous n’avez pas demandées, qui paient beaucoup pour aimer des vidéos ou noter des produits, sont des arnaques aux tâches. Elles finissent par vous faire payer pour « débloquer » vos gains. Ne payez jamais pour être payé.'},
 recovery:{t:'Il propose de récupérer de l’argent perdu',y:'Les personnes qui ont perdu de l’argent dans une arnaque sont souvent ciblées de nouveau par de faux services de « récupération ». Les vrais organismes ne font pas payer pour récupérer votre argent.'},
 overpay:{t:'Il dit qu’on vous a trop payé et que vous devez renvoyer de l’argent',y:'Dans ces arnaques, le premier paiement est annulé plus tard, et l’argent que vous avez renvoyé était le vôtre. Attendez que votre banque confirme le dépôt avant de rendre de l’argent.'},
 tech:{t:'Il dit que votre appareil est infecté ou qu’on vous a facturé',y:'Les fausses alertes de virus et les fausses factures de renouvellement veulent que vous appeliez le « support ». Microsoft, Apple et les magasins ne vous contactent pas pour réparer votre ordinateur.'},
 p2p:{t:'Il vous demande de payer par une appli de paiement',y:'Les paiements par Zelle, Cash App, Venmo ou virement Interac fonctionnent comme de l’argent comptant et sont difficiles à annuler. Utilisez-les seulement avec des gens que vous connaissez bien.'},
 fraud:{t:'C’est une alerte de « transaction suspecte »',y:'Les vraies banques en envoient aussi, c’est pour ça que les escrocs les copient. N’utilisez aucun numéro ni lien du message. Appelez le numéro au dos de votre carte.'},
 verify:{t:'Il vous demande de « vérifier » ou de « mettre à jour » votre compte',y:'Les messages d’hameçonnage vous demandent de confirmer vos informations par leur lien. Ouvrez plutôt l’appli de l’entreprise ou tapez son site vous-même.'},
 secrecy:{t:'Il vous demande de garder le secret',y:'Les escrocs vous disent de ne pas en parler à votre famille ou à votre banque, parce qu’elles repéreraient l’arnaque. Parlez d’abord à quelqu’un de confiance.'},
 relief:{t:'Il offre de l’argent du gouvernement ou un allègement de dettes',y:'Les administrations n’envoient pas de texto et n’appellent pas pour distribuer des subventions, et ne font jamais payer de frais pour en recevoir.'},
 romance:{t:'Il montre des signes d’une arnaque sentimentale',y:'Des escrocs se font passer pour des militaires, des médecins ou des travailleurs à l’étranger, gagnent votre confiance, évitent les appels vidéo, puis ont besoin d’argent pour des frais ou un voyage.'},
 official:{t:'Il prétend venir de la police, d’une ambassade ou d’une administration',y:'Les escrocs se font passer pour la police, des consulats ou des administrations, et disent souvent que votre identité, votre passeport ou votre compte bancaire est lié à un crime. Les vrais agents n’appellent pas et n’écrivent pas pour exiger de l’argent ou des informations privées. Raccrochez et cherchez vous-même le numéro du bureau.'},
 urgent:{t:'Il vous presse',y:'Les escrocs vous poussent à agir vite pour que vous ne preniez pas le temps de vérifier. Les vraies entreprises vous laissent du temps.'},
 app:{t:'Il veut continuer la conversation sur une autre appli',y:'Passer sur WhatsApp ou Telegram vous éloigne de la plateforme qui pourrait vous avertir ou bloquer l’escroc.'},
 stranger:{t:'C’est un message amical d’un inconnu',y:'Certaines arnaques commencent par un « mauvais numéro » ou un bonjour inattendu, deviennent une amitié, puis une proposition d’investissement. Le plus sûr est de ne pas répondre.'},
 generic:{t:'Il n’utilise pas votre nom',y:'Les messages « Cher client » sont envoyés à des milliers de personnes à la fois. Les entreprises avec qui vous faites affaire connaissent d’habitude votre nom.'},
 click:{t:'Il vous pousse à toucher un lien',y:'Ne touchez pas. Ouvrez l’appli de l’entreprise ou tapez son site vous-même.'},
 call:{t:'Il vous demande d’appeler un numéro donné dans le message',y:'Les escrocs mettent leur propre numéro dans le message. Cherchez le numéro vous-même sur un relevé, votre carte ou le site officiel.'},
 ip:{t:'Le lien est une suite de chiffres, pas un nom de site',y:'Les vraies entreprises utilisent le nom de leur site, pas une adresse faite seulement de chiffres. Cela cache qui est derrière le lien.'},
 puny:{t:'Le lien utilise des lettres déguisées',y:'L’adresse utilise des caractères spéciaux qui peuvent ressembler exactement au nom d’un vrai site.'},
 atsign:{t:'Le lien est fait pour tromper l’œil',y:'Tout ce qui est avant le signe @ dans un lien est ignoré. Le vrai site est la partie après.'},
 short:{t:'Le lien est raccourci, vous ne pouvez pas voir où il mène',y:'Les liens courts cachent la vraie adresse. Les entreprises en envoient rarement dans les messages de compte ou de paiement.'},
 tld:a=>({t:'L’adresse du site a une fin inhabituelle',y:'Les fins comme .'+a.tld+' coûtent peu et plaisent aux escrocs. Les grandes entreprises et les administrations utilisent des adresses que vous reconnaîtriez, comme .com ou .gov.'}),
 fakename:a=>({t:'Le lien écrit mal le nom d’une entreprise',y:'L’adresse imite '+FRN(a.b)+' en changeant des lettres ou des chiffres. C’est un faux site fait pour avoir l’air vrai.'}),
 lookalike:a=>({t:'Le lien se fait passer pour le site de '+FRN(a.b),y:'Il utilise le nom '+FRN(a.b)+', mais le site est en réalité '+a.r+'. Le vrai site de '+FRN(a.b)+' est '+a.real+'.'}),
 mismatch:a=>({t:'Il dit venir de '+FRN(a.b)+', mais le lien mène ailleurs',y:'Le message nomme '+FRN(a.b)+', mais le lien mène à '+a.r+', pas à '+a.real+'.'}),
 govlink:a=>({t:'Il dit venir d’une administration, mais le lien n’est pas un site .gov',y:'Les sites du gouvernement américain se terminent par .gov. Ce lien mène à '+a.r+'.'}),
 fakesender:a=>({t:'L’adresse courriel écrit mal le nom d’une entreprise',y:'L’adresse de l’expéditeur imite '+FRN(a.b)+' en changeant des lettres ou des chiffres.'}),
 lookalikesender:a=>({t:'Ce courriel ne vient pas vraiment de '+FRN(a.b),y:'Il utilise le nom '+FRN(a.b)+', mais il a été envoyé depuis '+a.r+'. '+FRN(a.b)+' envoie ses courriels depuis '+a.real+'.'}),
 freemail:a=>({t:'Il prétend être une entreprise ou une administration, mais utilise une adresse courriel gratuite',y:'L’expéditeur a une adresse personnelle '+a.r+'. Les vraies entreprises et administrations écrivent depuis leur propre nom de domaine.'}),
 intlcode:a => a.code === '+222'
  ? {t:'Il contient un numéro avec l’indicatif +222, en Afrique de l’Ouest', y:'La FCC met en garde contre les appels de nuit venant de l’indicatif +222. C’est un numéro international : rappeler peut vous coûter de l’argent. Ne rappelez pas un numéro que vous ne connaissez pas.'}
  : {t:'Il contient un numéro avec l’indicatif régional ' + a.code + ' (' + place(a.code, 'fr', true) + ')', y:'L’indicatif ' + a.code + ' ressemble à un numéro américain, mais c’est un numéro international. La FTC met en garde contre les appels « à une sonnerie » venant d’indicatifs comme celui-ci, souvent dans les Caraïbes. Rappeler peut vous coûter de l’argent. Ne rappelez pas un numéro que vous ne connaissez pas.'},
 hdrfail: a => ({t: 'Le courriel a échoué aux vérifications qui montrent qui l’a vraiment envoyé', y: 'Les détails cachés montrent un échec de ' + a.which.join(' et ') + '. Ces vérifications confirment qu’un courriel vient vraiment de l’adresse de la ligne « From » (expéditeur). Un échec veut souvent dire que quelqu’un se fait passer pour cet expéditeur.'}),
 hdrweak: a => ({t: 'Une vérification de l’expéditeur n’a pas complètement réussi', y: 'Les détails cachés montrent un résultat faible pour ' + a.which.join(' et ') + '. Certains vrais courriels l’ont aussi, donc à lui seul ce n’est qu’un petit signe.'}),
 hdrreply: a => ({t: 'Les réponses iraient à une autre adresse', y: 'Il vient de ' + a.from + ', mais si vous répondez, votre réponse ira à ' + a.reply + '. Les escrocs font cela pour que votre réponse leur parvienne.'}),
 hdrbrand: a => ({t: 'Le nom de l’expéditeur dit ' + FRN(a.b) + ', mais pas l’adresse courriel', y: 'Le nom affiché est ' + FRN(a.b) + ', mais le courriel vient de ' + a.d + '. ' + FRN(a.b) + ' envoie ses courriels depuis ' + a.real + '. N’importe qui peut écrire n’importe quel nom dans la ligne « From » (expéditeur).'}),
 hdrreturn: a => ({t: 'Les courriels non livrés reviennent à une autre adresse', y: 'Les copies qui ne peuvent pas être livrées vont à ' + a.ret + ', pas à ' + a.from + '. Les services d’envoi en masse font souvent cela, donc à lui seul c’est d’habitude normal.'}),
 idn: {t:'Le nom du site utilise des lettres hors de l’alphabet anglais', y:'Beaucoup de vrais sites dans d’autres langues s’écrivent ainsi. Assurez-vous simplement que c’est le nom que vous attendez. À lui seul, c’est un petit signe.'},
 script: {t:'Le lien n’est pas une adresse web normale', y:'Les liens qui commencent par « javascript: » ou « data: » ne mènent pas à un site. Ils peuvent lancer du code caché ou afficher une fausse page directement sur votre écran.'},
 brandpath: a => ({t:'Le lien mentionne '+FRN(a.b)+', mais mène à un autre site', y:'Ce lien mène en réalité à '+a.r+'. Avoir '+FRN(a.b)+' plus loin dans le lien n’en fait pas le site de cette entreprise.'}),
 http: {t:'Le lien n’est pas sécurisé et ressemble à une page de connexion ou de paiement', y:'Il commence par http, pas https. Les pages de connexion et de paiement utilisent normalement https. À lui seul, c’est un petit signe.'},
 odd: {t:'Le nom du site est très long ou semble pris au hasard', y:'Les escrocs utilisent souvent des noms longs ou mélangés qu’ils peuvent créer vite. À lui seul, c’est un petit signe.'}
};
// r9a: fake online shops. Signs, not verdicts: a huge "closing" sale, a countdown clock, a discount for paying in a way that
// can't be undone (or "card payments unavailable"), a free email as the only contact, and a link that puts a well-known
// brand's name together with shop words (nike-outlet.shop, uggclearance.top) on a site that isn't the brand's. These rules
// only look for shop words, so ordinary messages give the same result as before. Every gap is bounded.
const SHOPB = [
 ['Nike',['nike'],['nike.com']],['Adidas',['adidas'],['adidas.com']],['Coach',['coach'],['coach.com','coachoutlet.com']],
 ['Kate Spade',['katespade'],['katespade.com','katespadeoutlet.com']],['Michael Kors',['michaelkors'],['michaelkors.com']],
 ['Pandora',['pandora'],['pandora.net','pandora.com']],['Ray-Ban',['rayban'],['ray-ban.com']],['Lululemon',['lululemon'],['lululemon.com']],
 ['Crocs',['crocs'],['crocs.com']],['YETI',['yeti'],['yeti.com']],['Stanley',['stanley','stanleycup'],['stanley1913.com','stanleytools.com']],
 ['Le Creuset',['lecreuset'],['lecreuset.com']],['Dyson',['dyson'],['dyson.com']],['UGG',['ugg'],['ugg.com']],
 ['Birkenstock',['birkenstock'],['birkenstock.com']],['LEGO',['lego'],['lego.com']],['Skechers',['skechers'],['skechers.com']],
 ['The North Face',['northface','thenorthface'],['thenorthface.com']],['Patagonia',['patagonia'],['patagonia.com']],['HOKA',['hoka'],['hoka.com']],
 ['New Balance',['newbalance'],['newbalance.com']],['KitchenAid',['kitchenaid'],['kitchenaid.com']],['Vera Bradley',['verabradley'],['verabradley.com']],
 ['Target',['target'],['target.com']],['Home Depot',['homedepot'],['homedepot.com']],['Lowe’s',['lowes'],['lowes.com']],
 ['Macy’s',['macys'],['macys.com']],['Kohl’s',['kohls'],['kohls.com']],['Nordstrom',['nordstrom','nordstromrack'],['nordstrom.com','nordstromrack.com']],
 ['Sephora',['sephora'],['sephora.com']]
];
const SHOPW = 'outlet|outlets|sale|sales|store|stores|shop|shops|shopping|official|discount|discounts|clearance|deal|deals|factory|mall';
const SHOPIN = new RegExp(SHOPW), SHOPLURES = new RegExp('^(?:' + SHOPW + '|' + LURE + '|us|usa|online|\\d)*$');
const shopTok = u => !!u && SHOPLURES.test(u) && SHOPIN.test(u);
// A brand's name with shop words (or on a cheap ending) on a site that isn't the brand's. Reuses the link checks' idea of a
// name part (kmatch above): the name alone, or joined only to shop or sign-in words, so "archerytargetsupply" doesn't count.
function shopLook(h, r, tld){
 if (BRANDS.some(b => b[3].includes(r))) return null;
 const toks = h.split('.').slice(0, -1).join('.').split(/[.-]/), cheap = TLDS.includes(tld);
 const LU = R11A ? SHOPLURES11 : SHOPLURES; // r11a: product words too (hokaoutletshoes)
 for (const b of SHOPB.concat(BRANDS.map(x => [x[0], x[2], x[3]]), R11A ? SHOPB11 : [])) {
  if (b[2].includes(r) || b[2].includes(h)) continue;
  for (let i = 0; i < toks.length; i++) {
   const t = toks[i];
   for (const k of b[1]) {
    let rest = null;
    if (t === k) rest = '';
    else if (k.length >= 3) { const j = t.indexOf(k); if (j >= 0 && LU.test(t.slice(0, j)) && LU.test(t.slice(j + k.length))) rest = t.slice(0, j) + t.slice(j + k.length); }
    if (rest == null) continue;
    if (cheap || SHOPIN.test(rest) || toks.some((u, n) => n !== i && shopTok(u))) return b;
   }
  }
 }
 return null;
}
// a site name that looks like a shop: a shop word in its name, or the .store ending (.shop alone isn't enough: it's also used for prize and reward scams)
const shopLike = (h, tld) => tld === 'store' || h.split('.').slice(0, -1).join('.').split(/[.-]/).some(shopTok);
const SHOP_EN = {
 shopsale: {t:'It promises a huge sale, like a store closing', y:'Fake online shops often say they are closing, or offer 70 to 90% off everything, to rush you. Shop on websites you already know, and look up the shop’s name with the word “scam” before you buy.'},
 shoptimer: {t:'A countdown clock pushes you to buy right now', y:'Fake shops use countdown clocks so you buy before you check. Take your time: look up the shop’s name with the word “scam” and read reviews first.'},
 shoppay: {t:'It wants you to pay in a way that’s hard to undo', y:'A discount for paying by bank transfer, Zelle, Cash App, crypto or gift cards, or a claim that card payments are “unavailable”, is a common sign of a fake shop. Money sent that way is hard to get back. Pay with a credit card, so you can ask the card company to reverse the charge if something goes wrong.'},
 shopname: a => ({t:'The link looks like a '+a.b+' store, but it isn’t '+a.b+'’s website', y:'Fake shops join a famous name with words like “outlet”, “sale” or “official”. This site is really '+a.r+'. To shop with '+a.b+', type its website yourself or use its app.'}),
 shopmail: {t:'The shop’s only contact is a free email address', y:'Fake shops often give only a Gmail or Outlook address and no street address. Look up the shop’s name with the word “scam” and read reviews before you buy.'}
};
Object.assign(LK_EN, {shopname: SHOP_EN.shopname});
// their texts in the other languages, added to the sign-text tables after the story texts (below), so old keys keep their order
const SHOP_TR = {};
SHOP_TR.es = ({
 shopsale: {t:'Promete una venta enorme, como el cierre de una tienda', y:'Las tiendas falsas en internet muchas veces dicen que van a cerrar, u ofrecen del 70 al 90% de descuento en todo, para apurarle. Compre en sitios web que usted ya conoce, y antes de comprar busque el nombre de la tienda junto con la palabra “estafa”.'},
 shoptimer: {t:'Un reloj de cuenta regresiva le presiona para comprar ya', y:'Las tiendas falsas usan relojes de cuenta regresiva para que usted compre antes de revisar. Tómese su tiempo: busque el nombre de la tienda junto con la palabra “estafa” y lea opiniones primero.'},
 shoppay: {t:'Quiere que pague de una forma difícil de deshacer', y:'Un descuento por pagar con transferencia bancaria, Zelle, Cash App, criptomonedas o tarjetas de regalo, o decir que los pagos con tarjeta “no están disponibles”, es una señal común de una tienda falsa. El dinero enviado así es difícil de recuperar. Pague con tarjeta de crédito, así puede pedirle a la compañía de la tarjeta que revierta el cargo si algo sale mal.'},
 shopname: a => ({t:'El enlace parece una tienda '+deN(a.b)+', pero no es el sitio web '+deN(a.b), y:'Las tiendas falsas juntan un nombre famoso con palabras como “outlet”, “sale” u “official”. En realidad este sitio es '+a.r+'. Para comprar en '+nom(a.b)+', escriba usted mismo su sitio web o use su aplicación.'}),
 shopmail: {t:'El único contacto de la tienda es un correo gratuito', y:'Las tiendas falsas muchas veces solo dan una dirección de Gmail u Outlook y ninguna dirección física. Busque el nombre de la tienda junto con la palabra “estafa” y lea opiniones antes de comprar.'}
});
SHOP_TR.vi = ({
 shopsale: {t:'Hứa giảm giá cực lớn, như cửa hàng sắp đóng cửa', y:'Các cửa hàng giả trên mạng thường nói sắp đóng cửa, hoặc giảm 70 đến 90% mọi thứ, để hối thúc quý vị. Hãy mua ở những trang web quý vị đã biết, và tìm tên cửa hàng kèm chữ “scam” (lừa đảo) trước khi mua.'},
 shoptimer: {t:'Đồng hồ đếm ngược thúc quý vị mua ngay', y:'Cửa hàng giả dùng đồng hồ đếm ngược để quý vị mua trước khi kịp kiểm tra. Cứ từ từ: tìm tên cửa hàng kèm chữ “scam” (lừa đảo) và đọc nhận xét trước đã.'},
 shoppay: {t:'Muốn quý vị trả tiền theo cách khó lấy lại', y:'Giảm giá khi trả bằng chuyển khoản ngân hàng, Zelle, Cash App, tiền mã hóa hay thẻ quà tặng, hoặc nói thanh toán bằng thẻ “tạm ngưng”, là dấu hiệu thường gặp của cửa hàng giả. Tiền gửi theo cách đó rất khó lấy lại. Hãy trả bằng thẻ tín dụng, để nếu có chuyện gì quý vị có thể nhờ công ty thẻ hoàn lại khoản tiền.'},
 shopname: a => ({t:'Đường link trông như cửa hàng '+VN(a.b)+', nhưng không phải trang web của '+VN(a.b), y:'Cửa hàng giả ghép tên một hãng nổi tiếng với những chữ như “outlet”, “sale” hay “official”. Trang này thật ra là '+a.r+'. Muốn mua hàng của '+VN(a.b)+', hãy tự gõ địa chỉ trang web của họ hoặc dùng ứng dụng của họ.'}),
 shopmail: {t:'Cửa hàng chỉ có một địa chỉ email miễn phí để liên lạc', y:'Cửa hàng giả thường chỉ cho địa chỉ Gmail hay Outlook, không có địa chỉ cửa hàng. Hãy tìm tên cửa hàng kèm chữ “scam” (lừa đảo) và đọc nhận xét trước khi mua.'}
});
SHOP_TR.zh = ({
 shopsale: {t:'承诺超大折扣，比如说店铺要关门了', y:'假网店常说自己要关门，或全场打一到三折，好让您着急下单。请在您已经熟悉的网站购物，买之前先在网上搜索店名加上“scam”（诈骗）。'},
 shoptimer: {t:'用倒计时催您马上购买', y:'假网店用倒计时让您来不及核实就下单。不用着急：先搜索店名加上“scam”（诈骗），看看别人的评价。'},
 shoppay: {t:'要您用很难追回的方式付款', y:'用银行转账、Zelle、Cash App、加密货币或礼品卡付款就给折扣，或者说刷卡付款“暂时不能用”，都是假网店的常见迹象。用这些方式付的钱很难追回。请用信用卡付款，万一出问题，可以请发卡公司撤销这笔费用。'},
 shopname: a => ({t:'链接看起来像'+ZN(a.b)+'的商店，但不是'+ZN(a.b)+'的网站', y:'假网店会把名牌的名字和“outlet”、“sale”或“official”这类词拼在一起。这个网站其实是'+a.r+'。想买'+ZN(a.b)+'的东西，请自己输入它的网址，或用它的App。'}),
 shopmail: {t:'商店唯一的联系方式是免费邮箱', y:'假网店常常只留一个Gmail或Outlook邮箱，没有实体地址。买之前请搜索店名加上“scam”（诈骗），看看别人的评价。'}
});
SHOP_TR.tl = ({
 shopsale: {t:'Nangangako ito ng napakalaking sale, gaya ng tindahang magsasara na', y:'Madalas sabihin ng mga pekeng online shop na magsasara na sila, o nag-aalok sila ng 70 hanggang 90% off sa lahat, para madaliin kayo. Bumili sa mga website na kilala na ninyo, at i-search muna ang pangalan ng shop kasama ang salitang “scam” bago bumili.'},
 shoptimer: {t:'May countdown na nagmamadali sa inyong bumili ngayon din', y:'Gumagamit ang mga pekeng shop ng countdown para bumili kayo bago kayo makapagtiyak. Huwag magmadali: i-search muna ang pangalan ng shop kasama ang salitang “scam” at basahin ang mga review.'},
 shoppay: {t:'Gusto nitong magbayad kayo sa paraang mahirap bawiin', y:'Ang discount kapag nagbayad sa bank transfer, Zelle, Cash App, crypto o gift cards, o ang pagsasabing “hindi available” ang bayad gamit ang card, ay karaniwang palatandaan ng pekeng shop. Mahirap mabawi ang perang ipinadala sa ganitong paraan. Magbayad gamit ang credit card, para kung may mangyaring mali, puwede ninyong hilingin sa kompanya ng card na ibalik ang singil.'},
 shopname: a => ({t:'Mukhang tindahan ng '+TN(a.b)+' ang link, pero hindi ito ang website ng '+TN(a.b), y:'Pinagsasama ng mga pekeng shop ang isang sikat na pangalan at mga salitang gaya ng “outlet”, “sale” o “official”. Ang totoo, ang site na ito ay '+a.r+'. Para bumili sa '+TN(a.b)+', kayo mismo ang mag-type ng website nila o gamitin ang app nila.'}),
 shopmail: {t:'Libreng email address lang ang contact ng shop', y:'Madalas Gmail o Outlook address lang ang ibinibigay ng mga pekeng shop, at walang address ng tindahan. I-search muna ang pangalan ng shop kasama ang salitang “scam” at basahin ang mga review bago bumili.'}
});
SHOP_TR.ko = ({
 shopsale: {t:'가게가 문을 닫는다며 엄청난 할인을 내세웁니다', y:'가짜 온라인 쇼핑몰은 문을 닫는다고 하거나 모든 상품을 70~90% 할인한다며 서두르게 만듭니다. 이미 알고 있는 웹사이트에서 사세요. 사기 전에 가게 이름과 “scam”(사기)을 함께 검색해 보세요.'},
 shoptimer: {t:'카운트다운 시계로 지금 당장 사라고 재촉합니다', y:'가짜 쇼핑몰은 확인할 틈 없이 사게 하려고 카운트다운 시계를 씁니다. 서두르지 마세요. 먼저 가게 이름과 “scam”(사기)을 함께 검색하고 후기를 읽어 보세요.'},
 shoppay: {t:'되돌리기 어려운 방법으로 돈을 내라고 합니다', y:'계좌이체, Zelle, Cash App, 암호화폐, 기프트카드로 내면 깎아 준다거나, 카드 결제가 “안 된다”고 하는 것은 가짜 쇼핑몰의 흔한 신호입니다. 이렇게 보낸 돈은 되찾기 어렵습니다. 신용카드로 내세요. 문제가 생기면 카드 회사에 결제를 취소해 달라고 요청할 수 있습니다.'},
 shopname: a => ({t:'링크가 '+KN(a.b)+' 매장처럼 보이지만, '+KN(a.b)+' 웹사이트가 아닙니다', y:'가짜 쇼핑몰은 유명 브랜드 이름에 “outlet”, “sale”, “official” 같은 말을 붙입니다. 이 사이트의 실제 주소는 '+a.r+' 입니다. '+KN(a.b)+' 제품을 사려면 웹사이트 주소를 직접 입력하거나 그 회사 앱을 쓰세요.'}),
 shopmail: {t:'쇼핑몰 연락처가 무료 이메일 주소뿐입니다', y:'가짜 쇼핑몰은 Gmail이나 Outlook 주소만 알려 주고 매장 주소는 없는 경우가 많습니다. 사기 전에 가게 이름과 “scam”(사기)을 함께 검색하고 후기를 읽어 보세요.'}
});
SHOP_TR.pt = ({
 shopsale: {t:'Promete uma liquidação enorme, como de loja fechando', y:'Lojas falsas na internet costumam dizer que vão fechar, ou oferecem de 70 a 90% de desconto em tudo, para apressar você. Compre em sites que você já conhece e, antes de comprar, pesquise o nome da loja junto com a palavra “golpe”.'},
 shoptimer: {t:'Uma contagem regressiva pressiona você a comprar agora', y:'Lojas falsas usam contagem regressiva para você comprar antes de conferir. Vá com calma: pesquise o nome da loja junto com a palavra “golpe” e leia avaliações antes.'},
 shoppay: {t:'Quer que você pague de um jeito difícil de desfazer', y:'Desconto para pagar por transferência bancária, Zelle, Cash App, criptomoeda ou cartão-presente, ou dizer que o pagamento com cartão está “indisponível”, é um sinal comum de loja falsa. Dinheiro mandado assim é difícil de recuperar. Pague com cartão de crédito, assim você pode pedir à empresa do cartão para cancelar a cobrança se algo der errado.'},
 shopname: a => ({t:'O link parece uma loja '+deP(a.b)+', mas não é o site '+deP(a.b), y:'Lojas falsas juntam um nome famoso com palavras como “outlet”, “sale” ou “official”. Na verdade, este site é '+a.r+'. Para comprar produtos '+deP(a.b)+', digite o site você mesmo ou use o aplicativo.'}),
 shopmail: {t:'O único contato da loja é um e-mail gratuito', y:'Lojas falsas muitas vezes só dão um endereço do Gmail ou do Outlook e nenhum endereço físico. Pesquise o nome da loja junto com a palavra “golpe” e leia avaliações antes de comprar.'}
});
SHOP_TR.ru = ({
 shopsale: {t:'Обещает огромную распродажу, например из-за закрытия магазина', y:'Поддельные интернет-магазины часто пишут, что закрываются, или дают скидку 70–90% на всё, чтобы вы поторопились. Покупайте на сайтах, которые вы уже знаете, а перед покупкой поищите в интернете название магазина вместе со словом «мошенники».'},
 shoptimer: {t:'Таймер обратного отсчёта торопит вас купить прямо сейчас', y:'Поддельные магазины ставят таймер, чтобы вы купили, не успев проверить. Не спешите: поищите название магазина вместе со словом «мошенники» и почитайте отзывы.'},
 shoppay: {t:'Просит заплатить так, что деньги трудно вернуть', y:'Скидка за оплату банковским переводом, через Zelle, Cash App, криптовалютой или подарочными картами, или слова о том, что оплата картой «недоступна», — частый признак поддельного магазина. Деньги, отправленные так, трудно вернуть. Платите кредитной картой: если что-то пойдёт не так, можно попросить компанию, выпустившую карту, отменить платёж.'},
 shopname: a => ({t:'Ссылка похожа на магазин '+RN(a.b)+', но это не сайт '+RN(a.b), y:'Поддельные магазины соединяют известное название со словами вроде «outlet», «sale» или «official». На самом деле это сайт '+a.r+'. Чтобы купить у '+RN(a.b)+', сами наберите адрес сайта или откройте приложение компании.'}),
 shopmail: {t:'Единственный контакт магазина — бесплатная почта', y:'Поддельные магазины часто дают только адрес Gmail или Outlook и не указывают адрес магазина. Перед покупкой поищите название магазина вместе со словом «мошенники» и почитайте отзывы.'}
});
SHOP_TR.ar = ({
 shopsale: {t:'يعد بتخفيضات ضخمة، مثل محل سيغلق', y:'المتاجر المزيفة على الإنترنت تقول كثيراً إنها ستغلق، أو تعرض خصماً من 70 إلى 90% على كل شيء، لتستعجلك. اشترِ من مواقع تعرفها، وقبل الشراء ابحث عن اسم المتجر مع كلمة «scam» (احتيال).'},
 shoptimer: {t:'ساعة عد تنازلي تضغط عليك لتشتري الآن', y:'المتاجر المزيفة تستخدم عداداً تنازلياً لتشتري قبل أن تتحقق. خذ وقتك: ابحث عن اسم المتجر مع كلمة «scam» (احتيال) واقرأ التقييمات أولاً.'},
 shoppay: {t:'يريد أن تدفع بطريقة يصعب التراجع عنها', y:'خصم مقابل الدفع بتحويل بنكي أو Zelle أو Cash App أو عملات رقمية أو بطاقات هدايا، أو القول إن الدفع بالبطاقة «غير متاح»، علامة شائعة على متجر مزيف. المال المرسل بهذه الطرق يصعب استرجاعه. ادفع ببطاقة ائتمان، حتى تستطيع أن تطلب من شركة البطاقة إلغاء المبلغ إذا حدثت مشكلة.'},
 shopname: a => ({t:'الرابط يبدو كمتجر '+AN(a.b)+'، لكنه ليس موقع '+AN(a.b), y:'المتاجر المزيفة تجمع اسماً مشهوراً مع كلمات مثل «outlet» أو «sale» أو «official». هذا الموقع في الحقيقة هو '+AI(a.r)+'. للشراء من '+AN(a.b)+'، اكتب عنوان موقعهم بنفسك أو استخدم تطبيقهم.'}),
 shopmail: {t:'وسيلة الاتصال الوحيدة بالمتجر بريد مجاني', y:'المتاجر المزيفة تعطي غالباً عنوان Gmail أو Outlook فقط بدون عنوان محل. ابحث عن اسم المتجر مع كلمة «scam» (احتيال) واقرأ التقييمات قبل الشراء.'}
});
SHOP_TR.ht = ({
 shopsale: {t:'Li pwomèt yon gwo lavant, tankou yon magazen k ap fèmen', y:'Fo magazen sou entènèt souvan di yo pral fèmen, oswa yo ofri 70 a 90% rabè sou tout bagay, pou prese w. Achte sou sit ou deja konnen, epi anvan ou achte, chèche non magazen an ak mo “scam” (eskwokri).'},
 shoptimer: {t:'Yon revèy k ap konte desann pouse w achte kounye a', y:'Fo magazen sèvi ak revèy k ap konte desann pou w achte anvan ou tcheke. Pran tan w: chèche non magazen an ak mo “scam” (eskwokri) epi li sa moun di anvan.'},
 shoppay: {t:'Li vle ou peye yon fason ki difisil pou anile', y:'Yon rabè si w peye pa transfè bank, Zelle, Cash App, kripto oswa kat kado, oswa di peman ak kat “pa disponib”, se yon siy komen fo magazen. Lajan ou voye konsa difisil pou jwenn tounen. Peye ak yon kat kredi, konsa ou ka mande konpayi kat la anile peman an si gen pwoblèm.'},
 shopname: a => ({t:'Lyen an sanble yon magazen '+HN(a.b)+', men se pa sit '+HN(a.b), y:'Fo magazen mete yon non ki popilè ansanm ak mo tankou “outlet”, “sale” oswa “official”. An reyalite sit sa a se '+a.r+'. Pou achte nan '+HN(a.b)+', ou menm tape adrès sit yo oswa sèvi ak aplikasyon yo.'}),
 shopmail: {t:'Sèl kontak magazen an se yon imèl gratis', y:'Fo magazen souvan bay sèlman yon adrès Gmail oswa Outlook, san adrès magazen. Chèche non magazen an ak mo “scam” (eskwokri) epi li sa moun di anvan ou achte.'}
});
SHOP_TR.hi = ({
 shopsale: {t:'यह बहुत बड़ी सेल का वादा करता है, जैसे दुकान बंद हो रही हो', y:'नकली ऑनलाइन दुकानें अक्सर कहती हैं कि वे बंद हो रही हैं, या हर चीज़ पर 70 से 90% छूट देती हैं, ताकि आप जल्दी करें। जानी-पहचानी साइटों से खरीदें, और खरीदने से पहले दुकान का नाम “धोखा” शब्द के साथ खोजें।'},
 shoptimer: {t:'उल्टी गिनती वाली घड़ी आपको अभी खरीदने के लिए दबाव डालती है', y:'नकली दुकानें उल्टी गिनती वाली घड़ी लगाती हैं ताकि आप जाँचने से पहले खरीद लें। अपना समय लें: दुकान का नाम “धोखा” शब्द के साथ खोजें और पहले समीक्षाएँ पढ़ें।'},
 shoppay: {t:'यह चाहता है कि आप ऐसे तरीके से भुगतान करें जिसे वापस लेना मुश्किल है', y:'बैंक ट्रांसफ़र, Zelle, Cash App, क्रिप्टो या गिफ़्ट कार्ड से भुगतान पर छूट, या यह कहना कि कार्ड से भुगतान “उपलब्ध नहीं” है, नकली दुकान का आम लक्षण है। इन तरीकों से भेजा पैसा वापस पाना मुश्किल है। क्रेडिट कार्ड से भुगतान करें, ताकि कुछ गड़बड़ होने पर आप कार्ड कंपनी से भुगतान रद्द करवा सकें।'},
 shopname: a => ({t:'लिंक '+HIN(a.b)+' की दुकान जैसा दिखता है, लेकिन यह '+HIN(a.b)+' की साइट नहीं है', y:'नकली दुकानें किसी मशहूर नाम के साथ “outlet”, “sale” या “official” जैसे शब्द जोड़ देती हैं। असल में यह साइट '+a.r+' है। '+HIN(a.b)+' से खरीदने के लिए उनकी वेबसाइट खुद टाइप करें या उनका ऐप इस्तेमाल करें।'}),
 shopmail: {t:'दुकान से संपर्क का एकमात्र तरीका मुफ़्त ईमेल है', y:'नकली दुकानें अक्सर सिर्फ़ Gmail या Outlook का पता देती हैं, दुकान का कोई पता नहीं। खरीदने से पहले दुकान का नाम “धोखा” शब्द के साथ खोजें और समीक्षाएँ पढ़ें।'}
});
SHOP_TR.fr = ({
 shopsale: {t:'Il promet des soldes énormes, comme un magasin qui ferme', y:'Les fausses boutiques en ligne disent souvent qu’elles ferment, ou offrent de 70 à 90 % de rabais sur tout, pour vous presser. Achetez sur des sites que vous connaissez et, avant d’acheter, cherchez le nom de la boutique avec le mot « arnaque ».'},
 shoptimer: {t:'Un compte à rebours vous pousse à acheter maintenant', y:'Les fausses boutiques affichent un compte à rebours pour que vous achetiez avant de vérifier. Prenez votre temps : cherchez le nom de la boutique avec le mot « arnaque » et lisez d’abord les avis.'},
 shoppay: {t:'Il veut que vous payiez d’une façon difficile à annuler', y:'Un rabais pour payer par virement, Zelle, Cash App, virement Interac, crypto ou cartes cadeaux, ou dire que le paiement par carte est « indisponible », est un signe courant de fausse boutique. L’argent envoyé ainsi est difficile à récupérer. Payez par carte de crédit, pour pouvoir demander à l’émetteur d’annuler le paiement en cas de problème.'},
 shopname: a => ({t:'Le lien ressemble à une boutique '+FRN(a.b)+', mais ce n’est pas le site de '+FRN(a.b), y:'Les fausses boutiques associent un nom connu à des mots comme « outlet », « sale » ou « official ». Ce site est en réalité '+a.r+'. Pour acheter chez '+FRN(a.b)+', tapez vous-même l’adresse de leur site ou utilisez leur appli.'}),
 shopmail: {t:'Le seul contact de la boutique est une adresse courriel gratuite', y:'Les fausses boutiques donnent souvent seulement une adresse Gmail ou Outlook, sans adresse de magasin. Cherchez le nom de la boutique avec le mot « arnaque » et lisez les avis avant d’acheter.'}
});
// the sign rules: English on the text, Spanish, Tagalog and Portuguese on the accent-folded copy, the others on their own copies
{
 const P = '(?:7\\d|8\\d|9[0-5]) ?%', CLK = '\\d{1,2}:\\d{2}:\\d{2}\\b';
 const rule = (id, w, en, es, x) => {
  const r = {id, w, t: SHOP_EN[id].t, y: SHOP_EN[id].y, re: en.map(R).concat(es.map(E))};
  for (const lg of ['vi','zh','tl','ko','pt','ru','ar','ht','hi','fr']) if (x[lg]) r.re.push(...x[lg].map(s => XL(lg === 'ru' ? RB + '(?:' + s + ')' : lg === 'ar' ? AB + '(?:' + afs(s) + ')' : lg === 'ht' || lg === 'fr' ? fold(s) : lg === 'hi' ? hfs(s) : s, lg)));
  RULES.push(r);
 };
 rule('shopsale', 2, [
  "\\b(going[- ]out[- ]of[- ]business|closing[- ]down|(store|shop|warehouse|factory|business|boutique)( is)? closing|closing sale|we('re| are) closing|liquidation sale|final clearance|everything must go)\\b[^\\n]{0,120}?\\b(up to )?"+P+" ?off\\b",
  "\\b"+P+" ?off\\b[^\\n]{0,80}?\\b(going[- ]out[- ]of[- ]business|store closing|closing (sale|down))\\b",
  "\\b(up to )?"+P+" ?off (on )?(everything|all items|all products|all orders|all styles|storewide|store-wide|sitewide|site-wide|the entire (store|site))\\b|\\beverything (is |now |at )?(up to )?"+P+" ?off\\b|\\ball (items|products) (are |now )?(up to )?"+P+" ?off\\b",
  "\\b"+P+" ?off\\b[^.!?\\n]{0,40}\\b(today only|ends today|ends tonight|limited stock|only \\d+ left|while supplies last)\\b"
 ], [
  "\\b(liquidacion (total|final|por cierre)|cierre (definitivo|del negocio|de (la )?tienda)|cerramos (la tienda|el negocio|definitivamente|para siempre)|remate (total|final|por cierre)|todo debe salir)\\b[^\\n]{0,120}?\\b"+P+" ?(de descuento|de rebaja|menos|off)",
  "\\btodo (con |a |al |en )?(un )?(hasta (un )?)?"+P+" ?(de descuento|de rebaja|menos|off)|\\b"+P+" ?(de descuento|de rebaja|menos|off) en (todo|toda la tienda|todos los productos|todos los articulos)\\b|\\b"+P+" ?(de descuento|off)[^.!?\\n]{0,40}\\b(solo (por )?hoy|ultimas? \\d+ unidades|existencias limitadas)"
 ], {
  vi:["\\b(thanh ly|xa (hang|kho)|dong cua|nghi ban|giai the|pha san|dep tiem|sang tiem)\\b[^\\n]{0,120}?\\b(giam|giam gia|sale|off)\\s?(den |toi )?(7\\d|8\\d|9[0-5]) ?%|\\b(giam|giam gia|sale)\\s?(den |toi )?(7\\d|8\\d|9[0-5]) ?%\\s?(tat ca|toan bo|moi|het)\\b"],
  zh:["(清仓|甩卖|关门|倒闭|结业|停业|关店|闭店)[^\\n]{0,60}?([1-3](\\.\\d)?折|[一二三]折|(7\\d|8\\d|9[0-5])\\s?%\\s?(off|折扣|优惠))|全场\\s?([1-3](\\.\\d)?|[一二三])折"],
  tl:["\\b(magsasara na|nagsasara na|magsasara ang (tindahan|store|shop)|sarado na)\\b[^\\n]{0,120}?\\b"+P+" ?(off|diskwento|discount)|\\blahat( ng (items|produkto|paninda))? (ay )?"+P+" ?(off|diskwento|discount)"],
  ko:["(폐업|점포정리|매장정리|가게정리|창고정리|문닫)[^\\n]{0,80}?(7\\d|8\\d|9[0-5])\\s?%\\s?(할인|세일|off)|(전품목|전상품|모든상품|모든제품)\\s?(최대)?\\s?(7\\d|8\\d|9[0-5])\\s?%\\s?(할인|세일|off)"],
  pt:["\\b(queima (total )?de estoque|liquidacao (total|final|de fechamento|por fechamento)|fechamento (da loja|definitivo)|a loja vai fechar|vamos fechar (a loja|as portas)|fechando as portas|encerramento das atividades)\\b[^\\n]{0,120}?\\b"+P+" ?(de desconto|off)|\\btudo (com |a |por )?(ate )?"+P+" ?(de desconto|off)|\\b"+P+" ?(de desconto|off) em (tudo|toda a loja|todos os produtos)\\b"],
  ar:["(تصفية|تخفيضات الإغلاق|إغلاق المحل|اغلاق المحل|إغلاق المتجر|اغلاق المتجر|المحل سيغلق|المتجر سيغلق|نغلق المحل|نغلق المتجر)[^\\n]{0,120}?(خصم|تخفيض|تخفيضات) (حتى |يصل إلى |يصل الى )?(7\\d|8\\d|9[0-5]) ?%|(خصم|تخفيض) (حتى )?(7\\d|8\\d|9[0-5]) ?% (على )?(كل|جميع) (المنتجات|شيء|القطع|البضائع)"],
  ht:["\\b(magazen an ap fèmen|n ap fèmen magazen an|lavant fèmti|likidasyon total)\\b[^\\n]{0,120}?"+P+" ?(rabè|diskont|off)|\\b"+P+" ?(rabè|diskont|off) sou tout\\b"],
  hi:["(दुकान बंद|स्टोर बंद|दुकान बंद हो रही|क्लोजिंग सेल|closing sale|dukan band|store band|स्टॉक क्लियरेंस|stock clearance)[^\\n]{0,120}?"+P+" ?(छूट|डिस्काउंट|ऑफ|off|chhoot|chhut|discount)|(सब कुछ|सभी सामान|हर चीज|sab kuch|sabhi saman|har cheez) (पर |par )?"+P+" ?(छूट|डिस्काउंट|ऑफ|off|chhoot|discount)"],
  fr:["\\b(liquidation (totale|avant fermeture)|fermeture (definitive|du magasin|de la boutique)|le magasin ferme|nous fermons|tout doit disparaitre)\\b[^\\n]{0,120}?"+P+" ?(de rabais|de reduction|de remise|off)|\\b"+P+" ?(de rabais|de reduction|de remise|off) sur tout\\b|\\btout (a |est a )?-? ?"+P],
  ru:["(распродаж[а-я]* в связи с закрытием|в связи с закрытием магазин|закрыти[а-я]* магазин|магазин закрывается|ликвидаци[а-я]* (товар|магазин|склад|остатк)|тотальн[а-я]* распродаж)[^\\n]{0,120}?(скидк[а-я]* (до )?(7\\d|8\\d|9[0-5]) ?%|(7\\d|8\\d|9[0-5]) ?% скидк)|скидк[а-я]* (до )?(7\\d|8\\d|9[0-5]) ?% на (все|весь ассортимент)"]
 });
 rule('shoptimer', 1, [
  "\\b(sale|offer|deal|discount|price|timer)s? (ends?|expires?|is running|runs out)( in)?:? ?"+CLK+"|\\b(hurry|ends in|left|remaining|time left)\\b[^.!?\\n]{0,30}\\b"+CLK
 ], [
  "\\b(la )?(oferta|promocion|venta|rebaja|descuento)s? (termina|acaba|vence)( en)?:? ?"+CLK+"|\\b(date prisa|apurese|apurate|quedan|tiempo restante)\\b[^.!?\\n]{0,30}\\b"+CLK
 ], {
  vi:["\\b(nhanh tay|chi con|con lai|ket thuc sau)\\b[^.!?\\n]{0,30}\\b"+CLK],
  zh:["(倒计时|仅剩|剩余时间|结束)[^\\n]{0,10}\\d{1,2}:\\d{2}:\\d{2}"],
  tl:["\\b(bilisan|magmadali|natitira)\\b[^.!?\\n]{0,30}\\b"+CLK],
  ko:["(마감|종료|남은시간|타임세일)[^\\n]{0,10}\\d{1,2}:\\d{2}:\\d{2}"],
  pt:["\\b(a )?(oferta|promocao|liquidacao|desconto) (termina|acaba|encerra)( em)?:? ?"+CLK+"|\\b(corra|aproveite|restam|tempo restante)\\b[^.!?\\n]{0,30}\\b"+CLK],
  ru:["(осталось|успейте|до конца (акции|распродажи))[^.!?\\n]{0,30}\\d{1,2}:\\d{2}:\\d{2}"],
  ar:["(ينتهي العرض|العرض ينتهي|ينتهي التخفيض|بقي|تبقى|متبقي|الوقت المتبقي|أسرع|اسرع)"+AG+"{0,30}"+CLK],
  ht:["\\b(òf la fini|lavant lan fini|rete|fè vit|prese w)\\b[^.!?\\n]{0,30}\\b"+CLK],
  hi:["(ऑफर खत्म|सेल खत्म|बचे हैं|बचा समय|जल्दी करें|offer khatam|sale khatam|jaldi karein|bacha samay)"+IG+"{0,30}"+CLK],
  fr:["\\b(l'offre|la promo|la promotion|la vente|les soldes) (se termine|prend fin|expire)( dans)?:? ?"+CLK+"|\\b(depechez-vous|vite|plus que|temps restant|il reste)\\b[^.!?\\n]{0,30}\\b"+CLK]
 });
 rule('shoppay', 3, [
  "\\b(pay|paying|payment|pays)\\b[^.!?\\n]{0,30}\\b(bank transfer|wire( transfer)?|zelle|cash ?app|venmo|crypto\\w*|bitcoin|gift cards?|paypal friends( (and|&) family)?)\\b[^.!?\\n]{0,50}\\b(discount|\\d+ ?% off|save \\d+ ?%|extra \\d+ ?%|\\d+ ?% (extra|more|cheaper|discount))",
  "\\b(discount|\\d+ ?% off|save \\d+ ?%|extra \\d+ ?%)[^.!?\\n]{0,30}\\b(if|when|for) (you )?(pay|paying|payments?)\\b[^.!?\\n]{0,20}\\b(bank transfer|wire|zelle|cash ?app|venmo|crypto\\w*|bitcoin|gift cards?)\\b",
  "\\b(credit |debit )?card payments? (is |are )?(temporarily |currently )?(unavailable|not available|disabled|not working|down)\\b|\\b(we )?(can'?t|cannot|are unable to) (accept|take|process) (credit |debit )?cards? (right now|at the moment|at this time|today|temporarily)\\b",
  "\\bpay (via|by|with|through|using) (zelle|cash ?app|venmo|bank transfer|wire|bitcoin|crypto\\w*|gift cards?)\\b[^.!?\\n]{0,20}\\bto (complete|confirm|finish|process|secure|ship) (your |the )?(order|purchase|item)\\b"
 ], [
  "\\b(pague|pagar|paga|pago|pagando|pagos)\\b[^.!?\\n]{0,30}\\b(transferencia( bancaria)?|giro( bancario)?|zelle|cash ?app|venmo|bitcoin|cripto\\w*|tarjetas? de regalo)\\b[^.!?\\n]{0,50}\\b(descuento|\\d+ ?% (extra|mas|adicional|de descuento|menos|off)|extra \\d+ ?%)",
  "\\b(los )?pagos? con tarjeta (no (esta|estan) disponibles?|(esta |estan )?temporalmente (no disponibles?|suspendidos?|desactivados?|fuera de servicio))\\b|\\bpague (por|con|mediante) (zelle|cash ?app|venmo|transferencia( bancaria)?|bitcoin|cripto\\w*|tarjetas? de regalo)\\b[^.!?\\n]{0,20}\\bpara (completar|confirmar|procesar|asegurar) (su |tu )?(pedido|orden|compra)\\b"
 ], {
  vi:["\\b(chuyen khoan|zelle|cash ?app|venmo|bitcoin|tien ma hoa|the qua tang)\\b[^.!?\\n]{0,40}\\b(giam them|duoc giam|chiet khau|uu dai them|bot them)\\b"],
  zh:["(银行转账|转账|汇款|电汇|Zelle|Cash ?App|比特币|加密货币|礼品卡)[^。！？!?\\n]{0,15}(再减|再打|额外|多减|立减|优惠|折扣|便宜)|(信用卡|刷卡)(付款|支付)?(暂时)?(不可用|无法使用|暂停|不能用)"],
  tl:["\\b(magbayad|bayaran|ibayad|bayad|magbabayad)\\b[^.!?\\n]{0,30}\\b(bank transfer|wire|zelle|cash ?app|venmo|bitcoin|crypto|gift cards?)\\b[^.!?\\n]{0,50}\\b(discount|diskwento|\\d+ ?% (off|discount|diskwento))"],
  ko:["(계좌이체|무통장입금|무통장|송금|zelle|캐시앱|cash ?app|비트코인|암호화폐|가상화폐|기프트카드|상품권)[^.!?\\n]{0,30}(추가할인|추가\\s?\\d+\\s?%|\\d+\\s?%\\s?추가)|카드결제(가)?\\s?(일시)?\\s?(중단|불가|안\\s?됩니다)"],
  pt:["\\b(pague|pagar|paga|pagamento|pagando)\\b[^.!?\\n]{0,30}\\b(transferencia( bancaria)?|zelle|cash ?app|venmo|bitcoin|cripto\\w*|cart(ao|oes)[- ]presente|gift cards?)\\b[^.!?\\n]{0,50}\\b(desconto|\\d+ ?% (a mais|extra|de desconto|off)|mais \\d+ ?%)|\\bpagamentos? (com|no|por) cartao (esta |estao )?(temporariamente )?(indisponive(l|is)|suspensos?|desativados?)\\b"],
  ru:["(оплат[а-я]*|плат[а-я]*|заплат[а-я]*)[^.!?\\n]{0,30}(банковск[а-я]* перевод|переводом|zelle|cash ?app|биткоин|криптовалют[а-я]*|подарочн[а-я]* карт[а-я]*)[^.!?\\n]{0,50}(скидк|дешевле)|оплата картой (временно )?(недоступна|не работает|невозможна)"],
  ar:["(ادفع|الدفع|دفع|ادفعي)"+AG+"{0,30}(تحويل بنكي|حوالة|zelle|زيل|cash ?app|كاش ?اب|بيتكوين|عملات رقمية|بطاقات هدايا)"+AG+"{0,50}(خصم|تخفيض|\\d+ ?% إضافي)|الدفع بالبطاقة (غير متاح|متوقف|معطل|لا يعمل)"],
  ht:["\\b(peye|peman)\\b[^.!?\\n]{0,30}\\b(transfè bank|zelle|cash ?app|bitcoin|kripto|kat kado)\\b[^.!?\\n]{0,50}\\b(rabè|diskont|\\d+ ?% (rabè|anplis))|\\bpeman ak kat (pa disponib|sispann|pa mache)\\b"],
  hi:["(भुगतान|पेमेंट|payment|pay|bhugtan)"+IG+"{0,30}(बैंक ट्रांसफर|bank transfer|zelle|ज़ेल|cash ?app|बिटकॉइन|bitcoin|क्रिप्टो|crypto|गिफ्ट कार्ड|gift card)"+IG+"{0,50}(छूट|डिस्काउंट|discount|chhoot|\\d+ ?% (अतिरिक्त|extra|ज्यादा))|(कार्ड|card) (से |se )?(भुगतान|पेमेंट|payment) (अभी |abhi )?(उपलब्ध नहीं|बंद है|नहीं हो रहा|available nahi|band hai)"],
  fr:["\\b(payez|payer|paiement|paiements|payant)\\b[^.!?\\n]{0,30}\\b(virement( bancaire| interac)?|interac|zelle|cash ?app|venmo|bitcoin|crypto\\w*|cartes? cadeaux?)\\b[^.!?\\n]{0,50}\\b(rabais|reduction|remise|\\d+ ?% (de rabais|de reduction|de plus|supplementaire))|\\b(les )?paiements? par carte (est |sont )?(temporairement )?(indisponibles?|suspendus?|desactives?)\\b"]
 });
}
// r10a: a relative "in trouble" (often a copied voice on a call or a voice message) who needs money for bail, a lawyer or an
// accident, and wants it kept quiet. The family rule above already catches most of these; this one closes the gap where
// its words miss ("needs money for the lawyer", "bail money", "변호사 비용"). It counts only when all three are there: a
// relative, money for that kind of trouble, and secrecy (the secrecy sign, or a few more ways of saying it, below), and
// only when the family sign didn't fire, so a message the family rule already reads gives the same result as before.
// Patterns run like the other sign rules: English on the text, Spanish on the accent-folded copy, the others on their
// own copies and only when that language is on. Every gap is bounded.
const KIN_EN = {t:'A relative in trouble needs money and asks you to keep it quiet', y:'Scammers can copy a loved one’s voice from a short clip online, then call in a panic about an arrest, a lawyer or an accident. Hang up and call the person on the number you already have, or ask something only they would know. A family safe word, agreed ahead of time, helps.'};
const KIN_TR = {
 es:{t:'Un familiar en apuros necesita dinero y le pide que no diga nada', y:'Los estafadores pueden copiar la voz de un ser querido con un audio corto de internet, y luego llamar con urgencia por un arresto, un abogado o un accidente. Cuelgue y llame a esa persona al número que usted ya tiene, o pregúntele algo que solo ella sabría. Ayuda tener una palabra clave familiar acordada de antemano.'},
 vi:{t:'Người thân gặp nạn cần tiền và dặn quý vị giữ kín', y:'Kẻ gian có thể giả giọng người thân từ một đoạn ghi âm ngắn trên mạng, rồi gọi đến hốt hoảng về chuyện bị bắt, cần luật sư hay bị tai nạn. Hãy cúp máy và gọi lại cho người đó qua số quý vị đã có, hoặc hỏi một điều chỉ người đó mới biết. Thống nhất trước một mật khẩu gia đình sẽ giúp ích.'},
 zh:{t:'亲人出事要钱，还让您保密', y:'骗子能用网上的一小段录音模仿亲人的声音，然后慌慌张张地打来，说被抓了、要请律师或出了车祸。请挂断电话，打您已有的号码给本人，或者问一个只有本人才知道的问题。事先和家人约好一个暗号会有帮助。'},
 tl:{t:'May kamag-anak na nasa gipit, nanghihingi ng pera at gustong ilihim ninyo', y:'Kayang gayahin ng mga scammer ang boses ng mahal ninyo sa buhay mula sa maikling clip online, saka tatawag nang takot na takot tungkol sa pagkakahuli, abogado o aksidente. Ibaba ang tawag at tawagan ang tao sa numerong mayroon na kayo, o magtanong ng bagay na siya lang ang nakakaalam. Makakatulong ang family safe word na napagkasunduan ninyo noon pa.'},
 ko:{t:'곤란한 일을 당한 가족이 돈을 보내 달라며 비밀로 해 달라고 합니다', y:'사기꾼은 인터넷에 올라온 짧은 영상만으로 가족의 목소리를 흉내 낼 수 있습니다. 그리고 체포, 변호사, 사고 이야기를 하며 다급하게 전화합니다. 전화를 끊고 이미 알고 있는 번호로 본인에게 직접 전화하거나, 본인만 아는 것을 물어보세요. 가족끼리 미리 정해 둔 암호가 도움이 됩니다.'},
 pt:{t:'Um parente em apuros pede dinheiro e pede segredo', y:'Golpistas conseguem copiar a voz de alguém querido a partir de um trecho curto na internet, e depois ligam desesperados falando de prisão, advogado ou acidente. Desligue e ligue para a pessoa no número que você já tem, ou pergunte algo que só ela saberia. Ajuda ter uma palavra-senha da família combinada antes.'},
 ru:{t:'Родственник в беде просит денег и просит никому не говорить', y:'Мошенники могут подделать голос близкого человека по короткой записи из интернета, а потом звонить в панике: задержание, адвокат, авария. Положите трубку и позвоните этому человеку по номеру, который у вас уже есть, или спросите то, что знает только он. Помогает заранее условленное семейное кодовое слово.'},
 ar:{t:'قريب في ورطة يطلب مالاً ويطلب منك الكتمان', y:'يستطيع المحتالون تقليد صوت شخص تحبه من مقطع قصير على الإنترنت، ثم يتصلون بذعر بسبب قبض أو محامٍ أو حادث. أغلق الخط واتصل بالشخص على الرقم الذي لديك مسبقاً، أو اسأل سؤالاً لا يعرف جوابه إلا هو. كلمة سر عائلية متفق عليها مسبقاً تساعد.'},
 ht:{t:'Yon fanmi nan pwoblèm bezwen lajan epi li mande w pa di pèsonn', y:'Eskwo yo ka kopye vwa yon moun ou renmen ak yon ti klip kout sou entènèt, epi yo rele tou pè pou yon arestasyon, yon avoka oswa yon aksidan. Rakwoche epi rele moun nan nan nimewo ou genyen deja a, oswa poze l yon kesyon se li sèlman ki konn repons lan. Yon mo sekrè fanmi nou dakò davans ede.'},
 hi:{t:'मुसीबत में फँसे किसी रिश्तेदार को पैसे चाहिए और वह बात छिपाने को कहता है', y:'धोखेबाज़ इंटरनेट की एक छोटी क्लिप से आपके किसी अपने की आवाज़ की नकल कर सकते हैं, फिर गिरफ़्तारी, वकील या दुर्घटना की बात करके घबराहट में फ़ोन करते हैं। फ़ोन रखें और उस व्यक्ति को उस नंबर पर कॉल करें जो आपके पास पहले से है, या कुछ ऐसा पूछें जो सिर्फ़ वही जानता हो। परिवार का पहले से तय किया हुआ एक गुप्त शब्द मदद करता है।'},
 fr:{t:'Un proche en difficulté a besoin d’argent et vous demande de ne rien dire', y:'Les escrocs peuvent copier la voix d’un proche à partir d’un court extrait trouvé en ligne, puis appeler en panique au sujet d’une arrestation, d’un avocat ou d’un accident. Raccrochez et appelez la personne au numéro que vous avez déjà, ou posez une question dont elle seule connaît la réponse. Un mot de passe familial convenu à l’avance aide.'}
};
const KINM = '(money|cash|\\$ ?\\d|\\d[\\d,]{2,} ?(dollars|bucks)|gift cards?|bitcoin|crypto|zelle|cash ?app|venmo|wire)';
const KINRE = {
 en:["\\b(bail|bail money|bond money|lawyer|attorney|public defender|legal fees?|court fees?|lawyer'?s fees?|attorney'?s fees?|damages)\\b[^.!?\\n]{0,40}?(\\b(money|cash|fees?|retainer|dollars|bucks|gift cards?|bitcoin|crypto|zelle|venmo|wire)\\b|\\$ ?\\d|\\b\\d[\\d,]{2,})",
  "(\\b(money|cash)\\b|\\$ ?\\d[\\d,.]*|\\b\\d[\\d,]{2,} ?(dollars|bucks)\\b)[^.!?\\n]{0,30}\\b(for|to pay|to cover|to get) (the |my |his |her |a |their )?(bail|bond|lawyer|attorney|public defender|legal fees?|court fees?|damages)\\b",
  "\\b(need|needs|needed|send|sent|wire|pay|bring|withdraw)\\b[^.!?\\n]{0,40}\\b(bail|for (the |a |my |his |her )?(lawyer|attorney|public defender))\\b",
  "\\b(car (accident|crash|wreck)|a (bad )?(accident|crash|wreck)|hit (someone|somebody|a (man|woman|kid|child|pedestrian|pregnant woman))|(at|in) the police station|in jail|locked up|got arrested|been arrested)\\b[^\\n]{0,80}?\\b(need|needs|needed|send|wire|pay)\\b[^.!?\\n]{0,30}?(\\b(money|cash)\\b|\\$ ?\\d|\\b\\d[\\d,]{2,})"],
 es:["\\b(fianza|abogad[oa]|defensor publico|honorarios|danos)\\b[^.!?\\n]{0,40}?(\\b(dinero|efectivo|dolares|tarjetas? de regalo|bitcoin|cripto\\w*|zelle)\\b|\\$ ?\\d|\\b\\d[\\d,.]{2,})",
  "(\\b(dinero|efectivo)\\b|\\$ ?\\d[\\d,.]*)[^.!?\\n]{0,30}\\bpara (pagar )?(la |el |al |un |una |mi |su )?(fianza|abogad[oa]|defensor publico|multa|danos)\\b",
  "\\b(necesit\\w*|mand\\w*|envi\\w*|pag\\w*|deposit\\w*)\\b[^.!?\\n]{0,40}\\b(fianza|para (el |un |mi |su )?abogad[oa])\\b"],
 vi:["\\b(luat su|bao lanh|tai ngoai|tien phat|boi thuong)\\b[^.!?\\n]{0,40}?(\\btien\\b|\\d[\\d.,]* ?(do|usd|trieu)\\b|\\$ ?\\d)",
  "\\b(can|gui|chuyen|thue|tra|nop)\\b[^.!?\\n]{0,30}\\b(luat su|tien bao lanh|tien tai ngoai|tien boi thuong)\\b"],
 zh:["(律师|保释|罚款|赔偿|医药费)[^。！？!?\\n]{0,20}(钱|费|美元|\\$ ?\\d|\\d{3,})","(请律师|律师费|保释金|赔偿金|赔偿费)"],
 tl:["\\b(abogado|abugado|piyansa|multa|danyos)\\b[^.!?\\n]{0,40}?(\\b(pera|bayad|pambayad|dolyar|piso)\\b|\\$ ?\\d)",
  "\\b(pera|pambayad|bayad)\\b[^.!?\\n]{0,30}\\b(sa|para sa|ng|pang) ?(abogado|abugado|piyansa|multa)\\b"],
 ko:["(변호사|보석금|합의금|벌금|선임비)[^.!?。\\n]{0,20}(비용|돈|필요|보내|송금|입금|\\d+만원|\\$ ?\\d)"],
 pt:["\\b(advogad[oa]|fianca|multa|indenizacao)\\b[^.!?\\n]{0,40}?(\\b(dinheiro|pix|reais|dolares|zelle)\\b|r?\\$ ?\\d)",
  "\\b(dinheiro|pix)\\b[^.!?\\n]{0,30}\\b(para|pro|pra) (pagar )?(o |a )?(advogad[oa]|fianca|multa)\\b"],
 ru:["(адвокат|залог|штраф|компенсац)[а-я]*"+RG+"{0,40}(деньги|денег|долларов|рубл|\\$|перевед|отправ)"],
 ar:["(محامي|المحامي|للمحامي|كفالة|الكفالة|غرامة|تعويض)"+AG+"{0,40}(فلوس|مال|مالا|مبلغ|دولار|\\$)",
  "(فلوس|مالا|مال|مبلغ)"+AG+"{0,20}(للمحامي|المحامي|محامي|للكفالة|الكفالة|كفالة)"],
 ht:["\\b(avoka|kosyon|amann)\\b[^.!?\\n]{0,40}?(\\b(lajan|kòb|dola)\\b|\\$ ?\\d)","\\b(lajan|kòb)\\b[^.!?\\n]{0,30}\\bpou (peye )?(avoka|kosyon|amann)\\b"],
 hi:["(वकील|vakil|wakil|lawyer|जमानत|zamanat|jamanat|bail|जुर्माना|jurmana|मुआवजा|muavza|muaavza)"+IG+"{0,40}(पैसे|पैसा|paise|paisa|pese|रुपये|rupaye|डॉलर|dollar|\\$ ?\\d|\\d{3,})", IMONEY+IG+"{0,30}(वकील|vakil|wakil|lawyer|जमानत|jamanat|zamanat|bail)"],
 fr:["\\b(caution|cautionnement|avocat|avocate|amende|frais d'avocat|frais de justice|dommages)\\b[^.!?\\n]{0,40}?(\\b(argent|comptant|dollars|cartes? cadeaux?|bitcoin|crypto\\w*|zelle|interac)\\b|\\$ ?\\d|\\b\\d[\\d ,.]{2,})","\\b(argent|comptant)\\b[^.!?\\n]{0,30}\\bpour (payer )?(la |l'|un |une |mon |ma |son |sa )?(caution|cautionnement|avocat|avocate|amende)\\b"]
};
// who: a relative named anywhere in the text
const KINREL = {
 en:/\b(grand(son|daughter|child|children|kid|kids|ma|pa|mother|father|mom|dad)s?|granny|nana|nanna|papa|mom|mommy|mum|mother|dad|daddy|father|son|daughter|nephew|niece|brother|sister|cousin|aunt|auntie|uncle|husband|wife|parents)\b/i,
 es:/\b(abuel[oa]s?|abuelit[oa]|abue|mama|mami|papa|papi|hij[oa]s?|niet[oa]s?|sobrin[oa]|herman[oa]|prim[oa]|tia|tio|espos[oa]|madre|padre)\b/i,
 vi:/\b(me|bo|ong|ba noi|ba ngoai|ong noi|ong ngoai|chau|con day|con ne|con trai|con gai|chau trai|chau gai|bo me|ba me|cha me)\b/i,
 zh:/(爸|妈|爷爷|奶奶|外婆|外公|姥姥|姥爷|儿子|女儿|孙子|孙女|外孙|侄子|侄女|老公|老婆)/,
 tl:/\b(ma|mama|pa|papa|lola|lolo|nanay|tatay|inay|itay|tita|tito|apo|anak|pamangkin|asawa)\b/i,
 ko:/(엄마|아빠|어머니|아버지|할머니|할아버지|이모|고모|삼촌|손주|손자|손녀|아들|딸|조카|남편|아내)/,
 pt:/\b(mae|mamae|pai|papai|vo|vovo|vozinha|avo|tia|tio|net[oa]|filh[oa]|sobrinh[oa]|marido|esposa|esposo)\b/i,
 ru:/(?<![а-я])(мама|мам|мамочка|папа|пап|бабушка|бабуля|бабуль|дедушка|деда|тетя|дядя|сын|сынок|дочь|дочка|внук|внучка|внучек|племянник|племянница|муж|жена)(?![а-я])/i,
 ar:/(ماما|يما|يمه|امي|بابا|يابا|ابي|جدتي|جدي|تيتا|ستي|خالتي|عمتي|حفيدك|حفيدتك|ابنك|بنتك|حفيدي|حفيدتي|ابني|بنتي)(?![ء-ي])/,
 ht:/\b(manmi|manman|papi|papa|grann|granpapa|tonton|matant|pitit|neve|nyes|mari|madanm)\b/i,
 hi:/(?<![ऀ-ॿa-z])(मम्मी|माँ|मां|पापा|नानी|नाना|दादी|दादा|बेटा|बेटी|पोता|पोती|नाती|नातिन|भतीजा|भतीजी|भांजा|भांजी|पति|पत्नी|mummy|mumma|maa|papa|nani|nana|dadi|dada|beta|beti|pota|poti|bhatija|bhatiji|bhanja|bhanji|pati|patni)(?![ऀ-ॿa-z])/i,
 fr:/\b(maman|papa|papi|papy|mamie|mamy|grand-mere|grand-pere|grand-maman|grand-papa|fils|fille|petit-fils|petite-fille|neveu|niece|frere|soeur|cousin|cousine|tante|oncle|mari|femme)\b/i
};
// more ways to say "don't tell", used only when the secrecy sign didn't fire (they are highlighted as part of this sign)
const KINSQ = {
 en:"\\b(not to|n'?t|never) (tell|mention (it|this|anything) to|say anything to) (anyone|anybody|(my|his|her|your|their|our) (mom|mum|mother|dad|father|parents|family|wife|husband|kids|children)|the family)\\b|\\bkeep (it|this) (quiet|between (us|you and me)|a secret|secret|to yourself)\\b|\\b(begged|asked|told) me not to tell\\b",
 es:"\\bno (le |les )?(digas?|diga|dijera|dijeras|cuentes?|cuente|contara) (nada )?a (nadie|mis? (mama|papa|madre|padre|esposa|esposo|familia|padres|papas)|sus? (padres|papas|mama|papa))\\b|\\bque no se entere nadie\\b",
 vi:"\\b(dung|khong duoc) (de|cho) (bo me|ba me|cha me|ai) (chau |con )?biet\\b",
 zh:"(别|不要|千万别)(让)?(我)?(爸妈|父母|家里人|任何人)知道",
 tl:"\\b(walang dapat makaalam|huwag ipaalam kahit kanino)\\b",
 ko:"(아무도|아무한테도)모르게|비밀로해",
 pt:"\\b(nao|nem) (conta|conte|fala|fale|diga|diz)\\b[^.!?\\n]{0,6}\\b(pra|para|a|ao)( a| o)? (minha mae|meu pai|meus pais|mae|pai|ninguem)\\b",
 ru:"(маме|папе|родителям|никому)"+RG+"{0,6}(ни слова|не говори|не рассказывай)",
 ar:"(لا|ما) (تخبري|تخبر|تقولي|تقول) (امي|ابي|امك|ابوك|اهلي|اهلك)",
 ht:"\\bpa di (manman|papa) (m|mwen) (anyen)?\\b",
 hi:"(किसी को|मम्मी को|पापा को|घर पर|घर में|kisi ko|mummy ko|papa ko|ghar par|ghar pe|ghar mein) (भी |bhi )?(मत|न|mat|na) (बताना|बताओ|बताएं|बोलना|batana|batao|bolna)|(किसी को|kisi ko) (पता नहीं चलना चाहिए|pata nahi chalna chahiye)",
 fr:"\\bne (le |lui |leur )?(dis|dites) (rien )?a (personne|maman|papa|mes parents|ma mere|mon pere|la famille)\\b|\\b(garde|gardez) (ca|cela|le) (pour toi|pour vous|secret)\\b|\\bpersonne ne doit (le )?savoir\\b"
};
{
 const r = {id:'kintrouble', w:3, t:KIN_EN.t, y:KIN_EN.y, re: KINRE.en.map(R).concat(KINRE.es.map(E))};
 for (const lg of ['vi','zh','tl','ko','pt','ru','ar','ht','hi','fr']) r.re.push(...KINRE[lg].map(s => XL(lg === 'ru' ? RB + '(?:' + s + ')' : lg === 'ar' ? AB + '(?:' + afs(s) + ')' : lg === 'ht' || lg === 'fr' ? fold(s) : lg === 'hi' ? hfs(s) : s, lg)));
 RULES.push(r);
}
// r11a: sellers and landlords who want payment that is hard to undo before you get anything (sellerpay), task and "online
// job" scams that want a top-up, deposit, fee or tax before you can get your earnings (taskpay), and fake jobs that have you
// pass money or packages on for them: a check to deposit and money sent on to a "vendor", reshipping, payments through
// your account (jobmule). Also more ways of saying signs that were already there: a shop that can't take cards right now
// (shoppay), "payment by ... only" (onlypay), pay per task or per order, a pay range per day and a recruiter who wants to
// talk on WhatsApp or Telegram (job), and more product words and brands in fake-shop web addresses (shopname).
// Everything r11a adds is behind R11A (same-r11a.js and the older same-*.js checks turn it off through r11a-off.js to show
// that nothing else changed). Some patterns count only with a second word somewhere in the message (a payment app, a
// "no refunds", a job word); they are kept as a separate rule and turned into their sign after the rules run (r11aKeep).
// Patterns run like the other sign rules: English on the text, Spanish on the accent-folded copy, the others on their own
// copies and only when that language is on. Every gap is bounded.
const R11A = true;
const SHOPB11 = [
 ['Timberland',['timberland'],['timberland.com']],['Oakley',['oakley'],['oakley.com']],['Carhartt',['carhartt'],['carhartt.com']],
 ['Tory Burch',['toryburch'],['toryburch.com']],['Ralph Lauren',['ralphlauren','polo'],['ralphlauren.com']],['Under Armour',['underarmour'],['underarmour.com']],
 ['Hydro Flask',['hydroflask'],['hydroflask.com']],['Vitamix',['vitamix'],['vitamix.com']],['Traeger',['traeger'],['traeger.com']],
 ['Solo Stove',['solostove'],['solostove.com']],['ASICS',['asics'],['asics.com']],['Salomon',['salomon'],['salomon.com']]
];
// product words a fake shop's name may join to a brand (hokaoutletshoes, pandorajewelryclearance); a name still needs a shop
// word or a cheap ending to count, as before
const SHOPPROD = 'shoes|shoe|sneakers|sneaker|boots|boot|bags|bag|handbags|handbag|purses|purse|jewelry|jewellery|jewels|watches|watch|apparel|clothing|clothes|wear|kicks|jackets|jacket|coats|coat|sunglasses|glasses|eyewear|cookware|kitchen|bottles|tumblers|toys|charms|zapatos|tenis|bolsos|bolsas|ropa|joyas|relojes';
const SHOPLURES11 = new RegExp('^(?:' + SHOPW + '|' + SHOPPROD + '|' + LURE + '|us|usa|online|\\d)*$');
const SPAY = '(zelle|cash ?app|venmo|apple pay|paypal|chime|gift ?cards?|(apple|google play|steam|amazon|itunes|ebay|target|walmart) (gift )?cards?|bitcoin|btc|crypto\\w*|usdt|tether|wire( transfer)?|bank transfer|western union|moneygram)';
// SPAYS: payment apps, gift cards, crypto and wire (not PayPal, Apple Pay or a bank transfer, which honest shops take);
// SPAYH: only the ones an honest seller almost never asks for
const SPAYS = '(zelle|cash ?app|venmo|gift ?cards?|(apple|google play|steam|amazon|itunes|ebay|target|walmart) (gift )?cards?|bitcoin|btc|crypto\\w*|usdt|tether|wire( transfer)?|western union|moneygram)';
const SPAYH = '(gift ?cards?|(apple|google play|steam|amazon|itunes|ebay|target|walmart) (gift )?cards?|bitcoin|btc|crypto\\w*|usdt|tether|wire( transfer)?|western union|moneygram|friends (and|&) family)';
const SPAYSE = '(zelle|cash ?app|venmo|tarjetas? de regalo|bitcoin|btc|cripto\\w*|usdt|giro( bancario)?|western union|moneygram)';
const SPAYHE = '(tarjetas? de regalo|bitcoin|btc|cripto\\w*|usdt|giro( bancario)?|western union|moneygram|amigos y familia)';
const SPAYE = '(zelle|cash ?app|venmo|apple pay|paypal|tarjetas? de regalo|bitcoin|btc|cripto\\w*|usdt|transferencia( bancaria)?|giro( bancario)?|western union|moneygram)';
const R11_EN = {
 sellerpay: {t:'A seller or landlord wants payment that’s hard to undo, before you get anything', y:'Fake sellers and landlords ask you to pay first by Zelle, Cash App, Venmo “friends and family”, gift cards, wire or crypto, often with “no refunds”. That money is very hard to get back. See the item or home in person first, or use the site’s own checkout or a credit card.'},
 taskpay: {t:'It wants you to pay or top up before you can get your earnings', y:'Task and “online job” scams show you fake earnings, then say you must top up, recharge, deposit or pay a fee or tax to unlock tasks or withdraw. You lose every payment, and they keep asking for more. A real job never makes you pay to get paid.'},
 jobmule: {t:'The “job” has you handle money or packages for them', y:'Fake jobs send you a check to deposit and have you send money on to a “vendor”, or have you receive and reship packages, or pass payments through your account. The check bounces later and you owe the bank, and the packages or money are often stolen, which can get you in legal trouble. Don’t deposit checks or forward money or packages for an employer you haven’t met.'}
};
const R11_TR = {
 es: {
  sellerpay: {t:'Un vendedor o arrendador quiere un pago difícil de deshacer antes de que usted reciba algo', y:'Los vendedores y arrendadores falsos piden que pague primero por Zelle, Cash App, Venmo “amigos y familia”, tarjetas de regalo, giro o cripto, muchas veces “sin reembolsos”. Ese dinero es muy difícil de recuperar. Vea el artículo o la vivienda en persona primero, o use el sistema de pago del sitio o una tarjeta de crédito.'},
  taskpay: {t:'Le pide pagar o recargar antes de poder cobrar sus ganancias', y:'Las estafas de “tareas” y “trabajos en línea” le muestran ganancias falsas y luego dicen que debe recargar, depositar o pagar una tarifa o impuesto para desbloquear tareas o retirar. Pierde cada pago y siempre piden más. Un trabajo real nunca le hace pagar para cobrar.'},
  jobmule: {t:'El “trabajo” le pide manejar dinero o paquetes para ellos', y:'Los trabajos falsos le mandan un cheque para depositar y le piden enviar dinero a un “proveedor”, o recibir y reenviar paquetes, o pasar pagos por su cuenta. El cheque rebota después y usted le debe al banco, y los paquetes o el dinero suelen ser robados, lo que puede meterle en problemas legales. No deposite cheques ni reenvíe dinero o paquetes para un empleador que no conoce en persona.'}
 },
 vi: {
  sellerpay: {t:'Người bán hoặc chủ nhà đòi trả tiền khó lấy lại trước khi quý vị nhận được gì', y:'Người bán và chủ nhà giả bảo quý vị trả trước qua Zelle, Cash App, Venmo “bạn bè và gia đình”, thẻ quà tặng, chuyển khoản hay tiền mã hóa, thường kèm “không hoàn tiền”. Số tiền đó rất khó lấy lại. Hãy xem tận mắt món hàng hoặc căn nhà trước, hoặc trả qua trang thanh toán của trang web hay bằng thẻ tín dụng.'},
  taskpay: {t:'Bảo quý vị trả tiền hoặc nạp tiền trước rồi mới rút được tiền kiếm được', y:'Lừa đảo “làm nhiệm vụ” và “việc làm online” cho quý vị thấy tiền lời giả, rồi nói phải nạp tiền, đặt cọc hoặc trả phí hay thuế để mở khóa nhiệm vụ hoặc rút tiền. Mỗi lần trả là mất, và họ luôn đòi thêm. Việc làm thật không bao giờ bắt quý vị trả tiền để được trả lương.'},
  jobmule: {t:'“Công việc” bảo quý vị nhận tiền hoặc hàng rồi chuyển đi giúp họ', y:'Việc làm giả gửi cho quý vị một tấm séc để gửi vào ngân hàng rồi bảo chuyển tiền cho “nhà cung cấp”, hoặc nhận và gửi lại hàng hóa, hoặc cho tiền đi qua tài khoản của quý vị. Tấm séc sau đó bị trả lại và quý vị nợ ngân hàng; hàng và tiền thường là đồ ăn cắp, có thể làm quý vị gặp rắc rối pháp lý. Đừng gửi séc hay chuyển tiền, hàng hóa giúp chủ mà quý vị chưa gặp mặt.'}
 },
 zh: {
  sellerpay: {t:'卖家或房东要您先用难以撤回的方式付款', y:'假卖家和假房东会要您先用Zelle、Cash App、Venmo“朋友和家人”、礼品卡、电汇或加密货币付款，还常说“不退款”。这样付出去的钱很难拿回来。请先亲眼看到东西或房子，或者用网站自己的结账方式或信用卡付款。'},
  taskpay: {t:'要您先充值或付钱，才能拿到您赚的钱', y:'“做任务”和“网上兼职”诈骗会给您看假的收入，然后说必须充值、存钱或交手续费、税款才能解锁任务或提现。每次付的钱都会损失，他们还会一直要更多。真正的工作绝不会让您付钱才能拿工资。'},
  jobmule: {t:'这份“工作”要您替他们经手钱或包裹', y:'假工作会寄给您一张支票让您存入，再让您把钱转给“供应商”，或者让您收包裹再转寄，或者让钱经过您的账户。支票之后会被退回，您要欠银行钱；包裹和钱常常是偷来的，可能让您惹上法律麻烦。不要替没见过面的雇主存支票、转钱或转寄包裹。'}
 },
 tl: {
  sellerpay: {t:'Gusto ng nagbebenta o landlord ng bayad na mahirap bawiin bago kayo makatanggap ng kahit ano', y:'Pinapabayad muna kayo ng pekeng nagbebenta at landlord sa Zelle, Cash App, Venmo “friends and family”, gift cards, wire o crypto, madalas may “walang refund”. Napakahirap bawiin ng perang iyon. Tingnan muna nang personal ang item o bahay, o gamitin ang sariling checkout ng site o credit card.'},
  taskpay: {t:'Pinapabayad o pinapa-top up kayo bago makuha ang kinita ninyo', y:'Nagpapakita ng pekeng kita ang mga “task” at “online job” scam, tapos sasabihing kailangan ninyong mag-top up, mag-deposit o magbayad ng fee o tax para ma-unlock ang tasks o maka-withdraw. Mawawala ang bawat bayad, at lagi silang hihingi pa. Hindi kayo pababayarin ng totoong trabaho para lang mabayaran.'},
  jobmule: {t:'Pinapahawak kayo ng “trabaho” ng pera o package para sa kanila', y:'Nagpapadala ang pekeng trabaho ng tseke na idedeposito ninyo, tapos papapadalhin kayo ng pera sa isang “vendor”, o papatanggapin at papapadalhin ulit ng mga package, o padadaanin ang bayad sa account ninyo. Tatalbog ang tseke at kayo ang may utang sa bangko, at madalas nakaw ang mga package o pera, kaya puwede kayong magkaproblema sa batas. Huwag magdeposito ng tseke o magpasa ng pera o package para sa employer na hindi pa ninyo nakikita nang personal.'}
 },
 ko: {
  sellerpay: {t:'판매자나 집주인이 물건을 받기 전에 되돌리기 어려운 방법으로 돈을 먼저 보내라고 합니다', y:'가짜 판매자와 가짜 집주인은 Zelle, Cash App, Venmo “친구 및 가족”, 기프트카드, 송금, 암호화폐로 먼저 돈을 보내라고 하고, “환불 불가”라고 하는 일이 많습니다. 이렇게 보낸 돈은 되찾기가 매우 어렵습니다. 물건이나 집을 직접 먼저 보거나, 사이트 자체 결제나 신용카드를 쓰세요.'},
  taskpay: {t:'번 돈을 받으려면 먼저 돈을 내거나 충전하라고 합니다', y:'“미션”이나 “온라인 부업” 사기는 가짜 수익을 보여 준 다음, 미션을 풀거나 출금하려면 충전, 입금, 수수료나 세금을 내야 한다고 합니다. 낸 돈은 모두 잃고, 계속 더 요구합니다. 진짜 일자리는 돈을 받기 위해 돈을 내라고 하지 않습니다.'},
  jobmule: {t:'“일자리”가 그들 대신 돈이나 소포를 처리하라고 합니다', y:'가짜 일자리는 수표를 보내 입금하게 한 뒤 “업체”에 돈을 보내라고 하거나, 소포를 받아 다시 보내게 하거나, 내 계좌로 돈을 받아 넘기게 합니다. 수표는 나중에 부도 처리되어 은행에 빚을 지게 되고, 소포나 돈은 훔친 것인 경우가 많아 법적 문제가 생길 수 있습니다. 만나 본 적 없는 고용주를 위해 수표를 입금하거나 돈이나 소포를 넘기지 마세요.'}
 },
 pt: {
  sellerpay: {t:'Um vendedor ou proprietário quer um pagamento difícil de desfazer antes de você receber qualquer coisa', y:'Vendedores e proprietários falsos pedem que você pague antes por Zelle, Cash App, Venmo “amigos e família”, cartão-presente, transferência ou cripto, muitas vezes “sem reembolso”. Esse dinheiro é muito difícil de recuperar. Veja o produto ou o imóvel pessoalmente antes, ou use o pagamento do próprio site ou um cartão de crédito.'},
  taskpay: {t:'Pede que você pague ou recarregue antes de poder sacar seus ganhos', y:'Golpes de “tarefas” e “trabalho online” mostram ganhos falsos e depois dizem que você precisa recarregar, depositar ou pagar uma taxa ou imposto para liberar tarefas ou sacar. Você perde cada pagamento, e eles sempre pedem mais. Um trabalho de verdade nunca faz você pagar para receber.'},
  jobmule: {t:'O “trabalho” pede que você movimente dinheiro ou pacotes para eles', y:'Trabalhos falsos mandam um cheque para você depositar e pedem que envie dinheiro a um “fornecedor”, ou que receba e reenvie pacotes, ou que passe pagamentos pela sua conta. O cheque volta depois e você fica devendo ao banco, e os pacotes ou o dinheiro muitas vezes são roubados, o que pode trazer problemas com a justiça. Não deposite cheques nem repasse dinheiro ou pacotes para um empregador que você não conhece pessoalmente.'}
 },
 ru: {
  sellerpay: {t:'Продавец или арендодатель хочет оплату, которую трудно отменить, ещё до того, как вы что-то получите', y:'Поддельные продавцы и арендодатели просят заплатить заранее через Zelle, Cash App, Venmo «друзья и семья», подарочными картами, переводом или криптовалютой и часто пишут «без возврата». Такие деньги очень трудно вернуть. Сначала посмотрите вещь или жильё лично, или платите через оплату на самом сайте или кредитной картой.'},
  taskpay: {t:'Просит заплатить или пополнить баланс, чтобы получить заработок', y:'Мошенники с «заданиями» и «работой в интернете» показывают ненастоящий заработок, а потом говорят, что нужно пополнить баланс, внести депозит или заплатить комиссию или налог, чтобы открыть задания или вывести деньги. Каждый платёж пропадает, и они всё время просят ещё. Настоящая работа никогда не требует платить, чтобы получить зарплату.'},
  jobmule: {t:'«Работа» требует, чтобы вы пропускали через себя деньги или посылки', y:'Поддельные работодатели присылают чек, просят внести его на счёт и переслать деньги «поставщику», или принимать и переотправлять посылки, или пропускать платежи через ваш счёт. Чек потом не проходит, и вы остаётесь должны банку, а посылки и деньги часто краденые — это может обернуться проблемами с законом. Не вносите чеки и не пересылайте деньги или посылки для работодателя, которого вы не видели лично.'}
 },
 ar: {
  sellerpay: {t:'بائع أو مؤجر يريد دفعاً يصعب استرجاعه قبل أن تستلم أي شيء', y:'البائعون والمؤجرون المزيفون يطلبون أن تدفع أولاً عبر Zelle أو Cash App أو Venmo «الأصدقاء والعائلة» أو بطاقات هدايا أو حوالة أو عملات رقمية، وكثيراً ما يقولون «لا استرداد». هذا المال يصعب جداً استرجاعه. شاهد الغرض أو المسكن بنفسك أولاً، أو استخدم الدفع في الموقع نفسه أو بطاقة ائتمان.'},
  taskpay: {t:'يطلب أن تدفع أو تشحن رصيداً قبل أن تحصل على أرباحك', y:'احتيال «المهام» و«العمل عبر الإنترنت» يعرض عليك أرباحاً وهمية، ثم يقول إن عليك أن تشحن رصيداً أو تودع مبلغاً أو تدفع رسوماً أو ضريبة لفتح المهام أو للسحب. كل دفعة تضيع، ويطلبون المزيد دائماً. العمل الحقيقي لا يطلب منك أن تدفع لتحصل على أجرك.'},
  jobmule: {t:'«الوظيفة» تطلب أن تمرر أموالاً أو طروداً لصالحهم', y:'الوظائف المزيفة ترسل لك شيكاً لتودعه ثم تطلب أن تحول المال إلى «مورد»، أو أن تستلم طروداً وتعيد شحنها، أو أن تمرر مدفوعات عبر حسابك. يُرفض الشيك لاحقاً وتصبح مديناً للبنك، والطرود أو الأموال كثيراً ما تكون مسروقة، وقد يعرضك ذلك لمشاكل قانونية. لا تودع شيكات ولا تحول أموالاً أو طروداً لصاحب عمل لم تقابله.'}
 },
 ht: {
  sellerpay: {t:'Yon vandè oswa yon mèt kay vle w peye yon fason ki difisil pou anile anvan ou resevwa anyen', y:'Fo vandè ak fo mèt kay mande w peye davans pa Zelle, Cash App, Venmo “friends and family”, kat kado, transfè oswa kripto, souvan ak “pa gen ranbousman”. Lajan sa a difisil anpil pou jwenn tounen. Gade atik la oswa kay la ou menm anvan, oswa sèvi ak sistèm peman sit la oswa yon kat kredi.'},
  taskpay: {t:'Li mande w peye oswa rechaje anvan ou ka jwenn lajan ou fè', y:'Eskwokri “tach” ak “travay sou entènèt” montre w fo lajan ou fè, epi yo di fòk ou rechaje, depoze oswa peye yon frè oswa yon taks pou debloke tach yo oswa pou retire lajan. Ou pèdi chak peman, epi yo toujou mande plis. Yon vrè travay pa janm fè w peye pou w jwenn peman w.'},
  jobmule: {t:'“Travay” la mande w okipe lajan oswa koli pou yo', y:'Fo travay voye yon chèk pou w depoze epi mande w voye lajan bay yon “founisè”, oswa resevwa koli epi voye yo ankò, oswa fè peman pase nan kont ou. Chèk la ap rebondi apre e w ap dwe bank lan, epi koli yo oswa lajan an souvan se vòlè yo vòlè l, sa ka mete w nan pwoblèm ak lalwa. Pa depoze chèk ni voye lajan oswa koli pou yon patwon ou pa janm rankontre.'}
 },
 hi: {
  sellerpay: {t:'विक्रेता या मकान-मालिक कुछ मिलने से पहले ऐसा भुगतान माँगता है जिसे वापस लेना मुश्किल है', y:'नकली विक्रेता और मकान-मालिक पहले Zelle, Cash App, Venmo “friends and family”, गिफ़्ट कार्ड, वायर या क्रिप्टो से भुगतान माँगते हैं, और अक्सर कहते हैं “रिफ़ंड नहीं होगा”। ऐसे भेजा पैसा वापस मिलना बहुत मुश्किल है। पहले सामान या घर खुद देखें, या साइट के अपने चेकआउट या क्रेडिट कार्ड से भुगतान करें।'},
  taskpay: {t:'यह कहता है कि अपनी कमाई पाने से पहले पैसे भरें या रिचार्ज करें', y:'“टास्क” और “ऑनलाइन जॉब” वाले धोखेबाज़ नकली कमाई दिखाते हैं, फिर कहते हैं कि टास्क खोलने या पैसे निकालने के लिए रिचार्ज, डिपॉज़िट या फ़ीस या टैक्स भरना होगा। हर भुगतान डूब जाता है, और वे और माँगते रहते हैं। असली नौकरी कभी पैसे पाने के लिए पैसे नहीं माँगती।'},
  jobmule: {t:'“नौकरी” आपसे उनके लिए पैसे या पार्सल आगे पहुँचाने को कहती है', y:'नकली नौकरियाँ आपको चेक भेजकर जमा करवाती हैं और फिर किसी “वेंडर” को पैसे भेजने को कहती हैं, या पार्सल लेकर दोबारा भेजने को, या आपके खाते से पैसे आगे भिजवाने को। चेक बाद में बाउंस हो जाता है और आप बैंक के कर्ज़दार बन जाते हैं, और पार्सल या पैसे अक्सर चोरी के होते हैं, जिससे आप कानूनी मुसीबत में पड़ सकते हैं। जिस मालिक से कभी मिले नहीं, उसके लिए चेक जमा न करें और न पैसे या पार्सल आगे भेजें।'}
 },
 fr: {
  sellerpay: {t:'Un vendeur ou un propriétaire veut un paiement difficile à annuler avant que vous ne receviez quoi que ce soit', y:'Les faux vendeurs et faux propriétaires demandent de payer d’avance par Zelle, Cash App, Venmo « amis et famille », virement Interac, cartes cadeaux, virement ou crypto, souvent « sans remboursement ». Cet argent est très difficile à récupérer. Voyez l’article ou le logement en personne d’abord, ou payez par le système de paiement du site ou par carte de crédit.'},
  taskpay: {t:'Il vous demande de payer ou de recharger avant de pouvoir toucher vos gains', y:'Les arnaques aux « tâches » et aux « emplois en ligne » vous montrent de faux gains, puis disent que vous devez recharger, déposer ou payer des frais ou une taxe pour débloquer des tâches ou retirer votre argent. Chaque paiement est perdu, et ils en demandent toujours plus. Un vrai emploi ne vous fait jamais payer pour être payé.'},
  jobmule: {t:'L’« emploi » vous fait manier de l’argent ou des colis pour eux', y:'Les faux emplois vous envoient un chèque à déposer, puis vous font envoyer de l’argent à un « fournisseur », ou recevoir et réexpédier des colis, ou faire passer des paiements par votre compte. Le chèque est refusé plus tard et vous devez l’argent à la banque, et les colis ou l’argent sont souvent volés, ce qui peut vous causer des ennuis avec la justice. Ne déposez pas de chèques et ne transférez pas d’argent ou de colis pour un employeur que vous n’avez jamais rencontré.'}
 }
};
// the patterns, per rule: [id, weight, English, Spanish, {other languages}]. An id that starts with _r11c_ is a pattern
// that counts only with its second word (R11CUE below); r11aKeep turns it into its sign or drops it.
const R11RE = [
 ['sellerpay', 3, [
  // gift card codes for an item
  "\\bsend (me )?(the |your )?(gift ?card )?(codes?|pins?|card numbers?|numbers on the back)\\b[^.!?\\n]{0,40}\\b(and|then|so)\\b[^.!?\\n]{0,10}\\b(i|we)('ll| will| can)? (ship|send|mail|deliver)\\b",
  // a payment for the full price, and the seller sends it
  "\\b(wire|zelle|venmo|cash ?app|transfer|send|pay)( me)? (the )?(full|whole|total|entire) (amount|payment|price|balance)\\b[^.!?\\n]{0,30}\\b(and|then)\\b[^.!?\\n]{0,10}\\b(i|we)('ll| will) (ship|send|mail|deliver|courier)\\b",
  // a payment app to hold or reserve an item or a pet
  "\\b(zelle|cash ?app|venmo)( me)?\\b[^.!?\\n]{0,40}\\bto (hold|reserve|secure|save) (it|her|him|the (item|puppy|kitten|dog|pet|apartment|house|unit|car|tickets?|couch|sofa|bike|phone|laptop))\\b|\\b(deposit|payment)\\b[^.!?\\n]{0,40}\\b(by|through|via|with|on|over) (zelle|cash ?app|venmo|apple pay|paypal|gift cards?)\\b[^.!?\\n]{0,40}\\bto (hold|reserve|secure|save)\\b",
  // a shop: pay by app and your order ships
  "\\b(pay|paying|payment|send|sending|transfer)\\w*\\b[^.!?\\n]{0,40}\\b"+SPAYS+"\\b[^.!?\\n]{0,60}\\b(and|then|so|once)\\b[^.!?\\n]{0,10}\\b(your|the) (order|item|package|purchase|product|parcel)s? (will|can|ships?|goes|is shipped|gets shipped)\\b|\\b"+SPAYS+"\\b[^.!?\\n]{0,40}\\b(and|then|so|once)\\b[^.!?\\n]{0,10}\\bwe('ll| will| can)? (ship|send|process|release) (your|the) (order|item|package|purchase)"
 ], [
  "\\b(mand(e|a|ar)|envi(e|a|ar))(me|nos)? (los |las )?(codigos?|pines?|numeros de (la|las) tarjetas?)\\b[^.!?\\n]{0,40}\\by (se|te|le)? ?(lo |la |los |las )?(envio|mando|enviamos|mandamos)\\b",
  "\\b(deposito|anticipo|pago)\\b[^.!?\\n]{0,40}\\b(por|con|en|via|mediante) (zelle|cash ?app|venmo|paypal|tarjetas? de regalo)\\b[^.!?\\n]{0,40}\\bpara (apartar|reservar|separar|guardar)|\\bpara (apartar|reservar|separar|guardar)(lo|la|los|las)?\\b[^.!?\\n]{0,40}\\b(deposito|anticipo)\\b[^.!?\\n]{0,30}\\b(por|con|en|via) (zelle|cash ?app|venmo|paypal)\\b|\\b(zelle|cash ?app|venmo)\\b[^.!?\\n]{0,30}\\bpara (apartar|reservar|separar)(lo|la|los|las)?\\b",
  "\\b(pague|paga|pagar|envie|enviar|mande|mandar)\\b[^.!?\\n]{0,40}\\b"+SPAYSE+"\\b[^.!?\\n]{0,60}\\b(y|para que) (su|tu|el|la) (pedido|orden|articulo|paquete|producto|compra)( se)? (sale|saldra|se envia|sera enviad[oa]|se lo enviamos|llega|se despacha)"
 ], {}],
 // pay first, then I ship or show (counts with a payment app, gift cards, crypto, wire or "no refunds" in the message)
 ['_r11c_sp', 3, [
  "\\b(send|pay|payment|venmo|zelle|transfer|wire|the money|deposit)\\w*\\b[^.!?\\n]{0,50}\\b(first|up ?front|in advance|in full)\\b[^.!?\\n]{0,60}\\b(before|then|and|after|so)\\b[^.!?\\n]{0,25}(\\b(i|we)('ll| will| can| would| then)? ?(ship|mail|deliver|release|send (it|them|the (item|package|tickets?|keys))|drop (it|them) (off )?in the mail|show (it|you the (apartment|house|place|unit|room)))\\b|\\b(it|they|the \\w+)( will)? (go(es)? out|ships?|be (shipped|sent|mailed))\\b)",
  "\\b(pay|paid|payment|send|sent|money|deposit|funds)\\b[^.!?\\n]{0,40}\\bbefore (i|we) (can |will )?(ship|mail|deliver|release|send (it|them|the (item|package|tickets?|keys))|show (it|you the (apartment|house|place|unit|room)))\\b|\\b(payment|pay|paid)\\b[^.!?\\n]{0,40}\\bbefore (shipping|shipment|i ship|we ship)\\b",
  "\\b(don'?t|do not|never) (put|add|write|mention|include|type)\\b[^.!?\\n]{0,30}\\b(the item|item name|name of the item|(anything|something) about (the )?(item|purchase|sale|tickets?|order))\\b"
 ], [
  "\\b(pag(ue|a|ame|ueme|ar|o)|mand(e|a|ame|eme|ar)|envi(e|a|ame|eme|ar)|deposit(e|a|ar))\\b[^.!?\\n]{0,40}\\b(primero|por adelantado|antes|por anticipado)\\b[^.!?\\n]{0,40}\\b(te|le|se) (lo |la |los |las )(envio|mando|entrego|muestro|enseno)\\b",
  "\\b(pag(ar|ue|a|o)|deposito|dinero|envie|mande)\\b[^.!?\\n]{0,40}\\bantes de (que )?(lo |la |te lo |se lo |te la |se la )?(envie|envio|mande|enviar|mandar|entregar|ensenar|mostrar|enviarlo|mandarlo|enviarla|mandarla)\\b",
  "\\bno (ponga|pongas|escriba|escribas|agregue|agregues|mencione|menciones)\\b[^.!?\\n]{0,30}\\b(el articulo|nada (del|sobre el) (articulo|producto|pedido|boleto|venta))\\b"
 ], {
  vi:["\\b(chuyen khoan|ck|thanh toan|tra tien|gui tien|coc)\\b"+G+"{0,10}\\btruoc\\b"+G+"{0,40}\\b(gui hang|ship|giao hang|gui do|giao|gui)\\b"],
  zh:["先(付款|付钱|转账|打款|付全款|付定金|汇款)"+Z+"{0,10}(再|后|才|然后)"+Z+"{0,4}(发货|寄|发给|给你发)"],
  tl:["\\b(magbayad|bayad|bayaran|mag-?send|magpadala)\\b muna\\b"+G+"{0,40}\\bbago (ko |namin |ko po )?(ipadala|i-?ship|ipapadala|ibigay|ipasa|i-?deliver)\\b"],
  ko:["선입금(후|하시면|해주시면)?"+K+"{0,10}(발송|배송|보내)","(입금|송금|이체)(확인)?(후|되면|하시면)(바로)?(발송|배송)"],
  pt:["\\b(pag(ue|ar|a)|mand(e|a|ar)|transfir\\w*|envi(e|a|ar))\\b"+G+"{0,30}\\b(antes|primeiro|adiantado|antecipado)\\b"+G+"{0,30}\\b(eu |a gente )?(envi|mand|entreg|despach)\\w*","\\bpagar antes de (eu )?(enviar|mandar|entregar|despachar)\\b"],
  ru:["(после|только после) (полной |100% )?(предоплат|оплат|перевод|поступлени)"+RG+"{0,40}(отправ|вышл|выслать|отдам|покаж)","(отправ|вышл|отдам|покаж|отправк)[а-я]*"+RG+"{0,20}(только )?после (полной |100% )?(предоплат|оплат|перевод)"],
  ar:["(ادفع|ادفعي|حول|حولي|الدفع|التحويل)"+AG+"{0,20}(اولا|مقدما|قبل)"+AG+"{0,40}(ارسل|الارسال|الشحن|اشحن|التوصيل|اسلم|التسليم)"],
  ht:["\\bpeye (davans|avan|anvan|dabò|an avans)\\b"+HG+"{0,40}\\b(voye|anvwaye|ekspedye|bay)\\b"],
  hi:["(पहले|pehle|pahle)"+IG+"{0,25}(पेमेंट|payment|भुगतान|पैसे|paise)"+IG+"{0,50}(सामान|saman|भेजूंगा|भेजेंगे|bhejunga|bhejenge|डिलीवरी|delivery|शिप|ship)"],
  fr:["\\b(payez|payer|paiement|virement|envoyez l'argent)\\b"+FG+"{0,30}\\b(avant|d'abord|d'avance|a l'avance|en avance)\\b"+FG+"{0,40}\\b(envoi|expedi\\w*|livr\\w*|envoyer|j'envoie|je l'envoie|j'expedie)"]
 }],
 // "no refunds" (counts with a payment app, gift cards, crypto or wire in the message)
 ['_r11c_sp2', 3, [
  "\\b(no refunds?|non-?refundable|all sales (are )?final)\\b"
 ], [
  "\\b(no (hay|hago|doy|se hacen|aceptamos|acepto) (reembolsos?|devoluciones?)|sin (reembolsos?|devoluciones?)|no (es )?reembolsable)\\b"
 ], {
  vi:["\\bkhong (hoan|tra lai|hoan lai) tien\\b"], zh:["(不退款|概不退|不退不换)"], tl:["\\bwalang (refund|ibabalik)\\b"], ko:["환불(은|이)?(불가|안되|안됩|없)"],
  pt:["\\b(sem (reembolso|devolucao)|nao (ha|tem|faco|aceito) (reembolso|devolucao))\\b"], ru:["(возврат[а-я]* (нет|не будет)|без возврат)"],
  ar:["(لا يوجد استرداد|بدون استرداد|لا استرداد|غير قابل للاسترداد)"], ht:["\\b(pa gen ranbousman|pa ranbouse|san ranbousman)\\b"],
  hi:["(रिफंड नहीं|रिफ़ंड नहीं|refund nahi|refund nahin|पैसे वापस नहीं)"], fr:["\\b(aucun remboursement|pas de remboursement|non remboursable)\\b"]
 }],
 // "friends and family" on PayPal or Venmo, or marking the payment as one to a friend (counts with a sale word, and not
 // when the writer is the one paying)
 ['_r11c_sp3', 3, [
  "\\b(send|pay|mark|choose|select|use|do)\\b[^.!?\\n]{0,30}\\b(as |with |via |through |on )?(friends (and|&) family|f ?& ?f)\\b[^.!?\\n]{0,30}\\b(paypal|venmo)\\b|\\b(paypal|venmo)\\b[^.!?\\n]{0,40}\\b(friends (and|&) family|f ?& ?f|mark (it|the payment) as (a )?friends?)\\b|\\bmark (it|the payment) as (a )?(friends?|personal)( (and|&) family)?\\b"
 ], [
  "\\b(como )?amigos y familia(res)?\\b[^.!?\\n]{0,30}\\b(paypal|venmo)\\b|\\b(paypal|venmo)\\b[^.!?\\n]{0,30}\\b(amigos y familia(res)?|como amigos)\\b|\\bmarque(lo)? como (amigos|personal)\\b"
 ], {}],
 ['onlypay', 2, [
  "\\b(accept|accepting|take|taking)( payments?)? (in|by|with|via|through|thru) "+SPAYS+"( (or|and|/) "+SPAYS+")* only\\b|\\bpayments? (must|has to|have to|needs to|will have to) be (made |sent |done )?(in|by|with|via|through|using) "+SPAYS+"|\\b(only|just) (accept|take)( payments?)?( (by|through|with|via|in))? (apple|google play|steam|amazon|itunes) (gift )?cards?\\b|\\b(gift ?cards?|bitcoin|btc|usdt|crypto) only\\b"
 ], [
  "\\bel pago (debe|tiene que) (ser|hacerse) (por|con|en|via|mediante) "+SPAYSE+"|\\b(acepto|aceptamos|recibo) (pagos? )?(en|con|por) (bitcoin|usdt|cripto\\w*) (solamente|unicamente|nada mas)\\b"
 ], {
  zh:["只收(Zelle|Cash ?App|Venmo|转账|比特币|礼品卡|USDT)"],
  ko:["(계좌이체|송금|무통장입금|무통장)(으로|로)만(받|가능|결제|거래)"],
  ru:["(оплат[а-я]*|платеж[а-я]*) только (переводом|на карту|через|предоплат)|только (по )?предоплат"]
 }],
 // a shop that can't take cards right now (counts with a payment app and a shop word in the message)
 ['_r11c_shop', 3, [
  "\\b(credit |debit )?card (checkout|payments?|processor|processing|payment system|option)s? (is |are )?(temporarily |currently |still )?(down|unavailable|not available|not working|disabled|offline|under maintenance|broken)\\b|\\b(our|the) (card|credit card|payment) (processor|system|gateway) (is |are )?(temporarily |currently )?(down|broken|not working|offline|under maintenance)\\b"
 ], [
  "\\b(nuestro|el) (procesador|sistema) de (pagos?|tarjetas?) (esta|no) (caido|funciona|disponible|fuera de servicio)\\b|\\bel pago con tarjeta (no esta disponible|no funciona|esta (caido|desactivado|fuera de servicio))\\b"
 ], {}],
 ['taskpay', 4, [
  "\\b(top(ped)? ?up|top-up|recharg\\w*|deposit\\w*|add(ing)? (funds|money|\\$ ?\\d[\\d,.]*|\\d[\\d,.]* ?(usdt|usd|dollars))|pay(ing)?)\\b(?! (it|them|the (check|cheque)|your (pay)?(check|cheque)))[^.!?\\n]{0,50}\\b(to|so (that )?you can|in order to|before you can|then you can|and then|and you can|to be able to)\\b[^.!?\\n]{0,12}\\b(unlock|continue|start|resume|complete|finish|clear|reset|reactivate|activate|withdraw|cash out|release|receive|get|claim|access|upgrade)\\b[^.!?\\n]{0,30}\\b(tasks?|earnings|commissions?|withdrawals?|vip|profits?|payouts?|missions?|task account|work account|the next (set|round|level)|(remaining|combo|combination|next|pending|frozen) orders?)\\b",
  "\\b(withdraw(al|ing)? (of )?(your |the |my )?(earnings|commissions?|profits?|funds|income|salary)|cash(ing)? out (your |the )?(earnings|commissions?|profits?)|commissions?|profits?|vip|the next (set|round|level))\\b[^.!?\\n]{0,60}\\b(you )?(must|need to|have to|are required to|will need to|first need to|should)( first)? (top ?up|recharge|deposit|add (funds|money)|make a deposit|pay (a|an|the) (withdrawal|unlock|unlocking|activation|release|verification|processing|clearance|upgrade) fee|upgrade\\b[^.!?\\n]{0,25}\\bby (depositing|paying|topping up|recharging))\\b(?! (it|them|the (check|cheque)|your (pay)?(check|cheque)))",
  "\\b(combo|combination|lucky|merged) (orders?|tasks?)\\b[^\\n]{0,120}\\b(recharg\\w*|top ?up|deposit|negative balance)|\\b(premium|special|bonus) tasks?\\b[^\\n]{0,120}\\b(recharg\\w*|top ?up|negative balance)|\\b(balance|account)\\b[^.!?\\n]{0,30}(-\\s?\\$ ?\\d|\\$ ?-\\d|negative)[^\\n]{0,80}\\b(recharg\\w*|top ?up)",
  "\\bpay\\b[^.!?\\n]{0,30}\\b(\\d+ ?% )?(tax|fee)s?\\b[^.!?\\n]{0,40}\\b(first|before)\\b[^.!?\\n]{0,40}\\b(funds|earnings|withdrawal|profits?|money|commissions?)\\b[^.!?\\n]{0,20}\\b(released|unlocked|unfrozen|paid out|available|withdrawn)\\b",
  "\\b(deposit|top-?up|recharge|amount|principal)\\b[^.!?\\n]{0,40}\\b(returned|refunded|paid back|given back|credited back)\\b[^.!?\\n]{0,30}\\b(commissions?|earnings|profits?)\\b|\\b(commissions?|earnings|profits?)\\b[^.!?\\n]{0,40}\\b(paid back|returned|refunded)\\b[^.!?\\n]{0,20}\\b(with|along with|plus) (the |your )?(deposit|top-?up|recharge|principal)\\b"
 ], [
  "\\b(recargu?e\\w*|recargar|recarga|deposit(e|a|ar|o)|pag(ue|a|ar)|agreg(ue|ar) (fondos|dinero|saldo))\\b[^.!?\\n]{0,50}\\b(para|y (asi )?(podra|podras|pueda|puedas))\\b[^.!?\\n]{0,15}\\b(desbloquear|continuar|seguir|completar|terminar|retirar|cobrar|liberar|recibir|activar|reactivar|subir)\\b[^.!?\\n]{0,30}\\b(tareas?|ganancias|comision(es)?|sueldo|salario|retiros?|nivel|vip|cuenta de tareas)\\b",
  "\\b(retirar|cobrar|sacar)\\b[^.!?\\n]{0,40}\\b(ganancias|comision(es)?|dinero|fondos|saldo|sueldo)\\b[^.!?\\n]{0,40}\\b(debe|tiene que|tienes que|necesita|necesitas|debes|hay que)( primero)? (recargar|depositar|pagar|hacer un deposito|agregar)\\b",
  "\\b(saldo (es |esta )?negativo|pedido (combinado|combo|premium|de la suerte))\\b[^\\n]{0,120}\\b(recarg\\w*|deposit\\w*)"
 ], {
  vi:["\\bnap (them )?(tien )?"+G+"{0,40}\\bde (mo khoa|rut|hoan thanh (don|nhiem vu)|lam (tiep )?nhiem vu|nhan (hoa hong|tien))","\\b(rut tien|rut hoa hong|rut)\\b"+G+"{0,40}\\b(phai|can|bat buoc)\\b"+G+"{0,15}\\bnap\\b"],
  zh:["(提现|取款|出金|领取佣金|提取佣金|提款)"+Z+"{0,20}(需要|必须|要|得)?(先)?(充值|缴纳|交钱|存入|入金|补单|补足)","(充值|存入|入金)"+Z+"{0,20}(才能|方可|即可|后才能|再)?"+Z+"{0,6}(提现|继续(做)?任务|解冻|激活|领取佣金)"],
  tl:["\\b(mag-?deposit|magdeposito|mag-?top ?up|mag-?recharge|magbayad|mag-?cash ?in)\\b"+G+"{0,40}\\bpara (ma-?)?(withdraw|unlock|i-?unlock|makuha|ma-?claim|ituloy|mabuksan)\\b","\\b(ma-?withdraw|mag-?withdraw|withdraw)\\b"+G+"{0,40}\\b(kailangan|dapat)\\b"+G+"{0,25}\\b(mag-?deposit|magdeposito|mag-?top ?up|magbayad|mag-?recharge)\\b"],
  ko:["(출금|인출|수익금|수당|커미션)"+K+"{0,30}(충전|입금|예치)(해야|하셔야|하세요|해주세요|필요|후)","(충전|입금|예치)"+K+"{0,30}(잠금해제|출금|미션|과제|다음단계)"],
  pt:["\\b(sac(ar|ue)|retirar|resgatar|liberar|desbloquear)\\b"+G+"{0,50}\\b(precisa|deve|tem que|e necessario|primeiro)\\b"+G+"{0,30}\\b(recarg\\w*|deposit\\w*|pag(ar|ue)|transferi\\w*|fazer um deposito|faca (uma recarga|um deposito|um pagamento))","\\b(recarg|deposit|pag)\\w*\\b"+G+"{0,40}\\bpara (sacar|desbloquear|liberar|continuar|resgatar)\\b"+G+"{0,30}\\b(tarefas|ganhos|comissao|comissoes|saque|salario|lucros?)\\b"],
  ru:["(вывести|вывода|вывод|снять)"+RG+"{0,40}(нужно|необходимо|надо|должны|следует)"+RG+"{0,20}(пополнить|внести|оплатить|перевести|сделать депозит|заплатить)","(пополн|внес|внест|оплат|заплат)[а-я]*"+RG+"{0,40}(для (разблокировк|вывод|продолжени|активац)|чтобы (вывести|разблокировать|продолжить|получить (заработ|выплат|комисс)))"],
  ar:["(لسحب|سحب|لاستلام|لصرف)"+AG+"{0,40}(يجب|لازم|عليك|يلزم)"+AG+"{0,20}(تشحن|تودع|تدفع|ايداع|شحن|دفع)"],
  ht:["\\b(retire|pran|touche) (lajan|kòb|komisyon)\\b"+HG+"{0,40}\\b(fòk|fò|dwe|bezwen|oblije)\\b"+HG+"{0,20}\\b(depoze|peye|rechaje|mete|voye)\\b","\\b(depoze|peye|rechaje)\\b"+HG+"{0,40}\\bpou (debloke|retire|kontinye)\\b"],
  hi:["(निकालने|निकालना|withdraw karne|withdraw karna|nikalne|nikalna|विदड्रॉ|विड्रॉ)"+IG+"{0,40}(रिचार्ज|recharge|डिपॉजिट|deposit|जमा कर|jama kar|टॉप ?अप|top ?up)","(रिचार्ज|recharge|डिपॉजिट|deposit|जमा)"+IG+"{0,40}(अनलॉक|unlock)"],
  fr:["\\b(retirer|debloquer|retrait|recuperer)\\b"+FG+"{0,50}\\b(devez|faut|doit|devrez|necessaire|d'abord)\\b"+FG+"{0,30}\\b(recharger|deposer|payer|verser|effectuer un depot|faire un depot)\\b","\\b(recharg|depos|pay|vers)\\w*\\b"+FG+"{0,40}\\bpour (debloquer|retirer|liberer|continuer|recuperer)\\b"+FG+"{0,30}\\b(taches|gains|commissions?|retrait|salaire|profits?)\\b"]
 }],
 ['jobmule', 3, [
  "\\b(receive|accept|collect|process)\\b[^.!?\\n]{0,40}\\b(payments?|money|funds|transfers|deposits)\\b[^.!?\\n]{0,40}\\b(into|to|in|through) your (own |personal )?(bank )?(account|cash ?app|zelle|paypal|venmo)\\b[^.!?\\n]{0,120}\\b(forward|transfer|send|wire|pass|move)\\w* (them|it|the (money|funds|payments?))( on| back)? to (us|our|me|my|the company|a third|another|the (company|suppliers?|vendors?|clients?))\\b"
 ], [
  "\\b(recib(ir|a|e|ira)|aceptar)\\b[^.!?\\n]{0,40}\\b(pagos|dinero|fondos|transferencias)\\b[^.!?\\n]{0,30}\\ben su (propia )?cuenta\\b[^.!?\\n]{0,100}\\b(reenvi|transfier|envi|mand)\\w*"
 ], {}],
 // reshipping, and an equipment "vendor" (each counts with its second word: a job word, or a check or payment app)
 ['_r11c_ship', 3, [
  "\\b(receive|accept|collect|get)\\b[^.!?\\n]{0,40}\\b(packages?|parcels?|shipments?|boxes|merchandise)\\b[^\\n]{0,160}?\\b(re-?ship\\w*|reship\\w*|re-?label\\w*|relabel\\w*|re-?pack\\w*|repackag\\w*|forward (them|the (packages?|parcels?|items?))|ship (them|the (packages?|parcels?)) (out|on|to))\\b"
 ], [
  "\\b(recib(e|ir|a|ira)|aceptar)\\b[^.!?\\n]{0,40}\\b(paquetes|paqueteria|envios|cajas|mercancia)\\b[^\\n]{0,160}?\\b(reenvi\\w*|reempac\\w*|reetiquet\\w*|(vuelve|volver) a (enviar|empacar|etiquetar)|los vuelve a (enviar|empacar))"
 ], {}],
 ['_r11c_vendor', 3, [
  "\\b(buy|purchase|order|get)\\b[^.!?\\n]{0,30}\\b(equipment|laptop|computer|software|supplies|office supplies|work kit|starter kit|home office)\\b[^.!?\\n]{0,40}\\b(from|through|with) (our|the|a|an|my) (\\w+ )?(vendor|supplier|provider|merchant)\\b|\\b(send|pay|transfer|zelle|wire)\\b[^.!?\\n]{0,40}\\b(to )?our (\\w+ ){0,2}(vendor|supplier|provider)\\b"
 ], [
  "\\b(compr(e|a|ar)|pagu?e)\\b[^.!?\\n]{0,40}\\b(equipo|computadora|laptop|software|materiales|suministros)\\b[^.!?\\n]{0,40}\\b(a|con|de) (nuestro|el|un) (\\w+ )?(proveedor|vendedor)\\b|\\b(mand(e|a|ar)|envi(e|a|ar)|pagu?e|transfier\\w*|zelle)\\b[^.!?\\n]{0,50}\\b(a )?(nuestro|el|un) (\\w+ ){0,2}proveedor\\b"
 ], {}],
 ['job', 3, [
  "\\bearn\\w* (up to )?\\$?\\d[\\d,.]*\\+? ?(usd |dollars )?(per|for (each|every)|a|each|every) (\\d+ )?(tasks?|ratings?|reviews?|likes?|videos?|apps?)\\b",
  "\\b(liking|rating|reviewing|boosting|following|subscribing to) (\\w+ )?(videos|products|apps|hotels|posts|channels|accounts|restaurants|movies)\\b[^.!?\\n]{0,60}(\\$|\\bearn|\\bpaid\\b|\\bcommission|\\bincome)|(\\$\\d|\\bearn\\w*|\\bget paid|\\bcommission)[^.!?\\n]{0,40}\\b(by |for )(liking|rating|reviewing|boosting|following|subscribing to) (\\w+ )?(videos|products|apps|hotels|posts|channels|accounts|restaurants|movies)\\b",
  "\\b(recruit\\w*|hr|human resources|hiring (manager|team))\\b[^.!?\\n]{0,40}\\b(on|via|through|over|using)(?= (whatsapp|telegram|signal|wechat)\\b)|\\b(the |an |your )?interview (will be |is )?(held |conducted |done )?(on|via|through|over)(?= (whatsapp|telegram|signal)\\b)|\\binterview you (on|via|through|over)(?= (whatsapp|telegram|signal)\\b)"
 ], [
  "\\bgan(e|a|ar|as) \\$?\\d[\\d,.]* (dolares )?(por|cada|para cada) (\\d+ )?(pedido|orden|tarea|calificacion|resena|like|video|producto)s?\\b",
  "\\b(calificando|resenando|dando like a|dando me gusta a|siguiendo) (\\w+ )?(videos|productos|aplicaciones|hoteles|publicaciones|canales|cuentas)\\b[^.!?\\n]{0,60}(\\$|\\bgan|\\bpag|\\bcomision)",
  "\\b(reclutador\\w*|recursos humanos|rr\\.? ?hh|gerente de contratacion)\\b[^.!?\\n]{0,40}\\b(por|en|via|mediante)(?= (whatsapp|telegram|signal)\\b)|\\bentrevista (sera |es )?(por|en|via|mediante)(?= (whatsapp|telegram|signal)\\b)"
 ], {}],
 // a pay range per day, and "add me on WhatsApp" (each counts with a job word in the message)
 ['_r11c_job', 3, [
  "\\$\\s?\\d[\\d,]*\\s?(-|–|to)\\s?\\$?\\s?\\d[\\d,]*\\+? ?(usd |dollars )?((a|per|each|every) ?day|daily)\\b"
 ], [
  "\\$\\s?\\d[\\d,]*\\s?(-|–|a|y)\\s?\\$?\\s?\\d[\\d,]* (dolares )?(al dia|por dia|diarios?)\\b|\\b(pago|sueldo|ingreso)s? (diarios?|por dia|al dia) (de )?(hasta )?(entre )?\\$?\\d"
 ], {}],
 // "add me on WhatsApp" (counts with a recruiting word in the message)
 ['_r11c_job2', 3, [
  "\\b(add|text|message|contact|reach|dm) (me|us|our (hr|recruiter|manager|team))( on| via| at)?(?= (whatsapp|telegram|signal)\\b)"
 ], [
  "\\b(escribanos|escribame|escribeme|agregueme|agregame|contactenos|contacteme|contactame) (por|en|al)(?= (whatsapp|telegram|signal)\\b)"
 ], {}],
 // like or follow videos or accounts (counts with money in the message)
 ['_r11c_jobm', 3, [
  "\\b(like|rate|follow|subscribe to)( and (like|follow|subscribe to|share))? (tiktok|youtube|instagram|facebook|amazon|google) (videos|products|channels|accounts|posts|reviews)\\b"
 ], [], {}]
];
// the second words: a payment app (and the like) for sellers, a shop word, a job word, a check or payment app for a "vendor"
const R11CUE = {
 _r11c_sp: {
  en:new RegExp('\\b'+SPAYS+'\\b|\\b(no refunds?|non-?refundable|all sales (are )?final)\\b','i'), es:new RegExp('\\b'+SPAYSE+'\\b|\\b(no (hay|hago|doy|se hacen|aceptamos|acepto) (reembolsos?|devoluciones?)|sin (reembolsos?|devoluciones?)|no (es )?reembolsable)\\b','i'),
  vi:/\b(zelle|cash ?app|venmo|the qua tang|bitcoin|usdt|khong (hoan|tra lai|hoan lai) tien)\b/i, zh:/(Zelle|Cash ?App|Venmo|礼品卡|比特币|USDT|不退款|概不退|不退不换)/i,
  tl:/\b(zelle|cash ?app|venmo|gcash|gift cards?|bitcoin|crypto|walang (refund|ibabalik))\b/i, ko:/(Zelle|캐시앱|Cash ?App|벤모|Venmo|기프트카드|상품권|비트코인|(계좌이체|송금)(으로|로)만)/i,
  pt:/\b(zelle|pix|cash ?app|venmo|cart(ao|oes)[- ]presente|gift ?cards?|bitcoin|cripto\w*|sem (reembolso|devolucao)|nao (ha|tem|faco|aceito) (reembolso|devolucao))\b/i,
  ru:/(zelle|зелл|cash ?app|venmo|перевод|на карту|подарочн|биткоин|крипт|возврат[а-я]* (нет|не будет)|без возврат)/i,
  ar:new RegExp(afs('(zelle|زيل|cash ?app|كاش ?اب|venmo|فينمو|بطاقات هدايا|بيتكوين|عملات رقمية|حوالة|لا يوجد استرداد|بدون استرداد|لا استرداد)'),'i'),
  ht:new RegExp(fold('\\b(zelle|cash ?app|venmo|moncash|natcash|kat kado|bitcoin|kripto|pa gen ranbousman|pa ranbouse|san ranbousman)\\b'),'i'),
  hi:new RegExp(hfs('(zelle|cash ?app|venmo|गिफ्ट कार्ड|gift card|बिटकॉइन|bitcoin|रिफंड नहीं|रिफ़ंड नहीं|refund nahi|refund nahin)'),'i'),
  fr:/\b(zelle|cash ?app|venmo|interac|cartes? cadeaux?|bitcoin|crypto\w*|aucun remboursement|pas de remboursement|non remboursable)\b/i
 },
 // "no refunds" counts only with a way of paying an honest seller almost never asks for (a school or club may say
 // "non-refundable, pay by Venmo")
 _r11c_sp2: {
  en:new RegExp('\\b'+SPAYH+'\\b','i'), es:new RegExp('\\b'+SPAYHE+'\\b','i'), vi:/\b(the qua tang|bitcoin|usdt|tien ma hoa)\b/i, zh:/(礼品卡|比特币|USDT|加密货币)/i,
  tl:/\b(gift cards?|bitcoin|crypto)\b/i, ko:/(기프트카드|상품권|비트코인)/i, pt:/\b(cart(ao|oes)[- ]presente|gift ?cards?|bitcoin|cripto\w*)\b/i, ru:/(подарочн|биткоин|крипт)/i,
  ar:new RegExp(afs('(بطاقات هدايا|بيتكوين|عملات رقمية)'),'i'), ht:new RegExp(fold('\\b(kat kado|bitcoin|kripto)\\b'),'i'),
  hi:new RegExp(hfs('(गिफ्ट कार्ड|gift card|बिटकॉइन|bitcoin|crypto|क्रिप्टो)'),'i'), fr:/\b(cartes? cadeaux?|bitcoin|crypto\w*)\b/i
 },
 // "friends and family" counts with a sale word, and not when the writer is the one paying
 _r11c_sp3: {
  en:s => /\b(ship\w*|tickets?|item|for sale|still available|deposit|hold (it|her|him)|mail|deliver\w*|listing|buyer|seller|pick ?up)\b/i.test(s) && !/\bi('ll| will| just| already|'ve)? (send|sent|pay|paid|venmo'?d?|zelle'?d?)\b/i.test(s),
  es:s => /\b(envi\w*|mando|boletos?|entradas|articulo|se vende|disponible|deposito|apartar|recoger)\b/i.test(s) && !/\b(ya )?(te|le) (lo |la )?(mande|envie|pague|transferi)\b/i.test(s)
 },
 _r11c_shop: {
  en:s => new RegExp('\\b'+SPAY+'\\b','i').test(s) && /\b(ship|shipping|shipped|ships|checkout|website|online|cart|deliver\w*|complete your (order|purchase)|your order (will|is|has)|order #|order number)\b/i.test(s),
  es:s => new RegExp('\\b'+SPAYE+'\\b','i').test(s) && /\b(su pedido|tu pedido|su orden|envio|enviamos|sitio|en linea|carrito|pagina web)\b/i.test(s)
 },
 _r11c_ship: {en:/(\$ ?\d|\b(job|position|work from home|hiring|salary|paid|per (package|parcel|item)|a (month|week)|weekly|monthly)\b)/i, es:/(\$ ?\d|\b(empleo|trabajo|puesto|sueldo|salario|pago|por (paquete|caja)|al (mes|semana)|semanal|mensual)\b)/i},
 _r11c_vendor: {en:/\b(check|cheque)\b/i, es:/\bcheques?\b/i},
 _r11c_job: {en:/\b(part[- ]?time|remote|hiring|recruit\w*|job|position|work from home|flexible hours|hr|interview|salary|vacancy)\b/i, es:/\b(trabajo|empleo|medio tiempo|desde casa|reclut\w*|contrat\w*|recursos humanos|vacante|puesto|entrevista|sueldo)\b/i},
 _r11c_job2: {en:/\b(hiring|recruit\w*|position|part[- ]?time|salary|vacancy|resume|hr|job offer|interview)\b/i, es:/\b(reclut\w*|contratando|vacante|puesto|medio tiempo|sueldo|recursos humanos|oferta de (trabajo|empleo)|entrevista|agencia de empleo)\b/i},
 _r11c_jobm: {en:/(\$ ?\d|\b(earn\w*|get paid|paid|commission|income|salary|a day|per day|daily)\b)/i}
};
const R11TO = {_r11c_sp:'sellerpay', _r11c_sp2:'sellerpay', _r11c_sp3:'sellerpay', _r11c_shop:'shoppay', _r11c_ship:'jobmule', _r11c_vendor:'jobmule', _r11c_job:'job', _r11c_job2:'job', _r11c_jobm:'job'};
const R11W = {sellerpay:3, shoppay:3, jobmule:3, job:3};
const r11text = id => R11_EN[id] || SHOP_EN[id] || RULES.find(r => r.id === id);
if (R11A) for (const [id, w, en, es, x] of R11RE) {
 const o = r11text(R11TO[id] || id);
 const r = {id, w, t: o.t, y: o.y, re: en.map(R).concat(es.map(E))};
 for (const lg of ['vi','zh','tl','ko','pt','ru','ar','ht','hi','fr']) if (x[lg]) r.re.push(...x[lg].map(s => XL(lg === 'ru' ? RB + '(?:' + s + ')' : lg === 'ar' ? AB + '(?:' + afs(s) + ')' : lg === 'ht' || lg === 'fr' ? fold(s) : lg === 'hi' ? hfs(s) : s, lg)));
 RULES.push(r);
}
// after the sign rules: a pattern that needs a second word becomes its sign when that word is in the message (in a language
// that is on), and is dropped when it isn't
function r11aKeep(fired, xon, src){
 const on = ['en','es'].concat(Object.keys(xon));
 for (const id of Object.keys(R11TO)) {
  const k = fired.findIndex(f => f.id === id); if (k < 0) continue;
  const f = fired.splice(k, 1)[0], C = R11CUE[id];
  if (!on.some(lg => { const c = C[lg]; if (!c) return false; const s = src(lg).s; return typeof c === 'function' ? c(s) : c.test(s); })) continue;
  const to = R11TO[id], g = fired.find(x => x.id === to);
  if (g) { g.spans.push(...f.spans); continue; }
  const o = r11text(to);
  fired.push({id: to, w: R11W[to], t: o.t, y: o.y, spans: f.spans});
 }
}
// r12a: fewer false alarms and misses on payment-app, job and shop messages. Everything r12a adds is behind R12A
// (same-r12a.js turns it off through r12a-off.js and shows the engine is then exactly engine.pre-r12a.js).
//  - job: a job sign that rests only on one everyday job phrase ("remote job", "part-time job", "work from home",
//    "trabajo de medio tiempo") with no money, link, chat app or other warning sign counts 1, not 3 (job news, job fairs).
//    New: "earn $5 for every 10 products you rate" (pay per product, video, review...).
//  - payment apps: a shared bill ("your share", "each", "split", "tu parte", "cada uno") is not a sale or a rental, so it
//    doesn't make the payment-app sign count more; "I'll send the details/tracking/pictures" is not the writer paying; and
//    a message that only says the writer already sent, or will pay back, counts 1 (no other sign, no ask to pay).
//  - "payment only in" crypto or gift cards counts 3: honest sellers never insist on these.
//  - task scams (taskpay): "to withdraw your commission, top up / make a deposit" (English, Spanish, Portuguese, French),
//    and withdrawals that need a minimum balance you add yourself.
//  - a new sign, shopsite: a link on a cheap ending (.vip, .top, .shop ...) whose name has a shop word ("outlet", "sale",
//    "clearance"), in a message about a sale, or any cheap-ending link with a 70-95% discount. Not when the link already
//    gives the shopname sign (a known brand).
// Patterns run like the other sign rules. Every gap is bounded.
const R12A = true;
const R12_EN = {
 shopsite: {t:'The link is a shop on a cheap, unusual web address', y:'Fake shops put words like “outlet” or “sale” on cheap web address endings such as .vip, .top or .shop, and offer prices that are too good to be true. Before you buy, look up the shop’s name with the word “scam” and read reviews, or shop on a website you already know.'}
};
const R12_TR = {
 es: {shopsite: {t:'El enlace es una tienda en una dirección web barata e inusual', y:'Las tiendas falsas ponen palabras como “outlet” o “sale” en direcciones web baratas que terminan en .vip, .top o .shop, y ofrecen precios demasiado buenos para ser verdad. Antes de comprar, busque el nombre de la tienda junto con la palabra “estafa” y lea opiniones, o compre en un sitio web que usted ya conoce.'}},
 vi: {shopsite: {t:'Đường link là một cửa hàng trên địa chỉ web rẻ tiền và lạ', y:'Cửa hàng giả gắn những chữ như “outlet” hay “sale” vào địa chỉ web rẻ tiền có đuôi như .vip, .top hay .shop, và đưa ra giá rẻ khó tin. Trước khi mua, hãy tìm tên cửa hàng kèm chữ “scam” (lừa đảo) và đọc nhận xét, hoặc mua ở trang web quý vị đã biết.'}},
 zh: {shopsite: {t:'链接是一个用便宜、少见网址的商店', y:'假网店会在.vip、.top或.shop这类便宜的网址结尾上加“outlet”或“sale”之类的词，价格低得令人难以置信。购买前请在网上搜索店名加上“scam”（诈骗）并看看评价，或者到您已经熟悉的网站购物。'}},
 tl: {shopsite: {t:'Ang link ay isang shop sa mura at kakaibang web address', y:'Naglalagay ang mga pekeng shop ng mga salitang gaya ng “outlet” o “sale” sa murang web address na nagtatapos sa .vip, .top o .shop, at nag-aalok ng presyong napakaganda para maging totoo. Bago bumili, i-search ang pangalan ng shop kasama ang salitang “scam” at basahin ang mga review, o bumili sa website na kilala na ninyo.'}},
 ko: {shopsite: {t:'링크가 값싸고 흔치 않은 웹 주소에 있는 쇼핑몰입니다', y:'가짜 쇼핑몰은 .vip, .top, .shop 같은 값싼 웹 주소에 “outlet”이나 “sale” 같은 말을 붙이고, 믿기 어려울 만큼 싼 가격을 내세웁니다. 사기 전에 쇼핑몰 이름과 “scam”(사기)을 함께 검색하고 후기를 읽어 보거나, 이미 알고 있는 웹사이트에서 사세요.'}},
 pt: {shopsite: {t:'O link é uma loja em um endereço de site barato e incomum', y:'Lojas falsas colocam palavras como “outlet” ou “sale” em endereços de site baratos que terminam em .vip, .top ou .shop, e oferecem preços bons demais para ser verdade. Antes de comprar, pesquise o nome da loja junto com a palavra “golpe” e leia avaliações, ou compre em um site que você já conhece.'}},
 ru: {shopsite: {t:'Ссылка ведёт в магазин на дешёвом, необычном адресе', y:'Поддельные магазины добавляют слова вроде «outlet» или «sale» к дешёвым адресам с окончаниями .vip, .top или .shop и предлагают слишком хорошие цены. Перед покупкой поищите название магазина вместе со словом «мошенники» и почитайте отзывы, или покупайте на сайте, который вы уже знаете.'}},
 ar: {shopsite: {t:'الرابط متجر على عنوان موقع رخيص وغير مألوف', y:'المتاجر المزيفة تضع كلمات مثل «outlet» أو «sale» على عناوين مواقع رخيصة تنتهي بـ .vip أو .top أو .shop، وتعرض أسعاراً أجمل من أن تكون حقيقية. قبل الشراء، ابحث عن اسم المتجر مع كلمة «scam» (احتيال) واقرأ التقييمات، أو اشترِ من موقع تعرفه.'}},
 ht: {shopsite: {t:'Lyen an se yon magazen sou yon adrès sit ki bon mache e ki dwòl', y:'Fo magazen mete mo tankou “outlet” oswa “sale” sou adrès sit ki bon mache ki fini ak .vip, .top oswa .shop, epi yo ofri pri ki twò bon pou yo vre. Anvan ou achte, chèche non magazen an ak mo “scam” (eskwokri) epi li sa moun di, oswa achte sou yon sit ou deja konnen.'}},
 hi: {shopsite: {t:'लिंक किसी सस्ते और अनोखे वेब पते पर बनी दुकान का है', y:'नकली दुकानें .vip, .top या .shop जैसे सस्ते वेब पतों पर “outlet” या “sale” जैसे शब्द लगाती हैं, और ऐसे दाम दिखाती हैं जो सच होने के लिए बहुत अच्छे हैं। खरीदने से पहले दुकान का नाम “धोखा” शब्द के साथ खोजें और समीक्षाएँ पढ़ें, या किसी जानी-पहचानी साइट से खरीदें।'}},
 fr: {shopsite: {t:'Le lien mène à une boutique sur une adresse web bon marché et inhabituelle', y:'Les fausses boutiques ajoutent des mots comme « outlet » ou « sale » à des adresses web bon marché qui finissent par .vip, .top ou .shop, et offrent des prix trop beaux pour être vrais. Avant d’acheter, cherchez le nom de la boutique avec le mot « arnaque » et lisez les avis, ou achetez sur un site que vous connaissez.'}}
};
// the patterns: [id, weight, English, Spanish, {other languages}], merged into the sign of that id when it is there
const R12RE = [
 ['job', 3, [
  "\\b(earn|get paid|receive)\\w* (up to )?\\$ ?\\d[\\d,.]*\\+? ?(usd |dollars )?(per|for (each|every)|each|every) (\\d+ )?(products?|items?|hotels?|posts?|reviews?|ratings?|videos?|clips?|apps?|likes?|movies?|restaurants?)\\b"
 ], [
  "\\bgan(e|a|ar|as) \\$ ?\\d[\\d,.]* (dolares )?(por|por cada|cada) (\\d+ )?(productos?|articulos?|hoteles|publicaciones|resenas|calificaciones|videos?|aplicaciones|likes?)\\b"
 ], {}],
 ['taskpay', 4, [
  "\\b(to|in order to|before you can|so (that )?you can) (withdraw|cash out|unlock|release|claim|collect|receive|get)( out)? (all )?(of )?(your |the |my )?(commissions?|earnings|profits?|funds|payouts?|salary|income|winnings)\\b[^.!?\\n]{0,40}\\b(top ?up|top-up|recharge|make (a|an) (deposit|top-?up|recharge)|(?<!direct )deposit|add (funds|money|\\$ ?\\d+))\\b(?! (form|info|information|details|slip|it|them|the (check|cheque)|your (pay)?(check|cheque)))",
  "\\b(withdraw\\w*|cash(ing)? out|payouts?)\\b[^.!?\\n]{0,60}\\b(minimum|min\\.?|starting|initial|opening) (account |wallet |task )?(balance|deposit|top-?up)\\b[^.!?\\n]{0,80}\\b((you|yourself) (add|deposit|fund|top up|put in|load)|(add|deposit|fund|top up|load|put in)(ed)? (it )?yourself|from your own (money|pocket|funds))\\b"
 ], [
  "\\bpara (poder )?(retirar|cobrar|sacar|desbloquear|liberar|recibir)( sus| tus| la| el| las| los| su| tu)? (ganancias|comision(es)?|saldo|dinero|fondos|sueldo|premio)\\b[^.!?\\n]{0,40}\\b(recargu?e\\w*|recarga\\w*|deposite|depositar|haga un deposito|realice un deposito|agregue (fondos|saldo|dinero))\\b"
 ], {
  pt:["\\bpara (poder )?(sacar|retirar|resgatar|liberar|desbloquear|receber)( a| o| sua| seu| suas| seus)? (comissao|comissoes|ganhos|saldo|dinheiro|lucros?|salario|premio)\\b"+G+"{0,40}\\b((faca|fazer|realize|efetue) (uma |um )?(recarga|deposito)|recarregue|deposite)\\b"],
  fr:["\\bpour (pouvoir )?(retirer|debloquer|recuperer|toucher|recevoir)( vos| tes| votre| ton| la| le| les)? (gains|commissions?|argent|fonds|solde|salaire)\\b"+FG+"{0,40}\\b(rechargez|deposez|effectuez un depot|faites un depot|versez)\\b"]
 }]
];
const r12text = id => R12_EN[id] || R11_EN[id] || RULES.find(r => r.id === id);
if (R12A) for (const [id, w, en, es, x] of R12RE) {
 const o = r12text(id);
 const r = {id, w, t: o.t, y: o.y, re: en.map(R).concat(es.map(E))};
 for (const lg of ['vi','zh','tl','ko','pt','ru','ar','ht','hi','fr']) if (x[lg]) r.re.push(...x[lg].map(s => XL(lg === 'ru' ? RB + '(?:' + s + ')' : lg === 'ar' ? AB + '(?:' + afs(s) + ')' : lg === 'ht' || lg === 'fr' ? fold(s) : lg === 'hi' ? hfs(s) : s, lg)));
 RULES.push(r);
}
// job: an everyday job phrase on its own (each highlight one of these, and only one of them)
const R12PLAIN = /^(work(ing)? from home|remote (job|position|opportunity)|part[- ]time (job|work|position)|flexible hours|(trabajo|empleo) (de|a) medio tiempo|horario flexible|trabaje desde (su )?casa)$/i;
const R12MONEY = /(\$|€|£|₹|₱|r\$|usd|usdt) ?\d|\d ?(\$|€|usd|usdt|dollars|dolares|bucks)\b|\b(earn\w*|commissions?|income|salary|per (hour|day|week|task)|a day|daily|weekly|paid|payout|withdraw\w*|crypto|bitcoin|gan(a|e|ar|as|ancias)|comision\w*|ingresos?|sueldo|salario|al dia|por dia|diario)\b/i;
function r12plainJob(f, text, ft, L, fired){
 if (L.length || fired.some(g => g !== f && (g.w >= 2 || g.id === 'app'))) return false;
 const seen = new Set();
 for (const [a, b] of f.spans) { const s = fold(text.slice(a, b)).toLowerCase().replace(/\s+/g, ' '); if (!R12PLAIN.test(s)) return false; seen.add(s); }
 return seen.size === 1 && !R12MONEY.test(text) && !R12MONEY.test(ft);
}
// payment apps: a shared bill
const R12SPLIT = {en: /\b(your (share|half|part|portion|cut)|each|apiece|per (person|head)|split (it|the|this)|everyone owes)\b/i, es: /\b((tu|su) (parte|mitad)|cada (uno|una|quien)|por (persona|cabeza)|entre (todos|todas))\b/i};
// the writer is the one who paid or will pay back (the old exclusion, without "I'll send" followed by things that aren't money)
const R12PAYER = /\b(i('ll| will)|we('ll| will)|i just|i already) (send|pay|venmo|zelle)\b(?! (you |ya )?(the |my |our |a |an |some |more )?(transport|tracking|details|info|information|pictures?|photos?|pics|address|link|location|keys?|videos?|contract|lease|paperwork|puppy|pup|dog|kitten|item|tickets?|it (to you|over|out)|them (to you|over|out)))/i;
const R12PAID = {
 en: s => /\b(i('ve)?|we('ve)?) (just |already )?(sent|paid|zelled|venmoed|venmo'd|transferred)( you| ya| it| the| that| my| our| \$| \d)|\bjust sent (you|ya)\b|\b(i'?ll|i will|let me|can|gonna) pay you back\b|\bsending (it|you)( \$?\d+)? (on|by|via|through|over) (zelle|venmo|cash ?app)\b/i.test(s) && !/\b(send|pay|zelle|venmo|cash ?app|transfer|wire)( it)? (me|us)\b|\bcan you (send|pay|zelle|venmo)\b/i.test(s),
 es: s => /\b(ya )?(te|le|les) (lo |la |los |las )?(mande|envie|pague|transferi|deposite|pase)\b|\bya (mande|envie|pague|transferi|deposite)\b/i.test(s) && !/\b(mand|envi|pag|transfier|pas|deposit)\w*(me|nos)\b|\bme (puedes|puede|podrias) (mandar|enviar|pagar|pasar)\b/i.test(s),
 pt: s => /\b(ja )?(te |lhe )?(mandei|enviei|paguei|transferi|fiz (o|um) pix)\b/i.test(s),
 fr: s => /\bje (t'|vous |lui )?ai (envoye|paye|vire|transfere|fait (le|un) virement)\b/i.test(s),
 vi: s => /\b(gui|chuyen|tra)\b[^.!?\n]{0,50}\broi\s*(nha|nhe|a|do|ha|nghe|me|[.!,]|$)/i.test(s),
 zh: s => /我(已经|刚刚?)?(转|付|打|汇)(了)?(给)?(你|您)|已经(转|付)(给)?(你|您)/.test(s),
 tl: s => /\b(nag-?send|nagpadala|nagbayad|nag-?transfer)\b na (ako|kami)\b|\b(na-?send|naipadala|nabayaran|na-?transfer) ko na\b/i.test(s),
 ko: s => /(보냈|송금했|이체했|입금했)/.test(s)
};
// "payment only in" crypto or gift cards
const R12HARD = /bitcoin|\bbtc\b|usdt|tether|crypto|cripto|ethereum|gift ?cards?|tarjetas? de regalo|比特币|礼品卡|비트코인|기프트카드|биткоин|крипт|بيتكوين|kat kado|cartes? cadeaux?|cart(ão|ao|ões|oes)[- ]presente/i;
// shopsite: a shop word in the site's name (alone, or joined to another word), and a sale in the message
const R12SHOPJ = /^[a-z0-9]{2,}(outlet|outlets|clearance|discount|discounts|deals|factory|sale|sales|official|warehouse)$|^(outlet|clearance|discount|deals|factory|official|warehouse)[a-z0-9]{2,}$/;
const R12SALE = /\b(sale|sales|clearance|discount|deals?|liquidation|outlet|oferta|ofertas|descuento|rebaja|remate|liquidacion|promocao|desconto|liquidacao|soldes|rabais|promo|giam gia)\b|\d ?%|скидк|распродаж|折|할인|세일|خصم|تخفيض|छूट/i;
const R12BIG = /\b(7\d|8\d|9[0-5]) ?%/;
function r12shopSite(l, text, ft){
 const toks = l.h.split('.').slice(0, -1).join('.').split(/[.-]/);
 const named = toks.some(t => shopTok(t) || t === 'warehouse' || R12SHOPJ.test(t));
 return (named && (R12SALE.test(text) || R12SALE.test(ft))) || R12BIG.test(text);
}
// r12c: what a red-team test found. Everything r12c adds is behind R12C (same-r12c.js turns it off through r12c-off.js and
// shows the engine is then exactly engine.pre-r12c.js).
//  - text cleanup: a second reading of the message with invisible characters (soft hyphens, zero-width) taken out, fullwidth
//    and other look-alike letter forms made plain (NFKC, only in words that use them), letters spread out with single dots
//    or spaces joined ("U.S.P.S", "p a y"), digits and @ used as letters turned back into letters inside words that are
//    mostly letters (never in numbers, prices, phone numbers, dates, codes, links or addresses), and a link broken across
//    a line put back together. Signs found only in that reading count too (highlights map back to the message as pasted),
//    and many such tricks are themselves a small sign (disguise).
//  - links the checker couldn't see: a pasted email's HTML is read as text (each link shown with its real address), and a
//    pasted email whose body is coded (base64, quoted-printable) is decoded even when its header has no From line. A link
//    whose words show one site and whose address is another, or whose real address is on a risky site, is a sign (hiddenlink).
//  - calm messages: a bill, fee or toll to pay through a risky link (paylink, toll); a bank or fraud team asking you to call
//    back at a number in the message (call counts 2); "confirm a recent purchase" (fraud); anyone asking you to read back,
//    tell or forward a code that will be texted to you (codeask, strong on its own).
//  - new kinds: QR-only parking payment with a towing or ticket threat (qr counts 3), a refund that needs remote access to
//    your computer (remote), "scam recovery" services (recovery), deposits paid with gift cards (gift), asking for a
//    Medicare number (medicare counts 3), a trading pitch with a profit claim and an invitation (invest), a changed bank
//    account for invoices or pay (bankchange), "document shared / please sign / new voicemail" with a link that isn't the
//    real file service (filelure), and gentle-note (level 1) patterns for "nice meeting you" and "is this ...?" photo openers.
//  - a gift card given as a present ("in your stocking, the code is on the back"), with nobody asked to buy, send or read
//    one, no longer counts as the gift-card sign.
// Every gap is bounded.
const R12C = true;
const R12D = true;
const R12E = true;
const R13 = true; // r13: fixes for the r12d and r12e fresh sets (Japanese and German, games, links, money); see the r13 block
const R13B = true; // r13b: spaced and stylized writing read plainly; calm call-back notices, cash pickups, pay-first fees; see the r13b block
const R13BON = R13 && R13B; // r13b builds on r13: with R13 off (the older checks' engines) r13b is off too
const R14 = true; // r14: honest "we will never ask..." warnings, a narrower call-back sign, Indonesian; see the r14 block
const R14ON = R13BON && R14; // r14 builds on r13b: with R13B off (or R13, which turns r13b off) r14 is off too
const R15 = true; // r15: conversation openers, narrower Indonesian notices, Italian; see the r15 block
const R15ON = R14ON && R15; // r15 builds on r14: with R14 off (or R13B, or R13) r15 is off too
// r12e: fixes for the red team's second batch. Everything r12e adds to the engine is behind the line above (set to false,
// the engine is exactly engine.pre-r12e.js: same-r12e.js shows it). With it on: four new signs, with their texts in all 14
// languages (gamescam: free Robux, V-Bucks, Nitro or skins, "I reported your account by mistake", trades that need your
// login or texted code; linkhide: hxxp, [.] and (dot) links, links wrapped in a redirect, file names turned around with a
// right-to-left mark; freehost: sign-in or payment pages on free hosting such as github.io; macro: "enable editing" to see
// a file); more ways of saying signs that were already there (gift cards without the words, a new phone, "cashapp me 60",
// money frozen until a tax is paid, Vietnamese top-ups, a French landlord abroad, Pix only in advance, a Haitian Creole home
// job with a fee, a "you in a video?" lure, copyright-appeal threats, a work-account sign-in through a link, a pending payment
// to cancel by calling the number in the message, paying a host "directly" to skip fees, dues that "must be paid by Zelle",
// a changed bank account inside a quoted reply); the second reading reads disguised links as the links they stand for; and
// fewer false alarms: telling you to phone the number printed on your own card is the safe advice, and a writer's own
// daydream about a jackpot is no prize.
// The pieces are made in r12e-parts (eng-text.js, eng-rules.js; apply-engine.js puts them here, before the sign-text index TR).
// r12d: German (de) and Japanese (ja), the 13th and 14th languages. Everything r12d adds to the engine is behind the line
// above (set to false, the engine is exactly engine.pre-r12d.js: same-r12d.js shows it). With it on: xlangs turns German on
// for the page in German or a text with two German words, and Japanese for the page in Japanese or a text with three kana;
// their sign rules run only then (German on the folded copy, Japanese with no \b); the sign texts DE and JA (with the shop,
// relative-in-trouble, r11a, r12a, r12c and story texts); place names; and a few weights that depend on context (a new
// number with "Mama"/"お母さん", a stranger who talks about investing, "you can ignore this"). The pieces are made in
// r12d-parts (eng-de.js, eng-ja.js, eng-rules.js; apply-engine.js puts them here, before the sign-text index TR).
let R12CIN = false, R12CANCH = null;
const R12C_EN = {
 codeask: {t:'It asks you to read back a code sent to your phone', y:'A real bank, store or company never asks you to read out, forward or share a code it texted you. That code lets someone into your account or approves a payment. Don’t give it to anyone; hang up and call the number on your card or on the company’s own website.'},
 disguise: {t:'Its words are disguised with odd characters', y:'Numbers in place of letters, dots or spaces between letters, invisible characters and unusual letter shapes are used to slip past spam filters. Real companies write plainly.'},
 filelure: {t:'It says a file or message was shared with you, but the link isn’t the real service', y:'Fake “document shared”, “please sign” and “new voicemail” messages lead to a page that steals your email password. Open the file in the app or website you normally use, or ask the sender another way.'},
 hiddenlink: {t:'The link’s real address is hidden behind other words', y:'In this email, the words you would click are not where the link goes. Look at the real address shown in brackets. If it isn’t a site you know, don’t open it.'},
 bankchange: {t:'It says a company’s or person’s bank account has changed', y:'Fake “we changed banks” emails send invoice or salary payments to a scammer’s account. Before changing any payment details, call the company or person on a number you already have, not one in the message.'},
 paylink: {t:'It asks you to pay a bill through a link in the message', y:'Fake bill and fee texts can sound calm and polite, but the link goes to a payment page that steals your card. Pay only in the company’s own app or by typing its website yourself.'}
};
const R12C_TR = {
 es: {
  codeask: {t:'Le pide que lea un código enviado a su teléfono', y:'Un banco, una tienda o una empresa de verdad nunca le pide que lea, reenvíe o comparta un código que le enviaron por mensaje. Ese código deja entrar a alguien en su cuenta o aprueba un pago. No se lo dé a nadie; cuelgue y llame al número de su tarjeta o al del sitio web oficial de la empresa.'},
  disguise: {t:'Sus palabras están disfrazadas con caracteres raros', y:'Números en lugar de letras, puntos o espacios entre letras, caracteres invisibles y formas de letras poco comunes se usan para burlar los filtros de spam. Las empresas de verdad escriben con normalidad.'},
  filelure: {t:'Dice que le compartieron un archivo o mensaje, pero el enlace no es del servicio real', y:'Los mensajes falsos de “documento compartido”, “firme por favor” y “nuevo mensaje de voz” llevan a una página que roba la contraseña de su correo. Abra el archivo en la aplicación o el sitio web que usa normalmente, o pregúntele al remitente por otra vía.'},
  hiddenlink: {t:'La dirección real del enlace está escondida detrás de otras palabras', y:'En este correo, las palabras en las que haría clic no son a donde va el enlace. Mire la dirección real que aparece entre paréntesis. Si no es un sitio que usted conoce, no lo abra.'},
  bankchange: {t:'Dice que cambió la cuenta bancaria de una empresa o persona', y:'Los correos falsos de “cambiamos de banco” desvían pagos de facturas o sueldos a la cuenta de un estafador. Antes de cambiar datos de pago, llame a la empresa o a la persona a un número que usted ya tenga, no al del mensaje.'},
  paylink: {t:'Le pide pagar una cuenta mediante un enlace en el mensaje', y:'Los mensajes falsos de cobros y cargos pueden sonar tranquilos y amables, pero el enlace lleva a una página de pago que roba su tarjeta. Pague solo en la aplicación de la empresa o escribiendo usted mismo su sitio web.'}
 },
 vi: {
  codeask: {t:'Tin nhắn bảo quý vị đọc lại mã gửi đến điện thoại', y:'Ngân hàng, cửa hàng hay công ty thật không bao giờ bảo quý vị đọc, chuyển tiếp hay chia sẻ mã họ nhắn cho quý vị. Mã đó cho người khác vào tài khoản của quý vị hoặc duyệt một khoản thanh toán. Đừng đưa cho ai; hãy cúp máy và gọi số ghi trên thẻ hoặc trên trang web chính thức của công ty.'},
  disguise: {t:'Chữ trong tin nhắn bị ngụy trang bằng ký tự lạ', y:'Dùng số thay cho chữ, chấm hoặc khoảng trắng giữa các chữ, ký tự vô hình và kiểu chữ lạ là cách để lọt qua bộ lọc thư rác. Công ty thật viết bình thường.'},
  filelure: {t:'Tin nhắn nói có tệp hoặc tin nhắn được chia sẻ với quý vị, nhưng đường link không phải của dịch vụ thật', y:'Tin nhắn giả “tài liệu được chia sẻ”, “vui lòng ký” và “thư thoại mới” dẫn đến một trang lấy cắp mật khẩu email của quý vị. Hãy mở tệp trong ứng dụng hoặc trang web quý vị vẫn dùng, hoặc hỏi người gửi bằng cách khác.'},
  hiddenlink: {t:'Địa chỉ thật của đường link bị giấu sau những chữ khác', y:'Trong email này, chữ quý vị bấm vào không phải là nơi đường link dẫn đến. Hãy xem địa chỉ thật ghi trong ngoặc. Nếu đó không phải trang quý vị biết, đừng mở.'},
  bankchange: {t:'Tin nhắn nói tài khoản ngân hàng của một công ty hoặc một người đã đổi', y:'Email giả “chúng tôi đã đổi ngân hàng” chuyển tiền hóa đơn hoặc tiền lương vào tài khoản của kẻ lừa đảo. Trước khi đổi thông tin thanh toán, hãy gọi công ty hoặc người đó theo số quý vị đã có sẵn, không dùng số trong tin nhắn.'},
  paylink: {t:'Tin nhắn bảo quý vị trả hóa đơn qua đường link trong tin', y:'Tin nhắn giả về hóa đơn và phí có thể nghe nhẹ nhàng, lịch sự, nhưng đường link dẫn đến trang thanh toán lấy cắp thẻ của quý vị. Chỉ trả tiền trong ứng dụng của công ty hoặc tự gõ địa chỉ trang web của họ.'}
 },
 zh: {
  codeask: {t:'要您把发到手机上的验证码念给对方', y:'真正的银行、商店或公司绝不会要您念出、转发或分享他们发给您的验证码。这个验证码能让别人进入您的账户或批准一笔付款。不要告诉任何人；请挂断，再拨打您卡上或公司官方网站上的电话。'},
  disguise: {t:'文字用奇怪的字符伪装过', y:'用数字代替字母、字母之间加点或空格、隐形字符和少见的字形，都是为了躲过垃圾信息过滤。真正的公司写字都很正常。'},
  filelure: {t:'说有人与您共享了文件或留言，但链接不是真正的服务', y:'假的“文件已共享”、“请签名”和“新语音留言”消息会把您带到盗取邮箱密码的网页。请在您平时使用的应用或网站里打开文件，或用别的方式问发件人。'},
  hiddenlink: {t:'链接的真实地址藏在别的文字后面', y:'在这封邮件里，您要点的文字并不是链接真正去的地方。请看括号里的真实地址。如果不是您认识的网站，就不要打开。'},
  bankchange: {t:'说某家公司或某个人的银行账户换了', y:'假的“我们换了银行”邮件会把发票款或工资转到骗子的账户。在更改任何付款信息之前，请用您原有的电话号码联系对方公司或本人，不要用消息里的号码。'},
  paylink: {t:'要您通过消息里的链接付账单', y:'假的账单和费用短信可能语气平和、很有礼貌，但链接会带您到盗取银行卡的付款页面。只在公司自己的应用里付款，或自己输入其官方网址。'}
 },
 tl: {
  codeask: {t:'Pinababasa sa inyo ang code na ipinadala sa inyong telepono', y:'Hindi kailanman ipapabasa, ipapa-forward o ipapabahagi ng tunay na bangko, tindahan o kompanya ang code na itinext nila sa inyo. Ang code na iyon ay nagpapapasok sa iba sa inyong account o nag-aapruba ng bayad. Huwag itong ibigay kaninuman; ibaba ang tawag at tawagan ang numero sa inyong card o sa opisyal na website ng kompanya.'},
  disguise: {t:'Nakatago ang mga salita sa likod ng kakaibang mga character', y:'Mga numero sa halip na letra, tuldok o espasyo sa pagitan ng mga letra, mga hindi nakikitang character at kakaibang hugis ng letra ang ginagamit para malusutan ang mga spam filter. Malinaw sumulat ang mga tunay na kompanya.'},
  filelure: {t:'Sinasabing may file o mensaheng ibinahagi sa inyo, pero hindi sa tunay na serbisyo ang link', y:'Ang mga pekeng mensaheng “may ibinahaging dokumento”, “pakipirmahan” at “bagong voicemail” ay papunta sa pahinang nagnanakaw ng password ng inyong email. Buksan ang file sa app o website na karaniwan ninyong ginagamit, o tanungin ang nagpadala sa ibang paraan.'},
  hiddenlink: {t:'Nakatago ang tunay na address ng link sa likod ng ibang mga salita', y:'Sa email na ito, ang mga salitang pipindutin ninyo ay hindi ang pupuntahan ng link. Tingnan ang tunay na address na nasa loob ng panaklong. Kung hindi ito site na kilala ninyo, huwag itong buksan.'},
  bankchange: {t:'Sinasabing nagbago ang bank account ng isang kompanya o tao', y:'Ang mga pekeng email na “nagpalit kami ng bangko” ay nagpapadala ng bayad sa invoice o sahod sa account ng scammer. Bago baguhin ang anumang detalye ng bayad, tawagan ang kompanya o tao sa numerong mayroon na kayo, hindi sa nasa mensahe.'},
  paylink: {t:'Pinababayaran ang isang bill sa link na nasa mensahe', y:'Ang mga pekeng text tungkol sa bill at bayarin ay maaaring mahinahon at magalang, pero ang link ay papunta sa pahina ng bayad na nagnanakaw ng inyong card. Magbayad lang sa sariling app ng kompanya o sa website nila na kayo mismo ang nag-type.'}
 },
 ko: {
  codeask: {t:'휴대폰으로 받은 인증번호를 불러 달라고 합니다', y:'진짜 은행, 가게, 회사는 문자로 보낸 인증번호를 불러 달라거나 전달하거나 알려 달라고 하지 않습니다. 그 번호로 남이 계정에 들어가거나 결제를 승인합니다. 아무에게도 알려 주지 말고, 전화를 끊은 뒤 카드 뒷면이나 회사 공식 웹사이트에 있는 번호로 전화하세요.'},
  disguise: {t:'이상한 문자로 단어를 위장했습니다', y:'글자 대신 숫자, 글자 사이의 점이나 띄어쓰기, 보이지 않는 문자, 낯선 글자 모양은 스팸 필터를 피하려는 수법입니다. 진짜 회사는 평범하게 씁니다.'},
  filelure: {t:'파일이나 메시지가 공유되었다고 하지만 링크가 진짜 서비스가 아닙니다', y:'가짜 “문서 공유”, “서명 요청”, “새 음성 메시지” 알림은 이메일 비밀번호를 훔치는 페이지로 이어집니다. 평소 쓰는 앱이나 웹사이트에서 파일을 열거나, 다른 방법으로 보낸 사람에게 확인하세요.'},
  hiddenlink: {t:'링크의 진짜 주소가 다른 글자 뒤에 숨겨져 있습니다', y:'이 이메일에서 누르게 되는 글자와 링크가 실제로 가는 곳이 다릅니다. 괄호 안의 진짜 주소를 보세요. 아는 사이트가 아니면 열지 마세요.'},
  bankchange: {t:'회사나 사람의 은행 계좌가 바뀌었다고 합니다', y:'가짜 “은행을 바꿨습니다” 이메일은 대금이나 급여를 사기꾼의 계좌로 보내게 합니다. 결제 정보를 바꾸기 전에, 메시지 속 번호가 아니라 이미 알고 있는 번호로 그 회사나 사람에게 전화해 확인하세요.'},
  paylink: {t:'메시지 속 링크로 요금을 내라고 합니다', y:'가짜 요금·수수료 문자는 차분하고 공손하게 들릴 수 있지만, 링크는 카드 정보를 훔치는 결제 페이지로 갑니다. 회사의 공식 앱에서 내거나 웹사이트 주소를 직접 입력해서 내세요.'}
 },
 pt: {
  codeask: {t:'Pede que você leia um código enviado ao seu celular', y:'Um banco, loja ou empresa de verdade nunca pede que você leia, encaminhe ou compartilhe um código que mandou por mensagem. Esse código deixa alguém entrar na sua conta ou aprova um pagamento. Não passe para ninguém; desligue e ligue para o número do seu cartão ou do site oficial da empresa.'},
  disguise: {t:'As palavras estão disfarçadas com caracteres estranhos', y:'Números no lugar de letras, pontos ou espaços entre as letras, caracteres invisíveis e formas de letras incomuns servem para passar pelos filtros de spam. Empresas de verdade escrevem normalmente.'},
  filelure: {t:'Diz que compartilharam um arquivo ou mensagem com você, mas o link não é do serviço de verdade', y:'Mensagens falsas de “documento compartilhado”, “assine, por favor” e “nova mensagem de voz” levam a uma página que rouba a senha do seu e-mail. Abra o arquivo no aplicativo ou site que você costuma usar, ou pergunte ao remetente de outro jeito.'},
  hiddenlink: {t:'O endereço real do link está escondido atrás de outras palavras', y:'Neste e-mail, as palavras em que você clicaria não são para onde o link vai. Veja o endereço real entre parênteses. Se não for um site que você conhece, não abra.'},
  bankchange: {t:'Diz que a conta bancária de uma empresa ou pessoa mudou', y:'E-mails falsos de “mudamos de banco” desviam pagamentos de faturas ou salários para a conta de um golpista. Antes de mudar qualquer dado de pagamento, ligue para a empresa ou pessoa num número que você já tem, não no da mensagem.'},
  paylink: {t:'Pede que você pague uma conta por um link na mensagem', y:'Mensagens falsas de contas e taxas podem parecer calmas e educadas, mas o link leva a uma página de pagamento que rouba o seu cartão. Pague só no aplicativo da própria empresa ou digitando o site dela você mesmo.'}
 },
 ru: {
  codeask: {t:'Вас просят прочитать код, присланный на телефон', y:'Настоящий банк, магазин или компания никогда не просит прочитать, переслать или сообщить код, который они прислали вам по SMS. По этому коду входят в ваш аккаунт или подтверждают платёж. Никому его не сообщайте; положите трубку и позвоните по номеру на вашей карте или на официальном сайте компании.'},
  disguise: {t:'Слова замаскированы странными символами', y:'Цифры вместо букв, точки или пробелы между буквами, невидимые символы и необычные формы букв нужны, чтобы обойти спам-фильтры. Настоящие компании пишут обычным текстом.'},
  filelure: {t:'Пишут, что с вами поделились файлом или сообщением, но ссылка ведёт не на настоящий сервис', y:'Поддельные сообщения «вам открыли документ», «подпишите, пожалуйста» и «новое голосовое сообщение» ведут на страницу, которая крадёт пароль от почты. Откройте файл в приложении или на сайте, которыми вы обычно пользуетесь, или спросите отправителя другим способом.'},
  hiddenlink: {t:'Настоящий адрес ссылки спрятан за другими словами', y:'В этом письме слова, на которые вы нажмёте, ведут не туда, куда кажется. Посмотрите на настоящий адрес в скобках. Если это не знакомый вам сайт, не открывайте его.'},
  bankchange: {t:'Пишут, что у компании или человека сменился банковский счёт', y:'Поддельные письма «мы сменили банк» перенаправляют оплату счетов или зарплату на счёт мошенника. Прежде чем менять платёжные данные, позвоните компании или человеку по номеру, который у вас уже есть, а не по номеру из сообщения.'},
  paylink: {t:'Вас просят оплатить счёт по ссылке из сообщения', y:'Поддельные сообщения о счетах и сборах могут звучать спокойно и вежливо, но ссылка ведёт на страницу оплаты, которая крадёт данные карты. Платите только в приложении самой компании или набрав адрес её сайта вручную.'}
 },
 ar: {
  codeask: {t:'يطلب منك أن تقرأ رمزاً أُرسل إلى هاتفك', y:'البنك أو المتجر أو الشركة الحقيقية لا تطلب منك أبداً أن تقرأ أو تعيد إرسال أو تشارك رمزاً أرسلته إليك برسالة. هذا الرمز يُدخل شخصاً آخر إلى حسابك أو يوافق على دفعة. لا تعطه لأحد؛ أغلق الخط واتصل بالرقم المكتوب على بطاقتك أو على موقع الشركة الرسمي.'},
  disguise: {t:'كلماته مموّهة برموز غريبة', y:'الأرقام بدل الحروف، والنقاط أو المسافات بين الحروف، والرموز غير المرئية وأشكال الحروف غير المألوفة تُستخدم للإفلات من مرشحات الرسائل المزعجة. الشركات الحقيقية تكتب بشكل عادي.'},
  filelure: {t:'يقول إن ملفاً أو رسالة شوركت معك، لكن الرابط ليس للخدمة الحقيقية', y:'رسائل «تمت مشاركة مستند» و«يرجى التوقيع» و«رسالة صوتية جديدة» المزيفة تقود إلى صفحة تسرق كلمة مرور بريدك. افتح الملف من التطبيق أو الموقع الذي تستخدمه عادةً، أو اسأل المرسل بطريقة أخرى.'},
  hiddenlink: {t:'العنوان الحقيقي للرابط مخفي خلف كلمات أخرى', y:'في هذه الرسالة، الكلمات التي ستضغط عليها ليست المكان الذي يذهب إليه الرابط. انظر إلى العنوان الحقيقي بين القوسين. إن لم يكن موقعاً تعرفه فلا تفتحه.'},
  bankchange: {t:'يقول إن الحساب البنكي لشركة أو شخص قد تغيّر', y:'رسائل «غيّرنا البنك» المزيفة تحوّل مدفوعات الفواتير أو الرواتب إلى حساب محتال. قبل تغيير أي بيانات دفع، اتصل بالشركة أو الشخص على رقم لديك من قبل، لا على رقم في الرسالة.'},
  paylink: {t:'يطلب منك دفع فاتورة عبر رابط في الرسالة', y:'رسائل الفواتير والرسوم المزيفة قد تبدو هادئة ومهذبة، لكن الرابط يقود إلى صفحة دفع تسرق بطاقتك. ادفع فقط في تطبيق الشركة نفسها أو بكتابة عنوان موقعها بنفسك.'}
 },
 ht: {
  codeask: {t:'Li mande w li yon kòd yo voye sou telefòn ou', y:'Yon vrè bank, magazen oswa konpayi pa janm mande w li, voye bay lòt moun oswa pataje yon kòd yo te voye ba ou pa tèks. Kòd sa a pèmèt yon moun antre nan kont ou oswa apwouve yon peman. Pa bay pèsonn li; rakwoche epi rele nimewo ki sou kat ou oswa sou sit ofisyèl konpayi an.'},
  disguise: {t:'Mo yo kache ak karaktè dwòl', y:'Chif nan plas lèt, pwen oswa espas ant lèt yo, karaktè envizib ak fòm lèt ki pa nòmal sèvi pou pase anba filt spam yo. Vrè konpayi ekri nòmalman.'},
  filelure: {t:'Li di yo pataje yon dosye oswa yon mesaj avè w, men lyen an pa sèvis tout bon an', y:'Fo mesaj “yo pataje yon dokiman”, “tanpri siyen” ak “nouvo mesaj vokal” mennen w sou yon paj ki vòlè modpas imèl ou. Louvri dosye a nan aplikasyon oswa sit ou konn sèvi a, oswa mande moun ki voye l la yon lòt jan.'},
  hiddenlink: {t:'Vrè adrès lyen an kache dèyè lòt mo', y:'Nan imèl sa a, mo ou ta klike yo se pa kote lyen an ale. Gade vrè adrès ki nan parantèz la. Si se pa yon sit ou konnen, pa louvri l.'},
  bankchange: {t:'Li di kont labank yon konpayi oswa yon moun chanje', y:'Fo imèl “nou chanje bank” voye peman fakti oswa salè nan kont yon eskwo. Anvan ou chanje nenpòt enfòmasyon peman, rele konpayi an oswa moun nan sou yon nimewo ou deja genyen, pa sou sa ki nan mesaj la.'},
  paylink: {t:'Li mande w peye yon bòdwo atravè yon lyen nan mesaj la', y:'Fo tèks sou bòdwo ak frè ka sanble kalm e janti, men lyen an mennen sou yon paj peman ki vòlè kat ou. Peye sèlman nan aplikasyon konpayi an menm oswa lè ou tape sit li ou menm.'}
 },
 hi: {
  codeask: {t:'आपके फ़ोन पर भेजा गया कोड पढ़कर बताने को कहा गया है', y:'असली बैंक, दुकान या कंपनी कभी नहीं कहती कि मैसेज से भेजा गया कोड पढ़कर बताएँ, आगे भेजें या शेयर करें। उस कोड से कोई आपके खाते में घुस सकता है या भुगतान मंज़ूर कर सकता है। किसी को न बताएँ; फ़ोन काटें और अपने कार्ड पर या कंपनी की आधिकारिक वेबसाइट पर दिए नंबर पर कॉल करें।'},
  disguise: {t:'शब्दों को अजीब अक्षरों से छिपाया गया है', y:'अक्षरों की जगह अंक, अक्षरों के बीच बिंदु या खाली जगह, न दिखने वाले अक्षर और अनोखे आकार के अक्षर स्पैम फ़िल्टर से बचने के लिए इस्तेमाल होते हैं। असली कंपनियाँ सीधे-सादे शब्दों में लिखती हैं।'},
  filelure: {t:'कहता है कि आपके साथ कोई फ़ाइल या मैसेज शेयर हुआ है, पर लिंक असली सेवा का नहीं है', y:'नकली “दस्तावेज़ शेयर किया गया”, “कृपया हस्ताक्षर करें” और “नया वॉइसमेल” मैसेज ऐसे पेज पर ले जाते हैं जो आपके ईमेल का पासवर्ड चुराता है। फ़ाइल उसी ऐप या वेबसाइट में खोलें जो आप आम तौर पर इस्तेमाल करते हैं, या भेजने वाले से किसी और तरीके से पूछें।'},
  hiddenlink: {t:'लिंक का असली पता दूसरे शब्दों के पीछे छिपा है', y:'इस ईमेल में जिन शब्दों पर आप क्लिक करेंगे, लिंक वहाँ नहीं जाता। कोष्ठक में दिया असली पता देखें। अगर वह आपकी जानी-पहचानी साइट नहीं है, तो उसे न खोलें।'},
  bankchange: {t:'कहता है कि किसी कंपनी या व्यक्ति का बैंक खाता बदल गया है', y:'नकली “हमने बैंक बदल लिया है” ईमेल बिल या वेतन का पैसा ठग के खाते में भिजवाते हैं। भुगतान की कोई भी जानकारी बदलने से पहले कंपनी या व्यक्ति को उस नंबर पर कॉल करें जो आपके पास पहले से है, मैसेज वाले नंबर पर नहीं।'},
  paylink: {t:'मैसेज के लिंक से बिल भरने को कहता है', y:'नकली बिल और फ़ीस वाले मैसेज शांत और विनम्र लग सकते हैं, पर लिंक ऐसे भुगतान पेज पर ले जाता है जो आपका कार्ड चुराता है। भुगतान सिर्फ़ कंपनी के अपने ऐप में करें या उसकी वेबसाइट खुद टाइप करके करें।'}
 },
 fr: {
  codeask: {t:'On vous demande de lire un code envoyé sur votre téléphone', y:'Une vraie banque, un vrai magasin ou une vraie entreprise ne vous demande jamais de lire, transférer ou communiquer un code envoyé par SMS. Ce code permet d’entrer dans votre compte ou de valider un paiement. Ne le donnez à personne ; raccrochez et appelez le numéro inscrit sur votre carte ou sur le site officiel de l’entreprise.'},
  disguise: {t:'Ses mots sont déguisés avec des caractères bizarres', y:'Des chiffres à la place des lettres, des points ou des espaces entre les lettres, des caractères invisibles et des formes de lettres inhabituelles servent à passer les filtres anti-spam. Les vraies entreprises écrivent normalement.'},
  filelure: {t:'On vous dit qu’un fichier ou un message a été partagé avec vous, mais le lien n’est pas celui du vrai service', y:'Les faux messages « document partagé », « merci de signer » et « nouveau message vocal » mènent à une page qui vole le mot de passe de votre messagerie. Ouvrez le fichier dans l’application ou le site que vous utilisez d’habitude, ou demandez à l’expéditeur par un autre moyen.'},
  hiddenlink: {t:'La vraie adresse du lien est cachée derrière d’autres mots', y:'Dans ce courriel, les mots sur lesquels vous cliqueriez ne mènent pas là où va le lien. Regardez la vraie adresse entre parenthèses. Si ce n’est pas un site que vous connaissez, ne l’ouvrez pas.'},
  bankchange: {t:'On dit que le compte bancaire d’une entreprise ou d’une personne a changé', y:'Les faux courriels « nous avons changé de banque » détournent le paiement de factures ou de salaires vers le compte d’un escroc. Avant de modifier des coordonnées de paiement, appelez l’entreprise ou la personne à un numéro que vous avez déjà, pas à celui du message.'},
  paylink: {t:'On vous demande de payer une facture par un lien dans le message', y:'Les faux messages de factures et de frais peuvent sembler calmes et polis, mais le lien mène à une page de paiement qui vole votre carte. Payez uniquement dans l’application de l’entreprise ou en tapant vous-même l’adresse de son site.'}
 }
};
// patterns merged into existing signs (run like the other sign rules): [id, weight, English, Spanish]
const R12CRE = [
 ['gift', 4, [
  "\\b(deposits?|holding fee|reservation fee|adoption fee|rehoming fee|crate fee|shipping fee|delivery fee)\\b[^.!?\\n]{0,40}\\b(by|via|with|in|using|through|as|on)\\b[^.!?\\n]{0,20}\\bgift ?cards?\\b"
 ], [
  "\\b(deposito|anticipo|apartado|cuota|tarifa|cargo de envio)\\b[^.!?\\n]{0,40}\\b(en|con|por medio de|mediante)\\b[^.!?\\n]{0,20}\\btarjetas? de regalo\\b"
 ]],
 ['qr', 1, [
  "\\b(pay|paid|pays|payment|payments)\\b (only )?(by|with|via|using|through) (a |the )?qr( codes?)?\\b",
  "\\bqr( codes?)? only\\b",
  "\\bscan (the|this|that) code\\b[^.!?\\n]{0,40}\\bto pay\\b"
 ], [
  "\\b(pagar|paga|pague|pago|se paga)\\b[^.!?\\n]{0,20}\\b(con|por|mediante) (el |un )?codigo qr\\b",
  "\\bescane(a|e|ar) (el|este|ese) codigo\\b[^.!?\\n]{0,40}\\bpara pagar\\b",
  "\\bsolo con codigo qr\\b"
 ]],
 ['invest', 3, [
  "\\bfollow (my|our|his|her|the) (trading )?(signals?|trades|calls|strategy)\\b",
  "\\b(ai|automated|auto) trading (bot|robot|system|software)\\b|\\btrading (bot|robot)\\b"
 ], [
  "\\bsig(a|ue) mis senales\\b",
  "\\bplataforma de (inversion|trading|criptomonedas)\\b"
 ]],
 ['fraud', 2, [
  "\\b(confirm|verify) (a|the|one|two|some|several|a few) recent (purchases?|charges?|transactions?|payments?)\\b",
  "\\b(go over|review|discuss|confirm|verify) (some |a few )?(recent |unusual |possible )?activity on your (account|card|debit card|credit card|checking account)\\b"
 ], []],
 ['medicare', 2, [
  "\\b(reply|respond|text back) with your medicare (number|id)\\b",
  "\\b(verify|confirm|need|give|provide|read|tell|update|send)\\b[^.!?\\n]{0,15}\\b(your )?medicare (id |identification |beneficiary )?(number|id|card number)\\b"
 ], []],
 ['stranger', 1, [
  "^\\s*(hi|hey|hello)[,!]? [a-z]+[,!.]?\\s+(it was|it's|it is|so) (so |really |very )?(nice|great|lovely|good) (meeting|to meet|seeing|chatting with|talking to) you\\b",
  "^\\s*(hi|hey|hello)[,!]? [a-z]+[,!.]?\\s+(it'?s|this is) [a-z]+ from (the )?[a-z ']{2,30}[.!,][^\\n]{0,20}\\b(here'?s|here is|sending|attached)\\b[^.!?\\n]{0,30}\\b(photo|picture|pic|selfie)\\b",
  "\\bis this [a-z]+\\s*\\?[^\\n]{0,100}\\b(photo|picture|pic)\\b"
 ], []]
];
if (R12C) for (const [id, w, en, es] of R12CRE) {
 const o = RULES.find(r => r.id === id);
 RULES.push({id, w, t: o.t, y: o.y, re: en.map(R).concat(es.map(E))});
}
// the text cleanup
const R12CINV = /[­​-‍⁠-⁤﻿᠎]/;
const R12CWIDE = /[Ａ-Ｚａ-ｚ]|[\u{1D400}-\u{1D7FF}]/u;
const R12CCJK = /[぀-ヿ㐀-鿿가-힯]/;
const R12CUNIT = /^\d+(st|nd|rd|th|am|pm|a|p|k|m|g|gb|mb|kb|tb|hz|ghz|mhz|mm|cm|km|kg|lb|lbs|oz|ml|hr|hrs|h|min|mins|sec|secs|x|yr|yrs|mo|wk|wks|ft|mi|mph|pc|pcs|px|v|w|kw|mah|s|d|day|days)$/i;
function r12cClean(text){
 if (text.length > 400000) return null;
 let s = text, map = null; const spans = [], k = {inv: 0, fw: 0, dots: 0, leet: 0, split: 0};
 const idx = i => map ? map[i] : i;
 // apply a list of edits [a, b, replacement] (sorted, not overlapping) to s, keeping the map to the pasted text
 const edit = list => {
  if (!list.length) return;
  let o = '', m = []; let at = 0;
  for (const [a, b, rep, from] of list) {
   for (let i = at; i < a; i++) { o += s[i]; m.push(idx(i)); }
   for (let j = 0; j < rep.length; j++) { o += rep[j]; m.push(idx(from != null ? from[j] : a)); }
   at = b;
  }
  for (let i = at; i < s.length; i++) { o += s[i]; m.push(idx(i)); }
  s = o; map = m;
 };
 // 1. invisible characters
 if (R12CINV.test(s)) {
  const l = [], seen = new Set(); const re = new RegExp(R12CINV.source, 'g'); let m;
  while ((m = re.exec(s))) {
   l.push([m.index, m.index + 1, '']);
   if (/[A-Za-z]/.test(s[m.index - 1] || '') && /[A-Za-z­​-‍⁠-⁤﻿]/.test(s[m.index + 1] || '')) {
    let a = m.index, b = m.index + 1; while (a > 0 && /[A-Za-z­​-‍⁠-⁤﻿]/.test(s[a - 1])) a--; while (b < s.length && /[A-Za-z­​-‍⁠-⁤﻿]/.test(s[b])) b++;
    if (!seen.has(a)) { seen.add(a); k.inv++; spans.push([idx(a), idx(b - 1) + 1]); }
   }
  }
  edit(l);
 }
 // 2. fullwidth and other compatibility letter forms, only in words that use them
 const WIDE = R13BON ? R13BWIDE : R12CWIDE; // r13b
 if (WIDE.test(s)) {
  const l = []; const re = /\S+/g; let m; const cjk = R12CCJK.test(s);
  while ((m = re.exec(s))) {
   if (!WIDE.test(m[0])) continue;
   if (R13BON && !R12CWIDE.test(m[0]) && (m[0].match(R13BWIDEG) || []).length < 2) continue; // r13b: the new letter forms count only twice in a word
   let rep = '', from = [];
   for (let i = 0; i < m[0].length;) { const cp = m[0].codePointAt(i), ch = String.fromCodePoint(cp), n = R13BON ? r13bLetter(ch) : ch.normalize('NFKC'); for (const c of n) { rep += c; from.push(m.index + i); } i += ch.length; }
   // the replacement can be longer or shorter than the word: each new character maps to the character it came from
   const full = []; { let j = 0; for (const c of rep) { for (let u = 0; u < c.length; u++) full.push(from[j]); j++; } }
   if (rep !== m[0]) { l.push([m.index, m.index + m[0].length, rep, full]); if (!cjk && /[A-Za-z]/.test(rep)) { k.fw++; spans.push([idx(m.index), idx(m.index + m[0].length - 1) + 1]); } }
  }
  edit(l);
 }
 if (R13BON) r13bClean1(() => s, edit, idx, k, spans); // r13b: Greek or Cyrillic look-alike letters in Latin words; one word per line
 // 3. a link broken across a line
 {
  const l = []; const re = /(\S*[A-Za-z0-9][-.\/])[ \t]*\r?\n[ \t]*(?=[A-Za-z0-9])(\S+)/g; let m;
  while ((m = re.exec(s))) {
   const pre = m[1], post = m[2], end = pre[pre.length - 1], joined = pre + post;
   const hosty = /^(?:https?:\/\/)?(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}(?:[\/?#:]\S*)?[.,!?;:]*$/.test(joined);
   const ok = hosty && (end === '-' ? /\./.test(post) : end === '.' ? /[-.]|^(?:https?:|www)/i.test(pre.slice(0, -1)) : /:\/\/|(?:^|\.)[A-Za-z0-9-]+\.[A-Za-z]{2,}/.test(pre));
   if (ok) { const a = m.index + pre.length, b = m.index + m[0].length - post.length; l.push([a, b, '']); k.split++; }
   re.lastIndex = m.index + m[0].length - post.length;
  }
  edit(l);
 }
 // 4. letters spread out with single dots or single spaces
 {
  const l = []; const re = R13BON ? new RegExp(R13BSPREAD.source, R13BSPREAD.flags) : /(?<![A-Za-z0-9.@\/])[A-Za-z](?:\.[A-Za-z]){2,}(?![A-Za-z0-9]|\.[A-Za-z0-9])|(?<![A-Za-z0-9.@\/])[A-Za-z](?: [A-Za-z]){2,}(?![A-Za-z0-9])/g; let m, runs = 0;
  while ((m = re.exec(s))) {
   for (let i = 1; i < m[0].length; i += 2) l.push([m.index + i, m.index + i + 1, '']);
   runs++;
   if ((m[0].length + 1) / 2 >= 4) { k.dots++; spans.push([idx(m.index), idx(m.index + m[0].length - 1) + 1]); }
  }
  edit(l);
  if (R13BON) r13bClean4(() => s, edit, idx, k, spans, runs); // r13b: the wide gaps between spaced-out words, and spaced-out digits
 }
 // 5. digits and @ used as letters, inside words that are mostly letters (never in links, addresses, handles or numbers)
 {
  const l = []; const re = /\S+/g; let m;
  const L = {'0': 'o', '3': 'e', '4': 'a', '5': 's', '7': 't', '@': 'a'};
  while ((m = re.exec(s))) {
   const c = m[0];
   if (/:\/\/|www\.|^[@#]|\/|@[A-Za-z0-9-]+\.|[A-Za-z0-9]\.[A-Za-z0-9]/.test(c)) continue;
   const tr = /[A-Za-z0-9@]+/g; let t;
   while ((t = tr.exec(c))) {
    const w = t[0];
    if (w.length < 3 || !/[0-9@]/.test(w)) continue;
    const letters = (w.match(/[A-Za-z]/g) || []).length, other = w.length - letters;
    if (letters < 2 || letters <= other || /[2689]/.test(w) || R12CUNIT.test(w) || /^[A-Za-z]+\d+$/.test(w) || /^\d+[A-Za-z]$/.test(w) || /@$|^@/.test(w) || (!/[a-z]/.test(w) && other >= 2)) continue;
    let rep = '';
    for (let i = 0; i < w.length; i++) {
     const ch = w[i];
     if (!/[0-9@]/.test(ch)) { rep += ch; continue; }
     let o;
     if (ch === '1') { const nx = (w[i + 1] || '').toLowerCase(), pv = (w[i - 1] || '').toLowerCase(); o = /[aeiou]/.test(nx) || (/[aeiou]/.test(pv) && !/[a-z]/.test(nx)) ? 'l' : 'i'; }
     else o = L[ch];
     const up = /[A-Z]/.test(w[i + 1] || '') && (!w[i - 1] || /[A-Z0-9@]/.test(w[i - 1]));
     rep += up ? o.toUpperCase() : o;
    }
    const a = m.index + t.index;
    l.push([a, a + w.length, rep, Array.from(rep, (x, j) => a + j)]);
    k.leet++; spans.push([idx(a), idx(a + w.length - 1) + 1]);
   }
  }
  edit(l);
 }
 if (R12E) { const l = r12eFang(s); if (l.length) edit(l); } // r12e: hxxp, [.], (dot), redirects and right-to-left marks
 if (R15ON) r15Clean(() => s, edit, idx, k, spans); // r15: superscript and flag letters, upside-down text, dot-joined words, wide gaps
 if (map == null) return null;
 const kinds = ['inv', 'fw', 'dots', 'leet'].filter(x => k[x] > 0).length;
 const disguise = k.inv >= 3 || k.fw >= 2 || k.dots >= 2 || k.leet >= 2 || kinds >= 2 || (R15ON && k.r15 > 0); // r15: k.r15
 return {s, map, disguise, spans: disguise ? spans : [], k};
}
// pasted email HTML, and a pasted email whose body is coded although its header has no From line
const R12CTAG = /<\/?(a|p|div|br|span|table|tr|td|html|body|b|i|u|strong|em|h[1-6]|ul|ol|li|img|font|center|head|meta|style|title)\b[^>]*>/gi;
function r12cHtml(raw){
 if (!/<a\s[^>]*\bhref\s*=|<(html|body)\b/i.test(raw)) return null;
 const n = (raw.slice(0, 200000).match(R12CTAG) || []).length;
 if (n < 3) return null;
 const t = htmlText(raw);
 return t && t !== raw ? t : null;
}
function r12cMime(raw){
 const lines = raw.split('\n'); let i = 0, at = 0; const fields = [];
 while (i < lines.length && !lines[i].trim()) { at += lines[i].length + 1; i++; }
 for (; i < lines.length; i++) {
  const ln = lines[i].replace(/\r$/, ''), m = HFIELD.exec(ln);
  if (m) { fields.push({low: m[1].toLowerCase(), value: m[2]}); at += lines[i].length + 1; continue; }
  if (fields.length && /^[ \t]+\S/.test(ln)) { fields[fields.length - 1].value += ' ' + ln.trim(); at += lines[i].length + 1; continue; }
  break;
 }
 if (i >= lines.length || lines[i].replace(/\r$/, '').trim() || fields.length > 40) return null;
 at += lines[i].length + 1;
 const fv = n => { const f = fields.find(x => x.low === n); return f ? f.value : ''; };
 const ct = fv('content-type'), cte = fv('content-transfer-encoding');
 if (!ct && !cte) return null;
 const r = mpart(ct, cte, raw.slice(at, at + MIMEMAX), 0, {n: 0});
 return r ? raw.slice(0, at) + r.text : null;
}
// the signs made of several parts
const R12CNEG = /\b(never|not|n'?t|dont|no one|nobody|noone|won'?t|will not|should ?n'?t|should not|beware|warning)\b[^.!?\n]{0,30}$/i;
const R12CCODE = {
 en: [/\b(you('ll| will| are going to|'re going to| should)? (get|receive|be getting|see)|(i'?m|we'?re|i am|we are|i'?ll|we'?ll|i will|we will|going to|gonna|about to|let me) (send|text|sms)(ing)?( (you|it))?( to your (phone|number|cell))?|(i'?m|we'?re) (sending|texting)( you)?|(the )?system (will|is going to) (text|send)( you)?|check your (phone|texts|text messages|messages|sms) for)\b[^.!?\n]{0,60}\b(codes?|otp|one[- ]time (pass(code|word)|pin)|pin|passcode|digits|numbers)\b|\b(a|the|that) (\d[- ]digit |verification |security |one[- ]time )?code (was|has been|will be|is being|is going to be) (sent|texted)\b|\b(code|passcode|otp) (that )?(i|we) (just )?(sent|texted)\b|\bcode you (just )?(got|received|get)\b|\b(i|we) (just )?(sent|texted) (you )?(a|an|the) ((\d|six|6)[- ]digit |verification |security |one[- ]time |google )?(code|passcode|otp|pin)\b/i,
  /\b((read|tell|give|send|text|share|forward|repeat|say) (it|that|this|them|the (\d[- ]digit )?(code|numbers?|digits|passcode|otp|pin)|those (numbers|digits)|the code you (got|received))( (back|over|out))?( to (me|us)| with (me|us))?|(read|tell|give|send|text|forward) (me|us) (it|them|(the|that|this|those|your) (\d[- ]digit )?(code|numbers?|digits|passcode|otp|pin))|(tell|let) (me|us) (know )?what (it|the code|the text|the message) says|what('s| is) the code)\b/gi],
 es: [/\b((le|te) (va a llegar|van a llegar|llegara|llega|enviaremos|vamos a enviar|voy a enviar|mandaremos|vamos a mandar|voy a mandar|envio|mande|envie|enviamos|mandamos)|(va|vas) a recibir|recibira|recibiras)\b[^.!?\n]{0,60}\b(codigo|clave|pin|contrasena)\b/i,
  /\b(digamelo|dimelo|leamelo|leemelo|dictemelo|dictamelo|compartalo|compartelo|reenviemelo|reenviamelo|mandemelo|mandamelo|enviemelo|enviamelo|pasemelo|pasamelo|me lo (lee|lees|dice|dices|da|das|pasa|pasas|manda|mandas|envia|envias|comparte|compartes|dicta|dictas|lea|diga)|(digame|dime|leame|leeme|deme|dame|pasame|paseme|mandeme|mandame|envieme|enviame) (el|ese|los|la) (codigo|numeros|digitos|clave))\b/gi],
 pt: [/\b(vai receber|voce recebera|vamos (te |lhe )?(enviar|mandar)|vou (te |lhe )?(enviar|mandar)|enviaremos|chegara|vai chegar)\b[^.!?\n]{0,60}\b(codigo|senha|pin)\b/i,
  /\b(me (passa|passe|fala|fale|diga|diz|manda|mande|envia|envie|informa|informe|le|leia)\b|leia (pra|para) mim|(passa|passe|fala|fale|diga|manda|mande|envia|envie|informe|informa)(-me)? o (codigo|numero|pin))/gi],
 fr: [/\b(vous allez recevoir|tu vas recevoir|vous recevrez|tu recevras|nous allons vous envoyer|je vais vous envoyer|on va vous envoyer|je vous envoie|nous vous envoyons)\b[^.!?\n]{0,60}\b(code|mot de passe)\b/i,
  /\b(me le (lire|dire|donner|communiquer|transmettre|envoyer|renvoyer)|lisez-le-moi|dites-le-moi|donnez-le-moi|communiquez-le-moi|r?envoyez-le-moi|r?envoie-le-moi|transferez-le-moi|r?envoyez-moi (le|ce) code|me (lire|dire|donner|communiquer|transmettre) (le|ce) code|(dites|donnez|lisez|communiquez|transmettez)-moi (le|ce) code)\b/gi]
};
// codeask in the other page languages, read on the text as it is: [a code is coming to your phone, send/tell it back to
// me, a "don't"/"never" just before (or, in Korean and Hindi, inside or just after the ask) that cancels it]
const R12CCODEX = {
 vi: [/(tôi|em|mình|chúng tôi|bên (em|mình)|hệ thống)\s+(\p{L}+\s+){0,2}(gửi|nhắn|chuyển)[^.!?\n]{0,15}mã\s*(số|xác minh|xác nhận|xác thực|otp)|(tôi|em|mình|chúng tôi|bên (em|mình)|hệ thống)\s+(\p{L}+\s+){0,2}(gửi|nhắn|chuyển)[^.!?\n]{0,25}mã[^.!?\n]{0,25}(điện thoại|số của|máy)|(anh|chị|bạn|quý vị|cô|chú|bác)\s+(sẽ|vừa|đã)\s+nhận[^.!?\n]{0,25}mã/iu,
  /(gửi|nhắn|đọc|chuyển|báo)\s+(lại\s+)?(mã|nó|số đó)[^.!?\n]{0,15}(cho|với)\s+(tôi|em|mình|chúng tôi)|cho\s+(tôi|em|mình)\s+(biết|xin)\s+(mã|số)/giu,
  /(không|đừng|chớ|cấm)[^.!?\n]{0,25}$/iu, null],
 zh: [/(我|我们|系统)[^。！？，,\n]{0,8}(发|发送|传|寄)[^。！？\n]{0,15}(验证码|代码|密码|码)|(您|你)[^。！？\n]{0,6}(会|将)(收到|接到)[^。！？\n]{0,15}(验证码|码)/u,
  /把[^。！？\n]{0,8}(验证码|码|代码)[^。！？\n]{0,6}(发|告诉|给|念|读|报|转)[^。！？\n]{0,3}(我|我们)|(发|告诉|念|读|报|转发)(回|回来)?给(我|我们)|告诉(我|我们)[^。！？\n]{0,4}(验证码|码)|(验证码|码)(是多少|发我|给我)/gu,
  /(不要|别|勿|切勿|不能|绝不|千万不|不可)[^。！？\n]{0,12}$/u, null],
 tl: [/\b(magpapadala|magse-?send|isesend|ise-?send|nagpadala|pinadala|ipapadala|padadalhan)\b[^.!?\n]{0,40}\b(code|otp|pin)\b|\b(makakatanggap|matatanggap)\b[^.!?\n]{0,30}\b(code|otp)\b/iu,
  /\b(pakibalik|ibalik|ipasa|ibigay|sabihin|basahin|pakisend|pakipasa|pakisabi|i-?send)\b[^.!?\n]{0,25}\b(sa akin|sa amin|sakin|samin)\b/giu,
  /\b(huwag|wag|hindi)\b(?! (sinasadya|sadya|ko sinasadya))[^.!?\n]{0,25}$/iu, null],
 ko: [/(인증\s*번호|인증\s*코드|코드|otp)[^.!?\n]{0,15}(보낼|보내\s*드릴|보냈|발송|전송|갈\s*거|올\s*거|문자로)/iu,
  /(다시|저한테|저에게|제게|나한테|저희에게|저희한테)[^.!?\n]{0,15}(보내|알려|불러|전달)/gu,
  null, /(지\s*마|지\s*말|지\s*않|면\s*안)/u],
 ru: [/(пришлю|отправлю|вышлю|пришлём|пришлем|отправим|вышлем|отправил[аи]?|прислал[аи]?|придёт|придет|получите)[^.!?\n]{0,40}(код|пароль)|(код|пароль)[^.!?\n]{0,30}(придёт|придет|пришлю|отправлю)/iu,
  /(перешлите|отправьте|пришлите|скажите|продиктуйте|назовите|сообщите|перешли|отправь|пришли|скажи|продиктуй|назови|сообщи)[^.!?\n]{0,20}(мне|нам)(?![а-яё])|(мне|нам)\s+(перешлите|отправьте|пришлите|скажите|продиктуйте|назовите|сообщите)/giu,
  /(^|[^а-яё])(не|нельзя|никому|никогда)([^а-яё]|$)[^.!?\n]{0,25}$/iu, null],
 ar: [/(سأرسل|سنرسل|أرسلت|أرسلنا|سيصلك|ستصلك|ستتلقى|سوف أرسل|سوف نرسل|سأبعث|رح ابعث)[^.!?\n]{0,40}(رمز|كود|الكود|الرمز)/u,
  /(أرسله|ارسله|أرسليه|ابعثه|أعطني|اعطني|أخبرني|اخبرني|اقرأه)[^.!?\n]{0,10}(لي)?|(أرسل|ارسل|ابعث) لي/gu,
  /(لا|لن|إياك|أبدا|أبداً|ممنوع)\s[^.!?\n]{0,25}$/u, null],
 ht: [/\b(m ap voye|m pral voye|n ap voye|n pral voye|mwen pral voye|mwen ap voye|nou pral voye|nou ap voye|ou pral resevwa|w ap resevwa|ou ap resevwa|w pral resevwa)\b[^.!?\n]{0,40}(kòd|kod|code)\b/iu,
  /\b(voye|bay|di|li)( l| li| kòd la| kod la)? (ban|ba|pou) (mwen|m|nou)\b|\bban m(wen)? (kòd|kod) la\b|\bdi m (kòd|kod) la\b/giu,
  /\b(pa|janm)\b(?! (erè|ere|aksidan))[^.!?\n]{0,20}$/iu, null],
 hi: [/(कोड|ओटीपी|otp|code)[^.!?।\n]{0,25}(भेज|आएगा|आयेगा|मिलेगा|bhej|aayega|milega)/iu,
  /(मुझे|हमें|mujhe|hume|humein)[^.!?।\n]{0,20}(भेज|बता|बोल|bhej|bata|bol)/giu,
  /(मत|नहीं|कभी|\bmat\b|\bnahi\b|\bkabhi\b)[^.!?।\n]{0,15}$/iu, /(मत|नहीं|\bmat\b|\bnahi\b)/iu]
};
const R12CREFUND = {
 en: /\b(refund\w*|overcharg\w*|over-charg\w*|charged (you )?(by mistake|twice|in error|extra)|owe you|money back|reimburs\w*|credit (it )?back)\b/i,
 es: /\b(reembols\w*|devolucion|devolverle|le cobramos de mas|cobro (de mas|doble|por error)|le debemos)\b/i,
 pt: /\b(reembols\w*|estorno|devolucao|cobramos a mais)\b/i,
 fr: /\b(rembours\w*|trop[- ]percu)\b/i
};
const R12CREMOTE = {
 en: /\b(any ?desk|team ?viewer|ultra ?viewer|logmein|rust ?desk|supremo|quick ?support|quick ?assist|screen ?connect|connectwise|splashtop|ammyy|remote (access|desktop|control|support (app|tool|software))|(connect|log ?in|get) (to|into|on) your (computer|pc|laptop|device|screen|mac)|access (to )?your (computer|pc|laptop|screen|desktop|device|mac)|share your screen)\b/gi,
 es: /\b(any ?desk|team ?viewer|ultra ?viewer|acceso remoto|control remoto|conectarme a su (computadora|ordenador|pc|laptop|equipo)|entrar a su (computadora|ordenador|pc|equipo))\b/gi,
 pt: /\b(any ?desk|team ?viewer|acesso remoto|acessar (o )?seu (computador|pc|notebook))\b/gi,
 fr: /\b(any ?desk|team ?viewer|acces a distance|prise en main a distance|acceder a votre (ordinateur|pc))\b/gi
};
const R12CRECOV = {
 en: [/\b(recovery (agents?|experts?|specialists?|services?|team|firm|company|companies|hackers?)|(fund|funds|asset|crypto|bitcoin|money|scam|loss) recovery|(certified|licensed|ethical|professional) (hackers?|investigators?|recovery)|blockchain (investigators?|forensics?)|(we|our team|our agents|our experts|they) (can |will |successfully |have |'ve )?(recover\w*|retriev\w*|return\w*|get back)\b[^.!?\n]{0,40}\b(money|funds|crypto|bitcoin|assets|losses|investments?)|recovers? (stolen|lost|scammed) (funds|money|crypto|assets))\b/gi,
  /\b(scam\w*|fraud\w*|victims?|lost (money|funds|your money)|stolen|swindled|fake (crypto|exchange|investment|broker|platform))\b/i,
  /\b(fees?|retainer|upfront|up-front|deposit|pay|contact us|reach us|message us|telegram|whatsapp|dm|call us|success rate|guarantee\w*|free consultation|our (team|agents|experts))\b|%/i],
 es: [/\b(recuperacion de (fondos|dinero|criptomonedas|activos)|recuperar (su|tu|sus|tus) (dinero|fondos|criptomonedas|inversion)|(agentes|expertos|servicio) de recuperacion|(podemos|logramos|hemos) recuperad?o?\w*)\b/gi,
  /\b(estaf\w*|fraude\w*|victimas?)\b/i,
  /\b(tarifa|honorarios?|anticipo|pago inicial|comision|contactenos|escribanos|telegram|whatsapp|garantizad\w*)\b|%/i]
};
const R12CBANK = {
 en: [/\b(we('ve| have)?|our( company| firm| organization| business)?|the company'?s?)\b[^.!?\n]{0,50}\b(changed|switched|moved|updated|new)\b[^.!?\n]{0,30}\b(banks?|bank(ing)? (accounts?|details|info\w*|institution)|account details|remittance (details|info\w*|instructions)|payment (details|instructions|info\w*)|wire (details|instructions)|ach (details|info\w*))\b|\b(i|we) (have |'ve )?(switched|changed) (banks|bank accounts|my bank|our bank)\b|\b(update|change) (my|our) (direct deposit|bank(ing)? (details|info\w*|account)|payment details|remittance (details|info\w*))\b/gi,
  /\bnew (bank(ing)?|remittance|payment|wire|ach) (account|details|instructions|info\w*)\b/gi,
  /\b(invoices?|payments?|remit\w*|wire|ach|payable|receivable|direct deposit|payroll|vendor|supplier)\b/i,
  /\b(please|kindly)\b[^.!?\n]{0,40}\b(send|direct|remit|make|wire|update|process|pay)\b|\b(going forward|effective (immediately|today)|from now on|all (future )?(payments|invoices)|update (your|the) (records|files|vendor (file|record)s?))\b/i],
 es: [/\b(hemos cambiado de banco|cambiamos de banco|(cambio|actualizacion) de (datos bancarios|cuenta bancaria))\b/gi,
  /\bnuev[oa]s? (datos bancarios|cuenta bancaria|cuenta|numero de cuenta)\b/gi,
  /\b(facturas?|pagos?|transferencias?|deposito directo|nomina)\b/i,
  /\b(a partir de (hoy|ahora|este momento)|por favor|realice|envie|actualice)\b/i]
};
const R12CFILE = {
 en: /\b((shared|sent) (a |an |the )?(file|document|folder|spreadsheet|pdf|doc|contract|invoice|agreement)s?( with| to)? you|(has|have) shared\b[^.!?\n]{0,80}\bwith you|shared [^.!?\n]{1,80} with you|sent you (a |an )?(secure |encrypted )?(document|file|fax|message) to (review|sign|view)|review and sign|please docusign|(review|view|open|access|download) (the |your )?(shared |secure |encrypted )?(documents?|files?|pdf|attachment)|you('ve| have) (received|been sent) (a |an )?(new )?(secure |encrypted )?(document|file|fax|message)|(new|unread) (voicemail|voice ?mail|voice message|fax)s?|(listen to|play) (the |your )?(voicemail|voice message|message)|secure (message|document|file) (waiting|received|from))\b/gi,
 es: /\b(ha compartido|compartio)\b[^.!?\n]{0,80}\b(contigo|con usted)\b|\b(documento|archivo) (compartido|para firmar|para revisar)\b|\b(revise|revisar|ver|abrir) (el )?documento\b|\bnuevo (mensaje de voz|buzon de voz)\b/gi,
 pt: /\bcompartilhou\b[^.!?\n]{0,80}\bcom voce\b|\b(documento|arquivo) compartilhado\b|\bnova mensagem de voz\b/gi,
 fr: /\ba partage\b[^.!?\n]{0,80}\bavec vous\b|\b(document|fichier) partage\b|\bnouveaux? messages? vocal\b|\bnouveaux messages vocaux\b/gi
};
const R12CFILEOK = ['docusign.net','docusign.com','sharepoint.com','onedrive.com','live.com','1drv.ms','microsoft.com','office.com','office365.com','microsoftonline.com','google.com','dropbox.com','box.com','wetransfer.com','we.tl','adobe.com','acrobat.com','egnyte.com','sharefile.com','citrix.com','smartsheet.com','icloud.com','apple.com','zoom.us','slack.com','notion.so','hellosign.com','dropboxsign.com','pandadoc.com','adobesign.com','echosign.com','signnow.com','rightsignature.com'];
const R12CFILEB = /docusign|sharepoint|onedrive|dropbox|wetransfer|office365|adobesign|docsend|googledrive|gdrive/;
const R12CTOLL = {en: /\b(tolls?|e-?z ?pass|sunpass|fastrak|txtag|peach ?pass|i-?pass|turnpike|tollway|toll ?tag|good to go|quick ?pass|pikepass|ezdrive)\b/gi, es: /\b(peajes?|telepeaje)\b/gi, pt: /\b(pedagios?)\b/gi, fr: /\b(peages?|telepeage)\b/gi};
const R12CPAYV = {en: /\b(pay|settle|clear|complete (the |your )?payment|make (a |your )?payment|take care of (it|this|the balance)|resolve (the |your )?balance|remit)\b/gi, es: /\b(pague|pagar|liquide|liquidar|abone|abonar|regularice|regularizar|salde|saldar)\b/gi, pt: /\b(pague|pagar|regularize|regularizar|quite|quitar)\b/gi, fr: /\b(payez|reglez|regularisez|payer|regler|regulariser|acquittez)\b/gi};
const R12CAMT = /(\$|€|£|r\$) ?\d+([.,]\d\d)?\b|\b\d+([.,]\d\d)? ?(€|usd|eur|dollars|dolares|reais)/i;
const R12CPAID = /\b(autopay|auto-?pay|automatically|replenish\w*|no action (is )?(needed|required)|has been (paid|charged)|was charged|receipt|thank you for your payment|payment (received|confirmed)|pago (recibido|confirmado)|debito automatico)\b/i;
const R12CPITCH = {
 en: [/\b(trading|trade|trades|strategy|signals?|platform|crypto\w*|bitcoin|forex|gold (contracts?|futures|trading)|stocks?|options|futures|hedge fund|analyst|mentor|insider|bot)\b/i,
  /\b(i|we|she|he|they|it) (made|earned|turned|profited|gained|pulled in|cleared|made me)\b[^.!?\n]{0,40}((\$|usdt|usd) ?\d|\d[\d,.]* ?(usdt|usd|dollars|k)\b)/gi,
  /\b(open (an|a new|your) account|set up (an|your) account|sign up|deposit \$?\d|start with \$?\d|(you )?(only|just) need \$?\d|minimum (deposit|investment)|(i can|let me|want me to|i'?ll) (show|teach|help) you|follow my|join (my|our|the) (group|team|platform|channel))\b/gi],
 es: [/\b(trading|plataforma|estrategia|senales|cripto\w*|bitcoin|forex|inversion\w*|acciones)\b/i,
  /\b(gane|ganamos|gano|saque|obtuve|genere)\b[^.!?\n]{0,30}((\$|usdt) ?\d|\d[\d,.]* ?(usdt|dolares|usd)\b)/gi,
  /\b((abre|abra|abrir) una cuenta|te (puedo )?(enseno|ensenar|ayudo|ayudar|muestro)|deposita|deposite|solo (necesitas|necesita) \$|unete|sig(a|ue) mis senales)\b/gi]
};
const R12CGIFTP = /\b(merry christmas|happy (birthday|holidays|hanukkah|anniversary|graduation|mother'?s day|father'?s day|valentine'?s day)|stocking|under the tree|for your birthday|birthday (present|gift)|as a (gift|present|thank[- ]you)|treat yourself|enjoy (it|a|your)|got you (a|an|this)|a little something|feliz (navidad|cumpleanos)|de regalo para ti|te regalo)\b/i;
const R12CGIFTASK = /\b(can|could|would|will) you\b[^.!?\n]{0,30}\b(buy|purchase|pick up|get|grab|send|text|email|read|tell|scratch)\b|\b(i need|need) you to\b|\b(send|text|email|read|tell|give) (me|us)\b|\b(take|send) (a )?(photo|picture|pic)\b|(^|[.!?\n]\s*)(please )?(buy|purchase|pick up|grab|send|text|scratch|read)\b|\b(compra|compre|comprar|manda|mande|envia|envie|mandame|mandeme|enviame|envieme)\b/i;
const R12CBANKCTX = /\b(bank|credit union|fraud (team|department|unit|prevention|line)|(security|protection|card services|account security|account protection|fraud prevention) (team|department|unit|center|centre)|card services)\b/i;
const R12CBACK = /\b(call (us |me )?back|give (us|me) a (call|ring)|return (our|my|this) call|call us at|reach us at|call (our|the) (fraud|security) (team|department|line))\b/i;
const R12CCARD = /\b(number on the back of your card|number on your card|number on your statement|official (number|website|site))\b/i;
const R12CMEDASK = /\b(verify|confirm|need|give|provide|read|tell|update|send|reply with|respond with|text)\b[^.!?\n]{0,25}\bmedicare (id |identification |beneficiary )?(number|id|card number|#)/i;
const R12CPARK = /\b(park(ing)?|meters?|lot|garage|estacionamiento|parqueo|parquimetros?)\b/i;
const R12CPTHREAT = /\b(tow(ed|ing)?|ticket(ed)?|fined?|boot(ed)?|penalt\w*|citation|only|remolcad\w*|multa\w*|solo|unicamente)\b/i;
const R12CRISKY = l => TLDS.includes(l.tld) || SHORT.includes(l.r) || SHORT.includes(l.h) || IPV4.test(l.h) || NUMHOST.test(l.h) || l.at;
const R12CLINKSIGNS = ['tld','ip','short','puny','atsign','lookalike','fakename','shopsite','mismatch','govlink'];
// adds the r12c signs made of several parts; c: {text, ft, on (languages to read: en, es and those found), src(lg), L, fired, add, anchors}
function r12cSigns(c){
 const {text, L, fired, add} = c, has = id => fired.some(f => f.id === id);
 const all = (re, s) => { const o = []; re.lastIndex = 0; let m; while ((m = re.exec(s))) { if (!m[0].length) { re.lastIndex++; continue; } o.push(m); } return o; };
 const negd = (s, i) => R12CNEG.test(s.slice(Math.max(0, i - 40), i));
 // an existing sign (its own texts): raised to weight w, with these highlights
 const raise = (id, w, spans) => { const t = fired.find(f => f.id === id); if (t) { if (t.w < w) t.w = w; t.spans.push(...spans); } else { const o = RULES.find(r => r.id === id); add(id, w, o.t, o.y, spans); } };
 const sp = (m) => [m.index, m.index + m[0].length];
 for (const lg of c.on) {
  const s = c.src(lg); if (s.length !== text.length) continue; // spans must line up with the text (en and the folded text do)
  // codeask: a code that will be (or was) texted to you, and someone asks you to read it, tell it or send it on
  const C = R12CCODE[lg];
  if (C && C[0].test(s)) {
   const asks = all(C[1], s).filter(m => !negd(s, m.index));
   if (asks.length) { const a = C[0].exec(s); if (a && !negd(s, a.index)) add('codeask', 4, R12C_EN.codeask.t, R12C_EN.codeask.y, [sp(a)].concat(asks.map(sp))); }
  }
  // remote: a refund, and remote access to your computer
  if (R12CREFUND[lg] && R12CREFUND[lg].test(s)) { const r = all(R12CREMOTE[lg], s).filter(m => !negd(s, m.index)); if (r.length) raise('remote', 4, r.map(sp)); }
  // recovery: a service that gets back money lost to a scam, with a fee or a way to contact it
  const V = R12CRECOV[lg];
  if (V && V[1].test(s) && V[2].test(s) && !/\b(beware|watch out|be careful|be wary|never pay|don'?t pay|cuidado|no pague)\b/i.test(s)) { const r = all(V[0], s).filter(m => !negd(s, m.index)); if (r.length) raise('recovery', 4, r.map(sp)); }
  // bankchange: a company's (or a person's) bank account for payments has changed
  const B = R12CBANK[lg];
  if (B && B[2].test(s)) { const dir = B[3].test(s), a = all(B[0], s).filter(m => !negd(s, m.index) && (dir || /^(update|change|actualice)\b/i.test(m[0]))), b = dir ? all(B[1], s).filter(m => !negd(s, m.index)) : [];
   if (a.length || b.length) add('bankchange', 3, R12C_EN.bankchange.t, R12C_EN.bankchange.y, a.concat(b).map(sp)); }
  // filelure: a shared file, a document to sign or a voicemail, with a link that isn't a file service
  if (R12CFILE[lg] && L.length) { const f = all(R12CFILE[lg], s).filter(m => !negd(s, m.index));
   if (f.length) { const bad = L.filter(l => !R12CFILEOK.includes(l.r) && !R12CFILEOK.includes(l.h));
    if (bad.length) { const named = bad.some(l => l.h.split('.').slice(0, -1).some(t => R12CFILEB.test(t) || /^(office|microsoft|adobe|outlook|drive|docs|box)$/.test(t)));
     add('filelure', named ? 4 : 2, R12C_EN.filelure.t, R12C_EN.filelure.y, f.map(sp).concat(bad.map(l => [l.i, l.e]))); } } }
  // a bill, fee or toll to pay through a risky link
  const P = R12CPAYV[lg];
  if (P && R12CAMT.test(s) && !R12CPAID.test(s)) { const bad = L.filter(R12CRISKY); const pv = all(P, s).filter(m => !negd(s, m.index));
   if (bad.length && pv.length) { const tl = all(R12CTOLL[lg], s);
    if (tl.length) raise('toll', 3, tl.map(sp).concat(pv.map(sp)));
    else add('paylink', 2, R12C_EN.paylink.t, R12C_EN.paylink.y, pv.map(sp)); } }
  // a trading pitch: a strategy or platform, a profit made, and an invitation
  const I = R12CPITCH[lg];
  if (I && I[0].test(s)) { const p = all(I[1], s), v = all(I[2], s).filter(m => !negd(s, m.index));
   if (p.length && v.length) raise('invest', has('invest') ? 4 : 3, p.map(sp).concat(v.map(sp))); }
 }
 // codeask in the other page languages (on the text as it is, when the text is in that language)
 for (const lg of Object.keys(R12CCODEX)) {
  const X = R12CCODEX[lg]; if (!(c.x && c.x[lg]) || !X[0].test(text)) continue;
  const no = (i, e) => (X[2] && X[2].test(text.slice(Math.max(0, i - 30), i))) || (X[3] && X[3].test(text.slice(i, e + 15)));
  const asks = all(X[1], text).filter(m => !no(m.index, m.index + m[0].length)), a = X[0].exec(text);
  if (asks.length && a && !no(a.index, a.index + a[0].length)) add('codeask', 4, R12C_EN.codeask.t, R12C_EN.codeask.y, [sp(a)].concat(asks.map(sp)));
 }
 // hiddenlink: an email link whose words show one site and whose address is another, or whose address is risky
 for (const a of c.anchors || []) {
  const k = text.indexOf(a.t + ' (' + a.href + ')'); if (k < 0) continue;
  const span = [k, k + a.t.length + a.href.length + 3], l = L.find(x => x.i >= k + a.t.length && x.i < span[1]); if (!l) continue; // the address in brackets
  const shown = links(a.t).filter(x => x.r !== l.r && !IPV4.test(x.h));
  // the words show a known company's site and the address is not one of its sites, or the address is risky
  const brand = BRANDS.find(b => shown.some(x => b[3].includes(x.r))), own = brand && (brand[3].includes(l.r) || (HMORE[brand[0]] || []).includes(l.r));
  if ((brand && !own) || (shown.length && R12CRISKY(l))) add('hiddenlink', 3, R12C_EN.hiddenlink.t, R12C_EN.hiddenlink.y, [span]);
  else if (shown.length) continue;
  else if (R12CRISKY(l) || fired.some(f => R12CLINKSIGNS.includes(f.id) && f.spans.some(([x, y]) => x < l.e && y > l.i))) add('hiddenlink', 1, R12C_EN.hiddenlink.t, R12C_EN.hiddenlink.y, [span]);
 }
}
// weights that depend on context (after the others)
function r12cWeights(c){
 const {text, ft, fired} = c, f = id => fired.find(x => x.id === id);
 // a QR code to pay for parking, with a towing or ticket threat or "only"
 const q = f('qr'); if (q && (R12CPARK.test(text) || R12CPARK.test(ft)) && (R12CPTHREAT.test(text) || R12CPTHREAT.test(ft)) && q.w < 3) q.w = 3;
 // a bank or fraud team asks you to call back at the number in the message
 const k = f('call'); if (k && k.w < 2 && R12CBANKCTX.test(text) && R12CBACK.test(text) && !R12CCARD.test(text)) k.w = 2;
 // asking for your Medicare number
 const m = f('medicare'); if (m && m.w < 3) { const x = R12CMEDASK.exec(text); if (x && !R12CNEG.test(text.slice(Math.max(0, x.index - 40), x.index))) m.w = 3; }
 // a gift card given as a present, with nobody asked to buy, send or read one: not the gift-card sign
 const g = fired.findIndex(x => x.id === 'gift');
 if (g >= 0 && (R12CGIFTP.test(text) || R12CGIFTP.test(ft)) && !R12CGIFTASK.test(text) && !R12CGIFTASK.test(ft) && !fired.some(x => ['secrecy','family','kintrouble','boss','wire','crypto','threat'].includes(x.id))) fired.splice(g, 1);
}
// the second reading (cleaned text): signs found there count too, highlights mapped back to the message as pasted
function r12cMerge(res, cl, r2, D){
 const mp = ([a, b]) => [cl.map[Math.min(a, cl.map.length - 1)], b > 0 ? cl.map[Math.min(b, cl.map.length) - 1] + 1 : 0];
 for (const s of r2.signs) {
  const spans = s.spans.map(mp), o = res.signs.find(x => x.id === s.id);
  if (o) { if (s.w > o.w) o.w = s.w; for (const p of spans) if (!o.spans.some(q => q[0] === p[0] && q[1] === p[1])) o.spans.push(p); }
  else res.signs.push(Object.assign({}, s, {spans}));
 }
 if (cl.disguise && cl.spans.length && !res.signs.some(x => x.id === 'disguise')) { const e = (D && D.disguise) || R12C_EN.disguise; res.signs.push({id: 'disguise', w: 1, t: e.t, y: e.y, spans: cl.spans}); }
 res.signs.sort((a, b) => b.w - a.w);
 res.score = res.signs.reduce((a, f) => a + f.w, 0);
 const max = res.signs.length ? res.signs[0].w : 0;
 res.level = (res.score >= 6 || max >= 4) ? 3 : res.score >= 3 ? 2 : res.score >= 1 ? 1 : 0;
}
const KINSQR = {}; for (const lg of Object.keys(KINSQ)) KINSQR[lg] = new RegExp(lg === 'ar' ? afs(KINSQ[lg]) : lg === 'ht' || lg === 'fr' ? fold(KINSQ[lg]) : lg === 'hi' ? hfs(KINSQ[lg]) : KINSQ[lg], 'gi');
const KINRELF = Object.assign({}, KINREL, {ar: new RegExp(afs(KINREL.ar.source)), hi: new RegExp(hfs(KINREL.hi.source), 'i')});
// after the sign rules: keep the kintrouble sign only with a relative and secrecy, and only when the family sign didn't fire
function kinKeep(fired, text, xon, src){
 const k = fired.findIndex(f => f.id === 'kintrouble'); if (k < 0) return;
 const on = ['en','es'].concat(Object.keys(xon));
 const drop = () => { fired.splice(k, 1); };
 if (fired.some(f => f.id === 'family')) return drop();
 if (!on.some(lg => KINRELF[lg].test(src(lg).s))) return drop();
 if (fired.some(f => f.id === 'secrecy')) return;
 const sp = [];
 for (const lg of on) { const s = src(lg), re = KINSQR[lg]; re.lastIndex = 0; let m;
  while ((m = re.exec(s.s))) { if (!m[0].length) { re.lastIndex++; continue; } const a = s.map ? s.map[m.index] : m.index, b = s.map ? s.map[m.index + m[0].length - 1] + 1 : m.index + m[0].length; sp.push([a, b]); } }
 if (!sp.length) return drop();
 // the secrecy is part of this sign, so it counts as much as this sign and the secrecy sign together
 fired[k].spans.push(...sp); fired[k].w = 4;
}
const SHOPIDS = ['shopsale','shoptimer','shoppay','shopname'];
const BRANDNAME = {es: nom, vi: VN, zh: ZN, tl: TN, ko: KN, pt: PN, ru: RN, ar: AN, ht: HN, hi: HIN, fr: FRN};
const LOGINISH = /(log-?in|sign-?in|signon|verif|account|passw|billing|payment|pay|wallet|bank|secure|update|confirm|checkout|card|ssn|refund)/i;
function link(str, lang){
 const D = {es: ES, vi: VI, zh: ZH, tl: TL, ko: KO, pt: PT, ru: RU, ar: AR, ht: HT, hi: HI, fr: FR, ...(R12D ? {de: DE, ja: JA} : {}), ...(R14ON ? {id: ID} : {}), ...(R15ON ? {it: IT} : {})}[lang];
 const done = (base, F) => {
  F.sort((a, b) => b.w - a.w);
  const score = F.reduce((a, f) => a + f.w, 0), max = F.length ? F[0].w : 0;
  const level = (score >= 6 || max >= 4) ? 3 : score >= 3 ? 2 : score >= 1 ? 1 : 0;
  const findings = F.map(f => { const e = (D && D[f.id]) || LK_EN[f.id], o = typeof e === 'function' ? e(f.a || {}) : e; return {id: f.id, w: f.w, t: o.t, y: o.y, args: f.a || {}}; });
  return Object.assign(base, {ok: true, level, score, findings});
 };
 let s = String(str == null ? '' : str).replace(/[​-‍⁠﻿­]/g, '').replace(/[\t\r\n]+/g, ' ').trim();
 if (!s) return {ok: false, kind: 'empty'};
 if (s.length > 4000) s = s.slice(0, 4000);
 s = s.replace(/^[<("'“‘\[]+/, '').replace(/[>)"'”’\]]+$/, '').replace(/[.,!?;:]+$/, '').trim();
 const schemeOf = x => { const m = /^([a-z][a-z0-9+.\-]*):/i.exec(x); return m && !/^\d+([\/?#]|$)/.test(x.slice(m[0].length)) ? m[1].toLowerCase() : ''; };
 let scheme = schemeOf(s), picked = false;
 const script = sc => done({kind: 'script', input: s, picked, scheme: sc, host: '', site: '', prefix: '', short: false, ip: false, brand: null, brandName: ''}, [{id: 'script', w: 4}]);
 if (/^(javascript|vbscript|data)$/.test(scheme)) return script(scheme);
 if (/\s/.test(s)) {
  // more than a link: check the first link in it
  const L = links(s), j = /\b(javascript|vbscript):\S|\bdata:\S/i.exec(s);
  if (j && (!L.length || j.index < L[0].i)) { s = s.slice(j.index).split(/\s/)[0]; picked = true; return script(j[1] ? j[1].toLowerCase() : 'data'); }
  if (!L.length) return {ok: false, kind: 'notlink'};
  s = L[0].s; picked = true; scheme = schemeOf(s);
 }
 if (scheme && !/^https?$/.test(scheme)) return {ok: false, kind: 'other', scheme};
 const u = scheme ? s : (s.startsWith('//') ? 'http:' + s : 'http://' + s);
 // the address as typed, for the @ trick and for telling a link from plain words
 const auth = u.replace(/^[a-z][a-z0-9+.\-]*:[\/\\]*/i, '').split(/[\/\\?#]/)[0];
 const rawHost = auth.slice(auth.lastIndexOf('@') + 1).replace(/:\d*$/, '').toLowerCase();
 if (!scheme && !(IPV4.test(rawHost) || /\.(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})\.?$/i.test(rawHost) || /\.[^\x00-\x7f.]{2,}\.?$/.test(rawHost))) return {ok: false, kind: 'notlink'};
 let host = rawHost, path = u.slice(u.indexOf(auth) + auth.length), user = auth.includes('@');
 if (typeof URL === 'function') {
  // the browser's own reading of the address: where it would really go
  let url; try { url = new URL(u); } catch (e) { return {ok: false, kind: 'notlink'}; }
  host = url.hostname.toLowerCase(); path = url.pathname + url.search + url.hash; user = !!(url.username || url.password) || user;
 }
 host = host.replace(/\.$/, '');
 const ip = IPV4.test(host) || host[0] === '[';
 if (!host || (!ip && !/\.[a-z0-9-]{2,}$/.test(host))) return {ok: false, kind: 'notlink'};
 const site = siteOf(host), labels = host.split('.'), tld = labels[labels.length - 1];
 const prefix = !ip && host.length > site.length && host.endsWith('.' + site) ? host.slice(0, host.length - site.length) : '';
 const F = [], A = (id, w, a) => F.push({id, w, a});
 if (ip) A('ip', 3);
 const dis = !ip && disguised(host);
 if (user) A('atsign', 3);
 const isShort = SHORT.includes(site) || SHORT.includes(host);
 if (isShort) A('short', 2);
 if (!ip && TLDS.includes(tld)) A('tld', 2, {tld});
 let bl = ip ? null : brandLook(host, site);
 if (!bl && dis) bl = skelLook(host);
 if (dis) { if (bl || idnKind(host) !== 'native') A('puny', 3); else A('idn', 1); }
 if (!bl && user) bl = atLook(u, site);
 if (bl) A(bl.id, 4, bl.id === 'fakename' ? {b: bl.b[0]} : {b: bl.b[0], r: site, real: bl.b[3][0]});
 const official = ip ? null : BRANDS.find(b => b[3].includes(site) || b[3].includes(host));
 // r9a: a famous brand's name with shop words, on a site that isn't the brand's
 const sh = !ip && !bl && !official ? shopLook(host, site, tld) : null;
 if (sh) A('shopname', 3, {b: sh[0], r: site});
 if (!ip && !bl && !official && !isShort) {
  // a company's name or web address later in the link, where it doesn't decide where the link goes
  let rest = path; try { rest = decodeURIComponent(path); } catch (e) {}
  rest = rest.toLowerCase();
  const toks = rest.split(/[^a-z0-9]+/);
  const qe = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let hit = BRANDS.find(b => b[3].some(d => new RegExp('(^|[^a-z0-9-])' + qe(d) + '($|[^a-z0-9-])').test(rest))), w = 2;
  if (!hit) { hit = BRANDS.find(b => b[2].some(k => k.length >= 4 && toks.includes(k))); w = 1; }
  if (hit) A('brandpath', w, {b: hit[0], r: site});
 }
 if (scheme === 'http' && LOGINISH.test(host + path)) A('http', 1);
 if (!ip && !official && !disguised(host)) {
  const name = site.split('.')[0], sub = labels.length - site.split('.').length - (labels[0] === 'www' ? 1 : 0);
  if (host.length > 45 || sub >= 4 || name.length >= 20 || (name.match(/-/g) || []).length >= 3 || /[bcdfghjklmnpqrstvwxz]{6,}/.test(name) || (/(?:[a-z]+\d+){2,}/.test(name) && (name.match(/\d/g) || []).length >= 3)) A('odd', 1);
 }
 const bn = official ? (BRANDNAME[lang] ? BRANDNAME[lang](official[0]) : official[0]) : '';
 // a plain name in another language's letters is shown in those letters; a disguised one keeps the xn-- spelling that gives it away
 const shown = F.some(f => f.id === 'idn') ? site.split('.').map(x => { if (!x.startsWith('xn--')) return x; let y = null; try { y = unpuny(x); } catch (e) {} return y || x; }).join('.') : site;
 const base = {kind: 'link', input: s, picked, scheme, host, site, shown, prefix, short: isShort, ip, brand: official ? official[0] : null, brandName: bn};
 // r9a: the site looks like an online shop, so the page adds tips for buying from a shop (only set when true)
 if (!ip && (sh || shopLike(host, tld))) base.shop = true;
 return done(base, F);
}
// r8a: a long conversation read as a story. Romance and "pig-butchering" investment scams unfold over weeks, so one line
// alone often looks harmless. SC.story finds the steps these scams go through, each with the words that show it, in the
// order they first appear. It only runs on long or chat-like text (more than 800 characters, or at least six lines that look
// like chat lines with a time or a name in front), so a short message is never read this way and its result never changes.
// English patterns run on the text, Spanish (and Tagalog) on the accent-folded copy, Vietnamese/Chinese/Korean on their own
// folded copies, only when that language is on (as for the sign rules). Every gap is bounded ({0,n}).
const SG = '[^.!?\\n]';
const STAGES = ['met','affection','moveapp','noface','mentor','platform','profits','deposit','fees','money','secret'];
const STMONEY = ['platform','profits','deposit','fees','money'];
const APPS = '(?:whats ?app|telegram|signal|line|google (?:chat|hangouts)|hangouts|wechat|we chat|viber|kakao ?talk|kik)';
const STRE = {
 en:{
  met:["\\b(sorry,? )?wrong (number|person)\\b|\\byou (must |may )?have the wrong (number|person)\\b",
   "\\bis this (still )?(dr\\.?|mr\\.?|mrs\\.?|ms\\.?|miss) ?[a-z]+|\\bis this [a-z]+('s)? (dental |doctor'?s |law |real estate )?(office|number|phone|clinic)\\b|^\\W{0,3}(hi|hello|hey)[ ,!]{1,3}(is this|are you) [a-z]+ [a-z]+ from\\b",
   "\\b(saw|found|came across|noticed|liked) (you|your (profile|photo|picture|page|post|pics?))( on| in)?\\b|\\b(thank you|thanks) for accepting (my|the) (friend )?request\\b",
   "\\b(i'?m|this is|it'?s) [a-z]+ from (hinge|tinder|match|bumble|ourtime|our time|zoosk|plenty of fish|eharmony|silver ?singles|facebook dating|christian ?mingle)\\b|\\b(sorry|apologi[sz]e) (for|about) (the|this|my) (random|unexpected|sudden) (dm|message|text|hello)\\b|\\bwe met on (facebook|instagram|words with friends|tiktok|linkedin|hinge|tinder|match|bumble|zoosk|a dating (site|app))\\b|\\bit('s| is| was| must be) (fate|destiny)\\b|\\bmet by (chance|accident|mistake)\\b"],
  affection:["\\bmy (love|darling|dear|queen|king|angel|sweetheart|honey|baby|beloved|soul ?mate|heart|everything)\\b",
   "\\b(hello|hi|good morning|good night|morning|night) (my )?(beautiful|handsome|gorgeous|sweetheart|darling|dear|love|queen|babe|baby|honey|angel|sunshine)\\b",
   "\\b(god|fate|destiny|heaven) (has )?(brought|sent|put|led) (you|me)\\b|\\b(never|haven'?t ever) (felt|connected with (anyone|someone)) (this|like this|so)\\b|\\bi('m| am) falling (in love )?for you\\b|\\b(you are|you're) my soul ?mate\\b"],
  moveapp:["\\b(add|text|message|call|contact|find|reach|follow) me on "+APPS+"\\b|\\b(talk|chat|continue|text|message)( with)?( you| me| us)? (on|over|via|through) "+APPS+"\\b|\\blet'?s use "+APPS+"\\b",
   "\\b(let'?s|can we|could we|we (should|can)|please|i'?d (like|prefer) to) (talk|chat|move|continue|switch|keep (talking|chatting)|go)( this)?( conversation)?( over)? (on|to) "+APPS+"\\b",
   "\\b(download|install|get|use) (the )?"+APPS+"( app)?\\b"+SG+"{0,40}\\b(add|talk|chat|me|my)\\b|\\bmy "+APPS+" (number |id |username |name |handle )?is\\b|\\bmy "+APPS+" is @",
   "\\b(i('ve| have)? )?(deleted|deleting|leaving|getting off|delete) (the|this|my) (app|site|dating app|dating site|account|profile)\\b|\\b(facebook|instagram|this (app|site)|messenger|tiktok) is (not safe|monitored|not convenient|not secure|not private)\\b"],
  noface:["\\b(deployed|stationed) (in|to|overseas|abroad)\\b|\\b(oil rig|offshore (oil )?(rig|platform)|on the rig|peace ?keeping (mission|force)|un (mission|medical team|peacekeeping)|united nations (medical|mission|peacekeeping)|doctors without borders)\\b",
   "\\b(can'?t|cannot|unable to|not able to|not allowed to|won'?t be able to)( do| make| use| have| turn on)?( a| the| any)? (video ?(call|chat)s?|face ?time|camera|webcam|meet (in person|up|you)|see you in person)\\b",
   "\\bvideo (won'?t|doesn'?t|can'?t|will not|does not) (load|work|connect)\\b|\\b(my|the) (phone )?(camera|webcam|front camera) (is |was |has been )?(broken|not working|doesn'?t work|damaged|bad)\\b|\\b(no|not allowed to use) (video|camera)s?( (allowed|on the base))?\\b"],
  mentor:["\\bmy (uncle|aunt|auntie|cousin|mentor|teacher|professor|tutor|grand ?father|godfather)\\b"+SG+"{0,40}\\b(analyst|trader|fund manager|investment (banker|advisor|expert)|financial (expert|advisor)|works (at|for|in) (a |an |the )?(big |major |top |large )?(investment bank|hedge fund|crypto exchange|exchange|brokerage|wall street|securities))\\b",
   "\\b(inside|insider) (information|info|tips?|signals?|knowledge)\\b|\\b(follow|gives?|shares?|sends?|get|got)( me| you| us)?( the| his| her| their| my \\w+'?s)? (market |trading |investment )?signals\\b|\\b\\w+'s signals\\b",
   "\\bmy (teacher|mentor|uncle|aunt|cousin|professor) (runs|has|leads|manages)( a| an| the)? (study |trading |investment |vip |private )?(group|class|club|fund|signals?)\\b|\\bthe (teacher|mentor|professor|analyst) (says|said)\\b|\\bmy (investment |trading |crypto |forex )?mentor\\b|\\b(shares?|teach(es)?|taught|showed( me)?) (his|her|their|a|the|me (his|her|a|the)) (trading |investment |crypto )?(strategy|method|system)\\b"],
  platform:["\\b(the|our|this|that|my|your) (trading |investment |crypto )?platform\\b|\\b(trading|investment|investing|crypto|bitcoin|forex|gold) (platform|website)\\b",
   "\\b(forex|gold futures|gold contracts?|futures contracts?|contract trading|liquidity mining|mining pool|usdt|tether|metatrader|mt4|mt5|binary options|(crypto )?arbitrage)\\b|\\bthe (site|app|platform|exchange|website) is called\\b"+SG+"{0,40}\\b(register|sign up|deposit|transfer|invest|trade|account)\\b",
   "\\b(download|install|open|join|register( on| with)?|sign up (on|for|with)) (the |this |our |an |a )?(app|application|account)\\b"+SG+"{0,40}\\b(account|platform|broker|exchange|trade|trading|invest\\w*)\\b"],
  profits:["\\b(i|we|she|he|you)( just| already| have)? (made|earned|gained|profited|got) (\\$|usd ?)?[\\d,.]+k?( dollars| usd)?( in profit| profit)?( (from|on) (a|the|my|one) (short )?(trade|contract|trading|investment)| today| this week| last (week|month)| in (one|an|1|a single) (hour|day)| on (gold|bitcoin|crypto|forex))\\b",
   "\\b(your|my|the) (account|balance|wallet) (already |now )?(shows|has|is at|went up to)\\b"+SG+"{0,15}\\$[\\d,]+|\\bit (now )?shows \\$[\\d,]+( now)?\\b|\\b(screenshot|picture|photo|pic) of (my|the|her|his) (account|earnings|profits?|returns|balance|gains)\\b|\\b(look|see) (at )?(my|your) (earnings|profits?|returns|gains)\\b",
   "\\b(earned|made|gained|got|return of|returns? of) \\d+(\\.\\d+)?% (on|in|from|daily|a day|per day|every day)\\b|\\b(daily|weekly) (return|profit|reward)s? (is|are|of)\\b|\\b\\d+(\\.\\d+)?% (daily|a day|per day|every day)\\b"],
  deposit:["\\b(start|begin) (with|by (depositing|investing|putting in))\\b"+SG+"{0,25}(\\bsmall\\b|\\blittle\\b|\\bjust\\b|\\bonly\\b|\\$[\\d,]+|\\bminimum\\b)|\\b(the )?(minimum|initial|small) (first )?(deposit|investment)\\b",
   "\\b(add|deposit|invest|put in|top up) (some |a little |a bit )?more\\b|\\bthe (bigger|more|larger) (the |you )?(deposit|invest)\\w*\\b|\\b(upgrade|reach|move up) (to )?(the )?(vip|platinum|gold|diamond) (level|rate|account|member)?\\b|\\bvip level\\b",
   "\\bnow is (a|the) (good |best |right )?(time|moment) to (add|deposit|invest|put)\\b|\\bdeposit(ed)? \\$[\\d,]+ to start\\b|\\b(just )?put in \\$[\\d,]+ (on|into|in) the (platform|app|account)\\b|\\bregret not (adding|investing|depositing)\\b|\\b(if you|people who|those who|anyone who) (put|deposit|invest|add)( in)? \\$[\\d,]+"],
  fees:["\\b(withdrawal|withdraw(ing)?|unfreeze|unlock|take (it|the money|my money|everything) out)\\b"+SG+"{0,60}\\b(pay|paying|payment of)\\b"+SG+"{0,40}\\b(tax|taxes|fee|fees|commission|margin|deposit|charge)\\b",
   "\\b(pay|paying)\\b"+SG+"{0,40}\\b(tax|taxes|fee|commission|margin|deposit)\\b"+SG+"{0,40}\\b(withdraw\\w*|unlock\\w*|unfreeze|release[ds]?|take (it|everything|all|the money) out|get (your|my|the) (money|funds) (out|back))\\b",
   "\\b(withdrawal|unlock|unfreeze|verification|anti[- ]money[- ]laundering|security|risk) (fee|tax|deposit)\\b|\\b(withdrawal|account) (is |was |has been )?(frozen|locked|blocked|on hold|under review) until\\b|\\bpersonal income tax\\b"],
  money:["\\b(send|wire|lend|loan|give|help)( me| us)?( with)?\\b"+SG+"{0,30}(\\bmoney\\b|\\$[\\d,]+|\\bfunds\\b)"+SG+"{0,40}\\b(for|to (pay|buy|cover))\\b"+SG+"{0,30}\\b(tickets?|flight|plane|travel|visa|permit|customs|hospital|surgery|operation|medical|medicine|doctor|bills?|lawyer|bail|equipment|tools?)\\b",
   "\\bi('m| am)? (need|short) \\$[\\d,]+\\b|\\bneed \\$[\\d,]+ (for|to)\\b|\\b(customs|clearance|courier|diplomatic|shipping|delivery) (fee|charge|tax)e?s?\\b|\\b(held|stuck|seized|detained) (at|in|by) (the )?customs\\b",
   "\\bmy (bank )?(accounts?|cards?) (is |are )?(frozen|blocked|locked|can'?t be accessed|don'?t work)\\b|\\bpay (for )?my (flight|ticket|visa|hospital|medical|travel)\\b|\\bpay you back (the moment|as soon as|when) i (land|arrive|get (home|back|here))\\b",
   "\\bpay (for )?(the|my) (visa|flight|plane ticket|ticket|processing|hotel bill|hospital bill|medical bills?)\\b|\\bcan you help me (with|pay|cover) (the rest|it|the (bill|fee|cost|ticket|flight))\\b|\\bsend (it|the money|me the money)( to me)? (with|through|by|via) (western union|moneygram|zelle|cash ?app|bitcoin|gift cards?)\\b|\\b(hotel|hospital|airport|customs|immigration)\\b"+SG+"{0,40}\\b(until|unless) i pay\\b"],
  secret:["\\b(don'?t|do not|please don'?t|never) (tell|mention (this|it|anything)( to)?|say anything to|show this to|let) (your (family|kids|children|son|daughter|sister|brother|friends|bank|relatives|husband|wife|grand ?kids)|anyone|anybody)\\b",
   "\\b(keep (this|it|us) (between us|a secret|to yourself|private)|our (little )?secret|between (you and me|us) (for now|until))\\b|\\b(they|your (family|kids|children|bank|friends))( will| would| might)? (not|never|don'?t|won'?t) understand( (our|us|this))?\\b|\\b(your )?(family|kids|children|bank|friends)\\b"+SG+"{0,20}\\b(will|would|might) (try to stop|think the wrong|block it|ask questions)"]
 },
 es:{
  met:["\\b(numero equivocado|persona equivocada)\\b|\\b(se|te) equivoco de numero\\b|\\bes (usted|este) el (senor|sr\\.?|doctor|dr\\.?) [a-z]+",
   "\\b(vi|encontre|me gusto) (su|tu) (perfil|foto|pagina|publicacion)\\b|\\bgracias por aceptar (mi|la) (solicitud|amistad)\\b|\\b(nos conocimos|la conoci|te conoci|lo conoci) (en|por) (facebook|instagram|tiktok|una app|una aplicacion|un sitio)\\b|\\bes (el )?destino\\b"],
  affection:["\\b(mi (amor|vida|reina|rey|cielo|corazon|princesa|angel|alma gemela)|mi amado|mi amada|carino mio)\\b",
   "\\b(hola|buenos dias|buenas noches) (hermosa|hermoso|preciosa|precioso|guapa|guapo|mi amor|mi vida|mi reina|carino)\\b|\\bdios (la|lo|te|me) (puso|trajo|mando)\\b|\\bnunca (habia )?senti(do)? (algo )?(asi|esto)\\b"],
  moveapp:["\\b(hablemos|hablamos|sigamos|platiquemos|escribame|escribeme|agregueme|agregame|contacteme)( mejor)? (por|en) (whats ?app|telegram|signal|line|google chat|hangouts|viber)\\b|\\b(descargue|descarga|instale|instala|baje) (el |la )?(whats ?app|telegram|signal|line|google chat|hangouts)\\b|\\bmi (whats ?app|telegram) es\\b",
   "\\b(facebook|instagram|esta (app|aplicacion|pagina)) no es (seguro|segura|privado|privada)\\b|\\bpodemos hablar por (whats ?app|telegram|signal|line|google chat|hangouts)\\b"],
  noface:["\\b(desplegado|desplegada|destacado|destacada) en\\b|\\b(plataforma petrolera|plataforma en el mar|mision de paz|naciones unidas|medicos sin fronteras)\\b",
   "\\bno (puedo|podemos|nos permiten|me permiten|me dejan)( hacer| usar)? (una )?(videollamadas?|video ?llamadas?|la camara|camara)\\b|\\bmi camara (esta )?(rota|descompuesta|no funciona)\\b"],
  mentor:["\\bmi (tio|tia|primo|prima|mentor|mentora|maestro|maestra|profesor|profesora)\\b"+SG+"{0,30}\\b(es|trabaja (como|en|para)) (un |una )?(gran |famoso |famosa )?(analista|corredor|corredora|asesor financiero|asesora financiera|experto|experta|banco de inversion|casa de bolsa|bolsa de valores|fondo de inversion)\\b",
   "\\b(informacion privilegiada|me da las senales|nos da las senales|sus senales|las senales del mercado)\\b"],
  platform:["\\b(la|esta|nuestra|mi|su) plataforma( de (inversion|trading|criptomonedas|cripto))?\\b|\\bplataforma de (inversion|trading|criptomonedas|cripto|oro|forex)\\b|\\b(aplicacion|app) de (inversion|trading|criptomonedas|cripto)\\b",
   "\\b(forex|futuros de oro|usdt|tether|metatrader|mt4|mt5|mineria de liquidez|opciones binarias)\\b|\\binversion en (criptomonedas|cripto|bitcoin|oro)\\b"],
  profits:["\\b(gane|ganamos|ganaste|gano) \\$?[\\d,.]+\\b"+SG+"{0,30}\\b(inversion|operacion|criptomonedas|cripto|oro|trading|hoy|semana)\\b|\\b(ya )?tiene \\$[\\d,]+ de ganancia\\b|\\bganancias? de \\$?[\\d,]+\\b|\\b(captura|foto) de (mi|la) (cuenta|ganancia)",
   "\\b\\d+(\\.\\d+)?% (diario|al dia|cada dia)\\b|\\brendimiento diario\\b"],
  deposit:["\\b(un )?(deposito|inversion) (pequeno|pequena|minimo|minima|inicial)\\b|\\bempiece con (solo |poco|\\$)",
   "\\b(depositar|deposite|invertir|invierta|agregar|agregue|meter|meta) mas\\b|\\bentre mas (deposite|invierta)\\b|\\bnivel vip\\b|\\bsi (mete|deposita|invierte|pone) \\$[\\d,]+"],
  fees:["\\b(retirar|retiro|retire|desbloquear|liberar)\\b"+SG+"{0,60}\\b(pagar|pague|pago de)\\b"+SG+"{0,40}\\b(impuesto|impuestos|comision|tarifa|cuota|deposito|cargo)\\b",
   "\\b(pague|pagar)\\b"+SG+"{0,40}\\b(impuesto|comision|tarifa|cuota|deposito)\\b"+SG+"{0,40}\\b(retirar|desbloquear|liberar|sacar (su|el|mi) dinero)\\b|\\bcuenta (congelada|bloqueada) hasta\\b"],
  money:["\\bnecesito \\$?[\\d,]+( dolares)? (para|por)\\b|\\b(mandeme|envieme|presteme|me (puede|podria) (mandar|enviar|prestar))\\b"+SG+"{0,40}\\b(boleto|vuelo|pasaje|aduana|hospital|operacion|medic\\w*|visa)\\b",
   "\\b(retenida|retenido|detenida|detenido) en (la )?aduana\\b|\\baduana\\b"+SG+"{0,40}\\b(tarifa|cuota|pago|impuesto|cargo)\\b|\\bmis (cuentas|tarjetas) (estan )?(congeladas|bloqueadas|no funcionan)\\b|\\ble pago (todo )?cuando (llegue|regrese|vuelva)\\b"],
  secret:["\\bno (le |se lo |les |te )?(diga|digas|cuente|cuentes|comente|comentes|mencione|menciones)\\b"+SG+"{0,25}\\b(a )?(su|tu|sus|tus) (familia|hijos?|hijas?|hermanos?|hermanas?|amigos?|amigas?|banco|esposo|esposa|nietos)\\b",
   "\\bque (esto )?quede entre (nosotros|usted y yo|tu y yo)\\b|\\bnuestro secreto\\b|\\b(ellos )?no (van|va) a entender (nuestro|lo nuestro)\\b"]
 },
 vi:{
  met:["\\bnhan nham so\\b|\\bnham so\\b|\\bthay (ho so|trang ca nhan|hinh) cua (chi|anh|em|ban|co|chu)\\b"],
  mentor:["\\b(chu|co|cau|di|bac|thay|anh ho|chi ho) (em|toi|minh)\\b"+SG+"{0,40}\\b(chuyen gia|phan tich|nha dau tu|giao dich|chi cach dau tu)\\b"],
  profits:["\\b(loi|lai|kiem) (duoc )?\\$[\\d,]+"],
  deposit:["\\bnap (thu|them)\\b"],
  secret:["\\bdung (noi|ke) (voi|cho) (gia dinh|ai|con|vo|chong|ngan hang)\\b"],
  moveapp:["\\b(ket ban|add|them|nhan tin|lien lac|noi chuyen|chat|trao doi)\\b"+SG+"{0,30}\\b(qua|tren|bang) (whatsapp|telegram|line|signal|wechat|viber)\\b|\\b(tai|cai|tai ve|cai dat) (ung dung )?(whatsapp|telegram|line|signal)\\b"],
  platform:["\\b(nen tang|san giao dich|san|ung dung|app) (dau tu|giao dich|tien ao|tien ma hoa|tien dien tu|crypto|forex|vang|chung khoan)\\b|\\b(dau tu|giao dich) (tien ao|tien ma hoa|tien dien tu|crypto|forex|vang|usdt)\\b|\\busdt\\b"],
  fees:["\\b(rut tien|rut)\\b"+SG+"{0,40}\\b(dong|nop|tra|chuyen)\\b"+SG+"{0,30}\\b(thue|phi|tien coc|ky quy)\\b",
   "\\b(dong|nop|tra)\\b"+SG+"{0,30}\\b(thue|phi|ky quy)\\b"+SG+"{0,40}\\b(rut|mo khoa|giai phong)\\b|\\btai khoan (bi )?(dong bang|khoa)\\b"],
  money:["\\b(gui|chuyen|cho muon|giup)\\b"+SG+"{0,30}\\b(tien|\\$[\\d,]+)\\b"+SG+"{0,40}\\b(ve may bay|chuyen bay|hai quan|benh vien|phau thuat|thuoc|vien phi|thi thuc|visa)\\b|\\b(phi|thue) hai quan\\b"]
 },
 zh:{
  met:["(发错|發錯|打错|打錯|加错|加錯)了?|(缘分|緣分)"],
  affection:["(亲爱的|親愛的|宝贝|寶貝)"],
  mentor:["(叔叔|阿姨|舅舅|姑姑|表哥|表姐|老师|老師|导师|導師)[^。！？!?\\n]{0,10}(是|在)[^。！？!?\\n]{0,15}(分析师|分析師|交易员|交易員|基金经理|基金經理|华尔街|華爾街|投资|投資)"],
  deposit:["(先存|先充|先投|多存|多充|再存|再充|升级VIP|升級VIP|升VIP)"],
  secret:["(别|別|不要)(告诉|告訴)[^。！？!?\\n]{0,6}(家里人|家裡人|家人|孩子|儿女|兒女|银行|銀行)"],
  moveapp:["(加我|加一下|加|下载|下載|用|改用|换到|換到|转到|轉到|来|來)(的)?(WhatsApp|Whatsapp|whatsapp|Telegram|telegram|LINE|Line|Signal|电报|電報)|(WhatsApp|Telegram|LINE|电报|電報)(上|里|裡)?(聊|联系|聯繫|说|說)"],
  platform:["(投资|投資|交易|理财|理財|数字货币|數字貨幣|加密货币|加密貨幣|虚拟币|虛擬幣|外汇|外匯|黄金|黃金|期货|期貨)(平台|APP|App|app|软件|軟體|網站|网站)|(USDT|泰达币|泰達幣|合约交易|合約交易|流动性挖矿|流動性挖礦|MT4|MT5)"],
  fees:["(提现|提現|提款|出金|取出|解冻|解凍)"+"[^。！？!?\\n]{0,30}"+"(缴|繳|交|付|支付|补|補)"+"[^。！？!?\\n]{0,20}"+"(税|稅|手续费|手續費|保证金|保證金|所得税|所得稅|押金|费用|費用)",
   "(缴|繳|交|付|支付|补|補)[^。！？!?\\n]{0,20}(税|稅|手续费|手續費|保证金|保證金|押金)[^。！？!?\\n]{0,20}(提现|提現|提款|出金|解冻|解凍)|(账户|賬戶|帳戶)(被)?(冻结|凍結)"],
  money:["(寄|汇|匯|转|轉|借|打)[^。！？!?\\n]{0,10}(钱|錢|款)[^。！？!?\\n]{0,20}(机票|機票|海关|海關|医院|醫院|手术|手術|医药费|醫藥費|签证|簽證|路费|路費|关税|關稅)|(海关|海關|清关|清關)(费|費|税|稅)"]
 },
 tl:{
  met:["\\bnakita ko (yung|ang) (profile|picture|litrato|post|larawan) mo\\b"],
  affection:["\\b(mahal ko|mahal kita|aking mahal|mahal na mahal kita)\\b"],
  noface:["\\b(hindi|di) (ako )?(makapag-?video ?call|maka-?video ?call|makapag-?video)\\b|\\bbawal (ang )?(camera|video ?call)\\b"],
  mentor:["\\b(tito|tita|pinsan|guro)\\b"+SG+"{0,20}\\b(trader|analyst|broker)\\b"],
  profits:["\\bkumita (ako|siya|kami|ka)( ng)? \\$[\\d,]+"],
  deposit:["\\b(mag-?deposit|magdeposito) ka muna\\b|\\bdagdagan mo( pa)?\\b"],
  secret:["\\b(huwag|wag) (mo|nyo|ninyo)( munang| muna)? (sabihin|ipaalam)\\b"+SG+"{0,15}\\b(pamilya|anak|asawa|bangko|kapatid)\\b"],
  moveapp:["\\b(i-?add|add|mag-?usap|usap|chat|i-?message|tawagan)\\b"+SG+"{0,25}\\b(sa|thru|through|via) (whatsapp|telegram|viber|signal|line)\\b|\\b(i-?download|mag-?download|i-?install)\\b"+SG+"{0,15}\\b(whatsapp|telegram|signal|line|viber)\\b"],
  platform:["\\b(mag-?invest|mag-?trade|puhunan|ipuhunan)\\b"+SG+"{0,30}\\b(platform|app|crypto|forex|usdt|bitcoin|gold)\\b"],
  fees:["\\b(mag-?withdraw|i-?withdraw|withdraw|makuha|mailabas|ma-?withdraw|kunin)\\b"+SG+"{0,50}\\b(magbayad|bayaran|bayad|magbabayad)\\b"+SG+"{0,30}\\b(tax|buwis|fee|singil|deposit)\\b",
   "\\b(magbayad|bayaran|bayad)\\b"+SG+"{0,30}\\b(tax|buwis|fee|singil)\\b"+SG+"{0,40}\\b(ma-?withdraw|withdraw|makuha|mailabas)\\b"],
  money:["\\b(padalhan|ipadala|magpadala|pahiram|pautang|tulungan)\\b"+SG+"{0,40}\\b(pera|pambayad|pamasahe|\\$[\\d,]+)\\b"+SG+"{0,40}\\b(ticket|tiket|flight|customs|ospital|hospital|operasyon|gamot|visa|pamasahe)\\b"]
 },
 ko:{
  met:["(번호|문자)(를)?잘못(보내|보낸|거셨|걸)"],
  mentor:["(삼촌|이모|고모|외삼촌|사촌|선생님|멘토)[^.!?。\\n]{0,10}(애널리스트|트레이더|펀드매니저|증권사|투자전문가)"],
  profits:["\\d[\\d,]*만?원(을)?벌었"],
  deposit:["(처음엔|처음에는)[^.!?。\\n]{0,15}(넣|입금)|더넣으면|VIP"],
  secret:["(가족|자식|아들|딸|은행)(한테|에게)(는)?(아직)?(말하지|얘기하지|알리지)"],
  moveapp:["(텔레그램|왓츠앱|와츠앱|라인|시그널|위챗)(으로|로|에서|에)?(대화|이야기|얘기|연락|추가|옮기|넘어|친구)|(텔레그램|왓츠앱|라인)(앱)?(을|를)?(깔|설치|다운)"],
  platform:["(투자|거래|코인|가상화폐|암호화폐|비트코인|외환|선물)(플랫폼|앱|어플|사이트|거래소)|(USDT|테더|리딩방|MT4|MT5)"],
  fees:["(출금|인출|해제)[^.!?。\\n]{0,30}(세금|수수료|보증금|증거금|비용)","(세금|수수료|보증금|증거금)[^.!?。\\n]{0,20}(내야|납부|입금|내면|내셔야|지불)[^.!?。\\n]{0,20}(출금|인출|해제)|계좌(가|이)?(동결|정지)"],
  money:["(보내|송금|빌려)[^.!?。\\n]{0,20}(비행기표|항공권|세관|통관|병원|수술|치료비|병원비|비자)|(비행기표|항공권|병원비|수술비|통관비|세관비)[^.!?。\\n]{0,10}(보내|송금|빌려|필요)|(세관|통관)(비|수수료|세금)"]
 }
};
const STR = [];
// r8c: each story pattern becomes a RegExp the first time it is needed (long or chat-like text, its language on)
for (const lg of Object.keys(STRE)) for (const id of Object.keys(STRE[lg])) for (const s of STRE[lg][id]) STR.push({id, lg, s, re: null});
// the "steps" in plain words, per language
const ST = {
 en:{
  met:{t:'It started with a stranger: a “wrong number” or a message online',y:'Many of these scams begin with a mistaken text or a friendly hello from someone you’ve never met.'},
  affection:{t:'Sweet talk and pet names, very soon',y:'Calling you “my love” or “dear” after only days builds trust fast.'},
  moveapp:{t:'Moved the chat to another app',y:'Moving to WhatsApp, Telegram or a similar app gets you away from the site that could warn you or block them.'},
  noface:{t:'Reasons not to video call or meet',y:'Being deployed, on an oil rig, a doctor overseas or having a broken camera keeps them from showing who they really are.'},
  mentor:{t:'A relative or “mentor” who knows investing',y:'An uncle, aunt or teacher with “inside” tips is a common part of the investment story.'},
  platform:{t:'An investment app or website they chose',y:'A crypto, gold or forex “platform” they send you to can show made-up numbers.'},
  profits:{t:'Shows off profits',y:'Screenshots of big gains are meant to make you want in.'},
  deposit:{t:'A small first deposit, then more',y:'A small amount first feels safe and seems to grow. Then comes pressure to add more.'},
  fees:{t:'A tax or fee before you can take money out',y:'Being asked to pay to withdraw your own money is a clear sign the platform is fake.'},
  money:{t:'Asks for money for an emergency, customs or travel',y:'Medical bills, customs fees, plane tickets or a frozen account are common reasons given to get money from you.'},
  secret:{t:'Asks you to keep it from family',y:'Family or your bank would likely spot the scam, so they ask you not to tell them.'}
 },
 es:{
  met:{t:'Empezó con un desconocido: un “número equivocado” o un mensaje por internet',y:'Muchas de estas estafas empiezan con un mensaje por error o un saludo amable de alguien que usted no conoce.'},
  affection:{t:'Palabras dulces y apodos cariñosos muy pronto',y:'Llamarle “mi amor” o “querida” a los pocos días sirve para ganarse su confianza rápido.'},
  moveapp:{t:'Pasó la conversación a otra aplicación',y:'Pasar a WhatsApp, Telegram o una aplicación parecida le aleja del sitio que podría advertirle o bloquear a esa persona.'},
  noface:{t:'Excusas para no hacer videollamadas ni verse',y:'Estar desplegado, en una plataforma petrolera, ser médico en otro país o tener la cámara rota evita que muestre quién es de verdad.'},
  mentor:{t:'Un pariente o “mentor” que sabe de inversiones',y:'Un tío, una tía o un maestro con consejos “desde adentro” es parte común de la historia de inversión.'},
  platform:{t:'Una aplicación o sitio de inversión que esa persona eligió',y:'Una “plataforma” de criptomonedas, oro o forex a la que le mandan puede mostrar números inventados.'},
  profits:{t:'Presume ganancias',y:'Las capturas de grandes ganancias buscan que usted también quiera entrar.'},
  deposit:{t:'Un primer depósito pequeño y luego más',y:'Una cantidad pequeña al principio parece segura y parece crecer. Luego le presionan para poner más.'},
  fees:{t:'Un impuesto o cargo antes de poder sacar su dinero',y:'Que le pidan pagar para retirar su propio dinero es una señal clara de que la plataforma es falsa.'},
  money:{t:'Pide dinero para una emergencia, la aduana o un viaje',y:'Gastos médicos, cargos de aduana, boletos de avión o una cuenta congelada son razones comunes para pedirle dinero.'},
  secret:{t:'Le pide que no le cuente a su familia',y:'Su familia o su banco probablemente se darían cuenta de la estafa, por eso le piden que no les diga.'}
 },
 vi:{
  met:{t:'Bắt đầu từ một người lạ: “nhắn nhầm số” hoặc làm quen trên mạng',y:'Nhiều vụ lừa kiểu này bắt đầu bằng một tin nhắn nhầm hoặc lời chào thân thiện từ người quý vị chưa từng gặp.'},
  affection:{t:'Lời ngọt ngào và gọi tên thân mật rất sớm',y:'Mới vài ngày đã gọi “em yêu”, “anh yêu” hay “người thương” để lấy lòng tin thật nhanh.'},
  moveapp:{t:'Chuyển cuộc trò chuyện sang ứng dụng khác',y:'Chuyển sang WhatsApp, Telegram hay ứng dụng tương tự giúp họ tránh xa trang có thể cảnh báo quý vị hoặc chặn họ.'},
  noface:{t:'Lý do để không gọi video hay gặp mặt',y:'Đang đi lính ở nước ngoài, làm trên giàn khoan, làm bác sĩ ở nước ngoài hay hỏng camera giúp họ khỏi lộ mặt thật.'},
  mentor:{t:'Có người thân hoặc “thầy” giỏi đầu tư',y:'Một ông chú, bà cô hay người thầy có “tin nội bộ” là phần quen thuộc của câu chuyện đầu tư.'},
  platform:{t:'Một ứng dụng hay trang đầu tư do họ chọn',y:'“Nền tảng” tiền mã hóa, vàng hay ngoại hối mà họ chỉ cho quý vị có thể hiện những con số bịa ra.'},
  profits:{t:'Khoe tiền lời',y:'Ảnh chụp tiền lời lớn nhằm làm quý vị muốn tham gia.'},
  deposit:{t:'Nạp ít lúc đầu, rồi nạp thêm',y:'Số tiền nhỏ lúc đầu có vẻ an toàn và như đang tăng. Sau đó họ thúc quý vị nạp thêm.'},
  fees:{t:'Phải đóng thuế hay phí mới được rút tiền',y:'Bị đòi trả tiền để rút chính tiền của mình là dấu hiệu rõ ràng nền tảng đó là giả.'},
  money:{t:'Xin tiền vì chuyện khẩn cấp, hải quan hay đi lại',y:'Viện phí, phí hải quan, vé máy bay hay tài khoản bị khóa là những lý do thường gặp để xin tiền quý vị.'},
  secret:{t:'Bảo quý vị giấu gia đình',y:'Gia đình hay ngân hàng có lẽ sẽ nhận ra trò lừa, nên họ bảo quý vị đừng nói.'}
 },
 zh:{
  met:{t:'从陌生人开始：“发错号码”或网上搭讪',y:'很多这类骗局都是从一条发错的短信，或一个从没见过的人的友好问候开始的。'},
  affection:{t:'很快就说甜言蜜语、用亲昵的称呼',y:'认识没几天就叫您“亲爱的”、“宝贝”，是为了很快取得您的信任。'},
  moveapp:{t:'把聊天转到别的App',y:'转到WhatsApp、Telegram或类似的App，就能避开可能提醒您或封掉他们的网站。'},
  noface:{t:'找理由不视频、不见面',y:'说自己在海外驻军、在海上钻井平台、在国外当医生，或摄像头坏了，就不用露出真面目。'},
  mentor:{t:'有懂投资的亲戚或“老师”',y:'有“内部消息”的叔叔、阿姨或老师，是投资骗局里常见的角色。'},
  platform:{t:'对方指定的投资App或网站',y:'对方让您用的加密货币、黄金或外汇“平台”，上面的数字可以是假的。'},
  profits:{t:'炫耀赚了多少钱',y:'大笔收益的截图是为了让您也想加入。'},
  deposit:{t:'先存一小笔，然后越存越多',y:'一开始的小钱让人觉得安全，好像还在涨。接着就催您多存。'},
  fees:{t:'要先交税或交费才能提现',y:'要您付钱才能取出自己的钱，这是平台是假的明显迹象。'},
  money:{t:'因为急事、海关或路费向您要钱',y:'医药费、海关费、机票或账户被冻结，都是常见的要钱理由。'},
  secret:{t:'要您瞒着家人',y:'家人或银行很可能会看出这是骗局，所以对方叫您别说。'}
 },
 tl:{
  met:{t:'Nagsimula sa isang estranghero: “wrong number” o mensahe online',y:'Maraming ganitong scam ang nagsisimula sa maling text o magiliw na pagbati mula sa taong hindi pa ninyo nakikilala.'},
  affection:{t:'Matatamis na salita at tawagang malambing, napakaaga',y:'Ang pagtawag sa inyo ng “mahal ko” o “dear” pagkalipas lang ng ilang araw ay para makuha agad ang tiwala ninyo.'},
  moveapp:{t:'Inilipat ang usapan sa ibang app',y:'Ang paglipat sa WhatsApp, Telegram o katulad na app ay naglalayo sa inyo sa site na puwedeng magbabala sa inyo o mag-block sa kanila.'},
  noface:{t:'Mga dahilan para hindi mag-video call o magkita',y:'Naka-deploy daw, nasa oil rig, doktor sa ibang bansa, o sira ang camera, kaya hindi nila maipakita kung sino talaga sila.'},
  mentor:{t:'May kamag-anak o “mentor” na marunong mag-invest',y:'Ang tito, tita o guro na may “insider” na tip ay karaniwang bahagi ng kuwento ng investment.'},
  platform:{t:'Isang investment app o website na sila ang pumili',y:'Puwedeng magpakita ng gawa-gawang numero ang crypto, gold o forex na “platform” na ipinapagamit nila.'},
  profits:{t:'Ipinagmamalaki ang kita',y:'Ang mga screenshot ng malaking kita ay para gustuhin din ninyong sumali.'},
  deposit:{t:'Maliit na unang deposito, tapos padagdag nang padagdag',y:'Mukhang ligtas ang maliit na halaga sa simula at parang lumalaki. Pagkatapos, pipilitin kayong magdagdag pa.'},
  fees:{t:'May tax o fee bago makuha ang pera',y:'Kapag pinagbabayad kayo para ma-withdraw ang sarili ninyong pera, malinaw na peke ang platform.'},
  money:{t:'Humihingi ng pera para sa emergency, customs o biyahe',y:'Bayad sa ospital, customs fee, tiket sa eroplano o naka-freeze na account ang karaniwang dahilan para humingi ng pera.'},
  secret:{t:'Pinapalihim sa pamilya',y:'Malamang mapansin ng pamilya o ng bangko ninyo ang scam, kaya sinasabi nilang huwag ninyong sabihin.'}
 },
 ko:{
  met:{t:'모르는 사람에게서 시작됨: “잘못 보낸 문자”나 온라인 메시지',y:'이런 사기는 잘못 보낸 문자나 한 번도 만난 적 없는 사람의 다정한 인사로 시작하는 경우가 많습니다.'},
  affection:{t:'아주 빨리 시작된 달콤한 말과 애칭',y:'며칠 만에 “자기”, “내 사랑”이라고 부르는 것은 빨리 믿음을 얻기 위해서입니다.'},
  moveapp:{t:'대화를 다른 앱으로 옮김',y:'WhatsApp, 텔레그램 같은 앱으로 옮기면, 경고해 주거나 상대를 차단할 수 있는 사이트에서 멀어집니다.'},
  noface:{t:'영상 통화나 만남을 피하는 핑계',y:'해외 파병, 석유 시추선 근무, 해외 의사, 고장 난 카메라 같은 핑계로 진짜 얼굴을 보여 주지 않습니다.'},
  mentor:{t:'투자를 잘 안다는 친척이나 “멘토”',y:'“내부 정보”를 가진 삼촌, 이모, 선생님은 투자 이야기에 자주 나오는 인물입니다.'},
  platform:{t:'상대가 정해 준 투자 앱이나 사이트',y:'상대가 쓰라고 하는 코인, 금, 외환 “플랫폼”은 꾸며 낸 숫자를 보여 줄 수 있습니다.'},
  profits:{t:'번 돈을 자랑함',y:'큰 수익을 찍은 화면은 나도 하고 싶게 만들려는 것입니다.'},
  deposit:{t:'처음엔 적은 돈, 그다음엔 더 많이',y:'처음의 적은 돈은 안전해 보이고 불어나는 것처럼 보입니다. 그다음 더 넣으라고 재촉합니다.'},
  fees:{t:'돈을 빼려면 세금이나 수수료를 먼저 내라고 함',y:'내 돈을 찾는데 돈을 내라고 하면 그 플랫폼이 가짜라는 분명한 신호입니다.'},
  money:{t:'급한 일, 세관, 여비를 이유로 돈을 요구함',y:'병원비, 세관 비용, 비행기표, 동결된 계좌는 돈을 받아 내려고 흔히 대는 이유입니다.'},
  secret:{t:'가족에게 비밀로 하라고 함',y:'가족이나 은행이 사기를 알아챌 것 같으니 말하지 말라고 합니다.'}
 }
};
const STORY_T = {
 en:{t:'The conversation follows the steps of a romance or investment scam',y:'These scams unfold over weeks. The steps found here are listed under “How this conversation is going”.'},
 es:{t:'La conversación sigue los pasos de una estafa amorosa o de inversión',y:'Estas estafas se desarrollan durante semanas. Los pasos encontrados aparecen en “Cómo va esta conversación”.'},
 vi:{t:'Cuộc trò chuyện đi theo các bước của lừa đảo tình cảm hoặc đầu tư',y:'Những vụ lừa này kéo dài nhiều tuần. Các bước tìm thấy được liệt kê ở phần “Cuộc trò chuyện này đang diễn ra thế nào”.'},
 zh:{t:'这段对话符合感情骗局或投资骗局的步骤',y:'这类骗局会持续好几个星期。找到的步骤列在“这段对话的发展过程”下面。'},
 tl:{t:'Sinusundan ng usapan ang mga hakbang ng romance o investment scam',y:'Ilang linggo ang itinatagal ng ganitong scam. Nakalista ang mga hakbang na nakita sa ilalim ng “Paano tumatakbo ang usapang ito”.'},
 ko:{t:'이 대화는 연애 사기나 투자 사기의 단계를 따라갑니다',y:'이런 사기는 몇 주에 걸쳐 진행됩니다. 찾은 단계는 “이 대화가 흘러가는 모습”에 나와 있습니다.'}
};
// Portuguese and Russian story patterns (r8b): Portuguese on the folded copy, Russian on the ё→е copy, each only when that language is on
STRE.pt = {
 met:["\\b(numero errado|errei o numero|mandei (pra|para a?) pessoa errada)\\b|\\b(vi|achei|encontrei) (o )?seu perfil\\b"],
 affection:["\\b(meu amor|minha linda|minha querida|meu querido|meu anjo|minha princesa|minha rainha)\\b"],
 moveapp:["\\b(me chama|vamos conversar|vamos falar|me adiciona|adiciona|continuar|conversar|falar)\\b"+SG+"{0,20}\\b(no|pelo|via) (whats ?app|zap|telegram|signal)\\b|\\bbaix(a|e|ar) (o )?(whats ?app|telegram|signal)\\b"],
 noface:["\\b(plataforma de petroleo|missao da onu|estou em missao|base militar)\\b|\\bnao (posso|consigo) (fazer )?(chamada de video|videochamada|ligar a camera)\\b"],
 mentor:["\\b(meu|minha) (tio|tia|primo|prima|professor|professora|mentor|mentora)\\b"+SG+"{0,40}\\b(analista|trader|gestor|investidor|corretor|corretora|especialista)\\b"],
 platform:["\\bplataforma (de )?(investimento|trading|negociacao|cripto)\\b|\\b(usdt|forex|mt4|mt5|contratos de ouro|mineracao de liquidez)\\b"],
 profits:["\\b(lucrei|ganhei|rendeu|tive um lucro de)\\b"+SG+"{0,20}(\\$|r\\$|\\d)"],
 deposit:["\\b(comece|comecar|comecei|comeca) com (pouco|um valor pequeno|so|apenas)\\b|\\b(deposite|depositar|coloque|colocar|invista|investir) mais\\b|\\bvip\\b"],
 fees:["\\b(sacar|saque|retirar|retirada|resgatar)\\b"+SG+"{0,40}\\b(taxa|imposto|tributo|deposito|caucao|comissao)\\b","\\b(pagar|pague)\\b"+SG+"{0,30}\\b(taxa|imposto|tributo)\\b"+SG+"{0,30}\\b(sacar|saque|liberar)\\b|\\bconta (congelada|bloqueada)\\b"],
 money:["\\b(manda|mande|envia|envie|empresta|empreste|preciso de)\\b"+SG+"{0,40}\\b(passagem|alfandega|hospital|cirurgia|visto)\\b"],
 secret:["\\bnao (conta|conte|fala|fale) (nada )?(pra|para) (sua familia|seus filhos|ninguem|o banco|seu banco)\\b"]
};
STRE.ru = {
 met:["(?<![а-я])((ошиблись|ошибся|ошиблась) номером|не туда (написал|написала)|(увидел|увидела|нашел|нашла) (ваш|твой) профиль)"],
 affection:["(?<![а-я])(любимая|любимый|моя дорогая|мой дорогой|милая моя|ангел мой|моя королева|солнышко)"],
 moveapp:["(?<![а-я])(пиши|пишите|напиши|напишите|давай(те)? (перейдем|общаться|продолжим)|добавь|добавьте)"+SG+"{0,25}(telegram|телеграм|whatsapp|ватсап|вацап|signal|viber|вайбер)|(?<![а-я])(скачай|скачайте|установи|установите) (telegram|телеграм|whatsapp|ватсап)"],
 noface:["(?<![а-я])(нефтян[а-я]* платформ|миротворч|миссии оон|военн[а-я]* баз)|(?<![а-я])не (могу|получается) (по )?(видео|видеозвонок|включить камеру)"],
 mentor:["(?<![а-я])(мой|моя) (дядя|тетя|двоюродн[а-я]* брат|наставник|учитель|преподаватель)"+SG+"{0,40}(аналитик|трейдер|брокер|финансист|управляющ)"],
 platform:["(инвестиционн|торгов|криптовалютн|крипто)[а-я]* (платформ|бирж|приложени)|(usdt|forex|форекс|mt4|mt5|тезер)"],
 profits:["(?<![а-я])(заработал|заработала|получил|получила)"+SG+"{0,25}(\\$|долларов|прибыл)"],
 deposit:["(?<![а-я])(начни|начните|начать|начала|начал) с (небольш|малой|маленьк)|(?<![а-я])(вложи|внеси|добавь)(те)? (еще|больше)|(?<![а-яa-z])vip"],
 fees:["(?<![а-я])(вывод|вывести|снять)"+SG+"{0,40}(налог|комисси|сбор|депозит|страховк)","(?<![а-я])(оплатить|заплатить|внести)"+SG+"{0,30}(налог|комисси|сбор)"+SG+"{0,30}(вывод|вывести|разморо)|сч[её]т (заморожен|заблокирован)"],
 money:["(?<![а-я])(пришли|отправь|переведи|одолжи|нужн[а-я]*)"+SG+"{0,40}(билет|таможн|больниц|операци|лечени|виз)"],
 secret:["(?<![а-я])(никому|семье|родным|детям|в банке|банку) (ничего )?(не говори|не рассказывай)"]
};
for (const lg of ['pt','ru']) for (const id of Object.keys(STRE[lg])) for (const s of STRE[lg][id]) STR.push({id, lg, s, re: null});
ST.pt = {
 met:{t:'Começou com um desconhecido: um “número errado” ou uma mensagem pela internet',y:'Muitos desses golpes começam com uma mensagem enviada “por engano” ou um oi simpático de alguém que você nunca viu.'},
 affection:{t:'Palavras carinhosas e apelidos, muito cedo',y:'Chamar você de “meu amor” ou “querida” depois de poucos dias cria confiança rápido.'},
 moveapp:{t:'Levou a conversa para outro aplicativo',y:'Ir para o WhatsApp, o Telegram ou outro aplicativo parecido afasta você do site que poderia avisar você ou bloquear a pessoa.'},
 noface:{t:'Desculpas para não fazer chamada de vídeo nem se encontrar',y:'Estar numa missão militar, numa plataforma de petróleo, ser médico no exterior ou ter a câmera quebrada impede que você veja quem a pessoa é de verdade.'},
 mentor:{t:'Um parente ou “mentor” que entende de investimentos',y:'Um tio, uma tia ou um professor com dicas “de dentro” é uma parte comum da história do investimento.'},
 platform:{t:'Um aplicativo ou site de investimento escolhido pela pessoa',y:'Uma “plataforma” de cripto, ouro ou câmbio para onde mandam você pode mostrar números inventados.'},
 profits:{t:'Mostra os lucros',y:'Capturas de tela com grandes ganhos servem para fazer você querer entrar também.'},
 deposit:{t:'Um primeiro depósito pequeno, depois mais',y:'Um valor pequeno no começo parece seguro e parece crescer. Depois vem a pressão para colocar mais.'},
 fees:{t:'Um imposto ou taxa antes de você poder tirar o dinheiro',y:'Ter que pagar para sacar o seu próprio dinheiro é um sinal claro de que a plataforma é falsa.'},
 money:{t:'Pede dinheiro para uma emergência, a alfândega ou uma viagem',y:'Contas de hospital, taxas da alfândega, passagens de avião ou uma conta congelada são motivos comuns para pedir dinheiro a você.'},
 secret:{t:'Pede para esconder da família',y:'A família ou o seu banco provavelmente perceberiam o golpe, por isso pedem para você não contar.'}
};
ST.ru = {
 met:{t:'Всё началось с незнакомца: «ошиблись номером» или сообщение в интернете',y:'Многие такие аферы начинаются с сообщения, присланного «по ошибке», или с дружелюбного привета от человека, которого вы никогда не видели.'},
 affection:{t:'Ласковые слова и нежные прозвища, очень рано',y:'Когда вас уже через несколько дней называют «любимая» или «дорогой», это быстро вызывает доверие.'},
 moveapp:{t:'Перевели разговор в другое приложение',y:'Переход в WhatsApp, Telegram или похожее приложение уводит вас с сайта, который мог бы вас предупредить или заблокировать мошенника.'},
 noface:{t:'Причины не созваниваться по видео и не встречаться',y:'Служба за границей, работа на нефтяной платформе, работа врачом за рубежом или сломанная камера мешают увидеть, кто это на самом деле.'},
 mentor:{t:'Родственник или «наставник», который разбирается в инвестициях',y:'Дядя, тётя или учитель с «инсайдерскими» советами — частая часть истории об инвестициях.'},
 platform:{t:'Приложение или сайт для инвестиций, который выбрали они',y:'«Платформа» для криптовалюты, золота или валюты, куда вас направляют, может показывать выдуманные цифры.'},
 profits:{t:'Хвастается прибылью',y:'Снимки экрана с большими доходами нужны, чтобы вам тоже захотелось вложить деньги.'},
 deposit:{t:'Сначала небольшой взнос, потом больше',y:'Небольшая сумма вначале кажется безопасной и как будто растёт. Потом начинают торопить вложить ещё.'},
 fees:{t:'Налог или комиссия, прежде чем можно вывести деньги',y:'Если за вывод ваших же денег просят заплатить, это явный признак того, что платформа поддельная.'},
 money:{t:'Просит денег на срочный случай, таможню или поездку',y:'Счета из больницы, таможенные сборы, билеты на самолёт или замороженный счёт — частые причины, чтобы попросить у вас деньги.'},
 secret:{t:'Просит скрыть это от семьи',y:'Семья или ваш банк, скорее всего, заметили бы обман, поэтому вас просят им не говорить.'}
};
STORY_T.pt = {t:'A conversa segue os passos de um golpe amoroso ou de investimento',y:'Esses golpes se desenrolam ao longo de semanas. Os passos encontrados estão em “Como esta conversa está indo”.'};
// r9b
// Arabic and Haitian Creole story patterns (r9b): Arabic on its folded copy, Haitian on the accent-folded copy, each only
// when that language is on
STRE.ar = {
 met:["(رقم|الرقم|للرقم) (خطأ|غلط|الخطأ|الغلط)|(وجدت|رأيت|رايت|شفت|لقيت) (ملفك|حسابك|بروفايلك|صفحتك|صورتك)|(أرسلت|ارسلت) (الرسالة|رسالة|رسالتي) (بالغلط|بالخطأ)"],
 affection:["(حبيبتي|حبيبي|يا عمري|يا قلبي|يا روحي|ملكتي|أميرتي|اميرتي|يا ملاكي|حب حياتي)"],
 moveapp:["(تواصل|راسل|كلم|اضف|ضيف|انتقل|حمل|نزل)(ي|وا|ني|يني|نا)?(?![ء-ي])"+AG+"{0,25}(واتساب|واتس اب|واتس|whatsapp|تيليجرام|تلغرام|تليجرام|telegram|سيجنال|signal)|(نتحدث|نتكلم|نحكي|نكمل|نتواصل) (على|عبر|في|ب) (واتساب|واتس اب|واتس|whatsapp|تيليجرام|تلغرام|تليجرام|telegram|سيجنال|signal)"],
 noface:["(منصة نفط|منصة بترول|مهمة عسكرية|مهمة للأمم المتحدة|قاعدة عسكرية)|لا (أستطيع|استطيع|اقدر|أقدر|يمكنني) (عمل |إجراء |اجراء )?(مكالمة فيديو|اتصال فيديو|فتح الكاميرا)"],
 mentor:["(عمي|خالي|عمتي|خالتي|ابن عمي|بنت عمي|أستاذي|استاذي|معلمي|مرشدي)"+AG+"{0,40}(محلل|خبير|متداول|مستثمر|وسيط|مدير محافظ)"],
 platform:["(منصة|منصات|تطبيق) (تداول|استثمار|الاستثمار|العملات الرقمية)|(usdt|فوركس|forex|mt4|mt5|تيثر)"],
 profits:["(ربحت|كسبت|حققت|طلعلي|طلع لي)"+AG+"{0,25}(\\$|دولار|ارباح|أرباح|\\d)"],
 deposit:["(ابدأ|ابدئي|نبدأ|ابدا) (بمبلغ صغير|بالقليل|بشي بسيط|ب ?\\d+)|(أودع|اودع|ضع|حط|حطي|ضعي) (المزيد|اكثر|أكثر)|(?<![a-z])vip"],
 fees:["(سحب|لسحب|السحب)"+AG+"{0,40}(ضريبة|رسوم|عمولة|إيداع|تأمين)","(ادفع|دفع|تدفع)"+AG+"{0,30}(ضريبة|رسوم|عمولة)"+AG+"{0,30}(سحب|لسحب|فك|تحرير)|(حساب|الحساب|حسابك) (مجمد|مقفل|موقوف)"],
 money:["(ابعث|ابعت|ارسل|حول|اقرضني|سلفني|محتاج|احتاج|محتاجة)"+AG+"{0,40}(تذكرة|تذاكر|الجمارك|جمارك|المستشفى|مستشفى|عملية|تأشيرة|فيزا)"],
 secret:["(لا|ما) (تخبر|تقول|تحكي|تخبري|تقولي|تحكي) (لعائلتك|عائلتك|لأولادك|اولادك|أولادك|لأحد|أحدا|احدا|البنك|للبنك|أهلك|لأهلك|اهلك)"]
};
STRE.ht = {
 met:["\\b(move nimewo|mal nimewo|mwen voye l bay move moun)\\b|\\b(mwen )?(wè|jwenn) (pwofil|foto) (ou|w)\\b"],
 affection:["\\b(lanmou mwen|cheri doudou|doudou mwen|bebe mwen|renn mwen|zanj mwen|ti kè mwen)\\b"],
 moveapp:["\\b(ekri|pale|ajoute|kontinye|ann pale)\\b"+SG+"{0,25}\\b(whatsapp|telegram|signal)\\b|\\b(telechaje|enstale) (whatsapp|telegram|signal)\\b"],
 noface:["\\b(platfòm petwòl|misyon nasyonzini|baz militè)\\b|\\bpa ka (fè )?(apèl videyo|videyo|limen kamera)\\b"],
 mentor:["\\b(tonton|matant|kouzen|kouzin|pwofesè|mantò) (mwen|m)\\b"+SG+"{0,40}\\b(analis|trader|envestisè|ekspè)\\b"],
 platform:["\\bplatfòm (envestisman|trading|kripto|tranzaksyon)\\b|\\b(usdt|forex|mt4|mt5)\\b"],
 profits:["\\b(m fè|mwen fè|mwen touche|m touche)\\b"+SG+"{0,25}(\\$|dola|\\bpwofi\\b|\\d)"],
 deposit:["\\bkòmanse ak (yon ti kòb|ti kòb|piti|\\d+)\\b|\\b(mete|depoze|envesti) plis\\b|\\bvip\\b"],
 fees:["\\b(retire|retrè)\\b"+SG+"{0,40}\\b(taks|frè|komisyon|depo|asirans)\\b","\\bpeye\\b"+SG+"{0,30}\\b(taks|frè|komisyon)\\b"+SG+"{0,30}\\b(retire|debloke)\\b|\\bkont (ou )?(bloke|jele)\\b"],
 money:["\\b(voye|prete m|ban m|mwen bezwen)\\b"+SG+"{0,40}\\b(tikè|ladwàn|lopital|operasyon|viza)\\b"],
 secret:["\\bpa (di|pale ak|rakonte) (fanmi w|pitit ou|pèsonn|bank ou|labank)\\b"]
};
for (const id of Object.keys(STRE.ar)) for (const s of STRE.ar[id]) STR.push({id, lg: 'ar', s: AB + '(?:' + afs(s) + ')', re: null});
for (const id of Object.keys(STRE.ht)) for (const s of STRE.ht[id]) STR.push({id, lg: 'ht', s: fold(s), re: null});
ST.ar = {
 met:{t:'بدأ الأمر مع شخص غريب: «رقم خطأ» أو رسالة على الإنترنت',y:'كثير من هذه الاحتيالات يبدأ برسالة مرسلة «بالغلط» أو تحية لطيفة من شخص لم تره أبداً.'},
 affection:{t:'كلمات حب وألقاب حنونة، مبكراً جداً',y:'مناداتك «حبيبي» أو «يا عمري» بعد أيام قليلة تبني الثقة بسرعة.'},
 moveapp:{t:'نقل المحادثة إلى تطبيق آخر',y:'الانتقال إلى واتساب أو تيليجرام أو تطبيق مشابه يبعدك عن الموقع الذي كان سيحذرك أو يحظر الشخص.'},
 noface:{t:'أعذار لعدم مكالمة الفيديو أو اللقاء',y:'مهمة عسكرية أو عمل على منصة نفط أو عمل طبيب في الخارج أو كاميرا معطلة، كلها تمنعك من رؤية من هو الشخص فعلاً.'},
 mentor:{t:'قريب أو «مرشد» يفهم في الاستثمار',y:'عم أو خالة أو أستاذ عنده نصائح «من الداخل» جزء شائع من قصة الاستثمار.'},
 platform:{t:'تطبيق أو موقع استثمار اختاره هو',y:'«منصة» للعملات الرقمية أو الذهب أو العملات يرسلونك إليها قد تعرض أرقاماً مزيفة.'},
 profits:{t:'يتباهى بالأرباح',y:'صور الشاشة بأرباح كبيرة هدفها أن تريد الدخول أنت أيضاً.'},
 deposit:{t:'إيداع صغير أولاً، ثم أكثر',y:'المبلغ الصغير في البداية يبدو آمناً ويبدو أنه ينمو. بعدها يأتي الضغط لوضع المزيد.'},
 fees:{t:'ضريبة أو رسوم قبل أن تستطيع سحب مالك',y:'إذا طُلب منك الدفع لسحب مالك أنت، فهذه علامة واضحة على أن المنصة مزيفة.'},
 money:{t:'يطلب مالاً لحالة طارئة أو للجمارك أو لسفر',y:'فواتير المستشفى ورسوم الجمارك وتذاكر الطيران أو حساب مجمد أسباب شائعة لطلب المال منك.'},
 secret:{t:'يطلب إخفاء الأمر عن العائلة',y:'العائلة أو بنكك سيلاحظون الاحتيال غالباً، لذلك يطلبون منك ألا تخبرهم.'}
};
ST.ht = {
 met:{t:'Li kòmanse ak yon etranje: yon “move nimewo” oswa yon mesaj sou entènèt',y:'Anpil nan eskwokri sa yo kòmanse ak yon mesaj yo voye “pa erè” oswa yon bonjou janti nan men yon moun ou pa janm wè.'},
 affection:{t:'Mo damou ak ti non dous, twò bonè',y:'Lè yo rele w “lanmou mwen” oswa “cheri” apre kèk jou sèlman, sa fè w fè konfyans vit.'},
 moveapp:{t:'Li mennen konvèsasyon an nan yon lòt aplikasyon',y:'Ale sou WhatsApp, Telegram oswa yon lòt aplikasyon konsa retire w sou sit ki ta ka avèti w oswa bloke moun nan.'},
 noface:{t:'Eskiz pou pa fè apèl videyo ni rankontre',y:'Yon misyon militè, yon travay sou yon platfòm petwòl, yon doktè lòt bò dlo oswa yon kamera ki kraze anpeche w wè kiyès moun nan ye vre.'},
 mentor:{t:'Yon fanmi oswa yon “mantò” ki konn envestisman',y:'Yon tonton, yon matant oswa yon pwofesè ki gen konsèy “anndan” se yon pati komen nan istwa envestisman an.'},
 platform:{t:'Yon aplikasyon oswa yon sit envestisman li chwazi',y:'Yon “platfòm” kripto, lò oswa lajan etranje yo voye w sou li ka montre fo chif.'},
 profits:{t:'Li vante pwofi li fè',y:'Foto ekran ak gwo pwofi la pou fè w anvi antre tou.'},
 deposit:{t:'Yon ti depo anvan, apre sa plis',y:'Yon ti kòb nan kòmansman sanble san danje epi li sanble l ap grandi. Apre sa yo pouse w mete plis.'},
 fees:{t:'Yon taks oswa yon frè anvan ou ka retire lajan w',y:'Si yo mande w peye pou retire pwòp lajan w, se yon siy klè platfòm nan se fo.'},
 money:{t:'Li mande lajan pou yon ijans, ladwàn oswa yon vwayaj',y:'Bòdwo lopital, frè ladwàn, tikè avyon oswa yon kont ki bloke se rezon yo souvan bay pou mande w lajan.'},
 secret:{t:'Li mande w kache sa pou fanmi w',y:'Fanmi w oswa bank ou ta ka wè se yon eskwokri, se pou sa yo mande w pa di yo anyen.'}
};
STORY_T.ar = {t:'المحادثة تسير على خطوات احتيال عاطفي أو استثماري',y:'هذه الاحتيالات تمتد لأسابيع. الخطوات التي وُجدت مذكورة تحت «كيف تسير هذه المحادثة».'};
STORY_T.ht = {t:'Konvèsasyon an swiv etap yon eskwokri damou oswa envestisman',y:'Eskwokri sa yo pran plizyè semèn. Etap nou jwenn yo nan “Kijan konvèsasyon sa a ap mache”.'};
STORY_T.ru = {t:'Разговор идёт по шагам романтической или инвестиционной аферы',y:'Такие аферы тянутся неделями. Найденные шаги перечислены в разделе «Как развивается этот разговор».'};
// Hindi and French story patterns (r10b): Hindi on its folded copy, French on the accent-folded copy, each only when that
// language is on
STRE.hi = {
 met:["(गलत नंबर|wrong number|galat number|rong number)|(आपकी|आपका|aapki|aapka|apki|apka) (प्रोफाइल|profile|फोटो|photo) (देखी|देखा|dekhi|dekha)"],
 affection:["(?<![a-z\\u0900-\\u097F])(मेरी जान|मेरी जानू|जानू|बेबी|डार्लिंग|मेरा प्यार|मेरी प्यारी|meri jaan|jaanu|janu|my love|mera pyaar|mera pyar|meri pyari|sweetheart)(?![a-z\\u0900-\\u097F])"],
 moveapp:["(व्हाट्सएप|व्हाट्सऐप|whatsapp|टेलीग्राम|telegram|सिग्नल|signal)"+IG+"{0,25}(पर बात|पे बात|par baat|pe baat|पर आइए|पर आओ|par aao|pe aao|पर जुड़|par jud|join karo|join karein|ऐड करो|add karo|पर मैसेज|par message|pe message|डाउनलोड|download|इंस्टॉल|install)"],
 noface:["(तेल रिग|ऑयल रिग|oil rig|यूएन मिशन|un mission|पीसकीपिंग|peacekeeping|सेना|फौज|army)"+IG+"{0,30}(तैनात|तैनाती|duty|ड्यूटी|मिशन|mission|posted)","(वीडियो कॉल|video call) (नहीं कर सकता|नहीं कर सकती|nahi kar sakta|nahi kar sakti|नहीं हो सकती|nahi ho sakti)|(कैमरा|camera) (खराब|kharab|टूटा|toota|tuta)"],
 mentor:["(मामा|चाचा|मौसी|बुआ|ताऊ|अंकल|गुरु|मेंटर|mama|chacha|mausi|bua|uncle|guru|mentor)"+IG+"{0,40}(एनालिस्ट|analyst|ट्रेडर|trader|एक्सपर्ट|expert|फंड मैनेजर|fund manager|ब्रोकर|broker)"],
 platform:["(ट्रेडिंग|trading|निवेश|इन्वेस्टमेंट|investment|क्रिप्टो|crypto) (प्लेटफॉर्म|platform|ऐप|app|वेबसाइट|website|ग्रुप|group)|(usdt|यूएसडीटी|फॉरेक्स|forex|mt4|mt5)"],
 profits:["(मैंने|मैने|maine|mene)"+IG+"{0,25}(कमाए|कमाया|kamaye|kamaya|मुनाफा|munafa|प्रॉफिट|profit)"],
 deposit:["(छोटी रकम|थोड़े पैसे|थोड़ा पैसा|chhoti rakam|thode paise|thoda paisa) (से |se )?(शुरू|शुरुआत|shuru)","(और|ज्यादा|aur|zyada|jyada) (पैसे |paise )?(जमा|डालें|डालो|निवेश|invest|jama|daalo|dalo) (करें|करो|karein|karo|kijiye)","(?<![a-z])vip(?![a-z])"],
 fees:["(निकालने|निकासी|withdraw|withdrawal|nikalne|nikasi)"+IG+"{0,40}(टैक्स|tax|फीस|fees|fee|शुल्क|shulk|कमीशन|commission|डिपॉजिट|deposit)","(खाता|अकाउंट|account) (फ्रीज|freeze|ब्लॉक|block|फ्रोजन|frozen) (हो गया|ho gaya|है|hai)"],
 money:["(भेजो|भेज दो|भेजिए|उधार|bhejo|bhej do|bhejiye|udhar|udhaar|पैसे चाहिए|paise chahiye)"+IG+"{0,40}(टिकट|ticket|कस्टम|custom|अस्पताल|hospital|ऑपरेशन|operation|वीजा|visa)","(टिकट|ticket|कस्टम|custom|अस्पताल|hospital|ऑपरेशन|operation|वीजा|visa)"+IG+"{0,30}(के लिए पैसे|ke liye paise|ke liye pese)"],
 secret:["(परिवार|घरवालों|बच्चों|बैंक|किसी|family|gharwalon|bachchon|bank|kisi) (को|से|ko|se) (मत|न|mat|na) (बताना|बताएं|बताओ|बोलना|batana|batao|bolna)"]
};
STRE.fr = {
 met:["\\b(mauvais numero|faux numero|erreur de numero|je me suis trompee? de numero)\\b|\\bj'ai (vu|trouve) (votre|ton) (profil|photo)\\b"],
 affection:["\\b(mon amour|ma cherie|mon cheri|ma belle|mon coeur|ma reine|mon ange|mon bebe|ma puce)\\b"],
 moveapp:["\\b(ecris|ecrivez|ecris-moi|ecrivez-moi|parlons|ajoute|ajoutez|ajoute-moi|ajoutez-moi|continuons|telecharge|telechargez|installe|installez)\\b"+SG+"{0,25}\\b(whatsapp|telegram|signal)\\b"],
 noface:["\\b(plateforme petroliere|mission de l'onu|base militaire|mission militaire|casque bleu)\\b|\\b(je ne peux pas|je peux pas|impossible de) (faire )?(d'appel video|un appel video|appel video|allumer la camera|de video)\\b"],
 mentor:["\\b(mon oncle|ma tante|mon cousin|ma cousine|mon professeur|mon prof|mon mentor)\\b"+SG+"{0,40}\\b(analyste|trader|courtier|expert|gestionnaire)\\b"],
 platform:["\\bplateforme (de trading|d'investissement|crypto|de placement)\\b|\\b(usdt|forex|mt4|mt5)\\b"],
 profits:["\\b(j'ai gagne|j'ai fait|j'ai touche)\\b"+SG+"{0,25}(\\$|\\bdollars\\b|\\bprofit|\\d)"],
 deposit:["\\bcommence(r|z)? (avec|par) (un petit montant|une petite somme|peu|\\d+)\\b|\\b(depose|deposez|mets|mettez|investis|investissez) (plus|davantage|encore)\\b|\\bvip\\b"],
 fees:["\\b(retirer|retrait)\\b"+SG+"{0,40}\\b(taxe|impot|frais|commission|depot|caution)\\b","\\bcompte (est )?(gele|bloque)\\b"],
 money:["\\b(envoie|envoyez|prete|pretez|j'ai besoin)\\b"+SG+"{0,40}\\b(billet d'avion|billet|douane|hopital|operation|visa)\\b"],
 secret:["\\bn'en (parle|parlez|dis|dites) (rien|pas) a (ta famille|votre famille|tes enfants|vos enfants|personne|ta banque|votre banque)\\b|\\bne (le )?(dis|dites) (rien )?a (personne|ta famille|votre famille|tes enfants|vos enfants)\\b"]
};
for (const id of Object.keys(STRE.hi)) for (const s of STRE.hi[id]) STR.push({id, lg: 'hi', s: hfs(s), re: null});
for (const id of Object.keys(STRE.fr)) for (const s of STRE.fr[id]) STR.push({id, lg: 'fr', s: fold(s), re: null});
ST.hi = {
 met:{t:'शुरुआत किसी अनजान से हुई: “गलत नंबर” या ऑनलाइन कोई मैसेज',y:'इनमें से कई धोखे गलती से भेजे गए मैसेज या किसी ऐसे व्यक्ति के दोस्ताना नमस्ते से शुरू होते हैं जिससे आप कभी नहीं मिले।'},
 affection:{t:'बहुत जल्दी मीठी बातें और प्यार भरे नाम',y:'कुछ ही दिनों में “मेरी जान” या “डियर” कहना जल्दी भरोसा बनाता है।'},
 moveapp:{t:'बातचीत किसी दूसरे ऐप पर ले जाना',y:'WhatsApp, Telegram या ऐसे किसी ऐप पर जाने से आप उस साइट से दूर हो जाते हैं जो आपको चेतावनी दे सकती थी या उस व्यक्ति को ब्लॉक कर सकती थी।'},
 noface:{t:'वीडियो कॉल या मिलने से बचने के बहाने',y:'सेना का मिशन, तेल रिग पर नौकरी, विदेश में डॉक्टर या खराब कैमरा, ये सब आपको यह देखने से रोकते हैं कि वह व्यक्ति असल में कौन है।'},
 mentor:{t:'कोई रिश्तेदार या “गुरु” जो निवेश समझता है',y:'“अंदर की” सलाह देने वाले मामा, मौसी या टीचर निवेश वाली कहानी का आम हिस्सा हैं।'},
 platform:{t:'उनका चुना हुआ निवेश ऐप या साइट',y:'जिस क्रिप्टो, सोने या विदेशी मुद्रा “प्लेटफ़ॉर्म” पर वे आपको भेजते हैं, वह नकली आँकड़े दिखा सकता है।'},
 profits:{t:'कमाई का दिखावा',y:'बड़े मुनाफ़े वाले स्क्रीनशॉट इसलिए होते हैं कि आप भी इसमें आना चाहें।'},
 deposit:{t:'पहले थोड़े पैसे, फिर और ज़्यादा',y:'शुरू में थोड़ी रकम सुरक्षित लगती है और बढ़ती हुई दिखती है। फिर और डालने का दबाव आता है।'},
 fees:{t:'पैसे निकालने से पहले टैक्स या फ़ीस',y:'अगर अपने ही पैसे निकालने के लिए भुगतान माँगा जाए, तो यह साफ़ संकेत है कि प्लेटफ़ॉर्म नकली है।'},
 money:{t:'किसी इमरजेंसी, कस्टम्स या सफ़र के लिए पैसे माँगना',y:'अस्पताल के बिल, कस्टम्स फ़ीस, हवाई टिकट या फ़्रीज़ खाता पैसे माँगने के आम बहाने हैं।'},
 secret:{t:'परिवार से बात छिपाने को कहना',y:'आपका परिवार या बैंक शायद धोखा पहचान लेगा, इसलिए वे कहते हैं कि उन्हें न बताएँ।'}
};
ST.fr = {
 met:{t:'Ça a commencé avec un inconnu : un « mauvais numéro » ou un message en ligne',y:'Beaucoup de ces arnaques commencent par un texto envoyé « par erreur » ou un bonjour amical de quelqu’un que vous n’avez jamais rencontré.'},
 affection:{t:'Des mots doux et des petits noms, très tôt',y:'Vous appeler « mon amour » ou « mon cœur » après quelques jours seulement crée vite la confiance.'},
 moveapp:{t:'La conversation passe sur une autre appli',y:'Passer sur WhatsApp, Telegram ou une appli semblable vous éloigne du site qui pourrait vous avertir ou bloquer la personne.'},
 noface:{t:'Des excuses pour éviter les appels vidéo ou les rencontres',y:'Une mission militaire, un emploi sur une plateforme pétrolière, un médecin à l’étranger ou une caméra brisée vous empêchent de voir qui est vraiment la personne.'},
 mentor:{t:'Un proche ou un « mentor » qui s’y connaît en placements',y:'Un oncle, une tante ou un professeur avec des conseils « d’initié » fait souvent partie de l’histoire de placement.'},
 platform:{t:'Une appli ou un site de placement choisi par la personne',y:'Une « plateforme » de crypto, d’or ou de devises où on vous envoie peut afficher de faux chiffres.'},
 profits:{t:'Se vante de ses gains',y:'Les captures d’écran avec de gros gains sont là pour vous donner envie d’embarquer aussi.'},
 deposit:{t:'Un petit dépôt d’abord, puis davantage',y:'Une petite somme au début semble sans risque et semble grossir. Ensuite, on vous pousse à en mettre plus.'},
 fees:{t:'Une taxe ou des frais avant de pouvoir retirer votre argent',y:'Si on vous demande de payer pour retirer votre propre argent, c’est un signe clair que la plateforme est fausse.'},
 money:{t:'Demande de l’argent pour une urgence, la douane ou un voyage',y:'Des frais d’hôpital, des frais de douane, des billets d’avion ou un compte gelé sont des raisons courantes pour vous demander de l’argent.'},
 secret:{t:'Vous demande de garder le secret envers votre famille',y:'Votre famille ou votre banque reconnaîtraient sans doute l’arnaque, alors on vous demande de ne rien leur dire.'}
};
STORY_T.hi = {t:'बातचीत प्रेम-जाल या निवेश वाले धोखे के कदमों पर चल रही है',y:'ये धोखे कई हफ़्तों तक चलते हैं। जो कदम मिले वे “यह बातचीत कैसे चल रही है” में दिए गए हैं।'};
STORY_T.fr = {t:'La conversation suit les étapes d’une arnaque sentimentale ou de placement',y:'Ces arnaques se déroulent sur des semaines. Les étapes trouvées sont listées sous « Comment se déroule cette conversation ».'};
// chat-like: a line starting with a time stamp ([3/2/26, 8:41 PM] or 3/2/26, 8:41 PM - ) or with a short name and a colon
const CHATTS = /^[ \t]*(?:\[\s*\d{1,4}[\/.-]\d{1,2}[\/.-]\d{1,4},?\s+\d{1,2}:\d{2}[^\]\n]{0,14}\]|\d{1,4}[\/.-]\d{1,2}[\/.-]\d{1,4},?\s+\d{1,2}:\d{2}(?::\d{2})?\s?(?:[AaPp]\.?\s?[Mm]\.?)?\s+-\s)/;
const CHATNAME = /^[ \t]*[^\s:：\d][^:：\n]{0,30}[:：][ \t]*[^\s\/]/;
const WIDE = /[\u3400-\u9fff\uac00-\ud7af\u3040-\u30ff]/g;
function chatLike(text){
 const len = text.length + 2 * (text.match(WIDE) || []).length;
 if (len > 800) return true;
 const ls = text.split('\n').filter(l => l.trim());
 if (ls.length < 6) return false;
 if (ls.length >= 8 && len >= 600) return true;
 let n = 0; for (const l of ls) if (CHATTS.test(l) || CHATNAME.test(l)) n++;
 return n >= 6;
}
// one line of the conversation around a match, without its time stamp, cut to about 180 characters
function quoteAt(text, a, b){
 let s = text.lastIndexOf('\n', a - 1) + 1, e = text.indexOf('\n', b); if (e < 0) e = text.length;
 const m = CHATTS.exec(text.slice(s, e)); if (m) s += m[0].length;
 let pre = '', post = '';
 if (e - s > 180) { const ns = Math.max(s, a - 70), ne = Math.min(e, Math.max(b, ns + 60) + 90); if (ns > s) pre = '…'; if (ne < e) post = '…'; s = ns; e = ne; }
 return (pre + text.slice(s, e).trim() + post).replace(/\s+/g, ' ');
}
function storyOf(text, lang, P){
 const out = {chat: chatLike(text), stages: [], level: 0, w: 0};
 if (!out.chat) return out;
 const first = {};
 for (const x of STR) {
  if (x.lg !== 'en' && x.lg !== 'es' && !P.xon[x.lg]) continue;
  const src = x.lg === 'en' ? text : x.lg === 'vi' ? P.vf.s : x.lg === 'zh' ? P.zt : x.lg === 'ko' ? P.kf.s : x.lg === 'ru' ? P.rf : x.lg === 'ar' ? P.af.s : x.lg === 'hi' ? P.hf.s : P.ft;
  const re = x.re || (x.re = new RegExp(x.s, 'gim'));
  re.lastIndex = 0; const m = re.exec(src); if (!m) continue;
  let a = m.index, b = a + m[0].length;
  if (x.lg === 'vi') { a = P.vf.map[a]; b = b < P.vf.s.length ? P.vf.map[b] : text.length; } else if (x.lg === 'ko') { a = P.kf.map[a]; b = P.kf.map[b - 1] + 1; } else if (x.lg === 'ar') { a = P.af.map[a]; b = P.af.map[b - 1] + 1; } else if (x.lg === 'hi') { a = P.hf.map[a]; b = P.hf.map[b - 1] + 1; }
  if (!first[x.id] || a < first[x.id][0]) first[x.id] = [a, b];
 }
 const T = ST[lang] || ST.en;
 out.stages = STAGES.filter(id => first[id]).map(id => ({id, t: T[id].t, y: T[id].y, q: quoteAt(text, first[id][0], first[id][1]), span: first[id]})).sort((p, q) => p.span[0] - q.span[0]);
 const n = out.stages.length, money = out.stages.some(s => STMONEY.includes(s.id));
 out.w = n >= 3 ? 4 : n === 2 && money ? 3 : 0;
 out.level = out.w >= 4 ? 3 : out.w ? 2 : 0;
 return out;
}
function story(text, lang){
 const NQ = t => t.replace(/[‘’‛ʼ′]/g, "'").replace(/[“”„″]/g, '"').replace(/[  ]/g, ' ');
 text = NQ(String(text == null ? '' : text));
 const ft = fold(text), xon = xlangs(text, lang, ft);
 return storyOf(text, lang, {ft, xon, vf: xon.vi ? vfold(text) : null, zt: xon.zh ? zfold(text) : null, kf: xon.ko ? kfold(text) : null, rf: xon.ru ? ruf(text) : null, af: xon.ar ? afold(text) : null, hf: xon.hi ? hfold(ft) : null});
}
// ---- r12d: German and Japanese (behind R12D) ----
const DEN = b => ({'the IRS':'die IRS (US-Steuerbehörde)','Social Security':'die US-Sozialversicherung (Social Security)'})[b] || b;
const DE = {
 safeacct:{t:'Sie sollen Ihr Geld auf ein „sicheres“ Konto bringen',y:'Keine echte Bank, keine Behörde und keine Polizei verlangt, dass Sie Ihr Geld zum Schutz verschieben oder abholen lassen. Das ist immer Betrug.'},
 ticket:{t:'Es heißt, Sie hätten einen Strafzettel oder ein Bußgeld offen',y:'Die FTC warnt: SMS über unbezahlte Strafzettel, Bußgelder oder einen gesperrten Führerschein sind Betrug. Gerichte und Behörden verlangen keine Zahlung über einen Link in einer SMS. Fragen Sie selbst bei der Behörde nach, unter einer Nummer, die Sie schon kennen.'},
 upgrade:{t:'Es heißt, eine Zahlung sei blockiert, bis Sie Ihr Konto ändern oder eine Gebühr zahlen',y:'Gefälschte E-Mails von „Bezahl-Apps“ behaupten, das Geld sei blockiert, bis Sie ein Geschäftskonto eröffnen oder einem Käufer Geld zurückzahlen. So funktionieren Zelle, Venmo und Cash App nicht. Prüfen Sie Ihr Guthaben in der echten App.'},
 buyer:{t:'Es zeigt Zeichen eines falschen Käufers',y:'Falsche Käufer bieten mehr als den Preis, können nicht selbst kommen, schicken einen Kurier oder einen Link zum „sicheren Bezahlen“ und wollen Ihre Kartendaten oder einen Code. Treffen Sie Käufer persönlich und nehmen Sie Bargeld, oder nutzen Sie die Bezahlfunktion in der App der Seite.'},
 taxref:{t:'Es heißt, eine Steuererstattung warte auf Sie',y:'Das Finanzamt und die IRS schicken keine Links per SMS oder E-Mail, um eine Erstattung zu holen. Prüfen Sie Ihre Erstattung selbst auf der offiziellen Seite, deren Adresse Sie eintippen.'},
 points:{t:'Es heißt, Ihre Bonuspunkte verfallen bald',y:'SMS mit einem Link zu verfallenden Punkten sind eine häufige Falle. Prüfen Sie Ihre Punkte in der App Ihrer Bank oder des Geschäfts.'},
 loan:{t:'Es heißt, ein Kredit, den Sie nicht beantragt haben, sei genehmigt',y:'Unerwartete Kreditzusagen führen oft zu „Gebühren vorab“. Echte Kreditgeber verlangen keine Gebühr, bevor sie Geld leihen.'},
 utility:{t:'Es heißt, Strom, Wasser oder Gas würden abgestellt',y:'Versorger schicken zuerst eine schriftliche Mahnung und verlangen keine sofortige Zahlung mit Gutscheinkarten, per App oder über einen Link. Rufen Sie die Nummer auf Ihrer Rechnung an.'},
 medicare:{t:'Es geht um Medicare oder kostenlose medizinische Hilfsmittel',y:'Medicare ruft nicht an und schickt keine SMS oder E-Mail, um nach Ihrer Nummer zu fragen oder kostenlose Hilfsmittel oder Tests anzubieten. Rufen Sie 1-800-MEDICARE an oder gehen Sie selbst auf medicare.gov.'},
 boss:{t:'Es ist eine seltsame Bitte um einen Gefallen, vielleicht von einem „Chef“ oder Freund',y:'Betrüger geben sich als Chef, Pfarrer oder Freund aus, der „in einer Besprechung“ ist und schnell einen Gefallen braucht, oft Gutscheinkarten. Rufen Sie die Person unter ihrer gewohnten Nummer an.'},
 notmine:{t:'Es heißt, Ihnen sei ein Kauf berechnet worden, den Sie nicht gemacht haben',y:'Falsche Rechnungen und Belege sollen Sie in Panik versetzen, damit Sie ihren „Kundendienst“ anrufen. Prüfen Sie lieber Ihr Konto in der echten App oder auf der echten Seite.'},
 qr:{t:'Sie sollen einen QR-Code scannen',y:'Ein QR-Code ist ein versteckter Link. Betrüger kleben falsche Codes auf Parkautomaten und schicken sie in Nachrichten. Tippen Sie die Adresse der Seite lieber selbst ein.'},
 newnum:{t:'Es kommt von einer neuen Nummer und gibt sich als jemand aus, den Sie kennen',y:'Bevor Sie antworten oder etwas schicken, fragen Sie die Person unter der Nummer, die Sie schon haben.'},
 rental:{t:'Der Vermieter kann die Wohnung nicht persönlich zeigen',y:'Falsche Mietanzeigen nutzen Fotos echter Wohnungen. Der „Vermieter“ ist immer weg und will eine Kaution vor der Besichtigung. Zahlen Sie erst, wenn Sie drin waren und wissen, wem die Wohnung gehört.'},
 pet:{t:'Es verkauft ein Tier, das Sie nicht persönlich sehen können',y:'Bei Welpenbetrug werden gestohlene Fotos benutzt, dann kommen Gebühren für „Transport“, „Box“ oder „Versicherung“ dazu. Sehen Sie das Tier persönlich oder per Videoanruf, bevor Sie etwas zahlen.'},
 onlypay:{t:'Es nimmt nur Zahlungen, die man nicht zurückholen kann',y:'Ehrliche Verkäufer nehmen normale Zahlungen mit Käuferschutz. „Nur Paysafecard, Gutscheinkarten oder PayPal Freunde“ von einem Fremden ist ein häufiges Zeichen für einen falschen Verkauf.'},
 fee:{t:'Es verlangt eine Gebühr, bevor Sie etwas bekommen',y:'Eine Gebühr zahlen, um einen Gewinn, eine Hilfe, einen Kredit, einen Job oder eine Erstattung zu bekommen, ist genau der Betrug. Echte Stellen lassen Sie dafür nie zahlen.'},
 invoice:{t:'Es ist eine überraschende Rechnung oder Verlängerung mit einer Telefonnummer',y:'Falsche Rechnungen von „Norton“, „Geek Squad“, „PayPal“ oder „Amazon“ sollen Sie zum Anrufen bringen, um Geld zurückzubekommen. Wer abhebt, versucht in Ihren Computer oder Ihr Bankkonto zu kommen. Prüfen Sie lieber Ihr Konto auf der echten Seite.'},
 payroll:{t:'Sie sollen Ihre Bankverbindung für das Gehalt ändern',y:'Kriminelle schicken falsche E-Mails von „Personalabteilung“ oder „Lohnbüro“, um Gehälter umzuleiten. Fragen Sie persönlich oder unter einer bekannten Nummer nach, bevor Sie etwas ändern.'},
 charity:{t:'Es bittet um Spenden über eine Bezahl-App',y:'Echte Hilfsorganisationen haben eine eigene Seite und geben Belege. Spendenaufrufe nach einer Katastrophe per App, Gutscheinkarte oder Krypto sind ein häufiger Betrug. Spenden Sie an eine Organisation, die Sie schon kennen.'},
 remote:{t:'Sie sollen eine Fernwartungs-App installieren',y:'Apps wie AnyDesk oder TeamViewer lassen einen Fremden Ihren Computer und Ihr Online-Banking steuern. Echter Support meldet sich nicht unaufgefordert und verlangt das nicht.'},
 sext:{t:'Es behauptet, ein peinliches Video von Ihnen zu haben',y:'Diese Erpresser-E-Mails gehen an Millionen Menschen. Sie haben fast nie etwas. Antworten Sie nicht und zahlen Sie nicht.'},
 crypto:{t:'Es verlangt Kryptowährung oder einen Bitcoin-Automaten',y:'Nur Betrüger wollen, dass Sie mit Krypto zahlen oder Bargeld in einen Bitcoin-Automaten stecken. Einmal geschickt, ist das Geld weg.'},
 gift:{t:'Sie sollen mit Gutscheinkarten bezahlen',y:'Keine echte Firma, Bank oder Behörde nimmt Zahlungen mit Gutscheinkarten wie Paysafecard, Apple- oder Google-Play-Karten. Wer nach den Codes fragt, ist ein Betrüger.'},
 secret:{t:'Es fragt nach privaten Daten',y:'Echte Banken und Firmen fragen nicht nach Ihrem Passwort, Ihrer PIN, einer TAN oder den Codes, die sie Ihnen per SMS schicken. Wer nach einem Code fragt, will in Ihr Konto.'},
 wire:{t:'Sie sollen Geld überweisen oder Bargeld übergeben',y:'Überwiesenes Geld und Bargeld, das ein Bote abholt oder das per Post geht, bekommt man fast nie zurück. Darum wollen Betrüger genau das.'},
 threat:{t:'Es droht Ihnen',y:'Gerede von Festnahme, Anzeige, Pfändung oder gesperrtem Konto soll Ihnen Angst machen, damit Sie schnell handeln. Polizei und Behörden drohen nicht per SMS, E-Mail oder Telefon.'},
 delivery:{t:'Es heißt, es gebe ein Problem mit einem Paket',y:'Falsche Paket-SMS gehören zu den häufigsten Betrügereien. Paketdienste schicken keine Links, um eine Gebühr zu zahlen oder Ihre Adresse zu ändern. Verfolgen Sie das Paket in der App oder auf der Seite des Paketdienstes.'},
 toll:{t:'Es heißt, Sie hätten eine Maut nicht bezahlt',y:'Die FTC warnt, dass solche Maut-SMS fast immer Betrug sind. Prüfen Sie Ihr Mautkonto, indem Sie die Seite des Betreibers selbst eintippen.'},
 prize:{t:'Es heißt, Sie hätten etwas gewonnen',y:'Wenn Sie nicht mitgemacht haben, haben Sie nicht gewonnen. Echte Preise verlangen nie eine Gebühr oder Ihre Bankdaten, damit Sie sie bekommen.'},
 family:{t:'Es gibt sich als Familie aus, mit neuer Nummer oder in Not',y:'Betrüger geben sich als Enkel oder andere Verwandte in Not aus. Rufen Sie die Person unter der Nummer an, die Sie schon haben, oder ein anderes Familienmitglied, bevor Sie etwas schicken.'},
 invest:{t:'Es verspricht leichtes Geld mit Geldanlagen',y:'Garantierte oder sehr hohe Gewinne sind das Zeichen von Anlagebetrug, dem teuersten Betrug. Echte Geldanlagen versprechen nie, dass man nicht verlieren kann.'},
 job:{t:'Es bietet leichtes Geld für einfache Arbeit',y:'Jobangebote, um die Sie nicht gebeten haben und die viel für das Liken von Videos oder Bewerten von Produkten zahlen, sind Aufgaben-Betrug. Am Ende sollen Sie zahlen, um Ihren Verdienst „freizuschalten“. Zahlen Sie nie, um bezahlt zu werden.'},
 recovery:{t:'Es bietet an, verlorenes Geld zurückzuholen',y:'Wer bei einem Betrug Geld verloren hat, wird oft erneut von falschen „Rückhol-Diensten“ angesprochen. Echte Stellen nehmen kein Geld dafür, Ihr Geld zurückzuholen.'},
 overpay:{t:'Es heißt, Sie hätten zu viel bekommen und müssten Geld zurückschicken',y:'Bei diesem Betrug wird die erste Zahlung später zurückgebucht, und das Geld, das Sie zurückgeschickt haben, war Ihr eigenes. Warten Sie, bis Ihre Bank die Gutschrift bestätigt, bevor Sie Geld zurückgeben.'},
 tech:{t:'Es heißt, Ihr Gerät sei infiziert oder Ihnen sei etwas berechnet worden',y:'Falsche Virenwarnungen und falsche Verlängerungsrechnungen sollen Sie zum Anruf beim „Support“ bringen. Microsoft, Apple und Geschäfte melden sich nicht, um Ihren Computer zu reparieren.'},
 p2p:{t:'Sie sollen per Bezahl-App zahlen',y:'Zahlungen per PayPal „Freunde und Familie“, Zelle, Cash App oder Venmo sind wie Bargeld und schwer zurückzuholen. Nutzen Sie sie nur mit Menschen, die Sie gut kennen.'},
 fraud:{t:'Es ist eine Warnung vor einer „verdächtigen Transaktion“',y:'Echte Banken schicken so etwas auch, deshalb kopieren Betrüger es. Nutzen Sie keine Nummer und keinen Link aus der Nachricht. Rufen Sie die Nummer auf der Rückseite Ihrer Karte an.'},
 verify:{t:'Sie sollen Ihr Konto „bestätigen“ oder „aktualisieren“',y:'Phishing-Nachrichten wollen, dass Sie Ihre Daten über ihren Link bestätigen. Öffnen Sie lieber die App der Firma oder tippen Sie ihre Seite selbst ein.'},
 secrecy:{t:'Sie sollen es geheim halten',y:'Betrüger sagen, Sie sollen Ihrer Familie oder Ihrer Bank nichts erzählen, weil diese den Betrug erkennen würden. Sprechen Sie zuerst mit jemandem, dem Sie vertrauen.'},
 relief:{t:'Es bietet Geld vom Staat oder Hilfe bei Schulden an',y:'Behörden schicken keine SMS und rufen nicht an, um Zuschüsse zu verteilen, und verlangen nie eine Gebühr dafür.'},
 romance:{t:'Es zeigt Zeichen eines Liebesbetrugs',y:'Betrüger geben sich als Soldaten, Ärzte oder Arbeiter im Ausland aus, gewinnen Ihr Vertrauen, meiden Videoanrufe und brauchen dann Geld für Gebühren oder eine Reise.'},
 official:{t:'Es behauptet, von der Polizei, einer Botschaft oder einer Behörde zu kommen',y:'Betrüger geben sich als Polizei, Konsulat oder Behörde aus und sagen oft, Ihr Name, Ihr Pass oder Ihr Konto habe mit einer Straftat zu tun. Echte Beamte rufen nicht an und schreiben nicht, um Geld oder private Daten zu verlangen. Legen Sie auf und suchen Sie die Nummer der Stelle selbst heraus.'},
 urgent:{t:'Es setzt Sie unter Zeitdruck',y:'Betrüger drängen Sie, damit Sie sich keine Zeit zum Prüfen nehmen. Echte Firmen geben Ihnen Zeit.'},
 app:{t:'Es will das Gespräch in einer anderen App weiterführen',y:'Der Wechsel zu WhatsApp oder Telegram bringt Sie weg von der Plattform, die Sie warnen oder den Betrüger sperren könnte.'},
 stranger:{t:'Es ist eine freundliche Nachricht von einem Fremden',y:'Manche Betrügereien beginnen mit einer „falschen Nummer“ oder einem unerwarteten Hallo, werden zur Freundschaft und dann zum Anlage-Angebot. Am sichersten ist es, nicht zu antworten.'},
 generic:{t:'Es nennt Ihren Namen nicht',y:'Nachrichten an „Liebe Kundin, lieber Kunde“ gehen an Tausende Menschen gleichzeitig. Firmen, bei denen Sie Kunde sind, kennen meist Ihren Namen.'},
 click:{t:'Es drängt Sie, auf einen Link zu tippen',y:'Tippen Sie nicht darauf. Öffnen Sie die App der Firma oder tippen Sie ihre Seite selbst ein.'},
 call:{t:'Sie sollen eine Nummer aus der Nachricht anrufen',y:'Betrüger schreiben ihre eigene Nummer in die Nachricht. Suchen Sie die Nummer selbst heraus, auf einem Kontoauszug, Ihrer Karte oder der offiziellen Seite.'},
 ip:{t:'Der Link ist eine Zahlenfolge, kein Name einer Seite',y:'Echte Firmen nutzen den Namen ihrer Seite, keine Adresse nur aus Zahlen. Das verbirgt, wer hinter dem Link steckt.'},
 puny:{t:'Der Link nutzt getarnte Buchstaben',y:'Die Adresse nutzt besondere Zeichen, die genau wie der Name einer echten Seite aussehen können.'},
 atsign:{t:'Der Link soll das Auge täuschen',y:'Alles vor dem @-Zeichen in einem Link wird übergangen. Die echte Seite ist der Teil danach.'},
 short:{t:'Der Link ist gekürzt, Sie sehen nicht, wohin er führt',y:'Kurze Links verstecken die echte Adresse. Firmen schicken sie selten in Nachrichten über Konto oder Zahlung.'},
 tld:a=>({t:'Die Adresse der Seite hat eine ungewöhnliche Endung',y:'Endungen wie .'+a.tld+' kosten wenig und sind bei Betrügern beliebt. Große Firmen und Behörden nutzen Adressen, die Sie kennen, wie .de, .com oder .gov.'}),
 fakename:a=>({t:'Der Link schreibt den Namen einer Firma falsch',y:'Die Adresse ahmt '+DEN(a.b)+' mit vertauschten Buchstaben oder Zahlen nach. Das ist eine falsche Seite, die echt aussehen soll.'}),
 lookalike:a=>({t:'Der Link gibt sich als Seite von '+DEN(a.b)+' aus',y:'Er nutzt den Namen '+DEN(a.b)+', aber die Seite ist in Wahrheit '+a.r+'. Die echte Seite von '+DEN(a.b)+' ist '+a.real+'.'}),
 mismatch:a=>({t:'Es behauptet, von '+DEN(a.b)+' zu sein, aber der Link führt woanders hin',y:'Die Nachricht nennt '+DEN(a.b)+', aber der Link führt zu '+a.r+', nicht zu '+a.real+'.'}),
 govlink:a=>({t:'Es behauptet, von einer Behörde zu sein, aber der Link ist keine .gov-Seite',y:'Seiten der US-Regierung enden auf .gov. Dieser Link führt zu '+a.r+'.'}),
 fakesender:a=>({t:'Die E-Mail-Adresse schreibt den Namen einer Firma falsch',y:'Die Absenderadresse ahmt '+DEN(a.b)+' mit vertauschten Buchstaben oder Zahlen nach.'}),
 lookalikesender:a=>({t:'Diese E-Mail kommt nicht wirklich von '+DEN(a.b),y:'Sie nutzt den Namen '+DEN(a.b)+', wurde aber von '+a.r+' geschickt. '+DEN(a.b)+' schickt E-Mails von '+a.real+'.'}),
 freemail:a=>({t:'Es gibt sich als Firma oder Behörde aus, nutzt aber eine kostenlose E-Mail-Adresse',y:'Der Absender hat eine private Adresse bei '+a.r+'. Echte Firmen und Behörden schreiben von ihrer eigenen Domain.'}),
 intlcode:a => a.code === '+222'
  ? {t:'Es enthält eine Nummer mit der Vorwahl +222 in Westafrika', y:'Die FCC warnt vor nächtlichen Anrufen von der Vorwahl +222. Das ist eine Auslandsnummer: Ein Rückruf kann Sie Geld kosten. Rufen Sie keine Nummer zurück, die Sie nicht kennen.'}
  : {t:'Es enthält eine Nummer mit der Vorwahl ' + a.code + ' (' + place(a.code, 'de', true) + ')', y:'Die Vorwahl ' + a.code + ' sieht aus wie eine US-Nummer, ist aber eine Auslandsnummer. Die FTC warnt vor „Einmal-Klingeln“-Anrufen von Vorwahlen wie dieser, oft aus der Karibik. Ein Rückruf kann Sie Geld kosten. Rufen Sie keine Nummer zurück, die Sie nicht kennen.'},
 hdrfail: a => ({t: 'Die E-Mail hat die Prüfungen nicht bestanden, die zeigen, wer sie wirklich geschickt hat', y: 'Die versteckten Angaben zeigen ein Durchfallen bei ' + a.which.join(' und ') + '. Diese Prüfungen bestätigen, dass eine E-Mail wirklich von der Adresse in der Zeile „From“ (Absender) kommt. Ein Durchfallen heißt oft, dass sich jemand als dieser Absender ausgibt.'}),
 hdrweak: a => ({t: 'Eine Prüfung des Absenders war nicht ganz erfolgreich', y: 'Die versteckten Angaben zeigen ein schwaches Ergebnis bei ' + a.which.join(' und ') + '. Manche echten E-Mails haben das auch, deshalb ist es allein nur ein kleines Zeichen.'}),
 hdrreply: a => ({t: 'Antworten gingen an eine andere Adresse', y: 'Sie kommt von ' + a.from + ', aber wenn Sie antworten, geht Ihre Antwort an ' + a.reply + '. Betrüger machen das, damit Ihre Antwort bei ihnen landet.'}),
 hdrbrand: a => ({t: 'Der Absendername sagt ' + DEN(a.b) + ', die E-Mail-Adresse aber nicht', y: 'Der angezeigte Name ist ' + DEN(a.b) + ', aber die E-Mail kommt von ' + a.d + '. ' + DEN(a.b) + ' schickt E-Mails von ' + a.real + '. Jeder kann jeden Namen in die Zeile „From“ (Absender) schreiben.'}),
 hdrreturn: a => ({t: 'Nicht zustellbare E-Mails gehen an eine andere Adresse zurück', y: 'Kopien, die nicht zugestellt werden können, gehen an ' + a.ret + ', nicht an ' + a.from + '. Dienste für Massen-E-Mails machen das oft, deshalb ist es allein meist normal.'}),
 idn: {t:'Der Name der Seite nutzt Buchstaben außerhalb des englischen Alphabets', y:'Viele echte Seiten in anderen Sprachen werden so geschrieben. Achten Sie nur darauf, dass es der Name ist, den Sie erwarten. Allein ist das ein kleines Zeichen.'},
 script: {t:'Der Link ist keine normale Webadresse', y:'Links, die mit „javascript:“ oder „data:“ beginnen, führen zu keiner Seite. Sie können versteckten Code starten oder eine falsche Seite direkt auf Ihrem Bildschirm zeigen.'},
 brandpath: a => ({t:'Der Link nennt '+DEN(a.b)+', führt aber zu einer anderen Seite', y:'Dieser Link führt in Wahrheit zu '+a.r+'. Wenn '+DEN(a.b)+' weiter hinten im Link steht, ist es noch nicht die Seite dieser Firma.'}),
 http: {t:'Der Link ist nicht gesichert und sieht aus wie eine Anmelde- oder Bezahlseite', y:'Er beginnt mit http, nicht mit https. Anmelde- und Bezahlseiten nutzen normalerweise https. Allein ist das ein kleines Zeichen.'},
 odd: {t:'Der Name der Seite ist sehr lang oder wirkt zufällig', y:'Betrüger nutzen oft lange oder gemischte Namen, die sie schnell anlegen können. Allein ist das ein kleines Zeichen.'}
};
if (R12D) SHOP_TR.de = ({
 shopsale: {t:'Es verspricht riesige Rabatte, wie bei einer Geschäftsaufgabe', y:'Falsche Online-Shops sagen oft, dass sie schließen, oder geben 70 bis 90 % Rabatt auf alles, um Sie zu drängen. Kaufen Sie auf Seiten, die Sie kennen, und suchen Sie vor dem Kauf den Namen des Shops mit dem Wort „Betrug“.'},
 shoptimer: {t:'Ein Countdown drängt Sie, jetzt zu kaufen', y:'Falsche Shops zeigen einen Countdown, damit Sie kaufen, bevor Sie prüfen. Lassen Sie sich Zeit: Suchen Sie den Namen des Shops mit dem Wort „Betrug“ und lesen Sie zuerst Bewertungen.'},
 shoppay: {t:'Sie sollen auf eine Art zahlen, die schwer rückgängig zu machen ist', y:'Rabatt für Zahlung per Vorkasse-Überweisung, Zelle, Cash App, Krypto oder Gutscheinkarten, oder der Hinweis, Kartenzahlung sei „nicht verfügbar“, ist ein häufiges Zeichen für einen falschen Shop. So geschicktes Geld bekommt man schwer zurück. Zahlen Sie mit Kreditkarte, dann können Sie die Zahlung bei Problemen zurückholen lassen.'},
 shopname: a => ({t:'Der Link sieht aus wie ein Shop von '+DEN(a.b)+', ist aber nicht die Seite von '+DEN(a.b), y:'Falsche Shops verbinden einen bekannten Namen mit Wörtern wie „outlet“, „sale“ oder „official“. Diese Seite ist in Wahrheit '+a.r+'. Um bei '+DEN(a.b)+' zu kaufen, tippen Sie die Adresse selbst ein oder nutzen Sie die App.'}),
 shopmail: {t:'Der einzige Kontakt des Shops ist eine kostenlose E-Mail-Adresse', y:'Falsche Shops geben oft nur eine Gmail- oder Outlook-Adresse an, ohne Anschrift. Suchen Sie den Namen des Shops mit dem Wort „Betrug“ und lesen Sie Bewertungen, bevor Sie kaufen.'}
});
if (R12D) KIN_TR.de = {t:'Ein Verwandter in Not braucht Geld und bittet Sie, nichts zu sagen', y:'Betrüger können die Stimme eines lieben Menschen aus einem kurzen Clip im Internet nachmachen und dann panisch anrufen, wegen einer Festnahme, eines Anwalts oder eines Unfalls. Legen Sie auf und rufen Sie die Person unter der Nummer an, die Sie schon haben, oder stellen Sie eine Frage, die nur sie beantworten kann. Ein vorher vereinbartes Familien-Codewort hilft.'};
if (R12D) R11_TR.de = {
 sellerpay: {t:'Ein Verkäufer oder Vermieter will eine Zahlung, die man schwer zurückholt, bevor Sie etwas bekommen', y:'Falsche Verkäufer und Vermieter wollen Vorkasse per Überweisung, PayPal „Freunde“, Zelle, Gutscheinkarten oder Krypto, oft „ohne Rückgabe“. Dieses Geld bekommt man kaum zurück. Sehen Sie sich Sache oder Wohnung zuerst persönlich an, oder zahlen Sie über die Bezahlfunktion der Seite oder mit Kreditkarte.'},
 taskpay: {t:'Sie sollen zahlen oder aufladen, bevor Sie Ihren Verdienst bekommen', y:'Betrug mit „Aufgaben“ und „Online-Jobs“ zeigt Ihnen falsche Einnahmen und sagt dann, Sie müssten aufladen, einzahlen oder eine Gebühr oder Steuer zahlen, um Aufgaben freizuschalten oder Geld abzuheben. Jede Zahlung ist verloren, und sie wollen immer mehr. Ein echter Job lässt Sie nie zahlen, um bezahlt zu werden.'},
 jobmule: {t:'Der „Job“ lässt Sie Geld oder Pakete für sie weiterleiten', y:'Falsche Jobs schicken Ihnen einen Scheck zum Einreichen und lassen Sie dann Geld an einen „Lieferanten“ schicken, oder Pakete annehmen und weiterschicken, oder Zahlungen über Ihr Konto laufen. Der Scheck platzt später und Sie schulden der Bank das Geld, und Pakete oder Geld sind oft gestohlen, was Ihnen Ärger mit dem Gesetz bringen kann. Reichen Sie keine Schecks ein und leiten Sie kein Geld und keine Pakete für einen Arbeitgeber weiter, den Sie nie getroffen haben.'}
};
if (R12D) R12_TR.de = {shopsite: {t:'Der Link führt zu einem Shop mit einer billigen, ungewöhnlichen Webadresse', y:'Falsche Shops hängen Wörter wie „outlet“ oder „sale“ an billige Webadressen mit Endungen wie .vip, .top oder .shop und bieten Preise, die zu gut sind, um wahr zu sein. Suchen Sie vor dem Kauf den Namen des Shops mit dem Wort „Betrug“ und lesen Sie Bewertungen, oder kaufen Sie auf einer Seite, die Sie kennen.'}};
if (R12D) R12C_TR.de = {
 codeask: {t:'Sie sollen einen Code vorlesen, der an Ihr Handy geschickt wurde', y:'Eine echte Bank, ein echtes Geschäft oder eine echte Firma bittet Sie nie, einen per SMS geschickten Code oder eine TAN vorzulesen, weiterzuleiten oder zu nennen. Mit diesem Code kommt man in Ihr Konto oder gibt eine Zahlung frei. Geben Sie ihn niemandem; legen Sie auf und rufen Sie die Nummer auf Ihrer Karte oder der offiziellen Seite an.'},
 disguise: {t:'Seine Wörter sind mit seltsamen Zeichen getarnt', y:'Zahlen statt Buchstaben, Punkte oder Leerzeichen zwischen Buchstaben, unsichtbare Zeichen und ungewöhnliche Buchstabenformen sollen an Spamfiltern vorbeikommen. Echte Firmen schreiben normal.'},
 filelure: {t:'Es heißt, eine Datei oder Nachricht sei mit Ihnen geteilt worden, aber der Link ist nicht der des echten Dienstes', y:'Falsche Nachrichten wie „Dokument geteilt“, „Bitte unterschreiben“ und „Neue Sprachnachricht“ führen zu einer Seite, die Ihr E-Mail-Passwort stiehlt. Öffnen Sie die Datei in der App oder auf der Seite, die Sie sonst nutzen, oder fragen Sie den Absender auf einem anderen Weg.'},
 hiddenlink: {t:'Die echte Adresse des Links ist hinter anderen Wörtern versteckt', y:'In dieser E-Mail führen die Wörter, auf die Sie tippen würden, nicht dorthin, wohin der Link geht. Sehen Sie sich die echte Adresse in Klammern an. Wenn Sie die Seite nicht kennen, öffnen Sie sie nicht.'},
 bankchange: {t:'Es heißt, das Bankkonto einer Firma oder Person habe sich geändert', y:'Falsche E-Mails wie „Wir haben eine neue Bankverbindung“ leiten Zahlungen für Rechnungen oder Gehälter auf das Konto eines Betrügers. Bevor Sie Zahlungsdaten ändern, rufen Sie die Firma oder Person unter einer Nummer an, die Sie schon haben, nicht unter der aus der Nachricht.'},
 paylink: {t:'Sie sollen eine Rechnung über einen Link in der Nachricht bezahlen', y:'Falsche Rechnungen und Gebühren können ruhig und höflich klingen, aber der Link führt zu einer Bezahlseite, die Ihre Kartendaten stiehlt. Zahlen Sie nur in der App der Firma oder indem Sie die Adresse ihrer Seite selbst eintippen.'}
};
if (R12D) ST.de = {
 met:{t:'Es begann mit einem Fremden: einer „falschen Nummer“ oder einer Nachricht im Internet',y:'Viele dieser Betrügereien beginnen mit einer SMS, die „aus Versehen“ kam, oder einem freundlichen Hallo von jemandem, den Sie nie getroffen haben.'},
 affection:{t:'Liebe Worte und Kosenamen, sehr früh',y:'Wer Sie schon nach wenigen Tagen „mein Schatz“ oder „Liebling“ nennt, baut schnell Vertrauen auf.'},
 moveapp:{t:'Das Gespräch wechselt in eine andere App',y:'Der Wechsel zu WhatsApp, Telegram oder einer ähnlichen App bringt Sie weg von der Seite, die Sie warnen oder die Person sperren könnte.'},
 noface:{t:'Ausreden, um Videoanrufe oder Treffen zu vermeiden',y:'Ein Militäreinsatz, ein Job auf einer Ölplattform, ein Arzt im Ausland oder eine kaputte Kamera verhindern, dass Sie sehen, wer die Person wirklich ist.'},
 mentor:{t:'Ein Verwandter oder „Mentor“, der sich mit Geldanlagen auskennt',y:'Ein Onkel, eine Tante oder ein Lehrer mit „Insider-Tipps“ gehört oft zur Geschichte beim Anlagebetrug.'},
 platform:{t:'Eine Anlage-App oder -Seite, die die Person aussucht',y:'Eine „Plattform“ für Krypto, Gold oder Devisen, zu der man Sie schickt, kann falsche Zahlen zeigen.'},
 profits:{t:'Prahlt mit Gewinnen',y:'Bildschirmfotos mit großen Gewinnen sollen Ihnen Lust machen, auch mitzumachen.'},
 deposit:{t:'Erst eine kleine Einzahlung, dann mehr',y:'Ein kleiner Betrag am Anfang wirkt harmlos und scheint zu wachsen. Dann werden Sie gedrängt, mehr einzuzahlen.'},
 fees:{t:'Eine Steuer oder Gebühr, bevor Sie Ihr Geld abheben können',y:'Wenn Sie zahlen sollen, um Ihr eigenes Geld abzuheben, ist das ein klares Zeichen, dass die Plattform falsch ist.'},
 money:{t:'Bittet um Geld für einen Notfall, den Zoll oder eine Reise',y:'Krankenhauskosten, Zollgebühren, Flugtickets oder ein gesperrtes Konto sind häufige Gründe, um Sie um Geld zu bitten.'},
 secret:{t:'Bittet Sie, es vor Ihrer Familie geheim zu halten',y:'Ihre Familie oder Ihre Bank würden den Betrug wohl erkennen, darum sollen Sie ihnen nichts sagen.'}
};
if (R12D) STORY_T.de = {t:'Das Gespräch folgt den Schritten eines Liebes- oder Anlagebetrugs',y:'Diese Betrügereien laufen über Wochen. Die gefundenen Schritte stehen unter „Wie dieses Gespräch verläuft“.'};
const JAN = b => ({'the IRS':'IRS（米国の税務当局）','Social Security':'米国の社会保障局（Social Security）'})[b] || b;
const JA = {
 safeacct:{t:'お金を「安全な」口座に移すように言っています',y:'本物の銀行、役所、警察が、お金を守るために移すことや取りに来ることはありません。これは必ず詐欺です。'},
 ticket:{t:'交通違反の反則金や罰金が未払いだと言っています',y:'FTCは、未払いの違反金や免許停止についてのSMSは詐欺だと注意しています。裁判所や役所はSMSのリンクで支払いを求めません。知っている番号で、自分で役所に確かめてください。'},
 upgrade:{t:'口座を変えるか手数料を払うまで支払いが止められていると言っています',y:'偽の「送金アプリ」のメールは、ビジネス口座に変えるか購入者に返金するまでお金が止まっていると言います。Zelle、Venmo、Cash Appはそのような仕組みではありません。本物のアプリで残高を確かめてください。'},
 buyer:{t:'偽の買い手の特徴があります',y:'偽の買い手は、値段より多く払うと言い、自分では来られず、運送業者や「安全な支払い」のリンクを送り、カード情報やコードを求めます。直接会って現金で受け取るか、サイトのアプリの支払い機能を使ってください。'},
 taxref:{t:'税金や医療費などの還付金があると言っています',y:'税務署や市役所がSMSやメールのリンクで還付の手続きをさせることはありません。ATMで還付金を受け取ることもできません。公式の番号やサイトで自分で確かめてください。'},
 points:{t:'ポイントがもうすぐ失効すると言っています',y:'ポイントの失効を知らせるリンク付きのSMSはよくあるわなです。銀行やお店のアプリでポイントを確かめてください。'},
 loan:{t:'申し込んでいない融資が承認されたと言っています',y:'思いがけない融資の承認は、多くの場合「先払いの手数料」につながります。本物の貸し手は、貸す前に手数料を求めません。'},
 utility:{t:'電気、水道、ガスを止めると言っています',y:'電力会社などは、まず書面で知らせます。ギフトカード、アプリ、リンクでのすぐの支払いを求めることはありません。請求書に書かれた番号に電話してください。'},
 medicare:{t:'Medicareや無料の医療用品の話をしています',y:'Medicareが電話、SMS、メールで番号を聞いたり、無料の用品や検査をすすめたりすることはありません。1-800-MEDICAREに電話するか、自分でmedicare.govを開いてください。'},
 boss:{t:'「上司」や友人からの、おかしな頼みごとかもしれません',y:'詐欺師は上司、牧師、友人になりすまし、「会議中」で急いで頼みたいと言います。多くはギフトカードです。いつもの番号でその人に電話して確かめてください。'},
 notmine:{t:'していない買い物の代金を請求されたと言っています',y:'偽の請求書や領収書は、あわてて「カスタマーサービス」に電話させるためのものです。本物のアプリやサイトで自分の口座を確かめてください。'},
 qr:{t:'QRコードを読み取るように言っています',y:'QRコードは隠れたリンクです。詐欺師は駐車料金の機械に偽のコードを貼ったり、メッセージに入れたりします。サイトのアドレスは自分で入力してください。'},
 newnum:{t:'新しい番号から、知り合いだと名乗っています',y:'返事をしたり何かを送ったりする前に、前から知っている番号でその人に確かめてください。'},
 rental:{t:'貸し主が部屋を直接見せられないと言っています',y:'偽の賃貸広告は本物の部屋の写真を使います。「貸し主」はいつも不在で、内見の前に敷金や家賃を求めます。部屋に入って、持ち主を確かめてから払ってください。'},
 pet:{t:'直接見られない動物を売っています',y:'子犬の詐欺は盗んだ写真を使い、あとから「輸送費」「ケージ代」「保険料」を足します。払う前に、直接かビデオ通話で動物を見てください。'},
 onlypay:{t:'取り消せない支払い方法しか受け付けません',y:'正直な売り手は、購入者保護のある普通の支払いを受け付けます。知らない人から「ギフトカードか暗号資産だけ」と言われたら、偽の売買によくある特徴です。'},
 fee:{t:'何かを受け取る前に手数料を求めています',y:'賞金、給付金、融資、仕事、返金を受け取るために手数料を払わせること自体が詐欺です。本物は受け取るためにお金を払わせません。'},
 invoice:{t:'電話番号つきの、身に覚えのない請求や更新のお知らせです',y:'「Norton」「Geek Squad」「PayPal」「Amazon」などの偽の請求は、返金のために電話させようとします。電話に出た人は、あなたのパソコンや銀行口座に入りこもうとします。本物のサイトで自分の口座を確かめてください。'},
 payroll:{t:'給与の振込先や口座情報を変えるように言っています',y:'犯罪者は「人事部」や「給与担当」を名乗る偽のメールで給料をだまし取ります。何かを変える前に、直接か知っている番号で人事部に確かめてください。'},
 charity:{t:'送金アプリで寄付を求めています',y:'本物の慈善団体には自分のサイトがあり、領収書を出します。災害のあとの、アプリ、ギフトカード、暗号資産での寄付の呼びかけはよくある詐欺です。知っている団体に寄付してください。'},
 remote:{t:'遠隔操作のアプリを入れるように言っています',y:'AnyDeskやTeamViewerのようなアプリを入れると、知らない人があなたのパソコンや銀行口座を操作できます。本物のサポートが突然連絡してきて、これを求めることはありません。'},
 sext:{t:'あなたの恥ずかしい動画を持っていると言っています',y:'この脅迫メールは何百万人にも送られています。ほとんどの場合、何も持っていません。返事をせず、払わないでください。'},
 crypto:{t:'暗号資産やビットコインATMでの支払いを求めています',y:'暗号資産で払うことや、ビットコインATMに現金を入れることを求めるのは詐欺師だけです。一度送ると、お金は戻りません。'},
 gift:{t:'ギフトカードで払うように言っています',y:'本物の会社、銀行、役所がギフトカードや電子マネーで支払いを受けることはありません。カードの番号を聞く人は詐欺師です。'},
 secret:{t:'個人情報を聞いています',y:'本物の銀行や会社が、パスワード、暗証番号、SMSで送ったコードを聞くことはありません。コードを聞く人は、あなたの口座に入りこもうとしています。'},
 wire:{t:'振り込みや現金の送付、受け渡しを求めています',y:'振り込んだお金や、取りに来た人に渡した現金、郵送した現金は、ほとんど取り戻せません。だから詐欺師はそれを求めます。'},
 threat:{t:'あなたを脅しています',y:'逮捕、法的措置、口座の停止という言葉は、怖がらせて急いで動かすためのものです。警察や役所がSMS、メール、電話で脅すことはありません。'},
 delivery:{t:'荷物に問題があると言っています',y:'宅配業者を名乗る偽のSMSは、最も多い詐欺のひとつです。宅配業者が手数料の支払いや住所の修正のためにリンクを送ることはありません。業者のアプリやサイトで荷物を確かめてください。'},
 toll:{t:'通行料金が未払いだと言っています',y:'FTCは、このような通行料金のSMSはほぼ必ず詐欺だと注意しています。料金の会社のサイトを自分で入力して、アカウントを確かめてください。'},
 prize:{t:'何かに当選したと言っています',y:'応募していなければ、当選していません。本物の賞品を受け取るのに、手数料や銀行の情報が必要になることはありません。'},
 family:{t:'家族を名乗り、新しい番号か、困っていると言っています',y:'詐欺師は困っている孫や家族になりすまします。何かを送る前に、前から知っている番号でその人か、ほかの家族に電話してください。'},
 invest:{t:'投資で簡単にもうかると約束しています',y:'保証された利益や高すぎる利益は、最も被害額の大きい投資詐欺のしるしです。本物の投資が、損をしないと約束することはありません。'},
 job:{t:'簡単な作業で楽にもうかると言っています',y:'頼んでいないのに、動画に「いいね」をしたり商品を評価したりするだけで高い報酬が出る仕事は、タスク詐欺です。最後には報酬を「解除」するためにお金を払わされます。報酬をもらうためにお金を払ってはいけません。'},
 recovery:{t:'失ったお金を取り戻すと言っています',y:'詐欺でお金を失った人は、偽の「被害回復」サービスにまた狙われます。本物の機関は、お金を取り戻すために料金を取りません。'},
 overpay:{t:'払い過ぎたので差額を返してほしいと言っています',y:'この詐欺では、最初の支払いがあとで取り消され、返したお金はあなた自身のお金になります。銀行が入金を確定するまで、お金を返さないでください。'},
 tech:{t:'機器がウイルスに感染した、または請求があったと言っています',y:'偽のウイルス警告や偽の更新の請求は、「サポート」に電話させるためのものです。マイクロソフト、アップル、お店が、パソコンを直すために連絡してくることはありません。'},
 p2p:{t:'送金アプリで払うように言っています',y:'Zelle、Cash App、Venmoなどでの送金は現金と同じで、取り消すのが難しいです。よく知っている人とだけ使ってください。'},
 fraud:{t:'「不審な取引」の警告です',y:'本物の銀行もこうした連絡をするので、詐欺師はまねします。メッセージの番号やリンクは使わず、カードの裏にある番号に電話してください。'},
 verify:{t:'アカウントの「確認」や「更新」を求めています',y:'フィッシングのメッセージは、リンクから情報を確認させようとします。会社のアプリを開くか、サイトのアドレスを自分で入力してください。'},
 secrecy:{t:'秘密にするように言っています',y:'詐欺師は、家族や銀行に話さないように言います。話せば詐欺だと気づかれるからです。まず信頼できる人に相談してください。'},
 relief:{t:'国からのお金や借金の救済をすすめています',y:'役所がSMSや電話で給付金を配ることはなく、受け取るために手数料を取ることもありません。'},
 romance:{t:'ロマンス詐欺の特徴があります',y:'詐欺師は軍人、医師、海外で働く人になりすまして信頼を得て、ビデオ通話を避け、そのあと手数料や旅費のためにお金が必要だと言います。'},
 official:{t:'警察、大使館、役所からだと名乗っています',y:'詐欺師は警察、領事館、役所になりすまし、あなたの名前、パスポート、銀行口座が犯罪に関わっているとよく言います。本物の職員が電話や手紙でお金や個人情報を求めることはありません。電話を切って、その機関の番号を自分で調べてください。'},
 urgent:{t:'急がせています',y:'詐欺師は、確かめる時間を与えないように急がせます。本物の会社は時間をくれます。'},
 app:{t:'ほかのアプリで話を続けたがっています',y:'LINE、WhatsApp、Telegramなどに移ると、注意してくれたり相手を止めてくれたりするサイトから離れてしまいます。'},
 stranger:{t:'知らない人からの親しげなメッセージです',y:'「送り間違い」や突然のあいさつから始まり、友だちになって、投資の話になる詐欺があります。返事をしないのがいちばん安全です。'},
 generic:{t:'あなたの名前を使っていません',y:'「お客様」あてのメッセージは、何千人にも一度に送られます。取引のある会社は、ふつうあなたの名前を知っています。'},
 click:{t:'リンクを押させようとしています',y:'押さないでください。会社のアプリを開くか、サイトを自分で入力してください。'},
 call:{t:'メッセージにある番号に電話させようとしています',y:'詐欺師はメッセージに自分の番号を書きます。明細書、カード、公式サイトで、自分で番号を調べてください。'},
 ip:{t:'リンクがサイトの名前ではなく、数字の並びです',y:'本物の会社は数字だけのアドレスではなく、サイトの名前を使います。数字だけだと、だれがリンクの先にいるのかわかりません。'},
 puny:{t:'リンクに見分けにくい文字が使われています',y:'アドレスに、本物のサイトの名前とそっくりに見える特別な文字が使われています。'},
 atsign:{t:'リンクが見る人をだますように作られています',y:'リンクの中の@より前の部分は無視されます。本当のサイトは@のあとの部分です。'},
 short:{t:'リンクが短縮されていて、行き先が見えません',y:'短いリンクは本当のアドレスを隠します。会社がアカウントや支払いの連絡で使うことはほとんどありません。'},
 tld:a=>({t:'サイトのアドレスの終わりがめずらしいものです',y:'.'+a.tld+'のような終わりは安く作れて、詐欺師に好まれます。大きな会社や役所は、.jpや.comのような見慣れたアドレスを使います。'}),
 fakename:a=>({t:'リンクが会社の名前を少し変えて書いています',y:'このアドレスは、文字や数字を入れかえて'+JAN(a.b)+'をまねています。本物らしく見せた偽のサイトです。'}),
 lookalike:a=>({t:'リンクが'+JAN(a.b)+'のサイトのふりをしています',y:JAN(a.b)+'の名前を使っていますが、本当のサイトは'+a.r+'です。'+JAN(a.b)+'の本物のサイトは'+a.real+'です。'}),
 mismatch:a=>({t:JAN(a.b)+'からだと言っていますが、リンクはほかの場所に行きます',y:'メッセージは'+JAN(a.b)+'を名乗っていますが、リンクの行き先は'+a.real+'ではなく'+a.r+'です。'}),
 govlink:a=>({t:'役所からだと言っていますが、リンクは.govのサイトではありません',y:'アメリカ政府のサイトは.govで終わります。このリンクは'+a.r+'に行きます。'}),
 fakesender:a=>({t:'メールアドレスが会社の名前を少し変えて書いています',y:'送り主のアドレスは、文字や数字を入れかえて'+JAN(a.b)+'をまねています。'}),
 lookalikesender:a=>({t:'このメールは本当は'+JAN(a.b)+'から来ていません',y:JAN(a.b)+'の名前を使っていますが、'+a.r+'から送られています。'+JAN(a.b)+'は'+a.real+'からメールを送ります。'}),
 freemail:a=>({t:'会社や役所を名乗っていますが、無料のメールアドレスを使っています',y:'送り主は'+a.r+'の個人のアドレスです。本物の会社や役所は、自分のドメインからメールを送ります。'}),
 intlcode:a => a.code === '+222'
  ? {t:'西アフリカの+222で始まる番号があります', y:'FCCは、+222からの夜中の電話に注意するよう呼びかけています。これは国際電話の番号で、かけ直すとお金がかかることがあります。知らない番号にはかけ直さないでください。'}
  : {t:'市外局番' + a.code + '（' + place(a.code, 'ja', true) + '）の番号があります', y:'局番' + a.code + 'はアメリカの番号に見えますが、国際電話の番号です。FTCは、このような局番からの「ワン切り」電話に注意するよう呼びかけています。多くはカリブ海の地域です。かけ直すとお金がかかることがあります。知らない番号にはかけ直さないでください。'},
 hdrfail: a => ({t: '本当の送り主を確かめる検査に、このメールは不合格でした', y: '隠れた情報を見ると、' + a.which.join('と') + 'が不合格です。この検査は、メールが本当に「From」（送り主）の行のアドレスから来たかを確かめます。不合格の場合、だれかがその送り主になりすましていることがよくあります。'}),
 hdrweak: a => ({t: '送り主の検査のひとつが完全には合格しませんでした', y: '隠れた情報を見ると、' + a.which.join('と') + 'の結果が弱いです。本物のメールにもこうしたものがあるので、これだけなら小さなしるしです。'}),
 hdrreply: a => ({t: '返信が別のアドレスに送られます', y: 'メールは' + a.from + 'から来ていますが、返信すると' + a.reply + 'に届きます。詐欺師は、返信が自分に届くようにこうします。'}),
 hdrbrand: a => ({t: '送り主の名前は' + JAN(a.b) + 'ですが、メールアドレスはちがいます', y: '表示されている名前は' + JAN(a.b) + 'ですが、メールは' + a.d + 'から来ています。' + JAN(a.b) + 'は' + a.real + 'からメールを送ります。「From」（送り主）の行には、だれでもどんな名前でも書けます。'}),
 hdrreturn: a => ({t: '届かなかったメールが別のアドレスに戻ります', y: '届けられなかったメールは、' + a.from + 'ではなく' + a.ret + 'に戻ります。一斉送信のサービスはよくこうするので、これだけならふつうは問題ありません。'}),
 idn: {t:'サイトの名前に英語のアルファベット以外の文字が使われています', y:'ほかの言語の本物のサイトも、多くはこのように書かれます。思っている名前かどうかだけ確かめてください。これだけなら小さなしるしです。'},
 script: {t:'リンクが普通のウェブアドレスではありません', y:'「javascript:」や「data:」で始まるリンクは、サイトに行きません。隠れたプログラムを動かしたり、画面に偽のページを直接出したりします。'},
 brandpath: a => ({t:'リンクに'+JAN(a.b)+'とありますが、別のサイトに行きます', y:'このリンクの本当の行き先は'+a.r+'です。リンクの後ろのほうに'+JAN(a.b)+'があっても、その会社のサイトにはなりません。'}),
 http: {t:'リンクが保護されておらず、ログインや支払いのページのようです', y:'httpsではなくhttpで始まっています。ログインや支払いのページは、ふつうhttpsを使います。これだけなら小さなしるしです。'},
 odd: {t:'サイトの名前がとても長いか、でたらめに見えます', y:'詐欺師は、すぐに作れる長い名前やまぜこぜの名前をよく使います。これだけなら小さなしるしです。'}
};
if (R12D) SHOP_TR.ja = ({
 shopsale: {t:'閉店セールのような、大幅な値引きをうたっています', y:'偽のネットショップは、閉店すると言ったり、全品70〜90％引きにしたりして急がせます。知っているサイトで買い、買う前にお店の名前と「詐欺」という言葉で検索してください。'},
 shoptimer: {t:'カウントダウンで、今すぐ買わせようとしています', y:'偽のショップは、確かめる前に買わせるためにカウントダウンを表示します。あわてずに、お店の名前と「詐欺」で検索し、先に口コミを読んでください。'},
 shoppay: {t:'取り消しにくい方法で払わせようとしています', y:'銀行振込、送金アプリ、暗号資産、ギフトカードで払うと割引になる、またはカード払いが「使えない」というのは、偽のショップによくある特徴です。こうして送ったお金は取り戻しにくいです。問題があったときに取り消しを頼めるよう、クレジットカードで払ってください。'},
 shopname: a => ({t:'リンクは'+JAN(a.b)+'のショップのように見えますが、'+JAN(a.b)+'のサイトではありません', y:'偽のショップは、有名な名前に「outlet」「sale」「official」などの言葉をつけます。このサイトの本当のアドレスは'+a.r+'です。'+JAN(a.b)+'で買うときは、アドレスを自分で入力するかアプリを使ってください。'}),
 shopmail: {t:'ショップの連絡先が無料のメールアドレスだけです', y:'偽のショップは、住所を書かず、GmailやOutlookのアドレスだけを載せることがよくあります。買う前にお店の名前と「詐欺」で検索し、口コミを読んでください。'}
});
if (R12D) KIN_TR.ja = {t:'困っている家族がお金を求め、だれにも言わないでと言っています', y:'詐欺師は、ネット上の短い動画から家族の声をまねて、逮捕、弁護士、事故の話をしてあわてた様子で電話してきます。電話を切って、前から知っている番号でその人にかけ直すか、本人しか答えられない質問をしてください。家族で前もって決めた合言葉が役に立ちます。'};
if (R12D) R11_TR.ja = {
 sellerpay: {t:'売り手や貸し主が、何かを受け取る前に取り消しにくい支払いを求めています', y:'偽の売り手や貸し主は、振り込み、送金アプリ、ギフトカード、暗号資産での前払いを求め、よく「返金なし」と言います。このお金はほとんど取り戻せません。まず品物や部屋を直接見るか、サイトの支払い機能かクレジットカードで払ってください。'},
 taskpay: {t:'報酬を受け取る前に、支払いやチャージを求めています', y:'「タスク」や「ネットの仕事」の詐欺は、偽の報酬を見せたあと、タスクを解除したりお金を引き出したりするにはチャージ、入金、手数料、税金が必要だと言います。払ったお金はすべて失われ、さらに求められます。本物の仕事が、報酬をもらうためにお金を払わせることはありません。'},
 jobmule: {t:'その「仕事」では、相手のためにお金や荷物をやり取りさせられます', y:'偽の仕事は、小切手を預けさせて、そのお金を「業者」に送らせたり、荷物を受け取って転送させたり、あなたの口座を通して支払いを流させたりします。小切手はあとで不渡りになり、銀行にお金を返すことになります。荷物やお金は盗まれたものであることが多く、法律上の問題になることもあります。会ったことのない雇い主のために、小切手を預けたり、お金や荷物を転送したりしないでください。'}
};
if (R12D) R12_TR.ja = {shopsite: {t:'リンクの行き先は、安くてめずらしいアドレスのショップです', y:'偽のショップは、.vip、.top、.shopで終わる安いアドレスに「outlet」や「sale」などの言葉をつけ、ありえないほど安い値段を出します。買う前にお店の名前と「詐欺」で検索して口コミを読むか、知っているサイトで買ってください。'}};
if (R12D) R12C_TR.ja = {
 codeask: {t:'スマホに送られたコードを読み上げるように言っています', y:'本物の銀行、お店、会社が、SMSで送ったコードを読み上げる、転送する、伝えるように頼むことはありません。このコードで口座に入ったり、支払いを確定したりできます。だれにも教えず、電話を切って、カードや公式サイトにある番号にかけてください。'},
 disguise: {t:'言葉が変わった文字でごまかされています', y:'文字の代わりの数字、文字の間の点や空白、見えない文字、めずらしい形の文字は、迷惑メールのフィルターをすり抜けるためのものです。本物の会社はふつうに書きます。'},
 filelure: {t:'ファイルやメッセージが共有されたと言っていますが、リンクは本物のサービスのものではありません', y:'「ファイルが共有されました」「署名をお願いします」「新しい留守番電話」といった偽のメッセージは、メールのパスワードを盗むページに案内します。いつも使うアプリやサイトでファイルを開くか、別の方法で送り主に確かめてください。'},
 hiddenlink: {t:'リンクの本当のアドレスが、別の言葉の後ろに隠れています', y:'このメールでは、押す言葉とリンクの本当の行き先がちがいます。かっこの中の本当のアドレスを見てください。知らないサイトなら開かないでください。'},
 bankchange: {t:'会社や人の銀行口座が変わったと言っています', y:'「振込先の口座が変わりました」という偽のメールは、請求書や給料の支払いを詐欺師の口座に向けさせます。支払い先を変える前に、メッセージの番号ではなく、前から知っている番号でその会社や人に電話してください。'},
 paylink: {t:'メッセージのリンクから請求の支払いをするように言っています', y:'偽の請求や手数料の連絡は、落ち着いた丁寧な文に見えることもありますが、リンクの先はカード情報を盗む支払いページです。会社のアプリか、自分で入力したサイトでだけ払ってください。'}
};
if (R12D) ST.ja = {
 met:{t:'知らない人から始まりました：「送り間違い」やネットのメッセージ',y:'こうした詐欺の多くは、「間違えて」送られたメッセージや、会ったことのない人からの親しげなあいさつで始まります。'},
 affection:{t:'早い時期から、甘い言葉や親しげな呼び方',y:'ほんの数日で「ハニー」「愛しい人」などと呼ぶのは、早く信頼させるためです。'},
 moveapp:{t:'話がほかのアプリに移ります',y:'LINE、WhatsApp、Telegramなどに移ると、注意してくれたり相手を止めてくれたりするサイトから離れてしまいます。'},
 noface:{t:'ビデオ通話や会うことを避ける言い訳',y:'軍の任務、石油プラットフォームの仕事、海外の医師、カメラの故障などの話は、相手の本当の姿を見せないためのものです。'},
 mentor:{t:'投資にくわしい親せきや「先生」',y:'「内部の情報」を持つおじ、おば、先生は、投資詐欺の話によく出てきます。'},
 platform:{t:'相手が選んだ投資アプリやサイト',y:'案内される暗号資産、金、外国為替の「プラットフォーム」は、偽の数字を見せることがあります。'},
 profits:{t:'もうけを自慢します',y:'大きなもうけの画面写真は、あなたも参加したくなるように見せるものです。'},
 deposit:{t:'はじめは少額、そのあともっと多く',y:'はじめの少しのお金は安全に見え、増えているように見えます。そのあと、もっと入れるようにせかされます。'},
 fees:{t:'お金を引き出す前に税金や手数料',y:'自分のお金を引き出すために払うように言われたら、そのプラットフォームが偽物だというはっきりしたしるしです。'},
 money:{t:'急病、関税、旅費のためにお金を求めます',y:'入院費、関税、航空券、凍結された口座は、お金を求めるときによく使われる理由です。'},
 secret:{t:'家族に秘密にするように言います',y:'家族や銀行なら詐欺だと気づくので、話さないように言います。'}
};
if (R12D) STORY_T.ja = {t:'この会話は、ロマンス詐欺や投資詐欺の流れに沿っています',y:'こうした詐欺は何週間もかけて進みます。見つかった段階は「この会話の流れ」に書いてあります。'};
// r12d: German words that the other languages don't use (on the folded copy), and Japanese kana
const DEW = /\b(und|ist|nicht|bitte|ich|wir|ihr|ihre|ihren|ihrem|ihrer|haben|wurde|werden|jetzt|heute|danke|konto|paket|sendung|auf|noch|auch|kein|keine|meine|deine|uns|euch|schon|leider|gerne|eine|einen|zum|zur|wird|kann|konnen|mussen|nach|oder|aber|wenn|dass|weil|sind|bist|hast|mich|dich|dir|mit|sie|hallo|zahlung|uberweisung)\b/gi;
const JAKANA = /[぀-ヿｦ-ﾝ]/g;
// r12d: weights that depend on context, for German and Japanese (called from check() for each sign)
function r12dWeights(f, c){
 const {xon, ft} = c;
 if (f.id === 'newnum' && ((xon.de && XFAM.de.test(ft)) || (xon.ja && XFAM.ja.test(ft)))) f.w = 3;
 if (f.id === 'stranger' && xon.de && /\b(invest\w*|anlage\w*|geldanlage\w*|bitcoin|krypto\w*|trading|rendite\w*|gewinn\w*)\b/i.test(ft)) f.w = 3;
 if (f.id === 'stranger' && xon.ja && /(投資|暗号資産|仮想通貨|ビットコイン|利益|儲|FX|株)/i.test(ft)) f.w = 3;
 if (f.id === 'notmine' && ((xon.de && /\b(konnen|kannst) (sie|du) (diese (nachricht|e-?mail|sms) )?(ignorieren|loschen)\b/i.test(ft)) || (xon.ja && /(このメール|本メール|このメッセージ)?(は)?(破棄|削除|無視)してください/.test(ft)))) f.w = 0;
}
// r12d: the sign rules for German (on the folded copy; ß is not folded, so words with it are written (ss|ß)) and Japanese
// (no spaces, so no \b), each run only when the page is in that language or the text is written in it. Every gap is bounded.
if (R12D) {
 const DG = '[^.!?\\n]', JG = '[^。！？!?\\n]';
 const DNUM = '(\\+49[\\s/-]?|(?<![\\w+])0)\\d{2,5}[\\s/-]?\\d{3,8}([\\s-]\\d{1,5})?(?![\\w])';
 const JNUM = '(?<![0-9０-９])(0[0-9]{1,4}-[0-9]{1,4}-[0-9]{3,4}|0[0-9]{9,10}|０[０-９]{1,4}－[０-９]{1,4}－[０-９]{3,4})(?![0-9０-９])';
 const PCT = '(7\\d|8\\d|9[0-5]) ?%';
 XRE.de = {
  safeacct:["\\b(sicheres|sicheren|geschutztes|geschutzten|neues|neuen|treuhand|sicherheits|schutz)\\w{0,3} ?konto\\b"+DG+"{0,60}\\b(uberweisen|transferieren|verschieben|einzahlen|bringen|umbuchen)\\b","\\b(uberweisen|transferieren|verschieben|umbuchen|bringen sie)\\b"+DG+"{0,50}\\b(sicheres|sicheren|geschutztes|geschutzten|treuhand|sicherheits)\\w{0,3} ?konto\\b","\\b(ihr|ihre|euer) (geld|erspartes|ersparnisse|vermogen|guthaben)\\b"+DG+"{0,40}\\b(nicht (mehr )?sicher|in gefahr|gefahrdet)\\b","\\b(bargeld|gold|schmuck|wertsachen)\\b"+DG+"{0,50}\\bzur (sicherheit|sicheren verwahrung|verwahrung)\\b|\\bzur (sicherheit|sicheren verwahrung|verwahrung)\\b"+DG+"{0,50}\\b(bargeld|gold|schmuck|wertsachen)\\b"],
  official:["\\b(polizei|kriminalpolizei|bka|bundeskriminalamt|europol|interpol|staatsanwaltschaft|zollbehorde|finanzamt|bundeszentralamt|gericht|botschaft|konsulat|fbi|irs|uscis|einwanderungsbehorde)\\b"+DG+"{0,60}\\b(geldwasche|ermittlung\\w*|verfahren|haftbefehl|festnahme|strafanzeige|betrugs\\w*|bande|missbrauch\\w*|verdacht|verdachtig\\w*|straftat\\w*|drogen\\w*)\\b","\\bhier (spricht|ist) (die |der |das )?(polizei|kriminalpolizei|staatsanwaltschaft|bundeskriminalamt|europol|interpol|kommissar|polizeibeamter?|oberkommissar|hauptkommissar)\\b","\\b(gegen sie|gegen dich) (lauft|lauf|wurde)\\b"+DG+"{0,30}\\b(verfahren|ermittlung\\w*|anzeige|haftbefehl)\\b"],
  secret:["\\b(code|pin|tan|sms-code|bestatigungscode)\\b"+DG+"{0,40}\\b(schicken|senden|nennen|geben|sagen|lesen) sie (ihn|ihm|es|sie) (mir|uns)\\b","\\b(echte person|echter mensch|kein bot|keine betrugerin|kein betruger)\\b[^\\n]{0,80}\\bcode\\b","\\b(brauche|benotige|brauchen|benotigen)\\b"+DG+"{0,30}\\b(die|ihre|eine|deine) (tan|pushtan|phototan|mobiletan|sms-tan)\\b","\\b(nennen|sagen|geben|schicken|senden|teilen|mitteilen|lesen|durchgeben|ubermitteln|bestatigen|vorlesen|weitergeben|eingeben|tippen)\\b"+DG+"{0,40}\\b(tan|pushtan|phototan|mobiletan|sms-tan|pin|pin-codes?|geheimzahl|passwort|kennwort|zugangsdaten|kartennummer|kartendaten|kreditkartendaten|bankdaten|cvv|cvc|prufnummer|sicherheitscode|bestatigungscode|verifizierungscode|sms-code)\\b","\\b(tan|pushtan|phototan|pin|geheimzahl|passwort|kennwort|zugangsdaten|kartennummer|cvv|sicherheitscode|bestatigungscode)\\b"+DG+"{0,50}\\b(nennen|mitteilen|durchgeben|vorlesen|weitergeben|schicken sie|senden sie|sagen sie|geben sie (mir|uns))\\b","\\b(tan|pushtan|pin|sms-code|bestatigungscode|code)\\b"+DG+"{0,40}\\b(die|den) (sie|du) (gleich|gerade|jetzt|per sms|von uns|von ihrer bank)\\w*"+DG+"{0,30}\\b(bekommen|erhalten|bekommst|erhaltst)\\b"],
  gift:["\\b(schick|schicke|schicken|senden|sende|bezahl\\w*|zahl\\w*)\\b[^\\n]{0,40}\\b(mit|per|in|als) (gutscheinkarten|geschenkkarten|guthabenkarten|paysafecards?|itunes-karten|apple-karten|google-play-karten)\\b","\\b(paysafe ?card|paysafecards?|apple[- ]?(karten?|gutscheine?|gift ?cards?)|itunes[- ]?(karten?|gutscheine?)|google[- ]?play[- ]?(karten?|gutscheine?)|steam[- ]?(karten?|gutscheine?)|geschenkkarten?|guthabenkarten?|gutscheinkarten?)\\b"+DG+"{0,60}\\b(codes?|pins?|pin-codes?|nummern?|foto|fotos|rubbel\\w*)\\b","\\b(kauf|kaufe|kaufen|besorg|besorge|besorgen|hol|holen)\\b"+DG+"{0,40}\\b(paysafe ?card|paysafecards?|apple[- ]?(karten?|gift ?cards?)|itunes[- ]?karten?|google[- ]?play[- ]?karten?|steam[- ]?karten?|gutscheinkarten?|geschenkkarten?)\\b","\\b(mit|per|in) (paysafe ?card|paysafecards?|apple[- ]?karten|itunes[- ]?karten|google[- ]?play[- ]?karten|geschenkkarten|gutscheinkarten)\\b"+DG+"{0,20}\\b(bezahl\\w*|zahlen|beglichen|begleichen)\\b"],
  crypto:["\\b(bitcoin|krypto|btc)[- ]?(automat|automaten|geldautomat\\w*|atm)\\b","\\b(investieren|einzahlen|uberweisen|senden|schicken|kaufen|zahlen|bezahlen|einzahlung|zahle|schick)\\b"+DG+"{0,40}\\b(bitcoin|btc|krypto\\w*|usdt|tether|ethereum)\\b","\\b(bitcoin|krypto|usdt)[- ]?(adresse|wallet)\\b"],
  wire:["\\b(bote|botin|kurier|abholer|kollege|kollegin|beamter|beamtin|mitarbeiter|mitarbeiterin)\\b"+DG+"{0,40}\\b(holt|abholen|abholt|vorbei)\\b"+DG+"{0,40}\\b(geld|bargeld|gold|schmuck|umschlag|ersparnisse)\\b|\\b(holt|holen)\\b"+DG+"{0,15}\\b(das |ihr |ihre )?(bargeld|gold|schmuck)\\b"+DG+"{0,40}\\bab\\b","\\b(bargeld|geld) (abheben|holen)\\b"+DG+"{0,40}\\b(ubergeben|abgeholt|bote|kurier)\\b","\\b(per post|im umschlag|in einem umschlag)\\b"+DG+"{0,30}\\b(bargeld|geld) (schicken|senden)\\b"],
  threat:["\\b(haftbefehl|festnahme|verhaftung|pfandung|zwangsvollstreckung|strafanzeige|kontopfandung)\\b","\\b(ihr|ihre|ihren|ihrem|dein|deine)\\b"+DG+"{0,5}\\b(konto|karte|zugang|online-?banking|banking|anschluss|vertrag|steuer-?id|account|nummer|kundenkonto|mitgliedschaft)\\b"+DG+"{0,40}\\b(gesperrt|sperren|eingeschrankt|deaktiviert|gekundigt|eingefroren|abgeschaltet|stillgelegt|ausgesetzt|geloscht|blockiert)\\b","\\b(sperren|deaktivieren|kundigen|schliessen|schließen|loschen) wir (ihr\\w* |den |die |das )?(konto|karte|zugang|account|online-?banking)\\b"],
  delivery:["\\b(paket|sendung|lieferung|bestellung|packchen|zustellung)\\w*\\b"+DG+"{0,60}\\b(nicht zugestellt|nicht zustellen|nicht zustellbar|konnte nicht|kann nicht|liegt (im|in unserem) (lager|depot|verteilzentrum)|wird (an den absender )?zuruck(geschickt|gesendet)|wird zuruck an|unvollstandig\\w*|adresse (ist )?(unvollstandig|falsch|fehlerhaft|ungultig)|zustellgebuhr\\w*|zollgebuhr\\w*|nachgebuhr\\w*|einfuhrabgabe\\w*|ausstehende?n? gebuhr\\w*|vernichtet|zuruckgehalten|angehalten|wartet auf (zustellung|zahlung|bestatigung))","\\b(zahlen|bezahlen|begleichen|uberweisen)\\b"+DG+"{0,30}\\b(zustellgebuhr|versandgebuhr|zollgebuhr|liefergebuhr|nachgebuhr|einfuhrabgabe|zustellungsgebuhr)\\w*","\\b(paket|sendung|packchen)\\w*\\b[^\\n]{0,100}\\b(zahlen|bezahlen|begleichen)\\b"+DG+"{0,30}\\b(gebuhr|zoll|einfuhr|versandkost)\\w*"],
  toll:["\\b(maut\\w*|toll collect|vignette|autobahngebuhr\\w*|ez ?pass|e-?zpass|sunpass)\\b"+DG+"{0,40}\\b(offen|unbezahlt|ausstehend|nicht bezahlt|uberfallig|strafe|bu(ss|ß)geld|mahnung|nachzahlung)"],
  ticket:["\\b(bu(ss|ß)geld|strafzettel|knollchen|verwarnungsgeld|parkversto(ss|ß)|geschwindigkeitsversto(ss|ß))\\w*"+DG+"{0,50}\\b(zahlen|bezahlen|offen|unbezahlt|fallig|uberfallig|frist|fuhrerschein)","\\bfuhrerschein\\w*\\b"+DG+"{0,30}\\b(entzogen|entzug|gesperrt|eingezogen|ausgesetzt)\\b"],
  prize:["\\bsie haben\\b"+DG+"{0,40}\\bgewonnen\\b","\\b(herzlichen )?gluckwunsch\\w*\\b"+DG+"{0,60}\\b(gewonnen|gewinner|gewinnerin|ausgewahlt|ausgelost|preis|hauptgewinn)\\b","\\bals (gewinner|gewinnerin) (ausgewahlt|ausgelost|gezogen)\\b","\\b(lotterie|gewinnspiel|verlosung|lotto)\\b"+DG+"{0,40}\\b(gewonnen|gewinner|gewinnerin|ausgewahlt)\\b"],
  fee:["\\b(zahlen|bezahlen|uberweisen|begleichen)\\b"+DG+"{0,30}\\b(gebuhr|bearbeitungsgebuhr|vorab|vorher|versandkosten|steuer|steuern|versicherung|kaution|provision)\\w*\\b"+DG+"{0,40}\\b(erhalten|auszahl\\w*|freischalt\\w*|gewinn\\w*|kredit|darlehen|freigabe|bearbeitung|lieferung|versand)\\b","\\b(um|fur die|fur den) (ihren?|deinen?|die|den) (gewinn|preis|kredit|auszahlung|erstattung)\\w*\\b"+DG+"{0,40}\\b(zahlen|gebuhr|bezahlen|uberweisen)\\b","\\b(vorab|vorher|zuerst)\\b"+DG+"{0,20}\\b(eine )?(bearbeitungsgebuhr|gebuhr)\\w*","\\b(brauche|benotige)\\b"+DG+"{0,20}\\bgeld\\b"+DG+"{0,30}\\b(zoll\\w*|gebuhr\\w*|flugticket\\w*|krankenhaus\\w*|visum)"],
  family:["\\b(mama|papa|mami|papi|oma|opa|omi|opi|mutti|vati)\\b[, !]+(ich bin('?s| es)|das ist meine neue (nummer|handynummer))\\b","\\b(ich hatte einen unfall|ich habe einen unfall (gebaut|verursacht)|ich bin (bei der polizei|im gefangnis|im krankenhaus|verhaftet|festgenommen worden|festgenommen)|die polizei hat mich|ich stecke in (schwierigkeiten|der klemme))\\b[^\\n]{0,100}(\\bgeld\\b|\\bkaution\\b|\\banwalt\\b|\\buberweis\\w*|\\beuro\\b|€)"],
  newnum:["\\b(das ist|hier ist) meine neue (nummer|handynummer)\\b|\\bmeine neue (nummer|handynummer)\\b|\\bneue handynummer\\b","\\b(mein|das) handy (ist|war) (kaputt|kaputtgegangen|ins wasser gefallen|weg|verloren|gestohlen|defekt)\\b","\\b(die )?alte (nummer|handynummer) (kannst du|konnt ihr|bitte) (loschen|vergessen)\\b"],
  invest:["\\d+([.,]\\d+)? ?%"+DG+"{0,20}\\b(pro|am|je|jeden|in der|jede) (tag|woche|monat)\\b","\\bgarantiert\\w* (rendite|gewinn\\w*|ertrag|ertrage|zinsen|profit)\\b|\\b(rendite|gewinn\\w*|profit)\\b"+DG+"{0,15}\\bgarantiert\\b","\\b(ohne|kein|null) risiko\\b|\\brisikolos\\w*","\\b(trading|krypto|investment|anlage|investitions)[- ]?(plattform|gruppe|signal\\w*)\\b","\\bki[- ]?(trading|handel|bot)\\b","\\b(verdienen|verdient|verdienst|verdiene)\\b"+DG+"{0,50}\\d[\\d.,]* ?(€|euro\\b)"+DG+"{0,10}\\b(im|pro|jeden|am) (monat|tag|woche)\\b"],
  job:["\\b(produkte|videos|bewertungen|beitrage|hotels|apps)\\b"+DG+"{0,15}\\b(bewerten|liken|anschauen|testen)\\b"+DG+"{0,80}(€|\\beuro\\b|\\bverdien\\w*|\\bbezahlt\\b|\\bprovision\\b)","\\b(verdienen|verdiene|verdient|verdienst)\\b"+DG+"{0,20}\\d+"+DG+"{0,15}\\b(am tag|pro tag|pro stunde|taglich|pro woche|in der woche|pro aufgabe)\\b","\\d+ ?\\$? ?(bis|-) ?\\d+ ?(€|euro\\b|\\$)"+DG+"{0,5}\\b(pro|am|je) (tag|stunde)\\b"+DG+"{0,60}","\\b(nebenjob|heimarbeit|minijob|job von zu hause|arbeit von zu hause)\\b"+DG+"{0,80}(€|\\bkeine erfahrung\\b|\\bam tag\\b|\\bpro tag\\b|\\bwhatsapp\\b|\\btelegram\\b)"],
  recovery:["\\b(zuruckholen|zuruckzuholen|zuruckzubekommen|zuruckbekommen|wiederbeschaffen|wiederbeschaffung|ruckforderung)\\b"+DG+"{0,40}\\b(verlorene?n?|gestohlene?n?|betrogene?n?|investition\\w*)\\b","\\b(verlorene?s?n?|gestohlene?s?n?) (geld|gelder|vermogen|investitionen|kryptowahrung\\w*)\\b"+DG+"{0,40}\\b(zuruck\\w*|wieder\\w*)"],
  overpay:["\\b(zu viel|versehentlich|aus versehen|irrtumlich)\\b"+DG+"{0,40}\\b(uberwiesen|gezahlt|bezahlt|geschickt|uberwies)\\b[^\\n]{0,80}\\b(zuruck|zuruckuberweisen|zuruckschicken|zuruckzahlen|erstatten)\\w*"],
  tech:["\\b(virus|viren|schadsoftware|malware|trojaner)\\b"+DG+"{0,40}\\b(computer|rechner|pc|gerat|laptop|infiziert|gefunden|entdeckt)\\b","\\b(ihr|ihren|dein|deinen) ([a-z]+-)?(computer|rechner|pc|gerat|laptop)\\b"+DG+"{0,30}\\b(infiziert|gehackt|gesperrt|blockiert)\\b","\\b(microsoft|windows|apple)[- ]?(support|kundendienst|techniker|warnung|sicherheitswarnung)\\b","\\bschalten sie (ihn|ihren computer|das gerat|den computer|den rechner|ihr gerat) nicht aus\\b"],
  remote:["\\b(anydesk|teamviewer|ultraviewer|rustdesk|quick ?support)\\b","\\b(fernzugriff|fernwartung|fernsteuerung)\\w*\\b"+DG+"{0,40}\\b(installieren|erlauben|zulassen|gewahren|einrichten)\\b"],
  p2p:["\\b(zahle|zahlen|bezahle|bezahlen|schicke|schicken|sende|senden|uberweise|uberweisen|schick)\\b"+DG+"{0,30}\\b(paypal|zelle|venmo|cash ?app)\\b"+DG+"{0,15}\\b(freunde|friends|familie)\\b","\\bpaypal (freunde|friends)\\b"],
  fraud:["\\b(ungewohnlich\\w*|verdachtig\\w*|unbefugt\\w*|betrugerisch\\w*|unautorisiert\\w*|auffallig\\w*) (aktivitat\\w*|transaktion\\w*|zahlung\\w*|kauf\\w*|einkauf\\w*|bestellung\\w*|anmeldung\\w*|zugriff\\w*|abbuchung\\w*|kontobewegung\\w*|nutzung|login\\w*|anmeldeversuch\\w*)"],
  notmine:["\\bwenn (sie|du) (das|dies|diese (zahlung|bestellung|transaktion|anmeldung))? ?nicht (waren|warst|veranlasst|autorisiert|bestellt|getatigt|selbst)\\b","\\bfalls (sie|du) (diese (zahlung|bestellung|transaktion|anmeldung) )?nicht (veranlasst|autorisiert|getatigt)\\b"],
  verify:["\\b(bitte|mussen|musst)\\b"+DG+"{0,30}\\b(bestatigen|verifizieren|aktualisieren|uberprufen|freischalten|legitimieren|reaktivieren)\\b","\\b(bestatigen|verifizieren|aktualisieren) sie (ihre|ihr|ihren) (identitat|konto|daten|zugang|angaben|zahlungsdaten|zahlungsmethode|kundendaten)\\b","\\bverifizieren sie sich\\b|\\bidentitat (bestatigen|verifizieren)\\b"],
  secrecy:["\\b(sag|sage|sagen sie|erzahl|erzahle|erzahlen sie)\\b"+DG+"{0,15}\\b(niemandem|keinem|keiner)\\b","\\b(sag|sagen sie|erzahl|erzahlen sie)\\b"+DG+"{0,15}\\b(mama|papa|der familie|deiner familie|ihrer familie|der bank|ihrer bank|deiner bank)\\b"+DG+"{0,10}\\bnichts\\b","\\b(bleibt|bleibe|behalt|behalte|behalten sie) (das |es )?(unter uns|geheim|fur sich|fur dich)\\b","\\b(niemand|keiner) darf (davon|das) (wissen|erfahren)\\b"],
  relief:["\\b(staatliche\\w*|soforthilfe|zuschuss|forderung|entlastung\\w*|hilfszahlung\\w*)\\b"+DG+"{0,40}\\b(anspruch|berechtigt|genehmigt)\\b"],
  romance:["\\b(soldat|soldatin|arzt|arztin|ingenieur|ingenieurin|offizier)\\b"+DG+"{0,40}\\b(olplattform|im ausland|im einsatz|un-mission|uno|vereinten nationen|syrien|afghanistan|jemen|irak)\\b","\\b(kann|konnen) (leider )?(keinen|kein|keine) (videoanrufe?|videochats?|videotelefonate?|video)\\b"],
  utility:["\\b(rechnung|zahlung|betrag|stromrechnung|gasrechnung)\\w*\\b[^\\n]{0,100}\\b(abgeschaltet|abschalten|abgestellt|sperrung|gesperrt)\\b","\\b(abgeschaltet|abgestellt|sperrung)\\b"+DG+"{0,80}\\b(zahlung|zahlen|bezahlen)\\b"],
  taxref:["\\b(ruckerstattung|erstattung|steuererstattung|ruckzahlung)\\b[^\\n]{0,80}\\b(bestatigen|angeben|eingeben|aktualisieren|hinterlegen)\\b"+DG+"{0,20}\\b(bankverbindung|bankdaten|iban|kontodaten|kartendaten)\\b","\\b(steuer(ruck)?erstattung|erstattung (vom|des) finanzamt\\w*)\\b"+DG+"{0,60}\\b(anspruch|formular|ausfullen|beantragen|bestatigen|link|klicken|wartet|bereit|verfugbar)\\b","\\banspruch auf (eine |ihre )?steuer(ruck)?erstattung\\b"],
  loan:["\\b(kredit|darlehen|sofortkredit)\\b"+DG+"{0,30}\\b(genehmigt|bewilligt|zugesagt)\\b"],
  points:["\\b(punkte|payback-?punkte|meilen|pramien|bonuspunkte)\\b"+DG+"{0,30}\\b(verfallen|laufen ab|ablaufen)\\b"],
  qr:["\\b(scannen sie|scanne|scannen) (den |diesen )?qr"],
  boss:["\\bich bin (gerade |noch )?(in einer|im) (besprechung|meeting|termin|konferenz|sitzung)\\b"+DG+"{0,80}\\b(kauf\\w*|karten|gefallen|besorg\\w*)\\b","\\b(kauf\\w*|besorg\\w*)\\b[^\\n]{0,100}\\bich bin (gerade |noch )?(in einer|im) (besprechung|meeting|konferenz|sitzung)\\b","\\b(kannst du|konnen sie) mir (einen |kurz einen )?(kleinen )?gefallen tun\\b"],
  sext:["\\bich habe (ihr|ihren|dein|deinen) (gerat|computer|handy|webcam|kamera|konto|e-?mail\\w*)\\b"+DG+"{0,20}\\b(gehackt|infiziert|ubernommen)\\b","\\b(intime|peinliche|kompromittierende) (videos?|aufnahmen|fotos|bilder)\\b[^\\n]{0,80}\\b(kontakte|veroffentlich\\w*|verschick\\w*|bitcoin|zahlen)\\b","\\bvideo von (ihnen|dir) (aufgenommen|gemacht)\\b"],
  rental:["\\b(ich|wir) (wohne|wohnen|lebe|leben|bin|sind|arbeite|arbeiten) (derzeit |gerade |zurzeit |leider )?im ausland\\b[^\\n]{0,100}\\b(schlussel|kaution|besichtigung|zeigen|wohnung|miete)\\b","\\bschlussel (per|mit der) post\\b"],
  pet:["\\b(welpe|welpen|katzchen|kitten)\\w*\\b[^\\n]{0,100}\\b(transport\\w*|versand\\w*|versicherung|impfung\\w*)\\b[^\\n]{0,60}(€|\\beuro\\b|\\bzahl\\w*|\\buberweis\\w*)"],
  onlypay:["\\b(nur|ausschlie(ss|ß)lich) (per |uber |mit |via |in )?(paypal freunde|paysafe\\w*|bitcoin|krypto|gutscheinkarten|geschenkkarten|western union|apple-?karten)\\b","\\b(kann|konnen) nur (mit|per|in) (paysafe\\w*|bitcoin|krypto|gutscheinkarten|geschenkkarten|apple-?karten)\\b"],
  buyer:["\\b(zahle|bezahle|uberweise|gebe) (ihnen|dir) (gerne )?mehr als\\b","\\b(ich schicke|ich sende|ich beauftrage|ich organisiere) (ihnen |dir )?(einen |eine )?(kurier|spedition|boten|fahrer|transportfirma|link)\\b","\\b(kurier|spedition|bote)\\b"+DG+"{0,20}\\b(holt|abholen|abholt)\\b"+DG+"{0,30}\\b(artikel|ware)\\b","\\b(sicher bezahlen|sicheres bezahlen|zahlung (ist )?(eingegangen|erhalten))\\b[^\\n]{0,80}\\b(bestatigen|empfang|kartendaten|freigeben|link)\\b","\\b(kann|konnen) (leider )?nicht (personlich|selbst) (kommen|vorbeikommen|abholen)\\b"],
  payroll:["\\b(andern|aktualisieren|anpassen|andern sie)\\b"+DG+"{0,30}\\b(bankverbindung|kontoverbindung|iban|gehaltskonto|lohnkonto)\\b"],
  charity:["\\b(spende|spenden|spendenaufruf)\\b"+DG+"{0,40}\\b(paypal freunde|bitcoin|krypto|gutscheinkarten|geschenkkarten|paysafe\\w*)\\b"],
  urgent:["\\b(sofort|umgehend|unverzuglich|dringend|letzte (mahnung|warnung|chance|erinnerung)|heute noch|noch heute|schnellstmoglich|so schnell wie moglich)\\b","\\b(innerhalb (von )?|in )\\d+ ?(stunden|std|minuten|min)\\b"],
  app:["\\b(schreib|schreiben sie|schreibt|kontaktier\\w*|melde dich|melden sie sich|fug\\w*|hinzufugen|wechseln wir|lass uns|uns)\\b"+DG+"{0,30}\\b(whatsapp|telegram|signal|wechat)\\b"],
  stranger:["\\b(falsche nummer|falsch verbunden|verwahlt|an die falsche nummer)\\b","\\bich habe (ihr|dein) (profil|foto)\\b","\\b(erinnern sie sich|erinnerst du dich) an mich\\b"],
  generic:["\\b(sehr geehrte|lieber|liebe|geschatzte?r?) (kundin|kunde|kunden|nutzer|nutzerin|mitglied|kontoinhaber\\w*)\\b"],
  click:["\\b(klicken|tippen|klick|tipp)\\b"+DG+"{0,15}\\b(link|hier|button|schaltflache)\\b","\\b(klicken sie|tippen sie) (auf|hier)\\b","\\b(hier|unter folgendem link|uber den link|uber diesen link|link unten)\\b"+DG+"{0,15}\\b(bestatigen|aktualisieren|bezahlen|zahlen|ansehen|anmelden|einloggen)\\b"],
  call:["\\b(rufen sie|ruf|rufen|kontaktieren sie|wahlen sie|anrufen)\\b"+DG+"{0,40}("+DNUM+"|"+ANUM+")"],
  sellerpay:["\\b(vorkasse|vorab|im voraus|zuerst)\\b"+DG+"{0,40}\\b(uberweisen|uberweisung|bezahlen|zahlen)\\b"+DG+"{0,40}\\b(dann|danach)\\b"+DG+"{0,20}\\b(schicke|sende|versende|verschicke)\\b"],
  taskpay:["\\b(provision|verdienst|auszahlung|gewinn)\\w*\\b[^\\n]{0,80}\\b(usdt|tether)\\b","\\b(um|zum)\\b"+DG+"{0,30}\\b(provision|verdienst|guthaben|gewinne?|auszahlung)\\w*\\b"+DG+"{0,60}\\b(aufladen|einzahlen|einzahlung|aufzuladen|einzuzahlen)\\b","\\b(aufladen|einzahlen|aufzuladen|einzuzahlen)\\b"+DG+"{0,60}\\b(aufgaben|auftrage|freischalten|auszahlen|abheben)\\b"],
  jobmule:["\\b(job|stelle|arbeit|verdienst|gehalt|pro paket|bezahlung)\\b[^\\n]{0,100}\\b(pakete|sendungen)\\b"+DG+"{0,40}\\b(annehmen|empfangen|weiterleiten|umpacken|weiterversenden)\\b"],
  shopsale:["\\b(raumungsverkauf|ausverkauf|geschaftsaufgabe|wir schlie(ss|ß)en|alles muss raus)\\b[^\\n]{0,120}?"+PCT+"|\\b"+PCT+" (rabatt )?auf alles\\b"],
  shoppay:["\\b(zahlung|bezahlen|zahlen)\\b"+DG+"{0,30}\\b(uberweisung|vorkasse|paypal freunde|bitcoin|krypto|gutscheinkarten)\\b"+DG+"{0,40}(\\brabatt\\b|\\bextra\\b|\\bzusatzlich\\b|\\d+ ?%)"]
 };
 XRE.ja = {
  safeacct:["(安全な|保護|別の|新しい|専用の)口座"+JG+"{0,20}(移|振り?込|送金|預け)","(預金|貯金|お金|資産|財産)"+JG+"{0,20}(守る|保護する|安全にする)ため"],
  official:["(警察|警視庁|検察|検察庁|金融庁|国税庁|税務署|総務省|厚生労働省|裁判所|大使館|領事館|入国管理局|出入国在留管理庁)"+JG+"{0,60}(事件|犯罪|捜査|逮捕|容疑|関与|マネーロンダリング|資金洗浄|差し押さえ|詐欺グループ|犯人)","(こちら|私は)"+JG+"{0,5}(警察|警視庁|検察|刑事|捜査二課|金融庁)(の|です)"],
  secret:["(本物の人|実在する人|実在の人|人間であること|ロボットではない|ロボットでない)"+JG+"{0,10}確認[^\\n]{0,60}(コード|番号)","(暗証番号|パスワード|認証コード|確認コード|ワンタイムパスワード|セキュリティコード|カード番号|カード情報|口座番号|ログイン情報)"+JG+"{0,15}((教えて|入力して|送って|送信して|伝えて|知らせて|返信して|読み上げて)(ください|下さい|いただ|頂)|お知らせ(くださ|下さ)|ご入力|ご回答|ご返信)"],
  gift:["(ギフトカード|ギフト券|プリペイドカード|iTunesカード|Google ?Playカード|アップルカード|Appleギフトカード)[^\\n]{0,60}(裏の)?(番号|コード)[^\\n]{0,20}(写真|送って|教えて)","(ギフトカード|ギフト券|プリペイドカード|電子マネー|iTunesカード|Google ?Playカード|アップルカード|WebMoney|ウェブマネー|ビットキャッシュ)"+JG+"{0,40}(番号|コード|写真)"+JG+"{0,15}(教えて|送って|知らせて|お知らせ|写真)","(コンビニ)"+JG+"{0,30}(ギフトカード|電子マネー|プリペイド)"+JG+"{0,20}(購入|買って)","(ギフトカード|電子マネー|プリペイドカード)"+JG+"{0,20}(購入して|買って)"+JG+"{0,40}(番号|コード)"],
  crypto:["(ビットコイン|暗号資産|仮想通貨)"+JG+"{0,5}(ATM|ＡＴＭ)","(ビットコイン|暗号資産|仮想通貨|USDT|テザー)"+JG+"{0,30}(で支払|で払|送金して|入金して|購入して|で送)"],
  wire:["(現金|キャッシュカード|通帳)"+JG+"{0,30}(取りに|受け取りに|回収に)(伺|行|来|参)","(レターパック|宅配便|封筒)"+JG+"{0,20}(現金|お金)"+JG+"{0,10}(送って|入れて)","(現金|お金)"+JG+"{0,15}(レターパック|宅配便)で"],
  threat:["(未納|未払い|滞納|延滞)[^\\n]{0,60}(裁判|訴訟|法的(手続|措置)|差し押さえ|差押)","(法的措置|強制執行|差し押さえ|差押え|逮捕状|財産を差し押)","(アカウント|口座|カード|回線|電話番号)"+JG+"{0,15}(停止|凍結|ロック|削除|制限|利用停止)(しました|されました|します|いたします|されます|となります|になります)"],
  delivery:["(お荷物|荷物|配達|配送|お届け)"+JG+"{0,40}(不在のため|不在の為|ご不在|持ち帰|宛先不明|住所(に)?不備|住所が不明|保管中|再配達(の)?手続|再配達手数料|関税)","(不在通知|不在連絡)","再配達"+JG+"{0,20}(こちら|下記|URL|リンク)","(お荷物|荷物|お届け|配送)"+JG+"{0,30}(お支払い|支払い|送料)"+JG+"{0,10}(が確認できて(い)?ません|が未完了|が完了していません|未払い|未納)"],
  toll:["(ETC|ＥＴＣ|高速(道路)?料金|有料道路|通行料金?)"+JG+"{0,30}(未払|未納|無効|停止|延滞)","(未払い?|未納|滞納)の(ETC|ＥＴＣ|通行料金?|高速(道路)?料金|有料道路(の)?料金)"],
  ticket:["(交通違反|反則金|駐車違反)"+JG+"{0,30}(支払|未納|期限)"],
  prize:["(当選|ご当選)[^\\n]{0,80}(受け取|手数料|送料|賞金|振込|口座)","(当選のお知らせ)"+JG+"{0,30}(当選|万円|プレゼント)","抽選で"+JG+"{0,30}(万円|プレゼント|賞品)","(おめでとうございます)"+JG+"{0,40}(当選|賞金|景品|選ばれ)"],
  fee:["(手数料|保証金|送料|税金|関税|登録料|解約料)"+JG+"{0,20}(の支払|を支払|をお?振り?込|を入金|をチャージ|が必要)","(受け取|受取|引き出|出金)"+JG+"{0,15}(には|ために|するには)"+JG+"{0,30}(手数料|税金|保証金|入金|支払)"],
  family:["(母さん|お母さん|おかあさん|かあさん|父さん|お父さん|おとうさん|おばあちゃん|おじいちゃん|ばあちゃん|じいちゃん)[、,！!？?]?\\s*(俺|オレ|おれ|僕|ぼく|わたし|私)(だけど|だよ|です)","(会社のお金|使い込|(書類|カバン|かばん|鞄|小切手)を?(なくし|無くし|失くし|紛失|落と)|示談金|小切手|事故を起こし|痴漢|借金)[^\\n]{0,80}(必要|万円|振り?込|払)"],
  newnum:["(携帯|スマホ|電話)"+JG+"{0,10}(変わった|変えた|なくした|無くした|落とした|壊れた|壊れて|水没)","(新しい番号|番号が変わ)"],
  invest:["(月利|日利|週利|年利)"+JG+"{0,5}[0-9０-９]+","(元本保証|必ず儲か|絶対に儲か|確実に儲か|損はさせない|リスクなし|ノーリスク|高配当保証|必ず利益)","(投資グループ|投資サークル|投資コミュニティ|投資の先生|株の先生)","(投資|暗号資産|仮想通貨|FX)"+JG+"{0,40}(毎日|毎週|毎月|確実に|簡単に)(の)?(利益|儲)","(叔父|おじ|叔母|おば|先生|いとこ)(が|は)"+JG+"{0,5}投資の(専門家|プロ)"],
  job:["(1日|一日|日給|月収|日収)"+JG+"{0,10}[0-9０-９,]+"+JG+"{0,5}(万円|円|ドル|＄)"+JG+"{0,20}(稼|簡単|可能|以上)","(スマホ|在宅|副業)"+JG+"{0,40}(簡単|稼げ|高収入|誰でも)","(いいね|フォロー|レビュー|評価)(を押す|をする|する)だけ"],
  recovery:["(被害金|失ったお金|騙し取られた|だまし取られた|詐欺被害)"+JG+"{0,30}(取り戻|返金|回収)"],
  overpay:["(誤って|間違えて|多く)"+JG+"{0,20}(振り込|送金|入金)[^\\n]{0,60}(返金|返して|振り込んで)"],
  tech:["(ウイルス|ウィルス|マルウェア|トロイの木馬)"+JG+"{0,20}(感染|検出|発見)","(マイクロソフト|Microsoft|ウィンドウズ|Windows|アップル|Apple)"+JG+"{0,10}(サポート|セキュリティ警告|警告)","電源を切ら(ず|ないで)"],
  remote:["(anydesk|teamviewer|ultraviewer|quick ?support)","(遠隔操作|リモート操作|リモートサポート)"+JG+"{0,30}(アプリ|ソフト|インストール|許可)"],
  fraud:["(不正利用|不正アクセス|不審な(ログイン|アクセス|取引)|第三者による(ログイン|アクセス|不正))"],
  notmine:["(お心当たりがない場合|心当たりのない場合|身に覚えのない|ご本人のご利用でない場合)"],
  verify:["(本人確認|ご本人確認|お客様情報の(更新|再登録|確認)|情報の(更新|再登録)|再登録|ログインして(ください|手続き)|ログインし、)","(情報|カード情報|お支払い情報|アカウント情報|登録情報)を?(再確認|更新|再入力)して(ください|下さい)"],
  secrecy:["(誰にも|だれにも|家族にも|家族には|銀行には|銀行にも)"+JG+"{0,10}(言わないで|話さないで|内緒|秘密|相談しないで)"],
  relief:["(給付金|補助金|助成金|支援金)"+JG+"{0,30}(受け取|対象|支給)"],
  romance:["(軍人|医師|医者|エンジニア|兵士)"+JG+"{0,30}(海外|国連|戦地|派遣|石油)","(ビデオ通話|テレビ電話)"+JG+"{0,10}(できません|できない)"],
  utility:["(電気|ガス|水道)(料金)?"+JG+"{0,30}(停止|止め)"+JG+"{0,30}(支払|払)","(料金|未払|未納)"+JG+"{0,40}(停止|止め)","(お支払い|支払い)がない場合"+JG+"{0,30}(停止|止め)"],
  taxref:["(還付|払い戻し|払戻)[^\\n]{0,100}(ATM|ＡＴＭ)","(ATM|ＡＴＭ)"+JG+"{0,30}(還付|払い戻し)"],
  loan:["(融資|ローン)"+JG+"{0,20}(審査通過|承認|可決)"],
  points:["ポイント"+JG+"{0,20}(失効|期限切れ)"],
  qr:["QRコード"+JG+"{0,10}(読み取|スキャン)"],
  boss:["(会議中|打ち合わせ中)[^\\n]{0,60}(買って|購入|ギフトカード)","(買って|購入して|ギフトカード)[^\\n]{0,60}(会議中|打ち合わせ中)"],
  sext:["(デバイス|パソコン|スマホ|カメラ|アカウント)"+JG+"{0,10}(ハッキング|乗っ取)","(恥ずかしい|わいせつな|アダルト)"+JG+"{0,10}(動画|映像|写真)"],
  rental:["(海外にいる|海外在住|海外に住んで)[^\\n]{0,80}(鍵|内見|部屋|敷金|家賃)"],
  pet:["(子犬|子猫)[^\\n]{0,60}(輸送費|送料|ワクチン代|保険料)"],
  onlypay:["(ギフトカード|電子マネー|ビットコイン|暗号資産)(のみ|だけ|でしか)"],
  payroll:["(給与|給料)"+JG+"{0,20}(振込先|口座)"+JG+"{0,15}(変更|更新)"],
  charity:["(寄付|募金)"+JG+"{0,30}(ギフトカード|ビットコイン|暗号資産|電子マネー)"],
  urgent:["(至急|今すぐ|ただちに|直ちに|本日中|今日中|期限切れ|最終通知|最終警告|緊急)","すぐに"+JG+"{0,25}(お電話|ご連絡|お支払い)(ください|下さい)","[0-9０-９]+(時間|分)以内"],
  app:["(LINE|ライン|WhatsApp|テレグラム|Telegram)"+JG+"{0,15}(で連絡|に追加|を追加|で話|に移|でやり取り|に招待|のグループ|グループに)"],
  stranger:["(間違えて送|送り間違|突然のメッセージ失礼|突然のご連絡失礼|宛先を間違え|間違えてしまいました)"],
  generic:["(お客様各位|会員様各位|ご利用者様|お客さま|お客様)"],
  click:["(下記|以下|こちら)(の)?(URL|リンク|ＵＲＬ)?(より|から)","(URL|リンク)を(クリック|タップ)","タップして"],
  call:["(電話|お電話|ご連絡|連絡|問い?合わ?せ|問合せ)"+JG+"{0,20}"+JNUM,JNUM+JG+"{0,10}(まで|へ|に)(お電話|電話|ご連絡|連絡)","(窓口|サポート|担当者?|センター|事務局)"+JG+"{0,5}"+ANUM+JG+"{0,5}(まで|へ|に)(お電話|ご連絡)"],
  taskpay:["(タスク|報酬|出金|引き出)"+JG+"{0,30}(チャージ|入金|保証金)"+JG+"{0,20}(して|が必要|してください)","(出金|引き出)"+JG+"{0,20}(先に|まず)"+JG+"{0,30}(入金|支払|チャージ)","(先に|まず)"+JG+"{0,30}(入金|チャージ)"+JG+"{0,30}(出金|引き出|報酬)"],
  sellerpay:["(先に|前払い|先払い)"+JG+"{0,20}(振り込|送金|支払)"+JG+"{0,40}(発送|送り|お送り)"],
  shopsale:["(閉店|店じまい|在庫一掃)"+JG+"{0,60}"+PCT+"|全品"+JG+"{0,5}"+PCT+"(オフ|OFF|引き)?|(閉店|在庫一掃)"+JG+"{0,40}([1-3])割"],
  buyer:["(提示価格|希望価格|出品価格|販売価格|言い値)(より|以上に?)(多く|高く|上乗せして)"+JG+"{0,5}(払|支払|お支払)","(引っ越し業者|運送業者|配送業者|業者|代理人|知人)(に|が)"+JG+"{0,10}(取りに|引き取りに|受け取りに)(行かせ|来させ|伺わせ|行ってもら|来てもら)"]
 };
 const done = new Set(); // each id's patterns go to the first rule with that id (taskpay has two)
 for (const r of RULES) {
  if (done.has(r.id)) continue; done.add(r.id);
  if (XRE.de[r.id]) r.re.push(...XRE.de[r.id].map(s => XL(fold(s), 'de')));
  if (XRE.ja[r.id]) r.re.push(...XRE.ja[r.id].map(s => XL(s, 'ja')));
 }
 NEGX.de = /(?:^|[^a-z])(nicht|nie|niemals|keine?n?|niemandem|keinesfalls)\s*((sie|ihre?n?|die|den|das|eine?n?|jemandem|uns|mir|ihnen|bitte|diese?n?)\s+)*$/;
 NEGX.ja = /(?!)/;
 XFAM.de = /\b(mama|mami|mutti|papa|papi|vati|oma|omi|opa|opi|tante|onkel)\b/i;
 XFAM.ja = /(母さん|お母さん|おかあさん|かあさん|父さん|お父さん|おとうさん|おばあちゃん|おじいちゃん|ばあちゃん|じいちゃん|ママ|パパ)/;
 XGOV.de = /\b(regierung|polizei|kriminalpolizei|staatsanwaltschaft|gericht|botschaft|konsulat|irs|uscis|einwanderungsbehorde|sozialversicherung|finanzamt|bundeszentralamt)\b/i;
 XGOV.ja = /(政府|警察|警視庁|検察|裁判所|大使館|領事館|入国管理局|税務署|国税庁|市役所|区役所|年金事務所|総務省|厚生労働省)/;
 {const X={'268':['Antigua und Barbuda','アンティグア・バーブーダ'],'284':['Britische Jungferninseln','イギリス領ヴァージン諸島'],'473':['Grenada','グレナダ'],'649':['Turks- und Caicosinseln','タークス・カイコス諸島'],'664':['Montserrat','モントセラト'],'767':['Dominica','ドミニカ国'],'809':['Dominikanische Republik','ドミニカ共和国'],'829':['Dominikanische Republik','ドミニカ共和国'],'849':['Dominikanische Republik','ドミニカ共和国'],'876':['Jamaika','ジャマイカ']};for(const c in X)PLACES[c].push(...X[c]);}
 PLX.de = 12; PLX.ja = 13;
 KINRELF.de = /\b(mama|mami|mutti|papa|papi|vati|oma|omi|opa|opi|sohn|tochter|enkel|enkelin|enkelkind|neffe|nichte|bruder|schwester|cousin|cousine|tante|onkel)\b/i;
 KINRELF.ja = /(母さん|お母さん|おかあさん|父さん|お父さん|おばあちゃん|おじいちゃん|ばあちゃん|じいちゃん|息子|娘|孫)/;
 KINSQR.de = new RegExp(fold('\\b(sag|sagen sie|erzahl|erzahlen sie)\\b[^.!?\\n]{0,15}\\b(niemandem|keinem|mama|papa|der familie|deiner familie)\\b|\\b(bleibt|behalt) (das |es )?(unter uns|geheim)\\b'), 'gi');
 KINSQR.ja = /(誰にも|だれにも|家族にも|家族には)[^。！？!?\n]{0,10}(言わないで|話さないで|内緒|秘密)/g;
 BRANDNAME.de = DEN; BRANDNAME.ja = JAN;
 const STD = {
  met:["\\b(falsche nummer|falsch verbunden|verwahlt)\\b|\\bich habe (ihr|dein) (profil|foto) (gesehen|gefunden)\\b"],
  affection:["\\b(mein schatz|mein liebling|meine liebe|mein lieber|mein engel|meine prinzessin|mein herz|liebling)\\b"],
  moveapp:["\\b(schreib|schreiben sie|melde dich|lass uns|wechseln wir|fug\\w*|installier\\w*|lade)\\b"+SG+"{0,25}\\b(whatsapp|telegram|signal)\\b"],
  noface:["\\b(olplattform|un-mission|uno-mission|militarbasis|im einsatz)\\b|\\b(kann|konnen) (leider )?(keinen|kein) (videoanruf|videochat|video)\\b|\\b(kamera|webcam) (ist )?kaputt\\b"],
  mentor:["\\b(mein onkel|meine tante|mein cousin|meine cousine|mein lehrer|mein mentor)\\b"+SG+"{0,40}\\b(analyst\\w*|trader\\w*|experte|expertin|makler\\w*|berater\\w*)\\b"],
  platform:["\\b(trading|krypto|anlage|investment)[- ]?plattform\\b|\\b(usdt|forex|mt4|mt5)\\b"],
  profits:["\\bich habe\\b"+SG+"{0,25}\\b(verdient|gewonnen|gemacht)\\b"],
  deposit:["\\bfang(e|en sie)? (mit|klein) (einem kleinen betrag|wenig|\\d+)\\b|\\b(zahl|zahlen sie|leg|legen sie|investier|investieren sie) (mehr|noch mehr|nach)\\b|\\bvip\\b"],
  fees:["\\b(abheben|auszahlung|auszahlen)\\b"+SG+"{0,40}\\b(steuer|gebuhr|provision|kaution|einzahlung)\\b","\\bkonto (ist |wurde )?(eingefroren|gesperrt)\\b"],
  money:["\\b(schick|schicken|leih|leihen|ich brauche)\\b"+SG+"{0,40}\\b(flugticket|ticket|zoll|krankenhaus|operation|visum)\\b"],
  secret:["\\b(sag|erzahl|sagen sie|erzahlen sie)\\b"+SG+"{0,20}\\b(niemandem|deiner familie|ihrer familie|deinen kindern|ihren kindern|deiner bank|ihrer bank)\\b"]
 };
 const STJ = {
  met:["(間違えて送|送り間違|突然のメッセージ失礼|プロフィールを見て)"],
  affection:["(ハニー|ダーリン|愛しい人|私の天使|ベイビー|愛してる)"],
  moveapp:["(LINE|ライン|WhatsApp|Telegram|テレグラム)"+JG+"{0,15}(で話|に移|に追加|を追加|を交換|で連絡)"],
  noface:["(石油プラットフォーム|国連|戦地|派遣中|軍の任務)|(ビデオ通話|テレビ電話)"+JG+"{0,10}(できません|できない)|カメラが壊れ"],
  mentor:["(叔父|おじ|叔母|おば|いとこ|先生|師匠)"+JG+"{0,30}(アナリスト|トレーダー|専門家|投資家)"],
  platform:["(投資|取引|トレード|暗号資産|仮想通貨)(アプリ|サイト|プラットフォーム)|(USDT|FX|MT4|MT5)"],
  profits:["(利益|もうけ|儲け)"+JG+"{0,20}(出ました|出した|出てい|万円)"],
  deposit:["(少額|少し)"+JG+"{0,10}(から始め|から試)|(もっと|追加で)"+JG+"{0,10}(入金|投資)|VIP"],
  fees:["(出金|引き出)"+JG+"{0,40}(税金|手数料|保証金|入金)","口座"+JG+"{0,5}(凍結)"],
  money:["(送って|貸して|必要)"+JG+"{0,40}(航空券|関税|入院|手術|ビザ)|(航空券|関税|入院|手術|ビザ)"+JG+"{0,40}(送って|貸して|必要)"],
  secret:["(家族|子ども|子供|銀行)"+JG+"{0,10}(には|にも)?(言わないで|話さないで|内緒)"]
 };
 for (const id of Object.keys(STD)) for (const s of STD[id]) STR.push({id, lg: 'de', s: fold(s), re: null});
 for (const id of Object.keys(STJ)) for (const s of STJ[id]) STR.push({id, lg: 'ja', s, re: null});
 // codeask (r12c's sign: a code is coming to your phone, and you are asked to send or tell it back), read on the text as it is
 R12CCODEX.de = [/\b(ich schicke|ich sende|wir schicken|wir senden|ich habe ihnen|wir haben ihnen|ich habe dir|sie bekommen gleich|sie erhalten gleich|du bekommst gleich)\b[^.!?\n]{0,60}\b(code|sms-code|bestätigungscode|tan)\b/i,
  /\b(schicken|senden|nennen|sagen|geben|lesen|leiten) sie (ihn|ihm|es|den code|diesen code) (mir|uns)\b|\b(schick|sag|gib|nenn|lies) (ihn|es|den code) mir\b|\b(mir|uns) (den|diesen) code (schicken|sagen|nennen|geben|vorlesen|zurückschicken|weiterleiten)\b/giu,
  /\b(nicht|nie|niemals|niemandem|keinem)\b[^.!?\n]{0,25}$/iu, /\b(nicht|nie|niemals)\b/iu];
 R12CCODEX.ja = [/(コード|認証番号|確認番号|確認コード|暗証番号)[^。！？\n]{0,20}(送ります|送信します|届きます|お送りします|送りました|送信しました|送るので|送るから|送信するので|お送りするので)|(お送りする|お送りした|送った|届いた|届く)(コード|認証番号|番号)/u,
  /(その|この|届いた)?(コード|番号|認証番号|数字)[^。！？\n]{0,10}(教えて|送って|転送して|読み上げて|伝えて|送り返して)/gu,
  /(絶対に|決して)[^。！？\n]{0,10}$/u, /(ないで|ません|いけない|厳禁)/u];

}
// ---- end r12d ----
// ---- r12e: fixes for the red team's second batch (behind R12E) ----
// r12e: the texts of the four new signs, in English (R12E_EN) and the other 13 languages (R12E_TR; copied into the sign-text
// index TR only with R12E on). The translations other than English are machine-made and not yet checked by a native speaker.
const R12E_EN = {
 gamescam: {t:'It’s a common trick to steal game accounts', y:'Free Robux, V-Bucks, Nitro or skins, “I reported your account by mistake, message this admin”, and trades that need your password or the code you were texted are all ways to take over game accounts. Games never give things away through outside links, and real staff never ask for your password or message you on Discord. Don’t share your login or codes, and ask a parent or someone you trust.'},
 linkhide: {t:'The link or file name is disguised', y:'Writing a link as “hxxp” or with [.] or (dot), hiding it inside another website’s link, or using hidden characters that turn a file name around (so a program ending in .exe looks like a .pdf) are tricks to get past filters and hide where it really goes. Don’t open it. If you need the site, type its address yourself.'},
 freehost: {t:'The link is a free web page anyone can make', y:'Addresses ending in github.io, web.app, pages.dev, netlify.app and the like are free pages anyone can set up in minutes. Real banks, email providers and companies don’t ask you to sign in or pay there. Use the company’s own app or type its website yourself.'},
 macro: {t:'It asks you to “enable editing” or “enable content” in a file', y:'Those buttons in Word or Excel let a file run hidden code that can install malware or steal passwords. A real invoice or document can be read without them. Don’t click them; check with the sender another way.'}
};
const R12E_TR = {
 es: {
  gamescam: {t:'Es un truco común para robar cuentas de juegos', y:'Robux, V-Bucks, Nitro o skins gratis, “reporté tu cuenta por error, escríbele a este administrador” y los intercambios que piden su contraseña o el código que le llegó por mensaje son formas de quedarse con cuentas de juegos. Los juegos nunca regalan cosas por enlaces de afuera, y el personal real nunca pide su contraseña ni le escribe por Discord. No comparta su usuario ni sus códigos, y pregúntele a un padre o a alguien de confianza.'},
  linkhide: {t:'El enlace o el nombre del archivo está disfrazado', y:'Escribir un enlace como “hxxp” o con [.] o (dot), esconderlo dentro del enlace de otro sitio, o usar caracteres ocultos que dan vuelta el nombre de un archivo (para que un programa .exe parezca un .pdf) son trucos para burlar los filtros y ocultar a dónde va de verdad. No lo abra. Si necesita el sitio, escriba usted mismo su dirección.'},
  freehost: {t:'El enlace es una página web gratis que cualquiera puede crear', y:'Las direcciones que terminan en github.io, web.app, pages.dev, netlify.app y parecidas son páginas gratis que cualquiera arma en minutos. Los bancos, servicios de correo y empresas de verdad no le piden iniciar sesión ni pagar ahí. Use la aplicación de la empresa o escriba usted mismo su sitio web.'},
  macro: {t:'Le pide “habilitar edición” o “habilitar contenido” en un archivo', y:'Esos botones de Word o Excel dejan que un archivo ejecute código oculto que puede instalar programas maliciosos o robar contraseñas. Una factura o un documento real se puede leer sin ellos. No los toque; confirme con el remitente por otra vía.'}
 },
 vi: {
  gamescam: {t:'Đây là mánh khóe thường gặp để chiếm tài khoản game', y:'Robux, V-Bucks, Nitro hay skin miễn phí, “mình lỡ báo cáo tài khoản của bạn, hãy nhắn cho admin này”, và những vụ đổi đồ cần mật khẩu hay mã được nhắn đến điện thoại đều là cách chiếm tài khoản game. Game không bao giờ tặng đồ qua đường link bên ngoài, và nhân viên thật không bao giờ hỏi mật khẩu hay nhắn tin qua Discord. Đừng đưa tên đăng nhập hay mã cho ai, và hãy hỏi cha mẹ hoặc người mình tin.'},
  linkhide: {t:'Đường link hoặc tên tệp bị ngụy trang', y:'Viết đường link thành “hxxp” hoặc có [.] hay (dot), giấu nó trong đường link của trang khác, hoặc dùng ký tự ẩn để đảo ngược tên tệp (để một chương trình .exe trông như tệp .pdf) là mánh để lọt qua bộ lọc và che chỗ nó thật sự dẫn đến. Đừng mở. Nếu cần vào trang đó, hãy tự gõ địa chỉ.'},
  freehost: {t:'Đường link là trang web miễn phí mà ai cũng tạo được', y:'Địa chỉ kết thúc bằng github.io, web.app, pages.dev, netlify.app và tương tự là trang miễn phí ai cũng lập được trong vài phút. Ngân hàng, dịch vụ email và công ty thật không bảo quý vị đăng nhập hay trả tiền ở đó. Hãy dùng ứng dụng của công ty hoặc tự gõ địa chỉ trang web của họ.'},
  macro: {t:'Tin nhắn bảo quý vị bấm “bật chỉnh sửa” hoặc “bật nội dung” trong tệp', y:'Các nút đó trong Word hoặc Excel cho phép tệp chạy mã ẩn có thể cài phần mềm độc hại hoặc lấy cắp mật khẩu. Hóa đơn hay tài liệu thật đọc được mà không cần bấm. Đừng bấm; hãy hỏi lại người gửi bằng cách khác.'}
 },
 zh: {
  gamescam: {t:'这是盗取游戏账号的常见手法', y:'免费的Robux、V-Bucks、Nitro或皮肤，“我不小心举报了你的账号，快去找这个管理员”，以及需要您的密码或手机验证码的交易，都是盗取游戏账号的手段。游戏从不通过外部链接送东西，真正的工作人员也绝不会要您的密码或在Discord上联系您。不要把登录信息或验证码告诉别人，先问问父母或您信任的人。'},
  linkhide: {t:'链接或文件名经过伪装', y:'把链接写成“hxxp”或加上[.]、(dot)，把链接藏在别的网站的链接里，或用隐藏字符把文件名倒过来（让.exe程序看起来像.pdf），都是为了躲过过滤并隐藏真正去向的手法。不要打开。需要访问该网站时，请自己输入网址。'},
  freehost: {t:'链接是任何人都能做的免费网页', y:'以github.io、web.app、pages.dev、netlify.app等结尾的地址是任何人几分钟就能建好的免费网页。真正的银行、邮箱服务和公司不会让您在那里登录或付款。请使用公司自己的应用，或自己输入其官方网址。'},
  macro: {t:'要您在文件里点“启用编辑”或“启用内容”', y:'Word或Excel里的这些按钮会让文件运行隐藏代码，可能安装恶意软件或盗取密码。真正的发票或文件不点这些也能看。不要点；请用别的方式向发件人确认。'}
 },
 tl: {
  gamescam: {t:'Karaniwang paraan ito para nakawin ang mga game account', y:'Libreng Robux, V-Bucks, Nitro o skins, “Na-report ko ang account mo nang hindi sinasadya, i-message mo ang admin na ito”, at mga trade na humihingi ng password o ng code na itinext sa inyo ay mga paraan para maagaw ang game account. Hindi namimigay ang mga laro sa pamamagitan ng link sa labas, at hindi kailanman hihingi ng password ang tunay na staff o magme-message sa Discord. Huwag ibigay ang inyong login o mga code, at magtanong muna sa magulang o taong pinagkakatiwalaan.'},
  linkhide: {t:'Nakatago ang tunay na anyo ng link o ng pangalan ng file', y:'Ang pagsulat ng link bilang “hxxp” o may [.] o (dot), pagtatago nito sa loob ng link ng ibang website, o paggamit ng mga nakatagong character na bumabaligtad sa pangalan ng file (para magmukhang .pdf ang isang .exe na programa) ay mga paraan para malusutan ang mga filter at itago kung saan talaga ito papunta. Huwag itong buksan. Kung kailangan ninyo ang site, i-type ninyo mismo ang address.'},
  freehost: {t:'Ang link ay libreng web page na kahit sino ay puwedeng gumawa', y:'Ang mga address na nagtatapos sa github.io, web.app, pages.dev, netlify.app at mga katulad ay libreng pahina na kahit sino ay makakagawa sa loob ng ilang minuto. Hindi kayo pinapa-sign in o pinagbabayad doon ng mga tunay na bangko, email provider at kompanya. Gamitin ang sariling app ng kompanya o i-type ninyo mismo ang website nila.'},
  macro: {t:'Pinapapindot sa inyo ang “enable editing” o “enable content” sa isang file', y:'Ang mga button na iyon sa Word o Excel ay nagpapatakbo ng nakatagong code na puwedeng mag-install ng malware o magnakaw ng password. Nababasa ang tunay na invoice o dokumento kahit hindi pinipindot ang mga iyon. Huwag pindutin; kumpirmahin sa nagpadala sa ibang paraan.'}
 },
 ko: {
  gamescam: {t:'게임 계정을 훔치는 흔한 수법입니다', y:'무료 로벅스, V-Bucks, 니트로, 스킨, “실수로 네 계정을 신고했어, 이 관리자에게 메시지 보내”, 그리고 비밀번호나 문자로 받은 인증번호가 필요한 거래는 모두 게임 계정을 빼앗는 수법입니다. 게임은 외부 링크로 아이템을 나눠 주지 않고, 진짜 직원은 비밀번호를 묻거나 디스코드로 연락하지 않습니다. 로그인 정보나 인증번호를 알려 주지 말고, 부모님이나 믿을 수 있는 사람에게 먼저 물어보세요.'},
  linkhide: {t:'링크나 파일 이름이 위장되어 있습니다', y:'링크를 “hxxp”로 쓰거나 [.], (dot)을 넣는 것, 다른 사이트의 링크 안에 숨기는 것, 보이지 않는 문자로 파일 이름을 뒤집어 .exe 프로그램을 .pdf처럼 보이게 하는 것은 필터를 피하고 진짜 목적지를 숨기는 수법입니다. 열지 마세요. 그 사이트가 필요하면 주소를 직접 입력하세요.'},
  freehost: {t:'누구나 만들 수 있는 무료 웹페이지 링크입니다', y:'github.io, web.app, pages.dev, netlify.app 등으로 끝나는 주소는 누구나 몇 분 만에 만들 수 있는 무료 페이지입니다. 진짜 은행, 이메일 서비스, 회사는 그런 곳에서 로그인하거나 결제하라고 하지 않습니다. 회사의 공식 앱을 쓰거나 웹사이트 주소를 직접 입력하세요.'},
  macro: {t:'파일에서 “편집 사용”이나 “콘텐츠 사용”을 누르라고 합니다', y:'Word나 Excel의 이 버튼을 누르면 파일 속 숨은 코드가 실행되어 악성 프로그램을 설치하거나 비밀번호를 훔칠 수 있습니다. 진짜 청구서나 문서는 누르지 않아도 읽을 수 있습니다. 누르지 말고, 다른 방법으로 보낸 사람에게 확인하세요.'}
 },
 pt: {
  gamescam: {t:'É um golpe comum para roubar contas de jogos', y:'Robux, V-Bucks, Nitro ou skins de graça, “denunciei sua conta sem querer, fale com este administrador” e trocas que pedem sua senha ou o código que chegou por SMS são formas de tomar contas de jogos. Os jogos nunca dão coisas por links de fora, e a equipe de verdade nunca pede sua senha nem manda mensagem pelo Discord. Não passe seu login nem códigos, e pergunte a um responsável ou a alguém de confiança.'},
  linkhide: {t:'O link ou o nome do arquivo está disfarçado', y:'Escrever um link como “hxxp” ou com [.] ou (dot), escondê-lo dentro do link de outro site, ou usar caracteres ocultos que invertem o nome de um arquivo (para um programa .exe parecer um .pdf) são truques para passar pelos filtros e esconder para onde ele vai de verdade. Não abra. Se precisar do site, digite o endereço você mesmo.'},
  freehost: {t:'O link é uma página gratuita que qualquer pessoa pode criar', y:'Endereços terminados em github.io, web.app, pages.dev, netlify.app e parecidos são páginas gratuitas que qualquer pessoa monta em minutos. Bancos, serviços de e-mail e empresas de verdade não pedem para você entrar na conta ou pagar ali. Use o aplicativo da empresa ou digite o site dela você mesmo.'},
  macro: {t:'Pede que você clique em “habilitar edição” ou “habilitar conteúdo” num arquivo', y:'Esses botões do Word ou do Excel deixam o arquivo rodar um código escondido que pode instalar vírus ou roubar senhas. Uma fatura ou documento de verdade pode ser lido sem eles. Não clique; confirme com o remetente de outro jeito.'}
 },
 ru: {
  gamescam: {t:'Это частая уловка, чтобы украсть игровой аккаунт', y:'Бесплатные робуксы, V-Bucks, Nitro или скины, «я случайно пожаловался на твой аккаунт, напиши этому админу» и обмены, для которых нужен ваш пароль или код из SMS, — всё это способы украсть игровой аккаунт. Игры никогда не раздают ничего по сторонним ссылкам, а настоящие сотрудники не спрашивают пароль и не пишут в Discord. Не сообщайте логин и коды и сначала спросите родителей или того, кому доверяете.'},
  linkhide: {t:'Ссылка или имя файла замаскированы', y:'Запись ссылки как «hxxp» или с [.] либо (dot), ссылка, спрятанная внутри ссылки другого сайта, или скрытые символы, переворачивающие имя файла (чтобы программа .exe выглядела как .pdf), — это уловки, чтобы обойти фильтры и скрыть, куда ссылка ведёт на самом деле. Не открывайте её. Если сайт нужен, наберите его адрес сами.'},
  freehost: {t:'Ссылка ведёт на бесплатную страницу, которую может сделать кто угодно', y:'Адреса, оканчивающиеся на github.io, web.app, pages.dev, netlify.app и подобные, — это бесплатные страницы, которые кто угодно создаёт за минуты. Настоящие банки, почтовые сервисы и компании не просят входить в аккаунт или платить там. Пользуйтесь приложением компании или наберите адрес её сайта сами.'},
  macro: {t:'Вас просят нажать «Разрешить редактирование» или «Включить содержимое» в файле', y:'Эти кнопки в Word или Excel позволяют файлу запустить скрытый код, который может установить вредоносную программу или украсть пароли. Настоящий счёт или документ читается и без них. Не нажимайте; проверьте у отправителя другим способом.'}
 },
 ar: {
  gamescam: {t:'هذه حيلة شائعة لسرقة حسابات الألعاب', y:'روبوكس أو في-باكس أو نيترو أو أشكال مجانية، و«أبلغت عن حسابك بالخطأ، راسل هذا المشرف»، والمبادلات التي تحتاج كلمة مرورك أو الرمز الذي وصلك برسالة، كلها طرق للاستيلاء على حسابات الألعاب. الألعاب لا تعطي شيئاً عبر روابط خارجية، والموظفون الحقيقيون لا يطلبون كلمة المرور ولا يراسلونك على ديسكورد. لا تعطِ أحداً بيانات الدخول أو الرموز، واسأل أحد والديك أو شخصاً تثق به.'},
  linkhide: {t:'الرابط أو اسم الملف مموّه', y:'كتابة الرابط بشكل «hxxp» أو مع [.] أو (dot)، أو إخفاؤه داخل رابط موقع آخر، أو استخدام رموز خفية تقلب اسم الملف (ليبدو برنامج .exe وكأنه ملف .pdf)، كلها حيل لتجاوز المرشحات وإخفاء وجهته الحقيقية. لا تفتحه. إن احتجت الموقع فاكتب عنوانه بنفسك.'},
  freehost: {t:'الرابط صفحة ويب مجانية يستطيع أي شخص إنشاءها', y:'العناوين التي تنتهي بـ github.io أو web.app أو pages.dev أو netlify.app وما يشبهها صفحات مجانية يستطيع أي شخص إنشاءها في دقائق. البنوك وخدمات البريد والشركات الحقيقية لا تطلب منك تسجيل الدخول أو الدفع هناك. استخدم تطبيق الشركة نفسها أو اكتب عنوان موقعها بنفسك.'},
  macro: {t:'يطلب منك الضغط على «تمكين التحرير» أو «تمكين المحتوى» في ملف', y:'هذه الأزرار في وورد أو إكسل تسمح للملف بتشغيل شيفرة مخفية قد تثبّت برامج ضارة أو تسرق كلمات المرور. الفاتورة أو المستند الحقيقي يمكن قراءته بدونها. لا تضغط عليها؛ تأكد من المرسل بطريقة أخرى.'}
 },
 ht: {
  gamescam: {t:'Se yon ke trik pou vòlè kont jwèt', y:'Robux, V-Bucks, Nitro oswa skin gratis, “mwen te rapòte kont ou pa erè, ekri admin sa a”, ak echanj ki mande modpas ou oswa kòd yo te voye ba ou pa tèks, se tout fason pou pran kont jwèt. Jwèt yo pa janm bay anyen atravè lyen deyò, e vrè anplwaye pa janm mande modpas ou ni ekri w sou Discord. Pa bay login ou ni kòd ou, epi mande yon paran oswa yon moun ou fè konfyans.'},
  linkhide: {t:'Lyen an oswa non dosye a degize', y:'Ekri yon lyen tankou “hxxp” oswa ak [.] oswa (dot), kache l anndan lyen yon lòt sit, oswa sèvi ak karaktè kache ki vire non yon dosye (pou yon pwogram .exe sanble yon .pdf) se trik pou pase anba filt yo epi kache kote li ale tout bon. Pa louvri l. Si ou bezwen sit la, tape adrès li ou menm.'},
  freehost: {t:'Lyen an se yon paj entènèt gratis nenpòt moun ka fè', y:'Adrès ki fini ak github.io, web.app, pages.dev, netlify.app ak lòt ki sanble se paj gratis nenpòt moun ka monte nan kèk minit. Vrè bank, sèvis imèl ak konpayi pa mande w konekte oswa peye la. Sèvi ak aplikasyon konpayi an oswa tape sit li ou menm.'},
  macro: {t:'Li mande w peze “enable editing” oswa “enable content” nan yon dosye', y:'Bouton sa yo nan Word oswa Excel kite yon dosye kouri kòd kache ki ka enstale viris oswa vòlè modpas. Yon vrè fakti oswa dokiman ka li san yo. Pa peze yo; verifye ak moun ki voye l la yon lòt jan.'}
 },
 hi: {
  gamescam: {t:'यह गेम अकाउंट चुराने की आम चाल है', y:'मुफ़्त Robux, V-Bucks, Nitro या स्किन, “मैंने गलती से तुम्हारा अकाउंट रिपोर्ट कर दिया, इस एडमिन को मैसेज करो”, और ऐसे ट्रेड जिनमें आपका पासवर्ड या मैसेज से आया कोड चाहिए, ये सब गेम अकाउंट हड़पने के तरीके हैं। गेम बाहर के लिंक से कुछ नहीं देते, और असली स्टाफ़ कभी पासवर्ड नहीं माँगता और न ही Discord पर मैसेज करता है। अपना लॉगिन या कोड किसी को न दें, और पहले माता-पिता या किसी भरोसेमंद व्यक्ति से पूछें।'},
  linkhide: {t:'लिंक या फ़ाइल का नाम छिपाया गया है', y:'लिंक को “hxxp” या [.] या (dot) के साथ लिखना, उसे किसी दूसरी वेबसाइट के लिंक के अंदर छिपाना, या छिपे अक्षरों से फ़ाइल का नाम उलटना (ताकि .exe प्रोग्राम .pdf जैसा दिखे) फ़िल्टर से बचने और असली जगह छिपाने की चालें हैं। इसे न खोलें। अगर साइट चाहिए तो उसका पता खुद टाइप करें।'},
  freehost: {t:'लिंक एक मुफ़्त वेब पेज है जिसे कोई भी बना सकता है', y:'github.io, web.app, pages.dev, netlify.app जैसे अंत वाले पते मुफ़्त पेज हैं जिन्हें कोई भी कुछ मिनटों में बना सकता है। असली बैंक, ईमेल सेवाएँ और कंपनियाँ वहाँ साइन इन करने या भुगतान करने को नहीं कहतीं। कंपनी का अपना ऐप इस्तेमाल करें या उसकी वेबसाइट खुद टाइप करें।'},
  macro: {t:'किसी फ़ाइल में “एडिटिंग चालू करें” या “कंटेंट चालू करें” दबाने को कहता है', y:'Word या Excel के ये बटन फ़ाइल को छिपा कोड चलाने देते हैं जो मैलवेयर डाल सकता है या पासवर्ड चुरा सकता है। असली बिल या दस्तावेज़ इनके बिना भी पढ़ा जा सकता है। इन्हें न दबाएँ; भेजने वाले से किसी और तरीके से पूछें।'}
 },
 fr: {
  gamescam: {t:'C’est une ruse courante pour voler des comptes de jeu', y:'Des Robux, V-Bucks, Nitro ou skins gratuits, « j’ai signalé ton compte par erreur, écris à cet admin », et des échanges qui demandent votre mot de passe ou le code reçu par SMS sont autant de moyens de voler des comptes de jeu. Les jeux ne donnent jamais rien par des liens extérieurs, et le vrai personnel ne demande jamais votre mot de passe et ne vous écrit pas sur Discord. Ne donnez ni identifiants ni codes, et demandez à un parent ou à quelqu’un de confiance.'},
  linkhide: {t:'Le lien ou le nom du fichier est déguisé', y:'Écrire un lien en « hxxp » ou avec [.] ou (dot), le cacher dans le lien d’un autre site, ou utiliser des caractères invisibles qui retournent le nom d’un fichier (pour qu’un programme .exe ressemble à un .pdf) sont des ruses pour passer les filtres et cacher où il mène vraiment. Ne l’ouvrez pas. Si vous avez besoin du site, tapez vous-même son adresse.'},
  freehost: {t:'Le lien mène à une page web gratuite que n’importe qui peut créer', y:'Les adresses qui finissent par github.io, web.app, pages.dev, netlify.app et autres sont des pages gratuites que n’importe qui crée en quelques minutes. Les vraies banques, messageries et entreprises ne vous demandent pas de vous connecter ou de payer là. Utilisez l’application de l’entreprise ou tapez vous-même l’adresse de son site.'},
  macro: {t:'On vous demande d’« activer la modification » ou d’« activer le contenu » dans un fichier', y:'Ces boutons de Word ou d’Excel permettent à un fichier de lancer du code caché qui peut installer un logiciel malveillant ou voler des mots de passe. Une vraie facture ou un vrai document se lit sans eux. N’y touchez pas ; vérifiez auprès de l’expéditeur par un autre moyen.'}
 },
 de: {
  gamescam: {t:'Das ist ein häufiger Trick, um Spielkonten zu stehlen', y:'Gratis-Robux, V-Bucks, Nitro oder Skins, „ich habe dein Konto aus Versehen gemeldet, schreib diesem Admin“ und Tauschgeschäfte, für die dein Passwort oder der per SMS geschickte Code nötig ist, sind alles Wege, Spielkonten zu übernehmen. Spiele verschenken nie etwas über fremde Links, und echte Mitarbeiter fragen nie nach deinem Passwort und schreiben dir nicht auf Discord. Gib Login und Codes nicht weiter und frag zuerst deine Eltern oder jemanden, dem du vertraust.'},
  linkhide: {t:'Der Link oder Dateiname ist getarnt', y:'Einen Link als „hxxp“ oder mit [.] oder (dot) zu schreiben, ihn im Link einer anderen Website zu verstecken oder versteckte Zeichen zu nutzen, die einen Dateinamen umdrehen (damit ein .exe-Programm wie eine .pdf aussieht), sind Tricks, um Filter zu umgehen und das wahre Ziel zu verbergen. Öffnen Sie ihn nicht. Wenn Sie die Seite brauchen, tippen Sie die Adresse selbst ein.'},
  freehost: {t:'Der Link führt zu einer kostenlosen Seite, die jeder erstellen kann', y:'Adressen, die auf github.io, web.app, pages.dev, netlify.app und Ähnliches enden, sind kostenlose Seiten, die jeder in Minuten einrichten kann. Echte Banken, E-Mail-Anbieter und Firmen lassen Sie dort weder anmelden noch bezahlen. Nutzen Sie die App der Firma oder tippen Sie ihre Website selbst ein.'},
  macro: {t:'Sie sollen in einer Datei „Bearbeitung aktivieren“ oder „Inhalt aktivieren“ anklicken', y:'Diese Schaltflächen in Word oder Excel lassen eine Datei versteckten Code ausführen, der Schadsoftware installieren oder Passwörter stehlen kann. Eine echte Rechnung oder ein echtes Dokument lässt sich auch ohne sie lesen. Klicken Sie nicht darauf; fragen Sie den Absender auf anderem Weg.'}
 },
 ja: {
  gamescam: {t:'ゲームのアカウントを盗むよくある手口です', y:'無料のロバックス、V-Bucks、Nitro、スキン、「間違えて君のアカウントを通報しちゃった、この管理者に連絡して」、パスワードやSMSで届いたコードが必要な交換は、どれもゲームのアカウントを乗っ取る手口です。ゲームが外部のリンクで何かを配ることはなく、本物のスタッフがパスワードを聞いたりDiscordで連絡したりすることもありません。ログイン情報やコードは誰にも教えず、まず保護者や信頼できる人に相談しましょう。'},
  linkhide: {t:'リンクやファイル名が偽装されています', y:'リンクを「hxxp」と書いたり[.]や(dot)を入れたりすること、別のサイトのリンクの中に隠すこと、見えない文字でファイル名を逆さにすること（.exeのプログラムを.pdfに見せる）は、フィルターをすり抜けて本当の行き先を隠す手口です。開かないでください。そのサイトが必要なら、アドレスを自分で入力してください。'},
  freehost: {t:'リンク先は誰でも作れる無料のウェブページです', y:'github.io、web.app、pages.dev、netlify.appなどで終わるアドレスは、誰でも数分で作れる無料のページです。本物の銀行、メールサービス、会社がそこでログインや支払いを求めることはありません。会社の公式アプリを使うか、ウェブサイトのアドレスを自分で入力してください。'},
  macro: {t:'ファイルの「編集を有効にする」や「コンテンツの有効化」を押すよう求めています', y:'WordやExcelのこれらのボタンを押すと、ファイルに隠されたプログラムが動き、ウイルスを入れたりパスワードを盗んだりすることがあります。本物の請求書や書類は押さなくても読めます。押さずに、別の方法で送り主に確認してください。'}
 }
};
// r12e: the rules. Four new signs (gamescam, linkhide, freehost, macro; their texts are R12E_EN above and R12E_TR) and more
// ways of saying signs that were already there. Every pattern below is used only with R12E on; every gap is bounded.
// More patterns for signs that were already there, run like the other sign rules (English on the text; Portuguese,
// French and Haitian Creole on the folded copy; Vietnamese on its folded copy).
if (R12E) {
 const P = (id, list) => { const r = RULES.find(x => x.id === id); if (!r) throw new Error('r12e: no rule ' + id); r.re.push(...list); };
 // a number written with dots or commas inside it (500.000đ) is not the end of a sentence
 const GN = '(?:[^.!?\\n]|(?<=\\d)[.,](?=\\d))';
 // new number: the slang forms of "this is my new phone, who is this?"
 P('newnum', [R("\\bnew (phone|cell|number|#)[,.!]? (who (dis|this|is this)|lol|lmao|haha|it'?s me)\\b|\\b(hey |hi |yo )?(it'?s|its) me\\b[^.!?\\n]{0,12}\\bnew (phone|cell|number)\\b")]);
 // gift cards without the words: store or prepaid cards bought, with the back scratched or photographed, or the numbers sent
 P('gift', [R("\\b(buy|purchase|pick up|get|grab)\\b[^.!?\\n]{0,40}\\b(prepaid|store|apple|itunes|google play|steam|ebay|amazon|target|walmart|best buy|sephora|vanilla|razer|xbox|playstation|psn|nintendo)\\b[^.!?\\n]{0,20}\\bcards?\\b(?=[^\\n]{0,160}\\b(scratch\\w*|(photos?|pictures?|pics?|snapshots?) of (the )?(back|cards?|codes?|numbers?)|(text|send|email)( me| us)? (the |a )?(photos?|pictures?|pics?|codes?|numbers?|pins?)))")]);
 // a landlord abroad (French): sends the keys by post, or is abroad and talks about the deposit, keys or a visit
 P('rental', [XL(fold("\\b(je suis|je me trouve|je vis|j'habite|je travaille|nous sommes|nous vivons) (actuellement |en ce moment |presentement |malheureusement )?(a l'etranger|hors du pays|en mission a l'etranger)\\b[^\\n]{0,120}\\b(cles|caution|depot|visite|visiter|appartement|logement|loyer|virement)\\b|\\b(je vous|je t')(envoie|enverrai|expedie|expedierai|ferai parvenir) les cles\\b|\\bles cles par (la )?poste\\b"), 'fr')]);
 // a seller who takes only Pix, paid in advance (Portuguese)
 P('sellerpay', [XL("\\b(so|somente|apenas|unicamente) (aceito|recebo|aceitamos|recebemos|trabalho com|trabalhamos com) pix\\b[^\\n]{0,80}\\b(adiantad\\w*|antecipad\\w*|antes( do envio| de enviar)?|depois do pagamento|apos o pagamento)|\\bpix (adiantado|antecipado)\\b", 'pt')]);
 // a task that must be topped up to be unlocked (Vietnamese: amounts written 500.000đ)
 P('taskpay', [XL("\\bnap (them )?(tien )?" + GN + "{0,40}\\bde (mo khoa|rut|hoan thanh|lam (tiep )?nhiem vu|nhan (lai|hoa hong|tien))", 'vi'),
  // money held until a tax or fee is paid
  R("\\b(withdraw\\w*|funds|balance|earnings|profits?|account|wallet|payouts?)\\b[^.!?\\n]{0,30}\\b(are|is|has been|have been|will be|remain|remains|stay|stays)( currently| temporarily)? (frozen|locked|on hold|blocked|suspended|restricted)\\b[^.!?\\n]{0,15}\\buntil\\b[^.!?\\n]{0,60}\\b(tax|taxes|fee|fees|deposit)\\b|\\b(deposit|pay|send|transfer)\\b[^.!?\\n]{0,40}\\bto (unlock|unfreeze|release|withdraw) (your |the )?(funds|balance|earnings|profits?|withdrawals?|money|wallet)\\b")]);
 // Haitian Creole: a home job paid by the day, and a fee to sign up or train
 P('job', [XL(fold("\\btravay\\b[^.!?\\n]{0,15}\\blakay (ou|w)\\b[^\\n]{0,60}(dola|\\$)|(\\$ ?\\d+|\\d+ ?dola)\\b[^.!?\\n]{0,5} (pa|chak) jou\\b"), 'ht')]);
 P('fee', [XL(fold("\\b(peye|voye)\\b[^.!?\\n]{0,30}\\bpou (enskripsyon|fòmasyon|fomasyon|enskri|materyèl|materyel|ekipman|kòmanse|komanse|aplikasyon)\\b"), 'ht')]);
}
const R12EP2PVERB = /\b(cash ?app|zelle|venmo)( me| us)( (like|about|around|just))? \$?\d/gi;
// more Portuguese-only words for turning Portuguese on (xlangs counts them with PTW's)
const R12EPTW = /\b(ainda|pelos|pelas|pois|depois|pagamento|pagamentos|correios|enviarei|aceito|adiantado|antecipado|boleto|endereco|valeu)\b/gi;
// the new signs and signs made of several parts (called from check() after r12c's)
const R12EFREEHOST = ['github.io','gitlab.io','web.app','firebaseapp.com','pages.dev','workers.dev','r2.dev','netlify.app','vercel.app','glitch.me','herokuapp.com','onrender.com','repl.co','replit.app','replit.dev','weebly.com','weeblysite.com','wixsite.com','wixstudio.io','blogspot.com','000webhostapp.com','ngrok.io','ngrok-free.app','ngrok.app','square.site','godaddysites.com','webflow.io','framer.app','framer.website','carrd.co','notion.site','surge.sh','azurewebsites.net','appspot.com','ipfs.io','dweb.link','typedream.app','mystrikingly.com','jimdosite.com','yolasite.com','start.page','canva.site','my.canva.site','webcindario.com','firebasestorage.app','backblazeb2.com','sites.google.com','storage.googleapis.com','firebasestorage.googleapis.com','blob.core.windows.net','s3.amazonaws.com','pages.github.com','bitbucket.io','neocities.org','tiiny.site','fly.dev','deno.dev','railway.app','cloudfront.net'];
// the companies that run those platforms: naming them is not naming another company
const R12EFHOWN = /^(github|google|cloudflare|netlify|vercel|wix|weebly|square|godaddy|firebase|heroku|replit|notion|canva)$/i;
const R12EGAME = /\b(roblox|robux|fortnite|v-?bucks|vbucks|epic games?|steam|discord|nitro|minecraft|minecoins?|valorant|xbox|psn|playstation|nintendo|free ?fire|pubg|call of duty|genshin|skins?|inventory|obby|adopt me|blox fruits|brawl stars|clash (of clans|royale))\b/i;
const R12EGCUR = /\b(robux|v-?bucks|vbucks|minecoins?|discord nitro|nitro (gift|classic|boost|codes?|for free|free)|free nitro|(cs ?2?|csgo|cs:go|fortnite|valorant|free ?fire|roblox|knife) skins?|(free ?fire|ff) (diamonds?|diamantes?)|diamantes? (de|do) free ?fire|pubg uc|uc (pubg|gratis|free)|roblox (items|limiteds?|pets)|adopt me pets?)\b/i;
const R12EFREE = /\b(free|freebies?|gratis|gratuit\w*|gratuito\w*|mien phi|kostenlos\w*|umsonst|giveaways?|giving away|give ?away|generators?|gen|claim|unlimited|hack|glitch|double (your|ur)|event|drop|promo|reward|rewards|regal\w*|offert\w*|cadeau\w*|tang)\b|無料|免费|免費|タダ|プレゼント/i;
const R12EGAMEOK = ['roblox.com','epicgames.com','fortnite.com','discord.com','discord.gift','discord.gg','discordapp.com','steampowered.com','steamcommunity.com','xbox.com','microsoft.com','playstation.com','minecraft.net','nintendo.com','apple.com','google.com','youtube.com','youtu.be','ea.com','riotgames.com','playvalorant.com','supercell.com','garena.com','pubg.com','twitch.tv'];
const R12ECRED = /\b(need|send|give|tell|dm|text|share|gimme|type|enter|put|log ?in with|sign ?in with)\b[^.!?\n]{0,25}\b(your|ur|yo|you'?re) (\w+ )?(login|log-?in( info| details)?|password|passwd|pass|pw|username and pass\w*|user(name)? (and|&|n) pass\w*|account (info|details|login|password)|email and pass\w*|credentials)\b/i;
const R12ECODEX = /\b(the |that |those )?(code|codes|pin|numbers)\b[^.!?\n]{0,20}\b(they|it|steam|roblox|epic|discord|google|apple|microsoft|the (game|app|site)) (text|send|sent|texted|email|emailed)s? (to )?(you|u|ur phone)\b|\b(code|codes) (you|u) (get|got|receive|received)\b/i;
const R12EREPORT = /\b(accident(al)?ly|accidently|by accident|on accident|by mistake|mistakenly|accidently)\b[^.!?\n]{0,30}\breport(ed)?\b|\breport(ed)?\b[^.!?\n]{0,30}\b(by (accident|mistake)|on accident|accident(al)?ly)\b/i;
const R12ESTAFF = /\b(admin|administrator|staff|moderator|mod|support( team| agent)?|employee|agent|team member|official)\b/i;
const R12EVIDOK = ['youtube.com','youtu.be','tiktok.com','instagram.com','facebook.com','fb.watch','snapchat.com','x.com','twitter.com','vimeo.com','reddit.com','google.com','icloud.com','apple.com','dropbox.com','imgur.com','twitch.tv','streamable.com','gfycat.com','giphy.com','tenor.com','threads.net','whatsapp.com','spotify.com'];
const R12EISYOU = /\b(is (this|that|it) (really )?(you|u)\b[^.!?\n]{0,40}\b(video|vid|clip|photo|pic|picture|footage)|(are|r) (you|u) (in )?(this|the|that) (video|vid|clip|photo|pic|picture)|(video|vid|clip|photo|pic|picture)s? of (you|u)\b[^.!?\n]{0,40}\b(going around|everyone|shared|sharing|posted|leaked|viral|online|everywhere))\b|\b(eres tu|es usted|e voce|eh voce|c'est (toi|vous)|bist du das|sind sie das)\b[^.!?\n]{0,30}\b(video|foto|photo|clip)\b/i;
const R12ECOPY = /\b(copyright|intellectual property|trademark|community (standards|guidelines)|terms of (service|use)|our polic(y|ies)|content polic(y|ies)) (infringement|violation|violations|complaint|strike|claim|breach)s?\b|\bviolat\w* (our |the )?(community (standards|guidelines)|copyright|terms( of (service|use))?|polic(y|ies))\b|\b(reported|flagged) for (copyright|impersonation|infringement|violating)\b/i;
const R12EGONE = /\b(deleted|disabled|removed|suspended|terminated|banned|unpublished|deactivated|restricted|taken down|shut down|closed)\b/i;
const R12EAPPEAL = /\b(appeal|dispute|verify|confirm|review|submit|form|mistake|error|counter[- ]?notice)\b/i;
const R12ESOCOK = ['facebook.com','fb.com','meta.com','instagram.com','youtube.com','google.com','tiktok.com','x.com','twitter.com','threads.net','whatsapp.com','snapchat.com','linkedin.com','pinterest.com','reddit.com','twitch.tv','discord.com','help.instagram.com','facebookmail.com','metastatus.com'];
const R12EWARN = /\b(iocs?|indicators? of compromise|threat intel\w*|defang\w*|block ?list\w*|deny ?list\w*|sinkhol\w*)\b|\b(phishing|malicious|malware|scam|fraudulent|spoofed)[\s-](links?|urls?|domains?|sites?|websites?|addresses|campaigns?|emails?|pages?|senders?)\b|\bphishing-?(domain|link|seite|mail)\w*/i;
const R12EHXXP = /\bhxxps?(?::\/\/|\[:\]\/\/|\[:\/\/\]|\[:\/\/)/gi;
const R12EDEF = /(?<![@\w.\[(])[a-z0-9][a-z0-9-]{0,62}(?:(?:\[\.\]|\(\.\)|\{\.\}|\[dot\]|\(dot\)|\{dot\}| \[dot\] | \(dot\) |\.)[a-z0-9-]{1,63}){0,4}(?:\[\.\]|\(\.\)|\{\.\}|\[dot\]|\(dot\)|\{dot\}| \[dot\] | \(dot\) )[a-z]{2,12}\b/gi;
const R12EWRAP = /\bhttps?:\/\/(?:www\.)?(?:google\.[a-z.]{2,6}\/url\?(?:[^\s"'<>]*?&)?(?:q|url)=|l\.facebook\.com\/l\.php\?u=|l\.instagram\.com\/\?u=|(?:www\.)?youtube\.com\/redirect\?(?:[^\s"'<>]*?&)?q=|(?:www\.)?bing\.com\/ck\/a\?(?:[^\s"'<>]*?&)?u=|t\.umblr\.com\/redirect\?z=|out\.reddit\.com\/[^\s?]*\?url=|(?:www\.)?linkedin\.com\/redir\/redirect\?url=|slack-redir\.net\/link\?url=|href\.li\/\?)(?=https?(?::|%3a))/gi;
const R12EBIDI = /([A-Za-z0-9._\/-])[‪-‮⁦-⁩](\S+)/g;
const R12EEXE = /\.(exe|scr|bat|cmd|com|js|jse|vbs|vbe|msi|jar|lnk|hta|ps1|apk|iso|wsf|pif|cpl)\b|^(exe|rcs|tab|dmc|moc|sj|sbv|ism|raj|knl|ath|1sp|kpa|osi|fsw|fip|lpc)\./i;
const R12EMACRO = /\benabl(e|ing) (the )?(editing|content|macros?|active ?content)\b/i;
const R12EMACROTO = /\bto (view|see|read|open|access|display|unlock|decrypt|load|show|reveal|preview)\b/i;
const R12EFILE = /\b(attach\w*|document|file|invoice|doc|docx|xls|xlsx|xlsm|docm|word|excel|pdf|statement|remittance|spreadsheet|protected view)\b/i;
const R12EACCT = /\b(sign[- ]?in|log[- ]?in|login|password|verify|verification|confirm (your|the)|account|mailbox|storage|quota|payment|billing|invoice|wallet|unlock|suspend\w*|restore|reactivat\w*|security|refund|claim|delivery|package|parcel|seed phrase|recovery phrase|contrasena|senha|mot de passe|passwort|anmelden|iniciar sesion|cuenta|compte|konto|conta|tai khoan|mat khau|dang nhap)\b/gi;
const R12EWORK = /\b(sign|log) ?in (with|using) your (work|company|corporate|office|microsoft|outlook|office ?365|m365|school|business|employee|staff|organization(al)?|email|e-mail|network|domain|sso|okta|google workspace)( 365)? (account|email|e-mail|credentials|login|password|id|username|address)\b/i;
const R12EGAP = '(?:[^.!?\\n]|(?<=\\d)[.,](?=\\d)|(?<=\\b[A-Z])\\.(?= ))';
const R12EPEND = new RegExp('\\b(zelle|venmo|cash ?app|paypal|wire|transfer|payment|transaction|charge|withdrawal|purchase|order|debit)\\b' + R12EGAP + '{0,60}\\b(is |was |has been |are )?(pending|scheduled|processing|being processed|initiated|on hold|awaiting|queued|about to be (sent|processed))\\b|\\b(pago|transferencia|cargo|retiro|compra)\\b' + R12EGAP + '{0,60}\\b(pendiente|programad[oa]|en proceso|procesando)\\b', 'i');
const R12ENOTYOU = /\b(if (you|this) (did ?n'?t|did not|do not|don'?t|wasn'?t|was not|were not|weren'?t|have not|haven'?t)\b[^.!?\n]{0,30}\b(request|authori[sz]e|make|initiate|send|recogni[sz]e|you|approve)|not you\?|wasn'?t you|unauthori[sz]ed)|\bsi (usted )?no (lo |la )?(autorizo|reconoce|realizo|solicito|hizo|fue usted)/i;
const R12ECALLTO = /\b(call|text|contact|dial|reach|llame|llamenos|comuniquese)( (us|our [a-z]+( team| department)?|nosotros))?( now| immediately| right away| asap| today| ahora| inmediatamente| de inmediato)?( at| on| al)? (\+?1[ -.]?)?\(?\d{3}\)?[ -.]?\d{3}[ -.]?\d{4}\b/i;
const R12ECANCEL = /\b(cancel\w*|stop|reverse|block|dispute|decline|anular|detener|bloquear)\b/i;
const R12EPHONE = /(\+?1[ -.]?)?\(?\b\d{3}\)?[ -.]\d{3}[ -.]\d{4}\b|\b1[ -]?8\d\d[ -]?\d{3}[ -]?\d{4}\b/;
const R12EOFF = /\b(pay|send|zelle|venmo|cash ?app|wire|paypal|transfer)\b[^.!?\n]{0,20}\b(me |us )?directly\b|\b(outside|off|instead of (going )?(through|on|via|using)|rather than (through|on|via)|not (through|on|via)|bypass) (of )?(the )?(app|site|website|platform|airbnb|vrbo|booking(\.com)?|marketplace|listing( site)?|ebay|stubhub|ticketmaster|seatgeek|facebook)\b/i;
const R12EFEES = /\b(avoid|skip|save( you| us)?( on)?|no|without( the)?|cut out( the)?|dodge|get around) (the |their |big |high |any |those |extra )?(\w+ )?(service |booking |platform |listing |site |app |middleman |processing )?(fees?|commissions?|charges?|cut)\b|\b(the |their )?(site|app|platform|listing site|listing|airbnb|vrbo|stubhub)\b[^.!?\n]{0,20}\b(charges?|takes?) (big |high |huge |a lot of |crazy |extra )?(fees?|commissions?|a cut)\b/i;
const R12ESALE = /\b(listing|booking|rental|reservation|stay|condo|house|cabin|cottage|villa|apartment|week|weekend|nights?|tickets?|deposit|seats?|item|price)\b/i;
const R12EP2PAPP = /\b(zelle|cash ?app|venmo|wire transfer|wire|western union|moneygram|paypal friends|friends (and|&) family|gcash|pix|bizum|interac|apple cash|chime)\b/i;
const R12ETICKET = /\b(tickets?|seats?|face value|floor seats|front row|concert|show|game passes?)\b/i;
const R12EFIRST = /\b(after|once) (i (get|receive|see)|you (pay|send)|(the )?payment)\b|\b(before|then) i (send|ship|transfer|mail|deliver)\b|\btransfer (them|the tickets) (to you )?(right )?(after|once)\b/i;
const R12EONLYP = /\b(must|need to|needs to|has to|have to|can only|will only|should only|may only|is only|are only|only) be (paid|sent|made|submitted|remitted)\b[^.!?\n]{0,60}\b(zelle|cash ?app|venmo|apple cash|gift ?cards?|bitcoin|crypto\w*|western union|moneygram)\b/i;
const R12ENOMORE = /\b(checks?|cheques?|cards?|credit cards?|debit cards?|cash|other (payment )?methods?|the (portal|website))\b[^.!?\n]{0,20}\b(will )?(no longer|not) (be )?accept(ed|ing)?\b|\b(no longer|not|won'?t|will not) accept(ing|ed)? (checks?|cheques?|cards?|credit cards?|cash)\b/i;
const R12EDUE = /\b(collections?|late (fee|fees|charge|penalty)|penalt(y|ies)|this week|today|tonight|by (friday|monday|tuesday|wednesday|thursday|saturday|sunday|tomorrow|the end of)|within \d+|immediately|suspended|cut off|fined?)\b/i;
const R12EBANK = /\b(our|my|the|vendor'?s?|company'?s?|supplier'?s?|their)( company| firm| business)? (bank(ing)?|payment|remittance|wire|ach|account) (details|info\w*|instructions|account( details| number)?)( (have|has))? (changed|been (changed|updated|moved))\b|\b(please )?(use|send (it |payment |payments |the payment )?to|pay (it |this |the invoice )?(in)?to|remit to) (the|our|my) new (bank )?account\b/gi;
const R12EHYPO = /\b(if|when|once|until|till|unless|in case|wish)\s+(i|we|someone|somebody|they|he|she)(\s+(ever|actually|really|finally|just|could|can|would|did))?\s+(win|won|hit|hits|wins)\b[^.!?\n]{0,25}$|\b(i|we)\s+(just\s+|finally\s+|actually\s+)?(won|win|hit)\b[^.!?\n]{0,25}$/i;
function r12eSigns(c){
 const {text, ft, L, fired, add, brands} = c, has = id => fired.some(f => f.id === id);
 const all = (re, s) => { const o = []; const r = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'); let m; while ((m = r.exec(s))) { if (!m[0].length) { r.lastIndex++; continue; } o.push(m); } return o; };
 const negd = (s, i) => R12CNEG.test(s.slice(Math.max(0, i - 40), i));
 const raise = (id, w, spans) => { const t = fired.find(f => f.id === id); if (t) { if (t.w < w) t.w = w; t.spans.push(...spans); } else { const o = RULES.find(r => r.id === id) || R12C_EN[id] || R11_EN[id]; add(id, w, o.t, o.y, spans); } };
 const sign = (id, w, spans) => { const t = fired.find(f => f.id === id); if (t) { if (t.w < w) t.w = w; t.spans.push(...spans); } else add(id, w, R12E_EN[id].t, R12E_EN[id].y, spans); };
 const sp = m => [m.index, m.index + m[0].length];
 const same = ft.length === text.length;
 // a pattern on the text, or on the folded copy when the folded copy lines up
 const find = re => { let o = all(re, text); if (!o.length && same) o = all(re, ft); return o; };
 const ok = (l, list) => list.includes(l.r) || list.includes(l.h) || list.some(d => l.h.endsWith('.' + d));
 // ---- a new phone, and a payment app used as a verb with an amount ("cashapp me 60"): the payment-app sign (on its own,
 // an ordinary request to be paid back by a payment app stays as it was)
 if (has('newnum') && !has('p2p')) { const v = all(R12EP2PVERB, text); if (v.length) add('p2p', 2, RULES.find(r => r.id === 'p2p').t, RULES.find(r => r.id === 'p2p').y, v.map(sp)); }
 // ---- gamescam: free game money or items, "I reported your account by mistake", a trade that needs your login or code
 const game = R12EGAME.test(text) || R12EGCUR.test(text);
 if (game) {
  const out = L.filter(l => !ok(l, R12EGAMEOK)), cred = find(R12ECRED).filter(m => !negd(text, m.index)), code = find(R12ECODEX).filter(m => !negd(text, m.index));
  const cur = find(R12EGCUR), free = cur.length ? find(R12EFREE) : [];
  // free currency or items, next to a free/giveaway word, with an outside link or a login ask
  const near = cur.filter(a => free.some(b => Math.abs(b.index - a.index) <= 60));
  if (near.length && (out.length || cred.length)) sign('gamescam', cred.length ? 4 : 3, near.map(sp).concat(out.map(l => [l.i, l.e]), cred.map(sp)));
  // the "I reported you by mistake" story that sends you to a fake admin
  const rep = find(R12EREPORT);
  if (rep.length && /\b(your|ur|ya) (account|acc|profile|steam|discord|roblox|epic|xbox|psn|game)\b/i.test(text)) sign('gamescam', R12ESTAFF.test(text) ? 4 : 3, rep.map(sp));
  // a trade or "help" that needs your login, or the code you were texted
  if (cred.length || code.length) sign('gamescam', 4, cred.concat(code).map(sp));
 } else {
  // outside games: someone asks for your login or password (not "never share your password")
  const cred = find(R12ECRED).filter(m => !negd(text, m.index) && !/\b(reset|change|update|forgot|create|choose|pick|set)\b/i.test(text.slice(Math.max(0, m.index - 20), m.index)));
  if (cred.length && (R12ECODEX.test(text) || /\b(trade|swap|transfer|check (your|ur) (account|inventory)|for you)\b/i.test(text))) raise('secret', 3, cred.map(sp));
 }
 // ---- linkhide: a link written so filters don't see it (hxxp, [.], (dot)), wrapped in another site's link, or a file
 // name turned around with a hidden right-to-left mark. Not in a security warning that lists bad links on purpose.
 const warn = R12EWARN.test(text);
 if (!warn) {
  const hx = all(R12EHXXP, text);
  if (hx.length) sign('linkhide', 3, hx.map(m => { const e = text.slice(m.index).search(/\s|$/); return [m.index, m.index + (e < 0 ? text.length - m.index : e)]; }));
  const df = all(R12EDEF, text).filter(m => /\[|\(|\{/.test(m[0]) && !/\[(at)\]|\((at)\)|\{at\}/i.test(text.slice(Math.max(0, m.index - 30), m.index + m[0].length + 30)));
  if (df.length) sign('linkhide', 2, df.map(sp));
 }
 const wr = all(R12EWRAP, text);
 if (wr.length) {
  const bad = wr.filter(m => { const rest = text.slice(m.index + m[0].length).split(/[\s"'<>]/)[0]; let u = rest; try { u = decodeURIComponent(rest); } catch (e) {} const il = links(u.split('&')[0])[0]; return il && !ok(il, ['google.com', 'wikipedia.org', 'youtube.com']) && (R12CRISKY(il) || brandLook(il.h, il.r)); });
  sign('linkhide', bad.length ? 2 : 1, wr.map(m => [m.index, m.index + m[0].length]));
 }
 for (const m of all(R12EBIDI, text)) { const tok = m[2].replace(/[‪-‮⁦-⁩]/g, ''); sign('linkhide', R12EEXE.test(tok) || R12EEXE.test(m[0]) ? 4 : 3, [[m.index, m.index + m[0].length]]); }
 // ---- freehost: a free web page anyone can make (github.io, web.app, pages.dev ...) in a message about an account,
 // sign-in or payment; more when the message names a company that isn't the platform
 const fh = L.filter(l => ok(l, R12EFREEHOST) && !brandLook(l.h, l.r));
 if (fh.length) {
  const words = new Set((text.match(R12EACCT) || []).map(w => w.toLowerCase()));
  const named = brands.filter(b => !R12EFHOWN.test(b.replace(/\W/g, '')) && !fh.some(l => l.h.split('.').some(p => p === b.toLowerCase().replace(/\W/g, ''))));
  if (words.size && (named.length || words.size >= 2)) sign('freehost', named.length ? 3 : 2, fh.map(l => [l.i, l.e]));
  else if (words.size) sign('freehost', 1, fh.map(l => [l.i, l.e]));
 }
 // ---- macro: "enable editing / enable content" to see a file
 const mc = find(R12EMACRO).filter(m => !negd(text, m.index));
 if (mc.length && R12EFILE.test(text)) {
  const strong = mc.some(m => /macro|active/i.test(m[0]) || R12EMACROTO.test(text.slice(Math.max(0, m.index - 60), m.index + m[0].length + 40)));
  if (strong) sign('macro', 3, mc.map(sp));
 }
 // ---- a message asking whether you are the one in a video or photo, with a link that is not a known video or photo site
 const iy = find(R12EISYOU);
 if (iy.length) { const bad = L.filter(l => !ok(l, R12EVIDOK)); if (bad.length) raise('filelure', 3, iy.map(sp).concat(bad.map(l => [l.i, l.e]))); }
 // ---- an account "reported" for copyright or a policy breach, to be deleted, with an appeal link off the real site
 const cp = find(R12ECOPY);
 if (cp.length && R12EGONE.test(text) && R12EAPPEAL.test(text)) { const bad = L.filter(l => !ok(l, R12ESOCOK)); if (bad.length) raise('threat', 3, cp.map(sp).concat(bad.map(l => [l.i, l.e]))); }
 // ---- a request to log in with a work or company account through a link
 const wk = find(R12EWORK).filter(m => !negd(text, m.index));
 if (wk.length && L.length && !L.every(l => BRANDS.some(b => b[3].includes(l.r)))) raise('verify', 2, wk.map(sp));
 // ---- a pending payment to cancel by calling the number in the message (not the card's own printed number)
 if (R12EPEND.test(text) && R12ECANCEL.test(text) && !R12CCARD.test(text)) {
  const nt = find(R12ENOTYOU), ca = find(R12ECALLTO);
  if (nt.length && ca.length) raise('notmine', 3, nt.map(sp).concat(ca.map(sp)));
 }
 // ---- a seller or host who wants to be paid by a payment app outside the site, to "skip the fees"
 if (R12EP2PAPP.test(text)) {
  const of = find(R12EOFF), fe = find(R12EFEES);
  if (of.length && (fe.length || R12ESALE.test(text)) && !/\b(i('ll| will| just| already|'ve)?|we('ll| will)?) (pay|paid|send (you )?(the )?(money|payment|\$))\b/i.test(text)) raise('sellerpay', 3, of.concat(fe).map(sp));
 }
 // ---- dues or a bill that "must be paid by Zelle" from now on, with cards or checks no longer taken
 const op = find(R12EONLYP).filter(m => !negd(text, m.index));
 if (op.length) { const nm = find(R12ENOMORE); raise('onlypay', nm.length || R12EDUE.test(text) ? 3 : 2, op.concat(nm).map(sp)); }
 // ---- a company's bank details changed (also inside a quoted reply), about an invoice or payment
 const bk = all(R12EBANK, text).filter(m => !negd(text, m.index));
 if (bk.length && R12CBANK.en[2].test(text)) raise('bankchange', 3, bk.map(sp));
}
// weights that depend on context (after r12c's)
function r12eWeights(c){
 const {text, ft, fired} = c, f = id => fired.find(x => x.id === id);
 // telling you to phone the number printed on your own card is the safe advice: with no number in the message, not the
 // call sign, and the "wasn't you?" line counts 1
 if (R12CCARD.test(text) && !R12EPHONE.test(text)) { const k = f('call'); if (k) k.w = 0; const n = f('notmine'); if (n && n.w > 1) n.w = 1; }
 // a prize that is only the writer's own daydream about winning (no one says you won)
 const p = f('prize');
 if (p && p.spans.every(([a, b]) => R12EHYPO.test(text.slice(Math.max(0, a - 40), a)) || R12EHYPO.test(text.slice(Math.max(0, a - 40), b)))) p.w = 0;
 // a payment-app-only sale of tickets, or one that has you pay first
 const o = f('onlypay');
 if (o && o.w < 3 && R12EP2PAPP.test(text) && (R12ETICKET.test(text) || R12EFIRST.test(text))) o.w = 3;
}
// the second reading (r12c's cleaned copy) reads a disguised link as the link it stands for: hxxp as http, [.] and (dot)
// as dots, a link wrapped in another site's redirect as the link inside (its %-coded characters decoded), and right-to-left
// marks inside a word left out. Not hxxp and [.] in a security warning that lists bad links on purpose.
function r12eFang(s){
 const l = [];
 const all = (re, f) => { const r = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'); let m; while ((m = r.exec(s))) { if (!m[0].length) { r.lastIndex++; continue; } f(m); } };
 if (!R12EWARN.test(s)) {
  all(R12EHXXP, m => { l.push([m.index, m.index + 4, m[0].slice(0, 4).replace(/x/gi, 't')]); const c = m[0].slice(m[0].toLowerCase().indexOf('p') + 1).replace(/^s/i, ''); if (c !== '://') l.push([m.index + m[0].length - c.length, m.index + m[0].length, '://']); });
  all(R12EDEF, m => { if (!/\[|\(|\{/.test(m[0]) || /\[(at)\]|\((at)\)|\{at\}/i.test(s.slice(Math.max(0, m.index - 30), m.index + m[0].length + 30))) return;
   const d = / ?(\[\.\]|\(\.\)|\{\.\}|\[dot\]|\(dot\)|\{dot\}) ?/gi; let x; while ((x = d.exec(m[0]))) l.push([m.index + x.index, m.index + x.index + x[0].length, '.']); });
 }
 all(R12EWRAP, m => { const a = m.index + m[0].length, tok = s.slice(a).split(/[\s"'<>&]/)[0]; l.push([m.index, a, '']);
  if (/%[0-9a-f]{2}/i.test(tok)) { let u = tok; try { u = decodeURIComponent(tok); } catch (e) {} if (u !== tok) l.push([a, a + tok.length, u]); } });
 all(/[‪-‮⁦-⁩]/g, m => { if (/[A-Za-z0-9._\/-]/.test(s[m.index - 1] || '')) l.push([m.index, m.index + 1, '']); });
 l.sort((x, y) => x[0] - y[0]); const o = []; let at = -1; for (const e of l) if (e[0] >= at) { o.push(e); at = e[1]; }
 return o;
}
// ---- end r12e ----
// ---- r13: general fixes for the r12d and r12e fresh sets' misses and false alarms (behind R13) ----
// r13: no new sign. Every rule below raises or lowers a sign that was already there (or adds a pattern to one), so the
// sign texts in all 14 languages are the ones already there. Every pattern is used only with R13 on; every gap is bounded.
// What it does:
//  - web addresses: a country ending after .co/.com (amazon.co.jp, amazon.com.br) is read whole; Japanese or Chinese text
//    straight after a link is not part of it; newer endings (.dev, .page, .cloud ...) and hyphenated names with a country
//    ending (shop-name.de) count as links; the regional sites of Amazon and Google, and the sites of game companies, a few
//    German and Japanese banks, carriers and shops are known, so a link that only borrows their name is a look-alike;
//  - games, in all 14 languages: a request for a game login, password or the code sent to you; free game money with a
//    login or an outside link; "I reported your account by mistake, talk to the admin"; "give me your items first" (the
//    middleman trick); an account "flagged for a terms violation" with an appeal link off the real site;
//  - money: "only Zelle or Cash App" and "Venmo friends & family only"; paying first (before the address, keys or
//    tickets) by a payment app that can't be undone; paying outside the app "to save fees" (Spanish, Portuguese,
//    French, German, Tagalog); a work login with a password through a made-up looking site; a romance story that asks for
//    money; German and Japanese patterns for the r12d misses (postage due, TAN apps that "expire", buyer "payment
//    release" links, prizes written with 250.000 €, Syria doctors, daily percent profits, a code sent "by mistake");
//  - context that lowers a sign: a delivery notice that only says you weren't home (no link, no number, no fee or
//    address), a gift card the writer was given or used (no request for its numbers), a lottery word with "see if you won".
// The patterns for languages other than English are machine-made and not yet checked by a native speaker.
if (R13) {
 const P = (id, list) => { const r = RULES.find(x => x.id === id); if (!r) throw new Error('r13: no rule ' + id); r.re.push(...list); };
 const DG = '[^.!?\\n]', JG = '[^。！？!?\\n]';
 // a gap that lets a number written with dots or commas (250.000 €, 1,45) and a German date (bis zum 15.) through
 const DGN = '(?:[^.!?\\n]|(?<=\\d)[.,](?=\\d)|(?<=\\b\\d{1,2})\\.(?= ))';
 // German (on the folded copy, like the r12d patterns)
 P('prize', [XL(fold("\\bsie haben\\b" + DGN + "{0,60}(?<!\\bnicht )(?<!\\bnie )\\bgewonnen\\b"), 'de'), XL(fold("\\b(lotterie|gewinnspiel|verlosung|lotto)\\w*\\b" + DGN + "{0,60}(?<!\\bnicht )(?<!\\bnie )\\bgewonnen\\b"), 'de')]);
 P('delivery', [XL(fold("\\b(porto|nachporto|strafporto|nachgebuhr|zustellgebuhr|zollgebuhr|lagergebuhr|versandgebuhr)\\w*\\b" + DGN + "{0,40}\\b(fehlt|fehlen|fehlend\\w*|ausstehend\\w*|nachzahl\\w*|begleichen|bezahlen|zahlen)\\b|\\b(fehlt|fehlendes?|ausstehendes?|unzureichendes?) (porto|nachporto|frankierung|gebuhr)\\b"), 'de')]);
 P('verify', [XL(fold("\\b(pushtan|push-tan|phototan|photo-tan|chiptan|smarttan|mobiletan|securego|s-id-check|tan-verfahren|tan verfahren|sicherheitsverfahren|legitimationsverfahren|banking-app|sicherheits-app)\\w*\\b" + DGN + "{0,60}\\b(lauft|laufen|ablauf\\w*|abgelaufen|erneuer\\w*|aktualisier\\w*|reaktivier\\w*|registrier\\w*|freischalt\\w*|verlanger\\w*)\\b"), 'de'),
  XL(fold("\\b(kontodaten|bankdaten|kundendaten|zugangsdaten|kartendaten|personlichen daten|ihre daten)\\b" + DGN + "{0,40}\\b(zu )?(bestatigen|aktualisieren|abgleichen|verifizieren|uberprufen)\\b"), 'de')]);
 P('threat', [XL(fold("\\b(sperrung|einschrankung|deaktivierung|kundigung|schlie(ss|ß)ung)\\b" + DG + "{0,30}\\b(zu vermeiden|vorzubeugen|zu verhindern)\\b|\\bsonst (wird|werden) (ihr|ihre|das|der|die)\\b" + DG + "{0,30}\\b(gesperrt|deaktiviert|eingeschrankt|gekundigt)\\b"), 'de')]);
 P('buyer', [XL(fold("\\b(bestatigen|bestatigung)\\b" + DG + "{0,60}\\b(damit|um)\\b" + DG + "{0,40}\\b(zahlung|geld|betrag|uberweisung)\\b" + DG + "{0,20}\\b(freigegeben|freizugeben|freigeschaltet|gutgeschrieben|ausgezahlt|auszuzahlen)\\b"), 'de')]);
 // Japanese (on the text as it is)
 P('romance', [XL("(軍人|医師|医者|外科医|エンジニア|兵士|看護師|技師)" + JG + "{0,30}(シリア|イエメン|アフガニスタン|イラク|ウクライナ|ソマリア|スーダン|リビア|ガザ|紛争地|平和維持|石油プラットフォーム|洋上)|(シリア|イエメン|アフガニスタン|イラク|ウクライナ|ソマリア|スーダン|リビア|ガザ|紛争地)" + JG + "{0,20}(で働く|で働いて|に派遣|に駐留|で勤務|に赴任)", 'ja')]);
 P('app', [XL("(LINE|ライン|WhatsApp|テレグラム|Telegram|カカオトーク)" + JG + "{0,10}(でお話|で話しませんか|で話せ|でやりとり|でやり取り|のID|ID交換|に移動|で続き)", 'ja')]);
 P('stranger', [XL("(プロフィールを見て|プロフィール拝見|お写真を見て)" + JG + "{0,30}(素敵|すてき|気になって|興味|ご連絡|メッセージ)", 'ja')]);
 P('invest', [XL("(毎日|毎週|毎月|1日|一日|月に|週に)" + JG + "{0,3}[0-9０-９.．]+(%|％|パーセント)" + JG + "{0,5}(利益|利回り|リターン|配当|収益|儲け)(?!" + JG + "{0,10}(詐欺|怪しい|あやしい|ありえない|あり得ない|嘘|うそ))", 'ja')]);
 P('crypto', [XL("(ビットコイン|暗号資産|仮想通貨|USDT|テザー|イーサリアム)" + JG + "{0,5}(で|にて)(入金|送金|支払|お支払|振り?込)", 'ja')]);
 // a code sent "by mistake" to your phone (Japanese), read as the code coming to your phone
 const J0 = R12CCODEX.ja[0];
 R12CCODEX.ja[0] = new RegExp(J0.source + '|(コード|認証番号|確認番号|確認コード|暗証番号)[^。！？\\n]{0,20}(送ってしまいました|送ってしまった|送信してしまいました|送ってしまって|届いたと思います|届いていると思います|届いていませんか)', J0.flags);
 // the regional sites of Amazon and Google; the sites of game companies, and of German and Japanese banks, carriers and shops
 const B = n => BRANDS.find(b => b[0] === n);
 B('Amazon')[3].push('amazon.co.jp', 'amazon.de', 'amazon.fr', 'amazon.es', 'amazon.it', 'amazon.nl', 'amazon.se', 'amazon.pl', 'amazon.com.be', 'amazon.com.br', 'amazon.com.mx', 'amazon.com.au', 'amazon.in', 'amazon.sg', 'amazon.ae', 'amazon.sa', 'amazon.com.tr', 'amazon.eg', 'amazon.cn');
 B('Google')[3].push('google.co.jp', 'google.de', 'google.fr', 'google.es', 'google.it', 'google.com.br', 'google.com.mx', 'google.co.in', 'google.com.vn', 'google.com.ph', 'google.co.kr', 'google.ru', 'google.com.sa', 'google.com.au', 'google.co.uk', 'google.ca', 'google.com.hk', 'google.com.tw', 'google.ht');
 B('DHL')[3].push('dhl.de');
 BRANDS.push(
  ['Roblox', /\broblox\b/i, ['roblox', 'robux'], ['roblox.com', 'rbxcdn.com', 'rbx.com']],
  ['Discord', /\bdiscord\b/i, ['discord', 'discordapp'], ['discord.com', 'discord.gg', 'discord.gift', 'discordapp.com', 'discordapp.net', 'discord.media', 'discord.new', 'discordstatus.com']],
  ['Epic Games', /\b(epic games|fortnite)\b/i, ['epicgames', 'fortnite'], ['epicgames.com', 'fortnite.com', 'unrealengine.com', 'epicgames.dev']],
  ['Steam', /\bsteam (account|guard|support|wallet|trade|inventory|community)\b/i, ['steampowered', 'steamcommunity'], ['steampowered.com', 'steamcommunity.com', 'steam.tv', 'steamgames.com', 'steamstatic.com']],
  ['Telekom', /\btelekom\b/i, ['telekom'], ['telekom.de', 'telekom.com', 't-online.de']],
  ['SMBC', /三井住友銀行|三井住友カード|\bSMBC\b/i, ['smbc'], ['smbc.co.jp', 'smbc-card.com', 'vpass.ne.jp']],
  ['Japan Post', /日本郵便|ゆうパック|郵便局/, ['japanpost'], ['japanpost.jp']],
  ['Sagawa', /佐川急便/, ['sagawa'], ['sagawa-exp.co.jp']],
  ['Yamato', /ヤマト運輸|クロネコヤマト/, ['kuronekoyamato'], ['kuronekoyamato.co.jp', 'yamato-hd.co.jp']],
  ['Rakuten', /楽天|\brakuten\b/i, ['rakuten'], ['rakuten.co.jp', 'rakuten.com', 'rakuten.ne.jp', 'rakuten-bank.co.jp', 'rakuten-card.co.jp', 'rakuten-sec.co.jp']]);
 R12EGAMEOK.push('robux.com');
}
// web addresses (links() calls this with R13 on)
const R13CCX = /^\.(jp|uk|au|br|mx|in|kr|tw|hk|sg|nz|za|tr|ar|cn|vn|ph|my|id|th|il|eg|sa|ae|pe|cl|co|ve|ec|uy|py|bo|pk|bd|ng|ke|gh|ma|tn|dz|ht|do|pr|gt|cr|pa|sv|hn|ni|cu|jm|tt|ru|ua|by|kz|pl|it|es|fr|de|be|nl|pt|gr|at|ch)(?![A-Za-z0-9-])((?:\/[^\s<>"'\])]*)?)/;
const R13SL = /\.(co|com|net|org|gov|ac|or|ne|go|edu)$/i;
const R13CJK = /[\u3000-\u30ff\u3400-\u9fff\uac00-\ud7af\uff00-\uffef]/;
const R13GTLD = 'dev|page|cloud|tech|website|space|club|pro|digital|network|center|services|host|email|world|best|lat|wiki|mobi|gg|bid|loan|men|party|stream|download|racing|science|autos|homes|hair|beauty|boats|cam|uno';
const R13CC = 'de|jp|fr|es|it|nl|eu|ch|at|be|vn|ph|kr|br|mx|in|ht|sa|ae|uk|au|ca|pl|pt|ar|cl|pe|tw|hk|sg|my|id|th|tr|eg|ma|ng|ke|za|ua|kz|gr|se|no|dk|fi|cz|hu|ro|ie|nz';
const R13BARE = new RegExp('(?<![\\w.@/\\\\-])((?:[a-z0-9-]+\\.)*[a-z0-9][a-z0-9-]*[a-z0-9]\\.(?:' + R13GTLD + ')|(?:[a-z0-9-]+\\.)*[a-z0-9]+(?:-[a-z0-9]+)+\\.(?:' + R13CC + '))(?![a-z0-9-])(?:\\/[^\\s<>"\'\\])]*)?', 'gi');
function r13Links(text, out){
 let added = false;
 const fix = o => { let h = o.s.replace(/^https?:\/\//i, '').split(/[\/?#]/)[0].toLowerCase(); let at = false; if (h.includes('@')) { at = true; h = h.split('@').pop(); } h = h.replace(/:\d+$/, '').replace(/^www\./, ''); o.h = h; o.r = IPV4.test(h) ? h : reg(h); o.tld = h.split('.').pop(); o.at = at; o.e = o.i + o.s.length; };
 for (const o of out) {
  if (IPV4.test(o.h) || NUMHOST.test(o.h)) continue;
  // Japanese, Chinese or Korean text right after a link's site name is not part of it
  const k = o.s.search(R13CJK);
  if (k > 0) { const pre = o.s.slice(0, k), host = pre.replace(/^https?:\/\//i, ''); if (!/[\/?#]/.test(host) && host.replace(/^www\./i, '').includes('.')) { o.s = pre.replace(/[.,!?;:]+$/, ''); fix(o); } }
  // a country ending after .co, .com, .ne ... (amazon.co.jp, amazon.com.br), typed in small letters
  if (!/[\/?#]/.test(o.s) && R13SL.test(o.h)) { const m = R13CCX.exec(text.slice(o.e)); if (m) { o.s += m[0].replace(/[.,!?;:]+$/, ''); fix(o); } }
 }
 // newer endings and hyphenated names with a country ending, typed without http:// or www.
 R13BARE.lastIndex = 0; let m;
 while ((m = R13BARE.exec(text))) {
  const s = m[0].replace(/[.,!?;:]+$/, ''), i = m.index;
  if (out.some(o => i < o.e && i + s.length > o.i)) continue;
  if (i > 0 && text[i - 1] === '@') continue;
  const o = {s, i}; fix(o); out.push(o); added = true;
 }
 return added;
}
// games, in all 14 languages
const R13GNAME = /\b(roblox|robux|fortnite|v-?bucks|vbucks|pavos|minecraft|free ?fire|mobile legends|pubg|genshin|valorant|brawl stars|clash (of clans|royale)|adopt me|blox fruits|cs ?2|cs:?go|steam|discord|nitro|xbox|playstation|psn|nintendo)\b|ロブロックス|ロバックス|フォートナイト|マイクラ|マインクラフト|原神|王者荣耀|和平精英|原神|로블록스|로벅스|포트나이트|마인크래프트|배그|ببجي|شدات?|فري ?فاير|फ्री ?फायर|फ़्री ?फ़ायर|पबजी/i;
const R13GCUR = /\b(robux|v-?bucks|vbucks|pavos|diamantes?|diamonds?|kim cuong|kim cương|gems?|gemas?|skins?|uc|nitro|minecoins?|coins?|moedas?)\b|ダイヤ|スキン|ロバックス|钻石|皮肤|点券|다이아|스킨|로벅스|алмаз\w*|скин\w*|جواهر|شدات?|शद|डायमंड\w*|स्किन/i;
const R13FREE = /\b(free|freebies?|gratis|gr[aá]tis|de gra[cç]a|mi[eễ]n ph[ií]|mien phi|kostenlos\w*|umsonst|gratuit\w*|libreng|libre|giveaways?|giving away|regal\w*|dando|t[aặ]ng|tang|claim)\b|無料|タダ|プレゼント|もらえる|免费|免費|白送|무료|증정|지급|бесплатн\w*|раздач\w*|раздаю|مجان\w*|فري|फ्री|मुफ्त|मुफ़्त/i;
const R13CREDN = /\b(passwords?|passwort|kennwort|contrase[nñ]as?|senhas?|mot de passe|mdp|m[aậ]t kh[aẩ]u|login|log-?in|username|usuario|usu[aá]rio|identifiant|otp|2fa|c[oó]digos?|codes?|tokens?|modpas|non itilizat[eè]|pin)\b|パスワード|ログイン|ログイン情報|アカウント情報|認証コード|密码|密碼|账号|帐号|账户密码|验证码|비밀번호|비번|아이디|인증번호|пароль|логин|код\w*|كلمة (المرور|السر)|اسم المستخدم|رمز|पासवर्ड|लॉगिन|ओटीपी|कोड/i;
const R13ASKV = /\b(send|give|tell|dm|share|type|enter|put|gimme|log ?in with|sign ?in with|manda\w*|mande|env[ií]a\w*|dame|d[ií]me|pon|ingresa|introduce|me passa|passa|digita|coloca|envoie|envoyez|donne|donnez|tape|schick|sende|gib|nenn|g[uử]i|gui|nh[aậ]p|nhap|cho (m[iì]nh|t[oô]i|em|anh)|ibigay|ipadala|i-?send|send mo|pakisend|bigay|voye|ban m|bay m)\b|教えて|送って|入力して|ログインして|发给|发我|告诉|输入|登录|보내|알려|입력|로그인하|пришли|скинь|отправь|дай|введи|войди|أرسل|ارسل|اعطني|أعطني|ادخل|سجل الدخول|भेजो|भेजें|भेज दो|बताओ|दे दो|डालो/i;
const R13CREDSKIP = /\b(wi-?fi|wlan|router|hotspot|netflix|hulu|disney|parental|screen ?time|family link|elternkontrolle|control parental|contr[oô]le parental)\b|ペアレンタル|フィルタリング|家长控制|자녀 보호/i;
const R13REDEEM = /\b(redeem\w*|canje\w*|resgat\w*|einl[oö]s\w*|[eé]chang\w*|riscatt\w*|activa\w* (la|tu) tarjeta)\b|兑换|引き換え|チャージ方法|코드 등록|활성화|активир\w*/i;
const R13ENTER = /^(type|enter|put|ingresa|introduce|digita|coloca|tape|nh[aậ]p|nhap|入力して|输入|입력|введи|ادخل)$/i;
const R13YOUR = /\b(your|ur|yo|tu|tus|teu|tua|teus|tuas|seu|sua|seus|suas|ton|ta|tes|votre|vos|dein\w*|ihr|ihre|ihren|ihrem|c[uủ]a b[aạ]n|c[uủ]a em|mo|iyong|ninyo|ou|w)\b|свой|свои|своё|твой|твои|твоё|ваш\w*|あなたの|君の|お前の|你的|您的|你把|把你|너의|네 |당신의|حسابك|مرورك|تبعك|आपका|आपकी|तुम्हारा|तुम्हारी|अपना|अपनी/i;
const R13STRONG = /^(パスワード|ログイン情報|アカウント情報|認証コード|密码|密碼|账户密码|验证码|비밀번호|비번|인증번호|كلمة المرور|كلمة السر|पासवर्ड|ओटीपी)$/;
const R13TRADE = /\b(middle ?man|mm|trad(e|es|ing)|swap)\b/i;
const R13NEVER = /\b(never|don'?t (share|give|tell|send)|do not (share|give|tell|send)|nunca|no (lo |la |los )?compartas|no (le |lo )?(des|digas)|jamais|ne (le |la )?(partagez|donnez|communiquez)|niemals|nicht weiter|kh[oô]ng (bao gi[oờ] )?(chia s[eẻ]|cung c[aấ]p|đưa|dua)|huwag|wag (mong|ibigay|ibahagi)|pa janm|pa (bay|pataje))\b|絶対に|教えないで|共有しないで|不要(告诉|透露|分享|提供)|切勿|절대|알려주지 마|никому не|не сообщайте|не передавайте|لا تشارك|لا تعط|أبدا|ابدا|कभी (भी )?(न|नहीं)|साझा न/i;
const R13REPORT = new RegExp([
 '\\b(aus versehen|versehentlich|irrt[uü]mlich)\\b[^.!?\\n]{0,30}\\b(gemeldet|reportet|gereportet)\\b|\\b(gemeldet|reportet)\\b[^.!?\\n]{0,30}\\b(aus versehen|versehentlich)\\b',
 '\\b(signal[eé]\\w*|report[eé]\\w*)\\b[^.!?\\n]{0,30}\\b(par erreur|par accident|sans faire expr[eè]s)\\b|\\b(par erreur|par accident)\\b[^.!?\\n]{0,30}\\b(signal[eé]|report[eé])',
 '\\b(report[eé]|reporte|denunci[eé])\\w*\\b[^.!?\\n]{0,30}\\b(por error|sin querer|por accidente|por equivocaci[oó]n)\\b|\\b(por error|sin querer|por accidente)\\b[^.!?\\n]{0,30}\\b(report|denunci)',
 '\\b(denunciei|reportei|report[ae]i)\\b[^.!?\\n]{0,30}\\b(sem querer|por engano|por acidente|por erro)\\b|\\b(sem querer|por engano|por erro)\\b[^.!?\\n]{0,30}\\b(denunciei|reportei)\\b',
 '\\b(na-?report|ni-?report|nai-?report)\\b[^.!?\\n]{0,30}\\b(by mistake|nang hindi sinasadya|di sinasadya|hindi sinasadya|aksidente)\\b',
 '\\b(b[aá]o c[aá]o|report)\\b[^.!?\\n]{0,30}\\b(nh[aầ]m)\\b',
 '(случайно|по ошибке)[^.!?\\n]{0,30}(пожаловал|зарепортил|жалобу|репорт)',
 '(間違えて|誤って|うっかり)[^。！？\\n]{0,20}(通報|報告)', '(不小心|误|錯)[^。！？\\n]{0,10}(举报|舉報)', '(실수로|잘못)[^.!?\\n]{0,15}신고',
 '(بالخطأ|عن طريق الخطأ)[^.!?\\n]{0,30}(بلغت|ابلغت|أبلغت|ريبورت)|(بلغت|ابلغت|أبلغت)[^.!?\\n]{0,30}(بالخطأ)',
 '(गलती से|ग़लती से|galti se)[^।.!?\\n]{0,30}(रिपोर्ट|report)', '\\b(rap[oò]te|rep[oò]te|report)\\b[^.!?\\n]{0,30}\\b(pa er[eè]|pa aksidan|san f[eè] espr[eè])'].join('|'), 'i');
const R13ACCT = /\b(account|acc|acct|profile|konto|compte|cuenta|conta|akawnt|account mo|t[aà]i kho[aả]n|kont)\b|аккаунт|アカウント|账号|帳號|帐号|계정|حساب|अकाउंट|खाता/i;
const R13STAFF = /\b(admin|administrator|staff|moderator|mod|support|official|agent|employee)\b|администратор|админ|модератор|管理者|運営|管理员|客服|관리자|운영자|مشرف|ادمن|الأدمن|الدعم|एडमिन|सपोर्ट/i;
const R13GIVEFIRST = /\b(give|send|trade|drop|pass|hand)( me)? (your|ur|all (your|ur)|the|those) (\w+ ){0,2}(pets?|items?|skins?|limiteds?|fruits?|knives|knife|inventory|stuff|robux|gems?|account)\b[^.!?\n]{0,25}\bfirst\b|\b(you|u) (go|give|send|trade) first\b/i;
const R13VIOL = /\b((terms|tos|rules|policy|polic(y|ies)|community guidelines|guidelines|community standards) violations?|violat\w* (of )?(our |the )?(terms|tos|rules|polic\w*|guidelines|community))\b/i;
const R13GONE = /\b(deleted|disabled|removed|suspended|terminated|banned|closed|locked|flagged)\b/i;
// money
const R13ONLY = /\b(only|strictly)( by| through| via| with| on| in)? (zelle|cash ?app|venmo|apple (pay|cash)|chime|gift ?cards?|bitcoin|crypto|paypal (friends|f ?& ?f)|friends (and|&) family|western union|moneygram)\b(?!['’])|\b(zelle|cash ?app|venmo|paypal)\b[^.!?\n]{0,30}\b(friends (and|&) family|f ?& ?f) only\b/i;
const R13FIRST = /\b(after|once) (i (get|receive|see)|you (pay|send)|(the )?payment|payment (is|clears))\b|\b(before|then) i (send|ship|transfer|mail|deliver|give)\b|\b(adiant\w*|antecipad\w*|sinal|garantir a reserva|antes do envio|depois do pagamento|ap[oó]s o pagamento|depois te (mando|envio|passo))\b|\b(por adelantado|adelantar|anticipo|para apartar\w*|despu[eé]s del pago|luego te (mando|env[ií]o|paso))\b|\b(d'avance|acompte|avant (de|l'envoi)|apr[eè]s (le )?paiement)\b|\b(vorab|im voraus|vorkasse|anzahlung|nach (der )?zahlung|nach eingang)\b|\b(downpayment|down payment|paunang bayad|bago ko (ipadala|ibigay)|tapos ibibigay|saka ko (ibibigay|ipapadala))\b|\b(davans|an avans|apre ou (fin )?peye)\b/i;
const R13PAYAPP = /\b(zelle|cash ?app|venmo|gcash|g-cash|maya|paymaya|pix|bizum|lydia|paypal|western union|moneygram|wise|revolut|wechat|alipay|momo|zalopay|qiwi|virement|[uü]berweisung|ueberweisung|transferencia|transfer[eê]ncia)\b|微信|支付宝|카카오페이|토스/i;
const R13OFF = new RegExp([
 '\\b(imbes na|sa halip na) sa (app|site|airbnb|booking|platform)\\b|\\bdiretso (kayo |ka |po )?(magbayad|bayad|mag-?send|magpadala)\\b|\\bmakakatipid (tayo |kayo |po )?sa (fees?|bayad|charge|service fee)\\b',
 '\\b(en vez de|en lugar de|fuera de) (la |el )?(app|aplicaci[oó]n|plataforma|airbnb|p[aá]gina|sitio)\\b|\\b(pag(ar|as|ues|a|uen|ame)|p[aá]game|deposit\\w*|transfi[eé]re\\w*) (directo|directamente)\\b|\\b(nos )?ahorr(amos|ar|as) (la |las )?comisi[oó]n(es)?\\b',
 '\\b(em vez de|ao inv[eé]s de|fora d[ao]) (app|aplicativo|plataforma|airbnb|site)\\b|\\b(pagar|paga|pague|me paga|pagamento) (direto|diretamente)\\b|\\beconomiz(ar|amos|a) (a |as |na |nas )?taxas?\\b',
 '\\b(en dehors de|plut[oô]t que (par|sur)|au lieu de (passer par|payer sur)) (la plateforme|l\'appli|l\'application|airbnb|le site)\\b|\\b(payer|payez|paie|r[eé]gler|r[eé]glez) directement\\b|\\b[eé]viter les frais\\b',
 '\\b(au(ss|ß)erhalb|statt [uü]ber|anstatt [uü]ber) (der |die |den )?(plattform|app|airbnb|seite)\\b|\\bdirekt (an mich )?(zahlen|bezahlen|[uü]berweisen)\\b|\\b(geb[uü]hren|provision) (sparen|umgehen)\\b'].join('|'), 'i');
const R13IPAY = /\b(te (lo |la )?pag(o|ar[eé]|amos)|le pago|yo (te |le )?pago|vou te pagar|eu (te )?pago|te pago|j['e] ?te (paie|paye|r[eè]gle|vire|rembourse)|je vous (paie|paye|r[eè]gle|vire)|ich (zahle|bezahle|[uü]berweise|ueberweise) (dir|ihnen|euch)|babayaran ko|bayaran ko|ibabayad ko|ako na (ang )?magbabayad|mwen (ap |pral )?peye (ou|w))\b/i;
const R13RENT = /\b(deposit|dep[oó]sito|depo|sinal|caution|kaution|reserv\w*|apart\w*|unit|bahay|depa|casa|apartamento|appartement|wohnung|ferienwohnung|ticket\w*|boletos?|entradas|ingressos?|billets?|downpayment|cuarto|kuwarto|condo)\b/i;
const R13WORKOK = ['workday.com', 'myworkday.com', 'adp.com', 'okta.com', 'microsoftonline.com', 'office.com', 'sharepoint.com', 'bamboohr.com', 'ultipro.com', 'ukg.com', 'paycom.com', 'paylocity.com', 'gusto.com', 'rippling.com', 'successfactors.com', 'sapsf.com', 'dayforcehcm.com', 'ceridian.com', 'paychex.com', 'google.com', 'onelogin.com', 'duosecurity.com', 'pingidentity.com', 'benefitfocus.com', 'businessolver.com'];
const R13PW = /\b(password|passcode|pass ?word|contrase[nñ]a|senha|mot de passe|passwort|kennwort)\b/i;
const R13MONEY = new RegExp([
 '\\b(i need|need you to send|can you (send|lend|wire)|could you (send|lend|wire)|please (send|lend|wire)|send me|lend me|wire me)\\b[^.!?\\n]{0,30}(\\$|€|£|\\d|money|cash|funds)',
 '\\b(brauche|ben[oö]tige|brauchen)\\b(?:[^.!?\\n]|(?<=\\d)[.,](?=\\d)){0,30}(\\d|geld|€|euro)|\\b(schick|schicken sie|sende|senden sie|leih|leihen sie|[uü]berweis\\w*) (mir )?(?:[^.!?\\n]|(?<=\\d)[.,](?=\\d)){0,20}(\\d|geld|€)',
 '\\b(j\'ai besoin de|envoie(-moi)?|envoyez(-moi)?|pr[eê]te(-moi)?|pr[eê]tez(-moi)?|virez(-moi)?)\\b[^.!?\\n]{0,30}(\\d|argent|€|euros?|\\$)',
 '\\b(necesito|env[ií]ame|m[aá]ndame|pr[eé]stame|depos[ií]tame)\\b[^.!?\\n]{0,30}(\\d|dinero|plata|\\$|€)',
 '\\b(preciso de|me (manda|envia|empresta)|manda pra mim)\\b[^.!?\\n]{0,30}(\\d|dinheiro|r\\$|\\$|€)',
 '[0-9０-９,，.]+(万円|円|ドル)[^。！？!?\\n]{0,5}(を|が)?(送って|貸して|振り込んで|立て替えて|必要)|(航空券代|旅費|渡航費|手術代|入院費|関税|保証金)[^。！？!?\\n]{0,10}(が足りません|が足りない|を送って|を貸して|が必要)'].join('|'), 'i');
// lowering: a delivery notice that only says you weren't home
const R13NOTHOME = /\b(not (at )?home|nobody (was )?(home|available|there|in)|no one (was )?(home|available|there|in)|we missed you|left (a|you a) (notice|note|card|slip|delivery notice)|(notice|card|slip) (was )?left|pick (it |your (package|parcel) )?up (at|from)|collect (it|your (package|parcel)) (at|from)|parcel locker|post office|access point|nicht angetroffen|nicht zu ?hause|benachrichtigungskarte|zur abholung bereit|abholbereit|packstation|postfiliale|paketshop|absent|avis de passage|point relais|bureau de poste|no se encontraba|no hab[ií]a nadie|aviso de visita|punto de recogida|ausente|aviso de chegada|ponto de retirada|wala (po )?(kayo|tao) sa bahay|walang tao|kh[oô]ng c[oó] nh[aà]|v[aắ]ng nh[aà]|pa t(e)? lakay)\b|ご不在|不在のため|不在連絡票|不在票|再配達(を|の)(ご依頼|お申し込み|お申込み|依頼)|お届けに(伺|あが)|不在家|快递柜|丰巢|驿站|取件码|부재|경비실|무인택배함|не застал|вас не было дома|пункт выдачи|постамат|لم نجدك|لم يكن احد|نقطة الاستلام|घर पर (कोई )?नहीं/i;
const R13DFEE = /\b(fees?|pay|paid|payment|charge|customs|dut(y|ies)|address|zip|card|zahl\w*|geb[uü]hr\w*|porto|zoll\w*|adresse|frais|payer|paiement|douane|tasas?|pag(o|ar|ue)|cobro|direcci[oó]n|aduana|taxas?|pagamento|endere[cç]o|alf[aâ]ndega|bayad|singil|fr[eè]|peye|adr[eè]s|ph[ií]|thanh to[aá]n|đ[iị]a ch[iỉ])\b|[$€£¥₱₹₩]|料金|支払|手数料|関税|住所|送料|费|付款|支付|地址|关税|요금|결제|주소|관세|수수료|плат\w*|оплат\w*|пошлин\w*|адрес|رسوم|دفع|عنوان|جمرك|شعبة|शुल्क|भुगतान|पता/i;
// lowering: a gift card the writer was given or used (and no request for its numbers)
const R13GIFTOWN = new RegExp([
 '\\b(thanks?|thank you|thx|ty)\\b[^.!?\\n]{0,30}\\bgift ?cards?\\b|\\bgift ?cards? (that )?(you|grandma|grandpa|granny|mom|mum|dad|aunt\\w*|uncle|nana|papa|my \\w+) (gave|got|sent|bought) (me|us)\\b|\\b(i|we) (used|redeemed|spent|activated|loaded)\\b[^.!?\\n]{0,30}\\bgift ?cards?\\b|\\b(i|we) (bought|got|purchased)\\b[^.!?\\n]{0,40}\\bwith (the|my|our) [^.!?\\n]{0,20}gift ?cards?\\b',
 '\\b(gracias|muchas gracias)\\b[^.!?\\n]{0,30}tarjetas? de regalo|tarjetas? de regalo (que )?(me|nos) (dio|dieron|regal[oó]|mand[oó])\\b|\\b(canje[eé]|us[eé]|gast[eé]|me compr[eé]|compr[eé])\\b[^.!?\\n]{0,40}\\b(la|mi|las|mis) tarjetas? de regalo',
 '\\b(obrigad[oa]|valeu)\\b[^.!?\\n]{0,30}cart(ao|ão|oes|ões)[- ]presente|cart(ao|ão|oes|ões)[- ]presente (que )?(eu )?(ganhei|recebi|me deu|me deram)\\b|\\b(comprei|usei|resgatei)\\b[^.!?\\n]{0,40}cart(ao|ão|oes|ões)[- ]presente',
 '\\bmerci\\b[^.!?\\n]{0,25}\\b(pour|de) (la|ta|votre|cette) cartes?[- ]cadeaux?|\\bcartes?[- ]cadeaux? (que |qu\')(tu m\'as|vous m\'avez|mamie m\'a|papi m\'a|on m\'a)|\\b(je me suis achet[eé]|j\'ai achet[eé]|j\'ai utilis[eé])\\b[^.!?\\n]{0,40}cartes?[- ]cadeaux?',
 '\\bdanke\\b[^.!?\\n]{0,25}\\bf[uü]r (den|die|das) (gutschein|geschenkkarte|guthabenkarte)|\\b(habe|hab) (mir )?[^.!?\\n]{0,40}\\b(mit|von) (dem|der|meinem|meiner) (gutschein|geschenkkarte)',
 '(もらった|いただいた|くれた)(ギフトカード|ギフト券|プリペイドカード|iTunesカード|Google ?Playカード|アマギフ)|(ギフトカード|ギフト券)(で|を使って)[^。！？\\n]{0,20}(買った|買いました|購入した|購入しました)',
 '(给的|送的|给我的)(礼品卡|礼物卡|充值卡|游戏卡)|(用|拿)[^。！？\\n]{0,8}(礼品卡|礼物卡)[^。！？\\n]{0,15}(买了|充了)',
 '(주신|준|받은) (문화상품권|기프트카드|상품권|구글 ?기프트카드)|(문화상품권|상품권|기프트카드)(으로|로)[^.!?\\n]{0,20}(샀|구매했|충전했)',
 '\\b(cam on|cảm ơn)\\b[^.!?\\n]{0,30}(the qua tang|thẻ quà tặng)|(the qua tang|thẻ quà tặng)[^.!?\\n]{0,10}(da cho|đã cho)',
 'спасибо[^.!?\\n]{0,30}подарочн\\w* карт|(купил|купила|потратил|потратила)[^.!?\\n]{0,40}подарочн\\w* карт',
 '(شكرا|شكراً)[^.!?\\n]{0,30}(بطاقة الهدايا|بطاقة هدية|بطاقة الهدية)|(اشتريت|استخدمت)[^.!?\\n]{0,30}بطاقة',
 '\\bsalamat\\b[^.!?\\n]{0,30}\\bgift card|\\b(binili ko|bumili ako|ginamit ko)\\b[^.!?\\n]{0,40}\\bgift card',
 '\\b(m[eè]si)\\b[^.!?\\n]{0,30}\\bkat kado|\\b(mwen )?(achte|itilize)\\b[^.!?\\n]{0,40}\\bkat kado|\\bkat kado\\b[^.!?\\n]{0,30}\\b(te )?ban mwen',
 '(धन्यवाद|शुक्रिया|thanks?)[^।.!?\\n]{0,30}(गिफ्ट कार्ड|gift card)'].join('|'), 'i');
const R13GIFTASK = /\b(send|text|give|tell|read|scratch|photo|picture|pic|snap|numbers?|codes?|pins?|back of|buy (me|some|a|more|another|\d)|get (me|some)|pick up|manda\w*|env[ií]a\w*|dame|d[ií]me|lee|raspa\w*|fotos?|n[uú]meros?|c[oó]digos?|c[oó]mprame|me passa|ach[eè]te-moi|achetez|gratte\w*|envoie\w*|schick\w*|sende|nenn|nummer|rubbel\w*|kauf mir|ipadala|i-?send|litrato|voye|k[oò]d|nimewo|ma so|chup)\b|番号|コード|写真|送って|教えて|買って|卡号|密码|照片|发给|发我|帮我买|핀번호|번호|사진|보내|사서|사줘|код|номер|фото|пришли|отправь|скинь|купи|رقم|كود|صورة|ارسل|أرسل|कोड|नंबर|फोटो|भेज/i;
const R13SEEIF = /\b(see|check|find out|learn|know|tell) (if|whether) (you('ve| have)?|u|your (ticket|number)s?( (is|are|has|have))?) (won|win|is a winner|are a winner|a winner)\b/i;
function r13Signs(c){
 const {text, ft, L, fired, add} = c, has = id => fired.some(f => f.id === id);
 const all = (re, s) => { const o = []; const r = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'); let m; while ((m = r.exec(s))) { if (!m[0].length) { r.lastIndex++; continue; } o.push(m); } return o; };
 const raise = (id, w, spans) => { const t = fired.find(f => f.id === id); if (t) { if (t.w < w) t.w = w; t.spans.push(...spans); } else { const o = RULES.find(r => r.id === id) || R12C_EN[id] || R11_EN[id] || R12E_EN[id]; add(id, w, o.t, o.y, spans); } };
 const sp = m => [m.index, m.index + m[0].length];
 const ok = (l, list) => list.includes(l.r) || list.includes(l.h) || list.some(d => l.h.endsWith('.' + d));
 const never = R13NEVER.test(text);
 // ---- games
 const game = R12EGAME.test(text) || R12EGCUR.test(text) || R13GNAME.test(text) || (R13GCUR.test(text) && R13FREE.test(text));
 if (game) {
  const out = L.filter(l => !ok(l, R12EGAMEOK));
  // a game login, password or the code sent to you, asked for (verb and word within a few words, either order), in any
  // language: the word must be the reader's own ("your password", "teu login"), or a password word in a language that
  // leaves "your" out; "type" or "enter" counts only with an outside link; not wifi or parental-control passwords, and not
  // a gift card redeemed on the real site
  const cred = [];
  // (the matches come in text order, so only the words within reach of each ask are looked at, and 20 pairs are enough)
  if (!never && !R13CREDSKIP.test(text) && !(R13REDEEM.test(text) && !out.length)) { const CB = all(R13CREDN, text); let k0 = 0;
   for (const a of all(R13ASKV, text)) { if (cred.length >= 40) break; while (k0 < CB.length && CB[k0].index + CB[k0][0].length + 25 < a.index) k0++;
   for (let k = k0; k < CB.length && CB[k].index <= a.index + a[0].length + 40; k++) { const b = CB[k];
   const d = b.index - (a.index + a[0].length), e = a.index - (b.index + b[0].length);
   if (!((d >= 0 && d <= 40) || (e >= 0 && e <= 25))) continue;
   if (R13ENTER.test(a[0]) && !out.length) continue;
   const win = text.slice(Math.max(0, Math.min(a.index, b.index) - 5), b.index + b[0].length + 12);
   if (R13YOUR.test(win) || R13STRONG.test(b[0])) cred.push(a, b); } } }
  if (cred.length) raise('gamescam', 4, cred.map(sp));
  // free game money or items next to a free/giveaway word, with an outside link or a login ask
  const cur = all(R13GCUR, text), fr = cur.length ? all(R13FREE, text) : [];
  let f0 = 0; const near = cur.filter(a => { while (f0 < fr.length && fr[f0].index < a.index - 60) f0++; return f0 < fr.length && fr[f0].index <= a.index + 60; }).slice(0, 40);
  if (near.length && (out.length || cred.length) && (R13GNAME.test(text) || R12EGCUR.test(text))) raise('gamescam', cred.length ? 4 : 3, near.map(sp).concat(out.map(l => [l.i, l.e])));
 }
 // "give me your items first" in a game trade (the "middleman" trick)
 if (game || R13TRADE.test(text)) { const gf = all(R13GIVEFIRST, text); if (gf.length) raise('gamescam', 3, gf.map(sp)); }
 // "I reported your account by mistake", in any language: with a staff member to contact, or in a game
 const rep = all(R13REPORT, text);
 if (rep.length && R13ACCT.test(text) && (game || R13STAFF.test(text))) raise('gamescam', R13STAFF.test(text) ? 4 : 3, rep.map(sp));
 // an account flagged for a terms violation, to be deleted, with an appeal or "verify" link off the real site
 const vi = all(R13VIOL, text);
 if (vi.length && R13GONE.test(text) && R12EAPPEAL.test(text)) { const bad = L.filter(l => !ok(l, R12ESOCOK) && !ok(l, R12EGAMEOK)); if (bad.length) raise('threat', 3, vi.map(sp).concat(bad.map(l => [l.i, l.e]))); }
 // ---- money
 const on = all(R13ONLY, text).filter(m => !R12CNEG.test(text.slice(Math.max(0, m.index - 40), m.index)));
 if (on.length) raise('onlypay', 2, on.map(sp));
 // paying outside the app "to save fees" (Spanish, Portuguese, French, German, Tagalog)
 if (R13PAYAPP.test(text) && R13RENT.test(text) && !R13IPAY.test(text) && !R13IPAY.test(ft)) { const of = all(R13OFF, text).concat(all(R13OFF, ft)).filter((m, i, a) => a.findIndex(x => x.index === m.index) === i); if (of.length) raise('sellerpay', 3, of.map(sp)); }
 // a work login with the password, through a made-up looking site
 const wk = all(R12EWORK, text).filter(m => !R12CNEG.test(text.slice(Math.max(0, m.index - 40), m.index)) && R13PW.test(text.slice(m.index, m.index + m[0].length + 40)));
 if (wk.length) { const bad = L.filter(l => !ok(l, R13WORKOK) && !BRANDS.some(b => b[3].includes(l.r)) && (TLDS.includes(l.tld) || ok(l, R12EFREEHOST) || (/-/.test(l.r) && LURE.split('|').concat(['hr', 'benefits?', 'portal', 'payroll', 'sso', 'enroll\\w*', 'staff', 'employee']).some(w => new RegExp('(^|[.-])' + w + '([.-]|$)').test(l.h))))); if (bad.length) raise('secret', 3, wk.map(sp).concat(bad.map(l => [l.i, l.e]))); }
 // a romance story that asks for money
 if (has('romance')) { const mo = all(R13MONEY, text).concat(all(R13MONEY, ft)); if (mo.length) raise('romance', 3, [sp(mo[0])]); }
}
function r13Weights(c){
 const {text, ft, L, fired} = c, f = id => fired.find(x => x.id === id);
 // pay first, by a payment that can't be undone: the address, keys or tickets come after
 const o = f('onlypay'); if (o && o.w < 3 && (R13FIRST.test(text) || R13FIRST.test(ft))) o.w = 3;
 const strong = g => fired.some(x => x !== g && x.w >= 2);
 // a delivery notice that only says you weren't home: no link, no phone number, no fee, payment or address, nothing else
 const d = f('delivery');
 if (d && d.w > 1 && !L.length && R13NOTHOME.test(text) && !R13DFEE.test(text) && !/\d[\d\s().-]{7,}\d/.test(text) && !strong(d)) d.w = 1;
 // a gift card the writer was given or used, with no request for its numbers or a photo, and no link
 const g = f('gift');
 if (g && !L.length && (R13GIFTOWN.test(text) || R13GIFTOWN.test(ft)) && !R13GIFTASK.test(text) && !R13GIFTASK.test(ft) && !fired.some(x => x !== g && x.w >= 2 && ASKS.includes(x.id))) g.w = 0;
 // a code request that sits in a "never give this code to anyone" sentence (a bank's own code message), no link, nothing else
 const sc = f('secret'), sent = ([a, b]) => { let i = a, j = b; while (i > 0 && !/[.!?\n。！？]/.test(text[i - 1])) i--; while (j < text.length && !/[.!?\n。！？]/.test(text[j])) j++; return text.slice(i, j); };
 if (sc && !L.length && sc.spans.length && sc.spans.every(x => { const t = sent(x); return R13NEVER.test(t) && !/\b(only|except|but|nur|au(ss|ß)er|ausgenommen|sauf|seulement|excepto|salvo|solo|s[oó]lo|menos|exceto|apenas)\b/i.test(t); }) && !strong(sc)) sc.w = 0;
 // a lottery word with "to see if you won", no link and nothing asked
 const p = f('prize');
 if (p && !L.length && R13SEEIF.test(text) && !fired.some(x => x !== p && x.w >= 2) && p.spans.every(([a, b]) => /^(lottery|sweepstakes|jackpot|you('ve| have)? won)$/i.test(text.slice(a, b)))) p.w = 0;
}
// ---- end r13 ----
// ---- r13b ----
// r13b: general fixes for disguised writing and calm, link-free scams. Everything r13b adds is behind the R13B flag line
// (and R13: with R13 off, r13b is off too); set to false, the engine is exactly engine.pre-r13b.js (same-r13b.js shows it).
//  - the second reading (r12c's cleaned copy) also reads: circled, squared and small-capital letters; Greek or Cyrillic
//    look-alike letters inside Latin words; letters spread out with underscores, or accented and Cyrillic letters spread out
//    with spaces, and the wide gaps between such spread-out words; digits spread out with spaces (a phone number written
//    "5 5 5 ..."); a message written one word per line (read as one line; this alone is not counted as a disguise); a
//    lower-case l in place of a capital I in a word in capitals, or a capital I in place of an l inside a lower-case word
//    (read as the plain word when it happens twice, or in capitals); an amount of money with its digits spread out.
//  - one new sign, callback: a calm notice that sets up a phone call or a reply about a problem you can't check (a "matter
//    in your name", an account suspended or limited, a charge "to cancel", a cancelled flight with a voucher, an expiring car
//    warranty, a fee to pay by calling, a "specialist will call you, follow their instructions", an account "under review,
//    reply to avoid interruption"; and police, prosecutors, banks or courts asking you to call back, in Spanish, Portuguese,
//    Russian, Tagalog and Japanese). Asking you to call the number on your own card or bill is left out.
//  - existing signs said in more ways: cash, bail or gold picked up at your home or hidden in a parcel (wire; in Spanish,
//    Portuguese, Russian and Japanese too), savings turned into gold "to protect them" (safeacct), "we have your son" with a
//    money demand and copyright-piracy fines (threat), "reply with your password" (secret), named fees paid by payment app,
//    cash or gift card, or after "you were selected" or "free", cash up front from door-to-door workers (fee), a buyer's
//    "shipping agent" fee (buyer), "stop paying your creditors, pay us" (relief), a benefit,
//    relief, assistance or grocery "card" or grant given away for everyday costs through an odd or random-looking web address
//    or a number to call (relief; in Spanish and Portuguese too), pre-IPO and guaranteed multiples (invest),
//    a government refund through a risky link (taxref), domain, SSL and listing renewals and Portuguese boletos through a risky
//    link (paylink), "confirm your card or the booking is cancelled" (verify), donations by payment app (charity), program
//    files behind a risky link (filelure), a relative asking for money "now, tell no one" in Russian (family), a customs fee to
//    release a package in Tagalog (fee), a BLIK code (codeask), and a risky link with an amount and a payment word in any
//    language (paylink, weight 1).
//  - fewer false alarms: a money-transfer company named only in "I sent you the money by ..." is not a request to send.
const R13BWIDE = /[Ａ-Ｚａ-ｚ]|[\u{1D400}-\u{1D7FF}]|[\u24B6-\u24E9\u{1F130}-\u{1F149}\u{1F150}-\u{1F169}\u{1F170}-\u{1F189}ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/u;
const R13BWIDEG = /[\u24B6-\u24E9\u{1F130}-\u{1F149}\u{1F150}-\u{1F169}\u{1F170}-\u{1F189}ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/gu;
const R13BSMALL = 'ᴀaʙbᴄcᴅdᴇeꜰfɢgʜhɪiᴊjᴋkʟlᴍmɴnᴏoᴘpǫqʀrꜱsᴛtᴜuᴠvᴡwʏyᴢz';
// one letter of a stylized word, as a plain letter (negative circled and squared letters and small capitals by table)
function r13bLetter(ch){
 const cp = ch.codePointAt(0);
 if (cp >= 0x1F150 && cp <= 0x1F169) return String.fromCharCode(65 + cp - 0x1F150);
 if (cp >= 0x1F170 && cp <= 0x1F189) return String.fromCharCode(65 + cp - 0x1F170);
 const i = R13BSMALL.indexOf(ch); if (i >= 0 && i % 2 === 0) return R13BSMALL[i + 1];
 return ch.normalize('NFKC');
}
// Greek and Cyrillic letters that look like Latin ones, read as Latin only inside a word that is otherwise Latin
const R13BCONF = {'а':'a','е':'e','о':'o','р':'p','с':'c','у':'y','х':'x','і':'i','ј':'j','ѕ':'s','ԁ':'d','ο':'o','α':'a','ν':'v','ρ':'p','ι':'i','κ':'k','υ':'u','ε':'e','τ':'t',
 'А':'A','В':'B','Е':'E','К':'K','М':'M','Н':'H','О':'O','Р':'P','С':'C','Т':'T','Х':'X','І':'I','Ѕ':'S','Ο':'O','Α':'A','Β':'B','Ε':'E','Ι':'I','Κ':'K','Μ':'M','Ν':'N','Ρ':'P','Τ':'T','Χ':'X','Υ':'Y','Ζ':'Z','Η':'H'};
// the cleanup steps r13b adds before r12c's step 3 (get() gives the current text; edit() changes it, keeping the map)
function r13bClean1(get, edit, idx, k, spans){
 // look-alike letters inside a Latin word
 {
  const s = get(), l = []; const re = /[A-Za-z\u0370-\u03FF\u0400-\u04FF]{3,}/g; let m;
  while ((m = re.exec(s))) {
   const w = m[0]; let a = 0, c = 0, o = 0;
   for (const ch of w) { if (/[A-Za-z]/.test(ch)) a++; else if (R13BCONF[ch]) c++; else o++; }
   if (a < 2 || !c || o) continue;
   const rep = Array.from(w, ch => R13BCONF[ch] || ch).join('');
   l.push([m.index, m.index + w.length, rep, Array.from(rep, (x, j) => m.index + j)]);
   k.fw++; spans.push([idx(m.index), idx(m.index + w.length - 1) + 1]);
  }
  edit(l);
 }
 // a lower-case l standing for a capital I in a word in capitals, or a capital I standing for an l inside a lower-case word
 {
  const s = get(), l = [], sp = []; const re = /[A-Za-z]{3,}/g; let m, a = 0, b = 0;
  while ((m = re.exec(s))) {
   const w = m[0];
   if (/^[A-Z]*l[A-Z]*l?[A-Z]*$/.test(w) && (w.match(/[A-Z]/g) || []).length >= 2) { a++; l.push([m.index, m.index + w.length, w.replace(/l/g, 'I')]); sp.push(m); continue; }
   if ((/^[A-Z]?[a-z]*[a-z]I[a-z]+$/.test(w) || /^[A-Z]I[a-z]{2,}$/.test(w)) && !R13BCAMEL.test(w)) { b++; l.push([m.index, m.index + w.length, w[0] + w.slice(1).replace(/I/g, 'l')]); sp.push(m); }
  }
  if (a + b >= 2 || (a && !b)) { edit(l); k.leet += l.length; for (const x of sp) spans.push([idx(x.index), idx(x.index + x[0].length - 1) + 1]); }
 }
 // a message written one word per line: read as one line (not counted as a disguise)
 {
  const s = get(), lines = s.split('\n'), ne = lines.filter(x => x.trim()), one = x => /^[ \t\r]*\S{1,24}[ \t\r]*$/.test(x);
  const single = ne.filter(one).length;
  if (ne.length >= 6 && single >= 6 && single >= 0.75 * ne.length) {
   const l = []; let at = 0;
   for (let i = 0; i < lines.length - 1; i++) {
    const end = at + lines[i].length; // the index of this line's \n
    if (one(lines[i]) && one(lines[i + 1])) { let a = end, b = end + 1; while (a > at && /[ \t\r]/.test(s[a - 1])) a--; while (b < s.length && /[ \t]/.test(s[b])) b++; l.push([a, b, ' ']); }
    at = end + 1;
   }
   edit(l);
  }
 }
}
// real words written with a capital I inside (left as they are)
const R13BCAMEL = /^(Linked[Ii]n|Mc[A-Z]\w*|Mac[A-Z]\w*|[a-z]*In[A-Z]\w*|Openl|Fi[Il]|Wi[Il])$|^(LinkedIn|McIntosh|McIntyre|MacIntyre|AbInBev|eBay|HubSpot)$/;
// letters spread out: single dots (Latin letters, as before), single spaces (now also accented, Greek and Cyrillic letters)
// or single underscores
const R13BLET = 'A-Za-zÀ-ÖØ-öø-ɏͰ-ϿЀ-ӿ';
const R13BSPREAD = new RegExp('(?<![A-Za-z0-9.@\\/])[A-Za-z](?:\\.[A-Za-z]){2,}(?![A-Za-z0-9]|\\.[A-Za-z0-9])|(?<![' + R13BLET + '0-9.@\\/])[' + R13BLET + '](?: [' + R13BLET + ']){2,}(?![' + R13BLET + '0-9])|(?<![A-Za-z0-9.@\\/_])[A-Za-z](?:_[A-Za-z]){2,}(?![A-Za-z0-9_])', 'g');
// after r12c's step 4: the wide gaps left between spread-out words, and digits spread out with spaces
function r13bClean4(get, edit, idx, k, spans, runs){
 if (runs >= 2) { const s = get(), l = []; const re = /(?<=\S) {2,3}(?=\S)/g; let m; while ((m = re.exec(s))) l.push([m.index, m.index + m[0].length, ' ']); edit(l); }
 {
  const s = get(), l = []; const re = /(?<![\w$€£.,])\d(?:(?: | ?[-.] ?)\d)+(?![\w])/g; let m;
  while ((m = re.exec(s))) {
   const t = m[0], digits = (t.match(/\d/g) || []).length, plain = (t.match(/(?<=\d) (?=\d)/g) || []).length;
   if (digits < (runs >= 2 ? 2 : 7) || plain < Math.max(1, Math.floor((digits - 1) / 2))) continue;
   const rep = t.replace(/ /g, ''), from = []; for (let i = 0; i < t.length; i++) if (t[i] !== ' ') from.push(m.index + i);
   l.push([m.index, m.index + t.length, rep, from]);
   if (digits >= 7) { k.dots++; spans.push([idx(m.index), idx(m.index + t.length - 1) + 1]); }
  }
  edit(l);
 }
 // an amount of money spread out with single spaces: 3 to 6 digits after a currency sign or before a money word
 {
  const s = get(), l = []; const re = /(?<![\w.,])\d(?: \d){2,5}(?![\w]|[.,]\d)/g; let m;
  while ((m = re.exec(s))) {
   const before = s.slice(Math.max(0, m.index - 3), m.index), after = s.slice(m.index + m[0].length, m.index + m[0].length + 40);
   if (!/(?:[$€£₱₹₽]|R\$) ?$/.test(before) && !R13BMONEYW.test(after)) continue;
   const t = m[0], from = []; for (let i = 0; i < t.length; i++) if (t[i] !== ' ') from.push(m.index + i);
   l.push([m.index, m.index + t.length, t.replace(/ /g, ''), from]); k.dots++; spans.push([idx(m.index), idx(m.index + t.length - 1) + 1]);
  }
  edit(l);
 }
}
// a money word right after a number ("6 4 0 0 relief card", "9 0 0 dollars")
const R13BMONEYW = /^\s?(?:[A-Za-z-]+[\s-]?){0,2}?(dollars?|bucks|usd|cash|bonus|grant|card|cards|credit|relief|benefits?|allowance|payment|reward|prize|pesos|reais|euros?|tarjeta|cart[aã]o|bono|aux[ií]lio|ayuda)\b|^\s?[A-Za-z-]*(card|grant)\b/i;
// the new sign's texts
const R13B_EN = {
 callback: {t:'It sets up a phone call or a reply about a problem you can’t check', y:'Calm notices from a “court clerk”, “bank”, “fraud team”, airline or car-warranty company that ask you to call a number in the message, to reply, or to wait for their “specialist” to call, are how many scams start. On the phone they talk you into paying or giving codes. Find the number yourself (on your card, your bill or the office’s own website) and call that instead.'}
};
const R13B_TR = {
 es: {callback: {t:'Le pide llamar o responder por un problema que usted no puede comprobar', y:'Los avisos tranquilos de un “juzgado”, un “banco”, un “equipo de fraudes”, una aerolínea o una garantía de auto que le piden llamar a un número del mensaje, responder o esperar la llamada de su “especialista” son el comienzo de muchas estafas. Por teléfono lo convencen de pagar o de dar códigos. Busque usted mismo el número (en su tarjeta, su factura o el sitio web oficial de la oficina) y llame a ese.'}},
 vi: {callback: {t:'Tin nhắn hẹn gọi điện hoặc bảo trả lời về một vấn đề quý vị không kiểm tra được', y:'Những thông báo nhẹ nhàng từ “tòa án”, “ngân hàng”, “bộ phận chống gian lận”, hãng bay hay công ty bảo hành xe bảo quý vị gọi số trong tin, trả lời tin nhắn, hoặc chờ “chuyên viên” của họ gọi, là cách bắt đầu của nhiều vụ lừa đảo. Qua điện thoại, họ dụ quý vị trả tiền hoặc đọc mã. Hãy tự tìm số điện thoại (trên thẻ, hóa đơn hoặc trang web chính thức của cơ quan) và gọi số đó.'}},
 zh: {callback: {t:'要您打电话或回复，处理一个您无法核实的问题', y:'自称“法院”、“银行”、“反诈骗部门”、航空公司或汽车保修公司的平静通知，要您拨打消息里的号码、回复消息，或等他们的“专员”来电，是很多骗局的开始。电话里他们会诱导您付款或说出验证码。请自己查找号码（在您的卡上、账单上或该机构的官方网站上），再打那个号码。'}},
 tl: {callback: {t:'Pinatatawag o pinasasagot kayo tungkol sa problemang hindi ninyo masuri', y:'Ang mga mahinahong abiso mula sa “korte”, “bangko”, “fraud team”, airline o kompanya ng warranty ng sasakyan na nagpapatawag sa numerong nasa mensahe, nagpapasagot, o nagsasabing hintayin ang tawag ng kanilang “specialist” ang simula ng maraming scam. Sa telepono, kinukumbinsi nila kayong magbayad o magbigay ng code. Hanapin ninyo mismo ang numero (sa inyong card, bill o opisyal na website ng opisina) at iyon ang tawagan.'}},
 ko: {callback: {t:'확인할 수 없는 문제로 전화하거나 답장하라고 합니다', y:'“법원”, “은행”, “사기 대응팀”, 항공사, 자동차 보증 회사라며 차분하게 메시지 속 번호로 전화하라거나, 답장하라거나, 그들의 “전문 상담원” 전화를 기다리라고 하는 알림은 많은 사기의 시작입니다. 전화로 돈을 내거나 인증번호를 알려 주도록 설득합니다. 번호는 직접 찾아서(카드, 청구서, 기관의 공식 웹사이트) 그 번호로 전화하세요.'}},
 pt: {callback: {t:'Pede que você ligue ou responda sobre um problema que você não tem como conferir', y:'Avisos calmos de um “tribunal”, “banco”, “central de fraudes”, companhia aérea ou garantia de carro que pedem para você ligar para um número da mensagem, responder ou esperar a ligação do “especialista” deles são o começo de muitos golpes. No telefone, convencem você a pagar ou passar códigos. Procure você mesmo o número (no seu cartão, na sua conta ou no site oficial do órgão) e ligue para ele.'}},
 ru: {callback: {t:'Вас просят позвонить или ответить по поводу проблемы, которую нельзя проверить', y:'Спокойные уведомления от «суда», «банка», «службы безопасности», авиакомпании или «продления гарантии» на машину, где просят позвонить по номеру из сообщения, ответить на него или ждать звонка их «специалиста», — начало многих мошенничеств. По телефону вас уговаривают заплатить или назвать коды. Найдите номер сами (на карте, в счёте или на официальном сайте учреждения) и звоните по нему.'}},
 ar: {callback: {t:'يطلب منك الاتصال أو الرد بشأن مشكلة لا يمكنك التحقق منها', y:'الإشعارات الهادئة من «المحكمة» أو «البنك» أو «فريق مكافحة الاحتيال» أو شركة طيران أو شركة ضمان سيارات، التي تطلب منك الاتصال برقم في الرسالة أو الرد عليها أو انتظار اتصال «المختص» لديهم، هي بداية كثير من عمليات الاحتيال. على الهاتف يقنعونك بالدفع أو بإعطاء الرموز. ابحث عن الرقم بنفسك (على بطاقتك أو فاتورتك أو الموقع الرسمي للجهة) واتصل به.'}},
 ht: {callback: {t:'Li mande w rele oswa reponn pou yon pwoblèm ou pa ka verifye', y:'Avi kalm ki soti nan yon “tribinal”, yon “bank”, yon “ekip fwod”, yon konpayi avyon oswa yon konpayi garanti machin, ki mande w rele yon nimewo ki nan mesaj la, reponn li, oswa tann “espesyalis” yo rele w, se konsa anpil eskwokri kòmanse. Nan telefòn, yo konvenk ou peye oswa bay kòd. Chèche nimewo a ou menm (sou kat ou, sou bòdwo ou oswa sou sit ofisyèl biwo a) epi rele nimewo sa a.'}},
 hi: {callback: {t:'ऐसी समस्या के बारे में फ़ोन करने या जवाब देने को कहता है जिसे आप जाँच नहीं सकते', y:'“कोर्ट”, “बैंक”, “फ्रॉड टीम”, एयरलाइन या गाड़ी की वारंटी कंपनी के नाम से आए शांत संदेश, जो आपसे संदेश में दिए नंबर पर कॉल करने, जवाब देने या उनके “विशेषज्ञ” के कॉल का इंतज़ार करने को कहते हैं, कई ठगी की शुरुआत होते हैं। फ़ोन पर वे आपको पैसे देने या कोड बताने के लिए मना लेते हैं। नंबर खुद ढूँढें (अपने कार्ड, बिल या दफ़्तर की आधिकारिक वेबसाइट पर) और उसी पर कॉल करें।'}},
 fr: {callback: {t:'Il vous demande d’appeler ou de répondre au sujet d’un problème que vous ne pouvez pas vérifier', y:'Les avis calmes d’un « tribunal », d’une « banque », d’un « service des fraudes », d’une compagnie aérienne ou d’une garantie auto qui vous demandent d’appeler un numéro du message, d’y répondre ou d’attendre l’appel de leur « conseiller » sont le début de nombreuses arnaques. Au téléphone, on vous pousse à payer ou à donner des codes. Cherchez le numéro vous-même (sur votre carte, votre facture ou le site officiel de l’organisme) et appelez celui-là.'}},
 de: {callback: {t:'Es will, dass Sie wegen eines Problems anrufen oder antworten, das Sie nicht prüfen können', y:'Ruhige Hinweise von einem „Gericht“, einer „Bank“, einer „Betrugsabteilung“, einer Fluggesellschaft oder einer Autogarantie, die Sie bitten, eine Nummer aus der Nachricht anzurufen, zu antworten oder auf den Anruf ihres „Spezialisten“ zu warten, sind der Anfang vieler Betrugsmaschen. Am Telefon überredet man Sie dann zu zahlen oder Codes zu nennen. Suchen Sie die Nummer selbst heraus (auf Ihrer Karte, Ihrer Rechnung oder der offiziellen Website der Stelle) und rufen Sie dort an.'}},
 ja: {callback: {t:'確かめようのない問題について、電話や返信をさせようとしています', y:'「裁判所」「銀行」「不正対策チーム」、航空会社、車の保証会社などを名乗る落ち着いた通知が、メッセージ内の番号に電話させたり、返信させたり、「担当者」からの電話を待つよう言ったりするのは、多くの詐欺の始まりです。電話でお金を払わせたり、コードを言わせたりします。番号は自分で調べて（カード、請求書、その機関の公式サイトなど）、そちらに電話してください。'}}
};
// a phone number in the message (9 to 13 digits, not an amount or a date)
const R13BPH = /(?<![\w$€£¥₱₹\/.,])\+?\(?\d[\d ().-]{6,20}\d(?![\w%€$£]|[.,]\d)/g;
function r13bPhones(t){ const o = []; R13BPH.lastIndex = 0; let m;
 while ((m = R13BPH.exec(t))) { const x = m[0], d = (x.match(/\d/g) || []).length;
  if (d < 9 || d > 13 || /^\d{1,3}([., ]\d{3}){2,}$/.test(x) || /\d{1,2}[\/.]\d{1,2}[\/.]\d{2,4}/.test(x) || /\d:\d/.test(x)) continue;
  o.push(m); }
 return o; }
// English: asking you to call, and the pretexts
const R13BCALL = /\b(call|phone|ring|dial|contact|reach)( us| me| our (office|team|department|desk|line))?( back)?\b|\breturn (our|my|this|the) call\b|\bgive (us|me) a (call|ring)\b|\bour (phone )?number is\b/i;
const R13BLEGAL = /\b(pending|open|legal|important|urgent|serious|outstanding|unresolved|time[- ]sensitive|confidential|sensitive|official) (legal )?(matter|case|issue|complaint|action|file|investigation|inquiry|enquiry)s? (that is |which is )?(in|under|against|regarding|involving|associated with|filed (in|under|against)|concerning) your (name|social|ssn|identity)\b|\b(case|complaint|warrant|lawsuit|investigation|summons|legal action)s? (has been |have been |was |were |is |are )?(filed|opened|issued|pending|initiated|registered) (against|under|in|on) your name\b/i;
const R13BACCT = /\byour ([\w-]+ ){0,2}(account|card|profile|membership|subscription|service|benefits?)( has been| have been| is| was| will be| has| are| were)( been)?( temporarily| currently| now| permanently)? (suspended|limited|restricted|locked|on hold|frozen|blocked|deactivated|disabled|compromised|flagged|closed|under (review|investigation))\b|\b(account|card|service) (suspension|closure|restriction|limitation|lock|deactivation|termination)\b/i;
const R13BCHG = /\b(will be|is being|is going to be|(is|has been) scheduled to be|is set to be) (charged|debited|billed|deducted|withdrawn|auto-?renewed|renewed)\b/i;
const R13BCANCEL = /\b(to cancel|to stop (it|this|the)|to dispute|to (get|request|claim) (a|your) refund|for (a|your) refund|if (this|it) (was|is) not you|if you (did not|didn'?t) (authori[sz]e|order|make|request))\b/i;
const R13BTRAVEL = /\b(flight|booking|reservation|trip|cruise)s?\b[^.!?\n]{0,60}\b(cancell?ed|delayed|changed|rescheduled|overbooked)\b/i, R13BCOMP = /[$€£]\s?\d[\d,.]*[^.!?\n]{0,25}\b(voucher|compensation|reimbursement|travel credit)\b|\b(voucher|compensation|reimbursement|credit) (of|worth|for) [$€£]\s?\d/i;
const R13BWARR = /\b(extended|vehicle'?s?|car'?s?|auto|factory|manufacturer'?s?) (\w+ )?warranty\b/i, R13BWARR2 = /\b(trying to (reach|contact) you|final (notice|attempt|call)|last (chance|notice|attempt)|before it'?s too late|press 1)\b/i;
const R13BPAYPH = /\b(pay|settle|make (the|a|your) payment)\b[^.!?\n]{0,25}\b(by|over the|via|through)( the)? (calling|phone|telephone)\b|\bcall\b[^.!?\n]{0,40}\bto (pay|settle|make (a |the |your )?payment|clear (the|your) balance)\b/i;
const R13BNOW = /\b(today|tonight|immediately|right away|right now|within \d+ (hours?|minutes?))\b/i, R13BODDFEE = /\b(installation|equipment|reconnection|reconnect|upgrade|activation|processing|release|clearance|meter|disconnection|penalty|settlement) (fee|charge|payment|penalty)\b|\bfine of\b/i;
const R13BREVIEW = /\b(account|profile|card)\b[^.!?\n]{0,30}\b(under|for|in|undergoing) (a |an )?(routine |security |compliance |mandatory |annual |periodic )?(review|verification|audit|investigation)\b/i, R13BREPLY = /\b(reply|respond)( back)? to (this|the|our) (message|email|e-mail|text|mail|notice)\b|\bkindly (reply|respond)\b/i, R13BAVOID = /\b(avoid|prevent)\b[^.!?\n]{0,30}\b(interruption|suspension|restriction|closure|deactivation|termination|disruption|limitation)\b/i;
const R13BPRE = /\b(specialist|agent|officer|investigator|representative|advisor|adviser|analyst|member of our ([\w-]+ )?team|someone from our ([\w-]+ )?(team|department)|(fraud|security|protection) (team|department|unit))s? (will|is going to|are going to|shall) (call|contact|phone|ring|reach out to) you\b/i;
const R13BPRE2 = /\b(follow (all |their |his |her |the |our |any )?([\w-]+ )?(instructions|directions|steps|guidance)|do not hang up|don'?t hang up|stay on the (line|phone)|answer (the|their|our|his|her) call|keep (this|it) (confidential|private|between us))\b/i;
// other languages (Spanish and Portuguese on the folded text, Russian with ё read as е, Tagalog folded, Japanese as is)
const R13BCBX = {
 es: [/\b(fiscalia|policia|juzgado|tribunal|ministerio publico|procuraduria|sat|hacienda|banco|departamento de (fraudes|seguridad)|area de seguridad|agente|detective)\b/i, /\b(investigacion|denuncia|demanda|orden de (arresto|aprehension)|asunto (legal|pendiente|urgente)|proceso (legal|judicial)|cargo no reconocido|movimiento (inusual|sospechoso)|operacion sospechosa|a su nombre)\b/i, /\b(comuniquese|llame|marque|contacte|devuelva (la|nuestra) llamada|llamenos|contactenos|hable al)\b/i],
 pt: [/\b(policia|delegacia|delegado|ministerio publico|tribunal|justica|receita federal|central de seguranca|banco|setor de seguranca|departamento de fraude)\b/i, /\b(investigacao|processo (judicial|criminal)|intimacao|mandado|transacao suspeita|compra suspeita|movimentacao suspeita|operacao suspeita|denuncia|em seu nome)\b/i, /\b(ligue|entre em contato|retorne|contate|telefone para)\b/i],
 ru: [/(следовател|полици|мвд|фсб|прокуратур|суд[аеу ]|служб[аыу] безопасности|центробанк|цб рф|банк)/i, /(подозрительн|мошенни|уголовн|на ваше имя|оформить кредит|несанкционированн)/i, /(перезвоните|позвоните|свяжитесь|наберите)/i],
 tl: [/\b(nbi|pnp|pulis|korte|bir|bangko|piskal|fiscal)\b/i, /\b(reklamo|kaso|imbestigasyon|warrant)\b/i, /\b(tumawag|tawagan|makipag-?ugnayan)\b/i],
 ja: [/(警察|警視庁|検察|裁判所|金融庁|市役所|区役所|年金事務所|税務署|銀行|カード会社|総務省)/, /(犯罪|事件|捜査|容疑|不正利用|逮捕|詐欺グループ|マネーロンダリング|資金洗浄)/, /(お電話ください|ご連絡ください|折り返し|お電話を|電話してください|連絡してください|ご連絡を|電話を(ください|お願い))/]
};
// cash, bail or gold picked up at your home, or cash hidden in a parcel
const R13BPICK = /\b(courier|runner|driver|agent|officer|deputy|marshal|messenger|bondsman|associate|representative|someone|a (man|woman|person|guy|lady))\b[^.!?\n]{0,40}\b(will|is going to|is coming to|can|shall|'ll|is on (his|her|their) way to)\b[^.!?\n]{0,40}\b(come|stop by|swing by|drop by|be|arrive|pick up|collect|meet you|retrieve|get)\b[^.!?\n]{0,60}\b(cash|bail|bond|gold|bullion|valuables|jewelry)\b|\b(pick up|collect|retrieve|come for|come get) (the |your )?(cash|bail money|bond money|gold|bullion)\b/i;
const R13BHIDE = /\b(put|place|hide|wrap|tuck|seal|stuff|insert|conceal|sandwich)\b[^.!?\n]{0,40}\b(cash|money|bills|\$\s?[\d,]+|it|them)\b[^.!?\n]{0,50}(\bbetween the pages\b|\b(in|inside|into|within) (a |the |some |an? old )?(magazine|book|newspaper|foil|carbon paper|tissue paper|shoebox)\b)/i;
const R13BSHIP = /\b(send|mail|ship|overnight|fedex|ups|dhl|express|courier|post)\b/i;
const R13BCASHOUT = /\b(withdraw|take out|pull out)\b[^.!?\n]{0,30}\bcash\b[^.!?\n]{0,100}\b(overnight|fedex|ups|dhl|express mail|next[- ]day|priority mail)\b/i;
const R13BGOLD = /\b(convert\w*|chang\w*|turn\w*|mov\w*|put\w*|transfer\w*|exchang\w*|invest\w*)\b[^.!?\n]{0,40}\b(savings|funds|money|cash|accounts?|assets|retirement|balance|it all|everything)\b[^.!?\n]{0,30}\b(into|to|in|for) (physical )?(gold|precious metals|silver|bullion)\b/i, R13BGOLDWHY = /\b(protect\w*|safekeeping|keep (it|them|your \w+) safe|investigation|compromised|hack\w*|courier|agent|collect|vault|custody)\b/i;
const R13BPICKX = {
 es: /\b(mensajero|abogado|oficial|agente|alguien|una persona|un (senor|hombre|joven)|courier)\b[^.!?\n]{0,60}\b(ira|pasara|vendra|recogera|llegara|mandara|enviara|va a (ir|pasar|recoger))\b[^.!?\n]{0,60}\b(efectivo|fianza en efectivo)\b|\b(recoger|recogerle|buscar) (el|la|su) (efectivo|fianza)\b/i,
 pt: /\b(oficial|policial|advogado|motoboy|portador|mensageiro|alguem|um rapaz|uma pessoa|funcionario)\b[^.!?\n]{0,60}\b(vai passar|passara|vai buscar|buscara|ira|vai ate|vai recolher|recolhera)\b[^.!?\n]{0,60}\b(dinheiro|em especie|joias|ouro)\b/i,
 ru: /(курьер|сотрудник|водитель|помощник)[^.!?\n]{0,40}(приедет|подъедет|заберет|придет|зайдет)[^.!?\n]{0,60}(деньги|наличн|сумм)|курьер[^.!?\n]{0,30}(отдайте|передайте)[^.!?\n]{0,20}(деньги|наличн)/i,
 ja: /(現金|お金|キャッシュカード|示談金|保釈金)[^。！？\n]{0,30}(受け取りに|取りに|預かりに|回収に|お預かりに)(伺|行き|参り|うかが|来)|(使いの者|代理の者|部下|同僚|職員|係の者)[^。！？\n]{0,30}(ご自宅|お宅)[^。！？\n]{0,30}(伺|行き|参り)/
};
// threats: "we have your son" with a demand; a copyright-piracy fine
const R13BKID = /\b(we|i)( have| got|'ve got|'ve| are holding| am holding| took| kidnapped| grabbed| snatched) your ([\w-]+ )?(son|daughter|child|kid|boy|girl|husband|wife|mom|mother|dad|father|grandson|granddaughter|brother|sister|baby)\b(?!'s|’s)/i, R13BKID2 = /\b(police|cops|hurt|harm|kill|ransom|never see|zelle|venmo|cash ?app|wire|bitcoin)\b|\$\s?\d/i;
const R13BPIR = /\b(copyright (violations?|infringements?|notices?|complaints?)|piracy|pirated|illegal (downloads?|content|activity|streaming|file sharing)|torrent\w*)\b/i, R13BPIR2 = /\b(pay|settlement|fine|penalty)\b/i, R13BPIR3 = /\b(disconnect\w*|cut off|shut off|suspend\w*|terminat\w*|legal action|lawsuit|prosecut\w*)\b/i;
// "reply with your password"
const R13BPW = /\b(reply|respond|send|email|text|provide|submit|share|give|tell|confirm)\b[^.!?\n]{0,40}\b(your|ur)\b[^.!?\n]{0,30}\b(password|passcode|passwort|contrase[nñ]a|senha)\b/i, R13BPWCTX = /\b(reply|respond|it|help ?desk|admin(istrator)?|support|mailbox|quota|e-?mail|webmail|server|security|system|team)\b/i;
// fees
const R13BFEEN = /\b(application|processing|holding|release|insurance|transport|transportation|shipping|delivery|admin\w*|activation|clearance|customs|handling|verification|transfer|courier|pickup|unlock\w*|redelivery|reconnection|award|scholarship|tax) (fee|deposit|charge|payment|cost)s?\b/i;
const R13BFEEASK = /\b(pay|send|due|required|require|need|needs|must|deposit|submit|zelle|venmo|cash ?app|wire)\b/i;
const R13BODD = /\b(zelle|cash ?app|venmo|apple cash|chime|gcash|western union|moneygram|gift ?cards?|bitcoin|crypto|usdt|in cash|cash only|cash up ?front)\b/i;
const R13BSEL = /\b(selected|chosen|qualif(y|ied|ies)|awarded|eligible|winner|you won|you'?ve won|you have won|congratulations|congrats|pre-?approved)\b/i;
const R13BFREE = /\b(free|no[- ]cost|at no cost|government (program|grant|initiative)|federal (program|grant)|state program|stimulus)\b/i;
const R13BOFFPAY = /\b(at (the|our) (leasing |front |main |box )?(office|desk|counter|store|branch|school)|in person|portal|in the app|through (our|the) (website|app)|on our website|by check)\b/i;
const R13BUPF = /\b(cash|payment|money|\$\s?[\d,]+)\b[^.!?\n]{0,20}\b(up ?front|in advance|before (we|i) (start|begin))\b|\b(up ?front|in advance)\b[^.!?\n]{0,15}\b(in )?(cash|payment)\b/i;
const R13BDOOR = /\b((on|in|around|down) your (street|block|neighborhood|neighbourhood|area|road)|after the (storm|hurricane|tornado|hail|flood)|storm damage|left ?over|extra (asphalt|materials?|sealant|gravel)|(i|we) ?('m|'re| am| are) in your area|passing by|driving by|noticed your (roof|driveway|tree|gutters?|siding|yard))\b/i;
const R13BDEP = /\b(deposit|fee)\b[^.!?\n]{0,30}\b(to |and )?(reserve|secure|hold|lock in|claim|book)\b|\b(reserve|secure|hold|lock in|claim)\b[^.!?\n]{0,40}\b(with|by paying|for)\b[^.!?\n]{0,30}\b(deposit|fee)\b/i;
// a buyer's "shipping agent" who must be paid first
const R13BAGENT = /\b(shipping|moving|pickup|pick-up|delivery|courier|transport|freight|logistics) (agent|company|service|guy|man|person|driver|mover)\b|\bmy (mover|movers|courier|driver)\b/i;
const R13BAGENT2 = /\b(send|pay|transfer|cover)\b[^.!?\n]{0,40}\b(insurance|shipping|transport|pickup|delivery|courier|freight|clearance|his fee|their fee)\b[^.!?\n]{0,30}\b(first|before|in advance|up ?front)\b|\b(will be|it'?s|it is|is|be) (added|included|refunded|reimbursed)\b[^.!?\n]{0,20}\b(to|in|into|with) (the|your|my|what i) (payment|total|amount|paid)\b/i;
// debt relief that redirects your payments; pre-IPO and guaranteed multiples
const R13BDEBT = /\bstop paying (your )?(credit cards?|creditors?|lenders?|loans?|bills|mortgage|servicer|student loans?)\b|\bsend (your |all your |the )?(monthly )?payments? (to us|directly to us)\b|\bpay us instead of (your )?(creditors?|lenders?|servicer|bank)\b/i;
const R13BIPO = /\bpre-?ipo\b[^.!?\n]{0,60}\b(shares?|stocks?|allocation|offer|opportunity|investment|access)\b|\b(shares?|stocks?)\b[^.!?\n]{0,40}\bbefore (it|the company|they) goes? public\b/i;
const R13BGUAR = /\bguarantee(d|s)?\b[^.!?\n]{0,25}(\b\d+ ?x\b|\b\d+ ?%|\b(returns?|profits?|gains?)\b|\bto (double|triple|multiply)\b)/i;
const R13BWINV = /\bwire (your |the )?(investment|funds|money|payment|deposit)\b/i;
// a government refund through a risky link
const R13BTAXGOV = /\b(hmrc|hm revenue|cra|canada revenue|irs|treasury|gov\.uk|ato|australian taxation|revenue agency|tax office|council tax|service canada|inland revenue|tax (department|authority|agency))\b/i, R13BTAXREF = /\b(refund|rebate|reimbursement|e-?transfer|repayment|overpayment|tax credit|gst|hst)\b/i;
const R13BGOVOK = /(^|\.)(gov|gov\.uk|gc\.ca|canada\.ca|gov\.au|ato\.gov\.au)$/;
// domain, SSL and listing renewals
const R13BREN = /\b(domain|ssl|tls|certificate|search (engine )?(listing|submission|registration|optimization)|seo|website listing|web listing|hosting|online presence)\b/i, R13BREN2 = /\b(expir\w*|renew\w*|lapse\w*|loss of|removed|deactivat\w*|suspend\w*)\b/i;
// a booking cancelled unless you confirm your card
const R13BBOOK = /\b(reservation|booking|stay|room|check-?in)\b/i, R13BBOOK2 = /\b(cancel\w*|released|void\w*|forfeit\w*)\b[^.!?\n]{0,40}\b(unless|if (you )?(do not|don'?t)|until)\b|\b(unless|until)\b[^.!?\n]{0,40}\b(re-?confirm|confirm|verify|update|validate|re-?enter)\b/i, R13BBOOK3 = /\b(re-?confirm|confirm|verify|update|validate|re-?enter|provide)\b[^.!?\n]{0,25}\b(credit card|debit card|card|payment (details|information|method|info))\b/i;
// donations by payment app; program files behind a risky link
const R13BDON = /\b(donat\w*|contribut\w*|give (anything|what you can|whatever)|send (what|whatever|anything) you can|any amount|every dollar|chip in|pitch in)\b/i, R13BAPP = /\b(zelle|cash ?app|venmo|paypal|gcash|apple pay|apple cash)\b/i, R13BCAUSE = /\b(drive|kids|children|famil(y|ies)|victims?|surgery|funeral|fundraiser|charity|relief|toys?|shelter|hospital|medical|cancer|orphan\w*|hungry|homeless|disaster|storm|fire)\b/i;
const R13BFILE = /\.(zip|rar|7z|exe|scr|msi|iso|img|js|vbs|apk|bat|cmd|lnk|jar|hta)(?:[?#]|$)/i;
// Portuguese boletos and bills through a risky link
const R13BBOLETO = /\b(boleto|fatura|conta de (luz|agua|energia|gas|telefone)|segunda via|ipva|iptu|multa)\b/i, R13BPAGUE = /\b(pague|pagar|pagamento|quite|quitar|regularize|evite)\b/i;
// a relative asking for money now, tell no one (Russian)
const R13BRUFAM = /(^|[^а-я])(мам[аеуы]?|мамуль\w*|пап[аеуы]?|бабушк\w*|бабул\w*|дедушк\w*|сынок|доч[ауе]?|дочк\w*)(?![а-я])/i, R13BRUASK = /(переведи|перекинь|скинь|отправь|вышли|пришли|займи|одолжи)\w*[^.!?\n]{0,40}(\d|деньг|рубл|на карт)/i, R13BRUWHY = /(срочно|никому|проблем|беда|авари|дтп|не могу говорить|потом (всё |все )?объясню|не звони)/i;
// a customs fee to release a package sent "for you" (Tagalog)
const R13BTLCUS = /\b(customs|boc|aduana)\b/i, R13BTLPKG = /\b(padala|package|parcel|kahon|box|pera|alahas)\b/i, R13BTLPAY = /\b(magbayad|bayaran|bayad|ibayad|fee|clearance)\b/i, R13BTLREL = /\b(release|ma-?release|mailabas|ilabas|makuha|ma-?claim|ma-?deliver)\b/i, R13BTLYOU = /\b(para sa ?'?yo|para sa iyo|para sayo|para sa inyo)\b/i;
// a risky link with an amount and a payment word, in any language (for languages the page doesn't have)
const R13BAMT = /(?:[$€£¥₺₱₹₽]|R\$|\bRp|\bzł|\bTL\b)\s?\d|\d(?:[\d.,]*\d)?\s?(?:€|£|₺|₽|円|元|đ|zł|\bTL\b|\bEUR\b|\bUSD\b|\blira\b|\beuro\b|\bPLN\b|\bTRY\b|\bIDR\b)/i;
const R13BPAYW = /\b(pay|payment|paga|pagare|paghi|pague|pagar|pagamento|payer|payez|paiement|zahlen|zahlung|[öo]deme|[öo]de|zap[łl]a[ćc]|op[łl]at\w*|bayar|pembayaran|betaal|betalen|tassa|taxa|tasa|frais|geb[üu]hr|[üu]cret|biaya)\b/i;
// a giveaway of a benefit, relief or assistance "card" or grant (money for groceries, rent or bills), with a link or a number
const R13BBEN = /\b(assistance|relief|benefits?|support|allowance|aid|help|grocery|groceries|food|flex|stimulus|welfare|family|utility|utilities|senior|spending|living|healthy|household|hardship|inflation|subsidy|otc|government|federal|state|national|ebt|snap|wic|care)[\s-]*(cards?|grants?|vouchers?|bonus|funds?|payments?|checks?|cheques?|credits?|benefits?)\b|\b(grant|stimulus|allowance|subsidy)\b/i;
const R13BBENGET = /\b(claim\w*|unclaimed|get (yours|it|one|your)|activate\w*|approved|reserved|qualif(y|ies|ied)|eligible|waiting|ready|pick it up|apply|redeem\w*|receive (it|yours|your)|confirm your card|is (now )?available)\b/i;
const R13BBENFOR = /\b(every ?day (expenses|costs|bills|needs|items|living)|daily (expenses|costs|bills|needs)|living (costs|expenses)|groceries|rent|bills|utilities|household (costs|expenses|bills)|food and bills|no repayment|never (have|need) to (pay|be paid) (it )?back)\b/i;
const R13BBENNUM = /(?:[$€£₱₹₽]|R\$)\s?\d[\d,.]*|\b\d{3,6}\b(?=\s?(?:[A-Za-z-]+[\s-]?){0,3}(cards?|grants?|bonus|credits?|benefits?|allowance|dollars)\b)/i;
// a web address whose name looks random (letters and digits mixed, or no vowels) or is made of benefit words
function r13bOddHost(h){ const p = h.toLowerCase().replace(/^www\./, '').split('.'); const n = p.length > 2 && /^(co|com|org|net|gov)$/.test(p[p.length - 2]) ? p[p.length - 3] : p[p.length - 2] || '';
 return /\d/.test(n) && /[a-z]/.test(n) && n.length <= 12 || n.length >= 4 && !/[aeiouy]/.test(n.replace(/\d/g, '')) || /(relief|grant|benefit|stimulus|assist|card|ebt|snap|bonus|claim|fund|flex|subsid|gov|fed|aid)/.test(n); }
const R13BBENCALL = /\bcall\b[^.!?\n]{0,60}\b(to )?(claim|get|receive|redeem)\b|\b(claim|get yours|receive|redeem)\b[^.!?\n]{0,40}\bcall\b/i;
const R13BBENDONE = /\b(deposited|was processed|were processed|will appear on|was (credited|applied) to your (bill|account)|reloaded|remaining balance|card ending|ending in \d{4}|in the mail|has been updated|egift from|mail (you )?a|application (was|has been) (approved|received)|\bbalance\b)/i;
const R13BBENX = {es: [/\b(tarjeta|bono|subsidio|ayuda|apoyo|beneficio|cheque)\b[^.!?\n]{0,30}\b(ayuda|apoyo|beneficio|alimentos|familiar|asistencia|social|bienestar|despensa)\b/i, /\b(reclam\w*|cobr(e|ela|arlo)|activ\w*|aprobad[oa]|lista|disponible|reservad[oa])\b/i, /\b(gastos (diarios|del hogar|cotidianos|de la casa)|despensa|renta|facturas|comida)\b/i],
 pt: [/\b(cartao|bolsa|auxilio|beneficio|vale)\b[^.!?\n]{0,30}\b(auxilio|beneficio|ajuda|alimentacao|familia|familiar|social|emergencial)\b/i, /\b(resgat\w*|liberad[oa]|aprovad[oa]|receb\w*|ativ\w*|disponivel|reservad[oa])\b/i, /\b(despesas (do dia a dia|diarias|da casa)|mercado|aluguel|contas|alimentacao)\b/i]};
// a warning about scams (not a request)
const R13BWARN = /\b(beware|watch out|warn(s|ing|ed)?|be careful|never (send|give|hand|mail)|scams? (where|in which|that|like)|scammers (will|may|might|often|pose|send|ask))\b/i;
// a money-transfer company named only in "I sent you the money by ..." (not a request)
const R13BSENT = /\b(i|we)( have| already| just|'ve)? (sent|wired|transferred|paid)\b|\b(mwen|m|nou)( te| deja| fin)? voye\b|\b(ya )?(te |le )?(envie|mande|transferi)\b|\b(eu )?(enviei|mandei|transferi)\b|\bj'ai (envoye|vire)\b|\bnagpadala (ako|na ako)\b|\bpinadala ko\b/i;
function r13bSigns(c){
 const {text, ft, L, fired, add, xon} = c, has = id => fired.some(f => f.id === id);
 const all = (re, s) => { const o = []; const r = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'); let m; while ((m = r.exec(s))) { if (!m[0].length) { r.lastIndex++; continue; } o.push(m); } return o; };
 const raise = (id, w, spans) => { const t = fired.find(f => f.id === id); if (t) { if (t.w < w) t.w = w; t.spans.push(...spans); } else { const o = RULES.find(r => r.id === id) || R12C_EN[id] || R11_EN[id] || R12E_EN[id] || R13B_EN[id]; add(id, w, o.t, o.y, spans); } };
 const sp = m => [m.index, m.index + m[0].length];
 const neg = (s, m) => R12CNEG.test(s.slice(Math.max(0, m.index - 40), m.index));
 const one = (re, s) => { const m = all(re, s).filter(x => !neg(s, x)); return m.length ? m : null; };
 const risky = L.filter(R12CRISKY), card = R12CCARD.test(text) || (R14ON && r14CardX(text)); // r14: the card's number in the other languages too
 const phones = r13bPhones(text), cb = [];
 // ---- callback: a pretext, and a number to call (or a reply, or a call to wait for)
 if (!card) {
  const ask = phones.length ? one(R13BCALL, text) : null;
  if (ask) {
   const pre = one(R13BLEGAL, text) || one(R13BACCT, text) || (one(R13BCHG, text) && one(R13BCANCEL, text)) || (R13BCOMP.test(text) ? one(R13BTRAVEL, text) : null) ||
    (one(R13BWARR, text) && R13BWARR2.test(text) ? one(R13BWARR, text) : null);
   if (pre && !(R14ON && r14CbOk(text, L))) cb.push(...pre, ...ask, ...phones); // r14: not with the company's own channel or an ordinary reason, and no threat
  }
  const pp = phones.length ? one(R13BPAYPH, text) : null; if (pp && R13BNOW.test(text) && R13BODDFEE.test(text)) cb.push(...pp, ...phones);
  const pc = one(R13BPRE, text); if (pc && R13BPRE2.test(text) && !(R14ON && r14CbPreOk(text, pc))) cb.push(...pc, ...all(R13BPRE2, text));
  const rv = one(R13BREVIEW, text); if (rv && R13BREPLY.test(text) && R13BAVOID.test(text)) cb.push(...rv, ...all(R13BREPLY, text));
  for (const lg of ['es', 'pt', 'ru', 'tl', 'ja']) {
   if ((lg !== 'es' && !xon[lg]) || !phones.length) continue; const X = R13BCBX[lg], s = lg === 'ru' ? ruf(text) : lg === 'ja' ? text : ft;
   if (X[0].test(s) && X[1].test(s) && X[2].test(s)) cb.push(...all(X[1], s).slice(0, 3), ...all(X[2], s).slice(0, 3), ...phones);
  }
  if (/還付金/.test(text) && /ATM/i.test(text)) cb.push(...all(/還付金|ATM/i, text));
 }
 if (cb.length) raise('callback', 3, cb.map(sp));
 // ---- cash, bail or gold picked up at your home, or hidden in a parcel
 const warn = R13BWARN.test(text);
 const wi = warn ? [] : (one(R13BPICK, text) || []).concat(R13BSHIP.test(text) ? (one(R13BHIDE, text) || []) : [], one(R13BCASHOUT, text) || []);
 if (!warn) for (const lg of ['es', 'pt', 'ru', 'ja']) if (lg === 'es' || xon[lg]) { const s = lg === 'ru' ? ruf(text) : lg === 'ja' ? text : ft; wi.push(...all(R13BPICKX[lg], s)); }
 if (wi.length) raise('wire', 3, wi.map(sp));
 const go = warn ? null : one(R13BGOLD, text); if (go && R13BGOLDWHY.test(text)) raise('safeacct', 4, go.map(sp));
 // ---- threats
 const kd = warn ? null : one(R13BKID, text); if (kd && R13BKID2.test(text)) raise('threat', 3, kd.map(sp));
 const pi = one(R13BPIR, text); if (pi && R13BPIR2.test(text) && R13BPIR3.test(text)) raise('threat', 3, pi.map(sp));
 // ---- reply with your password
 const pw = one(R13BPW, text); if (pw && !R13CREDSKIP.test(text) && !/\bnew (password|passcode)\b/i.test(text) && R13BPWCTX.test(text)) raise('secret', 3, pw.map(sp));
 // ---- fees
 {
  const fn = one(R13BFEEN, text), fe = fired.find(f => f.id === 'fee'), fs = (fn || []).concat(fe ? [] : []);
  if ((fn || fe) && R13BFEEASK.test(text) && !R13BOFFPAY.test(text)) {
   if (R13BODD.test(text) || R13BSEL.test(text) || R13BFREE.test(text)) raise('fee', 3, fs.map(sp).concat(all(R13BODD, text).map(sp)));
  }
  const up = one(R13BUPF, text); if (up && R13BDOOR.test(text)) raise('fee', 3, up.map(sp));
  const dp = one(R13BDEP, text); if (dp && R13BFREE.test(text) && !R13BOFFPAY.test(text)) raise('fee', 3, dp.map(sp));
  const ag = one(R13BAGENT, text); if (ag && R13BAGENT2.test(text)) raise('buyer', 3, ag.map(sp).concat(all(R13BAGENT2, text).map(sp)));
  if (xon.tl && R13BTLCUS.test(ft) && R13BTLPKG.test(ft) && R13BTLPAY.test(ft) && R13BTLREL.test(ft) && R13BTLYOU.test(ft)) raise('fee', 3, all(R13BTLCUS, ft).concat(all(R13BTLREL, ft)).map(sp));
 }
 const db = one(R13BDEBT, text); if (db) raise('relief', 3, db.map(sp));
 // ---- relief: a benefit, relief or assistance card or grant given away, with a link that is not a government site, or a number
 {
  const chan = L.filter(l => !R13BGOVOK.test(l.h) && (R12CRISKY(l) || r13bOddHost(l.h))), ways = chan.length || (phones.length && !L.length && R13BBENCALL.test(text));
  if (ways && !R13BWARN.test(text) && !R13BBENDONE.test(text)) {
   let hit = null;
   const bn = (one(R13BBEN, text) || []).filter(m => !/\b(my|our|his|her|their)\s+(\S+\s+){0,2}$/i.test(text.slice(Math.max(0, m.index - 30), m.index))), gt = bn.length && one(R13BBENGET, text);
   if (gt && (R13BBENNUM.test(text) || R13BBENFOR.test(text))) hit = bn.concat(gt);
   for (const lg of ['es', 'pt']) { if (hit) continue; const X = R13BBENX[lg]; // the words are particular to each language, so both are read always
    if (X[0].test(ft) && X[1].test(ft) && (X[2].test(ft) || R13BBENNUM.test(text))) hit = all(X[0], ft).concat(all(X[1], ft)); }
   if (hit) raise('relief', 3, hit.map(sp).concat(chan.map(l => [l.i, l.e])));
  }
 }
 const ip = one(R13BIPO, text), gu = one(R13BGUAR, text);
 if (gu) raise('invest', 3, gu.map(sp));
 if (ip && (gu || R13BWINV.test(text))) raise('invest', 3, ip.map(sp));
 if ((ip || gu || has('invest')) && R13BWINV.test(text)) raise('wire', 3, all(R13BWINV, text).map(sp));
 // ---- links
 if (L.length) {
  const tx = one(R13BTAXREF, text);
  if (tx && R13BTAXGOV.test(text)) { const bad = L.filter(l => !R13BGOVOK.test(l.h) && (R12CRISKY(l) || /-/.test(l.h) && /(refund|tax|gov|claim|rebate|hmrc|cra|irs|treasury|revenue|credit)/i.test(l.h))); if (bad.length) raise('taxref', 3, tx.map(sp).concat(bad.map(l => [l.i, l.e]))); }
  const rn = one(R13BREN, text); if (rn && R13BREN2.test(text) && risky.length) raise('paylink', 2, rn.map(sp).concat(risky.map(l => [l.i, l.e])));
  const fz = L.filter(l => R12CRISKY(l) && R13BFILE.test(l.s)); if (fz.length) raise('filelure', 2, fz.map(l => [l.i, l.e]));
  if (xon.pt && risky.length && R13BBOLETO.test(ft) && R13BPAGUE.test(ft)) raise('paylink', 2, all(R13BBOLETO, ft).map(sp).concat(risky.map(l => [l.i, l.e])));
  if (!has('paylink') && !has('toll') && risky.length && text.length < 400 && R13BAMT.test(text) && R13BPAYW.test(ft)) raise('paylink', 1, all(R13BPAYW, ft).map(sp).concat(risky.map(l => [l.i, l.e])));
 }
 if (R13BBOOK.test(text) && R13BBOOK2.test(text)) { const bk = one(R13BBOOK3, text); if (bk) raise('verify', 3, bk.map(sp)); }
 if (R13BDON.test(text) && R13BAPP.test(text) && R13BCAUSE.test(text)) { const dn = one(R13BDON, text); if (dn) raise('charity', 2, dn.map(sp)); }
 // ---- other languages
 if (xon.ru) { const s = ruf(text); if (R13BRUFAM.test(s) && new Set(all(R13BRUWHY, s).map(m => m[0].toLowerCase())).size >= 2) { const a = all(R13BRUASK, s); if (a.length) raise('family', 3, a.map(sp)); } }
 if (/\bBLIK\b/i.test(text) && /\b(kod|kodu|code|kody)\b/i.test(text)) raise('codeask', 3, all(/\bBLIK\b/gi, text).map(sp));
}
function r13bWeights(c){
 const {text, ft, fired} = c, f = id => fired.find(x => x.id === id);
 // a money-transfer company named only in a sentence that says the writer sent the money
 const w = f('wire');
 if (w && w.w > 0 && w.spans.length) {
  const sent = ([a, b]) => { let i = a, j = b; while (i > 0 && !/[.!?\n]/.test(text[i - 1])) i--; while (j < text.length && !/[.!?\n]/.test(text[j])) j++; return [i, j]; };
  if (w.spans.every(([a, b]) => /^(western union|moneygram)$/i.test(text.slice(a, b)) && (([i]) => R13BSENT.test(text.slice(i, a)) || R13BSENT.test(ft.slice(i, a)))(sent([a, b])))
   && !fired.some(x => x !== w && x.w >= 2 && ASKS.includes(x.id))) w.w = 0;
 }
}
// ---- end r13b ----
// ---- r14 ----
// r14 (1): honest warnings. A notice that says "we will never ask you to pay by gift card", "never share your code", "we will
// never call asking for ..." (or "if anyone asks you to ..., it's a scam", "gift cards can't be used to pay ...") names the
// trick only to warn about it. The asking signs (R14NEGIDS) keep only the highlights that are not inside such a warning; a
// sign left with none is dropped. This runs twice: right after the sign patterns (so the signs built on them see it) and
// again before the score (for highlights added later). It reads the clause around each highlight in every language the
// text is in (English always, plus the languages xlangs turned on, plus Spanish when the page is in Spanish or the text
// reads Spanish): a "never / don't / no one" word before it in that clause (after it in Korean, Japanese and Hindi, and
// also after it in German), with nothing in between that starts a new instruction ("..., but buy", "..., go and send",
// "just", "if you don't ... ", "don't forget to ...").
const R14NEGIDS = ['gift', 'wire', 'crypto', 'p2p', 'secret', 'remote', 'safeacct', 'onlypay', 'fee', 'verify', 'boss', 'click', 'call', 'codeask', 'payapp'];
const R14CLB = /[.!?\n;:。！？؟।…]/;
const r14plain = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
const R14L = {
 en: {
  neg: /\b(?:never|not|nobody|no ?one|cannot|neither|nor|at no time|under no circumstances?|no (?:legitimate|legit|real|government|federal|state|bank|company|agency|business|court|official|police|irs|reputable|genuine|store|retailer|carrier|employer|honest|trustworthy)s?(?: \w+)?)\b|\b(?:don|doesn|didn|won|wouldn|can|couldn|shouldn|isn|aren|wasn|weren|haven|hasn|mustn)'?t\b/g,
  hypo: /\b(?:(?:if|when|whenever)\s+(?:someone|anyone|anybody|somebody|a stranger|a caller|a scammer|a person|they|someone claiming[^,]{0,30}|you(?:'re| are) asked|you get a (?:call|text|message))|(?:anyone|anybody|someone|somebody|a caller|a person)\s+(?:who|that))\b[^,]{0,30}?\b(?:asks?|asking|tells?|telling|wants?|demands?|requests?|pressures?|pressuring|instructs?|insists?|urges?|calls?)\b|\b(?:scammers?|fraudsters?|criminals?|crooks?|imposters?|impostors?|con artists?|thieves|bad actors)\b[^,]{0,25}?\b(?:asks?|tells?|wants?|demands?|requests?|pressures?|instructs?|insists?|urges?|may|might|often|usually|will|try|tries|trick|push|convince|use)\b/g,
  cond: /\b(?:if|unless|or|otherwise|else|until)\s+(?:\S+\s+){0,2}$/,
  anti: /^\s*(?:be\s+)?(?:forget|hesitate|delay|wait|panic|worry|miss|fail|ignore|lose|hang up|mind|be (?:late|alarmed|afraid|scared|shy)|stop|leave|put (?:this|it) off)\b/,
  turn: /\b(?:but|however|just|only|instead|except|unless|rather|now|so|then|therefore|yet|first|please|why|until|if|whether|what (?:they|it|the \w+|those) (?:are|is|were) for|the reason)\b/,
  brk: /,|\band\b|&|\s[-–—]\s/,
  verb: /^\s*(?:buy|purchase|get|go|pay|send|read|text|scratch|wire|transfer|move|withdraw|deposit|put|give|hand|take|use|call|reply|click|tap|visit|download|install|enter|share|tell|keep|bring|mail|load|pick|grab|head|run|need|must|have to|should|you(?:'ll| will| must| need| have| should)|i need|we need|let|make|act|confirm|verify|provide|submit|open|follow|drive|walk|meet)\b/,
  or: /\b(?:or|nor)\b/,
  post: /^[^,]{0,40}?\b(?:is|are|it'?s|that'?s)\s+(?:always |definitely |probably |likely |almost always |100% )?(?:an? )?(?:scam|scammer|fraud|fraudster|imposter|impostor|criminal|trick)s?\b|^[^,]{0,15}?\b(?:are|is) (?:never|not) (?:accepted|used|taken|requested|valid)\b/,
  inspan: /\b(?:can ?not|can'?t|cannot|are not|aren'?t|is not|isn'?t|may not|must not|should not|will not|won'?t|never)\s+(?:be\s+)?(?:used|accepted|taken|valid)\b/,
  max: 90
 },
 es: {
  neg: /\b(?:nunca|jamas|no|ni|nadie|ningun[oa]?|tampoco|en ningun (?:caso|momento))\b/g,
  hypo: /\b(?:si|cuando)\s+(?:alguien|una persona|un desconocido|le llaman|alguna persona|un estafador)\b[^,]{0,30}?\b(?:pide|piden|solicita|exige|dice|pidiera|pidiendo)\b|\b(?:estafadores?|delincuentes|criminales|impostores?)\b[^,]{0,30}?\b(?:piden|pedir|exigen|dicen|podrian|pueden|suelen)\b/g,
  cond: /\b(?:si|a menos que|o|sino|de lo contrario)\s+(?:\S+\s+){0,2}$/,
  anti: /^\s*(?:se |te |lo |la )?(?:olvide|olvides|olvidar|tarde|tardes|demore|demores|espere|esperes|cuelgue|cuelgues|dude|dudes|preocupe|preocupes|pierda|pierdas|ignore|ignores|deje de|dejes de|falte|asuste|asustes)\b/,
  turn: /\b(?:pero|sino|solo|solamente|unicamente|excepto|salvo|ahora|entonces|asi que|mejor|en cambio|por favor|si|a menos que|porque|luego|despues)\b/,
  brk: /,|\by\b|\be\b/,
  verb: /^\s*(?:compre|compra|comprar|envie|envia|enviar|mande|manda|pague|paga|lea|lee|transfiera|transfiere|deposite|deposita|retire|retira|saque|saca|vaya|ve|llame|llama|deme|dame|digame|dime|ingrese|instale|descargue|use|usa|entregue|ponga|tome|haga|necesito|necesita|tiene que|debe|hay que|vaya)\b/,
  or: /\b(?:o|ni|u)\b/,
  max: 90
 },
 pt: {
  neg: /\b(?:nunca|jamais|nao|nem|ninguem|nenhum[a]?|em hipotese alguma)\b/g,
  hypo: /\b(?:se|quando)\s+(?:alguem|alguma pessoa|um desconhecido|um golpista)\b[^,]{0,30}?\b(?:pedir|pede|solicitar|exigir|disser)\b|\b(?:golpistas?|criminosos|fraudadores?)\b[^,]{0,30}?\b(?:pedem|exigem|dizem|podem|costumam)\b/g,
  cond: /\b(?:se|caso|senao|ou)\s+(?:\S+\s+){0,2}$/,
  anti: /^\s*(?:se |te )?(?:esqueca|esquece|demore|espere|desligue|desliga|preocupe|ignore|perca|deixe de|hesite)\b/,
  turn: /\b(?:mas|so|somente|apenas|exceto|agora|entao|porem|e sim|por favor|se|caso|porque|depois)\b/,
  brk: /,|\be\b/,
  verb: /^\s*(?:compre|compra|comprar|envie|envia|mande|manda|pague|paga|leia|transfira|deposite|saque|va|ligue|liga|me de|me passe|passe|instale|baixe|use|entregue|faca|faz|preciso|precisa|tem que|deve)\b/,
  or: /\b(?:ou|nem)\b/,
  max: 90
 },
 fr: {
  neg: /(?:\bne\b|\bn'|\bjamais\b|\baucune?\b|\bpersonne\b|\bnul(?:le)?\b|\bni\b|\bpas\b)/g,
  hypo: /\b(?:si|lorsque|quand)\s+(?:quelqu'un|une personne|un inconnu|on|un escroc)\b[^,]{0,30}?\b(?:demande|exige|reclame|dit)\b|\b(?:escrocs?|fraudeurs?|arnaqueurs?|malfaiteurs)\b[^,]{0,30}?\b(?:demandent|exigent|disent|peuvent|vont)\b/g,
  cond: /\b(?:si|sinon|faute de|ou)\s+(?:\S+\s+){0,2}$/,
  anti: /^\s*(?:vous |te |nous )?(?:oubliez|oublie|tardez|attendez|raccrochez|raccroche|hesitez|inquietez|paniquez|ignorez|manquez|perdez)\b/,
  turn: /\b(?:mais|seulement|uniquement|sauf|sinon|maintenant|alors|plutot|par contre|en revanche|si|s'il vous plait|car|ensuite|puis)\b/,
  brk: /,|\bet\b/,
  verb: /^\s*(?:achetez|achete|envoyez|envoie|payez|paie|lisez|virez|transferez|deposez|retirez|allez|va|appelez|donnez|donne|installez|telechargez|utilisez|remettez|mettez|faites|devez|il faut)\b/,
  or: /\b(?:ou|ni)\b/,
  max: 90
 },
 de: {
  neg: /\b(?:nie|niemals|nicht|kein(?:e|en|em|er|es)?|keinesfalls|auf keinen fall|niemand(?:em|en)?|weder|noch nie)\b/g,
  hypo: /\b(?:wenn|falls)\s+(?:jemand|ein anrufer|ein fremder|man sie|sie jemand)\b[^,]{0,30}?\b(?:bittet|fordert|verlangt|auffordert|sagt)\b|\b(?:betruger|kriminelle|tater)\b[^,]{0,30}?\b(?:fordern|verlangen|bitten|wollen|versuchen)\b/g,
  cond: /\b(?:wenn|falls|sonst|ansonsten|oder)\s+(?:\S+\s+){0,3}$/,
  anti: /^\s*(?:sie |du )?(?:vergessen|vergiss|zogern|zogere|warten|warte|auflegen|aufregen|ignorieren|ignoriere)\b/,
  turn: /\b(?:aber|sondern|nur|ausser|außer|jetzt|stattdessen|doch|sonst|bitte|wenn|falls|dann|danach)\b/,
  brk: /,|\bund\b/,
  verb: /^\s*(?:kaufen|kauf|kaufe|schicken|schick|senden|sende|zahlen|zahle|bezahlen|uberweisen|uberweise|lesen|geben|gib|holen|hol|gehen|geh|rufen|ruf|installieren|laden|nutzen|bringen|stecken|mussen|musst|muss|sollen|sollst)\b/,
  or: /\b(?:oder|noch)\b/,
  post: /^\s*(?:\S+\s+){0,2}?(?:nie|niemals|nicht|keinesfalls|auf keinen fall)\b(?![^,]{0,30}\b(?:sondern|aber)\b)/,
  max: 90
 },
 tl: {
  neg: /\b(?:hindi|huwag|hwag|wag|di|walang|wala|hinding-hindi|kailanman|bawal)\b/g,
  hypo: /\b(?:kung|kapag|pag)\s+(?:may|mayroong)\s+(?:tumawag|humingi|nag-text)\b/g,
  cond: /\b(?:kung|kapag|pag|o)\s+(?:\S+\s+){0,2}$/,
  anti: /^\s*(?:mo |nyo |kayong |po )?(?:kalimutan|kalimutang|mag-alala|mabahala|ibaba|patayin)\b/,
  turn: /\b(?:pero|lang|kundi|maliban|ngayon|kaya|agad|kung|tapos|saka)\b/,
  brk: /,|\bat\b/,
  verb: /^\s*(?:bumili|bilhin|magpadala|ipadala|magbayad|bayaran|basahin|ilipat|magdeposito|pumunta|tumawag|ibigay|i-?send|mag-?send|i-?transfer|kailangan|dapat)\b/,
  or: /\b(?:o|ni)\b/,
  max: 90
 },
 ht: {
  neg: /\b(?:pa janm|p ?ap janm|pap janm|janm|okenn|pesonn|personn|(?:pa|p ?ap|pap) (?=(?:voye|bay|ba|ban|peye|achte|transfere|depoze|pataje|di|mande|rele|li|ekri|mete|fe|ale|al|janm|konn|ka|dwe|janm)\b))/g,
  hypo: /\b(?:si)\s+(?:yon moun|nenpot moun|yon (?:etranje|eskwo))\b[^,]{0,30}?\b(?:mande|di)\b/g,
  cond: /\b(?:si|sinon|oswa)\s+(?:\S+\s+){0,2}$/,
  anti: /^\s*(?:bliye|tann|enkyete|pe|fe pe|rakwoche|kite)\b/,
  turn: /\b(?:men|selman|sof|kounye a|kounya|alo|si|sinon|tousuit|pito|apre)\b/,
  brk: /,|\bepi\b|\be\b/,
  verb: /^\s*(?:al|ale|achte|voye|peye|li|transfere|depoze|rele|bay|bann?|mete|pran|enstale|telechaje|fok|fo|ou dwe|dwe)\b/,
  or: /\b(?:oswa|ni)\b/,
  max: 90
 },
 vi: {
  neg: /(?:^|[\s,])(?:không bao giờ|tuyệt đối không|nghiêm cấm|không hề|chẳng bao giờ|không|đừng|chưa|chẳng|khong bao gio|tuyet doi khong|khong|dung|chua)(?=[\s,]|$)/g,
  hypo: /(?:^|\s)(?:nếu|khi)\s+(?:ai đó|có ai|có người|người lạ|kẻ gian)[^,]{0,30}?(?:yêu cầu|đề nghị|bảo|đòi)/g,
  cond: /(?:nếu|neu|hoặc|hoac|không thì)\s+(?:\S+\s+){0,2}$/,
  anti: /^\s*(?:quên|ngại|lo|cúp máy|tắt máy|bỏ lỡ|chậm trễ|quen|ngai)(?=[\s,]|$)/,
  turn: /(?:^|\s)(?:nhưng|chỉ|thay vào đó|ngay|bây giờ|hãy|nếu|rồi|sau đó|vui lòng|xin|nhung|bay gio|vui long)(?=[\s,]|$)/,
  brk: /,|(?:^|\s)và(?=\s)/,
  verb: /^\s*(?:mua|gửi|chuyển|nạp|đọc|đi|gọi|cài|tải|đưa|nộp|thanh toán|phải|cần|gui|chuyen|nap|doc|goi)(?=[\s,]|$)/,
  or: /(?:^|\s)(?:hoặc|hay|hoac)(?=\s)/,
  max: 90
 },
 zh: {
  neg: /(?:千万不要|永远不会|绝不会|决不会|绝不|决不|切勿|请勿|不要|不会|不得|不可|不能|不用|不必|不应|不需要|严禁|禁止|从不|从未|从来不|没有|别|勿|毋|未曾|不(?=要求|索要|收取|让|叫|请|向|以|通过|透露|提供|泄露|告诉|转账|汇款|购买|点击|接受|收))/g,
  hypo: /(?:如果|若|一旦)(?:有人|对方|陌生人|骗子)[^，,]{0,10}?(?:要求|让|叫)/g,
  cond: /(?:如果|若|否则|不然|要是)[^，,]{0,6}$/,
  anti: /^(?:要)?(?:挂|挂断|担心|害怕|犹豫|忘|忘记|拖延|耽误)/,
  turn: /(?:但|而是|只要|只|现在|立即|立刻|马上|赶紧|否则|然后|再|请(?!勿)|需要|必须)/,
  brk: /[，,；]|并且/,
  verb: /^(?:买|购买|转账|转|汇款|发送|发|告诉我|给我|去|拨打|打|下载|安装|把|必须|需要)/,
  or: /(?:或|或者|也不)/,
  max: 40
 },
 ru: {
  neg: /(?:^|[^а-яa-z])(?:не|никогда|ни|никому|никто|нельзя|запрещено|ни в коем случае|ни при каких)(?=[^а-яa-z]|$)/g,
  hypo: /(?:если|когда)\s+(?:кто-то|кто-нибудь|вам звонят|вас просят|незнакомец|мошенник)[^,]{0,30}?(?:просит|требует|предлагает|говорит)/g,
  cond: /(?:если|иначе|или)\s+(?:\S+\s+){0,2}$/,
  anti: /^\s*(?:кладите|клади|бросайте|волнуйтесь|переживайте|забудьте|забудь|медлите|тяните|бойтесь|теряйте|отключайтесь)/,
  turn: /(?:^|[^а-я])(?:но|а|только|лишь|кроме|сейчас|срочно|теперь|лучше|если|иначе|сразу|немедленно|потом|затем)(?=[^а-я]|$)/,
  brk: /,|(?:^|\s)и(?=\s)/,
  verb: /^\s*(?:\S*(?:ите|йте)(?=[^а-я]|$)|купи|переведи|отправь|пришли|скажи|назови|дай|положи|сними|надо|нужно|должны)/,
  or: /(?:^|\s)(?:или|ни)(?=\s)/,
  max: 90
 },
 ar: {
  neg: /(?:^|\s)(?:لا|لن|لم|ليس|ليست|أبدا|ابدا|ممنوع|إياك|اياك|يمنع)(?=\s|$)/g,
  hypo: /(?:إذا|اذا|عندما)\s+(?:طلب|اتصل|طالب)\s+(?:منك\s+)?(?:أحد|احد|شخص)/g,
  cond: /(?:إذا|اذا|إن|ان|وإلا|والا|أو|او)\s+(?:\S+\s+){0,2}$/,
  anti: /^\s*(?:تنس|تنسى|تتأخر|تتاخر|تقلق|تغلق|تخف|تتردد)/,
  turn: /(?:^|\s)(?:لكن|ولكن|بل|فقط|إلا|الا|الآن|الان|حالا|فورا|ثم)(?=\s|$)/,
  brk: /[،,؛]|\sو(?=[^\s])/,
  verb: /^\s*(?:اشتر|اشتري|أرسل|ارسل|ادفع|حول|اذهب|اتصل|أعطني|اعطني|ثبت|يجب|عليك|أحتاج|احتاج)/,
  or: /(?:^|\s)(?:أو|او|ولا)(?=\s)/,
  max: 90
 },
 hi: {
  pre: /(?:कभी|कदापि|kabhi)/,
  post: /^[^,]{0,40}?(?:नहीं|न|ना|मत|nahi|nahin|mat)(?:\s|$)/,
  near: /^[^,]{0,14}?(?:न|ना|मत|नहीं)\s*(?:करें|करे|कीजिए|करना|दें|बताएं|बताएँ|भेजें|कहेगा|कहता|कहते|मांगता|मांगेगा|माँगता|पूछता|पूछेगा)/,
  reject: /(?:तो|वरना|अन्यथा|nahi to)/
 },
 ko: {
  pre: /(?:절대|결코|어떠한경우에도|어떤경우에도|절대로)$/,
  post: /^[^,.!?]{0,24}?(?:지않|지마|지말|일은(?:절대|결코)?없|일이(?:절대|결코)?없|경우는없|사기(?:입니다|예요|이다|일|에요))/,
  reject: /(?:않으면|않을경우|안하면|않는다면|지않으면)/
 },
 ja: {
  pre: /(?:決して|絶対に|一切)$/,
  post: /^[^、。！？\n]{0,40}?(?:(?:こと|事)(?:は|も|が)?(?:一切|決して|絶対に)?(?:ありません|ございません|ありえません|ない(?:です)?(?:[。！]|$))|(?:いたし|致し|求め|お願いし|要求し|伺い|聞き|尋ね|し)ません|ないでください|ないで下さい|ないように|禁止|お控え)/,
  reject: /(?:なければ|なくては|ないと|ねば|なきゃ|ないなら|ない場合|なかったら|しか)/
 }
};
const r14prep = (lg, s) => lg === 'vi' ? s.toLowerCase() : lg === 'ru' ? s.toLowerCase().replace(/ё/g, 'е') : lg === 'ar' ? s.replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا') :
 lg === 'zh' ? zfold(s) : lg === 'ko' ? s.replace(/([가-힣])\s+(?=[가-힣])/g, '$1') : lg === 'ja' || lg === 'hi' ? s.toLowerCase() : r14plain(s);
// is the highlight [a,b) inside a warning, read in language lg? (true, false, or the raw text between the "never" word and
// the highlight, which every language the text is in then checks for a new instruction)
function r14Negated(lg, text, a, b) {
 const X = R14L[lg]; if (!X) return false;
 let i = a; while (i > 0 && !R14CLB.test(text[i - 1])) i--;
 let j = b; while (j < text.length && !R14CLB.test(text[j])) j++;
 const rawPre = text.slice(i, a), pre = r14prep(lg, rawPre), post = r14prep(lg, text.slice(b, j)), span = r14prep(lg, text.slice(a, b));
 if (lg === 'ko' || lg === 'ja') { if (X.reject.test(post)) return false; return X.post.test(post) || (X.pre.test(pre.replace(/\s+$/, '')) && X.post.test(post)); }
 if (lg === 'hi') { if (X.reject.test(post)) return false; return X.near.test(post) || (X.pre.test(pre) && X.post.test(post)); }
 if (X.inspan && X.inspan.test(span)) return true;
 if (X.post && X.post.test(post) && (lg === 'en' || !X.turn.test(post.slice(0, 20)))) return true;
 let end = -1;
 for (const re of [X.neg, X.hypo]) { if (!re) continue; re.lastIndex = 0; let m;
  while ((m = re.exec(pre))) { if (!m[0].length) { re.lastIndex++; continue; } const e = m.index + m[0].length, st = m.index + m[0].match(/^[\s,]*/)[0].length;
   if (re === X.neg && X.cond.test(pre.slice(Math.max(0, st - 25), st))) continue; if (e > end) end = e; } }
 if (end < 0) return false;
 const gap = pre.slice(end);
 if (gap.length > X.max) return false;
 return {gap: rawPre.slice(Math.max(0, rawPre.length - gap.length)), span: text.slice(a, b), post: text.slice(b, j)};
}
// does the text between a "never" word and the highlight start a new instruction, read in language lg?
function r14Veto(lg, g) {
 const X = R14L[lg]; if (!X || !X.neg) return false;
 const gap = r14prep(lg, g.gap), span = r14prep(lg, g.span), post = r14prep(lg, g.post);
 if (X.anti.test(gap) || X.turn.test(gap) || X.turn.test((span.match(/^\s*\S+(?:\s+\S+)?/) || [''])[0])) return true;
 const parts = gap.split(X.brk);
 for (let k = 1; k < parts.length; k++) {
  const p = k === parts.length - 1 && !parts[k].trim() ? span : parts[k];
  if (X.verb.test(p.replace(/^\s+/, '')) && !X.or.test(parts.slice(k).join(' ') + ' ' + span + ' ' + post.slice(0, 30))) return true;
 }
 return false;
}
const R14ESW = /\b(usted|nunca|jamas|nadie|pedira|pediremos|solicitara|comparta|ningun|ninguna|tarjetas|cuenta|codigo|dinero)\b/g;
function r14Neg(fired, text, ft, xon, lang) {
 const lgs = ['en'].concat(lang === 'es' || distinct(R14ESW, ft) >= 2 ? ['es'] : [], Object.keys(xon).filter(l => R14L[l]));
 for (let k = fired.length - 1; k >= 0; k--) {
  const f = fired[k]; if (!R14NEGIDS.includes(f.id) || f.note) continue;
  const keep = f.spans.filter(([a, b]) => !lgs.some(lg => { const r = r14Negated(lg, text, a, b); return r === true || (r && !lgs.some(l2 => r14Veto(l2, r))); }));
  if (keep.length === f.spans.length) continue;
  if (keep.length) f.spans = keep; else fired.splice(k, 1);
 }
}
// r14: the call-back sign (r13b) narrowed. An honest notice that gives a number usually also gives the company's own
// channel (its app, its own website, "the number on the back of your card") or calls for something ordinary (to
// reschedule, with questions, to book); a call-back scam pushes the call with a threat or a deadline. The sign is left out
// when the message has no threat and either of those; and a promised call ("our care team will call you") is left out
// when the call is about your own results, visit or assessment and no fraud, security or police team is named.
const R14CBTHREAT = /\b(warrants?|arrest\w*|lawsuit|legal action|avoid\w*|final (notice|attempt|warning|reminder)|last (notice|warning|attempt)|immediately|right away|right now|asap|urgent\w*|within \d+ (hours?|minutes?|days?)|today|tonight|before it'?s too late|to (claim|resolve|settle|release)\b|press \d|do not ignore|failure to|or (else|face)|penalt\w*|suspension|permanently)\b/i;
const R14CBALT = /\b(in|on|through|via|use|using|from|open) (the |our |your )?([\w&'-]+ ){0,2}(app|mobile app|online banking|manage trips|my trips|member portal|patient portal)\b/i;
const R14CBWHY = /\bif you (need|want|would like|wish) to (reschedule|change|cancel|move|book)\b|\bto (re)?schedule\b|\bto book\b|\bquestions\?|\bwith (any )?questions\b|\bif you have (any )?questions\b|\bfor (more )?(information|info|details)\b|\bto make (any )?changes\b/i;
const R14CBVISIT = /\b(?:visit|go to|log ?in(?: to| at)?|sign ?in(?: to| at)?|at)\s+(?:https?:\/\/)?(?:www\.)?([a-z0-9-]+)\.(?:com|net|org|gov|us|co|edu)\b/ig;
const R14CBPREWHY = /\bto (go over|discuss|review|complete|schedule|confirm|follow up on|talk (about|through)|set up)\b[^.!?\n]{0,40}\b(results?|appointment|visit|assessment|care|check-?up|prescriptions?|medications?|delivery|application|enrollment|treatment|surgery|procedure|questions?)\b|\bfor scheduling\b/i;
const R14CBPREBAD = /\b(fraud|security|protection|investigat\w*|officer|police|detective|deputy|marshal|agent|bank|irs|federal|legal|compliance)\b|\b(do not|don'?t) hang up\b|\bstay on the (line|phone)\b|\bkeep (this|it) (confidential|private|between us)\b/i;
// the number on the back of the card, in the other languages (English is R12CCARD)
const R14CARDX = /\b(numero (que (aparece|esta|figura) )?(al|en el) (reverso|dorso) de (su|tu) tarjeta|(reverso|dorso) de (su|tu) tarjeta|numero (que esta |que consta )?no verso do (seu )?cartao|verso do (seu )?cartao|au dos de (votre|ta) carte|ruckseite (ihrer|deiner) karte|likod ng (inyong|iyong|iyo|inyo|) ?card|mat sau (cua )?the|deye kat (ou|w))\b|обратной стороне (вашей )?карты|カード(の)?裏面|卡(片)?背面|카드 ?뒷면|ظهر (البطاقة|بطاقتك)|कार्ड के पीछे/i;
function r14CardX(text){ return R14CARDX.test(r14plain(text)) || R14CARDX.test(text); }
function r14CbOk(text, L){
 if (R14CBTHREAT.test(text)) return false;
 if (R14CBALT.test(text) || R14CBWHY.test(text)) return true;
 const words = new Set((text.replace(/https?:\/\/\S+|\b[\w.-]+\.(com|net|org|gov|us|co|edu)\b\S*/gi, ' ').toLowerCase().match(/[a-z0-9]+/g) || []));
 let m; R14CBVISIT.lastIndex = 0;
 while ((m = R14CBVISIT.exec(text))) { const name = m[1].toLowerCase(); const l = (L || []).find(x => (x.h || '').toLowerCase().includes(name + '.')); if (words.has(name) && name.length >= 3 && !(l && R12CRISKY(l))) return true; }
 return false;
}
function r14CbPreOk(text, pc){
 const near = pc.map(m => text.slice(m.index, m.index + m[0].length + 90)).join(' ');
 return R14CBPREWHY.test(near) && !R14CBPREBAD.test(text) && !R14CBTHREAT.test(text);
}
// r14 (4): Indonesian (id), the 15th language, added the way German and Japanese were (r12d). The sign texts below (ID,
// and the id entries of the shop, relative-in-trouble, r11a, r12a, r12c, story, r12e and r13b texts) and the patterns are
// machine-translated and NOT reviewed by a native speaker. With R14 off nothing here is used: ID is not in the sign-text
// index TR, the id entries are not set, and xlangs never turns Indonesian on.
const IDN = b => ({'the IRS':'IRS (badan pajak AS)','Social Security':'Jaminan Sosial AS (Social Security)'})[b] || b;
const ID = {
 safeacct:{t:'Anda diminta memindahkan uang ke rekening yang “aman”',y:'Tidak ada bank, instansi pemerintah, atau polisi sungguhan yang meminta Anda memindahkan uang untuk melindunginya, atau menyerahkannya kepada orang yang datang mengambil. Ini selalu penipuan.'},
 ticket:{t:'Pesan ini menyebut Anda punya tilang atau denda yang belum dibayar',y:'SMS tentang tilang, denda, atau SIM yang diblokir adalah modus penipuan yang umum. Pengadilan dan instansi tidak meminta pembayaran lewat link di SMS, dan tidak mengirim surat tilang sebagai file aplikasi. Cek sendiri di situs atau aplikasi resmi, atau telepon nomor yang sudah Anda kenal.'},
 upgrade:{t:'Pesan ini menyebut sebuah pembayaran tertahan sampai Anda mengubah akun atau membayar biaya',y:'Email palsu dari “aplikasi pembayaran” mengatakan uang Anda tertahan sampai Anda membuka akun bisnis atau mengembalikan uang kepada pembeli. Zelle, Venmo, Cash App, dan dompet digital tidak bekerja seperti itu. Cek saldo Anda di aplikasi yang asli.'},
 buyer:{t:'Ada tanda-tanda pembeli palsu',y:'Pembeli palsu menawar lebih dari harga, tidak bisa datang sendiri, mengirim kurir atau link “pembayaran aman”, lalu meminta data kartu atau kode Anda. Temui pembeli secara langsung dan terima uang tunai, atau gunakan fitur pembayaran di aplikasi situs jual-beli itu.'},
 taxref:{t:'Pesan ini menyebut ada pengembalian pajak untuk Anda',y:'Kantor pajak dan IRS tidak mengirim link lewat SMS atau email untuk mengambil pengembalian pajak. Cek sendiri di situs resmi dengan mengetik alamatnya sendiri.'},
 points:{t:'Pesan ini menyebut poin hadiah Anda akan segera hangus',y:'SMS dengan link tentang poin yang akan hangus adalah jebakan yang umum. Cek poin Anda di aplikasi bank atau toko itu sendiri.'},
 loan:{t:'Pesan ini menyebut pinjaman yang tidak Anda ajukan sudah disetujui',y:'Tawaran pinjaman yang tiba-tiba sering berujung pada “biaya di muka”. Pemberi pinjaman yang sah tidak meminta biaya sebelum meminjamkan uang.'},
 utility:{t:'Pesan ini menyebut listrik, air, atau gas Anda akan diputus',y:'Perusahaan listrik dan air mengirim pemberitahuan tertulis lebih dulu, dan tidak meminta pembayaran seketika ke rekening petugas, dengan voucher, atau lewat link. Telepon nomor yang tertulis di tagihan Anda.'},
 medicare:{t:'Pesan ini tentang Medicare atau alat kesehatan gratis',y:'Medicare tidak menelepon atau mengirim SMS atau email untuk menanyakan nomor Anda atau menawarkan alat atau tes gratis. Telepon 1-800-MEDICARE atau buka sendiri medicare.gov.'},
 boss:{t:'Ini permintaan tolong yang aneh, mungkin dari “atasan” atau teman',y:'Penipu menyamar sebagai atasan, pemuka agama, atau teman yang sedang “rapat” dan perlu bantuan cepat, sering kali berupa voucher atau kartu hadiah. Telepon orang itu di nomor yang biasa Anda pakai.'},
 notmine:{t:'Pesan ini menyebut Anda ditagih untuk pembelian yang tidak Anda lakukan',y:'Tagihan dan struk palsu dibuat supaya Anda panik dan menelepon “layanan pelanggan” mereka. Lebih baik cek akun Anda di aplikasi atau situs yang asli.'},
 qr:{t:'Anda diminta memindai kode QR',y:'Kode QR adalah link yang tersembunyi. Penipu menempel kode palsu di mesin parkir dan mengirimkannya lewat pesan. Lebih baik ketik sendiri alamat situsnya.'},
 newnum:{t:'Pesan ini dari nomor baru dan mengaku sebagai orang yang Anda kenal',y:'Sebelum membalas atau mengirim apa pun, tanyakan kepada orang itu di nomor yang sudah Anda simpan.'},
 rental:{t:'Pemiliknya tidak bisa menunjukkan rumah atau kamar secara langsung',y:'Iklan sewa palsu memakai foto rumah sungguhan. “Pemiliknya” selalu sedang pergi dan meminta uang muka sebelum Anda melihatnya. Jangan membayar sebelum Anda masuk ke tempat itu dan tahu siapa pemiliknya.'},
 pet:{t:'Pesan ini menjual hewan yang tidak bisa Anda lihat langsung',y:'Penipuan anak anjing memakai foto curian, lalu muncul biaya “pengiriman”, “kandang”, atau “asuransi”. Lihat hewannya secara langsung atau lewat video call sebelum membayar apa pun.'},
 onlypay:{t:'Pesan ini hanya menerima pembayaran yang tidak bisa ditarik kembali',y:'Penjual yang jujur menerima pembayaran biasa yang ada perlindungan pembelinya. “Hanya voucher, kartu hadiah, atau kripto” dari orang yang tidak dikenal adalah tanda umum penjualan palsu.'},
 fee:{t:'Pesan ini meminta biaya sebelum Anda menerima sesuatu',y:'Membayar biaya untuk mendapatkan hadiah, bantuan, pinjaman, pekerjaan, atau pengembalian dana justru itulah penipuannya. Lembaga yang sah tidak pernah membuat Anda membayar untuk itu.'},
 invoice:{t:'Ini tagihan atau perpanjangan yang tidak terduga dengan nomor telepon',y:'Tagihan palsu dari “Norton”, “Geek Squad”, “PayPal”, atau “Amazon” dibuat supaya Anda menelepon untuk minta uang kembali. Orang yang mengangkat telepon akan mencoba masuk ke komputer atau rekening bank Anda. Lebih baik cek akun Anda di situs yang asli.'},
 payroll:{t:'Anda diminta mengubah rekening untuk gaji',y:'Penjahat mengirim email palsu dari “HRD” atau “bagian penggajian” untuk mengalihkan gaji. Tanyakan langsung atau lewat nomor yang Anda kenal sebelum mengubah apa pun.'},
 charity:{t:'Pesan ini meminta donasi lewat aplikasi pembayaran atau rekening pribadi',y:'Lembaga amal sungguhan punya situs sendiri dan memberi bukti donasi. Ajakan donasi setelah bencana lewat dompet digital pribadi, voucher, atau kripto adalah penipuan yang umum. Berdonasilah ke lembaga yang sudah Anda kenal.'},
 remote:{t:'Anda diminta memasang aplikasi atau file yang bisa mengendalikan ponsel atau komputer Anda',y:'Aplikasi seperti AnyDesk atau TeamViewer, dan file .apk yang dikirim lewat pesan (“foto paket”, “undangan”, “surat tilang”), bisa membuat orang asing mengendalikan perangkat dan mobile banking Anda. Bantuan teknis sungguhan tidak menghubungi Anda tiba-tiba dan tidak meminta ini. Jangan buka atau pasang file seperti itu.'},
 sext:{t:'Pesan ini mengaku punya video memalukan tentang Anda',y:'Email pemerasan seperti ini dikirim ke jutaan orang. Mereka hampir tidak pernah punya apa-apa. Jangan membalas dan jangan membayar.'},
 crypto:{t:'Pesan ini meminta kripto atau mesin ATM bitcoin',y:'Hanya penipu yang meminta Anda membayar dengan kripto atau memasukkan uang tunai ke mesin bitcoin. Begitu terkirim, uang itu hilang.'},
 gift:{t:'Anda diminta membayar dengan voucher atau kartu hadiah',y:'Tidak ada perusahaan, bank, atau instansi sungguhan yang menerima pembayaran dengan voucher game, kartu Google Play, atau kartu hadiah. Orang yang menanyakan kodenya adalah penipu.'},
 secret:{t:'Pesan ini menanyakan data pribadi',y:'Bank dan perusahaan sungguhan tidak menanyakan kata sandi, PIN, atau kode OTP yang mereka kirim lewat SMS. Orang yang menanyakan kode ingin masuk ke akun Anda.'},
 wire:{t:'Anda diminta mentransfer uang atau menyerahkan uang tunai',y:'Uang yang ditransfer dan uang tunai yang diambil kurir atau dikirim lewat pos hampir tidak pernah kembali. Karena itulah penipu menginginkannya.'},
 threat:{t:'Pesan ini mengancam Anda',y:'Ancaman penangkapan, tuntutan hukum, penyitaan, atau akun yang diblokir dibuat supaya Anda takut dan bertindak cepat. Polisi dan instansi tidak mengancam lewat SMS, email, atau telepon.'},
 delivery:{t:'Pesan ini menyebut ada masalah dengan paket',y:'SMS paket palsu termasuk penipuan yang paling sering. Jasa pengiriman tidak mengirim link atau file untuk membayar biaya atau mengubah alamat. Lacak paket di aplikasi atau situs jasa pengirimannya.'},
 toll:{t:'Pesan ini menyebut Anda belum membayar tol',y:'Pesan tentang tunggakan tol yang berisi link hampir selalu penipuan. Cek akun tol Anda dengan mengetik sendiri alamat situs operatornya.'},
 prize:{t:'Pesan ini menyebut Anda memenangkan sesuatu',y:'Kalau Anda tidak ikut, Anda tidak menang. Hadiah sungguhan tidak pernah meminta biaya atau data bank Anda supaya bisa diterima.'},
 family:{t:'Pesan ini mengaku sebagai keluarga, dengan nomor baru atau dalam kesulitan',y:'Penipu menyamar sebagai anak, cucu, atau kerabat lain yang sedang kesulitan. Telepon orang itu di nomor yang sudah Anda simpan, atau anggota keluarga lain, sebelum mengirim apa pun.'},
 invest:{t:'Pesan ini menjanjikan uang mudah dari investasi',y:'Keuntungan yang dijamin atau sangat tinggi adalah tanda investasi bodong, penipuan yang paling merugikan. Investasi sungguhan tidak pernah menjanjikan Anda tidak bisa rugi.'},
 job:{t:'Pesan ini menawarkan uang mudah untuk pekerjaan sederhana',y:'Tawaran kerja yang tidak Anda minta dan membayar mahal untuk menyukai video atau memberi rating produk adalah penipuan tugas. Pada akhirnya Anda diminta membayar untuk “membuka” penghasilan Anda. Jangan pernah membayar supaya dibayar.'},
 recovery:{t:'Pesan ini menawarkan untuk mengembalikan uang yang hilang',y:'Orang yang pernah kehilangan uang karena penipuan sering didatangi lagi oleh “jasa pemulihan dana” palsu. Lembaga sungguhan tidak memungut biaya untuk mengembalikan uang Anda.'},
 overpay:{t:'Pesan ini menyebut Anda menerima terlalu banyak dan harus mengirim balik uang',y:'Dalam penipuan ini, pembayaran pertama nanti dibatalkan, dan uang yang Anda kirim balik adalah uang Anda sendiri. Tunggu sampai bank Anda memastikan dana itu benar-benar masuk sebelum mengembalikan apa pun.'},
 tech:{t:'Pesan ini menyebut perangkat Anda terkena virus atau Anda ditagih sesuatu',y:'Peringatan virus palsu dan tagihan perpanjangan palsu dibuat supaya Anda menelepon “bantuan teknis”. Microsoft, Apple, dan toko tidak menghubungi Anda untuk memperbaiki komputer Anda.'},
 p2p:{t:'Anda diminta membayar lewat aplikasi pembayaran',y:'Pembayaran lewat dompet digital atau aplikasi transfer seperti uang tunai: sulit ditarik kembali. Gunakan hanya dengan orang yang Anda kenal baik.'},
 fraud:{t:'Ini peringatan tentang “transaksi mencurigakan”',y:'Bank sungguhan juga mengirim pesan seperti ini, karena itu penipu menirunya. Jangan pakai nomor atau link dari pesan itu. Telepon nomor di belakang kartu Anda.'},
 verify:{t:'Anda diminta “memverifikasi” atau “memperbarui” akun Anda',y:'Pesan phishing ingin Anda memasukkan data lewat link mereka. Lebih baik buka aplikasi perusahaan itu atau ketik sendiri alamat situsnya.'},
 secrecy:{t:'Anda diminta merahasiakannya',y:'Penipu menyuruh Anda tidak bercerita kepada keluarga atau bank, karena mereka akan mengenali penipuannya. Bicarakan dulu dengan orang yang Anda percaya.'},
 relief:{t:'Pesan ini menawarkan uang dari pemerintah atau bantuan utang',y:'Instansi pemerintah tidak mengirim SMS atau menelepon untuk membagikan bantuan, dan tidak pernah memungut biaya untuk itu.'},
 romance:{t:'Ada tanda-tanda penipuan cinta',y:'Penipu menyamar sebagai tentara, dokter, atau pekerja di luar negeri, mendapatkan kepercayaan Anda, menghindari video call, lalu butuh uang untuk biaya atau perjalanan.'},
 official:{t:'Pesan ini mengaku dari polisi, kedutaan, atau instansi pemerintah',y:'Penipu menyamar sebagai polisi, konsulat, atau instansi pemerintah dan sering berkata nama, paspor, atau rekening Anda terlibat kejahatan. Petugas sungguhan tidak menelepon atau mengirim pesan untuk meminta uang atau data pribadi. Tutup teleponnya dan cari sendiri nomor kantor itu.'},
 urgent:{t:'Pesan ini mendesak Anda',y:'Penipu mendesak supaya Anda tidak sempat memeriksa. Perusahaan sungguhan memberi Anda waktu.'},
 app:{t:'Pesan ini ingin pindah ke aplikasi lain',y:'Pindah ke WhatsApp atau Telegram membawa Anda keluar dari platform yang bisa memperingatkan Anda atau memblokir penipunya.'},
 stranger:{t:'Ini pesan ramah dari orang asing',y:'Sebagian penipuan dimulai dengan “salah sambung” atau sapaan tiba-tiba, menjadi pertemanan, lalu berubah menjadi tawaran investasi. Paling aman tidak membalas.'},
 generic:{t:'Pesan ini tidak menyebut nama Anda',y:'Pesan untuk “Nasabah yang terhormat” dikirim ke ribuan orang sekaligus. Perusahaan tempat Anda menjadi pelanggan biasanya tahu nama Anda.'},
 click:{t:'Pesan ini mendesak Anda membuka link',y:'Jangan membukanya. Buka aplikasi perusahaan itu atau ketik sendiri alamat situsnya.'},
 call:{t:'Anda diminta menelepon nomor yang ada di pesan',y:'Penipu menulis nomor mereka sendiri di pesan. Cari sendiri nomornya, di rekening koran, kartu Anda, atau situs resmi.'},
 ip:{t:'Link ini berupa deretan angka, bukan nama situs',y:'Perusahaan sungguhan memakai nama situs mereka, bukan alamat yang hanya berisi angka. Itu menyembunyikan siapa di balik link tersebut.'},
 puny:{t:'Link ini memakai huruf yang disamarkan',y:'Alamat ini memakai karakter khusus yang bisa terlihat persis seperti nama situs sungguhan.'},
 atsign:{t:'Link ini dibuat untuk menipu mata',y:'Semua yang ada sebelum tanda @ di sebuah link diabaikan. Situs sebenarnya adalah bagian sesudahnya.'},
 short:{t:'Link ini dipendekkan, jadi Anda tidak bisa melihat tujuannya',y:'Link pendek menyembunyikan alamat yang sebenarnya. Perusahaan jarang mengirimnya dalam pesan tentang akun atau pembayaran.'},
 tld:a=>({t:'Alamat situs ini memakai akhiran yang tidak biasa',y:'Akhiran seperti .'+a.tld+' murah dan disukai penipu. Perusahaan besar dan instansi pemerintah memakai alamat yang Anda kenal, seperti .co.id, .go.id, atau .com.'}),
 fakename:a=>({t:'Link ini salah mengeja nama sebuah perusahaan',y:'Alamat ini meniru '+IDN(a.b)+' dengan huruf atau angka yang ditukar. Ini situs palsu yang dibuat supaya terlihat asli.'}),
 lookalike:a=>({t:'Link ini menyamar sebagai situs '+IDN(a.b),y:'Link ini memakai nama '+IDN(a.b)+', tetapi situs sebenarnya adalah '+a.r+'. Situs asli '+IDN(a.b)+' adalah '+a.real+'.'}),
 mismatch:a=>({t:'Pesan ini mengaku dari '+IDN(a.b)+', tetapi link-nya mengarah ke tempat lain',y:'Pesan ini menyebut '+IDN(a.b)+', tetapi link-nya mengarah ke '+a.r+', bukan ke '+a.real+'.'}),
 govlink:a=>({t:'Pesan ini mengaku dari instansi pemerintah, tetapi link-nya bukan situs .gov',y:'Situs pemerintah AS berakhiran .gov. Link ini mengarah ke '+a.r+'.'}),
 fakesender:a=>({t:'Alamat email ini salah mengeja nama sebuah perusahaan',y:'Alamat pengirimnya meniru '+IDN(a.b)+' dengan huruf atau angka yang ditukar.'}),
 lookalikesender:a=>({t:'Email ini sebenarnya tidak dari '+IDN(a.b),y:'Email ini memakai nama '+IDN(a.b)+', tetapi dikirim dari '+a.r+'. '+IDN(a.b)+' mengirim email dari '+a.real+'.'}),
 freemail:a=>({t:'Pesan ini mengaku dari perusahaan atau instansi, tetapi memakai alamat email gratis',y:'Pengirimnya memakai alamat pribadi di '+a.r+'. Perusahaan dan instansi sungguhan mengirim dari domain mereka sendiri.'}),
 intlcode:a => a.code === '+222'
  ? {t:'Pesan ini berisi nomor dengan kode +222 dari Afrika Barat', y:'FCC (badan komunikasi AS) memperingatkan tentang panggilan tengah malam dari kode +222. Ini nomor luar negeri: menelepon balik bisa membuat Anda kena biaya. Jangan menelepon balik nomor yang tidak Anda kenal.'}
  : {t:'Pesan ini berisi nomor dengan kode area ' + a.code + ' (' + place(a.code, 'id', true) + ')', y:'Kode area ' + a.code + ' terlihat seperti nomor AS, tetapi sebenarnya nomor luar negeri. FTC (badan perlindungan konsumen AS) memperingatkan tentang panggilan “sekali dering” dari kode area seperti ini, sering dari Karibia. Menelepon balik bisa membuat Anda kena biaya. Jangan menelepon balik nomor yang tidak Anda kenal.'},
 hdrfail: a => ({t: 'Email ini gagal dalam pemeriksaan yang menunjukkan siapa pengirim sebenarnya', y: 'Data tersembunyinya menunjukkan gagal pada ' + a.which.join(' dan ') + '. Pemeriksaan ini memastikan sebuah email memang dari alamat di baris “From” (pengirim). Gagal sering berarti seseorang menyamar sebagai pengirim itu.'}),
 hdrweak: a => ({t: 'Satu pemeriksaan pengirim tidak sepenuhnya berhasil', y: 'Data tersembunyinya menunjukkan hasil lemah pada ' + a.which.join(' dan ') + '. Sebagian email asli juga begitu, jadi ini sendirian hanya tanda kecil.'}),
 hdrreply: a => ({t: 'Balasan akan pergi ke alamat lain', y: 'Email ini dari ' + a.from + ', tetapi kalau Anda membalas, balasan Anda pergi ke ' + a.reply + '. Penipu melakukan ini supaya balasan Anda sampai ke mereka.'}),
 hdrbrand: a => ({t: 'Nama pengirimnya ' + IDN(a.b) + ', tetapi alamat emailnya bukan', y: 'Nama yang tampil adalah ' + IDN(a.b) + ', tetapi email ini dari ' + a.d + '. ' + IDN(a.b) + ' mengirim email dari ' + a.real + '. Siapa pun bisa menulis nama apa saja di baris “From” (pengirim).'}),
 hdrreturn: a => ({t: 'Email yang tidak terkirim akan kembali ke alamat lain', y: 'Salinan yang tidak bisa dikirim kembali ke ' + a.ret + ', bukan ke ' + a.from + '. Layanan email massal sering melakukan ini, jadi sendirian biasanya normal.'}),
 idn: {t:'Nama situs ini memakai huruf di luar alfabet Inggris', y:'Banyak situs asli dalam bahasa lain ditulis seperti ini. Pastikan saja itu nama yang Anda harapkan. Sendirian, ini tanda kecil.'},
 script: {t:'Link ini bukan alamat web biasa', y:'Link yang diawali “javascript:” atau “data:” tidak mengarah ke situs. Link seperti itu bisa menjalankan kode tersembunyi atau menampilkan halaman palsu langsung di layar Anda.'},
 brandpath: a => ({t:'Link ini menyebut '+IDN(a.b)+', tetapi mengarah ke situs lain', y:'Link ini sebenarnya mengarah ke '+a.r+'. Kalau '+IDN(a.b)+' ada di bagian belakang link, itu belum berarti situs perusahaan tersebut.'}),
 http: {t:'Link ini tidak aman dan terlihat seperti halaman masuk atau pembayaran', y:'Link ini diawali http, bukan https. Halaman masuk dan pembayaran biasanya memakai https. Sendirian, ini tanda kecil.'},
 odd: {t:'Nama situs ini sangat panjang atau terlihat acak', y:'Penipu sering memakai nama panjang atau campur aduk yang bisa mereka buat dengan cepat. Sendirian, ini tanda kecil.'}
};
if (R14ON) SHOP_TR.id = ({
 shopsale: {t:'Pesan ini menjanjikan diskon besar-besaran, seperti toko yang mau tutup', y:'Toko online palsu sering mengaku akan tutup atau memberi diskon 70 sampai 90% untuk semua barang supaya Anda terburu-buru. Belanjalah di situs yang Anda kenal, dan sebelum membeli, cari nama tokonya bersama kata “penipuan”.'},
 shoptimer: {t:'Ada hitungan mundur yang mendesak Anda membeli sekarang', y:'Toko palsu menampilkan hitungan mundur supaya Anda membeli sebelum memeriksa. Jangan terburu-buru: cari nama tokonya bersama kata “penipuan” dan baca ulasan lebih dulu.'},
 shoppay: {t:'Anda diminta membayar dengan cara yang sulit dibatalkan', y:'Diskon untuk pembayaran lewat transfer langsung, dompet digital pribadi, kripto, atau voucher, atau keterangan bahwa kartu kredit “tidak tersedia”, adalah tanda umum toko palsu. Uang yang dikirim seperti itu sulit kembali. Bayar dengan kartu kredit atau fitur pembayaran resmi marketplace, supaya bisa diklaim kalau ada masalah.'},
 shopname: a => ({t:'Link ini terlihat seperti toko '+IDN(a.b)+', tetapi bukan situs '+IDN(a.b), y:'Toko palsu menggabungkan nama terkenal dengan kata seperti “outlet”, “sale”, atau “official”. Situs ini sebenarnya adalah '+a.r+'. Untuk membeli di '+IDN(a.b)+', ketik sendiri alamatnya atau pakai aplikasinya.'}),
 shopmail: {t:'Satu-satunya kontak toko ini adalah alamat email gratis', y:'Toko palsu sering hanya mencantumkan alamat Gmail atau Outlook, tanpa alamat toko. Cari nama tokonya bersama kata “penipuan” dan baca ulasan sebelum membeli.'}
});
if (R14ON) KIN_TR.id = {t:'Seorang kerabat dalam kesulitan butuh uang dan meminta Anda tidak bercerita', y:'Penipu bisa meniru suara orang tersayang dari potongan video singkat di internet, lalu menelepon dengan panik tentang penangkapan, pengacara, atau kecelakaan. Tutup teleponnya dan hubungi orang itu di nomor yang sudah Anda simpan, atau ajukan pertanyaan yang hanya bisa dijawab olehnya. Kata sandi keluarga yang disepakati sebelumnya juga membantu.'};
if (R14ON) R11_TR.id = {
 sellerpay: {t:'Penjual atau pemilik sewa meminta pembayaran yang sulit ditarik kembali sebelum Anda menerima apa pun', y:'Penjual dan pemilik sewa palsu meminta transfer di muka, dompet digital pribadi, voucher, atau kripto, sering kali “tanpa pengembalian”. Uang itu hampir tidak bisa kembali. Lihat barang atau tempatnya langsung lebih dulu, atau bayar lewat fitur pembayaran resmi situs itu atau dengan kartu kredit.'},
 taskpay: {t:'Anda diminta membayar atau top up sebelum menerima penghasilan Anda', y:'Penipuan “tugas” dan “kerja online” menunjukkan penghasilan palsu, lalu berkata Anda harus top up, menyetor, atau membayar biaya atau pajak untuk membuka tugas atau menarik uang. Setiap pembayaran hilang, dan mereka selalu meminta lebih. Pekerjaan sungguhan tidak pernah membuat Anda membayar supaya dibayar.'},
 jobmule: {t:'“Pekerjaan” ini menyuruh Anda meneruskan uang atau paket untuk mereka', y:'Pekerjaan palsu mengirimi Anda cek untuk dicairkan lalu menyuruh Anda mengirim uang ke “pemasok”, atau menerima dan mengirim ulang paket, atau membiarkan pembayaran lewat rekening Anda. Ceknya nanti ditolak dan Anda berutang kepada bank, dan paket atau uangnya sering hasil curian, yang bisa membuat Anda berurusan dengan hukum. Jangan mencairkan cek dan jangan meneruskan uang atau paket untuk pemberi kerja yang belum pernah Anda temui.'}
};
if (R14ON) R12_TR.id = {shopsite: {t:'Link ini mengarah ke toko dengan alamat web murah yang tidak biasa', y:'Toko palsu menempelkan kata seperti “outlet” atau “sale” pada alamat web murah berakhiran .vip, .top, atau .shop, dan menawarkan harga yang terlalu bagus untuk jadi kenyataan. Sebelum membeli, cari nama tokonya bersama kata “penipuan” dan baca ulasan, atau belanja di situs yang Anda kenal.'}};
if (R14ON) R12C_TR.id = {
 codeask: {t:'Anda diminta menyebutkan kode yang dikirim ke ponsel Anda', y:'Bank, toko, atau perusahaan sungguhan tidak pernah meminta Anda membacakan, meneruskan, atau memberikan kode OTP yang mereka kirim lewat SMS. Kode itu membuka akun Anda atau menyetujui pembayaran. Jangan berikan kepada siapa pun; tutup teleponnya dan hubungi nomor di kartu Anda atau di situs resmi perusahaan itu.'},
 disguise: {t:'Kata-katanya disamarkan dengan karakter aneh', y:'Angka sebagai pengganti huruf, titik atau spasi di antara huruf, karakter tak terlihat, dan bentuk huruf yang tidak biasa dipakai untuk lolos dari filter spam. Perusahaan sungguhan menulis dengan biasa.'},
 filelure: {t:'Pesan ini menyebut ada file atau pesan yang dibagikan kepada Anda, tetapi link-nya bukan layanan yang asli', y:'Pesan palsu seperti “dokumen dibagikan”, “mohon tanda tangan”, dan “pesan suara baru” mengarah ke halaman yang mencuri kata sandi email Anda. Buka file itu di aplikasi atau situs yang biasa Anda pakai, atau tanyakan kepada pengirimnya dengan cara lain.'},
 hiddenlink: {t:'Alamat asli link ini tersembunyi di balik kata-kata lain', y:'Di email ini, kata-kata yang akan Anda klik tidak mengarah ke tempat yang sama dengan link-nya. Lihat alamat asli yang tertulis di dalam kurung. Kalau Anda tidak mengenal situs itu, jangan dibuka.'},
 bankchange: {t:'Pesan ini menyebut rekening bank sebuah perusahaan atau seseorang sudah berubah', y:'Email palsu seperti “kami sudah ganti rekening” mengalihkan pembayaran tagihan atau gaji ke rekening penipu. Sebelum mengubah data pembayaran, telepon perusahaan atau orang itu di nomor yang sudah Anda punya, bukan nomor di pesan itu.'},
 paylink: {t:'Anda diminta membayar tagihan lewat link di pesan', y:'Tagihan dan biaya palsu bisa terdengar tenang dan sopan, tetapi link-nya mengarah ke halaman pembayaran yang mencuri data kartu Anda. Bayar hanya di aplikasi perusahaan itu atau dengan mengetik sendiri alamat situsnya.'}
};
if (R14ON) ST.id = {
 met:{t:'Dimulai dari orang asing: “salah sambung” atau pesan di internet',y:'Banyak penipuan ini dimulai dengan SMS yang “tidak sengaja” terkirim, atau sapaan ramah dari orang yang belum pernah Anda temui.'},
 affection:{t:'Kata-kata sayang dan panggilan mesra, sangat cepat',y:'Orang yang memanggil Anda “sayang” atau “cintaku” setelah beberapa hari sedang membangun kepercayaan dengan cepat.'},
 moveapp:{t:'Percakapan pindah ke aplikasi lain',y:'Pindah ke WhatsApp, Telegram, atau aplikasi serupa membawa Anda keluar dari situs yang bisa memperingatkan Anda atau memblokir orang itu.'},
 noface:{t:'Alasan untuk menghindari video call atau bertemu',y:'Tugas militer, pekerjaan di anjungan minyak, dokter di luar negeri, atau kamera rusak membuat Anda tidak bisa melihat siapa orang itu sebenarnya.'},
 mentor:{t:'Seorang kerabat atau “mentor” yang paham investasi',y:'Paman, bibi, atau guru dengan “tips orang dalam” sering menjadi bagian dari cerita penipuan investasi.'},
 platform:{t:'Aplikasi atau situs investasi yang dipilihkan orang itu',y:'“Platform” kripto, emas, atau forex yang disarankan kepada Anda bisa menampilkan angka palsu.'},
 profits:{t:'Membanggakan keuntungan',y:'Tangkapan layar dengan keuntungan besar dibuat supaya Anda ingin ikut.'},
 deposit:{t:'Mulai dengan setoran kecil, lalu lebih banyak',y:'Jumlah kecil di awal terlihat aman dan seolah-olah bertambah. Lalu Anda didesak menyetor lebih banyak.'},
 fees:{t:'Pajak atau biaya sebelum Anda bisa menarik uang',y:'Kalau Anda harus membayar untuk menarik uang Anda sendiri, itu tanda jelas bahwa platformnya palsu.'},
 money:{t:'Meminta uang untuk keadaan darurat, bea cukai, atau perjalanan',y:'Biaya rumah sakit, bea cukai, tiket pesawat, atau rekening yang diblokir adalah alasan umum untuk meminta uang.'},
 secret:{t:'Meminta Anda merahasiakannya dari keluarga',y:'Keluarga atau bank Anda kemungkinan akan mengenali penipuannya, jadi Anda diminta tidak bercerita kepada mereka.'}
};
if (R14ON) STORY_T.id = {t:'Percakapan ini mengikuti langkah-langkah penipuan cinta atau investasi',y:'Penipuan seperti ini berjalan berminggu-minggu. Langkah-langkah yang ditemukan ada di bagian “Bagaimana percakapan ini berjalan”.'};
if (R14ON) R12E_TR.id = {
 gamescam: {t:'Ini trik umum untuk mencuri akun game', y:'Robux, V-Bucks, Nitro, diamond, atau skin gratis, “aku tidak sengaja melaporkan akunmu, hubungi admin ini”, dan tukar-menukar yang butuh kata sandimu atau kode yang dikirim lewat SMS adalah cara untuk mengambil alih akun game. Game tidak pernah membagikan barang lewat link dari orang lain, dan staf sungguhan tidak pernah menanyakan kata sandimu atau mengirim pesan di Discord. Jangan berikan login dan kode, dan tanyakan dulu kepada orang tua atau orang yang kamu percaya.'},
 linkhide: {t:'Link atau nama file ini disamarkan', y:'Menulis link sebagai “hxxp” atau dengan [.] atau (dot), menyembunyikannya di dalam link situs lain, atau memakai karakter tersembunyi yang membalik nama file (supaya program .exe terlihat seperti .pdf) adalah trik untuk lolos dari filter dan menyembunyikan tujuan sebenarnya. Jangan dibuka. Kalau Anda butuh situs itu, ketik sendiri alamatnya.'},
 freehost: {t:'Link ini mengarah ke halaman gratis yang bisa dibuat siapa saja', y:'Alamat berakhiran github.io, web.app, pages.dev, netlify.app, dan sejenisnya adalah halaman gratis yang bisa dibuat siapa saja dalam beberapa menit. Bank, layanan email, dan perusahaan sungguhan tidak meminta Anda masuk atau membayar di sana. Pakai aplikasi perusahaan itu atau ketik sendiri alamat situsnya.'},
 macro: {t:'Anda diminta mengklik “Enable Editing” atau “Enable Content” di sebuah file', y:'Tombol itu di Word atau Excel membuat file menjalankan kode tersembunyi yang bisa memasang program jahat atau mencuri kata sandi. Tagihan atau dokumen sungguhan bisa dibaca tanpa tombol itu. Jangan diklik; tanyakan kepada pengirimnya dengan cara lain.'}
};
if (R14ON) R13B_TR.id = {callback: {t:'Pesan ini meminta Anda menelepon atau membalas tentang masalah yang tidak bisa Anda periksa', y:'Pemberitahuan yang tenang dari “pengadilan”, “bank”, “tim antipenipuan”, maskapai, atau garansi kendaraan yang meminta Anda menelepon nomor di pesan, membalas, atau menunggu telepon dari “petugas” mereka adalah awal banyak penipuan. Di telepon, Anda dibujuk untuk membayar atau memberikan kode. Cari sendiri nomornya (di kartu, tagihan, atau situs resmi kantor itu) dan telepon ke sana.'}};
// a few weights that depend on context, as r12dWeights does for German: a new number with "Ma"/"Pa", a stranger who talks
// about investing
const IDFAM = /\b(ma|mah|mama|mami|bu|ibu|pa|pah|papa|papi|ayah|nek|nenek|kek|kakek)\b/i;
function r14IdWeights(f, c){
 const {xon, ft} = c; if (!xon.id) return;
 if (f.id === 'newnum' && IDFAM.test(ft)) f.w = 3;
 if (f.id === 'stranger' && /\b(investasi|kripto|crypto|bitcoin|trading|saham|forex|profit|untung\w*|cuan)\b/i.test(ft)) f.w = 3;
}
// the words that turn Indonesian on (two different ones), and the patterns
const IDW = /\b(yang|tidak|untuk|dengan|ini|itu|anda|akan|sudah|dari|atau|juga|mohon|segera|silakan|terima|kasih|rekening|akun|hadiah|kirim|bayar|hubungi|nomor|harap|belum|kamu|aku|tolong|sekarang|karena|kalau|jika|supaya|dulu|uang|selamat|bapak|ibu|sedang|jangan|telah|bisa|pada|oleh|dalam|kepada|bagi|lebih|pukul|harus|perlu|nanti|besok|lihat|sini|buka|berikut|gagal|menerima|tanpa|langsung|hanya|biaya|minggu|ajak|teman|resmi|keuntungan|dijamin|tersebut|melalui|lewat|saat|setelah|sebelum|masih|sangat|semua|baru|anak)\b/gi;
if (R14ON) {
 const IG = '(?:[^.!?\\n]|(?<=\\d)\\.(?=\\d))'; // a dot inside a number (Rp 300.000) doesn't end the sentence
 const INUM = '(\\+62[\\s-]?|(?<![\\w+])0)8\\d{1,3}[\\s-]?\\d{3,4}[\\s-]?\\d{3,5}(?![\\w])|(?<![\\w+])\\(?0\\d{2,3}\\)?[\\s-]?\\d{6,8}(?![\\w])';
 const PCT = '(7\\d|8\\d|9[0-5]) ?%';
 const NIL = '(dana|uang|saldo|tabungan|deposito)\\w*';
 XRE.id = {
  safeacct:["\\brekening (yang )?(aman|penampungan|perlindungan|sementara|khusus)\\b","\\b(pindahkan|pindah\\w*|amankan|selamatkan|lindungi)\\b"+IG+"{0,20}\\b"+NIL+"\\b"+IG+"{0,40}\\brekening (yang )?(baru|lain)\\b"],
  official:["\\b(polisi|kepolisian|polda|polres|polsek|bareskrim|mabes polri|kejaksaan|jaksa|kpk|ojk|pengadilan|kedutaan|konsulat|imigrasi|bea cukai|ditjen pajak|interpol|bnn)\\b"+IG+"{0,60}\\b(pencucian uang|narkoba|narkotika|terlibat|tersangka|penyelidikan|penyidikan|surat penangkapan|surat panggilan|tindak pidana|kejahatan|sindikat)\\b","\\b(kami|saya) (adalah |petugas |dari |dari pihak )+(polisi|kepolisian|polda|polres|bareskrim|kejaksaan|ojk|bea cukai|kantor pajak|imigrasi|pengadilan)\\b"],
  secret:["\\b(sebutkan|bacakan|kirim(kan)? (balik|ulang)|berikan|beritahu(kan)?|beri tahu|infokan|teruskan|forward)\\b"+IG+"{0,15}\\b(kode|otp|pin|password|kata sandi|cvv|nomor kartu)\\w*\\b","\\b(kode|otp|pin|password|kata sandi|cvv)\\w*\\b"+IG+"{0,25}\\b(kirim\\w*|sebutkan|bacakan|berikan|beritahu\\w*)\\b"+IG+"{0,15}\\b(ke saya|kepada saya|ke kami|kepada kami|ke nomor ini|ke sini)\\b","\\bmasukkan\\b"+IG+"{0,25}\\b(pin|password|kata sandi|cvv|nomor kartu|kode otp|otp)\\b","\\b(foto )?(ktp|kartu identitas)\\b"+IG+"{0,40}\\b(selfie|swafoto|nomor rekening|pin|kode otp|nama ibu kandung)\\b"],
  gift:["\\b(belikan|beli\\w*|bayar\\w*|kirim\\w*)\\b"+IG+"{0,40}\\b(voucher (game|google play|steam|itunes|belanja)|kartu (google play|itunes|steam|hadiah)|gift ?cards?)\\b","\\b(voucher|gift ?cards?|kartu hadiah)\\w*\\b"+IG+"{0,60}\\b(kirim\\w*|foto\\w*|sebutkan)\\b"+IG+"{0,15}\\bkode\\w*","\\b(mem)?bayar\\w*\\b"+IG+"{0,30}\\b(dengan|pakai|memakai|lewat|menggunakan) (voucher|kartu hadiah|gift ?cards?)\\b"],
  crypto:["\\b(atm|mesin) (bitcoin|kripto|crypto)\\b","\\b(bayar|kirim|transfer|setor|deposit)\\w*\\b"+IG+"{0,40}\\b(bitcoin|btc|usdt|tether|kripto|crypto|ethereum)\\b","\\bdalam bentuk (bitcoin|btc|usdt|kripto|crypto)\\b"],
  wire:["\\b(petugas|kurir|kolega|rekan|utusan|orang suruhan)\\b"+IG+"{0,40}\\b(ambil|mengambil|menjemput|jemput)\\b"+IG+"{0,40}\\b(uang|tunai|emas|perhiasan|kartu atm|buku tabungan)\\b","\\b(transfer\\w*|kirim\\w*|setor\\w*|bayar\\w*)\\b"+IG+"{0,40}\\bke rekening (petugas|pengacara|pribadi)\\b"],
  threat:["\\b(surat penangkapan|surat perintah penangkapan|akan ditangkap|penyitaan|disita|dipenjara|diproses hukum|dipidanakan|jalur hukum|tuntutan hukum)\\b","\\b(menghindari|hindari|terhindar dari) (penangkapan|penahanan|proses hukum|tuntutan)\\b","\\b(akun|rekening|kartu|atm|sim ?card|sim|layanan|nomor)\\w*\\b"+IG+"{0,30}\\b(akan |segera )(diblokir|dinonaktifkan|dibekukan|ditutup|dihapus)\\b(?!"+IG+"{0,30}\\b(jika|apabila|bila|kalau) (anda )?(salah|keliru) (memasukkan|input|mengisi)\\b)","\\b(akun|rekening|kartu)\\w* (anda|kamu) (telah |sudah )?(diblokir|dinonaktifkan|dibekukan)\\b"],
  delivery:["\\b(paket|kiriman|pesanan|barang)\\w*\\b"+IG+"{0,60}\\b(gagal dikirim|gagal diantar|tidak dapat dikirim|tidak bisa dikirim|tertahan|ditahan|alamat (tidak lengkap|tidak valid|salah|tidak ditemukan))\\b","\\b(biaya|ongkos) (pengiriman ulang|kirim ulang|bea cukai|penyimpanan|gudang)\\b"],
  toll:["\\b(tol|e-?toll|etoll)\\b"+IG+"{0,40}\\b(belum (dibayar|lunas)|tunggakan|denda|kurang bayar)\\b"],
  ticket:["\\b(tilang|e-?tilang|etle)\\w*\\b"+IG+"{0,60}(\\bbayar\\w*|\\bbelum (di)?bayar\\b|\\bbelum lunas\\b|\\bdenda\\b|\\bbuka\\b|\\bunduh\\b|\\bdownload\\b|\\bbukti\\b|\\.apk\\b)"],
  prize:["\\b(selamat)\\b"+IG+"{0,60}\\b(memenangkan|pemenang|terpilih sebagai pemenang|mendapatkan hadiah|mendapat hadiah)\\b","\\banda (telah |resmi )?(memenangkan|terpilih sebagai pemenang|mendapatkan hadiah|mendapat hadiah)\\b","\\b(klaim|tebus|cairkan)\\w* hadiah\\w*\\b","\\b(biaya|pajak) (hadiah|undian|pemenang)\\b"],
  fee:["\\b(biaya|pajak|uang) (admin|administrasi|asuransi|pencairan|pendaftaran|materai|aktivasi|jaminan|hadiah)\\b"+IG+"{0,60}\\b(terlebih dahulu|dulu|di muka|lebih dulu|ditanggung pemenang)\\b","\\b(sebelum|agar|supaya|untuk)\\b"+IG+"{0,20}\\b(cair|dicairkan|pencairan|menerima (dana|hadiah|pinjaman)|diproses)\\b"+IG+"{0,40}\\b(bayar|transfer|lunasi)\\w*\\b","\\b(bantu|tolong|pinjam)\\w*\\b"+IG+"{0,20}\\b(bayar|kirim)\\w* (biaya|uang) (cuti|perjalanan|tiket|bea cukai|rumah sakit|karantina|visa)\\b"],
  family:["\\b(ma|mah|mama|mami|bu|ibu|pa|pah|papa|papi|ayah|nek|nenek|kek|kakek)\\b[, !]+(ini (aku|saya)|aku pakai nomor|saya pakai nomor|ini nomor (baru|aku|saya))\\b","\\b(aku|saya|anak (ibu|bapak))\\b"+IG+"{0,30}\\b(ditangkap|ditahan|kecelakaan|di kantor polisi)\\b[^\\n]{0,100}\\b(uang|transfer|kirim|tebusan|jaminan)\\b"],
  newnum:["\\b(ini|pakai) nomor (baru|baruku|teman|temanku|teman aku)\\b|\\bnomor (baru|baruku) (aku|saya)\\b","\\b(hp|handphone|ponsel|nomor)\\w*(-?ku\\b| (aku|saya|ku|lama)\\b)"+IG+"{0,15}\\b(hilang|rusak|dicuri|kecemplung|mati)\\b","\\bsimpan nomor (baru )?(ini|aku|saya)\\b"],
  invest:["\\b(profit|untung|keuntungan|imbal hasil|return|cuan)\\b"+IG+"{0,20}\\d+([.,]\\d+)? ?%"+IG+"{0,20}\\b(per|setiap|tiap|sehari|seminggu)\\b","\\d+([.,]\\d+)? ?% (per|setiap|tiap) (hari|minggu)\\b","\\b(dijamin|garansi|pasti) (untung|profit|cuan|balik modal)\\b|\\b(modal|profit|keuntungan|untung)\\b"+IG+"{0,20}\\b(kembali )?dijamin\\b","\\b(tanpa|bebas|nol) risiko\\b","\\b(robot trading|trading robot|grup vip|kelas trading|sinyal trading|copy trade)\\b"],
  job:["\\b(rating|like|review|ulasan|follow)\\b"+IG+"{0,40}\\b(komisi|dibayar|upah|dapat (uang|rp))\\b","\\b(kerja|bisnis|pekerjaan) (online|sampingan|paruh waktu|dari rumah)\\b"+IG+"{0,60}\\b(komisi|rp ?\\d|penghasilan|cuan|per hari)\\b","\\b(komisi|penghasilan|upah)\\b"+IG+"{0,20}\\brp ?\\d[\\d.,]*"+IG+"{0,20}\\b(per (hari|tugas|jam|paket)|sehari)\\b"],
  recovery:["\\b(dana|uang)\\b"+IG+"{0,40}\\b(tertipu|ditipu|penipuan)\\b"+IG+"{0,40}\\b(kembali|dikembalikan|dipulihkan)\\b","\\b(pemulihan dana|tim pemulihan)\\b"],
  overpay:["\\b(kelebihan|salah transfer|tidak sengaja|tak sengaja|keliru)\\b"+IG+"{0,40}\\b(transfer|kirim|bayar)\\w*\\b[^\\n]{0,80}\\b(kembalikan|transfer balik|kirim balik)\\w*","\\b(transfer|bayar)\\w* lebih\\b"+IG+"{0,40}\\b(kelebihan\\w*|sisanya)\\b"+IG+"{0,40}\\b(kirim|transfer|kembalikan)\\w*"],
  tech:["\\b(virus|malware|trojan)\\b"+IG+"{0,40}\\b(hp|ponsel|perangkat|komputer|laptop|terdeteksi|terinfeksi|ditemukan)\\b","\\b(hp|ponsel|perangkat|komputer|laptop) (anda|kamu)\\b"+IG+"{0,30}\\b(terinfeksi|diretas|di-?hack|terkena virus|dikunci|terkunci)\\b"],
  remote:["\\b(anydesk|teamviewer|ultraviewer|rustdesk|quick ?support|airdroid)\\b","\\b(izinkan|berikan|aktifkan)\\b"+IG+"{0,20}\\b(akses penuh|akses jarak jauh|aksesibilitas)\\b","[\\w-]+\\.apk\\b"],
  p2p:["\\b(bayar|transfer|kirim)\\w*\\b"+IG+"{0,30}\\b(dana|ovo|gopay|shopeepay|linkaja)\\b"+IG+"{0,20}\\bpribadi\\b"],
  fraud:["\\b(transaksi|aktivitas|pembelian|pembayaran|penarikan|login|akses|percobaan masuk) (yang )?(mencurigakan|tidak dikenal|tidak wajar|tidak sah|ilegal)\\b","\\b(login|masuk) dari perangkat (yang )?(tidak dikenal|baru|lain)\\b","\\bterindikasi\\b"+IG+"{0,30}\\b(penipuan|mencurigakan|ilegal|pencucian)\\b"],
  notmine:["\\b(jika|bila|apabila|kalau) (ini |itu |transaksi ini |pesanan ini |login ini )?bukan (anda|kamu)\\b","\\b(jika|bila|apabila|kalau) (anda|kamu) tidak (melakukan|merasa melakukan|mengenali)\\b"],
  verify:["\\b(verifikasi|konfirmasi|perbarui|perbaharui|validasi|aktivasi) (ulang )?(data|akun|identitas|rekening|kartu)\\b","\\b(mohon|harap|segera|silakan|wajib)\\b"+IG+"{0,30}\\b(verifikasi ulang|validasi|aktivasi ulang|reaktivasi)\\b","\\bpembaruan data\\b"],
  secrecy:["\\b(jangan|tidak usah|gak usah|nggak usah|jgn) (beritahu|bilang|kasih tahu|kasih tau|cerita|ceritakan|beri tahu|telepon|hubungi)\\w*\\b"+IG+"{0,20}\\b(siapa(-| )?siapa|siapa pun|siapapun|keluarga|orang lain|bank|suami|istri|dia|mama|mamah|papa|papah|ibu|ayah|bapak|nenek|kakek|orang ?tua|ortu)\\b","\\b(rahasiakan|rahasia kita|antara kita (saja|aja))\\b"],
  relief:["\\b(bantuan langsung tunai|blt|bansos|bantuan sosial|subsidi|prakerja|bantuan pemerintah|dana bantuan)\\b"+IG+"{0,60}\\b(cair|klaim|berhak|terpilih|isi data)\\b"],
  romance:["\\b(tentara|dokter|insinyur|perwira|anggota militer)\\b"+IG+"{0,40}\\b(pbb|misi|suriah|afganistan|yaman|irak|anjungan minyak|kapal pesiar)\\b","\\b(tidak bisa|nggak bisa|gak bisa|tak bisa) (video call|vc|panggilan video)\\b"],
  utility:["\\b(listrik|air|pdam|pln|gas)\\b"+IG+"{0,50}\\b(diputus|dimatikan|dicabut|pemutusan)\\b","\\b(pemutusan|diputus)\\b"+IG+"{0,60}\\b(bayar|pembayaran)\\b"],
  taxref:["\\b(pengembalian pajak|restitusi pajak|refund pajak|pengembalian dana pajak)\\b[^\\n]{0,100}\\b(masukkan|isi|konfirmasi|kirim\\w*|klaim|cairkan|klik)\\b"],
  loan:["\\b(pinjaman|kredit|dana tunai)\\b"+IG+"{0,40}\\b(disetujui|langsung cair|tanpa jaminan|tanpa bi checking|tanpa survei)\\b"],
  points:["\\b(poin|point|reward)\\w*\\b"+IG+"{0,40}\\b(hangus|kedaluwarsa|kadaluarsa)\\b"],
  qr:["\\b(scan|pindai)\\b"+IG+"{0,10}\\b(kode )?qr\\b"],
  boss:["\\b(lagi|sedang) (rapat|meeting)\\b"+IG+"{0,60}\\b(beli\\w*|voucher|kartu|tolong)\\b","\\b(belikan|voucher)\\b[^\\n]{0,100}\\b(lagi|sedang) (rapat|meeting)\\b"],
  sext:["\\b(rekaman|video|foto)\\b"+IG+"{0,20}\\b(pribadi|syur|telanjang|bugil|intim|memalukan)\\b[^\\n]{0,80}\\b(sebar|kontak|bayar|bitcoin)\\w*","\\b(saya|kami) (telah |sudah )?(meretas|membajak|hack)\\b"+IG+"{0,30}\\b(perangkat|hp|kamera|akun|email)\\b"],
  rental:["\\b(saya|kami) (sedang |lagi )?(di luar kota|di luar negeri|tugas di luar)\\b[^\\n]{0,100}\\b(kunci|dp|uang muka|sewa|kontrak\\w*)\\b","\\bkunci\\b"+IG+"{0,20}\\b(dikirim|kirim|lewat kurir|via kurir)\\b"],
  pet:["\\b(anak (anjing|kucing)|anjing|kucing|puppy|kitten)\\b[^\\n]{0,100}\\b(ongkir|ongkos kirim|biaya (kandang|vaksin|asuransi|pengiriman|karantina))\\b"],
  onlypay:["\\b(hanya|cuma|khusus) (bisa |menerima )?(via |lewat |melalui |pakai |dengan )?(bitcoin|kripto|usdt|voucher|gift ?card|kartu hadiah)\\b"],
  buyer:["\\b(saya|aku) (akan )?(transfer|bayar)\\w* lebih\\b","\\b(kurir|sopir|orang) (saya|suruhan saya|aku)\\b"+IG+"{0,40}\\b(ambil|jemput|mengambil)\\b"],
  payroll:["\\b(perbarui|ubah|ganti|update)\\b"+IG+"{0,30}\\b(rekening gaji|rekening payroll)\\b"],
  charity:["\\b(donasi|sumbangan|galang dana)\\b"+IG+"{0,60}\\b(pribadi|bitcoin|kripto|voucher)\\b"],
  urgent:["\\b(segera|sekarang juga|hari ini juga|malam ini juga|secepatnya|peringatan terakhir|pemberitahuan terakhir|kesempatan terakhir)\\b","\\b(menghindari|hindari) (denda|biaya tambahan|biaya keterlambatan|pemblokiran|penalti)\\b","\\b(dalam (waktu )?|sebelum )\\d+ ?(jam|menit)\\b","\\bsebelum (pukul|jam) \\d"],
  app:["\\b(gabung|masuk|pindah|lanjut|add)\\b"+IG+"{0,30}\\b(whatsapp|telegram|signal)\\b","\\bgrup (whatsapp|telegram|wa)\\b"],
  stranger:["\\b(salah sambung|salah nomor|maaf mengganggu)\\b","\\b(saya|aku) (lihat|melihat) (profil|foto) (anda|kamu)\\b","\\b(masih ingat|ingat) (aku|saya)\\b"],
  generic:["\\b(yth\\.?|yang terhormat|kepada) (nasabah|pelanggan|pengguna|customer|member)\\b","\\b(nasabah|pelanggan) (yth|yang terhormat)\\b"],
  click:["\\b(klik|ketuk|tekan|kunjungi)\\b"+IG+"{0,15}\\b(link|tautan|di sini|disini|berikut)\\b","\\b(melalui|lewat|di) (link|tautan) (berikut|ini|di bawah)\\b"],
  call:["\\b(hubungi|telepon|telpon|tlp|telp|call|wa|whatsapp)\\b"+IG+"{0,40}("+INUM+"|"+ANUM+")"],
  sellerpay:["(?<!\\b(aku|saya|kami|sudah|udah) )\\b(transfer|bayar|dp)\\w*\\b"+IG+"{0,30}\\b(dulu|terlebih dahulu|di muka)\\b"+IG+"{0,40}\\b(baru|nanti|lalu)?\\b"+IG+"{0,20}\\b(kirim|dikirim|saya kirim)\\b"],
  taskpay:["\\b(top ?up|isi) saldo\\b"+IG+"{0,40}\\b(tugas|komisi|penarikan|tarik)\\b","\\b(tugas|komisi|penarikan|menarik|tarik)\\w*\\b"+IG+"{0,60}\\b(top ?up|isi saldo|setor)\\b"],
  jobmule:["\\b(terima|menerima)\\b"+IG+"{0,20}\\bpaket\\b"+IG+"{0,40}\\b(kirim ulang|teruskan|kirimkan lagi)\\b","\\b(uang|dana)\\b"+IG+"{0,40}\\bmasuk ke rekening (anda|kamu)\\b"+IG+"{0,40}\\b(teruskan|diteruskan)\\b"],
  shopsale:["\\b(cuci gudang|obral|toko tutup|tutup toko|gulung tikar)\\b[^\\n]{0,120}?"+PCT+"|\\b(semua|seluruh) (produk|barang)\\b"+IG+"{0,10}\\bdiskon "+PCT]
 };
 const done = new Set(); // each id's patterns go to the first rule with that id (taskpay has two)
 for (const r of RULES) {
  if (done.has(r.id)) continue; done.add(r.id);
  if (XRE.id[r.id]) r.re.push(...XRE.id[r.id].map(s => XL(fold(s), 'id')));
 }
 NEGX.id = /(?:^|[^a-z])(tidak|tak|jangan|bukan|belum|tanpa|jgn|gak|nggak|enggak)\s*((pernah|akan|anda|kami|kamu|untuk|perlu|boleh)\s+)*$/;
 XGOV.id = /\b(pemerintah|polisi|kepolisian|kejaksaan|pengadilan|kedutaan|konsulat|imigrasi|bea cukai|ditjen pajak|kementerian|irs|uscis)\b/i;
 {const X={'268':'Antigua dan Barbuda','284':'Kepulauan Virgin Britania Raya','473':'Grenada','649':'Kepulauan Turks dan Caicos','664':'Montserrat','767':'Dominika','809':'Republik Dominika','829':'Republik Dominika','849':'Republik Dominika','876':'Jamaika'};for(const c in X)PLACES[c].push(X[c]);}
 PLX.id = 14;
 KINRELF.id = /\b(mama|mami|ibu|papa|papi|ayah|bapak|nenek|kakek|anak|putra|putri|cucu|keponakan|kakak|adik|tante|paman|bibi)\b/i;
 KINSQR.id = new RegExp('\\b(jangan|tidak usah|gak usah|nggak usah) (bilang|kasih tahu|kasih tau|beritahu|cerita\\w*)\\b[^.!?\\n]{0,20}\\b(siapa(-| )?siapa|siapa pun|siapapun|mama|papa|keluarga)\\b|\\b(rahasiakan|antara kita (saja|aja))\\b', 'gi');
 BRANDNAME.id = IDN;
 const STI = {
  met:["\\b(salah sambung|salah nomor)\\b|\\b(saya|aku) (lihat|melihat) (profil|foto) (anda|kamu)\\b"],
  affection:["\\b(sayangku|cintaku|kasihku|my love|bidadariku|manisku|honey)\\b"],
  moveapp:["\\b(pindah|lanjut|chat|add|tambahkan)\\b"+SG+"{0,25}\\b(whatsapp|telegram|signal)\\b"],
  noface:["\\b(anjungan minyak|misi pbb|pangkalan militer|sedang bertugas)\\b|\\b(tidak bisa|nggak bisa|gak bisa) (video call|vc|panggilan video)\\b|\\bkamera\\w* (rusak|mati)\\b"],
  mentor:["\\b(paman|om|tante|bibi|sepupu|guru|mentor)\\w*\\b"+SG+"{0,40}\\b(analis|trader|ahli|pakar|broker)\\b"],
  platform:["\\b(platform|aplikasi|situs) (trading|investasi|kripto|crypto)\\b|\\b(usdt|forex|mt4|mt5)\\b"],
  profits:["\\b(saya|aku) (sudah |baru )?(untung|profit|cuan)\\b"],
  deposit:["\\b(mulai|coba) (dari|dengan) (modal )?(kecil|sedikit|\\d+)\\b|\\b(tambah|setor) (lagi|modal)\\b|\\bvip\\b"],
  fees:["\\b(tarik|penarikan|withdraw)\\w*\\b"+SG+"{0,40}\\b(pajak|biaya|deposit|jaminan)\\b","\\b(akun|rekening|dana)\\w* (dibekukan|diblokir)\\b"],
  money:["\\b(kirim|pinjam|butuh|bantu)\\w*\\b"+SG+"{0,40}\\b(tiket pesawat|bea cukai|rumah sakit|operasi|visa|biaya cuti)\\b"],
  secret:["\\b(jangan|tidak usah) (bilang|beritahu|cerita\\w*|kasih tahu)\\b"+SG+"{0,20}\\b(siapa pun|keluarga|anak|bank)\\w*\\b"]
 };
 for (const id of Object.keys(STI)) for (const s of STI[id]) STR.push({id, lg: 'id', s: fold(s), re: null});
 // codeask (r12c's sign: a code is coming to your phone, and you are asked to send or tell it back), read on the text as it is
 R12CCODEX.id = [/\b(saya|kami|aku) (akan |sudah |baru saja |telah )?(mengirim|mengirimkan|kirim|kirimkan)\b[^.!?\n]{0,40}\b(kode|otp)\b|\b(kode|otp)\b[^.!?\n]{0,30}\b(akan |sudah |telah )?(dikirim|terkirim|masuk)\b|\b(kode|otp)\w*\b[^.!?\n]{0,20}\bsalah kirim\b/i,
  /\b(sebutkan|bacakan|kirim(kan)? balik|kirim(kan)? ulang|berikan|beritahu(kan)?|infokan|teruskan)\b[^.!?\n]{0,20}\b(kode|otp)\w*\b|\b(kode|otp)\w*\b[^.!?\n]{0,20}\b(sebutkan|bacakan|kirim(kan)? balik|kirim(kan)? ke saya)\b/giu,
  /\b(jangan|tidak|tak|jgn)\b[^.!?\n]{0,25}$/iu, /(?!)/u];
 // the honest-warning reading (r14 (1)) in Indonesian
 R14L.id = {
  neg: /\b(?:tidak pernah|tak pernah|tidak akan|tidak|tak|jangan|bukan|tanpa|dilarang|jgn|gak|nggak|enggak)\b/g,
  hypo: /\b(?:jika|kalau|bila|apabila)\s+(?:ada\s+)?(?:seseorang|orang|pihak|oknum|siapa pun|yang)\b[^,]{0,30}?\b(?:meminta|minta|menyuruh|mengaku|menelepon|menghubungi)\b|\b(?:penipu|pelaku|oknum)\b[^,]{0,30}?\b(?:meminta|minta|menyuruh|sering|biasanya|akan|mengaku)\b/g,
  cond: /\b(?:jika|kalau|bila|apabila|atau|kecuali|sampai)\s+(?:\S+\s+){0,2}$/,
  anti: /^\s*(?:lupa|ragu|panik|khawatir|menunda|tunda|terlambat|telat|takut)\b/,
  turn: /\b(?:tetapi|tapi|namun|hanya|cuma|kecuali|sekarang|jadi|maka|lalu|kemudian|segera|tolong|mohon|harap|silakan|jika|kalau|karena|melainkan|sebaliknya)\b/,
  brk: /,|\bdan\b|\bserta\b/,
  verb: /^\s*(?:beli|belikan|kirim|kirimkan|bayar|transfer|baca|bacakan|sebutkan|setor|pindahkan|tarik|pergi|telepon|hubungi|berikan|kasih|instal|unduh|download|gunakan|pakai|masukkan|klik|buka|harus|wajib|perlu)\b/,
  or: /\b(?:atau|maupun|ataupun)\b/,
  post: /^[^,]{0,40}?\b(?:adalah|itu|merupakan)\s+(?:pasti |jelas |sudah pasti )?(?:penipuan|penipu|modus penipuan)\b/,
  max: 90
 };
}
// ---- end r14 ----
// ---- r15 ----
// r15 (1): conversation openers. A "boss", pastor or friend asking "are you at your desk? quick favor" counts as a scam
// sign when a second sign of the trick is there too (can't talk, text only, a title in the signature, keep it quiet, or the
// gift-card / payment / move-money step); a "wrong number" or "is this ...?" opener counts when it turns friendly (you seem
// nice, where are you from, maybe it's fate) or comes with a photo meant for someone else; a friendly "mentor" chat counts
// when a relative or teacher who trades is paired with profits or an offer to teach you. Each needs two parts, so an
// ordinary "are you free?" text, a real wrong number or a coworker at a desk stays as it was. English, Spanish and (with
// r15 Italian) Italian. With R15 off nothing here runs.
const R15C = {
 en: {
  open: /\b(are you|r u|you) (available|free|around|busy|at (your|ur) desk|in the office)\b|\b(do|have) you (have|got) (a|a few) (moment|minute|min|sec|second)s?\b|\b(quick|small|urgent|little) (favou?r|errand|task|assignment)\b|\b(need|have) (a|an) (favou?r|errand|task|assignment)\b|\bi need you to (handle|take care of|complete|do|run|get|buy|purchase|process|send|make|pick up|move|wire)\b|\btext me (back )?when you (see|get) this\b|\b(kindly|please) (get back to me|let me know if you are)\b/i,
  cant: /\b(i'?m|i am|currently|stuck|tied up|still)\b[^.!?\n]{0,30}\b(meeting|conference|seminar|retreat|training|on a call|traveling|travelling)s?\b[^\n]{0,80}\b(can'?t|cannot|unable to|not able to) (talk|take (any )?calls?|call|answer|speak)\b|\b(can'?t|cannot|unable to) (talk|take (any )?calls?|call|speak)\b[^\n]{0,60}\b(text|reply|email|meeting|conference|seminar|retreat)\b|\btext only\b|\b(only|just) (by )?text\b|\b(reply|respond|text me)( back)? (only )?(by|via|here|at this number)\b|\bemail only\b|\bdon'?t call( me)?\b|\bphone is on silent\b|\bon my personal (phone|cell|number|email)\b|\b(new|personal) number\b|\bcan only text\b/i,
  title: /(^|[\s,(-])(ceo|cfo|coo|managing (director|partner)|director|president|pastor|father [a-z]+|reverend|rev\.|bishop|head office|your (manager|boss|supervisor|director)|dr\. ?[a-z]+)\b|\bsent from my (iphone|ipad|mobile)\b/i,
  quiet: /\b(keep (this|it) (between us|quiet|confidential|to yourself)|strictly confidential|confidential|discreet(ly)?|don'?t (mention|tell|loop)|do not (mention|tell|loop))\b/i,
  pay: /\b(gift ?cards?|google play|itunes|steam|razer|ebay cards?|visa cards?|apple cards?|amazon cards?|zelle|venmo|cash ?app|wire (transfer|\$?\d)|wire|bank transfer|move \$?\d|send (a )?payment|handle a payment|purchase|vendor|supplier)\b/i,
  gcard: /\b(gift ?cards?|google play|itunes|steam|razer gold|ebay|visa|apple|amazon|best buy)\b[^\n]{0,30}\bcards?\b|\bgift ?cards?\b/i,
  gstep: /\b(scratch\w*|codes?|pins?|(photos?|pictures?|pics?) of|numbers? on the back|card numbers?|for (a |our |my )?(clients?|customers?|staff|parishioners?)|reimburse|refund you|pay you back)\b/i,
  wrong: /\b(wrong (number|person)|(typed|saved|sent this to|texted) the wrong|i (must|might) have (saved|typed|sent)|gave me (this|your) number|found your number|is this (mr\.?|mrs\.?|ms\.?|miss|coach|dr\.?)? ?[a-z]+\s*\?|(oh|wait),? (you'?re|you are) not\b|wait,? who is this|not you\s*\?)/i,
  turn: /\b(you (seem|sound|look) (so |very |like a |like )?(nice|kind|friendly|lovely|sweet|trustworthy|interesting|nice person)|you have a nice name|(maybe|perhaps) it'?s (fate|destiny)|what a coincidence|(can|could|may) we (be friends|chat|talk|keep (chatting|talking))|keep chatting|do you mind if we (keep )?(chat|talk)|since (we'?re|we are) (already )?(talking|chatting)|since i already texted|where are you (from|based|located)|where do you live|what do you do( for (work|a living))?\s*\?|may i (ask|know) your name|nice to meet you,? anyway|anyway,? (it'?s )?(nice|good) to meet you|i'?m (so )?(new to|lonely)|been so lonely|are you a (businessman|businesswoman)|i work in (finance|crypto|trading|investment))\b/i,
  photo: /\[(image|photo|picture|pic)\]|📷|📸|\b(here (is|are) the (photos?|pictures?|pics?)|photos? from|pictures? from|picture of)\b/i,
  mentor: /\b(uncle|aunt|auntie|cousin|teacher|mentor|tutor)\b[^\n]{0,70}\b(analyst|expert|trader|trading|signals?|strategy|wall street|fund|quant|crypto|bitcoin|gold|futures|forex|coins?|ai trading|market)\b|\b(crypto|trading|investment|forex|gold|futures)\b[^\n]{0,40}\b(uncle|aunt|auntie|teacher|mentor)\b/i,
  gain: /\b(i (made|earned|gained|profited)|gave me|made me|returns? of|up) \$?\d[\d,.]*(k|%| percent)?|\bdoubled my (money|investment)\b|\b\d+% (this|last|a|per) (week|month|day)\b|\b(will|to) go up \d+%/i,
  offer: /\b(i can|i could|let me|want me to|shall i) (teach|show|guide|help|introduce|share)\b|\b(start|try) (with )?(small|a small amount|a little)\b|\bstart small\b|\bdo you (invest|trade)\b|\bbefore it'?s too late\b|\bmost people don'?t know\b|\bmove to (telegram|whatsapp)\b|\bchat on (whatsapp|telegram)\b/i
 },
 es: {
  open: /\b(estas|esta usted|andas) (disponible|libre|en (tu|su) (escritorio|oficina))\b|\b(tienes|tiene) un (momento|minuto)\b|\b(favor|recado|encargo) (rapido|urgente|pequeno)\b|\bnecesito (un favor|que (compres|me hagas|envies|mandes|transfieras|pagues))\b/i,
  cant: /\b(estoy|sigo) en (una )?(reunion|junta|conferencia|seminario)\b[^\n]{0,60}\b(no puedo|sin poder) (hablar|llamar|contestar|atender)\b|\b(no puedo|sin poder) (hablar|llamar|atender)\b[^\n]{0,50}\b(mensaje|reunion|correo)\b|\bsolo (por )?mensajes?\b|\bresponde(me)? (solo )?por (mensaje|correo)\b|\bno me llames\b/i,
  title: /\b(director(a)?|gerente|presidente|pastor|padre [a-z]+|jefe)\b/i,
  quiet: /\b(confidencial|discreto|discrecion|no (se lo )?(digas|comentes|menciones))\b/i,
  pay: /\b(tarjetas? de regalo|google play|itunes|steam|zelle|venmo|transferencia|proveedor)\b/i,
  gcard: /\btarjetas? (de regalo|de amazon|de google play|de itunes|de apple|de steam)\b/i,
  gstep: /\b(codigos?|pines?|fotos? de|raspa\w*|para (un |una )?client\w*|te (lo )?reembols\w*)\b/i,
  wrong: /\b(numero equivocado|me equivoque de numero|equivoque de (numero|persona)|me dieron (este|tu) numero|eres [a-z]+\s*\?)/i,
  turn: /\b(pareces|parece usted|se te ve|suenas) (muy |tan )?(amable|simpatic[oa]|buena persona|agradable)\b|\bque casualidad\b|\bde donde eres\b|\ba que te dedicas\b|\bpodemos ser amigos\b|\bseguimos (hablando|platicando)\b/i,
  photo: /\[(imagen|foto)\]|📷|📸|\baqui (esta|estan) las fotos\b/i,
  mentor: /\b(tio|tia|primo|prima|profesor|maestro|mentor)\b[^\n]{0,70}\b(analista|experto|trader|trading|cripto\w*|bitcoin|forex|senales|inversion\w*|invertir|bolsa)\b/i,
  gain: /\b(gane|he ganado|me dio) (un )?\$?\d[\d,.]*( ?%| por ciento)?|\bduplique mi dinero\b/i,
  offer: /\b(te (enseno|ensenare|muestro|explico|ayudo)|empieza con poco|empezar con poco|invierte poco)\b/i
 }
};
const R15ESW = /\b(estas|estoy|necesito|reunion|puedo|hablar|numero|equivocado|eres|pareces|mensaje|perdon|hola|gracias|donde|tienes|tarjetas|codigos|compres|mandame)\b/g;
// which readings to try: English always, Spanish (and Italian with r15) when the page or the text is in that language
function r15ConvLangs(lang, ft, xon) {
 const out = ['en']; if (lang === 'es' || distinct(R14ESW, ft) >= 2 || distinct(R15ESW, ft) >= 2) out.push('es');
 if (R15C.it && (lang === 'it' || xon.it)) out.push('it');
 return out;
}
function r15Span(re, s) { const m = re.exec(s); return m ? [m.index, m.index + m[0].length] : null; }
// adds or raises a sign to weight w with the span found (the sign's own text comes from its rule, translated as usual)
function r15Raise(fired, add, id, w, sp) {
 const f = fired.find(x => x.id === id);
 if (f) { if (f.w < w) f.w = w; if (sp && !f.spans.some(s => s[0] === sp[0] && s[1] === sp[1])) f.spans.push(sp); return; }
 const r = RULES.find(x => x.id === id); if (!r || !sp) return; add(id, w, r.t, r.y, [sp]);
}
// a span in English text that r14's negation reading takes as negated ("will never ask you for ..."), as r14Neg decides it
function r15Negated(text, sp) { const r = r14Negated('en', text, sp[0], sp[1]); return r === true || (!!r && !r14Veto('en', r)); }
function r15Conv(c) {
 const {text, ft, fired, add, xon, lang} = c;
 for (const lg of r15ConvLangs(lang, ft, xon)) {
  const X = R15C[lg], s = lg === 'en' ? text : ft; if (!X) continue;
  // the boss / pastor / friend favor
  const op = r15Span(X.open, s);
  if (op) {
   const two = X.cant.test(s) || X.title.test(s) || X.quiet.test(s) || X.pay.test(s);
   // not in a warning that says the boss never asks for this (r14's negation reading, English text)
   if (two && !(lg === 'en' && r15Negated(text, op))) r15Raise(fired, add, 'boss', 3, op);
  }
  // the gift-card step: gift cards asked for with their codes, photos or a client story, even across sentences
  const gc = r15Span(X.gcard, s);
  if (gc && X.gstep.test(s.slice(Math.max(0, gc[0] - 120), gc[1] + 160)) && (op || X.cant.test(s) || X.quiet.test(s) || /\b(i need|get|buy|purchase|pick up|grab)\b|\b(necesito|compra|compres)\b/i.test(s.slice(Math.max(0, gc[0] - 60), gc[0]))) &&
      !/\b(birthday|grandma|grandpa|teacher'?s|chip(ping)? in|retirement gift|wedding|cumpleanos|abuel[oa]|compleanno|nonn[ao]|matrimonio|maestra|colletta)\b/i.test(s))
   r15Raise(fired, add, 'gift', 4, gc);
  // the wrong-number opener that turns friendly, or a photo sent to the "wrong" person
  const wr = r15Span(X.wrong, s);
  if (wr && (X.turn.test(s) || (X.photo.test(s) && /\b(wrong|who is this|not you|equivocad)/i.test(s) && X.turn.test(s)))) r15Raise(fired, add, 'stranger', 3, wr);
  // the friendly investment mentor
  const mt = r15Span(X.mentor, s);
  if (mt && (X.gain.test(s) || X.offer.test(s))) r15Raise(fired, add, 'invest', 3, mt);
  else if (X.gain.test(s) && X.offer.test(s) && /\b(trading|crypto|bitcoin|coin|gold|forex|futures|platform|portfolio|cripto\w*|plataforma)\b/i.test(s)) r15Raise(fired, add, 'invest', 3, r15Span(X.gain, s));
 }
}
// all the r15 sign steps, run after every other sign and weight (r15Idn, r15It and r15B4 are there when their parts are)
function r15Signs(c) {
 r15Conv(c);
 if (typeof r15Idn === 'function') r15Idn(c);
 if (typeof r15It === 'function') r15It(c);
 if (typeof r15B4 === 'function') r15B4(c);
}
// r15 (2): narrower Indonesian patterns. Version 20's Indonesian "don't tell anyone" (secrecy) and "if this wasn't you"
// (notmine) patterns also fired on ordinary notices: a bank's debit notice that says "if this wasn't you, call our call
// centre", an OTP text that says "don't tell anyone this code", a family chat about a surprise. Here, only for highlights
// read in Indonesian:
//  - notmine, and the "segera" (now) of urgent next to "call / block / change", are dropped when the message has no link, no
//    mobile number or other long phone number, no app file and asks for no code, PIN or password (the bank's own short
//    call-centre number, a 0xx landline or its app is fine);
//  - secrecy is dropped when its own sentence is about a code, PIN or password (the honest "keep this code to yourself"), or
//    when the message has nothing about money, the police or a payment and asks for no code;
//  - a card transaction that was "approved" (loan) and a parcel that could not be delivered (delivery) are dropped when the
//    message has no link, no mobile number, no app file and asks for no payment.
// A scam with a link, a mobile number to call or a request for money keeps every sign it had.
const R15IDP = {
 notmine: /\bbukan (anda|kamu)\b|\b(anda|kamu) tidak (melakukan|merasa|mengenali)\b/i,
 secrecy: /\b(jangan|tidak usah|gak usah|nggak usah|jgn|rahasiakan)\b/i,
 urgent: /^segera$/i,
 loan: /\bkredit\b/i,
 delivery: /\b(paket|kiriman|pesanan|barang)\w*\b/i
};
const R15IMOB = /(\+62|(?<![\w+])62|(?<![\w+])0)8\d{1,3}[\s-]?\d{3,4}[\s-]?\d{3,5}(?!\d)/;
// a long phone number that is not an Indonesian landline (0xx) or a bank's short call-centre number (14xxx, 1500xxx) is a
// number the message wants called (a US-style 555-201-8890 in a "was this you?" text), so such a message is not plain
const R15IPHONE = /(?<![\w+])(?!0|14\d{3}\b|1500\d{3}\b|1[\s-]?500)(\+?\d[\d\s().-]{8,16}\d)(?![\w])/g;
function r15IPhone(text) { for (const m of text.matchAll(R15IPHONE)) { if (m[1].replace(/\D/g, '').length >= 10) return true; } return false; }
const R15IASK = /\b(balas|kirim\w*|sebutkan|bacakan|infokan|teruskan|forward)\b[^.!?\n]{0,30}\b(pin|password|kata sandi|nomor kartu|cvv|otp|kode)\b/i;
const R15ICODE = /\b(kode|otp|pin|password|kata sandi|rekam medis)\b/i;
const R15IMONEY = /\b(transfer\w*|tf|kirim\w*|uang|rp|juta|ribu|rekening|bayar\w*|dana|saldo|tabungan|tebusan|ongkir|pinjam\w*|pulsa|voucher|polisi|polda|jaksa|kejaksaan|cod|denda|biaya|hadiah|ditangkap|ditahan|kecelakaan|rumah sakit|narkoba)\b/i;
const R15IPAY = /\b(bayar|transfer|tf|lunasi)\b|\bkirim\w* (uang|ongkir|biaya|dana)\b/i;
function r15Idn(c) {
 const {text, ft, L, fired, xon} = c; if (!xon.id) return;
 const plain = !L.length && !R15IMOB.test(text) && !r15IPhone(text) && !/\.apk\b/i.test(text) && !R15IASK.test(ft);
 const sentence = (a, b) => { let i = a; while (i > 0 && !/[.!?\n]/.test(ft[i - 1])) i--; let j = b; while (j < ft.length && !/[.!?\n]/.test(ft[j])) j++; return ft.slice(i, j); };
 for (let k = fired.length - 1; k >= 0; k--) {
  const f = fired[k], P = R15IDP[f.id]; if (!P || f.note) continue;
  const keep = f.spans.filter(([a, b]) => {
   const sp = ft.slice(a, b); if (!P.test(sp)) return true;
   if (f.id === 'notmine') return !plain;
   if (f.id === 'urgent') return !(plain && /^\s*(hubungi|blokir|ganti|ubah)\b/i.test(ft.slice(b, b + 12)));
   if (f.id === 'secrecy') return !(R15ICODE.test(sentence(a, b)) && !R15IASK.test(ft)) && (R15IMONEY.test(ft) || R15IASK.test(ft));
   if (f.id === 'loan') return !(plain && /\bkartu kredit\b/i.test(ft.slice(Math.max(0, a - 6), b + 6)) && /\b(transaksi|tagihan|limit|belanja)\b/i.test(ft));
   if (f.id === 'delivery') return !(plain && !R15IPAY.test(ft));
   return true;
  });
  if (keep.length === f.spans.length) continue;
  if (keep.length) f.spans = keep; else fired.splice(k, 1);
 }
}
// r15 (4): Italian (it), the 16th language, added the way Indonesian was (r14). The sign texts below (IT, and the it
// entries of the shop, relative-in-trouble, r11a, r12a, r12c, story, r12e and r13b texts) and the patterns are
// machine-translated and NOT reviewed by a native speaker. With R15 off nothing here is used: IT is not in the sign-text
// index TR, the it entries are not set, and xlangs never turns Italian on.
const ITN = b => ({'the IRS':'l’IRS (il fisco degli Stati Uniti)','Social Security':'la Social Security (previdenza degli Stati Uniti)'})[b] || b;
const IT = {
 safeacct:{t:'Le chiedono di spostare i soldi su un conto “sicuro”',y:'Nessuna banca, ente pubblico o forza dell’ordine vera le chiede di spostare i soldi per proteggerli, o di consegnarli a qualcuno che passa a ritirarli. È sempre una truffa.'},
 ticket:{t:'Il messaggio dice che ha una multa o una sanzione da pagare',y:'Gli SMS su multe, sanzioni o patente sospesa sono una truffa comune. Tribunali ed enti non chiedono di pagare tramite un link in un SMS e non mandano il verbale come file di un’app. Controlli da sé sul sito o sull’app ufficiale, o chiami un numero che già conosce.'},
 upgrade:{t:'Il messaggio dice che un pagamento è bloccato finché non cambia il conto o paga una commissione',y:'Le email false di “app di pagamento” dicono che i soldi sono bloccati finché non apre un conto business o rimborsa l’acquirente. Zelle, Venmo, Cash App e i portafogli digitali non funzionano così. Controlli il saldo nell’app vera.'},
 buyer:{t:'Ci sono segni di un falso acquirente',y:'I falsi acquirenti offrono più del prezzo, non possono venire di persona, mandano un corriere o un link di “pagamento sicuro” e poi chiedono i dati della carta o un codice. Incontri l’acquirente di persona e si faccia pagare in contanti, o usi il pagamento interno del sito di annunci.'},
 taxref:{t:'Il messaggio dice che ha diritto a un rimborso delle tasse',y:'L’Agenzia delle Entrate e l’IRS non mandano link per SMS o email per ritirare un rimborso. Controlli da sé sul sito ufficiale, scrivendo l’indirizzo a mano.'},
 points:{t:'Il messaggio dice che i suoi punti premio stanno per scadere',y:'Gli SMS con un link su punti in scadenza sono un’esca comune. Controlli i punti nell’app della banca o del negozio.'},
 loan:{t:'Il messaggio dice che un prestito che non ha chiesto è stato approvato',y:'Le offerte di prestito a sorpresa finiscono spesso con una “commissione anticipata”. Un vero finanziatore non chiede soldi prima di prestarli.'},
 utility:{t:'Il messaggio dice che luce, acqua o gas verranno staccati',y:'Le aziende di luce e acqua mandano prima un avviso scritto e non chiedono un pagamento immediato sul conto di un incaricato, con ricariche o tramite un link. Chiami il numero scritto sulla bolletta.'},
 medicare:{t:'Il messaggio parla di Medicare o di apparecchi medici gratis',y:'Medicare non telefona e non manda SMS o email per chiedere il suo numero o offrire apparecchi o test gratis. Chiami 1-800-MEDICARE o apra da sé medicare.gov.'},
 boss:{t:'È una strana richiesta di favore, forse da un “capo” o da un amico',y:'I truffatori si fingono il capo, il parroco o un amico che è “in riunione” e ha bisogno di un aiuto veloce, spesso carte regalo. Chiami la persona al numero che usa di solito.'},
 notmine:{t:'Il messaggio dice che le hanno addebitato un acquisto che non ha fatto',y:'Fatture e ricevute false servono a farla agitare e chiamare il loro “servizio clienti”. Meglio controllare il conto nell’app o sul sito vero.'},
 qr:{t:'Le chiedono di scansionare un codice QR',y:'Un codice QR è un link nascosto. I truffatori attaccano codici falsi sui parchimetri e li mandano nei messaggi. Meglio scrivere a mano l’indirizzo del sito.'},
 newnum:{t:'Il messaggio arriva da un numero nuovo e dice di essere qualcuno che conosce',y:'Prima di rispondere o mandare qualcosa, chieda alla persona al numero che ha già salvato.'},
 rental:{t:'Il proprietario non può farle vedere la casa o la stanza di persona',y:'Gli annunci falsi usano foto di case vere. Il “proprietario” è sempre via e chiede una caparra prima che lei la veda. Non paghi finché non è entrato e non sa chi è il proprietario.'},
 pet:{t:'Il messaggio vende un animale che non può vedere di persona',y:'Le truffe dei cuccioli usano foto rubate, poi arrivano le spese di “trasporto”, “gabbia” o “assicurazione”. Veda l’animale di persona o in videochiamata prima di pagare qualsiasi cosa.'},
 onlypay:{t:'Il messaggio accetta solo pagamenti che non si possono annullare',y:'Un venditore onesto accetta pagamenti normali con tutela per l’acquirente. “Solo carte regalo, ricariche o cripto” da uno sconosciuto è un segno comune di vendita falsa.'},
 fee:{t:'Il messaggio chiede una commissione prima di darle qualcosa',y:'Pagare una spesa per ricevere un premio, un aiuto, un prestito, un lavoro o un rimborso è proprio la truffa. Un ente serio non la fa mai pagare per questo.'},
 invoice:{t:'È una fattura o un rinnovo inaspettato con un numero di telefono',y:'Le fatture false di “Norton”, “Geek Squad”, “PayPal” o “Amazon” servono a farla chiamare per un rimborso. Chi risponde cercherà di entrare nel suo computer o nel suo conto. Meglio controllare l’account sul sito vero.'},
 payroll:{t:'Le chiedono di cambiare il conto dello stipendio',y:'I criminali mandano email false dall’“ufficio del personale” o dalle “paghe” per deviare lo stipendio. Chieda di persona o a un numero che conosce prima di cambiare qualcosa.'},
 charity:{t:'Il messaggio chiede una donazione tramite un’app di pagamento o un conto personale',y:'Le vere associazioni hanno un loro sito e rilasciano una ricevuta. Le raccolte dopo un disastro su un conto personale, con ricariche o in cripto sono una truffa comune. Doni a un’associazione che conosce già.'},
 remote:{t:'Le chiedono di installare un’app o un file che può controllare il telefono o il computer',y:'App come AnyDesk o TeamViewer, e i file .apk mandati per messaggio (“foto del pacco”, “invito”, “verbale”), possono far controllare a uno sconosciuto il dispositivo e l’home banking. Un vero supporto tecnico non la contatta all’improvviso e non chiede questo. Non apra e non installi questi file.'},
 sext:{t:'Il messaggio dice di avere un video imbarazzante di lei',y:'Le email di ricatto come questa vengono mandate a milioni di persone. Non hanno quasi mai niente. Non risponda e non paghi.'},
 crypto:{t:'Il messaggio chiede cripto o un bancomat per bitcoin',y:'Solo i truffatori chiedono di pagare in cripto o di inserire contanti in un bancomat per bitcoin. Una volta mandati, i soldi sono persi.'},
 gift:{t:'Le chiedono di pagare con carte regalo o ricariche',y:'Nessuna azienda, banca o ente vero accetta pagamenti con carte Google Play, carte regalo o ricariche. Chi chiede i codici è un truffatore.'},
 secret:{t:'Il messaggio chiede dati personali',y:'Banche e aziende vere non chiedono password, PIN o il codice che le mandano per SMS. Chi chiede il codice vuole entrare nel suo account.'},
 wire:{t:'Le chiedono di fare un bonifico o di consegnare contanti',y:'I soldi mandati con un bonifico e i contanti ritirati da un corriere o spediti per posta non tornano quasi mai. Per questo i truffatori li vogliono.'},
 threat:{t:'Il messaggio la minaccia',y:'Le minacce di arresto, denuncia, pignoramento o conto bloccato servono a spaventarla perché agisca in fretta. Polizia ed enti non minacciano per SMS, email o telefono.'},
 delivery:{t:'Il messaggio dice che c’è un problema con un pacco',y:'Gli SMS su pacchi falsi sono tra le truffe più frequenti. I corrieri non mandano link o file per pagare spese o cambiare indirizzo. Segua il pacco nell’app o sul sito del corriere.'},
 toll:{t:'Il messaggio dice che non ha pagato un pedaggio',y:'I messaggi con un link su pedaggi non pagati sono quasi sempre una truffa. Controlli il suo account scrivendo a mano l’indirizzo del gestore.'},
 prize:{t:'Il messaggio dice che ha vinto qualcosa',y:'Se non ha partecipato, non ha vinto. Un premio vero non chiede mai una spesa o i dati bancari per riceverlo.'},
 family:{t:'Il messaggio dice di essere un familiare, con un numero nuovo o nei guai',y:'I truffatori si fingono figli, nipoti o altri parenti in difficoltà. Chiami la persona al numero che ha già salvato, o un altro familiare, prima di mandare qualcosa.'},
 invest:{t:'Il messaggio promette soldi facili con un investimento',y:'Guadagni garantiti o molto alti sono il segno delle truffe d’investimento, quelle che costano di più. Un investimento vero non promette mai che non si può perdere.'},
 job:{t:'Il messaggio offre soldi facili per un lavoro semplice',y:'Le offerte di lavoro non richieste che pagano molto per mettere “mi piace” ai video o recensire prodotti sono truffe dei compiti. Alla fine le chiedono di pagare per “sbloccare” i guadagni. Non paghi mai per essere pagato.'},
 recovery:{t:'Il messaggio offre di recuperare soldi persi',y:'Chi ha perso soldi in una truffa viene spesso ricontattato da falsi “servizi di recupero”. Un ente vero non fa pagare per restituirle i suoi soldi.'},
 overpay:{t:'Il messaggio dice che ha ricevuto troppo e deve restituire la differenza',y:'In questa truffa il primo pagamento viene poi annullato, e i soldi che lei rimanda sono i suoi. Aspetti che la sua banca confermi che i soldi sono davvero arrivati prima di restituire qualcosa.'},
 tech:{t:'Il messaggio dice che il dispositivo ha un virus o che le è stato addebitato qualcosa',y:'Gli avvisi di virus falsi e i rinnovi falsi servono a farla chiamare un “supporto tecnico”. Microsoft, Apple e i negozi non la contattano per sistemarle il computer.'},
 p2p:{t:'Le chiedono di pagare con un’app di pagamento',y:'Pagare con un portafoglio digitale o un’app di trasferimento è come pagare in contanti: è difficile riavere i soldi. La usi solo con persone che conosce bene.'},
 fraud:{t:'È un avviso di “operazione sospetta”',y:'Anche le banche vere mandano messaggi così, ed è per questo che i truffatori li copiano. Non usi il numero o il link del messaggio. Chiami il numero sul retro della carta.'},
 verify:{t:'Le chiedono di “verificare” o “aggiornare” l’account',y:'I messaggi di phishing vogliono che inserisca i dati tramite il loro link. Meglio aprire l’app dell’azienda o scrivere a mano l’indirizzo del sito.'},
 secrecy:{t:'Le chiedono di tenerlo segreto',y:'I truffatori le dicono di non parlarne con la famiglia o la banca, perché riconoscerebbero la truffa. Ne parli prima con qualcuno di cui si fida.'},
 relief:{t:'Il messaggio offre soldi dallo Stato o un aiuto per i debiti',y:'Gli enti pubblici non mandano SMS e non telefonano per distribuire aiuti, e non fanno mai pagare per riceverli.'},
 romance:{t:'Ci sono segni di una truffa sentimentale',y:'I truffatori si fingono soldati, medici o lavoratori all’estero, conquistano la sua fiducia, evitano le videochiamate e poi hanno bisogno di soldi per spese o viaggi.'},
 official:{t:'Il messaggio dice di venire dalla polizia, da un’ambasciata o da un ente pubblico',y:'I truffatori si fingono polizia, consolato o ente pubblico e spesso dicono che il suo nome, il passaporto o il conto sono coinvolti in un reato. Le forze dell’ordine vere non telefonano e non scrivono per chiedere soldi o dati personali. Chiuda e cerchi da sé il numero dell’ufficio.'},
 urgent:{t:'Il messaggio le mette fretta',y:'I truffatori mettono fretta perché non abbia il tempo di controllare. Un’azienda vera le lascia tempo.'},
 app:{t:'Il messaggio vuole passare a un’altra app',y:'Passare a WhatsApp o Telegram la porta fuori dalla piattaforma che potrebbe avvisarla o bloccare il truffatore.'},
 stranger:{t:'È un messaggio cordiale da uno sconosciuto',y:'Alcune truffe iniziano con un “numero sbagliato” o un saluto improvviso, diventano un’amicizia e poi un’offerta d’investimento. La cosa più sicura è non rispondere.'},
 generic:{t:'Il messaggio non dice il suo nome',y:'I messaggi a un “Gentile cliente” vengono mandati a migliaia di persone insieme. Un’azienda di cui è cliente di solito conosce il suo nome.'},
 click:{t:'Il messaggio insiste perché apra un link',y:'Non lo apra. Apra l’app dell’azienda o scriva a mano l’indirizzo del sito.'},
 call:{t:'Le chiedono di chiamare un numero scritto nel messaggio',y:'I truffatori scrivono nel messaggio il loro numero. Cerchi da sé il numero, sull’estratto conto, sulla carta o sul sito ufficiale.'},
 ip:{t:'Il link è una serie di numeri, non il nome di un sito',y:'Le aziende vere usano il nome del loro sito, non un indirizzo fatto solo di numeri. Così si nasconde chi c’è dietro il link.'},
 puny:{t:'Il link usa lettere camuffate',y:'L’indirizzo usa caratteri speciali che possono sembrare identici al nome di un sito vero.'},
 atsign:{t:'Il link è fatto per ingannare l’occhio',y:'Tutto quello che sta prima della @ in un link viene ignorato. Il sito vero è la parte dopo.'},
 short:{t:'Il link è accorciato, quindi non si vede dove porta',y:'I link accorciati nascondono l’indirizzo vero. Le aziende li mandano di rado in messaggi su account o pagamenti.'},
 tld:a=>({t:'L’indirizzo del sito ha una finale insolita',y:'Finali come .'+a.tld+' costano poco e piacciono ai truffatori. Le grandi aziende e gli enti pubblici usano indirizzi che conosce, come .it, .gov.it o .com.'}),
 fakename:a=>({t:'Il link scrive male il nome di un’azienda',y:'Questo indirizzo imita '+ITN(a.b)+' con lettere o numeri scambiati. È un sito falso fatto per sembrare vero.'}),
 lookalike:a=>({t:'Il link si spaccia per il sito di '+ITN(a.b),y:'Il link usa il nome di '+ITN(a.b)+', ma il sito vero è '+a.r+'. Il sito di '+ITN(a.b)+' è '+a.real+'.'}),
 mismatch:a=>({t:'Il messaggio dice di venire da '+ITN(a.b)+', ma il link porta altrove',y:'Il messaggio nomina '+ITN(a.b)+', ma il link porta a '+a.r+', non a '+a.real+'.'}),
 govlink:a=>({t:'Il messaggio dice di venire da un ente pubblico, ma il link non è un sito .gov',y:'I siti del governo degli Stati Uniti finiscono in .gov. Questo link porta a '+a.r+'.'}),
 fakesender:a=>({t:'L’indirizzo email scrive male il nome di un’azienda',y:'L’indirizzo del mittente imita '+ITN(a.b)+' con lettere o numeri scambiati.'}),
 lookalikesender:a=>({t:'Questa email non viene davvero da '+ITN(a.b),y:'L’email usa il nome di '+ITN(a.b)+', ma è stata mandata da '+a.r+'. '+ITN(a.b)+' manda email da '+a.real+'.'}),
 freemail:a=>({t:'Il messaggio dice di venire da un’azienda o da un ente, ma usa un indirizzo email gratuito',y:'Il mittente usa un indirizzo personale su '+a.r+'. Le aziende e gli enti veri scrivono dal loro dominio.'}),
 intlcode:a => a.code === '+222'
  ? {t:'Il messaggio contiene un numero con il prefisso +222 dell’Africa occidentale', y:'La FCC (l’autorità delle comunicazioni degli Stati Uniti) avverte delle chiamate notturne dal prefisso +222. È un numero estero: richiamare può costarle caro. Non richiami numeri che non conosce.'}
  : {t:'Il messaggio contiene un numero con il prefisso ' + a.code + ' (' + place(a.code, 'it', true) + ')', y:'Il prefisso ' + a.code + ' sembra un numero degli Stati Uniti, ma è un numero estero. La FTC (l’autorità per i consumatori degli Stati Uniti) avverte delle chiamate “a uno squillo” da prefissi come questo, spesso dei Caraibi. Richiamare può costarle caro. Non richiami numeri che non conosce.'},
 hdrfail: a => ({t: 'Questa email non ha superato i controlli che mostrano chi l’ha mandata davvero', y: 'I dati nascosti mostrano un esito negativo per ' + a.which.join(' e ') + '. Questi controlli verificano che un’email venga davvero dall’indirizzo nella riga “Da” (mittente). Un esito negativo spesso significa che qualcuno si spaccia per quel mittente.'}),
 hdrweak: a => ({t: 'Un controllo del mittente non è riuscito del tutto', y: 'I dati nascosti mostrano un esito debole per ' + a.which.join(' e ') + '. Succede anche con alcune email vere, quindi da solo è un segno piccolo.'}),
 hdrreply: a => ({t: 'La risposta andrebbe a un altro indirizzo', y: 'L’email viene da ' + a.from + ', ma se risponde, la risposta va a ' + a.reply + '. I truffatori lo fanno perché le risposte arrivino a loro.'}),
 hdrbrand: a => ({t: 'Il nome del mittente è ' + ITN(a.b) + ', ma l’indirizzo email no', y: 'Il nome mostrato è ' + ITN(a.b) + ', ma l’email viene da ' + a.d + '. ' + ITN(a.b) + ' manda email da ' + a.real + '. Chiunque può scrivere il nome che vuole nella riga “Da” (mittente).'}),
 hdrreturn: a => ({t: 'Le email non consegnate tornerebbero a un altro indirizzo', y: 'Le copie non consegnate tornano a ' + a.ret + ', non a ' + a.from + '. I servizi di invio in massa lo fanno spesso, quindi da solo di solito è normale.'}),
 idn: {t:'Il nome del sito usa lettere che non sono dell’alfabeto inglese', y:'Molti siti veri in altre lingue si scrivono così. Si assicuri solo che sia il nome che si aspetta. Da solo è un segno piccolo.'},
 script: {t:'Questo link non è un normale indirizzo web', y:'I link che iniziano con “javascript:” o “data:” non portano a un sito. Possono eseguire codice nascosto o mostrare una pagina falsa direttamente sullo schermo.'},
 brandpath: a => ({t:'Il link nomina '+ITN(a.b)+', ma porta a un altro sito', y:'Il link porta in realtà a '+a.r+'. Se '+ITN(a.b)+' compare nella parte finale del link, non vuol dire che sia il sito di quell’azienda.'}),
 http: {t:'Il link non è protetto e sembra una pagina di accesso o di pagamento', y:'Il link inizia con http, non https. Le pagine di accesso e di pagamento di solito usano https. Da solo è un segno piccolo.'},
 odd: {t:'Il nome del sito è molto lungo o sembra casuale', y:'I truffatori usano spesso nomi lunghi o confusi che possono creare in fretta. Da solo è un segno piccolo.'}
};
if (R15ON) SHOP_TR.it = ({
 shopsale: {t:'Il messaggio promette sconti enormi, come un negozio che chiude', y:'I negozi online falsi dicono spesso di chiudere o fanno sconti dal 70 al 90% su tutto perché lei si affretti. Compri su siti che conosce e, prima di comprare, cerchi il nome del negozio insieme alla parola “truffa”.'},
 shoptimer: {t:'C’è un conto alla rovescia che la spinge a comprare subito', y:'I negozi falsi mostrano un conto alla rovescia perché compri prima di controllare. Non abbia fretta: cerchi il nome del negozio insieme alla parola “truffa” e legga prima le recensioni.'},
 shoppay: {t:'Le chiedono di pagare in un modo difficile da annullare', y:'Uno sconto per chi paga con bonifico, conto personale, cripto o ricariche, o l’avviso che la carta di credito “non è disponibile”, è un segno comune di negozio falso. I soldi mandati così tornano difficilmente. Paghi con carta di credito o con il pagamento ufficiale del marketplace, così può contestare se qualcosa va storto.'},
 shopname: a => ({t:'Il link sembra il negozio di '+ITN(a.b)+', ma non è il sito di '+ITN(a.b), y:'I negozi falsi uniscono un nome famoso a parole come “outlet”, “sale” o “official”. Il sito in realtà è '+a.r+'. Per comprare da '+ITN(a.b)+', scriva a mano l’indirizzo o usi l’app.'}),
 shopmail: {t:'L’unico contatto del negozio è un indirizzo email gratuito', y:'I negozi falsi spesso danno solo un indirizzo Gmail o Outlook, senza un indirizzo del negozio. Cerchi il nome del negozio insieme alla parola “truffa” e legga le recensioni prima di comprare.'}
});
if (R15ON) KIN_TR.it = {t:'Un parente nei guai ha bisogno di soldi e le chiede di non dirlo a nessuno', y:'I truffatori possono imitare la voce di una persona cara da un breve video su internet e poi telefonare in preda al panico per un arresto, un avvocato o un incidente. Chiuda e chiami la persona al numero che ha già salvato, o faccia una domanda a cui solo lei può rispondere. Aiuta anche una parola d’ordine di famiglia decisa prima.'};
if (R15ON) R11_TR.it = {
 sellerpay: {t:'Il venditore o il proprietario chiede un pagamento difficile da annullare prima che lei riceva qualcosa', y:'Venditori e proprietari falsi chiedono un bonifico anticipato, un conto personale, ricariche o cripto, spesso “senza rimborso”. Quei soldi quasi non tornano. Veda prima l’oggetto o la casa di persona, o paghi con il pagamento ufficiale del sito o con carta di credito.'},
 taskpay: {t:'Le chiedono di pagare o ricaricare prima di ricevere i suoi guadagni', y:'Le truffe dei “compiti” e del “lavoro online” mostrano guadagni falsi e poi dicono che deve ricaricare, versare o pagare una commissione o una tassa per sbloccare i compiti o prelevare. Ogni pagamento è perso e ne chiedono sempre di più. Un lavoro vero non la fa mai pagare per essere pagata.'},
 jobmule: {t:'Questo “lavoro” le chiede di far passare soldi o pacchi per loro', y:'I lavori falsi le mandano un assegno da incassare e poi le dicono di mandare soldi a un “fornitore”, o di ricevere e rispedire pacchi, o di far passare pagamenti sul suo conto. L’assegno poi viene respinto e lei deve i soldi alla banca, e i pacchi o i soldi sono spesso rubati, il che può metterla nei guai con la legge. Non incassi assegni e non faccia passare soldi o pacchi per un datore di lavoro che non ha mai incontrato.'}
};
if (R15ON) R12_TR.it = {shopsite: {t:'Il link porta a un negozio con un indirizzo web economico e insolito', y:'I negozi falsi aggiungono parole come “outlet” o “sale” a indirizzi economici che finiscono in .vip, .top o .shop, e offrono prezzi troppo belli per essere veri. Prima di comprare, cerchi il nome del negozio insieme alla parola “truffa” e legga le recensioni, o compri su un sito che conosce.'}};
if (R15ON) R12C_TR.it = {
 codeask: {t:'Le chiedono di dire il codice mandato al suo telefono', y:'Una banca, un negozio o un’azienda vera non le chiede mai di leggere, inoltrare o dare il codice che le manda per SMS. Quel codice apre il suo account o autorizza un pagamento. Non lo dia a nessuno: chiuda e chiami il numero sulla carta o sul sito ufficiale dell’azienda.'},
 disguise: {t:'Le parole sono camuffate con caratteri strani', y:'Numeri al posto delle lettere, punti o spazi tra le lettere, caratteri invisibili e forme di lettere insolite servono a passare i filtri antispam. Le aziende vere scrivono normalmente.'},
 filelure: {t:'Il messaggio dice che qualcuno ha condiviso un file o un messaggio con lei, ma il link non è il servizio vero', y:'I falsi “documento condiviso”, “firma richiesta” e “nuovo messaggio vocale” portano a una pagina che ruba la password della sua email. Apra il file nell’app o sul sito che usa di solito, o chieda al mittente in un altro modo.'},
 hiddenlink: {t:'Il vero indirizzo del link è nascosto dietro altre parole', y:'In questa email, le parole su cui cliccherebbe non portano dove porta il link. Guardi l’indirizzo vero scritto tra parentesi. Se non conosce quel sito, non lo apra.'},
 bankchange: {t:'Il messaggio dice che il conto bancario di un’azienda o di una persona è cambiato', y:'Le email false del tipo “abbiamo cambiato IBAN” deviano i pagamenti di fatture o stipendi sul conto del truffatore. Prima di cambiare i dati di pagamento, chiami l’azienda o la persona al numero che ha già, non a quello del messaggio.'},
 paylink: {t:'Le chiedono di pagare una fattura tramite un link nel messaggio', y:'Fatture e spese false possono sembrare calme e cortesi, ma il link porta a una pagina di pagamento che ruba i dati della carta. Paghi solo nell’app dell’azienda o scrivendo a mano l’indirizzo del sito.'}
};
if (R15ON) ST.it = {
 met:{t:'Inizia con uno sconosciuto: un “numero sbagliato” o un messaggio su internet',y:'Molte di queste truffe iniziano con un SMS mandato “per sbaglio” o un saluto cordiale da qualcuno che non ha mai incontrato.'},
 affection:{t:'Parole d’affetto e nomignoli, molto presto',y:'Chi la chiama “tesoro” o “amore mio” dopo pochi giorni sta costruendo fiducia in fretta.'},
 moveapp:{t:'La conversazione passa a un’altra app',y:'Passare a WhatsApp, Telegram o app simili la porta fuori dal sito che potrebbe avvisarla o bloccare quella persona.'},
 noface:{t:'Scuse per evitare videochiamate o incontri',y:'Una missione militare, una piattaforma petrolifera, un medico all’estero o una fotocamera rotta le impediscono di vedere chi è davvero.'},
 mentor:{t:'Un parente o un “mentore” esperto di investimenti',y:'Uno zio, una zia o un insegnante con “consigli riservati” fa spesso parte delle truffe d’investimento.'},
 platform:{t:'Un’app o un sito d’investimento scelto da quella persona',y:'Una “piattaforma” di cripto, oro o forex suggerita a lei può mostrare numeri falsi.'},
 profits:{t:'Si vanta dei guadagni',y:'Le schermate con grandi guadagni servono a farle venire voglia di partecipare.'},
 deposit:{t:'Si inizia con un versamento piccolo, poi di più',y:'Le prime piccole somme sembrano sicure e sembrano crescere. Poi la spingono a versare di più.'},
 fees:{t:'Tasse o commissioni prima di poter prelevare',y:'Se deve pagare per prelevare i suoi stessi soldi, è un segno chiaro che la piattaforma è falsa.'},
 money:{t:'Chiede soldi per un’emergenza, la dogana o un viaggio',y:'Spese d’ospedale, dogana, biglietti aerei o conti bloccati sono motivi comuni per chiedere soldi.'},
 secret:{t:'Le chiede di tenerlo segreto alla famiglia',y:'La famiglia o la banca probabilmente riconoscerebbero la truffa, per questo le chiede di non dirlo.'}
};
if (R15ON) STORY_T.it = {t:'Questa conversazione segue le tappe di una truffa sentimentale o d’investimento',y:'Truffe come questa durano settimane. Le tappe trovate sono nella sezione “Come procede questa conversazione”.'};
if (R15ON) R12E_TR.it = {
 gamescam: {t:'È un trucco comune per rubare account di videogiochi', y:'Robux, V-Bucks, Nitro, gemme o skin gratis, “ho segnalato il tuo account per sbaglio, scrivi a questo admin”, e scambi che richiedono la tua password o il codice mandato per SMS servono a rubare l’account. I giochi non regalano oggetti tramite link di altre persone, e lo staff vero non chiede mai la password né scrive su Discord. Non dare accesso e codici, e chiedi prima a un genitore o a una persona di cui ti fidi.'},
 linkhide: {t:'Il link o il nome del file è camuffato', y:'Scrivere un link come “hxxp” o con [.] o (dot), nasconderlo dentro il link di un altro sito, o usare caratteri nascosti che invertono il nome del file (così un programma .exe sembra un .pdf) sono trucchi per passare i filtri e nascondere la destinazione vera. Non lo apra. Se le serve quel sito, scriva a mano l’indirizzo.'},
 freehost: {t:'Il link porta a una pagina gratuita che chiunque può creare', y:'Gli indirizzi che finiscono in github.io, web.app, pages.dev, netlify.app e simili sono pagine gratuite che chiunque crea in pochi minuti. Banche, servizi email e aziende vere non le chiedono di accedere o pagare lì. Usi l’app dell’azienda o scriva a mano l’indirizzo del sito.'},
 macro: {t:'Le chiedono di cliccare “Abilita modifica” o “Abilita contenuto” in un file', y:'Quel pulsante in Word o Excel fa eseguire al file codice nascosto che può installare programmi dannosi o rubare password. Una fattura o un documento vero si legge senza quel pulsante. Non clicchi; chieda al mittente in un altro modo.'}
};
if (R15ON) R13B_TR.it = {callback: {t:'Il messaggio le chiede di chiamare o rispondere per un problema che non può controllare', y:'Un avviso tranquillo da un “tribunale”, una “banca”, un “ufficio antifrode”, una compagnia aerea o una garanzia dell’auto che le chiede di chiamare il numero del messaggio, di rispondere o di aspettare la telefonata di un loro “operatore” è l’inizio di molte truffe. Al telefono la convincono a pagare o a dare un codice. Cerchi da sé il numero (sulla carta, sulla bolletta o sul sito ufficiale dell’ufficio) e chiami lì.'}};
// a few weights that depend on context, as r14IdWeights does for Indonesian: a new number with "mamma"/"papà", a stranger
// who talks about investing
const ITFAM = /\b(mamma|mami|papa|babbo|nonna|nonno)\b/i;
function r15ItWeights(f, c){
 const {xon, ft} = c; if (!xon.it) return;
 if (f.id === 'newnum' && ITFAM.test(ft)) f.w = 3;
 if (f.id === 'stranger' && /\b(investiment\w*|investo|investire|cripto\w*|crypto|bitcoin|trading|azioni|forex|profitt\w*|guadagn\w*)\b/i.test(ft)) f.w = 3;
}
// the words that turn Italian on (two different ones, on the folded copy; none of them a common word of the other languages)
const ITW = /\b(della|delle|degli|dello|nella|nelle|negli|sono|questo|questa|questi|grazie|ciao|perche|anche|oggi|domani|tuo|tuoi|suoi|abbiamo|siamo|essere|stato|stata|gli|soldi|bonifico|pacco|spedizione|gentile|clicca|scusa|scusi|nostro|nostra|vostro|ancora|dopo|adesso|puoi|devi|molto|tutto|tutti|allora|favore|sulla|ecco|voglio|fatto|giorno|settimana|buongiorno|buonasera|codice|verra|chiami|pagare|paghi|bloccato|bloccata|vinto|messaggio|vuoi|qualcuno|nessuno|niente|ricevuto|ricevere|conferma|accedi|scrivimi|mandami|suo|sua|avviso|multa|veicolo|verbale|pagata|pagato|scarichi|scarica|prestito|ricevi|garanzie|pronto|compila|dati|vittime|ricarica|codici|operatore|tassa|sblocco|prelevare|profitti|piattaforma|parcheggio|evitare|scansiona|allegato|guadagna|lavorando|recensioni|compito|compiti|contatta|sospeso|sospesa|limitata|limitato|sicurezza|accesso|chiama|inviato|oppure|ogni|vostra|sconto|scontati|negozio|consegna|indirizzo|bolletta|fornitura|truffa|denaro|stipendio)\b/gi;
if (R15ON) {
 const IG = '(?:[^.!?\\n]|(?<=\\d)[.,](?=\\d))'; // a dot or comma inside a number (1.300 €, 2,99 €) doesn't end the sentence
 const INUM = '(?:\\+39[\\s.-]?|(?<![\\w+]))3\\d{2}[\\s.-]?\\d{3}[\\s.-]?\\d{3,4}(?![\\w])|(?<![\\w+])0\\d{1,3}[\\s.-]?\\d{5,8}(?![\\w])';
 const PCT = '(7\\d|8\\d|9[0-5]) ?%';
 XRE.it = {
  safeacct:["\\bconto (di )?(sicurezza|sicuro|protetto|temporaneo|tecnico|di appoggio)\\b","\\b(spost\\w*|trasferisc\\w*|trasferir\\w*|mett\\w* al sicuro|protegger\\w*)\\b"+IG+"{0,30}\\b(soldi|risparmi|denaro|fondi|saldo)\\b"+IG+"{0,40}\\b(nuovo conto|altro conto|conto (sicuro|protetto))\\b"],
  official:["\\b(polizia|carabinieri|guardia di finanza|questura|procura|tribunale|interpol|ambasciata|consolato|polizia postale|dogana)\\b"+IG+"{0,60}\\b(riciclaggio|indagin\\w*|indagat\\w*|coinvolt\\w*|mandato di arresto|reato|denuncia|frode|droga|stupefacenti)\\b","\\b(siamo|sono|la chiamo|ti chiamo) (della |dalla |dei |del |un agente della |un agente dei |il maresciallo dei )?(polizia|carabinieri|guardia di finanza|questura|procura|polizia postale)\\b"],
  secret:["\\b(comunic(a|hi|ateci|amelo|ami|aci)|dimmi|dica|dicci|dettami|detti|legga|leggimi|inoltr(a|i|alo|amelo|ami|ilo|atelo)|mand(a|ami|i|amelo|alo|aci)|invia(mi|melo|lo|ci)?|invii|fornisca|fornisci|forniscimi|dammi|mi dia)\\b"+IG+"{0,20}\\b(codic\\w*|otp|pin|password|cvv|numero della carta|credenziali)\\b","\\binser\\w*\\b"+IG+"{0,25}\\b(pin|password|cvv|numero della carta|credenziali)\\b"],
  gift:["\\b(compra\\w*|compri|acquist\\w*|prend\\w*|pag\\w*|ricaric\\w*)\\b"+IG+"{0,40}\\b(carte? regalo|gift ?cards?|buoni? (amazon|google play|itunes|steam)|carte? (google play|itunes|steam)|paysafecard)\\b","\\b(carte? regalo|gift ?cards?|buoni regalo|paysafecard|ricarica\\w*)\\b"+IG+"{0,60}\\b(mand\\w*|invi\\w*|foto\\w*|comunic\\w*|scatt\\w*)\\b"+IG+"{0,20}\\bcodic\\w*","\\bpag\\w*\\b"+IG+"{0,30}\\b(con|in|tramite) (carte? regalo|gift ?cards?|buoni regalo|paysafecard)\\b"],
  crypto:["\\b(bancomat|atm|sportello) (bitcoin|crypto|cripto)\\b","\\b(pag\\w*|invi\\w*|mand\\w*|trasferisc\\w*|deposit\\w*|vers\\w*)\\b"+IG+"{0,40}\\b(bitcoin|btc|usdt|tether|ethereum)\\b"],
  wire:["\\b(corriere|incaricato|collega|addetto|nostro agente)\\b"+IG+"{0,40}\\b(ritir\\w*|passer\\w* a prendere|a prendere)\\b"+IG+"{0,40}\\b(soldi|contanti|denaro|oro|gioielli|bancomat)\\b","\\b(bonific\\w*|vers\\w*|trasferisc\\w*)\\b"+IG+"{0,40}\\bsul (conto|iban) (dell'agente|dell'avvocato|del funzionario|personale)\\b"],
  threat:["\\b(mandato di arresto|sara arrestat\\w*|verra arrestat\\w*|denuncia penale|procedimento penale|azioni legali|pignoramento)\\b","\\b(evitare|evita|eviti) (l'arresto|il mandato|la denuncia|il procedimento|azioni legali|il pignoramento)\\b","\\b(conto|account|carta|scheda|sim|utenza)\\w*\\b"+IG+"{0,30}\\b(verra|sara|viene) (bloccat|sospes|disattivat|chius|eliminat|cancellat)\\w*\\b","\\b(conto|account|carta)\\w*( \\w+)? (e stato|e stata|risulta|sono stati) (bloccat|sospes|disattivat|limitat)\\w*\\b"],
  delivery:["\\b(pacco|pacchi|spedizion\\w*|consegna|collo)\\b"+IG+"{0,60}\\b(non (e stato |e stata )?(consegnat|recapitat)\\w*|mancata consegna|in giacenza|in sospeso|trattenut\\w*|indirizzo (errato|incompleto|non valido|sbagliato)|restituit\\w* al mittente)","\\b(spese|costi|tassa|tasse) (di )?(riconsegna|rispedizione|giacenza|sdoganamento)\\b"],
  toll:["\\b(pedaggi\\w*|telepass|autostrad\\w*)\\b"+IG+"{0,40}\\b(non pagat\\w*|insolut\\w*|da saldare|arretrat\\w*|mancato pagamento)\\b"],
  ticket:["\\b(multa|multe|contravvenzion\\w*|verbale)\\b"+IG+"{0,60}(\\bpag\\w*|\\bnon pagat\\w*|\\bscaric\\w*|\\bvisualizz\\w*|\\.apk\\b)","\\b(scansion\\w*|inquadr\\w*)\\b"+IG+"{0,40}\\bpag\\w*\\b"+IG+"{0,40}\\b(multa|sanzione)\\b"],
  prize:["\\b(complimenti|congratulazioni)\\b"+IG+"{0,60}\\b(hai vinto|ha vinto|vincitor\\w*|sei stat[oa] selezionat\\w*|e stat[oa] selezionat\\w*|premio)\\b","\\b(sei stat[oa]|e stat[oa]) (estratt|selezionat)[oa]\\b"+IG+"{0,40}\\b(vincitor\\w*|premio|vincita)\\b","\\b(hai|ha) vinto (un|una|il|la)\\b"+IG+"{0,30}\\b(buono|premio|iphone|smartphone|viaggio|euro)\\b","\\b(riscatt|ritir|reclam)\\w* (il |la |il tuo |la tua )?(premio|vincita)\\b"],
  fee:["\\b(tass\\w*|spes\\w*|commission\\w*|costi?) (amministrativ\\w*|di sblocco|di pratica|di istruttoria|di svincolo)\\b","\\b(per|prima di) (ritirare|riscattare|ricevere|sbloccare|svincolare|prelevare|ottenere)\\b"+IG+"{0,40}\\b(pag\\w*|vers\\w*|bonific\\w*|ricaric\\w*)\\b","\\b(pag\\w*|vers\\w*)\\b"+IG+"{0,20}\\b(in anticipo|prima|anticipat\\w*)\\b"+IG+"{0,30}\\b(commission\\w*|tass\\w*|spes\\w*|costi?)\\b"],
  family:["\\b(mamma|mami|papa|babbo|nonna|nonno)\\b[, !]+(sono io|questo e il mio (nuovo )?numero|ho cambiato numero|ho un nuovo numero)\\b","\\b(sono stat[oa]|mi hanno|ho avuto)\\b"+IG+"{0,30}\\b(arrestat\\w*|fermat\\w*|un incidente|in questura|in caserma)\\b[^\\n]{0,100}\\b(soldi|bonifico|mandami|cauzione|avvocato)\\b"],
  newnum:["\\b(ho cambiato numero|nuovo numero|numero nuovo|questo e il mio numero)\\b","\\b(telefono|cellulare|smartphone)\\b"+IG+"{0,20}\\b(rott\\w*|cadut\\w*|pers[oa]|rubat[oa]|smarrit\\w*)\\b|\\b(rott\\w*|rubat[oa]|pers[oa])\\b"+IG+"{0,6}\\b(il )?(mio )?(telefono|cellulare)\\b","\\b(salva|memorizza|registra) (questo|il mio nuovo) numero\\b|\\bsalva questo\\b"],
  invest:["\\b(rendiment\\w*|profitt\\w*|guadagn\\w*)\\b"+IG+"{0,20}\\d+([.,]\\d+)? ?%"+IG+"{0,20}\\b(al giorno|a settimana|alla settimana|al mese|ogni giorno|giornalier\\w*|settimanal\\w*)\\b","\\d+([.,]\\d+)? ?% (al giorno|a settimana|alla settimana|giornalier\\w*)","\\b(rendimento|profitto|guadagno|guadagni) (garantit\\w*|sicur\\w*|assicurat\\w*)\\b","\\b(raddoppia\\w*|triplica\\w*) (il tuo |i tuoi )?(capitale|soldi|investimento|denaro)\\b","\\b(robot di trading|trading bot|gruppo vip|segnali di trading|copy trading)\\b"],
  job:["\\b(recension\\w*|like|mi piace|valutazion\\w*|follow)\\b"+IG+"{0,40}\\b(commission\\w*|pagat\\w*|guadagn\\w*|compenso)\\b","\\b(lavor\\w*) (da casa|online|part[ -]time|da remoto)\\b"+IG+"{0,60}\\b(commission\\w*|guadagn\\w*|al giorno)\\b","\\bguadagn\\w*\\b"+IG+"{0,20}\\d+ ?(€|euro)"+IG+"{0,20}\\b(al giorno|all'ora|a settimana)\\b"],
  recovery:["\\b(soldi|denaro|fondi|somme)\\b"+IG+"{0,40}\\b(truff\\w*|persi|perduti|rubati)\\b"+IG+"{0,40}\\b(recuper\\w*|restitu\\w*|rimborsat\\w*)\\b","\\brecuper\\w*\\b"+IG+"{0,30}\\b(soldi|denaro|fondi)\\b"+IG+"{0,30}\\b(truff\\w*|persi)\\b"],
  overpay:["\\b(per errore|per sbaglio|in eccesso|di troppo)\\b"+IG+"{0,40}\\b(bonific\\w*|pagat\\w*|inviat\\w*|mandat\\w*|versat\\w*|accreditat\\w*)\\b[^\\n]{0,80}\\b(restitu\\w*|rimand\\w*|ridammi|rinvi\\w*)","\\bpagat\\w* di piu\\b"+IG+"{0,40}\\b(restitu\\w*|differenza|rimand\\w*)"],
  tech:["\\b(virus|malware|trojan|spyware)\\b"+IG+"{0,40}\\b(pc|computer|telefono|dispositivo|smartphone|rilevat\\w*|infett\\w*)\\b","\\b(pc|computer|telefono|dispositivo|smartphone)\\b"+IG+"{0,30}\\b(infett|hackerat|compromess)\\w*\\b","\\b(trovat|rilevat|individuat)\\w* (un )?(virus|malware|trojan)\\b","\\b(il suo|il tuo) (computer|pc) (e stato |e )?bloccat\\w*"],
  remote:["\\b(anydesk|teamviewer|ultraviewer|rustdesk|quick ?support|airdroid)\\b","\\b(consent\\w*|autorizz\\w*|attiv\\w*|concedi|conceda)\\b"+IG+"{0,20}\\b(accesso remoto|controllo remoto|accessibilita)\\b","[\\w-]+\\.apk\\b"],
  p2p:["\\b(pag\\w*|ricaric\\w*|mand\\w*|invi\\w*)\\b"+IG+"{0,30}\\b(postepay|satispay|paypal|revolut)\\b"+IG+"{0,30}\\b(personale|intestat\\w* a me)\\b","\\bricarica (postepay|paysafecard)\\b"],
  fraud:["\\b(accesso|transazion\\w*|operazion\\w*|attivita|pagamento|tentativo di pagamento|tentativo di accesso|addebito|prelievo) (sospett\\w*|anomal\\w*|non autorizzat\\w*|insolit\\w*|fraudolent\\w*)\\b","\\b(accesso|login) da (un )?(dispositivo|luogo|paese) (sconosciut\\w*|nuovo|diverso)\\b"],
  notmine:["\\bse non (e stato|e stata|sei stato|sei stata|ha effettuato|hai effettuato|riconosci|riconosce)\\b"],
  verify:["\\b(verific\\w*|conferm\\w*|aggiorn\\w*|valid\\w*|riattiv\\w*|sblocc\\w*)\\b"+IG+"{0,15}\\b(dati|account|identita|conto|carta|profilo|credenziali)\\b","\\b(accedi|acceda)\\b"+IG+"{0,20}\\bper (sbloccar|verificar|riattivar|confermar)\\w*"],
  secrecy:["\\b(non (dirlo|dire niente|dire nulla|parlarne|ne parlare|dirglielo|avvisare|informare|coinvolgere)|non dica|non ne parli)\\b"+IG+"{0,20}\\b(a nessuno|nessuno|famiglia|familiari|banca|mamma|papa|marito|moglie|figli|parenti|genitori)\\b","\\b(tienilo|teniamolo|resti|rimanga) (segreto|riservat\\w*|tra noi|tra di noi)\\b","\\b(acqua in bocca|resta tra noi|rimanga tra noi)\\b"],
  relief:["\\b(bonus (sociale|governativo|inps|statale|energia|bollette)|assegno (unico|sociale)|sussidio|rimborso inps|reddito di (cittadinanza|inclusione)|contributo (statale|governativo|a fondo perduto))\\b"+IG+"{0,60}\\b(pront\\w*|richied\\w*|ottien\\w*|ritira\\w*|compil\\w*|riceverlo|riceverla|clicca|spetta)\\b"],
  romance:["\\b(soldat\\w*|militare|medico|ingegnere|ufficiale)\\b"+IG+"{0,40}\\b(onu|missione|siria|afghanistan|yemen|iraq|piattaforma petrolifera)\\b","\\b(non posso|non riesco a) (fare )?(videochiamat\\w*|video ?chiamat\\w*)\\b"],
  utility:["\\b(luce|gas|acqua|fornitura|energia|elettricita|utenza)\\b"+IG+"{0,50}\\b(interrott\\w*|sospes\\w*|staccat\\w*|distacco|sospensione)\\b"+IG+"{0,60}\\b(pag\\w*|morosita|insolut\\w*)\\b","\\b(distacco|sospensione della fornitura|interruzione della fornitura)\\b"+IG+"{0,60}\\bpag\\w*\\b"],
  taxref:["\\b(rimborso (irpef|fiscale|delle tasse|tasse|730)|diritto a un rimborso)\\b[^\\n]{0,100}\\b(compil\\w*|inserisc\\w*|conferm\\w*|clicca|riceverlo|richiedi\\w*|dati della carta)\\b"],
  loan:["\\b(prestito|finanziamento|credito)\\b"+IG+"{0,40}\\b(pre-?approvat\\w*|senza garanzie|senza busta paga|anche a protestati|anche cattivi pagatori|in 24 ore)\\b"],
  points:["\\b(punti|punti fedelta|cashback)\\b"+IG+"{0,40}\\b(scad\\w*|perderai|verranno persi)\\b"],
  qr:["\\b(scansiona\\w*|inquadra\\w*)\\b"+IG+"{0,15}\\b(il |questo |un )?(codice )?qr\\b"],
  boss:["\\b(sono|sto) in (riunione|meeting|conferenza)\\b[^\\n]{0,80}\\b(compr\\w*|carte regalo|buoni|favore)\\b","\\b(compr\\w*|carte regalo)\\b[^\\n]{0,100}\\b(sono|sto) in (riunione|meeting)\\b"],
  sext:["\\b(video|registrazion\\w*|foto)\\b"+IG+"{0,30}\\b(compromettent\\w*|intim\\w*|nud\\w*|imbarazzant\\w*)\\b[^\\n]{0,80}\\b(diffond\\w*|pubblic\\w*|contatti|pag\\w*|bitcoin)","\\b(abbiamo|ho) (accesso|hackerato|violato)\\b"+IG+"{0,30}\\b(webcam|dispositivo|telefono|account|email|computer)\\b"],
  rental:["\\b(sono|siamo) (all'estero|fuori citta|fuori sede|in trasferta)\\b[^\\n]{0,100}\\b(chiavi|caparra|affitto|deposito|contratto)\\b","\\bchiavi\\b"+IG+"{0,30}\\b(spedisc\\w*|spedit\\w*|per posta|tramite corriere)\\b"],
  pet:["\\b(cucciol\\w*|cane|cani|gatt\\w*|barboncin\\w*|bulldog|chihuahua|yorkshire)\\b[^\\n]{0,120}\\b(pag\\w*|spes\\w*|costo|costi)\\b"+IG+"{0,30}\\b(trasporto|spedizione|gabbia|vaccin\\w*|assicurazione)\\b"],
  onlypay:["\\b(solo|soltanto|esclusivamente|unicamente) (con |tramite |in |via )?(bitcoin|cripto\\w*|usdt|carte regalo|gift ?cards?|paysafecard|ricarica postepay|western union)\\b"],
  buyer:["\\b(ti|le) (pago|paghero|verso|mando) (di piu|piu del prezzo|il doppio)\\b","\\b(il mio corriere|un mio incaricato|il mio autista)\\b"+IG+"{0,40}\\b(ritir\\w*|passa a prendere|prender\\w*)\\b","\\b(ti invio|ti mando|le invio) (un |il )?link\\b"+IG+"{0,40}\\b(ricevere|incassare) (il pagamento|i soldi)\\b","\\b(conferm\\w*|sblocc\\w*|ricev\\w*) (il pagamento|i soldi|l'accredito)\\b"+IG+"{0,40}\\b(vendita|venduto|annuncio|subito)\\b"],
  payroll:["\\b(aggiorn\\w*|modific\\w*|cambi\\w*|comunic\\w*)\\b"+IG+"{0,30}\\b(iban|conto|coordinate bancarie)\\b"+IG+"{0,30}\\b(stipendio|busta paga|cedolino)\\b","\\b(stipendio|busta paga)\\b"+IG+"{0,30}\\b(nuovo iban|nuove coordinate|nuovo conto)\\b"],
  charity:["\\b(dona|donazione|donazioni|raccolta fondi|beneficenza)\\b"+IG+"{0,60}\\b(personale|bitcoin|cripto\\w*|ricarica|postepay|carte regalo|paysafecard)\\b"],
  urgent:["\\b(entro oggi|oggi stesso|entro stasera|ultimo avviso|ultima possibilita|ultimo sollecito|avviso finale)\\b","\\b(paga|paghi|verifica|verifichi|chiama|chiami|accedi|acceda|clicca|clicchi|aggiorna|aggiorni|conferma|confermi)\\w* (subito|immediatamente)\\b","\\b(per evitare|evita|eviti) (la sospensione|il blocco|sanzioni|penali|la multa|il distacco|la chiusura)\\b","\\bentro (le )?\\d+ ?(ore|minuti)\\b"],
  app:["\\b(scrivimi|contattami|contatta\\w*|passa\\w*|unisciti|entra|aggiungimi|continuiamo)\\b"+IG+"{0,30}\\b(whatsapp|telegram|signal)\\b","\\bgruppo (telegram|vip)\\b"],
  stranger:["\\b(ho sbagliato numero|scusi il disturbo|scusa il disturbo)\\b","\\bho (visto|conosciuto) il tuo profilo\\b","\\bti ricordi di me\\b"],
  generic:["\\b(gentile|caro|egregio) (cliente|utente|titolare|correntista)\\b"],
  click:["\\b(clicca|clicchi|tocca|premi|visita)\\b"+IG+"{0,15}\\b(qui|sul link|il link|questo link|il seguente link)\\b","\\b(tramite|attraverso|dal) (il )?(link|collegamento) (seguente|qui sotto|sotto|in basso)\\b"],
  call:["\\b(chiam\\w*|telefon\\w*|contatt\\w*|richiam\\w*|whatsapp)\\b"+IG+"{0,40}("+INUM+"|"+ANUM+")"],
  sellerpay:["\\b(bonific\\w*|pag\\w*|caparra|anticipo|acconto)\\b"+IG+"{0,30}\\b(prima|in anticipo|anticipat\\w*)\\b"+IG+"{0,40}\\b(spedisc\\w*|spediro|invio|mando)\\b","\\b(dopo che|appena) (mi )?(mandi|invii|fai|paghi|versi)\\b"+IG+"{0,30}\\b(caparra|anticipo|bonifico|acconto)\\b"],
  taskpay:["\\b(ricaric\\w*|deposit\\w*|vers\\w*)\\b"+IG+"{0,40}\\b(compit\\w*|commission\\w*|prelev\\w*)\\b","\\b(compit\\w*|commission\\w*|prelev\\w*)\\b"+IG+"{0,60}\\b(ricaric\\w*|deposit\\w*|versare|versamento)\\b","\\b(tass\\w*|commission\\w*) di sblocco\\b|\\b(tass\\w*|commission\\w*)\\b"+IG+"{0,20}\\bper (prelevare|sbloccare)\\b"],
  jobmule:["\\b(ricev\\w*)\\b"+IG+"{0,20}\\b(pacchi|pacco)\\b"+IG+"{0,40}\\b(rispedi\\w*|inoltr\\w*)\\b","\\b(soldi|denaro|bonifico)\\b"+IG+"{0,40}\\bsul (tuo|suo) conto\\b"+IG+"{0,40}\\b(inoltr\\w*|trasferi\\w*|giri\\w*)\\b"],
  shopsale:["\\b(svendita|liquidazione totale|chiusura (negozio|attivita)|chiudiamo|cessata attivita|svuota tutto)\\b[^\\n]{0,120}?"+PCT+"|\\b(tutti i prodotti|ogni articolo)\\b"+IG+"{0,10}\\bscontat\\w* (del |al )?"+PCT]
 };
 const done = new Set(); // each id's patterns go to the first rule with that id (taskpay has two)
 for (const r of RULES) {
  if (done.has(r.id)) continue; done.add(r.id);
  if (XRE.it[r.id]) r.re.push(...XRE.it[r.id].map(s => XL(fold(s), 'it')));
 }
 NEGX.it = /(?:^|[^a-z])(non|mai|senza|nessuno|ne)\s*((mai|ti|le|vi|ci|lo|la|deve|devi|devono|chiede|chiedera|chiederemo|chiederanno|e|sara|verra|per)\s+)*$/;
 XGOV.it = /\b(governo|polizia|carabinieri|guardia di finanza|questura|procura|tribunale|ambasciata|consolato|agenzia delle entrate|inps|ministero|prefettura|irs|uscis)\b/i;
 {const X={'268':'Antigua e Barbuda','284':'Isole Vergini Britanniche','473':'Grenada','649':'Isole Turks e Caicos','664':'Montserrat','767':'Dominica','809':'Repubblica Dominicana','829':'Repubblica Dominicana','849':'Repubblica Dominicana','876':'Giamaica'};for(const c in X)PLACES[c].push(X[c]);}
 PLX.it = 15;
 KINRELF.it = /\b(mamma|mami|papa|babbo|nonna|nonno|figlio|figlia|nipote|fratello|sorella|zia|zio|cugin\w*)\b/i;
 KINSQR.it = new RegExp('\\bnon (dirlo|dire niente|dire nulla|dirglielo|ne parlare) (a nessuno|alla mamma|al papa|ai genitori|alla famiglia|a casa)\\b|\\b(acqua in bocca|resta tra noi|rimanga tra noi)\\b', 'gi');
 BRANDNAME.it = ITN;
 const STT = {
  met:["\\b(ho sbagliato numero|numero sbagliato)\\b|\\bho (visto|conosciuto) il tuo profilo\\b"],
  affection:["\\b(amore mio|tesoro mio|mia cara|mio caro|tesoro|my love|honey)\\b"],
  moveapp:["\\b(passiamo|continuiamo|scrivimi|aggiungimi|parliamo)\\b"+SG+"{0,25}\\b(whatsapp|telegram|signal)\\b"],
  noface:["\\b(piattaforma petrolifera|missione onu|base militare|in missione)\\b|\\b(non posso|non riesco a) (fare )?(videochiamat\\w*|video ?chiamat\\w*)\\b|\\b(fotocamera|webcam)\\w* (rott\\w*|non funziona)\\b"],
  mentor:["\\b(zio|zia|cugin\\w*|professore|insegnante|mentore)\\b"+SG+"{0,40}\\b(analista|trader|esperto|broker)\\b"],
  platform:["\\b(piattaforma|app|sito) (di )?(trading|investimento|investimenti|cripto\\w*|crypto)\\b|\\b(usdt|forex|mt4|mt5)\\b"],
  profits:["\\bho (gia )?(guadagnato|fatto un profitto|raddoppiato)\\b"],
  deposit:["\\b(inizia|comincia|prova) (con )?(poco|una piccola somma|\\d+)\\b|\\b(versa|aggiungi|deposita) (ancora|di piu|altri)\\b|\\bvip\\b"],
  fees:["\\b(prelev\\w*|prelievo)\\b"+SG+"{0,40}\\b(tass\\w*|commission\\w*|deposito|cauzione)\\b","\\b(conto|account|fondi)\\w* (congelat\\w*|bloccat\\w*)\\b"],
  money:["\\b(mand\\w*|prest\\w*|bisogno|aiut\\w*)\\b"+SG+"{0,40}\\b(biglietto aereo|dogana|ospedale|operazione|visto|licenza)\\b"],
  secret:["\\bnon (dirlo|dire niente|parlarne)\\b"+SG+"{0,20}\\b(a nessuno|famiglia|figli|banca)\\b"]
 };
 for (const id of Object.keys(STT)) for (const s of STT[id]) STR.push({id, lg: 'it', s: fold(s), re: null});
 // codeask (r12c's sign: a code is coming to your phone, and you are asked to send or tell it back), read on the text as it is
 R12CCODEX.it = [/\b(ti|le|vi) (ho|abbiamo) (mandato|inviato)\b[^.!?\n]{0,40}\b(codice|otp)\b|\b(ti|le|vi) (mando|manderò|mandero|invio|invierò|inviero|invieremo|arriverà|arrivera)\b[^.!?\n]{0,40}\b(codice|otp)\b|\b(riceverai|riceverà|ricevera|ha appena ricevuto|hai appena ricevuto)\b[^.!?\n]{0,30}\b(codice|otp)\b|\b(codice|otp)\b[^.!?\n]{0,30}\b(che (ha|hai) (appena )?ricevuto|per sbaglio|per errore)\b/iu,
  /\b(me lo (inoltri|mandi|invii|giri|dici|dica|leggi|legga|rimandi)|inoltramelo|mandamelo|rimandamelo|giramelo|dimmelo|me lo puoi (inoltrare|mandare|girare|dire)|comunich(i|ino) (il codice|lo) (all'operatore|a me|a noi)|comunichi il codice|dimmi il codice|mi dica il codice|mi legga il codice)\b/giu,
  /\b(non|mai|nessuno)\b[^.!?\n]{0,25}$/iu, null];
 // the honest-warning reading (r14 (1)) in Italian
 R14L.it = {
  neg: /\b(?:non|mai|nessuno|nessuna|senza|vietato|ne)\b/g,
  hypo: /\b(?:se|qualora)\s+(?:qualcuno|una persona|un operatore|chiunque|ti|la|le|vi)\b[^,]{0,30}?\b(?:chiede|chiama|contatta|scrive|dice|chiedesse|chiamasse)\b|\b(?:truffatori|criminali|malintenzionati)\b[^,]{0,30}?\b(?:chiedono|chiamano|fingono|spesso|possono|dicono)\b/g,
  cond: /\b(?:se|qualora|o|oppure|tranne|finche)\s+(?:\S+\s+){0,2}$/,
  anti: /^\s*(?:dimenticare|dimenticarti|esitare|preoccuparti|preoccuparsi|rimandare|aspettare|ritardare|aver paura)\b/,
  turn: /\b(?:ma|pero|tuttavia|solo|soltanto|tranne|adesso|ora|quindi|poi|subito|per favore|la preghiamo|se|perche|invece)\b/,
  brk: /,|\be\b|\bed\b/,
  verb: /^\s*(?:comprare|compri|mandare|mandi|inviare|invii|pagare|paghi|trasferire|leggere|legga|dire|dica|comunicare|comunichi|versare|spostare|prelevare|andare|chiamare|chiami|contattare|dare|dia|installare|scaricare|usare|inserire|inserisca|cliccare|clicchi|aprire|deve|devi|dovrai)\b/,
  or: /\b(?:o|oppure|ne)\b/,
  post: /^[^,]{0,40}?\b(?:e|sono)\s+(?:sempre |certamente |sicuramente )?(?:una truffa|truffatori|un truffatore|un tentativo di truffa)\b/,
  max: 90
 };
}
// r15: Italian narrowing, as r15Idn does for Indonesian: "if this wasn't you" on an ordinary bank notice (no link, no mobile
// number, no app file, no code asked for) is dropped
const R15ITMOB = /(\+39[\s.-]?|(?<![\w+]))3\d{2}[\s.-]?\d{3}[\s.-]?\d{3,4}(?!\d)/;
const R15ITASK = /\b(comunic\w*|dimmi|dica|inoltr\w*|mand\w*|invia\w*|leggi|legga|fornisc\w*|inser\w*)\b[^.!?\n]{0,30}\b(pin|password|codice|otp|cvv|numero della carta|credenziali)\b/i;
function r15It(c) {
 const {text, ft, L, fired, xon} = c; if (!xon.it) return;
 const plain = !L.length && !R15ITMOB.test(text) && !/\.apk\b/i.test(text) && !R15ITASK.test(ft);
 if (!plain) return;
 for (let k = fired.length - 1; k >= 0; k--) {
  const f = fired[k]; if (f.id !== 'notmine' || f.note) continue;
  const keep = f.spans.filter(([a, b]) => !/\bse non (e stat|sei stat|ha effettuato|hai effettuato|riconosc)/i.test(ft.slice(a, b)));
  if (keep.length === f.spans.length) continue;
  if (keep.length) f.spans = keep; else fired.splice(k, 1);
 }
}
// the conversation openers (r15 (1)) in Italian
if (R15ON) R15C.it = {
 open: /\b(sei|e) (disponibile|alla scrivania|in ufficio)\b|\b(hai|ha) (un )?(minuto|momento|attimo)\b|\b(piccolo|veloce|urgente) favore\b|\bfavore (veloce|urgente|piccolo)\b|\bho bisogno (di un favore|che tu (compri|mi faccia|mandi|faccia))\b|\bmi (fai|faresti|puoi fare) un favore\b/i,
 cant: /\b(sono|sto) in (riunione|conferenza|meeting)\b[^\n]{0,60}\b(non posso|non riesco a) (parlare|rispondere|chiamare)\b|\b(non posso|non riesco a) (parlare|rispondere al telefono|chiamare)\b[^\n]{0,50}\b(messaggio|riunione|scrivimi)\b|\bsolo (per |via )?messaggi?\b|\bscrivimi (solo )?qui\b|\bnon chiamarmi\b/i,
 title: /\b(direttore|direttrice|amministratore delegato|presidente|parroco|don [a-z]+|il capo)\b/i,
 quiet: /\b(riservat\w*|confidenziale|discrezione|non dirlo a nessuno|tra noi)\b/i,
 pay: /\b(carte? regalo|google play|itunes|steam|paysafecard|bonifico|fornitore)\b/i,
 gcard: /\b(carte? regalo|gift ?cards?|buoni (amazon|regalo)|carte? (amazon|google play|itunes|steam|apple))\b/i,
 gstep: /\b(codic\w*|pin|foto (dei|del)|gratta\w*|per (un |una |i |dei |il nostro )?client\w*|ti rimborso|rimborser\w*)\b/i,
 wrong: /\b(numero sbagliato|ho sbagliato numero|ho sbagliato persona|mi hanno dato (questo|il tuo) numero|scusa,? chi sei\s*\?)/i,
 turn: /\b(sembri|sembra) (una persona )?(gentile|simpatic\w*|carin\w*|affidabile)\b|\bpiacere di conoscerti\b|\bche coincidenza\b|\bdi dove sei\b|\bche lavoro fai\b|\bpossiamo (essere amici|continuare a (parlare|scrivere|chattare))\b|\b(forse|magari) e (il )?destino\b/i,
 photo: /\[(foto|immagine)\]|📷|📸|\becco le foto\b/i,
 mentor: /\b(zio|zia|cugin\w*|professore|insegnante|mentore|maestro)\b[^\n]{0,70}\b(analista|esperto|trader|trading|segnali|cripto\w*|bitcoin|forex|borsa|investiment\w*|investe|investo)\b|\b(cripto\w*|trading|investiment\w*|forex|bitcoin|investo)\b[^\n]{0,40}\b(zio|zia|mentore|professore)\b/i,
 gain: /\b(ho guadagnato|mi ha fatto guadagnare|rendimento del) \d[\d.,]*( ?%| ?€| euro)?|\bho raddoppiato\b|\b\d+ ?% (a settimana|al mese|al giorno)\b/i,
 offer: /\b(ti (posso )?(insegno|insegnero|mostro|spiego|aiuto)|ti posso (insegnare|mostrare|spiegare|aiutare)|inizia con poco|comincia con poco|ti interessa|vuoi provare)\b/i
};
// r15 (5): more scam families, each needing two or three parts so an ordinary message stays as it was.
//  - a calm notice about a legal, tax, police or immigration file, or about a bill, a benefit review or a held refill,
//    that asks you to call a number in the message or to reply (callback): the file kinds need only that; a bill or a
//    review also needs a push (have your card or Social Security number ready, before a time, to avoid a cut-off);
//  - a "mentor", teacher or assistant who shares stock or crypto signals in a group, with profits or an offer to add you
//    (invest), in English, Spanish, Russian, Chinese, Japanese and Vietnamese; a friendly profile message about side
//    income moving to a chat app (invest);
//  - a soft favor ("are you free?") with a vague errand (for a client, pick something up, I'll explain), and the same in
//    Tagalog (boss); a "wrong number" that turns friendly in Vietnamese, or an "is this X's number?" from someone in town
//    who was told to meet you (stranger);
//  - crypto sent with a decimal amount ("send 0.5 BTC", "get double back") (crypto); a found pet returned only after a
//    reward is paid first (fee); an inheritance from a lawyer about an unclaimed estate (prize); a text-back that
//    brings a call from a representative after a card or device notice (callback); a charity that asks for a card over the phone or a payment
//    app (charity); money sent "by mistake" to be returned (overpay), with gift cards bought to return it (gift); a
//    withdrawal that needs a fee or deposit first (taskpay); a gift card needed for a grandchild, kept from the parents
//    (gift, secrecy); a link that is already suspect and asks to confirm a household, payment or billing (verify);
//  - Indonesian: liking or subscribing paid per task (job), "your number was chosen" in a prize draw (prize).
// And the cleanup reading (r12cClean) also reads superscript letters, regional-indicator letters, upside-down text and
// words joined by dots (each a disguise), and words spread with tabs or wide gaps (not a disguise by itself).
const R15BPH = /(?<![\d+])\+?\d[\d\s().-]{6,16}\d(?!\d)/g;
const r15bPhone = s => { for (const m of s.matchAll(R15BPH)) { const n = m[0].replace(/\D/g, '').length; if (n >= 7 && n <= 15) return true; } return false; };
const R15B = {
 en: {
  file: /\b(legal (matter|case|action|proceedings?|department|notice)|case (number|no\.?|#|id|file)|pending (matter|case|investigation|legal action)|department of (revenue|taxation|treasury)|revenue (office|department|agency)|tax (office|department|file|matter|records?|case)|regarding your file|your (case )?file\b|immigration (office|status|case|file|department)|police (department|officer|case|report)|arrest warrant|warrant (for|in) your|court (date|case|summons|order))\b/i,
  money: /\b((outstanding|unpaid|past[- ]due|overdue) (balance|amount|bill)|billing (department|office)|(annual|benefits?|coverage|account) review|under (annual )?review|due for (an? )?(annual )?review|insurance verification|pending (insurance )?verification|(refill|prescription|order|claim) is on hold|(issue|problem) with your (last |recent )?(payment|bill|account)|pending (deposit|refund|payment|transfer)|release (a|the|your) (pending )?(deposit|payment|funds|refund))\b/i,
  push: /\b(with your (card|credit card|debit card|insurance|medicare|social security)[^.!?\n]{0,30}(ready|number)|have your [^.!?\n]{0,30}(number|card) ready|social security number|date of birth|member id|confirm (a few|some|your) (details|information|info)|to avoid (any |a )?(change|interruption|disconnection|suspension|cancellation|loss|further action|penalt)|before \d{1,2}(:\d\d)? ?(am|pm|a\.m\.|p\.m\.)|by end of (the )?day|resolve (it|this) today)/i,
  ask: /\b(call|phone|ring)\b|\breturn (our|the|my|this) call\b|\bcontact (our|the|this) (office|department|team)\b|\breach (us|our office)\b/i,
  calm: /\b(rescheduled|re-scheduled|has been scheduled|is scheduled for|with (any )?questions|if you have (any )?questions|caseworker|case worker|will (contact|call|reach out to|be in touch with) you)\b/i,
  reply: /\b(simply |just |please )?reply (to this (message|text|email)|here)\b/i,
  who: /\b(mentor|teacher|professor|tutor|coach|analyst|(his|her|the) assistant|my assistant)\b/i,
  topic: /\b(stock (picks?|tips?|group|market)|stocks|signals?|trades?|trading|shares|crypto\w*|bitcoin|forex|futures|(study|investment|investing|stock|trading|vip) (group|club|chat|class)|the platform)\b/i,
  gain: /\b(everyone|we all|all of us|members|students|i|we|he|she)\b[^.!?\n]{0,15}\b(made|earned|gained|got|profited)\b[^.!?\n]{0,10}(\$\s?\d|\d[\d,.]*\s?(%|percent|k\b|dollars|usd))|\b(made|earned|gained) \$\s?\d|\b\d+\s?% (profit|gain|return)s?\b|\bup \d+\s?%/i,
  offer: /\b(want me to|shall i|should i|can i|i can|i could) (add|invite|introduce|connect|bring|ask (him|her|them))\b|\badd you (to|into|in)\b|\b(only )?takes (a few|a small number of|limited|only a few) (new )?(students|people|members)\b|\b(join|get into) (our|the|my|his|her) (free )?(group|chat|class|club)\b|\bteach you\b/i,
  profile: /\b(came across|saw|found|viewed|noticed|was looking at) your (profile|page|post)\b/i,
  pitch: /\b(portfolio manager|wealth manager|fund manager|side income|passive income|extra income|low[- ]risk|grow (your|their)? ?(money|wealth|income|savings)|(investment|trading) strategy|returns)\b/i,
  chatapp: /\b(whatsapp|telegram|signal app|wechat|line app|kakao)\b/i,
  open: /\b(are you|r u|you) (free|available|around|busy)\b|\b(quick|small|little|urgent) (favou?r|errand)\b|\b(do|have) you (have|got) a (minute|moment|sec(ond)?)\b/i,
  vague: /\bfor (a|our|my|one of my) (client|customer|vendor|meeting)s?\b|\bi'?ll explain( later| everything| when)?\b|\bpick (something|some(thing)? up|an item|a few things|some items)\b|\b(buy|get|grab) (something|a few things|some items) for me\b|\brun (to|by) the store\b/i,
  isnum: /\bis this (still )?[a-z]+'?s (number|phone|cell)\b/i,
  meet: /\b(i'?m|i am) (in town|visiting|travel+ing|here)\b[^.!?\n]{0,30}\b(business|work|a conference|a few days)\b|\b(she|he|they) (said|told me) (we|i) should (get|grab|have|meet)\b/i,
  cryptodec: /\b(send|pay|deposit|transfer)\b[^!?\n]{0,15}\d+\.\d+ ?(btc|eth|usdt|bitcoin|ethereum|sol|doge)\b|\b(send|deposit)\b[^.!?\n]{0,40}\b(btc|eth|usdt|bitcoin|ethereum|crypto)\b[^!?\n]{0,40}\b(get|receive|send you)\b[^.!?\n]{0,25}\b(double|twice|2x|back)\b/i,
  pet: /\b(found|have|got|picked up)\b[^.!?\n]{0,20}\byour (lost )?(dog|cat|pet|puppy|kitten|bird)\b/i,
  payfirst: /\b(reward|money|cash|fee|\$\s?\d+)\b[^\n]{0,60}\b(first|before (i|we)|upfront|up front|in advance)\b|\b(send|pay|zelle|cash ?app|venmo|paypal)\b[^.!?\n]{0,50}\b(first|upfront|up front|in advance)\b/i,
  lawyer: /\b(solicitor|lawyer|attorney|barrister|executor|notary|bank (officer|manager|director)|legal (representative|counsel|adviser|advisor))\b/i,
  estate: /\b(estate|inheritance|deceased|late (client|customer|mr|mrs|ms)|passed away|died|will and testament)\b/i,
  owed: /\b(unclaimed|due to you|you are (the )?(beneficiary|entitled)|beneficiary|next of kin|(shares?|bears?|has|had) (the same|your) (sur|last ?|family )?name|same (sur|last ?|family )?name|mutual benefit|entitled to)\b/i,
  agentcall: /\b(reply|text|respond)\b[^.!?\n]{0,12}\b(no|yes|y|n|1|2|stop)\b[^.!?\n]{0,40}\b(agent|representative|specialist|someone|officer|advisor|we)\b[^.!?\n]{0,15}\b(will|'ll|shall) (call|contact|reach|phone) you\b/i,
  device: /\b(card|account|apple pay|google pay|wallet|device|phone number|sim)\b/i,
  donate: /\b(donat(e|ion|ions)|contribut(e|ion))\b|\bcount on you for\b/i,
  org: /\b(fund|foundation|relief|association|charity|charities|benevolent|league|society)\b/i,
  phonecard: /\b(card|credit card|debit card|payment)\b[^.!?\n]{0,25}\bover the phone\b|\bover the phone\b[^.!?\n]{0,25}\b(card|payment)\b|\b(gift ?cards?|wire transfer|zelle|cash ?app|venmo|crypto|bitcoin)\b/i,
  mistake: /\b(sent|refunded|deposited|transferred|credited|paid|issued)\b[^.!?\n]{0,40}\b(by mistake|in error|by accident|too much|accidentally)\b|\b(by mistake|in error|accidentally)\b[^.!?\n]{0,40}\b(sent|refunded|deposited|transferred|credited|paid)\b/i,
  giveback: /\b(return|send back|refund|give back|pay back|repay)\b[^.!?\n]{0,30}\b(the )?(extra|difference|rest|excess|money|amount|overpayment)\b/i,
  buygift: /\b(buying|purchasing|getting|buy|purchase|get)\b[^.!?\n]{0,25}\bgift ?cards?\b/i,
  withdraw: /\b(withdraw\w*|cash out|payout|release (of )?(your|the) (funds|profits?|earnings))\b/i,
  feefirst: /\b(pay|deposit|transfer|send)\b[^.!?\n]{0,40}\b(fee|tax|deposit|commission|charge)\b[^.!?\n]{0,40}\b(first|before)\b|\bto (activate|unlock|enable|release|process) (the |your )?(withdrawal|payout|funds|profits?|earnings)\b[^.!?\n]{0,60}\b(pay|deposit|fee)\b|\b(pay|deposit)\b[^.!?\n]{0,60}\bto (activate|unlock|enable|release) (the |your )?(withdrawal|payout|funds)\b/i,
  cryptoish: /\b(usdt|btc|eth|crypto\w*|bitcoin|profits?|platform|wallet|earnings|balance|trading account)\b/i,
  giftneed: /\bgift ?cards?\b[^.!?\n]{0,30}\b(needed|need|required|asap|right away)\b|\b(need|needs|needed)\b[^.!?\n]{0,20}\bgift ?cards?\b/i,
  kid: /\b(grandson|granddaughter|grandchild|grandkid|your (son|daughter|nephew|niece))\b/i,
  notell: /\b(don'?t|do not|never) (tell|mention (it|this) to|let) (his|her|their|your) (parents|mom|mum|dad|mother|father|family|wife|husband)\b/i,
  confirmpay: /\b(confirm|update|verify|re-?enter)\b[^.!?\n]{0,25}\b(household|payment|billing|card (details|info)|account details)\b/i
 },
 es: {
  file: /\b(asunto legal|asunto juridico|caso (numero|no\.?|#)|expediente|demanda|orden de (arresto|captura)|departamento de (rentas|hacienda|impuestos)|oficina de (impuestos|inmigracion)|inmigracion|policia|tribunal|juzgado)\b/i,
  calm: /\b(reprogramad[oa]|programad[oa] para|si tiene (alguna[s]? )?preguntas?|con preguntas|trabajador(a)? social)\b/i,
  ask: /\b(devuelva|regrese|devuelve|regresa) (la|nuestra) llamada\b|\b(llame|llamenos|llamar|comuniquese|contactenos|contacte)\b/i,
  who: /\b(mentor|profesor|maestro|asesor|analista|coach)\b/i,
  topic: /\b(senales|acciones|bolsa|inversion\w*|trading|cripto\w*|bitcoin|forex|grupo)\b/i,
  gain: /\b(ganamos|gane|ganaron|gano|he ganado|hemos ganado)\b[^.!?\n]{0,20}(\$?\d)|\b\d+\s?% (de )?(ganancia|rendimiento|beneficio)/i,
  offer: /\b(quieres|quiere|te gustaria) que (te|le) (agregue|anada|una|invite|presente|meta)\b|\bte (agrego|invito|presento)\b|\bunete\b/i
 },
 fr: {
  file: /\b(dossier (fiscal|judiciaire|juridique|penal|administratif)|votre dossier|affaire (juridique|judiciaire)|impots|tresor public|tribunal|police|gendarmerie|prefecture|immigration|mandat d'arret)\b/i,
  ask: /\b(rappeler|rappelez|appeler|appelez|contacter|contactez|joindre)\b/i
 },
 ht: {
  file: /\b(imigrasyon|dosye|lapolis|polis|tribinal|taks|enpo|leta)\b/i,
  ask: /\b(rele|kontakte|telefone)\b/i
 },
 vi: {
  file: /\b(cong an|canh sat|ho so|vu viec|dieu tra|toa an|vien kiem sat|co quan thue|thue)\b/i,
  ask: /\b(goi( lai)?|lien he|lien lac)\b/i,
  who: /\b(thay|co giao|chuyen gia|tro ly|mentor)\b/i,
  topic: /\b(co phieu|chung khoan|dau tu|tin hieu|tien ao|bitcoin|nhom)\b/i,
  gain: /\b(lai|loi nhuan|kiem duoc)\b|\d+\s?%/i,
  offer: /\b(them|moi|keo) (anh|chi|ban|em) (vao|tham gia)\b|\btham gia nhom\b/i,
  wrong: /\b(nham so|nhan nham|goi nham|nhan lon)\b/i,
  turn: /\b(lam quen|ket ban|dang lam dau tu|lam dau tu|noi chuyen|tro chuyen|tam su)\b/i
 },
 ru: {
  who: /(наставник|учитель|преподавател|ментор|аналитик|эксперт|куратор)/i,
  topic: /(сигнал|акци|трейдинг|инвест|бирж|крипт|биткоин|форекс)/i,
  gain: /(заработал|заработали|прибыл|доход)|\d+\s?%/i,
  offer: /(добавлю|добавить вас|пригла|познаком|научу|в группу|в чат)/i
 },
 zh: {
  who: /(老师|导师|助理|分析师|股神)/,
  topic: /(股票|牛股|荐股|炒股|个股|投资|期货|虚拟币|比特币)/,
  gain: /(赚了|涨了|收益|盈利|获利)|\d+\s?%/,
  offer: /(拉您|拉你|进群|加群|加微信|邀请您|邀请你)/
 },
 ja: {
  who: /(先生|講師|師匠|アナリスト|メンター)/,
  topic: /(株|銘柄|投資|FX|仮想通貨|ビットコイン)/,
  gain: /(利益|上昇|儲か|稼)|\d+\s?[%％]/,
  offer: /(招待|ご案内|参加しませんか|グループに)/
 },
 tl: {
  boss: /\bsi (boss|sir|ma'?am|madam|manager|director)( \w+)? (to|ito)\b|\b(boss|sir|ma'?am) mo (to|ito)\b/i,
  busy: /\b(nasa|may) meeting\b|\bbusy ako\b|\bhindi (ako )?(makatawag|makasagot)\b/i,
  task: /\b(ipapabili|ipabili|pabili|bilhin|bumili|pabor|favor|utos|ipapagawa)\b/i,
  only: /\breply (ka )?(lang )?dito\b|\btext (ka )?lang\b|\bdito (ka )?lang (mag-?)?reply\b|\bgift ?cards?\b/i
 },
 id: {
  job: /\b(like|likes|subscribe|follow|komen|rating|ulasan|review)\b[^.\n]{0,60}\b(gaji|dibayar|bayaran|komisi|upah|penghasilan)\b|\b(gaji|komisi|upah|bayaran)\s*rp\s?[\d.,]+\s*(\w+\s*)?(per|\/)\s*(tugas|task|hari|jam|video)\b/i,
  prize: /\b(nomor|no\.?|anda|kamu)\b[^.\n]{0,20}\bterpilih\b[^.\n]{0,40}\b(mendapatkan|mendapat|sebagai pemenang|memenangkan)\b|\b(program|pemenang|hadiah) undian\b/i
 }
};
// the cleanup reading: superscript and small letters, regional-indicator letters, upside-down text, words joined by dots, wide gaps
const R15BSUP = {'ᵃ':'a','ᵇ':'b','ᶜ':'c','ᵈ':'d','ᵉ':'e','ᶠ':'f','ᵍ':'g','ʰ':'h','ⁱ':'i','ʲ':'j','ᵏ':'k','ˡ':'l','ᵐ':'m','ⁿ':'n','ᵒ':'o','ᵖ':'p','ʳ':'r','ˢ':'s','ᵗ':'t','ᵘ':'u','ᵛ':'v','ʷ':'w','ˣ':'x','ʸ':'y','ᶻ':'z',
 'ᴬ':'A','ᴮ':'B','ᴰ':'D','ᴱ':'E','ᴳ':'G','ᴴ':'H','ᴵ':'I','ᴶ':'J','ᴷ':'K','ᴸ':'L','ᴹ':'M','ᴺ':'N','ᴼ':'O','ᴾ':'P','ᴿ':'R','ᵀ':'T','ᵁ':'U','ⱽ':'V','ᵂ':'W',
 'ₐ':'a','ₑ':'e','ₒ':'o','ₓ':'x','ₕ':'h','ₖ':'k','ₗ':'l','ₘ':'m','ₙ':'n','ₚ':'p','ₛ':'s','ₜ':'t'};
const R15BSUPR = new RegExp('[' + Object.keys(R15BSUP).join('') + ']', 'g');
const R15BFLIP = {'ɐ':'a','q':'b','ɔ':'c','p':'d','ǝ':'e','ɟ':'f','ƃ':'g','ɥ':'h','ᴉ':'i','ı':'i','ɾ':'j','ʞ':'k','ɯ':'m','u':'n','d':'p','b':'q','ɹ':'r','ʇ':'t','n':'u','ʌ':'v','ʍ':'w','ʎ':'y','˙':'.','¿':'?','¡':'!','‾':'_','⅋':'&',"'":',',',':"'"};
const R15BFLIPC = /[ɐɔǝɟƃɥᴉɾʞɯɹʇʌʍʎ]/g;
const R15BISO = new Set('AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET EU FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM UN US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'.split(' '));
const R15BTLD = /^(top|com|net|org|xyz|info|icu|shop|site|online|live|vip|club|io|co|us|cc|me|app|link|click|biz|support|help|today|pro)$/i;
// a decoded piece counts as a disguise only when it reads like a request (a number, a link, money or an account word),
// so a joke written upside down or a caption with dots stays as it was
const R15BANCHOR = /\d{3}|https?:|www\.|\.(com|net|org|top|xyz|info|shop|site|online|live|vip|club|io|co|us|cc|me|app|link|click)\b|[$€£]|\b(account|bank|card|cards|payment|pay|paid|billing|verify|verification|code|password|login|log in|sign in|call|click|link|gift|bitcoin|crypto|refund|prize|won|winner|locked|suspended|update|confirm|urgent|wire|transfer|deposit|send)\b/i;
function r15Clean(get, edit, idx, k, spans) {
 k.r15 = k.r15 || 0;
 const mark = (rep, a, b) => { if (!R15BANCHOR.test(rep)) return; k.r15++; spans.push([idx(a), idx(b - 1) + 1]); };
 // superscript and subscript letters, in words with two or more of them
 { const s = get(); if (R15BSUPR.test(s)) { R15BSUPR.lastIndex = 0; const l = []; const re = /\S+/g; let m;
   while ((m = re.exec(s))) { const n = (m[0].match(R15BSUPR) || []).length; if (n < 2) continue;
    const rep = m[0].replace(R15BSUPR, c => R15BSUP[c]); l.push([m.index, m.index + m[0].length, rep, Array.from(rep, (x, j) => m.index + j)]);
    if (n >= 3) mark(rep, m.index, m.index + m[0].length); }
   edit(l); } }
 // regional-indicator letters (flag letters) that do not all pair up into country flags
 { const s = get(); const re = /(?:\uD83C[\uDDE6-\uDDFF])+/g; let m; const runs = [];
   while ((m = re.exec(s))) runs.push([m.index, m[0]]);
   if (runs.length) {
    const letters = r => Array.from(r[1], c => String.fromCharCode(65 + c.codePointAt(0) - 0x1F1E6)).join('');
    const odd = runs.some(r => { const t = letters(r); if (t.length % 2) return true; for (let i = 0; i < t.length; i += 2) if (!R15BISO.has(t.slice(i, i + 2))) return true; return false; });
    const total = runs.reduce((a, r) => a + letters(r).length, 0);
    if (odd && total >= 6) { const l = runs.map(r => { const t = letters(r); return [r[0], r[0] + r[1].length, t, Array.from(t, (x, j) => r[0] + 2 * j)]; });
     const all = l.map(x => x[2]).join(' '); for (const r of runs) mark(all, r[0], r[0] + r[1].length); edit(l); } } }
 // upside-down text: a line with three or more upside-down letters is read turned the right way
 { const s = get(); if ((s.match(R15BFLIPC) || []).length >= 5) { const l = []; const re = /[^\n]+/g; let m;
   while ((m = re.exec(s))) { if ((m[0].match(R15BFLIPC) || []).length < 3) continue;
    const ch = Array.from(m[0]), pos = []; { let p = m.index; for (const c of ch) { pos.push(p); p += c.length; } }
    let rep = '', from = []; for (let i = ch.length - 1; i >= 0; i--) { const o = R15BFLIP[ch[i]] || ch[i]; rep += o; for (let u = 0; u < o.length; u++) from.push(pos[i]); }
    l.push([m.index, m.index + m[0].length, rep, from]); mark(rep, m.index, m.index + m[0].length); }
   edit(l); } }
 // words joined by dots (five or more parts, four of them words): the dots next to a letter read as spaces
 { const s = get(); const l = []; const re = /\S+/g; let m;
   while ((m = re.exec(s))) { const w = m[0]; if (/:\/\/|@|\/|^www\./i.test(w)) continue; const parts = w.split('.'); if (parts.length < 5) continue;
    if (parts.filter(p => /^[A-Za-z]{2,}$/.test(p)).length < 4) continue;
    let keepLast = -1; if (R15BTLD.test(parts[parts.length - 1].replace(/[^A-Za-z]+$/, '')) && /^[A-Za-z0-9-]+$/.test(parts[parts.length - 2])) keepLast = w.lastIndexOf('.');
    let found = 0; for (let i = 0; i < w.length; i++) { if (w[i] !== '.' || i === keepLast) continue; if (/[A-Za-z]/.test(w[i - 1] || '') || /[A-Za-z]/.test(w[i + 1] || '')) { l.push([m.index + i, m.index + i + 1, ' ']); found++; } }
    if (found >= 3) mark(w.replace(/\./g, ' '), m.index, m.index + w.length); }
   edit(l); }
 // words spread with tabs or wide gaps (four or more such gaps in a line): read with single spaces; not a disguise by itself
 { const s = get(); const l = []; const re = /[^\n]+/g; let m;
   while ((m = re.exec(s))) { const g = [...m[0].matchAll(/(?<=[A-Za-z0-9.,!?:])(?:[ \t]*\t[ \t]*|[ ]{3,})(?=[A-Za-z0-9$])/g)]; if (g.length < 4) continue;
    for (const x of g) l.push([m.index + x.index, m.index + x.index + x[0].length, ' ']); }
   edit(l); }
}
function r15B4(c) {
 const {text, ft, L, fired, add, xon, lang} = c;
 const has = id => fired.some(f => f.id === id);
 const raise = (id, w, sp) => { if (!sp) return; const f = fired.find(x => x.id === id);
  if (f) { if (f.w < w) f.w = w; if (!f.spans.some(s => s[0] === sp[0] && s[1] === sp[1])) f.spans.push(sp); return; }
  const o = RULES.find(r => r.id === id) || R12C_EN[id] || R11_EN[id] || R12E_EN[id] || R13B_EN[id]; if (o) add(id, w, o.t, o.y, [sp]); };
 const span = (re, s, map) => { const m = re.exec(s); if (!m) return null; let a = m.index, b = m.index + m[0].length; if (map) { a = map[a]; b = b < map.length ? map[b] : text.length; } return [a, b]; };
 // English and Spanish always (like the older rules), other languages when the text or the page is in them (xon), so the
 // phone app's English page with SC._also(code) finds what that language's page finds
 const langs = new Set(['en', 'es'].concat(Object.keys(xon || {}).filter(k => xon[k])));
 let vf = null; const src = lg => lg === 'en' || lg === 'zh' || lg === 'ja' || lg === 'ru' ? {s: text} : lg === 'vi' ? (vf = vf || vfold(text)) : {s: ft};
 const phone = r15bPhone(text);
 for (const lg of langs) {
  const X = R15B[lg]; if (!X) continue; const S = src(lg), s = S.s, mp = S.map || null;
  // a calm notice that wants a call back: a legal, tax, police or immigration file; or a bill or review with a push
  if (X.file && X.ask) {
   const fsp = span(X.file, s, mp);
   const calm = (X.calm || R15B.en.calm).test(s) || (lg !== 'en' && R15B.en.calm.test(text));
   if (fsp && phone && X.ask.test(s) && !calm) raise('callback', 3, fsp);
   else if (lg === 'en' && X.money && !calm) { const msp = span(X.money, s, mp);
    if (msp && X.push.test(s) && ((phone && X.ask.test(s)) || X.reply.test(s))) raise('callback', 3, msp); }
  }
  // a mentor or group sharing stock or crypto signals, with profits or an offer to bring you in
  if (X.who && X.topic) {
   const wsp = span(X.who, s, mp);
   if (wsp && X.topic.test(s) && ((X.gain && X.gain.test(s)) || (X.offer && X.offer.test(s))) && (lg !== 'en' || (X.gain.test(s) && X.offer.test(s)) || /\b(signals?|stock picks?|stocks|trading|crypto\w*|forex)\b/i.test(s))) raise('invest', 3, wsp);
  }
  if (lg === 'vi' && X.wrong) { const w = span(X.wrong, s, mp); if (w && X.turn.test(s)) raise('stranger', 3, w); }
  if (lg === 'tl') { const b = span(X.boss, s, mp) || span(X.busy, s, mp); if (b && X.busy.test(s) && X.task.test(s) && X.only.test(s)) raise('boss', 3, b); }
  if (lg === 'id') { const j = span(X.job, s, mp); if (j) raise('job', 3, j); const p = span(X.prize, s, mp); if (p) raise('prize', 3, p); }
  if (lg !== 'en') continue;
  // a friendly profile message about side income that moves to a chat app
  { const p = span(X.profile, s); if (p && X.pitch.test(s) && X.chatapp.test(s)) raise('invest', 3, p); }
  // a soft favor with a vague errand
  { const o = span(X.open, s); if (o && X.vague.test(s)) raise('boss', 3, o); }
  // "is this X's number?" from someone in town who was told to meet you
  { const n = span(X.isnum, s); if (n && X.meet.test(s)) raise('stranger', 3, n); }
  // crypto with a decimal amount, or "send and get double back"
  { const k = span(X.cryptodec, s); if (k) raise('crypto', 4, k); }
  // a found pet given back only after a reward is paid first
  { const p = span(X.pet, s); if (p && X.payfirst.test(s)) raise('fee', 3, p); }
  // an inheritance from a lawyer
  { const w = span(X.lawyer, s); if (w && X.estate.test(s) && X.owed.test(s)) raise('prize', 3, w); }
  // a card or device notice that offers a call from a representative if you text back a short answer
  { const a = span(X.agentcall, s); if (a && X.device.test(s)) raise('callback', 3, a); }
  // a charity that wants a card over the phone or a payment app
  { const d = span(X.donate, s); if (d && X.org.test(s) && X.phonecard.test(s) && /\b(can (we|i|you)|would you|will you|we'?re (asking|calling)|asking (you |for )|please (give|donate|help))\b/i.test(s)) raise('charity', 3, d); }
  // money sent by mistake, to be returned (with gift cards: the gift-card sign too)
  { const m = span(X.mistake, s); if (m && X.giveback.test(s)) { raise('overpay', 3, m); const g = span(X.buygift, s); if (g) raise('gift', 4, g); } }
  // a withdrawal that needs a fee or deposit first
  { const w = span(X.withdraw, s); if (w && X.feefirst.test(s) && X.cryptoish.test(s)) raise('taskpay', 4, w); }
  // gift cards needed for a grandchild, kept from the parents
  { const g = span(X.giftneed, s); if (g && X.kid.test(s)) { raise('gift', 4, g); const n = span(X.notell, s); if (n) raise('secrecy', 3, n); } }
  // a link that is already suspect asks to confirm a household, payment or billing
  { const v = span(X.confirmpay, s); if (v && L && L.length && fired.some(f => ['tld', 'lookalike', 'mismatch', 'shortener', 'shorturl'].includes(f.id))) raise('verify', 2, v); }
 }
}
// ---- end r15 ----
const TR = {es:ES, vi:VI, zh:ZH, tl:TL, ko:KO, pt:PT, ru:RU, ar:AR, ht:HT, hi:HI, fr:FR, ...(R12D ? {de:DE, ja:JA} : {}), ...(R14ON ? {id:ID} : {}), ...(R15ON ? {it:IT} : {})};
for (const lg of Object.keys(TR)) TR[lg].story = STORY_T[lg];
for (const lg of Object.keys(TR)) Object.assign(TR[lg], SHOP_TR[lg]); // r9a
for (const lg of Object.keys(TR)) TR[lg].kintrouble = KIN_TR[lg]; // r10a
if (R11A) for (const lg of Object.keys(TR)) Object.assign(TR[lg], R11_TR[lg]); // r11a
if (R12A) for (const lg of Object.keys(TR)) Object.assign(TR[lg], R12_TR[lg]); // r12a
if (R12C) for (const lg of Object.keys(TR)) Object.assign(TR[lg], R12C_TR[lg]); // r12c
if (R12E) for (const lg of Object.keys(TR)) Object.assign(TR[lg], R12E_TR[lg]); // r12e
if (R13BON) for (const lg of Object.keys(TR)) Object.assign(TR[lg], R13B_TR[lg]); // r13b
function check(text,lang){
 // Phones type curly quotes (’ “ ”) and no-break spaces; match them like plain ones. Same length, so highlights still line up.
 const NQ=t=>t.replace(/[\u2018\u2019\u201B\u02BC\u2032]/g,"'").replace(/[\u201C\u201D\u201E\u2033]/g,'"').replace(/[\u00A0\u202F]/g,' ');
 const raw=String(text==null?'':text);text=NQ(raw);
 // A pasted email's full original: the body rules read only the From and Subject lines of its header block (same length, so highlights line up).
 // A coded subject or body is decoded first; then the highlights refer to the decoded text, returned as r.text.
 let H0=hparse(text),shown=null;const orig=text;
 if(R12C&&!R12CIN)R12CANCH=[]; // r12c
 if(H0){const M=mrebuild(raw,H0);if(M!=null){shown=M;text=NQ(M);H0=hparse(text);}if(H0)text=H0.masked;}
 // r12c: a pasted email's HTML, or a coded body under a header with no From line, is read decoded too
 if(R12C&&!R12CIN&&!H0&&shown==null){const M=r12cMime(raw)||r12cHtml(raw);if(M!=null){shown=M;text=NQ(M);}}
 const anch=R12C&&!R12CIN&&R12CANCH?R12CANCH.map(a=>({t:NQ(a.t),href:NQ(a.href)})):null;if(R12C)R12CANCH=null;
 const fired=[],args={};const add=(id,w,t,y,spans,a)=>{const f=fired.find(x=>x.id===id);if(f){f.spans.push(...spans);return}fired.push({id,w,t,y,spans:[...spans]});if(a)args[id]=a;};
 const ft=fold(text);
 const xon=xlangs(text,lang,ft),vf=xon.vi?vfold(text):null,zt=xon.zh?zfold(text):null,kf=xon.ko?kfold(text):null,rf=xon.ru?ruf(text):null,af=xon.ar?afold(text):null,hf=xon.hi?hfold(ft):null;
 for(const r of RULES){
  // r8c: each highlight once; a set of the ones already kept instead of a search through them (a long paste can have thousands)
  const spans=[],kept=new Set();
  for(let re of r.re){if(re.x){if(!xon[re.x])continue;re=xre(re);}const src=re.x==='vi'?vf.s:re.x==='zh'?zt:re.x==='ko'?kf.s:re.x==='ru'?rf:re.x==='ar'?af.s:re.x==='hi'?hf.s:(re.es||re.x)?ft:text;re.lastIndex=0;let m;while((m=re.exec(src))){if(!m[0].length){re.lastIndex++;continue}
   if(r.neg&&!re.es&&!re.x){const pre=text.slice(Math.max(0,m.index-14),m.index).toLowerCase();if(/(not|never|n't|no one|nobody|will never)\s*$/.test(pre))continue;if(/wi-?fi|garage|door|gate|locker|alarm|guest network/i.test(m[0]))continue;}
   if(r.neg&&re.es){const pre=ft.slice(Math.max(0,m.index-24),m.index).toLowerCase();if(/(\bno|\bnunca|\bjamas|\bnadie|\bni)\s+((le|les|te|se|lo|la|nos|me|lo|vamos a|va a|debe|debes)\s+)*$/.test(pre))continue;if(/wi-?fi|garaje|puerta|porton|candado|casillero|alarma|red de invitados/i.test(m[0]))continue;}
   if(r.neg&&re.x&&NEGX[re.x].test(src.slice(Math.max(0,m.index-24),m.index).toLowerCase()))continue;
   if(r.neg&&re.x==='ko'&&NEGKA.test(src.slice(m.index+m[0].length,m.index+m[0].length+6)))continue;
   let a=m.index,b=m.index+m[0].length;if(re.x==='vi'){a=vf.map[a];b=b<vf.s.length?vf.map[b]:text.length;}else if(re.x==='ko'){a=kf.map[a];b=kf.map[b-1]+1;}else if(re.x==='ar'){a=af.map[a];b=af.map[b-1]+1;}else if(re.x==='hi'){a=hf.map[a];b=hf.map[b-1]+1;}
   const sk=a+','+b;if(!kept.has(sk)){kept.add(sk);spans.push([a,b]);}}}
  if(spans.length)add(r.id,r.w,r.t,r.y,spans);
 }
 if(R14ON)r14Neg(fired,text,ft,xon,lang); // r14: highlights inside an honest "we will never ask you to ..." warning don't count
 // r10a: the kintrouble sign stays only with a relative and secrecy, and only when the family sign didn't fire
 kinKeep(fired,text,xon,lg=>lg==='en'?{s:text}:lg==='vi'?vf:lg==='zh'?{s:zt}:lg==='ko'?kf:lg==='ru'?{s:rf}:lg==='ar'?af:lg==='hi'?hf:{s:ft});
 // r11a: a pattern that needs a second word becomes its sign only with that word
 if(R11A)r11aKeep(fired,xon,lg=>lg==='en'?{s:text}:lg==='vi'?vf:lg==='zh'?{s:zt}:lg==='ko'?kf:lg==='ru'?{s:rf}:lg==='ar'?af:lg==='hi'?hf:{s:ft});
 phoneSigns(text,(code,sp)=>{const o=INTL_EN({code});add('intlcode',3,o.t,o.y,[sp],{code});});
 const has=id=>fired.some(f=>f.id===id);
 const L=links(text);
 const brandsInText=BRANDS.filter(b=>b[1].test(text));
 const asks=ASKS.some(has)||(R11A&&['sellerpay','taskpay','jobmule'].some(has));
 const officialAll=BRANDS.flatMap(b=>b[3]);
 const xgov=Object.keys(xon).some(lg=>XGOV[lg].test(lg==='vi'?vf.s:lg==='zh'?zt:lg==='ko'?kf.s:lg==='ru'?rf:lg==='ar'?af.s:lg==='hi'?hf.s:ft)),gov=GOV.test(text)||xgov;
 for(const l of L){
  const sp=[[l.i,l.e]];
  if(/^\d+\.\d+\.\d+\.\d+$/.test(l.h)||NUMHOST.test(l.h))add('ip',3,'The link is a string of numbers, not a website name','Real companies use their own website name, not a bare number address. This hides who is behind the link.',sp);
  const dis=disguised(l.h);let bl=brandLook(l.h,l.r);
  // disguised letters spelling a company's name, or a company's name in front of the @ sign (r7a)
  if(!bl&&dis){bl=skelLook(l.h);if(bl)bl={id:'fakename',b:bl.b};}
  if(!bl&&l.at)bl=atLook(l.s,l.r);
  if(dis&&!bl&&idnKind(l.h)==='native')add('idn',1,LK_EN.idn.t,LK_EN.idn.y,sp);
  else if(dis)add('puny',3,'The link uses disguised letters','The web address uses special characters that can look exactly like a real site’s name.',sp);
  if(l.at)add('atsign',3,'The link is built to trick the eye','Everything before the @ sign in a link is ignored. The real site is the part after it.',sp);
  if(SHORT.includes(l.r)||SHORT.includes(l.h))add('short',2,'The link is shortened, so you can’t see where it goes','Short links hide the real address. Companies rarely send them in account or payment messages.',sp);
  if(TLDS.includes(l.tld))add('tld',2,'The web address has an unusual ending','Endings like .'+l.tld+' are cheap and popular with scammers. Big companies and agencies use addresses you’d recognise, like .com or .gov.',sp,{tld:l.tld});
  if(bl){const b=bl.b;if(bl.id==='fakename')add('fakename',4,'The link misspells a company name','The address imitates '+b[0]+' with swapped letters or numbers. That’s a fake site made to look real.',sp,{b:b[0]});
   else add('lookalike',4,'The link pretends to be '+b[0]+'’s website','It uses the name '+b[0]+' but the website is really '+l.r+'. '+b[0]+'’s real site is '+b[3][0]+'.',sp,{b:b[0],r:l.r,real:b[3][0]});}
  // r9a: a famous brand's name with shop words (nike-outlet.shop) on a site that isn't the brand's
  if(!bl&&!IPV4.test(l.h)&&!NUMHOST.test(l.h)){const sh=shopLook(l.h,l.r,l.tld);if(sh){const a={b:sh[0],r:l.r},o=SHOP_EN.shopname(a);add('shopname',3,o.t,o.y,sp,a);}}
  // r12a: a shop-like site on a cheap ending, in a message about a sale (not a known brand: that is shopname)
  if(R12A&&!bl&&TLDS.includes(l.tld)&&!IPV4.test(l.h)&&!NUMHOST.test(l.h)&&!shopLook(l.h,l.r,l.tld)&&r12shopSite(l,text,ft))add('shopsite',2,R12_EN.shopsite.t,R12_EN.shopsite.y,sp);
  if(asks&&!SHORT.includes(l.r)&&!has('lookalike')&&!has('fakename')){
   const mb=brandsInText.find(b=>!b[3].includes(l.r));
   if(mb&&!brandsInText.some(b=>b[3].includes(l.r)))add('mismatch',3,'It says it’s from '+mb[0]+', but the link goes somewhere else','The message names '+mb[0]+' but the link goes to '+l.r+', not '+mb[3][0]+'.',sp,{b:mb[0],r:l.r,real:mb[3][0]});
  }
  if(asks&&gov&&!/\.gov$/.test(l.h))add('govlink',3,'It says it’s from a government agency, but the link isn’t a .gov site','US government websites end in .gov. This one goes to '+l.r+'.',sp,{r:l.r});
 }
 SCRIPTRE.lastIndex=0;{let m;while((m=SCRIPTRE.exec(text)))add('script',3,LK_EN.script.t,LK_EN.script.y,[[m.index,m.index+m[0].length]]);}
 const FREE=['gmail.com','yahoo.com','hotmail.com','outlook.com','aol.com','icloud.com','proton.me','protonmail.com','mail.com','gmx.com','live.com','msn.com','ymail.com','zoho.com','yandex.com'];
 const EM=/\b[a-z0-9._%+-]+@((?:[a-z0-9-]+\.)+[a-z]{2,})\b/gi;let em;
 const official=BRANDS.flatMap(b=>b[3]);
 while((em=EM.exec(text))){
  const dom=em[1].toLowerCase(),r=reg(dom),sp=[[em.index,em.index+em[0].length]];
  const local=em[0].split('@')[0].toLowerCase();
  const toks=dom.split(/[.-]/);
  if(!official.includes(r)&&!FREE.includes(r)){
   const nt=toks.map(norm);
   for(const b of BRANDS){
    const hit=toks.some(t=>b[2].some(k=>t===k||(k.length>=5&&t.includes(k))));
    const fake=!hit&&toks.some((t,i)=>{const n=nt[i];return n!==t&&b[2].some(k=>n===k||(k.length>=5&&n.includes(k)))});
    if(fake){add('fakesender',4,'The email address misspells a company name','The sender’s address imitates '+b[0]+' with swapped letters or numbers.',sp,{b:b[0]});break;}
    if(hit){add('lookalikesender',4,'The email address isn’t really from '+b[0],'It uses the name '+b[0]+' but was sent from '+r+'. '+b[0]+' sends email from '+b[3][0]+'.',sp,{b:b[0],r,real:b[3][0]});break;}
   }
  }
  if(FREE.includes(r)){
   const claims=BRANDS.find(b=>b[2].some(k=>local.includes(k)))||(brandsInText.length&&asks?brandsInText[0]:null);
   if(claims||(gov&&asks))add('freemail',3,'It claims to be a company or agency but uses a free email account','The sender is a personal '+r+' address. Real companies and government offices email from their own domain.',sp,{r});
   // r9a: a shop (other shop signs in the text) whose contact is a free email address
   else if(SHOPIDS.some(has)||(R12A&&has('shopsite')))add('shopmail',1,SHOP_EN.shopmail.t,SHOP_EN.shopmail.y,sp);
  }
 }
 if(H0)for(const f of H0.findings){
  // a name-versus-address mismatch the sender-address checks already reported on the same From line
  if(f.id==='hdrbrand'&&fired.some(x=>['lookalikesender','fakesender','freemail'].includes(x.id)&&x.spans.some(s=>s[0]<f.fromSpan[1]&&s[1]>f.fromSpan[0])))continue;
  const o=HDR_EN[f.id](f.args);add(f.id,f.w,o.t,o.y,f.spans,f.args);if(f.note)fired.find(x=>x.id===f.id).note=true;
 }
 // r8a: a long or chat-like text is also read as a story (romance and investment scams); a short message never is
 const sto=storyOf(text,lang,{ft,xon,vf,zt,kf,rf,af,hf});
 if(sto.w)add('story',sto.w,STORY_T.en.t,STORY_T.en.y,sto.stages.map(s=>s.span));
 // r12c: signs made of several parts (codes read back, refunds with remote access, recovery services, changed bank accounts,
 // shared-file lures, bills to pay through a risky link, trading pitches, hidden email links)
 if(R12C)r12cSigns({text,ft,L,fired,add,anchors:anch,x:xon,on:['en','es'].concat(xon.pt?['pt']:[],xon.fr?['fr']:[]),src:lg=>lg==='en'?text:ft});
 if(R12E)r12eSigns({text,ft,L,fired,add,brands:brandsInText.map(b=>b[0])}); // r12e: the new signs and signs made of several parts
 if(R13)r13Signs({text,ft,L,fired,add}); // r13: games, money and romance in all 14 languages
 if(R13BON)r13bSigns({text,ft,L,fired,add,xon}); // r13b: calm call-back notices, cash pickups, pay-first fees, renewals
 // weights that depend on context
 // r12a: an everyday job phrase on its own counts 1; "payment only in" crypto or gift cards counts 3
 if(R12A){const j=fired.find(f=>f.id==='job');if(j&&j.w===3&&r12plainJob(j,text,ft,L,fired))j.w=1;
  const o=fired.find(f=>f.id==='onlypay');if(o&&o.w<3&&o.spans.some(([a,b])=>R12HARD.test(text.slice(a,b))))o.w=3;}
 const strong=fired.some(f=>f.w>=2&&!['urgent','app','stranger','generic','click','call'].includes(f.id));
 for(const f of fired){
  if(f.id==='urgent'&&(asks&&fired.length>1||L.length))f.w=2;
  if(f.id==='app'&&(has('job')||has('invest')||has('romance')||has('stranger')||has('prize')||(R11A&&(has('taskpay')||has('jobmule')))))f.w=2;
  if((f.id==='call'||f.id==='click'||f.id==='generic')&&!strong&&!L.length&&f.id!=='generic')f.w=0;
  if(f.id==='qr'&&(asks&&fired.length>1))f.w=2;
  if(f.id==='notmine'&&(/\b(you can|please)( safely)? ignore (this|it)\b|password (won'?t|will not) (change|be changed)/i.test(text)||/\bpuede ignorar (este|el) (mensaje|correo)\b/i.test(ft)||(xon.ar&&/(يمكنك|بامكانك|يرجي) (تجاهل|ان تتجاهل)/.test(af.s))||(xon.ht&&/\b(ou|w) (ka|mèt|met) (inyore|ignore)\b/i.test(ft))||(xon.hi&&/(ignore kar sakte|अनदेखा कर सकते|इग्नोर कर सकते|नजरअंदाज कर सकते)/i.test(hf.s))||(xon.fr&&/\b(vous pouvez|tu peux) (ignorer|ne pas tenir compte)/i.test(ft))))f.w=0;
  if(f.id==='newnum'&&(has('p2p')||has('gift')||has('wire')||has('crypto')||has('secret')||/\b(mom|mum|mama|dad|papa|grandma|grandpa|granny|nana|auntie?|uncle)\b/i.test(text)||/\b(mami|papi|abuel[oa]|abuelit[oa]|abue|tia|tio)\b/i.test(ft)||(xon.vi&&XFAM.vi.test(vf.s))||(xon.zh&&XFAM.zh.test(zt))||(xon.tl&&XFAM.tl.test(ft))||(xon.ko&&XFAM.ko.test(kf.s))||(xon.pt&&XFAM.pt.test(ft))||(xon.ru&&XFAM.ru.test(rf))||(xon.ar&&XFAM.ar.test(af.s))||(xon.ht&&XFAM.ht.test(ft))||(xon.hi&&XFAM.hi.test(hf.s))||(xon.fr&&XFAM.fr.test(ft))))f.w=3;
  if(f.id==='p2p'&&(has('rental')||has('pet')||has('onlypay')||/\b(tickets?|for sale|still available|deposit|puppy|puppies|kitten|rent is)\b/i.test(text)||/\b(boletos?|entradas|se vende|en venta|todavia (esta )?disponible|deposito|cachorros?|perritos?|gatitos?|la renta)\b/i.test(ft))&&!(R12A?R12PAYER:/\b(i('ll| will)|we('ll| will)|i just|i already) (send|pay|venmo|zelle)\b/i).test(text)&&!/\b(ya )?(te|le) (lo |los |las )?(mande|envie|pague|pago|devuelvo|hago)\b/i.test(ft)&&!(R12A&&!has('rental')&&!has('pet')&&!has('onlypay')&&!has('sellerpay')&&(R12SPLIT.en.test(text)||R12SPLIT.es.test(ft))))f.w=3;
  if(f.id==='invoice'&&(/\b(geek ?squad|norton|mcafee|lifelock|avast)\b/i.test(text)||/\b(did ?n'?t|did not|not) (authori[sz]e|order|make|recogni[sz]e)|\b(refund|cancel|dispute)\b/i.test(text)||/\bno (autorizo|reconoce|hizo|realizo)\b|\b(reembolso|cancelar\w*|disputa\w*)\b/i.test(ft))&&(has('call')||/\b\d{3}[-. )]\d{3}[-. ]\d{4}\b|\b1 ?8\d\d ?\d{3} ?\d{4}\b/.test(text)))f.w=3;
  if(f.id==='charity'&&(/(?<![\w$])\$[A-Za-z][A-Za-z0-9]{3,}\b|cash ?app|gift card|bitcoin|crypto/i.test(text)||/tarjetas? de regalo|cripto/i.test(ft)))f.w=3;
  if(f.id==='stranger'&&(has('invest')||has('crypto')||has('romance')))f.w=2;
  // Korean (r7b): a "wrong number" opener that turns to money made from investing
  if(f.id==='stranger'&&xon.ko&&/투자|코인|가상화폐|수익/.test(kf.s))f.w=3;
  // Portuguese and Russian (r8b): the same opener turning to investing
  if(f.id==='stranger'&&xon.pt&&/\b(invest\w*|bitcoin|cripto\w*|lucro)\b/i.test(ft))f.w=3;
  if(f.id==='stranger'&&xon.ru&&/инвест|крипт|биткоин|bitcoin|доход|прибыл/i.test(rf))f.w=3;
  // Arabic and Haitian Creole (r9b): the same
  if(f.id==='stranger'&&xon.ar&&/استثمار|تداول|عملات رقميه|العملات الرقميه|بيتكوين|bitcoin|ارباح|الربح/i.test(af.s))f.w=3;
  if(f.id==='stranger'&&xon.ht&&/\b(envesti\w*|bitcoin|kripto|pwofi|fe lajan)\b/i.test(ft))f.w=3;
  // Hindi and French (r10b): the same
  if(f.id==='stranger'&&xon.hi&&/(निवेश|इन्वेस्ट|invest|क्रिप्टो|crypto|ट्रेडिंग|trading|मुनाफा|munafa|profit|प्रॉफिट|बिटकॉइन|bitcoin)/i.test(hf.s))f.w=3;
  if(f.id==='stranger'&&xon.fr&&/\b(investi\w*|placement\w*|bitcoin|crypto\w*|trading|profit\w*|rendement\w*)\b/i.test(ft))f.w=3;
  if(R12D)r12dWeights(f,{xon,ft}); // r12d: German and Japanese (new number with a relative, stranger and investing, "ignore this")
  if(R14ON)r14IdWeights(f,{xon,ft}); // r14: Indonesian (the same, for a new number and a stranger)
  if(R15ON)r15ItWeights(f,{xon,ft}); // r15: Italian (the same)
  if(f.id==='secrecy'&&(has('gift')||has('wire')||has('crypto')||has('p2p')||has('family')||has('kintrouble')||(R11A&&(has('sellerpay')||has('taskpay')))))f.w=3;
 }
 // r12a: a payment-app sign in a message that only says the writer paid (or will pay back) counts 1
 if(R12A){const p=fired.find(f=>f.id==='p2p');if(p&&p.w===2&&!fired.some(g=>g!==p&&g.w>=2)){const src=lg=>lg==='en'?text:lg==='vi'?vf.s:lg==='zh'?zt:lg==='ko'?kf.s:ft;
  if(['en','es'].concat(Object.keys(xon)).some(lg=>R12PAID[lg]&&R12PAID[lg](src(lg))))p.w=1;}}
 if(R12C)r12cWeights({text,ft,fired}); // r12c
 if(R12E)r12eWeights({text,ft,fired}); // r12e: the card's own number, "if I win", payment-app-only tickets
 if(R13)r13Weights({text,ft,L,fired}); // r13: pay first, a notice that only says you were out, a gift card you were given
 if(R13BON)r13bWeights({text,ft,L,fired,xon}); // r13b: fees with a payment app or after a "you were selected", money you sent
 if(R14ON)r14Neg(fired,text,ft,xon,lang); // r14: and the highlights added since
 if(R15ON)r15Signs({text,ft,L,fired,add,xon,lang}); // r15: conversation openers, Indonesian notices, Italian
 const sig=fired.filter(f=>f.w>0||f.note).sort((a,b)=>b.w-a.w);
 const score=sig.reduce((a,f)=>a+f.w,0);
 const max=sig.length?sig[0].w:0;
 const level=!orig.trim()?-1:(score>=6||max>=4)?3:score>=3?2:score>=1?1:0;
 const D=TR[lang];if(D)for(const f of sig){const e=D[f.id];if(!e)continue;const o=typeof e==='function'?e(args[f.id]||{}):e;f.t=o.t;f.y=o.y;}
 const res={level,score,signs:sig,links:L,brands:brandsInText.map(b=>b[0])};
 if(shown!=null){res.decoded=true;res.text=shown;}
 if(sto.w)res.story=sto.stages;
 // r12c: the second reading, with the text cleaned up; signs found only there count too (highlights mapped back)
 if(R12C&&!R12CIN){const cl=r12cClean(text);if(cl){R12CIN=true;let r2;try{r2=check(cl.s,lang);}finally{R12CIN=false;}if(res.level>=0)r12cMerge(res,cl,r2,D);}}
 return res;
}
const R12DX = R12D ? {DE, JA} : {}; // r12d: the German and Japanese sign texts are exported only with R12D on
const R14X = R14ON ? {ID} : {}; // r14: the Indonesian sign texts are exported only with R14 on
const R15X = R15ON ? {IT} : {}; // r15: the Italian sign texts are exported only with R15 on
return {check,phone,place,headers,link,story,ES,VI,ZH,TL,KO,PT,RU,AR,HT,HI,FR,...R12DX,...R14X,...R15X};
})();
if(typeof module!=='undefined')module.exports=SC;
