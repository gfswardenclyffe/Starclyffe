# Starclyffe main page: handoff notes

Gathered from the chats "Images moving Wardenclyffe" (Nov 10, 2026), "Sparky Chicken" (Nov 24, 2026) and "Starclyffe Music" (Dec 2026). Start a new chat by attaching this zip.

## Where the site lives

- **Address:** starclyffe.com
- **Hosting:** GitHub Pages, from the public repo `gfswardenclyffe/Starclyffe` (branch `main`, top-level folder). Pushing to `main` publishes the site within a few minutes.
- **Domain:** registered at Squarespace, which only handles the domain, DNS and Google Workspace email. Squarespace does not host the pages.
- **Local copy on the Mac:** `~/Downloads/starclyffe-repo` (cloned in the Sparky Chicken chat).
- **Access:** since Dec 24, 2026 Claude may push to this repo. Commits are made under the owner's name only (Gustavo Franco-Sanchez), never with Claude as author or co-author. Changes can also be uploaded by hand on GitHub or with git from the local copy.

## Repo layout (as far as the chats show)

```
index.html                 main page (the universe), see index.html in this zip
favicon.png
assets/starclyffe-logo.png  gold script logo with sparkle star (shown as a CSS mask)
assets/hen-yellow.webp     hand-drawn hens and roosters for the Sparky Chicken planet
assets/hen-laced.webp
assets/rooster-blue.webp
assets/rooster-blueblack.webp
music/index.html           Starclyffe Music page (live since Dec 10, 2026)
flowerprince/              The Flower Prince game preview
financialplanning/         Financial Planning landing page
starkin/                   StarKin landing page (copy of the StarKin main page; its buttons go to starkin.starclyffe.com)
```

Related sites outside this repo:
- **sparkychicken.starclyffe.com:** repo `gfswardenclyffe/Sparky-Chicken`, GitHub Pages from `/docs`, CNAME `sparkychicken` → `gfswardenclyffe.github.io`
- **app.starclyffe.com:** Financial Planning app, private repo `gfswardenclyffe/starclyffe-financialplanning` on Cloudflare Pages
- **taskie.starclyffe.com:** on its own Vultr server
- **starkin.starclyffe.com:** StarKin, the genealogy app: its own private repo `gfswardenclyffe/starkin`, on Cloudflare Pages (Stripe yearly plan, D1 database)

## History of the main page

1. **Nov 10, "Images moving Wardenclyffe":** first version, made for staging.starclyffe.com. A 3D WebGL Omega Centauri cluster (about 44,000 stars) you fly through like a game: drag to look, WASD to fly, a sonar pulse on click, a radar on screen, and Games, Music and Data as three glowing planets. It was inspired by the satlas repo and chngmkr.com. **This version was replaced.**
2. **Nov 24, "Sparky Chicken":** the current version, an engraved, hand-drawn "astronomy atlas" look on paper:
   - Omega Centauri is a living cluster of ink dots. It swirls (inner stars faster), every dot twinkles, some flash gold, silver or white, and its gold core "breathes". It's labelled "Omega Centauri / NGC 5139" like an atlas.
   - **Five worlds** are engraved planets on slow, tilted orbits around the cluster, with dotted orbit lines. Each pauses when hovered:
     - **Games:** gold rings. Link: /flowerprince/ ("See The Flower Prince")
     - **Music:** (Dec 10) a gas planet stippled from the cluster's star dust: ink dots in slowly turning bands (darker on the shadow side), a fine dotted rim, gold/silver/white sparkles and a breathing gold haze (`buildGas()` / `drawMusicGas()`, drawn live). Small notes made of the same tiny ink squares drift across the face with the bands, sway and shimmer, and dissolve into the gas at the edge (`buildNoteShapes()` / `drawNoteDust()`); faster on hover
     - **Data Analysis:** globe grid, blue data points and a small moon. Links (Dec 10): Open Financial Planning (/financialplanning/), Open Facturita (/facturita/) and Open Taskie (taskie.starclyffe.com, new tab). Extra buttons come from `more:[...]` in `WORLDS`
     - **Sparky Chicken:** the hand-drawn hens walk around the planet. Link: sparkychicken.starclyffe.com (opens a new tab)
     - **StarKin:** (Dec 24) an engraved planet with Orion (Las Tres Marías) drawn on it in gold four-point stars, Betelgeuse in StarKin terracotta `#B4472B` and Rigel in blue (`kind==='starkin'` in `engravedPlanet`). Button: Discover StarKin → /starkin/. Status "Launching soon"; when starkin.starclyffe.com is live, add the two links already written in a comment next to `starkin` in `WORLDS` and `WES`: Visit StarKin and Try StarKin Plus free for 14 days (/account/#plus). Payments happen on the StarKin site, not here
   - **On load,** the stars gather into the gold logo. Clicking the logo makes it scatter and re-form.
   - **Scroll** to drift into the cluster. Engraved line-screen clouds slide past like paper layers.
   - **Hover a planet:** it grows and shows its name. **Click a planet:** the camera flies in and the world card opens.
   - **Click the empty sky:** a gold pulse spreads out, stars flash and planets wobble.
   - The top menu buttons (Games, Music, Data Analysis, Sparky Chicken, StarKin) open the same cards.
   - **Footer:** Contact opens the star contact pop-up (Dec 21; opening reworked Dec 23): the owner's gold sparkle drawing (`assets/sparkle-star.png`) falls in on a curve leaving a trail of gold star dust, bursts into a shower of sparkles where it lands, and a letter unfolds from it (`starDust()` in the script); on send the letter folds back into the star and it flies off. Messages go to contact@starclyffe.com through FormSubmit (`CONTACT_TO` in the script), without opening the visitor's email app. `starclyffe.com/#contact` opens it directly. Social links (Dec 23): Instagram (instagram.com/starclyffe) and Facebook (facebook.com/starclyffe) and LinkedIn (linkedin.com/company/starclyffe), also on the Music page footer.
   - **Language:** EN · ES switch at the top right (Dec 21). Defaults to the visitor's browser language and remembers the choice. Spanish texts are in `TXT.es` and `WES` in the script.
3. **Dec 10:** the Music card got a button, "Open Starclyffe Music" → /music/, with status "Now playing" (one line in the `WORLDS` list in index.html).

## How the code is organised (index.html, one file)

- **`WORLDS`** (near the top of the script): the text of each world card: title, accent colour, description, tags, optional `link` (`href`, `text`, `same:true` to open in the same tab) and `status`. **Most content changes happen here.**
- **`engravedPlanet(kind)`:** draws each planet with code (latitude hatching, cross-hatching in the shadow, plus gold rings, a grid or hens depending on the world; Music is drawn live from star dust instead).
- **`build()` / `mkP(...)`:** planet size, orbit start angle, orbit size and speed for each world.
- **`drawCluster()`:** the Omega Centauri dots, gold breathing core and drifting gold dust.
- **`cloud()`:** the engraved clouds.
- **`sampleLogo()` / `startIntro()`:** the stars that gather into the logo.
- **`enter(id)` / `goHome()`:** fly into a world and back.
- **Colours:** paper `#FAFAF7`, ink `#17161D`, gold `#C28A1C`, crimson `#B0303E`, blue `#2F5D8C`, Sparky red `#D20001`.
- **Fonts:** IM Fell English (titles) and Spectral (text), from Google Fonts.

## Starclyffe Music (music/index.html)

- Made in the "Starclyffe Music" chat. It's a single file with no extra assets.
- **The top screen** is a dark night sky with the line-burst "StarClyffe" signature logo in the middle, behaving like a real star: it shines and flickers, and every 8 to 12 seconds it pulls all its rays into the centre and slowly opens again, with no burst or flash. Music makes it pulse.
- **The rest of the page is white:** featured songs with a player, genres, moods, artists, licensing and questions. The song covers and icons are the owner's hand-drawn stars (face star, sparkle with orbit, arrow burst, spiky star).
- **The 12 songs are generated placeholders.** To use a real recording, add `src: "/music/audio/file.mp3"` to a song in the `TRACKS` list.
- **Owner's preferences:** no beige or purple backgrounds, no mushrooms, the logo only once per page, and his own drawings for icons.

## Open items

- The licensing cards on the music page say "Contact us" and have no prices; they link to `/#contact`, which now opens the contact pop-up on the main page.

## Legal pages and cookies (Dec 21, 2026)
- **Pages:** `/terms/`, `/privacy/`, `/cookies/`, in English and Spanish (EN · ES switch; `#es` opens Spanish). Text lives in each page's `index.html`. Texas law, Hidalgo County courts; Starclyffe, Inc., McAllen address; the Spanish privacy notice is the Mexican aviso de privacidad (LFPDPPP, ARCO).
- **Banner:** `assets/consent.js`, loaded on the main page, the Music page and the legal pages. Reject/Accept is saved in the browser as `sc-consent`. "Cookie settings" in the footers reopens it.
- **Google Analytics:** loads only after Accept. Put the measurement ID (G-...) in `GA_ID` at the top of `assets/consent.js`; while it is empty, nothing loads.
- **Email signature images:** `assets/email/` (used by the Gmail signatures).
- **Favicon (Dec 21):** the owner's gold sparkle-with-orbit drawing on a transparent background: `favicon.png` (256 px), `favicon.ico` (16/32/48 px), `apple-touch-icon.png` (180 px, on paper).
