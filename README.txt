MERI RANI — STARTER WEBSITE
===========================

FILES
- index.html          Main website page
- style.css           Responsive design and animations
- script.js           Navigation, collection cards, modal and Telegram config
- assets/logo.png     Main generated emblem logo
- assets/logo.webp    Optimized web logo
- assets/favicon.png  Browser icon image
- assets/favicon.ico  Multi-size browser icon
- assets/silk-texture.webp  Optimized burgundy satin background
- assets/*-source.png Original generated source assets
- videos/             Put your own preview MP4 files here

RUN LOCALLY
1. Extract the ZIP.
2. Open index.html in a browser, or use VS Code Live Server.

BEFORE PUBLISHING
1. Open script.js.
2. Replace SITE_CONFIG.telegramUrl with your real Telegram username or invite URL.
3. Replace the demo collection names/descriptions in SITE_CONFIG.collections.
4. Add your own lawful, consensual preview videos in /videos and connect them to the cards if desired.
5. Add your actual payment provider/UPI details only after you decide the payment flow.

IMPORTANT
- This is a front-end starter. It does not verify payments or grant membership automatically.
- Do not collect payment screenshots or sensitive payment data on a static GitHub Pages site.
- For verified payments, use a legitimate payment gateway with server-side verification.
- Demo cards are designed placeholders; no videos are included.
- Use only content featuring consenting adults and content you have rights to distribute.

PUBLISH ON GITHUB PAGES
1. Create/open your repository.
2. Upload the contents of this folder (not the outer folder itself).
3. In Settings → Pages, select Deploy from a branch, choose main and /root.
4. Save and wait for the Pages deployment to finish.


UPI QR
------
Your supplied UPI QR image is included at assets/upi.webp and displayed in the membership/payment section. Scan it with a UPI app. Verify the payee name and amount inside your UPI app before confirming. The static website cannot verify whether a payment succeeded; manual confirmation or a payment gateway/backend is still required.
