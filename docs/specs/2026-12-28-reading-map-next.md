# Reading map, next: the pinch, and a rail that matches it

Not released. Raisul asked on 2026-12-28 for the dots to be more useful and
faster, to reach the iPhone, and to use pinch or another gesture. He was shown
several designs the same day and picked this one step by step (below). He also
asked to align the rail with it. He plans to release them with 1.5.2. None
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

1. The page shrinks with your fingers from the first touch. Every gap closes by
   the same share at the same time, so the page keeps its shape while it gets
   smaller, then eases into the size of the list.
2. The article's words fade, each held between its two headings, so nothing runs
   over anything. The far paragraphs go first and the one you're on goes last.
   Headings stay in order and never cross.
3. On the way each heading changes from the article's serif to the list's sans.
   Every word is drawn at one place, width and baseline in both faces, so it
   changes where it stands instead of showing double.
4. What's left is the title and the list, in the middle of the space between
   NetNewsWire's buttons. Where you were is dark, the rest is grey. No lines,
   numbers, icons or buttons.

**Clear of NetNewsWire's buttons.** On an iPhone the article runs under the
floating buttons to the bottom of the screen, and the page is told nothing about
them (`safe-area-inset-bottom` is 0). Their top edge is 76 points up, so on touch
screens nothing rests lower than 96 points up. Found on Raisul's iPhone, Dec 29.
A list too long for the screen scrolls, and fades out before the buttons.

**One heading is always marked.** Above the first heading, that's the one you're
about to reach. Before, only the title was marked there, and it always is light,
so nothing showed.

Tap a heading, or spread two fingers over it, to open the article there. Tap the
empty page to go back to the exact line you left.

**Close rows that are hard to mis-tap.** Rows are about 34 points apart, less
than Apple's 44, so the finger is followed instead of the first touch. The
heading under it lights up, sliding moves the light to another, and lifting opens
the lit one. Sliding off the list opens nothing, and neither does a flick. On a
list that scrolls, the light waits 90 ms so a scroll doesn't flash. VoiceOver,
the keyboard and a mouse still use plain clicks.

It follows the fingers both ways: the same distance apart always draws the same
picture. When they lift, a spring with no bounce finishes it, a little slower
after a tap, because the eye has to follow it alone. In the last moment of the way
back in, a new touch finishes it at once and scrolls the page. The article is measured once as the fingers land and never laid out
again, so its scroll height and NetNewsWire's saved place are untouched. Touch
listeners are passive. Nothing runs while you read. Reduced Motion gets a short
fade.

An article without headings is listed by the first words of a paragraph every
so often. They are the writer's words, so Calm still never invents a section.
VoiceOver hears the name, how long each section takes, and where you are.

### How it was chosen (2026-12-28, Raisul's words)

- Headings floating over the text to a list, then text turning into thin lines:
  "But still not great", "the folded screen doesn't feel crafted at all".
- Paper folding like a letter, and sections sliding together like cards: "None of
  the new ones are minimal or calm". The lesson was that every round had added
  things. This one only takes away.
- Text fading while the headings close up: "This is good. I still don't like the
  screen after pinch".
- The end screen: a title page, with everything low ("Like 3 more than others"),
  then "A. Serif title, sans list".
- The grey is Calm's own muted colour, darker than in the picture he picked, so
  it can be read.
- On his iPhone, Dec 29: "The end screen feels off", then "Can they be vertically
  middle aligned? Also too much gap between sub headers. Think through the
  animations better". So: the middle, rows 34 apart instead of 44, and new motion.
  Of the still and the clip: "Yes, build it".

Earlier phone maps, taken out (code in 8b7c3f2): dashes beside the scroll bar,
and a bar on the way back up.

## The rail (Mac and iPad): the same map

Same on both: a mark as long as its section; faint behind you, dark where you
are, grey ahead; your own mark split into read and left; names in the article's
own face; one number, the time left, beside your section; the same section as
the pinch at every scroll position; the same way back after a jump; the same curve
and time.

Different on purpose:

- A pointer can ask, so the name under it adds that section's length. A finger
  covers what it asks about.
- Rail names are still in the serif. The pinch's list is in the sans.
- The rail never covers the text on a Mac with room in the margin. In a narrow
  window, or on an iPad, the names open in a panel over it.
- When the margin can't hold a name and the time, the name wins.

Dropped: marks for figures (noise), a "visited" state (it can't be remembered),
spacing by length (short sections became impossible to hit).

## Not done

- Nothing has run on an iPhone, iPad or Mac, or in WebKit.
- The Playwright suite is updated, with four tests for the pinch, but hasn't run.
- `map-test/` and `scripts/map-test.mjs` go before a release.
