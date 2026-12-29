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
  size, so the page only bounces, and that bounce has to be turned off (below).
  NetNewsWire adds nothing to it, and WebKit keeps sending touches to the page. In Safari the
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

1. The page moves as one sheet, shrinking a little, until its title is where the
   list has it. If the title is off the screen, your own heading does that; if
   neither can be seen, nothing has to travel.
2. The words fade, and a clearing with a soft edge opens in them, outward from
   that name. The list is already at its own size and in its own place, and each
   row fades in once the clearing has passed it. So nothing changes places with
   anything, nothing runs over anything, and the list never gets smaller than it
   ends.
3. Only the name you're at goes from the article's serif to the list's sans.
   Every word of it is drawn at one place, width and baseline in both faces.
4. What's left is the title and the list, in the middle of the space between
   NetNewsWire's buttons. Where you were is dark, the rest is grey. No lines,
   numbers, icons or buttons.

**iOS must not zoom the page as well.** An iPhone answers every pinch by zooming
the page out past its smallest size, and springs back when you let go. That ran
on top of Calm's own motion and made it shrink, swell and jump. It can't be seen
in a desktop browser; Raisul's recording of Dec 29 shows it. The page now asks for
scrolling only (`touch-action: pan-x pan-y`) when an article can be folded. The
price: no two-finger zoom into the words of those articles. iOS offers no way to
allow one direction only. Pictures still open in NetNewsWire's own viewer.

**Fingers.** The page keeps up with them, a frame or so behind, and never takes
less than about a fifth of a second for the whole way, because a quick pinch would
be five pictures and look like a jump. Two hundredths of slack, about two points,
keeps the page still when fingers tremble. Pinching past the end changes nothing.

**Clear of NetNewsWire's buttons.** On an iPhone the article runs under the
floating buttons to the bottom of the screen, and the page is told nothing about
them (`safe-area-inset-bottom` is 0). Their top edge is 76 points up, so on touch
screens nothing rests lower than 96 points up. Found on Raisul's iPhone, Dec 29.
A list too long for the screen scrolls, and fades out before the buttons.

**One heading is always marked.** Above the first heading, that's the one you're
about to reach. Before, only the title was marked there, and it always is light,
so nothing showed.

Tap a heading to open the article there. Spread your fingers, or tap the empty
page, to go back to the exact line you left. Spreading never chooses a heading:
the rows are too close together for two fingers.

**Close rows that are hard to mis-tap.** Rows are about 34 points apart, less
than Apple's 44, so the finger is followed instead of the first touch. The
heading under it lights up, sliding moves the light to another, and lifting opens
the lit one. Sliding off the list opens nothing, and neither does a flick. On a
list that scrolls, the light waits 90 ms so a scroll doesn't flash. VoiceOver,
the keyboard and a mouse still use plain clicks.

It follows the fingers both ways. When they lift, a spring with no bounce finishes it, a little slower
after a tap, because the eye has to follow it alone. In the last moment of the way
back in, a new touch finishes it at once and scrolls the page. The article is measured once as the fingers land and never laid out
again, so its scroll height and NetNewsWire's saved place are untouched. Touch
listeners are passive. Nothing runs while you read. Reduced Motion gets a short
fade.

An article without headings is listed by the first words of a paragraph every
so often. They are the writer's words, so Calm still never invents a section.
VoiceOver hears the name, how long each section takes, and where you are.

Many newsletters set their section names as short bold paragraphs, with no heading
tags. When an article has fewer than three real headings, those lines count: a
paragraph that is all bold, up to 64 letters, not ending like a sentence, and not
in a list, quote or caption. The rail uses them too.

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
- On his iPhone again, with a recording: "Not smooth at all". So: one movement
  instead of several, and iOS's own zoom turned off. Of a new clip, with fast,
  slow, stopped and reversed pinches: "Yes, build it".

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

- This motion hasn't run on an iPhone, iPad or Mac, or in WebKit. Whether
  `touch-action` really stops iOS's zoom inside NetNewsWire is the first thing to
  see there.
- The Playwright suite is updated, with four tests for the pinch, but hasn't run.
- `map-test/` and `scripts/map-test.mjs` go before a release.
