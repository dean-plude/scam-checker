# Hotspot label test for Gmail

A test version that puts the label **Maybe spam (test)** on inbox mail that looks like spam. It only adds that label. It never moves, archives, deletes, marks or sends anything, and `test.js` checks that. It is a separate script, so the "Is this a scam?" add-on in `gmail-addon/` keeps working as it is.

It runs in your own Google account and sends nothing anywhere else.

## Set it up
1. Go to script.google.com, New project. Name it "Hotspot test".
2. Project Settings: tick "Show appsscript.json manifest file in editor".
3. Replace appsscript.json and Code.gs with the files here. Add a script file named Hotspot and paste Hotspot.gs.
4. Add a script file named Model and paste Model.gs. That file is not in this repository (see below).
5. Save, choose `start` next to Run, and press Run. Google says the app isn't verified, because it is your own script: Advanced, Go to Hotspot test, Allow.

The first run takes about 5 minutes. It learns which senders you already keep mail from (30 days back), which can take an hour or two with a full mailbox. It then checks the last 3 days of your inbox, and new mail every 15 minutes.

**What you are allowing:** Google has no "add labels only" permission. The smallest one that can add a label (`gmail.modify`) also covers reading, moving and sending mail, so the permission screen lists more than this script does. The other permission lets it run every 15 minutes.

## Use it
- A label is wrong? Take it off. The sender then counts as known.
- Run `report` for the counts: checked, labeled, labels you removed. It shows no names or message text.
- Run `stop` to stop, or `forget` to also erase what it learned. Labels already in Gmail stay until you delete the label.

## How it decides
- **Wording:** Hotspot finds the most spam-like stretch of a message (`engine/hotspot.js`).
- **Sender:** a fake brand, a person's name on somebody else's account, or a forged copy of your own address is enough by itself (`engine/sender.js`).
- **Known senders:** mail is let through when Gmail proved the sender, you kept their earlier mail, its links go where they usually go, and it makes no dangerous ask (`engine/trust.js`).

Known gaps: quiet first-contact messages from ordinary free addresses, languages other than English, and marketing from companies that are new to you, which it can label by mistake.

## Why the model isn't here
The test model was trained partly on Enron-Spam and the SpamAssassin corpus. Neither states a licence that covers a commercial product, so its weights stay out of this public repository until that is settled.

## Work on it
Edit `engine/`, then run `node build.js` (add a model file to write Model.gs too) and `node test.js`.
