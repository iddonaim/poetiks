# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Strangers who scan a QR — off Iddo's t-shirt, off any printed document at the final
exhibition, or later from portfolio material. Mobile-first by definition (the scan happens
on a phone). Mixed Hebrew/English audience: crit-day jury and visitors (TAU, Hebrew) now;
M.Arch admissions readers, employers, and internet strangers later. Confirmed: the hub is
the project's PERMANENT public front — crit day (2026-08-09) is its launch, not its life.

## Product Purpose

The single front door to POETIKS (פה־אתיקה), Iddo Naim's B.Arch final project at TAU.
Success action (confirmed): the visitor UNDERSTANDS what the project is. Links are
secondary to explanation — they leave able to say what POETIKS is, then follow a thread
into it (gallery, studio app, thesis text, contact).

## Positioning

POETIKS treats architectural meaning-making through internet humor: a meme platform for
architecture → an AI cuboid studio generating seventy variations of a cube → an
architectural return to a real field/site. The mechanism no neighbor can copy: the project
built its own working artifacts (live meme gallery, live generative studio app, animated
project map, a mapped world with named districts — PLATFORM, CUBOID STUDIO, THEORY,
THE SEVENTY) rather than describing them.

## Operating Context

- QR routes: hub root + `/x/<doc>` one-pager explainer routes, one per printed document.
  Since 2026-12-03 the root is an English landing page for academic readers; the hub
  (the annotated map) lives at `/map/`, one tap from the landing. Its Hebrew counterpart is at `/he/`.
- The t-shirt QR code encodes https://cuboid-marketing.vercel.app/ (read from the shirt
  mockup, 2026-08-01). The shirts can't be reprinted, so that address must keep working:
  never rename or delete the Vercel project `cuboid-marketing`, and keep its production
  domain public. `/x/<doc>` routes do not exist yet (404).
- Hosting: replaces cuboid-marketing content in the same Vercel project; domain
  poetiks.iddonaim.com (Squarespace DNS, CNAME → cname.vercel-dns.com).
- Companion surfaces: printed projectbook (DL), 32" screen loop, iPad kiosk running the
  live app under Guided Access.

## Capabilities and Constraints

- Confirmed link targets: gallery https://memes.iddonaim.com/gallery · studio
  cuboidstudio.vercel.app · handle @iddonaim · email studio@iddonaim.com · no physical
  address. Thesis text: no live URL exists yet (candidate: self-hosted PDF at /thesis —
  document choice is the owner's open decision).
- Deadline: live before Sunday 2026-08-09.
- Undecided: hub language balance (He/En); thesis document choice.

## Brand Commitments

Name: POETIKS / פה־אתיקה. The hand-drawn Project Map exists as a real asset (map_clean.png
+ 10s animated map_alive.mp4) and is product truth. Confirmed FREE of the projectbook/rail
print identity (paper #faf8f4 / ink / red / Heebo+Plex Mono) — the hub may commit to its
own visual world. "Cuboid" stays Latin script (owner correction: never transliterate).

## Evidence on Hand

Real, demonstrable material: map_clean.png (1220×818), map_alive.mp4, storytraileren.mp4,
Field_v0/v1 animations, 5:08 narrated explainer, meme graphics (ch02_meme-*), seventy
variation plates (ch04_*), live gallery and live studio app. No invented users, metrics,
or claims needed — everything shown must be the project's own artifacts.

## Product Principles

1. Show the working thing, never a description of it — the project's proof is its artifacts.
2. Humor is method, not decoration: the surface may be funny the way the thesis is funny.
3. One world, many doors: hub explains first, routes second.
4. Every printed object is an entry point (`/x/<doc>`) — the hub is an explainer system,
   not just a landing page.
5. Permanent front: nothing crit-day-disposable in the core design.
