# Reading map, next: the pinch, and a rail that matches it

Not released. Raisul asked on 2026-12-28 for the dots to be more useful and
faster, to reach the iPhone, and to use pinch or another gesture. He was shown
three phone maps the same day and picked **Fold**, then asked to elevate the
pinch and to align the rail with it. He plans to release them with 1.5.2. None
of that is a yes to release.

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
  gave it section names.
- **Nothing persists.** The web view's store is thrown away, so "where you've
  been" lasts only while the article is open.

## The pinch

The first Fold faded the text and let the headings float over it to a list.
It looked broken halfway and ended as a plain list. Now nothing flies in:

1. Each line of text turns into a thin grey line where it stood.
2. Those lines close up between their headings. Headings stay in order and never
   cross or overlap.
3. What's left is the rail's own mark.

It follows the fingers both ways: the same distance apart always draws the same
picture. What's under the fingers holds still. When they lift, a spring with no
bounce finishes in about a third of a second. The article is measured once as
the fingers land, then only scaled and faded, so its scroll height and
NetNewsWire's saved place are untouched. Touch listeners are passive. Nothing
runs while you read. Reduced Motion gets a short fade.

Ideas taken, not looks:

- LiquidText's pinch: what you fold away stays as a thin band, sized by how much
  is hidden.
- Elision based text zooming (Davis, UBC): anchor on the thing under the
  pointer, hide in small steps.
- Paperfold: words that survive the zoom move; nothing is swapped, and it can
  stop halfway or go back.
- Apple, Designing Fluid Interfaces (WWDC18): redirect at any moment, no bounce
  the finger didn't give it.
- Bringhurst and John D. Berry on contents pages: keep a number close to its
  title, no dot leaders.

## Three versions

| | Ends as | Because readers |
| --- | --- | --- |
| **Fold** | headings, each with one mark as long as its section | step back to choose the next section, and don't want to lose their place |
| **Whole page** | the article as a small page, dark where the screen is, names beside it; slide to any spot | remember where on the page something was |
| **First lines** | every paragraph's first line under its heading | skim first lines before they commit |

An article without headings is listed by the first words of a paragraph every
so often. They are the writer's words, so Calm still never invents a section.

Not picked earlier, and taken out (code in 8b7c3f2): **Marks**, dashes beside
the scroll bar; **Thumb**, a bar on the way back up.

## The rail (Mac and iPad): the same map

Same on both: a mark as long as its section; faint behind you, dark where you
are, grey ahead; your own mark split into read and left; names in the article's
own face; one number, the time left, beside your section; the same section and
time at every scroll position; the same way back after a jump; the same curve
and time.

Different on purpose:

- A pointer can ask, so the name under it adds that section's length. A finger
  covers what it asks about.
- Rail names are regular weight at a small size, bold only where you are. The
  fold's names are the headings themselves.
- The rail never covers the text on a Mac with room in the margin. In a narrow
  window, or on an iPad, the names open in a panel over it.
- When the margin can't hold a name and the time, the name wins.

Dropped: marks for figures (noise), a "visited" state (it can't be remembered),
spacing by length (short sections became impossible to hit).

## Not done

- Nothing has run on an iPhone, iPad or Mac, or in WebKit.
- The Playwright suite is updated, with four tests for the pinch, but hasn't run.
- `map-test/` and `scripts/map-test.mjs` go before a release.
