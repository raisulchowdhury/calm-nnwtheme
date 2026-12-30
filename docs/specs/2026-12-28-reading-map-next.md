# Reading map, next: the pinch

In Calm 1.5.2. Raisul asked on 2026-12-28 for the dots to be more useful and
faster, to reach the iPhone, and to use pinch or another gesture. He was shown
several designs the same day and picked this pinch step by step (below). A new
rail for the Mac and iPad was built to match it. He saw it beside the released
one that evening and kept the released one: "First 3 row current better. Pinch
add." So the Mac and iPad keep the released rail, names and column exactly, and
the pinch is the one addition.

## What was true before

- **Cost while scrolling.** Every frame rewrote every mark and read the layout
  twice to place a label nobody could see. In a desktop Chromium that was about
  0.10 to 0.20 ms a frame. Nobody feels that, so it stays as it is.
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

1. Three layers: the page, a cover in the page's own colour, and the list. The cover
   fades in over the page and the list fades in on the cover. Going back is the same
   in reverse.
2. The list comes from 5% larger and settles with the light spring, round the middle
   of the screen. The article itself never moves, and nothing copies it.
3. They pass each other while both are faint, so the screen is never empty. No word
   changes its face, size or lines. The heading you're at is only brighter.
4. What's left is the title and the list, in the middle of the space between
   NetNewsWire's buttons. Where you were is dark, the rest is grey. No lines,
   numbers, icons or buttons.

**Why nothing travels.** Until copy 5 the heading you're at went from its place in the
article to its place in the list, word by word, from serif to sans, while a clearing
opened round it. Raisul liked the idea in a clip. On his iPhone it was "Still
buggy", "Both still stutter" and "Still stutters", also once every frame was
even. His recordings show what the eye took for a stutter: two lines sliding over
each other, a gap that snapped shut, digits changing shape. Don't bring it back.

**A pinch starts it and doesn't drive it.** Raisul, of Calm Pinch 6: "overall ... it
doesn't feel smooth for some reason". Every copy until then followed the fingers,
and each felt rough on his iPhone after passing on a desktop. A page can't do that well inside NetNewsWire: WebKit keeps
scripts near 60 updates a second (`PreferPageRenderingUpdatesNear60FPSEnabled`),
fingers reach the page a step or two late, and one busy moment is a visible hitch. So
once two fingers have come 10% closer, one motion is handed over whole, as ready-made
keys, and iOS runs it without the page. There's no hand-over halfway, which is what
froze a frame in copies 3 and 4. Turn round by 10% and it turns round from where it is.

**A tap is answered at once.** "There's a lag for when I want to go back and tap on the
section." In his recording 0.2 seconds pass between the row lighting up and the first
movement: the page was moved, measured and copied in between. Now the page goes to that
heading, under the cover, while the finger is still down (50 ms after it lands), and
lifting only starts the motion. Slide off and the page goes back, unseen.

**iOS must not zoom the page as well.** An iPhone answers every pinch by zooming
the page out past its smallest size, and springs back when you let go. That ran
on top of Calm's own motion and made it shrink, swell and jump. It can't be seen
in a desktop browser; Raisul's recording of Dec 29 shows it. The page now asks for
scrolling only (`touch-action: pan-x pan-y`) when an article can be folded. The
price: no two-finger zoom into the words of those articles. iOS offers no way to
allow one direction only. Pictures still open in NetNewsWire's own viewer.

That wasn't enough: in his second recording one pinch still shrank the whole page.
It came while the page was gliding, and WebKit has a rule for touches that land
then (`isInterruptingMomentumScrollingWithEvent`), so the page most likely never
heard of them. So the smallest and largest zoom are now both 1 as well, in the
same articles. The page glided because two fingers on the list had scrolled it
from behind, so the list now keeps its touches to itself.

**One spring** (Raisul, 2026-12-28: "Seems sluggish", "Would prefer some springy
maybe"): there in about 0.2 seconds, a little past, back once (`RESPONSE` 0.4,
`DAMPING` 0.66). He compared it with a livelier one (0.52) and kept it. A tap uses the
same one. A new pinch can take over at any moment, with the speed it had.

The list is laid out and drawn as two fingers land, too faint to see, so the start
doesn't wait for it.

**What an iPhone does that a desktop browser doesn't** (Raisul, 2026-12-29: "I
have to wait until i can pinch back again", "the animation stutters"). Both come
from WebKit's source, not from a test on a phone:

- *It ignores fingers while the page glides.* Touches that land during a glide are
  never sent to the page. Two fingers used to scroll the article as they pinched,
  and it glided on behind the list, so the next pinch was lost until it stopped.
  Now two fingers are only ever a pinch in articles that fold (one finger is never
  held up), and if the page still moves behind the list it's put back at once,
  which also ends the glide. A pinch right after an ordinary flick is still lost
  until the page slows down; a theme can't change that.
- *It loses a frame when a motion changes hands.* Fingers first and a ready-made
  animation after them froze one frame at each change (his recording of Dec 29). The
  motion is ready-made from its first frame to its last now.
- *A pinch opens the list or does nothing.* Page zoom is off in every article on a
  touch screen, not only in those with a list: without one, the page shrank into a
  box on black and sprang back. The cost is that words can't be zoomed. NetNewsWire's
  text size still works, and pictures open on a tap.
- *Hiding a long article draws it all again*, at the start and at the end. It's
  covered now, by a layer with the page's own background (`.calmGround`), and never
  touched.
- *It cuts off anything fixed to the screen* where NetNewsWire's top buttons begin,
  while the article itself goes on behind them. So the cover and the list are placed
  on the page (`position: absolute` at the place it's scrolled to), and the cover
  goes on 200 points up. Found on Raisul's iPhone, Dec 29.

A third finger or a palm no longer ends a pinch. A row lights up after 50 ms, so
the first finger of a pinch doesn't flash one. Soon after it starts
back, one finger can already scroll the article.

**Clear of NetNewsWire's buttons.** On an iPhone the article runs under the
floating buttons to the bottom of the screen, and the page is told nothing about
them (`safe-area-inset-bottom` is 0). Their top edge is 76 points up, so on touch
screens nothing rests lower than 96 points up. Found on Raisul's iPhone, Dec 29.
A list too long for the screen scrolls, and fades out before the buttons.

**One heading is always marked.** Above the first heading, that's the one you're
about to reach. Before, only the title was marked there, and it always is light,
so nothing showed. Names are one step heavier than plain text (500) and yours is
one more (600): "Maybe add some slight weight to the sans?"

Tap a heading to open the article there. Spread your fingers, or tap the empty
page, to go back to the exact line you left. Spreading never chooses a heading:
the rows are too close together for two fingers.

**Close rows that are hard to mis-tap.** Rows are about 34 points apart, less
than Apple's 44, so the finger is followed instead of the first touch. The
heading under it lights up, sliding moves the light to another, and lifting opens
the lit one. Sliding off the list opens nothing, and neither does a flick. On a
list that scrolls, the light waits 90 ms so a scroll doesn't flash. VoiceOver,
the keyboard and a mouse still use plain clicks.

On the way back in, one finger that moves finishes it at once and scrolls the page. The article is measured once as the fingers land and never laid out
again, so its scroll height and NetNewsWire's saved place are untouched. The
article never holds up one finger; two are kept for the pinch. Nothing
runs while you read. Reduced Motion gets a short fade.

**No border round a heading you open** ("Don't like the blue border"). The script
moves VoiceOver to the heading, and iOS draws a focus border round that. It's kept
only for a keyboard, on things you can press.

An article without headings is listed by the first words of a paragraph every
so often. They are the writer's words, so Calm still never invents a section.
VoiceOver hears the name, how long each section takes, and where you are.

Many newsletters set their section names as short bold paragraphs, with no heading
tags. When an article has fewer than three real headings, those lines count: a
paragraph that is all bold, up to 64 letters, not ending like a sentence, and not
in a list, quote or caption. The rail goes by real headings only, as before. A
line with no letters or numbers, like "***", is a divider and isn't listed.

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
- On his iPhone, that evening: "Better, but not there", "Don't like the blue
  border", "Seems sluggish", "Would prefer some springy maybe", "Maybe add some
  slight weight to the sans?". So: the spring above, and the rest of this version.

Earlier phone maps, taken out (code in 8b7c3f2): dashes beside the scroll bar,
and a bar on the way back up.

## On the Mac and iPad

- **The page looks as the released Calm does.** `checks.html` draws both and
  compares every box, colour and font in the title, the text and the rail: at
  rest, with the pointer on the marks, and after a click, at five text sizes and
  from 700 to 1600 points wide. Only the byline's words may differ, by about a
  point, because of 1.5.2's fix for stray dots.
- **The Mac's way in is the trackpad pinch.** The reading time has no icon there or
  beside an iPad's rail: the rail already names the sections. A phone, and an iPad
  pane too narrow for the rail, keep the icon.
- **Dropped after he saw them on a Mac:** marks as long as their sections, every
  name beside the marks, a panel of names in a narrow window, the time left, a way
  back after a jump, and a 75-letter column. The code is in 0410677.

## Not done

- The trackpad pinch hasn't run on a real Mac. The checks send the events WebKit
  sends (`gesturestart`, `gesturechange`), in a desktop Chromium.
- Raisul tried it on Dec 29 and 30, on his iPhone at least: "Both feel right", then
  "It feels ready". Nobody has said how it does on an iPad or a Mac.
- The Playwright suite has five tests for the pinch. They pass in a desktop Chromium
  through a stand-in; Playwright itself, in WebKit, hasn't run.
- `map-test/` and `scripts/map-test.mjs`, which made the test copies and checks, are
  in the history of PR #36 at 91014d3.
