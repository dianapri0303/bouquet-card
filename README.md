# 💐 Bouquet Card

A small web app for creating digital greeting cards with an animated bouquet.

## How it works
1. Write your card step by step: recipient, greeting, letter, P.S., signature
2. Pick a bouquet palette
3. Get a link and send it — the recipient opens an envelope, the bouquet blooms and the letter appears

## Tech
- HTML, CSS and vanilla JavaScript, no frameworks
- Bouquet drawn with SVG and animated with CSS keyframes
- No backend: card data is encoded to base64 and stored in the URL hash
- Draft autosave with localStorage