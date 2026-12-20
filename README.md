# Golf tracker

A golf stats app you can install on your phone. Log rounds shot by shot or as quick totals, and see strokes gained, handicap, approach and putting stats, practice, goals and club gapping.

## Install on iPhone
Open the site in Safari, tap Share, then **Add to Home Screen**.

## How it works
- `index.html` is the whole app. Your data is saved on the device (IndexedDB), never in this repo.
- `sw.js` makes it work offline. Bump `VERSION` in it whenever the app changes.
- `manifest.webmanifest` and `icons/` give it its home screen name and icon.
- Use **More > Settings and export > Full backup** to save or restore your data.
