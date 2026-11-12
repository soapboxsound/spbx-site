# SPBX Sound site

Notes from the code and git history. There is no README. Last commit is `7731566` on 2026-10-20. `main` matches `origin/main` (`soapboxsound/spbx-site`). Live deploy is not confirmed here (verify).

## What it is

Marketing site for SPBX Sound, a New York music company (supervision, development, vibe curation for brands and agencies). Canonical URL in the pages is `https://www.spbxsound.com`. Tagline: “Be Seen. Be Heard. Be Understood.” About and contact name Jeff Fiorello, CCO / music supervisor; mail is `jeff@spbxsound.com`.

One listening-room page. A spinning cube sits over a wave canvas. Hash rooms: home, about, services, contact, plus Sequencer and Stack in the menu. A Mixer link opens `https://mixer.spbxsound.com` in a new tab. Stub pages (`about.html`, `services.html`, `contact.html`, `work.html`, `booth.html`, `seq.html`, `stack.html`) only redirect to the matching hash.

Hidden pieces stay in the code: The Booth (type `spbx`, or the Konami code), a video showcase, and a stem-treatment mixer.

## How it’s built

Static HTML, CSS, and JavaScript. No package file, bundler, or framework. `vercel.json` only sets `Cache-Control: no-store` on `/` and `/index.html`.

`index.html` holds the layout, most CSS, the wave/mic canvas, and the 808 sequencer (Web Audio: kick, snare, hat, clap, bass, two arps). Other scripts, loaded in order: `world.js` (cube pose and room color), `rooms.js` (hash routing and cube lift), `stack.js` (tap-to-place game, best score in `localStorage`), `stems.js`, `eggs.js` (booth and the face-tap chime), `reel.js`. Phone layout is a class (`is-phone` at max-width 900px, or coarse pointer) plus `phone.css`. Type is Cormorant Garamond and Geist Mono from Google Fonts. Favicon is `spbx-icon-master.svg`.

## Current status

Public menu: About, Services, Get In Touch, Mixer, Sequencer, Stack. Showcase is off: `<body data-showcase="off">` hides the Showcase link and `#work` falls back to home. Comment in `index.html`: flip that attribute to `"on"` when it should ship. Commit `b7daa32` (2026-09-27) parked it.

Booth audio is tracked: `booth-private/TheLastOne_080126.mp3`, looped from Listen. Reel files are not: `.gitignore` excludes `reel-private/`, `Reel Files/`, and `stems-private/`. Local copies of five videos exist under `reel-private/` (Amex Brunch, Homecoming, New Orleans, Puppy; ExxonMobil). A clean clone does not get them.

History, 55 commits from 2026-05-30: started as this one-pager and an 808 sequencer; 2026-07-23 an Astro site for spbx.io was committed and reverted the same day; 2026-09-26 the cube homepage shipped; October was mostly phone/Safari layout, the wordmark, and moving Sequencer, Stack, and Services into rooms.

Working tree is clean except three untracked files: `ambient.js`, `field.css`, `field.js`. None are linked. `ambient.js` redraws canvases already drawn in `index.html`. `field.js` looks for `#space` and `#rig`, which are not in the page.

## Unfinished

- Showcase still parked. `reel.js` lists five pieces, but song, artist, composer, and agency strings are empty. Nav and `#work` stay closed until `data-showcase="on"`.
- Stem room is built and never opened. `window.openStems` has no caller. Cube-face taps only light the sculpture. `BED_SRC` is empty; the comment says a loop in `stems-private/` can replace the synth later. That folder is not in the tree.
- Tracked but unused by any page: `We_Love_You__Hey__Hi___Edit_.mp3`, `email-logo.png`, `smlLOGO.png`, `favicon_final.png`.
- Whether Vercel is serving this commit at www.spbxsound.com, and whether the gitignored reel videos exist on that host (verify).
