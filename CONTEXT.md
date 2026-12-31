# POETIKS web: working context

Last updated 2026-12-31. Read this before changing anything in this repository, and update it as work lands.

## What this repository serves

Two hosts deploy from `main`:

- **Vercel**, project `cuboid-marketing`, serves the whole site. `vercel.json` sets `outputDirectory: "hub"`, so only `hub/` is served as static files; `api/` holds the serverless functions.
  - https://poetiks.iddonaim.com/ is the custom domain (CNAME at Squarespace DNS to Vercel). Since 2026-12-03:
    - `/`: the English landing page (`hub/index.html`).
    - `/he/`: the Hebrew landing page (`hub/he/index.html`), since 2026-12-26.
    - `/map/`: the annotated project map, the Hebrew-first scroll experience (`hub/map/`).
    - `/read/` and `/he/read/`: the long text in English and Hebrew, six chapters (`hub/read/`, `hub/he/read/`).
    - `/deck/`: 40 slides with Hebrew narration (`hub/deck/`).
    - `/seventy/`: the 70 cards.
    - Ask POETIKS: the assets under `/ask/` and the endpoint `/api/ask`.
  - https://cuboid-marketing.vercel.app/ serves the same deployment, byte for byte, with no redirect. **This is the address in the t-shirt QR code**, so shirt scanners land on the English landing, with the map one tap away.
- **GitHub Pages**, from the repository root, now only redirects. `index.html`, `en/index.html` and `deck/index.html` are stubs (canonical link, meta refresh and a script that keeps the `#chapter` anchor) pointing to `/he/read/`, `/read/` and `/deck/` on the domain. `_config.yml` excludes everything else from the Jekyll build, including `hub/`.

Other surfaces, from other repositories: the meme platform at memes.iddonaim.com (Firebase Hosting), Cuboid Studio at cuboidstudio.vercel.app, and the Agency Atlas at poetiks-agency-atlas.iddonaim.chatgpt.site (three diagram plates; it is not the thesis text).

## Rules that protect what is already out there

- The t-shirt QR code encodes `https://cuboid-marketing.vercel.app/` (read from the shirt mockup dated 2026-08-01; not yet confirmed by scanning a printed shirt). The shirts can't be reprinted. Never rename or delete the Vercel project, and keep its production `vercel.app` domain public: Deployment Protection is currently "Standard" (`all_except_custom_domains`), which leaves it reachable. If it ever redirects, use a temporary redirect (307) so the target can change later.
- `https://poetiks.iddonaim.com/` has been sent in emails and letters. Its root must keep working.
- The domain iddonaim.com is registered at Squarespace Domains and expires 2027-05-15. Auto-renew can't be checked from public records.
- Hebrew captions on the hub are the owner's own text. Don't rewrite them without the owner's approval (see `_meta/DESIGN.md`).
- The meme platform is called "מגחכים על העיר" in Hebrew and "Giggling at the City" in English, as in the main heading of its own home page, memes.iddonaim.com (owner's ruling, 2026-12-26). "גיחוך והגחה" and "Giggletecture", in that page's header, are the logo, not the name to use in text. Slide 7 of `/deck/` still says "לגחך על העיר" because the recorded narration does; change the text and the audio together.

## Audience

English-reading academic readers abroad come first; Hebrew stays one tap away. The full thesis may be public. It exists in Hebrew only, with no English abstract yet.

## Phases (from the review of 2026-12-02)

- **Phase 0: protect the link already in inboxes.** Merged on 2026-12-03 as PR #11. The preview deployment was checked before merging: `/_meta/` returns 404, the favicon serves, and `/api/ask` still answers. Status:
  - Done: English front matter on the hub's first screen (name, degree, school, the question, links to the English text and the slides); an English title, description, preview image (`hub/assets/og-poetiks.jpg`), canonical URL and favicons; Rubik 700 Latin subset and generic font fallbacks; hub and long read linked both ways; the hub's "thesis" links now open the long read instead of the atlas, and the atlas keeps a chip in the finale; the long read prints (it was blank after page 2); `_meta/` moved out of the deployed folder; README; Web Analytics script tag.
  - Web Analytics was switched on in the Vercel project on 2026-12-26, and its script has loaded on the live site since the deployment of PR #17 that day.
  - Owner's part: set the repository's About fields on GitHub (cloud sessions can't write repository settings): website https://poetiks.iddonaim.com (it still says cuboid-marketing.vercel.app), and the topics architecture, memes, thesis, computational-design, generative-design and humor.
- **Phase 1: one domain and the new landing.** Started early, at the owner's request for a working English landing first.
  - Done: the English landing at `/` and the map at `/map/` (PR #12); the long text and slides served from the domain at `/read/`, `/he/read/` and `/deck/`, with github.io redirecting to them (PR #13); buttons to Cuboid Studio and the meme platform on the landing's first screen (PR #15); the Hebrew landing at `/he/` (2026-12-26), with hreflang links between the two landings, and "עברית" on `/` now leading to it (PR #17).
  - The owner approved the short Hebrew lines written for `/he/` and `/map/` on 2026-12-26.
  - Still to do: `/thesis/` with the PDF; whether cuboid-marketing.vercel.app should redirect (a 307) to the domain or keep serving the same site (it serves it today, which also keeps the shirt independent of the domain's renewal).
  - Design decisions wait until the site reaches a decent level (owner, 2026-12-03).
- **Phase 2: accessibility and media.**
  - Done (2026-12-03): axe-core (WCAG 2.2 AA plus best practices) reports no violations on `/`, `/map/`, `/read/`, `/he/read/`, `/deck/` and `/seventy/`. That took landmarks on the long texts and slides, a keyboard-reachable carousel on the map, and the decorative wordmark chip hidden from screen readers. `robots.txt`, `sitemap.xml` and a styled `404.html` exist now (PR #14).
  - Done (2026-12-26): a pause-motion button on the map (it stops the living map, the SITE clips and the scroll cue, is remembered between visits, and is hidden under reduced motion); English descriptions of the map's images for screen readers, next to the Hebrew alt text; labels on the map's videos. axe-core reports no violations on `/`, `/he/`, `/map/`, `/read/`, `/he/read/` and `/seventy/`.
  - Still to do: captions in both languages. On `/deck/`, axe-core (run on 2026-12-26) reports two findings that predate this work: the captions button's label doesn't match its accessible name (desktop), and there is no level-one heading (phone width).
- **Phase 3: portfolio frame and citability.** A shared frame with iddonaim.com, About, CV and research pages, a Zenodo DOI and ORCID, citation tags on `/thesis/`.

## The iddonaim.com root (started 2026-12-31)

The root of iddonaim.com is to become the owner's hub: POETIKS, the portfolio, BIM and Revit work, teaching, and whatever is added later. It is a map built in three.js. POETIKS keeps its own site in `hub/`. Today the root is a Squarespace page that says it is under construction, with links to a password-protected "Revit Landscape" page and to the Adobe portfolio (iddonaim.myportfolio.com).

The work runs in two stages, and the order is the point: the whole visit first, the map last. An earlier attempt was rejected because it started from screens.

- **Stage 1: the journey. Drawn 2026-12-31, waiting for the owner's yes.** `_meta/home/journey.pdf` is the canvas (eight A4 segments of one strip); `_meta/home/journey.html` is its source and `node _meta/home/render.mjs` rebuilds it (the script fails if a sheet overflows). It holds eleven stops from the link in an application to a return visit, six crossings between the site and what is outside it, a proposal for the places on the map, and what is still needed from the owner.
- **Stage 2: the frames. Not started; it needs the owner's yes on stage 1 first.** Agree on two to four touchpoints, then build them.

Owner's answers of 2026-12-31:

- Visitors: an academic abroad reading an application (the main line), a BIM or Revit client, a student from a Revit course, and an office hiring an architect.
- "Work first" means the places are the work: the map opens with nothing in front of it, and each place is a real image or model of that work.
- "Explain what I do and solve": leaning towards the range (architecture, BIM and Revit, teaching, research), to be judged on the canvas. What "solve" should say is open.
- Leaving with something: a file to keep, something dated ahead, and a way to be told. All three.
- Reaching the owner: email and a booking link. No phone number.

Measured on 2026-12-31 (emulated Pixel 7, processor slowed four times, three.js 0.188 as one 760 KB file, twelve places with one image each):

- A page that is only the 3D scene stays blank for 3.4 s on slow 4G and 2.2 s on fast 4G; all images are in at 12.6 s and 3.9 s.
- A page that draws the places as a list first is readable at 0.2 s, but the scene then comes at 9.0 s on slow 4G, because the images and the library share the line. The loading order has to be designed.
- Coming back with the files cached takes 0.2 s for the scene and 1.5 s for the images. The page is not restored as it was (headless Chromium), so a returning visitor finds the map on its opening view.
- No POETIKS page links to iddonaim.com. A link back would be a change in `hub/`, which this work does not touch; it is the owner's decision.
- Web Analytics had counted three visits by 2026-12-31, too few to say which devices visitors use.

Not confirmed yet, so don't build on them: the five rulings carried over from the rejected attempt (the home page is about the owner and is not a POETIKS landing; student work is POETIKS, the Israeli Cinema Center and course work, each labelled; the whole Adobe portfolio is shown; current names only, with ArchQ and BuildHub off the site; teaching since 2018). Also open: the contact address and the booking link, what is inside BIM and Revit work and Teaching, what Revit Landscape is, which files a visitor can keep, and where sign-up addresses would be stored.

Rules for stage 2:

- Build in a new top-level folder, `home/`, and add `home` to the exclude list in `_config.yml`. Leave `hub/` alone: it is live, and draft PR #19 is open on its files.
- Static files with no build step. Vendor three.js locally, as `hub/vendor` does for hls.
- The places come from one data file. The map and a plain list are two views of it, and the list is what a visitor gets without WebGL, with reduced motion or with a screen reader. Adding a place is adding one entry.
- Keep the hub's standard: axe-core, WCAG 2.2 AA, no violations.
- The words on the site are the owner's. Where a frame needs text the owner hasn't given, leave the slot empty and mark it.
- Nothing goes to production. iddonaim.com stays on Squarespace until the owner moves it. A phone-testable link may need a second Vercel project rooted at `home/`; the owner creates it.

## Live audit of 2026-12-03 (read-only, external agent)

- No outside page links to any of these addresses, and search engines index none of the POETIKS pages.
- The planned Phase 1 paths are free on both hosts.
- The trailers in `hub/assets/storytrailer*.mp4` are served as real videos (about 27 MB each).
- The atlas blocks non-browser clients (Cloudflare challenge), so links to it won't preview.

## Open decisions (owner)

- Licence. Suggested: CC BY-NC-ND 4.0 for text and images, MIT for code. Not decided, so no LICENSE file yet.
- The thesis PDF for `/thesis/`, and an English abstract.

## Where things are

- `hub/`: the Vercel site. `hub/index.html` is the English landing and `hub/he/index.html` the Hebrew one; both use `hub/landing.css` and `hub/landing.js`, so a style change reaches both; `hub/map/` the annotated map; `hub/read/` and `hub/he/read/` the long text; `hub/deck/` the slides (with `script.json` and `audio/`); `hub/seventy/` the cards; `hub/media/`, `hub/slides/`, `hub/webfonts/` and `hub/vendor/hls.min.js` the long text's and slides' files. Fonts are embedded in `hub/fonts.css` as Hebrew and Latin subsets per face. The landing's copy is the owner's own, taken from the English long read (chapters 1 and 6) and the hub's English asides; the Hebrew landing's comes from the Hebrew long read (same chapters), the map and the cards page. Keep it that way.
- `_meta/PRODUCT.md`, `_meta/DESIGN.md`: the hub's product brief and design system. They sit outside `hub/` so they aren't served.
- `_meta/home/`: the journey canvas for the iddonaim.com root (`journey.pdf`, its source and its render script). Not served.
- `index.html`, `en/`, `deck/index.html` at the root: GitHub Pages redirect stubs. `deck/make-audio.py` stays at the root (not served) and writes into `hub/deck/`.
- `api/`, `lib/`, `test/`: Ask POETIKS. Answers cite a curated catalogue (`hub/ask/catalogue.json`), with a daily quota kept in Vercel Blob and a usage email to the owner.
- `.github/workflows/narration.yml`: builds the slides' narration audio.
