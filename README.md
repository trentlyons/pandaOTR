# pandaOTR website

Responsive static website for GitHub Pages. No build tools are required.

## Files

- `index.html` — homepage, social links, Twitch player and YouTube featured-video section.
- `styles.css` — responsive layout, animated stream-inspired gradient borders and video grid.
- `script.js` — loads the latest YouTube uploads, filters out videos of 180 seconds or less, and builds the featured player plus six-video grid.
- `config.js` — paste your NEW restricted YouTube Data API key here.
- `favicon.svg` — browser tab icon.
- `profile-pic.webp` — profile photograph.

## Add your YouTube API key

1. Open `config.js`.
2. Replace `PASTE_YOUR_NEW_API_KEY_HERE` with your newly regenerated API key, keeping the quotation marks.
3. In Google Cloud Console, restrict the key to **YouTube Data API v3** and these website referrers:
   - `https://trentlyons.github.io/*`
   - `https://pandaotr.com/*`
   - `https://www.pandaotr.com/*`
4. Save the file.

The API key is used in the visitor's browser and is therefore visible in page source/network requests. The Google Cloud restrictions are important; do not use an unrestricted key. Do not use the old, regenerated key.

## YouTube feed behaviour

The site reads the channel uploads playlist (`UU39K5ZKoB2VBLLV0MNnwUhQ`) and retrieves video durations. The newest qualifying long-form upload is featured in the large player. Up to six more appear as clickable thumbnails below it. Clicking a thumbnail loads that video into the featured player.

The filter excludes videos of 180 seconds or less as a practical approximation for excluding Shorts. It is not a perfect Shorts detector: a short regular video may also be excluded, and YouTube's Shorts classification can change. The feed checks up to the latest 50 uploads.

## Publish with GitHub Pages

1. Upload all files from this folder to the root of the `pandaOTR` repository.
2. In GitHub, open **Settings → Pages**.
3. Choose **Deploy from a branch**, then `main` and `/ (root)`.
4. Save. The site should publish at `https://trentlyons.github.io/pandaOTR/`.

## Twitch player

The Twitch player is configured for `pandaotr_live` and includes the GitHub Pages hostname plus `pandaotr.com` and `www.pandaotr.com` as allowed parent domains.
