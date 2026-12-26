# POETIKS · פה־אתיקה

A B.Arch thesis that takes memes seriously. Iddo Naim, Azrieli School of Architecture, Tel Aviv University, 2026. Studio: Arch. Yoram Shilo. Thesis advisor: Dr. Arch. Dikla Yizhar.

In plain words: can memes be used as design tools? The research question in full:

> How can a memetic-adaptive framework be established — one that enables a re-reading of existing spaces through humor and through principles of participation and circulation — while preserving enough room for action to create a multi-dimensional architecture that keeps changing and staying relevant over time?

## Read and try

- **Project site:** [poetiks.iddonaim.com](https://poetiks.iddonaim.com). The landing page in English, and [in Hebrew](https://poetiks.iddonaim.com/he/), with the annotated project map at [/map](https://poetiks.iddonaim.com/map/) (Hebrew, with English notes) and Ask POETIKS, which answers questions about the project and cites its sources.
- **The text, in six chapters:** [English](https://poetiks.iddonaim.com/read/) and [Hebrew](https://poetiks.iddonaim.com/he/read/). The chapters are The Reading, Foundations of the System, The Translation, Nahalat Yitzhak and the System Section, Who Gave the System Its Operations, and What Changes for Architecture.
- **Slides:** [40 slides with Hebrew narration](https://poetiks.iddonaim.com/deck/).
- **The seventy variation cards:** [poetiks.iddonaim.com/seventy](https://poetiks.iddonaim.com/seventy/).
- **The meme platform:** [memes.iddonaim.com](https://memes.iddonaim.com/gallery). Its code is at [iddonaim/archthesis](https://github.com/iddonaim/archthesis).
- **Cuboid Studio, the design engine:** [cuboidstudio.vercel.app](https://cuboidstudio.vercel.app). Its code is at [iddonaim/cuboid-studio](https://github.com/iddonaim/cuboid-studio). Site context comes from [iddonaim/map-context](https://github.com/iddonaim/map-context).

## In this repository

- `hub/` is the project site, served by Vercel at poetiks.iddonaim.com: the landing pages in English (`hub/index.html`) and Hebrew (`hub/he/index.html`), the map (`hub/map/`) and the seventy cards (`hub/seventy/`). It is static, and its fonts are embedded.
- `api/` and `lib/` are Ask POETIKS. It answers from a curated catalogue of the project's code and outputs, with a daily cap.
- `hub/read/`, `hub/he/read/` and `hub/deck/` are the long text (English and Hebrew) and the slides; `hub/media/`, `hub/slides/`, `hub/webfonts/` and `hub/vendor/` hold their files. The old GitHub Pages addresses (`index.html`, `en/`, `deck/` at the root) are redirect stubs.
- `_meta/` holds the site's product brief and design system.
- `CONTEXT.md` holds working notes: hosting, what must not break, and the plan.
