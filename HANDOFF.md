# Handoff: Calm 1.5.2 with the pinch (2026-12-30), waiting for a last look

Branch `claude/calm-1-5-2-with-pinch`, PR #36: the 1.5.2 draft (PR #34, 2ae97f7)
plus the pinch from PR #35 (cf6f07d) and three ideas from
`claude/calm-next-preview`: curly titles, poems and repeated titles. Raisul tried
the copy without those three on Dec 30: "It feels ready". Then, about the untested
checks and the three left out: "test, fix". So they're in, and he gets a new test
copy. Merging waits for his yes to the release itself.

- **Still out:** the 75-letter column on the Mac. He chose the released width.
- **Real articles:** the three ideas ran on about 950 real posts and 4,900 real
  titles from public feeds. See `docs/compatibility.md`.
- **Merging may not publish.** GitHub Actions has started no run here since
  2026-11-29: three asked for since Dec 11 are still queued with no jobs, and pull
  requests get none. `main` also requires the `validate` check, so an admin has to
  merge past it. If no run starts after the merge, make the release by hand: tag
  `v1.5.2`, title "Calm 1.5.2", the text of `docs/releases/2026-12-30-calm-1.5.2.md`,
  and `Calm.nnwtheme.zip` attached, marked as the latest.
- **If the release slips a day,** change the date in the notes' file name,
  `CHANGELOG.md` and `scripts/check-release-sync.mjs`, run
  `node scripts/updates-json.mjs --write`, and fix the README's link to the notes.
- **After it:** raisul.xyz/calm names 1.5.1 in its manual download and release notes
  links; change both. Close PR #34 and PR #35. Delete `claude/calm-1-5-2-9anpgu`.
- **The test copy and its check pages** (`map-test/`, `scripts/map-test.mjs`) are in
  this branch's history, not in its files.
- **Checked and not run:** see PR #36.

# Handoff: the pinch (2026-12-28), to ship inside 1.5.2

Built on `claude/calm-map-next-a1y2dm`, on top of `claude/calm-next-preview`.
Raisul picked the design on 2026-12-28: the text fades, the headings close up,
and the page ends as a serif title over a sans list, in the middle of the screen
(his Dec 29 change), with nothing else on it. He plans to release it with 1.5.2, but only after he has
tested the combined copy and says so.

- **What and why:** `docs/specs/2026-12-28-reading-map-next.md`.
- **Checked:** in a desktop Chromium with NetNewsWire's scripts and made-up
  touches, and the repo's Node checks. The commit says what ran.
- **Dec 29:** Raisul tried it on his iPhone: "The end screen feels off". The list
  ran under NetNewsWire's bottom buttons and no heading was marked at the start of
  an article. Both fixed; `map-test` has sheets with the buttons drawn in
  (`phone-dark`, `phone`, `phone-one`).
- **Dec 29, later:** centered, tighter rows, new motion, and a press that follows
  the finger, so close rows are hard to mis-tap. He tried it: "Not smooth at all".
- **Dec 29, last:** the motion is rebuilt as one movement, iOS's own page zoom is
  turned off in articles that fold, and bold lines count as headings when there
  are no others. He said "Yes, build it" to a clip. Waiting for him to try it on
  his iPhone. `film-live.html#audit` measures every frame of the clip's pinches.
- **Dec 29, on the Mac:** he saw the new rail beside the released one:
  "First 3 row current better. Pinch add." The Mac and iPad have the released rail,
  names, reading time and 665px column again, and only the pinch is new.
  `checks.html#released` compares the two; it needs `RELEASED=` pointing at the
  1.5.1 theme when you build.
- **On his iPhone, that evening:** "Better, but not there": a blue border on the
  opened heading, "Seems sluggish", "Would prefer some springy maybe", "slight
  weight to the sans". The motion is one spring now, and the page can't zoom in
  articles that fold.
- **Dec 29, morning:** he picked the light spring (`DAMPING` 0.66, now the only
  one), but: "still very buggy", "I have to wait until i can pinch back again",
  "the animation stutters". The page no longer glides behind the list, the motion
  is handed to the browser as ready-made animations, and the article is covered
  instead of hidden. The spec says why, under "What an iPhone does that a desktop
  browser doesn't".
- **The same morning:** "Still buggy", "Pinch out stutters", a minute after that
  copy went out. He may have been on the old one: NetNewsWire's iOS app rereads a
  theme that's in use only when told of the change, and nothing in its import code
  tells it. So each test copy now has its own name (`Calm Pinch 3 (test)`). The way
  back is kept ready while the list is open, and the test copy measures itself on
  the phone: `Out 12 | 17/34/2 of 14 | 17/18/0 of 20 | 0` is how long the page was
  held up as the fingers landed (ms), then the usual gap between pictures, the
  longest, and how many were late, with fingers down and after, then page scrolls.
  It also had a second way to pinch, "Plays by itself" (`FOLLOWS` false).
- **"Both still stutter",** with a picture of the numbers: pinching out, the script
  was on time for every frame (longest gap 28 ms), so following the fingers isn't the
  cause and the drawing is suspect. The picture also showed article text above the
  list: iOS cuts anything `position: fixed` off below NetNewsWire's top buttons, so
  the cover ended there. The list and the cover are placed on the page now. Copy 4
  offered three amounts of motion (`STYLE`) to find what costs too much.
- **Dec 29, afternoon: his recording of copy 4 shows the causes.** The drawing isn't
  one of them. A copied block with a margin deep inside it (a newsletter's picture,
  a quote, a list) put that margin back, so pictures dropped about 30 points on the
  first frame of a pinch and rose again after it ended. Handing the motion to the
  browser froze one frame and leapt the next. And spreading showed nothing of the
  article until halfway, then all of it in about seven frames. Copy 5 fixes all
  three, and `STYLE`, `FOLLOWS` and the numbers are gone. No test article had a
  picture before; `pictures` in `articles.mjs` does now.
- **His recording of copy 5, no words with it.** The motion is even: every frame moves
  on, with no freeze and leap. Four other things show. In articles with no list the
  iPhone shrank the whole page into a box. A heading on two lines slid over itself on
  its way to one. A heading's digits changed shape as the article came back (the copy
  lost `oldstyle-nums`). And everything shifted up to half a point at the very end.
  The page can't be zoomed in any article now, on touch screens only: he hasn't been asked in so many words, and it was told to him with copy 6.
- **Then, the same afternoon: "Still stutters".** So the traveling heading is gone,
  not repaired again: Calm Pinch 6 has two pieces, the article and the list, and each
  only fades and shrinks as a whole. The spec says why, under "The pinch". The list
  itself, the spring, the way fingers are followed and the Mac are as they were.
- **That evening, of Calm Pinch 6:** "Better, not there yet", then "There's a lag for
  when I want to go back and tap on the section ... Also overall it feels very, I don't
  know, it doesn't feel smooth for some reason." So Calm Pinch 7 changes the approach:
  a pinch starts one short motion that iOS runs by itself, and nothing follows the
  fingers. The page is never copied or measured for it, and a tap has the page in place
  before the finger lifts. The spec has the reasons and the evidence.
- **Not run:** the Playwright suite (updated, with five tests for the pinch),
  `check-vs-default.mjs`, the speed budgets, and any real device.
- **Dec 29, 8:23 PM, of Calm Pinch 7 on his iPhone: "Both feel right".** The pinch
  is settled. This branch is the next step.

# Handoff: Calm 1.5.2 (2026-12-28): iPad text, dark bands, fold-outs, Gists

Not released. PR #34 is a draft and waits for Raisul's yes to release.

- **iPad text:** 20px at the default system size (`[[font-size]]px * 20 / 17`),
  up from the Mac's 17.5px. The rule is `@media (min-device-width: 744px)`
  inside the iOS `@supports` block, so it holds in Split View and narrow panes
  and never matches an iPhone. Larger text makes articles longer, so the
  section marks appear on a few more of them on iPad.
- **Dark bands:** NetNewsWire paints black behind its bars and a theme can't
  draw there. The page stays charcoal and fades to black at both ends. Raisul
  picked this on 2026-12-28 over a pure black page.
- **Fold-outs** have one arrow on every device; **Gists** are drawn as code,
  with a link card when the script writes nothing.
- **Checked** in a Chromium browser through NetNewsWire's page and scripts
  with the iOS rules switched on: 26 checks. **Not run:** the Playwright suite
  (WebKit), `check-vs-default.mjs`, the speed budgets, and anything on a real
  iPhone, iPad or Mac. Run them before merging. Pictures use Charis SIL in
  place of Iowan Old Style, and the bars in the dark pictures are drawn in.
- **Test copy for a phone:** `CalmTest.nnwtheme` ("Calm Test"), the same files
  under their own name so it installs beside Calm. It's on the temporary branch
  `claude/calm-1-5-2-9anpgu`; delete that branch after the release.
- **Test feed:** `feed.xml` on the branch `calm-test-feed`, 11 made-up articles
  that show each change in 1.5.2, the next Calm and the pinch map. Raisul
  subscribes to it, so keep the branch, the address and each article's slug.
- **Older Gists:** ones from around 2014 sit on the page under a number that
  isn't in their address. `offerGistLinks()` checks the links under the code
  too. The branches cut before this fix still show a card above such a Gist.
- **GitHub Actions isn't running** on this repo: a run from Dec 11 is still
  queued. Until it does, merging won't publish the release. Check Settings,
  Actions, or publish the release by hand.
- **On release day:** set the date in the release notes' file name,
  `CHANGELOG.md` and `scripts/check-release-sync.mjs`, then run
  `node scripts/updates-json.mjs --write`, so the Update line gets its full
  two weeks. raisul.xyz/calm names 1.5.1 in its manual download and release
  notes links; change both.

## Earlier: Calm 1.5.1 (2026-11-29)

Start a fresh session here. Read `AGENTS.md` first: its rules bind every change.

## Where things are

- **Released:** Calm 1.5.0 (theme version 16) on 2026-11-28, from PR #31 squashed onto `main`. raisul.xyz/calm now offers 1.5.1.
- **Released:** Calm 1.5.1 (theme version 17) on 2026-11-29 from PR #32. The release page has `Calm.nnwtheme.zip`; raisul.xyz/calm links to v1.5.1; the install link works on the Mac and on Raisul's iPhone (both now run 1.5.1). The 1.5.0 release text was corrected for Space. Since 1.5.0 it adds:
  - the five fixes from the in-app check: small floated pictures keep their size (C19), srcset pictures open in the Mac viewer (M04), muted Rouge line numbers (M03), Ghost's `.kg-blockquote-alt` as a pull quote (C14), and the one-line code cap after the line (M02, confirmed in NetNewsWire on 2026-11-29);
  - italic block quotes in the text colour, with inner `<em>` upright (Raisul's ask on 2026-11-29, replacing his 2026-11-27 upright pick); social posts sent as a `<blockquote>` stay upright;
  - an easier footnote tap on touch screens: half a line above and below the number, no wider (WebKit touch tests only, not tried on a phone);
  - `scripts/check-vs-default.mjs`, run before each release.
- **Release notes:** `docs/releases/2026-11-29-calm-1.5.1.md` leads with 1.5.1's fixes, then lists everything new in 1.5, so the posts link to `/releases/latest`. Pictures are `assets/releases/1.5.1-*.jpg`.
- **Branch `calm-dynamic-type`:** the working branch the release was cut from; its tree matches the PR apart from the release bump.
- **Launch plan:** `docs/launch/2026-11-30-calm-1.5-launch-plan.md`. Posts go out Monday Nov 30 and every post is Raisul's to send. Next steps there: the Monday posts (Raisul sends them), then replies.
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
