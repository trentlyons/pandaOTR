# pandaOTR website

A lightweight, responsive static website for GitHub Pages. No build tools are required.

## Files

- `index.html` — page content, social links (including Kick), Twitch player, YouTube uploads playlist embed and Person structured data
- `styles.css` — responsive layout, profile image hover animation and animated stream-inspired gradient borders
- `script.js` — current year in the footer
- `favicon.svg` — circular brand-gradient favicon
- `profile-pic.webp` — profile photograph used in the page header

## Publish with GitHub Pages

1. Upload all files from this folder to the root of the `pandaOTR` repository.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)`, then save.
5. The site should publish at `https://trentlyons.github.io/pandaOTR/`.

## Twitch player

The Twitch player is configured for `pandaotr_live` and the GitHub Pages hostname `trentlyons.github.io`. If you later move to a custom domain, add that hostname to the Twitch `parent` array as well.

## YouTube uploads playlist

The YouTube player is configured to show the uploads playlist for channel `UC39K5ZKoB2VBLLV0MNnwUhQ`. Its uploads playlist ID is `UU39K5ZKoB2VBLLV0MNnwUhQ`.

## Social icons

Social logos are served from the open-source Simple Icons project via its CDN. The links themselves are ordinary accessible text-and-icon links.
