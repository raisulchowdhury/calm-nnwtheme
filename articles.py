# Text written for this feed. People and places in it are made up.
SHORT = "<p>One short paragraph, and nothing after it. In dark mode, look at the top and the bottom of the screen. The page should fade into the black behind the bars, with no hard edge.</p>"

IPAD = """<p>On an iPad, this text should be easier to read than in your old Calm. Switch between Calm and Calm Test in Settings, Articles, Theme to compare the two. On iPhone and Mac the body text should be the same size as before.</p>
<h2>The kitchen table</h2>
<p>Our kitchen table came with the house. The last owners said it was too heavy to move, and after a morning of trying we agreed with them. It has a burn the shape of an iron at one end and a long scratch that nobody has ever explained.</p>
<p>We planned to replace it in the first year. Then we started doing everything on it. Bills, bread, a school project about volcanoes. By the second winter the burn had a name, and guests were told about it before they were offered a chair.</p>
<blockquote><p>You don't choose a table. You sit at one until it's yours.</p></blockquote>
<p>I think about that when I'm tempted to start something over because of one bad mark on it. The mark is often the part people remember.</p>"""

FOLDS = """<p>Each box below should have a small arrow that points down when the box is open. Tap the title, not only the arrow.</p>
<details><summary>A plain title</summary><p>The arrow should have turned as this opened. Tap the title again to close it.</p></details>
<details><summary>A title with <em>italic</em>, <b>bold</b> and <code>code</code> words in it</summary><p>The words in the title should run on in one line of text, with normal spaces. In your old Calm on iPhone they broke into columns.</p></details>
<details><summary>A long title that has to wrap, because it goes on for a good while longer than a title really should</summary><p>The arrow should sit beside the first line, and the second line should start under the first word.</p></details>
<details><summary><h3>A heading used as the title</h3></summary><p>GitHub pages often do this. It should look like the other titles, right beside its arrow.</p></details>
<details open><summary>A box that starts open</summary><p>Its arrow should already point down.</p><ul><li>A list inside it</li><li>With a second item</li></ul></details>
<p>This line after the boxes should move down as they open and come back up as they close.</p>"""

GIST = """<p>The code below comes from GitHub. It should show in one gray box, in a code font, with the inner lines indented. In your old Calm it was a table of ordinary text with the indents lost.</p>
<script src="https://gist.github.com/octocat/6cad326836d38bd3a7ae.js"></script>
<p>The file name under the box should be small and gray, like a caption. The code is a public example from GitHub's own demo account.</p>
<p>If you see a link card instead, the code couldn't load. If you see nothing at all, your sync service took it out before NetNewsWire got it.</p>"""

NOGIST = """<p>This article asks GitHub for a piece of code that doesn't exist, as if its author had deleted it. You should see a card here that says it's code on GitHub Gist. Your old Calm showed nothing.</p>
<script src="https://gist.github.com/calm-test-feed/00000000000000000000000000000000.js?file=bird_count.py"></script>
<p>The card's link leads to a "not found" page. That's expected, since the code was never there.</p>"""

QUOTES = """<p>The feed sends this title with straight typewriter marks. In the next Calm they should be curly, with the opening and closing marks facing the right way. In Calm 1.5.2 they stay straight.</p>
<p>She said it to the printer, who had asked for a headline and been handed a paragraph. He set it anyway. It ran across the top of the page in the largest type he owned, and people cut it out and kept it.</p>"""

POEM = """<p>In the next Calm, the poem below should be in the article's own font, with its lines and indents kept. In Calm 1.5.2 it sits in a gray code box.</p>
<pre class="wp-block-verse">The kettle knows the hour,
    the window knows the rain,
and someone on the stair below
    is coming up again.

I put a second cup out,
    I turn the lamp down low.
The door has not been locked for years.
    The kettle told me so.</pre>
<p>The code below should still be a gray box, because it isn't a poem.</p>
<pre class="wp-block-code"><code>for cup in cups:
    pour(cup)</code></pre>"""

REPEAT_T = "Next Calm, repeated title: this line should show once"
REPEAT = "<h1>" + REPEAT_T + """</h1>
<p>The feed sends the title twice, once as the title and once as the article's first line. The next Calm should show it once. Calm 1.5.2 shows both.</p>
<h2>A heading that stays</h2>
<p>Headings that say something else, like the one above, should always show.</p>"""

BYLINE = """<p>This article has a long byline, and it's long enough to show a reading time. On iPhone the byline should wrap onto a second line without a stray dot at the start of it. On a Mac, the next Calm should keep about 75 letters on a line at every text size.</p>
<p>The rest is a story to give it some length.</p>
<p>The ferry to the island ran twice a day in winter, and the second one ran only if the captain felt like it. Her name was Oona Farrell. She kept no timetable on the dock. If you asked her when the boat would leave she looked at the water for a while, and then she looked at you, and then she told you a time that turned out to be right.</p>
<p>I moved there in October to finish a book. I had told everyone it was nearly done. What I had was a box of index cards, some of which contradicted each other, and a first sentence I had written so many times that it no longer seemed to be in English.</p>
<p>The house was at the end of a lane with grass down the middle. It had a stove, a bed, a radio that got one station, and a view of the dock. I set the desk against the window so that I could see the boat come in. I told myself it would mark the day into two halves. In practice it gave me something to wait for, which is not the same thing as a schedule, though it can look like one from the outside.</p>
<p>For the first few weeks I worked badly. I would write a page and take it down to the shop, where I pretended to need milk, and by the time I had walked back I could see what was wrong with it. The woman in the shop began putting milk aside for me. I had to start drinking it.</p>
<p>In November the wind changed and the second boat stopped. Nobody announced it. People simply bought more at the shop in the mornings, and the lights along the lane went on earlier, and one evening I noticed that I had not looked up from the desk since lunch. There had been nothing to look up for.</p>
<p>I went down to ask Oona whether the second boat would run again before spring. She was painting the inside of the wheelhouse a pale green that she said was the only color that stayed cheerful in bad light. She asked me why I wanted to know. I said I liked to see it come in. She said that was a good reason, and that she would think about it.</p>
<p>What I learned on the island is hard to put in a way that doesn't sound like advice. I had gone there to get away from interruptions, and I found that I had been bringing them with me. The boat was the last one I had. When it went, I sat in front of the same box of cards, and for the first time I read them in order, as if somebody else had written them.</p>
<p>They were better than I remembered. They were also about something different from the book I had been describing to people. The person who had written them was interested in how a small place decides things without ever holding a meeting. I had been telling everyone it was a book about the sea.</p>
<p>So I started again, with the cards laid out on the floor in the order they had been written. I kept the stove going and wrote until the radio station signed off for the night, which it did with a piece of piano music and a man saying the name of the island very slowly. Then I would bank the fire and go to bed, and in the morning the cards would still be there.</p>
<p>By Christmas I had seventy pages. I took them to the shop in a paper bag, because I had nobody else to show them to. The woman there read the first page standing up, and then she pulled the stool over and read the next ten sitting down. She said I had the lane wrong. It bent left before the church, not after. I went out and looked, and she was right.</p>
<p>In January, on a still gray afternoon, I heard an engine. I got up from the desk without deciding to. The second boat was coming around the point with its new green wheelhouse, carrying no passengers and nothing on the deck that I could see. It tied up, waited about ten minutes, and went back out.</p>
<p>I asked Oona about it later. She said the engine needed running now and then or it seized. She said that any day would have done.</p>
<p>The book came out two years later. It has a boat on the cover, which I argued against and lost. People tell me they like how calm it is. I say that it was written in a place with one shop, one radio station and one boat, and that the boat mostly didn't come. Then they ask me for the name of the island, and I look at them for a while before I tell them.</p>"""

MAP = """<p>Pinch in on this article in the pinch test theme. It should close up into its headings, with your place marked, and a tap on a heading should take you there. Some sections are long and some are a line or two, so the lengths should differ on the map. Also scroll, zoom in and swipe between articles, to check that those still feel normal.</p>
<h2>How the tool library started</h2>
<p>The tool library on Marrow Street began with a drill. Seven houses in a row each owned one, and when somebody added it up, all seven drills together had been used for about an hour that year. The man who did the adding was called Bertrand Osei. He wrote the number on a card and put it in the window of the empty shop on the corner.</p>
<p>Nobody quite remembers who brought the first drill in. By the end of the week there were four of them on the floor of the shop, along with a stepladder, a sander with no plug, and a machine for stripping wallpaper that had been borrowed so often that its real owner was a matter of opinion.</p>
<h2>The first rule</h2>
<p>Bring it back clean.</p>
<h2>What people borrowed</h2>
<p>Bertrand kept a notebook. In the first three months the most borrowed thing was the stepladder, by a long way. After that came the drills, a spirit level and a pair of bolt cutters that he asked no questions about. The sander went out once, came back with a plug, and was never idle again.</p>
<p>Some things never left. A tile cutter sat by the door for a year. A set of chisels in a velvet case was admired by everyone and used by no one, because it seemed too good for the kind of work people had in mind. Bertrand moved it closer to the counter. Then he took it out of the velvet. The next week it was gone, and it came back with a small wooden boat.</p>
<p>He learned to watch for that. If a tool sat still, the trouble was often the way it was offered. A pipe wrench on a shelf was a pipe wrench. A pipe wrench with a tag that said "stops a dripping tap in ten minutes" was out the same afternoon.</p>
<h3>The tags</h3>
<p>Every tag said what the tool was for in words a tired person could follow. No sizes, no brand names. If a tool needed a warning, the warning came first. One of them read, in full, "This will jump. Hold on."</p>
<h3>The missing saw</h3>
<p>In all that time only one thing was ever lost, a small curved saw. Its hook stayed empty on the wall with its tag still hanging there. Two years later it came through the letterbox, wrapped in newspaper, sharpened.</p>
<h2>Saturday mornings</h2>
<p>It turned out that people didn't only lack tools. They lacked somebody to stand next to them while they used one. So on Saturday mornings the shop put two benches outside, and anyone who knew how to do something stood behind one, and anyone who didn't stood in front.</p>
<p>A retired seamstress taught zips. A girl of fifteen taught bicycle brakes, and was so clear about it that a bus company sent somebody down to listen. Bertrand himself taught nothing. He made the tea, and he introduced people to each other, and he said that was the only trade he had ever really had.</p>
<p>The mornings had no program. If nobody came to learn, the teachers taught one another. The seamstress can now bleed a brake. The girl has a coat with a lining that she put in herself, and she will show it to you whether or not you ask.</p>
<p>What people taught changed with the year. In April it was mowers, which nobody had thought about since October and which all failed on the same warm weekend. In August it was locks and window catches, before everybody went away. In November a man who had been a stage electrician spent four Saturdays on lamps, and by the end of it every lamp on the street had a flex that wouldn't frighten a visitor.</p>
<p>The lessons that worked had something in common. They began with a broken thing and not with an explanation. The seamstress once tried opening with the history of the zip, which she knew well and loved, and watched two people drift over to the bicycles. The next week she put a jammed coat on the bench and said nothing at all. Within a minute there were five heads bent over it, and by the time she got to the history they were asking for it.</p>
<p>The other thing was that nobody was allowed to take the tool out of a learner's hands. That was the girl's rule. She had noticed that a helpful person, watching somebody struggle, will reach in and finish the job, and that the learner then goes home with a working bicycle and nothing else. So the teachers kept their hands behind their backs. Some of them had to hold their own wrists.</p>
<p>There was one bad morning, in the second spring, when it rained and an argument about a borrowed ladder went on longer than it needed to. Two people stopped coming. Bertrand visited each of them on the Sunday, with the ladder, and asked them both to help him carry it back. It took three people to get it around the corner by the bakery. By then they were discussing the corner.</p>
<h2>Money</h2>
<p>There wasn't much. A jar on the counter paid for drill bits.</p>
<h2>The winter the roof leaked</h2>
<p>In the third winter the roof of the shop gave way over the back shelves. It happened at night. The first person in was the girl who taught brakes, and by the time Bertrand arrived she had moved every tool with a motor to the front and covered the rest with a tarpaulin she had signed out properly in the notebook.</p>
<p>The landlord said it would be fixed by spring. The street didn't wait. Somebody owned scaffolding. Somebody's cousin had slates. For two weekends there were more people on the roof than the roof strictly needed, and every one of them was using a tool that had come from the room underneath.</p>
<p>That was when most of us understood what the place was. We had been thinking of it as a cupboard. It was closer to a list of who could do what, kept in the form of objects, and when something broke you could read it.</p>
<p>When it was done, Bertrand went up the stepladder himself to look. He was up there for some time. He came down and said that it was very good work and that whoever had done the flashing on the north side should come and see him. It was the man who had argued about the ladder.</p>
<h2>Other streets</h2>
<p>People came from across the city to ask how it was done. They wanted the software. Bertrand showed them the notebook. They wanted to know about insurance, and he gave them the name of a patient woman at the council. They wanted to know how he had built a community, and he said that he had lent out a ladder.</p>
<p>There are nine of them now. Some are tidy, with barcodes. One is in a boat. The one that works best is in a school, because the children go home and tell their parents to bring things back.</p>
<h2>What stays on the wall</h2>
<p>The card with the first number on it is still in the window. One hour, seven drills. Under it, in different handwriting, somebody has been keeping the count for the drill they share now. It went past four hundred hours last summer, and it has had three new motors, and nobody on the street would think of buying another one.</p>"""

NOHEAD = """<p>This article has no headings, so there are no names for the pinch map to use. Pinch in and see whether what it shows instead still helps you find your way. Nothing should break or look empty.</p>
<p>My grandmother could tell what time it was by the sound of the street. She said it was easy, and that the trick was to know which sounds were lying. The milk van was honest. The church bell was four minutes slow, and had been since before the war. The school was honest on the way in and unreliable on the way out.</p>
<p>When she lost most of her sight she went on cooking, and the kitchen became a place of small agreements. The salt lived on the left. The sharp knife went back in its block and was never, for any reason, set down in the sink. If you moved the blue bowl you said so out loud. We were children and thought of these as her rules. Later I saw that they were a way of letting her trust the room.</p>
<p>She cooked by listening. Onions, she said, start by complaining and then settle down. When they went quiet they were done, and if they started up again you had left them too long. She could hear a pot think about boiling over. She would turn her head toward it in the middle of a sentence, and one of us would jump up, and it would be just about to.</p>
<p>I tried to learn this from her one summer. I shut my eyes and stood at the stove, and all I could hear was a kitchen. There was the fan, the tap, my cousin eating cereal. It was a wall of sound with nothing in it. She told me to pick one thing and leave the rest alone. So I picked the clock.</p>
<p>It took about a week. The clock came forward, and then behind it I began to hear the fridge, which I had never once noticed, and which had a rhythm of its own. Then the tap, which dripped in threes. By August I could tell without looking that somebody had come in from the garden and not from the street, because the garden door brought a bit of outside in with it, a wider kind of quiet.</p>
<p>I never did get the onions. I would call out that they were done, and she would laugh and say not yet, and she was right each time. She said it wasn't a matter of ears. She had simply burned more onions than I had.</p>
<p>There were things she got wrong. She was sure for a whole winter that there was a bird in the chimney, and had my uncle up on the roof twice before he found that a loose slate was tapping in the wind. She took it well. She said that it had been a very convincing bird. After that, whenever somebody was too certain about something, one of us would say that it might be the slate.</p>
<p>She liked the radio but not in the kitchen. She said that a kitchen with the radio on was a room wearing a blindfold. When my cousin gave her a talking clock she thanked him, and put it in a drawer, where it went on announcing the hours to the tablecloths. We could hear it at night, muffled and polite. Nobody had the heart to take out the battery.</p>
<p>What I remember best is how she listened to people. She didn't fill a silence. If you came in and sat down and said that everything was fine, she would go on shelling peas until you noticed that she hadn't answered. Then you would tell her. I have known very clever people who spent years learning to do that, and who still can't leave the gap alone.</p>
<p>In her last year she asked me to describe the street to her. I told her what I could see, the new shop, the tree they had cut down, a red car. She waited until I had finished. Then she said that was very nice, and asked me what it sounded like, and I found that I had to open the window and start again.</p>
<p>I live in a flat now, high up, and the street comes to me as a sort of weather. I have tried to find the honest sounds in it. There is a bakery that gets its flour at ten to five. There is a man who whistles the same six notes on his way to the train, and on the days when he isn't there I find that I am slightly worried about him.</p>
<p>Last month the lights went out across the whole block, early in the evening, in the middle of cooking. I stood in the dark with a wooden spoon in my hand and waited for my eyes to adjust. Then I realized that I didn't need them to. The clock was on the wall behind me. The window was open a little, on the left. In the pan, the onions had just stopped complaining.</p>
<p>I turned off the gas and stood there a moment longer. Somewhere below, a bell rang the hour. I counted, and then, out of habit, I added four minutes.</p>"""

FN = "Ana Whitlock"
LONG = "Theodora Vance-Whitlock, Bartholomew Okonkwo and the Field Notes Reading Group"
ARTICLES = [
 ("fade-short", "1.5.2, dark fade: a very short article", FN, SHORT),
 ("ipad-text", "1.5.2, iPad text: larger than in your old Calm", FN, IPAD),
 ("fold-outs", "1.5.2, fold-outs: tap each arrow", FN, FOLDS),
 ("gist", "1.5.2, Gist: code in a gray box, indents kept", FN, GIST),
 ("gist-missing", "1.5.2, missing Gist: a link card, not a gap", FN, NOGIST),
 ("quotes", "Next Calm, curly quotes: \"It's only a title,\" she said", FN, QUOTES),
 ("poem", "Next Calm, poem: normal text, not a code box", FN, POEM),
 ("repeated-title", REPEAT_T, FN, REPEAT),
 ("long-byline", "Next Calm, long byline: no stray dot when it wraps", LONG, BYLINE),
 ("map-headings", "Pinch map: a long article with headings of uneven length", FN, MAP),
 ("map-no-headings", "Pinch map: a long article with no headings", FN, NOHEAD),
]
