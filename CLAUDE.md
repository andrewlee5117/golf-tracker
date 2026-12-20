# Golf tracker: working notes

This repo is the live phone app, served by GitHub Pages at https://andrewlee5117.github.io/golf-tracker/ from `main` (root). Anything pushed to `main` goes live within a minute or two.

## Shipping a change
1. Edit `index.html` (the whole app: HTML, CSS and JS in one file).
2. Bump `VERSION` in `sw.js` (golf-v1 -> golf-v2 ...) on every change, or installed phones keep the old cached files.
3. If a new file is needed offline, add it to `CORE` in `sw.js`.
4. Test locally (e.g. `python3 -m http.server` and a headless browser at a phone viewport), then commit and push to `main`.

## Data
- Outside Claude, data is saved on the device in IndexedDB (`localDb()` in index.html), never in this repo. Never commit personal round data.
- Inside a Claude artifact (`window.claude` present), the same code uses the artifact `db` instead.
- Never change the shape of stored records without a migration: the phone holds the only copy apart from backups.
- Full backup and restore lives under More > Settings and export.

## Icons
`icons/make-icons.py` regenerates all icon sizes (needs Pillow): `python3 icons/make-icons.py icons`.
