# Reading map, next: Fold, Marks, Thumb, and a fuller rail

Prototype, not approved for release. Raisul asked on 2026-12-28 for the dots
to be more useful and faster, to reach the iPhone, and to use pinch or another
gesture. One phone map stays; the other two go before a release.

## What was true before

- **Cost while scrolling.** Every frame rewrote every mark and read the layout
  twice to place a label nobody could see. In a desktop Chromium that was about
  0.10 to 0.20 ms a frame. It now does nothing until the section changes:
  0.01 to 0.02 ms, and no layout reads. Nobody will feel this on its own.
- **Meaning.** Equal dashes said which section you were in, not how long the
  sections are. Only the current name showed. Past eight sections, some had no
  mark. An article without headings showed no words at all.

## Which gestures are free in NetNewsWire

From its source (27ea384) and WebKit's, both read on 2026-12-28:

- **Pinching in at normal size: free.** The page's smallest zoom is its normal
  size, so the page only bounces. NetNewsWire adds nothing to it, and WebKit
  keeps sending touches to the page while its own pinch runs. In Safari the
  same pinch opens the tabs, so it already means "step back", and it can't be
  tried in Safari.
- **Mac trackpad pinch: free.** NetNewsWire leaves web view zoom off, and WebKit
  then hands the gesture to the page (`magnifyWithEvent:`).
- **Taken:** spreading fingers (zoom), sideways swipes (next article, back),
  long press (link menus, selection, and NetNewsWire's menu in full screen),
  image taps (its viewer).
- **Holding and dragging the iPhone's scroll bar** is a system feature. Marks
  gives it section names.
- **Nothing persists.** The web view's store is thrown away, so "where you've
  been" lasts only while the article is open.

## The three phone maps

- **Fold (the pick).** Pinch in; the text fades and the headings close up into
  an outline, with your place and what's left there. Tap or spread to open. The
  reading time opens it too. It covers the article and never folds it, so the
  scroll height, NetNewsWire's saved place and rotation are untouched. Its touch
  listeners are passive and can't block anything. It does no work while you read.
- **Marks.** Dashes beside the scroll bar while scrolling; names when moving
  fast. Nothing to touch. You can see where you are but can't pick a section.
- **Thumb.** A bar on the way back up. Press, slide, lift. One-handed, but it
  adds a floating control to the page.

An article without headings is listed by the first words of a paragraph every
so often. They are the writer's words, so Calm still never invents a section.

## The rail (Mac and iPad)

Kept: dash length for section length, every name on approach, sections behind
you fainter, minutes on the name under the pointer, a mark for up to 16
sections, a way back after a jump, names beside the finger on iPad.

Dropped: marks for figures (noise), a "visited" state (it can't be remembered),
spacing by length (short sections became impossible to hit).

## Not done

- Nothing has run on an iPhone, iPad or Mac, or in WebKit.
- The Playwright suite still tests the old single label and wasn't updated.
- `map-test/`, `scripts/map-test.mjs`, two of the three maps and `mapIs()` go
  before a release.
