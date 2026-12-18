# Tejumola's Birthday Dinner

An animated digital invitation in a single HTML file: an ivory envelope with a rose gold wax seal that cracks on tap, a flap that swings open in 3D, and a card that flies onto the invitation, followed by a countdown, the evening's details, an RSVP form and smooth jazz generated in the browser.

Live: https://theghostyced.github.io/tejumola-birthday-dinner/

Sunday, 27 December 2026 at 5pm · Stembr, 18C Thompson Avenue, Ikoyi, Lagos · Dress code: Mediterranean

## Editing

Everything lives in `index.html`:

- Names, date, time and venue are plain text in the hero card, details section, RSVP ticket and footer.
- The seal monogram is the two `<text>` elements inside `<symbol id="sealArt">`.
- The countdown target is `const target = Date.UTC(...)` near the bottom (5pm Lagos is 16:00 UTC).
- `og.jpg` is the link preview image.
- RSVPs are posted to a Google Apps Script web app (`RSVP_URL`) that appends a row to the host's private Google Sheet. The script source is in `rsvp-apps-script.gs`.
