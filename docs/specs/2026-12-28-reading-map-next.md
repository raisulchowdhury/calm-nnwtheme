# Reading map, next: the pinch

Not released. Raisul asked on 2026-12-28 for the dots to be more useful and
faster, to reach the iPhone, and to use pinch or another gesture. He was shown
several designs the same day and picked this pinch step by step (below). A new
rail for the Mac and iPad was built to match it. He saw it beside the released
one that evening and kept the released one: "First 3 row current better. Pinch
add." So the Mac and iPad keep the released rail, names and column exactly, and
the pinch is the one addition. He plans to release it with 1.5.2. None of that is
a yes to release.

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

1. The article fades as one piece and shrinks a little (to 95% by the time it's
   gone, halfway).
2. Then the title and the list fade in as one piece, already in their final layout,
   and shrink by as much until they're the size they stay. Both shrink towards the
   same point, the middle of the screen, so it reads as one step back.
3. The two never show at once, and no word changes its face, size or lines on the
   way. The heading you're at is only brighter than the others.
4. What's left is the title and the list, in the middle of the space between
   NetNewsWire's buttons. Where you were is dark, the rest is grey. No lines,
   numbers, icons or buttons.

**Why nothing travels.** Until copy 5 the heading you're at went from its place in the
article to its place in the list, word by word, from serif to sans, while a clearing
opened round it. Raisul liked the idea in a clip. On his iPhone it was "Still
buggy", "Both still stutter" and "Still stutters", also once every frame was
even. His recordings show what the eye took for a stutter: two lines sliding over
each other, a gap that snapped shut, digits changing shape. Don't bring it back.

It's also far less to draw: two layers, both ready before anything moves, instead of
one for every row, every word and the clearing. Spreading first fades the list under
your fingers and then brings the article in.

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

**One spring does all the moving** (Raisul, 2026-12-28: "Seems sluggish", "Would
prefer some springy maybe"). His recording showed why: the first third of the way
went by in one frame, then the last of it crept for up to 0.8 seconds, because it
waited for fingers that had no room left. Now:

- The page keeps up with the fingers through a tight spring, so touches that
  arrive late are caught up with over a few frames instead of in one.
- Past halfway it goes the rest of the way by itself, fingers down or not. Spread
  them again without lifting and it comes back.
- That spring keeps the speed it had, goes a few points past the end and comes
  back once: about a third of a second (`RESPONSE` 0.4, `DAMPING` 0.66). A tap
  uses the same one. Raisul compared it with a livelier one (0.52) and kept it.
- A new pinch can take over at any moment, also on the way to a heading.

A little slack keeps the page still when fingers tremble. Pinching past the end
changes nothing. The list is laid out as the fingers land, so the first move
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
- *It loses a frame when a motion is handed over.* The rest of the way used to go to
  the browser as ready-made animations once the spring took over. His recording of
  Dec 29 shows one frozen frame at each hand-over and a leap after it, and the page
  on time in every other frame. So one script draws all of it, fingers or not, and
  only layers that are already drawn get moved.
- *A copy lies exactly where the page has it*, to the last picture. A block's first
  things often have their space above taken over by the block (a figure in a
  newsletter's boxes, a quote, a list). A copy stood on its own and put that space
  back, so pictures dropped about 30 points as a pinch began and rose again after it
  ended. The copy leaves it out now (`flushWithTop`).
- *A pinch opens the list or does nothing.* Page zoom is off in every article on a
  touch screen, not only in those with a list: without one, the page shrank into a
  box on black and sprang back. The cost is that words can't be zoomed. NetNewsWire's
  text size still works, and pictures open on a tap.
- *It's called there within a tenth of a point*, so nothing pops at either end.
- *Fingers can't rest on an empty screen.* The spring takes over at halfway, which is
  exactly where one piece is gone and the other begins.
- *Hiding a long article draws it all again*, at the start and at the end. It's
  covered now, by a layer with the page's own background (`.calmGround`), and never
  touched. The copy is cut off a tenth of a screen past each edge, however long the article.
- *It cuts off anything fixed to the screen* where NetNewsWire's top buttons begin,
  while the article itself goes on behind them. So the cover and the list are placed
  on the page (`position: absolute` at the place it's scrolled to), and the cover
  goes on 200 points up. Found on Raisul's iPhone, Dec 29.
- *Fingers that land on the list have nothing to wait for.* The copies, and every
  place on the way, stay as they were drawn while the list is open, unseen. Pinching
  out used to measure and copy the page again just as the fingers began to move. A
  long list, a turned phone or a heading you choose still does that first.
- *NetNewsWire's page sits a point to the side* of anything fixed to the screen
  (`contentInset.left` is -1), so the copies jumped sideways by a point as they came
  and went. The offset is measured and taken out.

A third finger or a palm no longer ends a pinch. A row lights up after 50 ms, so
the first finger of a pinch doesn't flash one. From halfway back, one finger can
already scroll the article.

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
- This motion hasn't run on an iPhone, iPad or Mac, or in WebKit. Whether
  the fixed zoom really holds inside NetNewsWire is the first thing to see there.
- The Playwright suite is updated, with five tests for the pinch, but hasn't run.
- `map-test/` and `scripts/map-test.mjs` go before a release.
