# soumeyahasnaoui.github.io

Link-in-bio page for model **Soumeya Hasnaoui**, represented by **Speed Marketing Agency** (UAE).
Live at **https://soumeyahasnaoui.github.io** (free GitHub Pages, no badges).

## ⚠️ Never rename or delete

The GitHub account **`soumeyahasnaoui`** and this repository **must never be renamed or deleted**.
The web address comes from the account name: renaming or deleting it breaks every link and printed QR code.
If the page later moves to its own domain, add the domain under Settings → Pages instead.

## How to update

Everything you normally change is at the top of **`js/site.js`**:

| What | Where in `js/site.js` |
|---|---|
| Speed's WhatsApp number and booking email | `CONTACT` |
| Instagram / TikTok / YouTube | `SOCIALS` (a link with an empty `url` is hidden) |
| Measurements, hair, eyes, city, comp card photo | `PROFILE` (bust and waist are empty until measured) |
| Photoshoots on the Work page, their order and names | `SHOOTS` |
| All wording in English, French and Arabic | `T` |

**Photos** live in `img/`, three sizes each: `name-480`, `name-960`, `name-1440`, as `.webp` and `.jpg`.
To add a photo, export those six files, put them in `img/`, and add `["name", width, height]` to the right shoot in `SHOOTS`.
The comp card photo is `img/comp-480` and `img/comp-738`.

**Videos** live in `media/`: `hero-720.mp4` (opening loop, keep it short and silent) and `film-720.mp4` (the make-up film on the Work page).

Language links: add `#fr` or `#ar` to the address. `#work` opens the Work page directly (`#ar-work` for Arabic).

## Visitor statistics (GoatCounter)

Not switched on yet. Once a GoatCounter account exists, add its script tag just before `</body>` in `index.html`.
Clicks on the WhatsApp booking buttons, email and each social link are already labelled and will appear as events.
