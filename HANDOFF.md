# Handoff: Calm 1.5.0 is out; 1.5.1 is ready on a branch (2026-11-29)

Start a fresh session here. Read `AGENTS.md` first: its rules bind every change.

## Where things are

- **Released:** Calm 1.5.0 (theme version 16) on 2026-11-28, from PR #31 squashed onto `main`. raisul.xyz/calm offers 1.5.0.
- **Next release:** branch `calm-dynamic-type` holds the 1.5.1 candidate. It is not merged and has no PR. Since `v1.5.0` it adds:
  - the five fixes from the in-app check (`cc49047`): small floated pictures keep their size (C19), srcset pictures open in the Mac viewer (M04), muted Rouge line numbers (M03), Ghost's `.kg-blockquote-alt` as a pull quote (C14), and the one-line code cap after the line (M02, also confirmed in NetNewsWire on 2026-11-29);
  - italic block quotes in the text colour, with inner `<em>` upright (`1fb5af5`, Raisul's ask on 2026-11-29, replacing his 2026-11-27 upright pick);
  - an easier footnote tap on touch screens: the number takes a tap half a line above and below, no wider, so neighbouring links and numbers keep theirs (WebKit touch tests only, not tried on a phone);
  - social posts sent as a `<blockquote>` (X, Bluesky, Mastodon, Instagram, TikTok, Threads) stay upright;
  - `scripts/check-vs-default.mjs`, run before each release (`b6bd4ec`).
- **Notes:** `CHANGELOG.md` "Unreleased", the draft at `docs/launch/2026-11-29-calm-1.5.1-notes-draft.md`, and the pictures in `assets/releases/unreleased/` (its `dynamic-type-spacing` entry shipped in 1.5.0; leave it out of 1.5.1).
- **To release 1.5.1:** bump `package.json` to 1.5.1, theme `Version` to 17 in `Info.plist` and `var BUILD = 17` in all three script copies, add the dated notes file and update `scripts/check-release-sync.mjs`, run `node scripts/updates-json.mjs --write`, then open a PR to `main`. Merging publishes it. Raisul decides when.
- **After a release merges:** check the release page has `Calm.nnwtheme.zip` and the install link works on a Mac and an iPhone; bump `RELEASE_VERSION` in the raisul.xyz repo (`src/app/(site)/projects/calm/page.tsx`); update the gallery (below) if pictures changed.
- **Gallery of every 1.5.0 fix:** https://claude.ai/artifact/Qy8d9ts9shZ4kTierahtM1 (Version 21). It still shows upright quotes; if 1.5.1 ships, add its fixes and the italic quote. Read the artifact first, then republish from that read.
- **Design pass record:** `docs/design-pass-2026-11-27.md`, with Raisul's picks and two independent reviews.
- **Launch plan:** `docs/launch/2026-11-30-calm-1.5-launch-plan.md`. Posts go out Monday Nov 30 and every post is Raisul's to send. Open questions there: ship 1.5.1 before the posts, and correct the live 1.5.0 release text, which says Space closes the picture viewer.
- **Tests:** `npm test`, then `npx playwright test --trace off --reporter=line`. On a Mac one `@visual` failure is expected because the reference image is Linux-only; delete the `*darwin*.png` it leaves.
- **Live check of 1.5.0:** `docs/verification/2026-11-28-nnw-live/REPORT.md` (local only, untracked).
- **Mac test install:** `CalmDev.nnwtheme` in NetNewsWire's Themes folder is theme version 15 from 2026-11-26, older than 1.5.0. Calm (1.5.0) is the selected theme.
- **Branch `preview/calmdev`:** already deleted from GitHub.

## Still open from the 2026-11-27 review

- **Ghost video thumbnail box.** NetNewsWire's `main.js` `stripStyles()` removes `aspect-ratio` from inline styles after Calm's script, so `showVideoThumbnails()`'s box guard may not hold while the thumbnail decodes. Only matters for Ghost video cards copied from the web page. Suggested fix: a custom property (`--calm-ratio`) read by CSS. Reproduce first. Don't touch it without Raisul's yes.

## Decided by Raisul on 2026-11-27

- **Sign-up forms:** hidden forms become one quiet button.
- **Task-list boxes:** muted grey, not amber.
- **Picks from the design options:** quiet link card; upright quotes in the text colour (changed to italic in the text colour on 2026-11-29); clearer heading steps; paragraph gaps that scale with text size; tinted pill buttons (Proposal B).
- **Footnotes:** a plain number; tapping it opens the note in mono below the line and pushes the text down. Chosen after an overlay version kept cutting the line underneath.
- **Dark-mode paper backing for line art:** dropped, because it flashed a light box while PNGs loaded.
- **Late updates:** articles never wait on Calm. This is a rule in `AGENTS.md`.
- **No yellow:** "i don't love the yellow color you're using as placeholder/ accent. Should be some version of light/dark grey depending on light/dark theme". The light-mode tint and hairlines are grey (3b129fa). The selection and `<mark>` highlight stay amber: he said to keep them as they are.
- **CI speed budget:** the headings step gets 100 ms on Linux; the Mac stays at 30 ms.

## Known limits (also in the release notes)

- In the Mac picture viewer Space doesn't close the picture: NetNewsWire takes the key first. Escape and a click do.
- Black line art on a transparent background still disappears in dark mode.
- X frames embedded directly stay white in dark mode, and are cut to a video-shaped box (the resize was removed on 2026-11-28 under the no-swap rule).
- Hugo `table.lntable` and Pygments line-number tables get no Copy button.
- A 1 px black line may appear under a video in dark mode. It was seen in one render only.
- A broken image keeps its box: hiding it after a failed load would be a swap after load.

## Not Calm's

The next-article glitch on iPhone is NetNewsWire's. Measured on 2026-11-27 from his two 60 fps recordings in dark mode:

- **Default theme:** 8 of 11 slides had a blank incoming panel (text 17 to 100 ms late); 4 of those started with the whole panel white for one or two frames. It also happens with the up arrow.
- **Calm:** 1 of 6 slides glitched: white only behind the top and bottom bars for about 100 ms, text at about 170 ms.
- The slide itself eases in normally and doesn't stall. One Calm sample is too little to say whether Calm adds to the wait.

Raisul filed it on 2026-11-27 as https://github.com/Ranchero-Software/NetNewsWire/issues/5587, with the slow-motion clip. The text is in `docs/launch/2026-11-27-netnewswire-bug-report-draft.md`. Watch the issue for replies; any answer there is his to post.
