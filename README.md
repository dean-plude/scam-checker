# Is this a scam?

A free checker for suspicious texts and emails. It explains the warning signs in plain English, Spanish, Vietnamese, Chinese (Simplified), Tagalog, Korean, Portuguese, Russian, Arabic, Haitian Creole, Hindi, French, German, Japanese, Indonesian, Italian or Polish. The phone app downloads only the language you use. The wording in languages other than English has not yet been reviewed by native speakers. Everything runs on your own device: nothing you paste is sent anywhere. (Reading a screenshot or QR code downloads a free reader the first time, Tesseract.js or jsQR; the picture or camera view itself stays on your device.) For bigger text and fewer buttons, tap "Simple mode" at the top. Open "Scams going around now" to see ten common scams with made-up examples you can check. It also sees through common disguises, such as letters swapped for look-alike characters, hidden or split links, and calm, polite messages that ask you to pay, read back a code or approve a sign-in. To see which features work on your phone, open the page and tap "Does this work on my phone?" at the bottom.

## Use it
- **Phone app:** open https://dean-plude.github.io/scam-checker/ on your phone.
  - Android (Chrome): menu, then "Install app" or "Add to Home screen". "Scam check" then shows up in the share menu, so you can share a text straight into it.
  - iPhone (Safari): Share, then "Add to Home Screen". iPhone doesn't let web apps receive shared text, so copy and paste.
- **Outlook:** in Outlook on the web or the new Outlook, Get Add-ins, My add-ins, Add a custom add-in, Add from URL, and enter `https://dean-plude.github.io/scam-checker/outlook/manifest.xml`. An "Is this a scam?" button appears when you read an email.
- **Gmail:** see the steps below. It runs under your own Google account, with no website needed.

## Gmail add-on (`gmail-addon/`)
1. Go to script.google.com, New project. Name it "Is this a scam?".
2. Project Settings: tick "Show appsscript.json manifest file in editor".
3. Replace appsscript.json and Code.gs with the files here. Add a script file named Engine and paste Engine.gs.
4. Deploy, Test deployments, Install. Refresh Gmail, open an email, and click the add-on's icon in the side panel.

The add-on trusts a sender as a US government address only when Gmail's own check (DMARC) proves the `.gov` address. To test the add-on's rules, run `node gmail-addon/test.js`.

Test installs work only for you and people with edit access to the script in the same Google domain. Anyone else needs a Google Workspace Marketplace listing.

## What's here
- `docs/`: the website (phone app at the root, Outlook add-in under `outlook/`), served by GitHub Pages.
- `gmail-addon/`: Apps Script files for Gmail.
- `gmail-label-test/`: a separate test script that labels likely spam in Gmail, and only labels it.
- `src/`: the checking rules (`engine.js`) and the page (`page.html`) everything is built from.

This is a set of warning signs, not a guarantee. When in doubt, contact the company or person using a number or website you already trust.
