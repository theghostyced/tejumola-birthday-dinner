# Wax seal invite

An animated digital invitation in a single HTML file: a gilded wine envelope with a gold wax seal that cracks on tap, a flap that swings open in 3D, and a card that flies onto a lace save the date card, followed by a countdown and an RSVP form.

Live preview: https://theghostyced.github.io/wax-seal-invite/

Sample content only. The names, date and place are made up, and the RSVP form does not send anything.

## Change the details

Everything lives in `index.html`:

- Names, date and place are plain text in the hero card, countdown, RSVP ticket and footer.
- The seal monogram is the two `<text>` elements inside `<symbol id="sealArt">`.
- The countdown target is `const target = new Date(...)` near the bottom.
- The music is a smooth jazz band generated live in the browser (Rhodes, pad, bass, light kit and a mellow horn at 90 bpm in B flat), so there is no audio file to download. To use a licensed track instead, set `const SONG = 'song.mp3'` and add the file next to `index.html`.
