// Made-up articles for trying the reading map. No feed content.
const p = (...list) => list.map((t) => `<p>${t}</p>`).join("");
const sections = [
	["The man with the key", p(
		"The library on our street opens at seven, an hour before anyone needs it to. A retired bus driver has the key. He turns on half the lights, starts the kettle in the back room, and leaves the front door on the latch.",
		"I asked him once why he comes so early. He said the building is warm by seven anyway, and it seemed a waste to keep that to himself.",
		"He drove the 14 for thirty-one years. He still thinks in stops. The history shelves are two stops from the door, he told me, and the good chair is at the terminus.")],
	["What the room asks of you", p(
		"I began going in the spring, when the flat was loud and my work had stopped making sense. I told myself I was there for the desk. It took a month to notice that I had stopped bringing any work.",
		"What the room gave me was an hour that nobody had plans for. No one asked what I was reading or whether it was useful. I would pick a book by its cover and give it twenty minutes, and most days that was enough.",
		"There is a kind of attention that only turns up when it isn't called. You can't schedule it, but you can leave the door on the latch.",
		"The first thing you lose in a room like that is the feeling of being behind. Nobody there is ahead. The clock over the desk runs four minutes slow and has done since the nineties, and the librarian says that fixing it would only upset people.",
		"The second thing you lose is the habit of collecting. For years I saved articles the way other people save string. In the mornings I read one thing to the end, put it back, and let it go.",
		"I asked the librarian about that once, the feeling of having nothing to show. She said that most people who come in early are recovering from something, and that the building doesn't ask what. She has worked there for nineteen years. She said the first thing she learned was not to look up when the door opens, because people will turn round and leave if they think they've been noticed.",
		"So the room has manners, and they are mostly things it doesn't do. It doesn't suggest a book because you liked another book. It doesn't tell you how many people are reading the one in your hand. It doesn't notice that you have been on the same page since Tuesday.",
		"I tried to bring some of that home. I took the clock out of the kitchen. I put the phone in a drawer with the takeaway menus, where it had to compete with a coupon for noodles. For a week I felt like a person waiting for a bus that had been cancelled, and then one evening I looked up and it was dark, and I had read half a novel about a dentist.",
		"I had thought that reading less would leave me with less. What it left me with was the ability to say, at lunch, what I had read at breakfast.")],
	["Five regulars", p(
		"By June there were five of us. We never spoke much. Somebody fixed the wobbling table. Somebody else began leaving a list of the birds in the courtyard, with the dates, in very small handwriting.",
		"The nurse came straight from her shift and read cookery books, the older the better. She never cooked from them. She liked, she said, how sure they were.")],
	["The bird list", p(
		"Swift, wren, blackbird, two goldfinches, and a heron that stayed eleven minutes. The heron made everybody stand up. It is the only time I saw the whole room at the window.",
		"After that the list changed. People began adding the weather, then what they had been reading when the bird came, and then small complaints about the bird. It stopped being a list and became something closer to a letter that five people were writing to nobody in particular.",
		"I have thought about that list more than about most of the books. It had no editor and no reader. It was accurate where it could be. When somebody was unsure, they wrote a question mark and left it for a person who might know, and quite often, a week later, the mark was gone and there was a name.",
		"Most of the places where I write things down now are built to be finished, shared or counted. The bird list was built to be continued. I don't think anyone decided that. It was the paper, which was cheap, and the pencil, which was tied to the shelf.",
		"In August the page ran out and the bus driver taped another one below it. By October it reached the floor. He folded the end up so that people wouldn't step on September.",
		"The heron came back on the fourteenth. We know that because three people wrote it down, in three hands, with three slightly different times. Nobody corrected anybody. If you average them you get 7:41, and the driver says that is when the 14 used to pass the pond.",
		"There were rules, though nobody had made them. You didn't write on someone else's line. You didn't cross out. If you had seen nothing you could say so, and people did: nothing, rain, nothing, nothing, a very large cat. The cat has eleven entries. It isn't a bird, but by then it would have been rude to leave it out.",
		"I copied one week of it into my own notebook, to see what it was that I liked. On its own it was dull. It needed the shelf, and the pencil, and the knowledge that whoever wrote wren at 7:20 had been standing where I was standing, in the same bad light, with the kettle going.",
		"I think that is what I had been missing. I had plenty of places to put my thoughts. What I didn't have was a place where they would sit next to someone else's without either of us having to answer.",
		"The nurse asked whether someone ought to type it out. There was a silence of the kind you get when a person offers to help with something that isn't broken. Then the man who had fixed the table said that he could sand the shelf a little, so the pencil would hang straight, and that was agreed.")],
	["When they tried to close it", p(
		"In November a notice went up. The council had counted visitors between nine and five and found too few. Nobody had counted between seven and nine, because on paper the building was shut.",
		"We did what people do. We wrote letters. The nurse wrote the best one, two lines long. It said how many nights she had worked that year and where she had gone after each of them.",
		"The man who fixed the table wrote about the table. The student wrote four pages and then, on the driver's advice, sent the first one. I wrote about the bus driver, showed it to him, and he took out everything except the part about the kettle.",
		"The driver himself didn't write. He went to the council offices with a flask and sat in the waiting room every morning for two weeks, from the minute it opened. When they asked what he wanted, he said he was seeing how many people came in.",
		"The man from the council came at half past seven to see for himself. He stood by the door for a while with his folder. Then he asked whether the good chair was taken.")],
	["A smaller kind of plan", p(
		"The library is still open. The hours on the door now say seven, in the bus driver's handwriting, under the printed ones that say nine.",
		"I used to make large plans for my mornings. There was an app for it, and a second app to keep the first one honest. Now I have one rule, which is that the first hour belongs to nobody, and I don't defend it with anything stronger than leaving the house.",
		"It fails about one day in four. The bus driver says that is a better record than the 14 ever had.")],
	["What I'd tell a friend", p(
		"Find the room before you find the reason. Go at an hour that is of no use to anyone. Sit where the last person sat. If there is a list, add to it, and if you aren't sure, leave a question mark.",
		"When people ask how I got through that year, I tell them about the hour. They nod and ask which app I used to keep track of it. I say it was a man with a key.")],
];
const meta = { feed: "Field Notes", byline: "Ana Whitlock" };
const intro = p("For most of one year I spent the first hour of the day in a public library that was, officially, closed. This is about that hour, the people in it, and why I stopped trying to explain what it was for.");
export const essay = { ...meta, title: "The Hour Before Opening", html: intro + sections.map(([name, html]) => `<h2>${name}</h2>${html}`).join("") };
export const plain = { ...meta, title: "The Hour Before Opening", html: intro + sections.map(([, html]) => html).join("") };
export const long = { ...meta, title: "A Year of Early Mornings, Kept Week by Week", html: intro + Array.from({ length: 30 }, (_, i) => `<h2>Week ${i + 1}: ${sections[i % 7][0][0].toLowerCase() + sections[i % 7][0].slice(1)}</h2>${sections[i % 7][1]}<h3>Notes from week ${i + 1}</h3>${sections[(i + 3) % 7][1]}`).join("") };
// Few headings, and headings as long as they come.
export const three = { ...meta, title: "The Hour Before Opening", html: intro + sections.slice(0, 3).map(([name, html]) => `<h2>${name}</h2>${html}${html}`).join("") };
export const wordy = { ...meta, title: "Everything I Learned from Standing Outside a Closed Bakery at Five in the Morning for a Year", html: intro + sections.map(([name, html], i) => `<h2>${name}${[", and what that means for the rest of us who sleep", " in the first week of a cold and very wet spring", ""][i % 3]}</h2>${html}`).join("") };
// A newsletter: a title of four lines, a long opening, four headings.
export const news = { ...meta, title: "[Field Notes] Slow Mornings at the Library (Part 1), the Bakery and the Night Bus", html: intro + sections[1][1] + ["The morning recap", "The evening recap", "/r/libraries + /r/nightbus recap", "Less technical early riser recap"].map((name, i) => `<h2>${name}</h2>${sections[i + 2][1]}`).join("") };
// A year-end newsletter: three quarters of an hour, a short title, a long opening,
// and headings that are only bold lines.
const best = ["BEST WALK #1: The Canal Before Seven", "My Kettle Rant", "BEST WALK #2: The Long Hill", "BEST CHAIR: Second From the Door", "BEST SONG: The Night Bus", "BEST LETTERS", "BEST RADIO: The Shipping Forecast", "BEST FILM: The Heron vs. The Cat", "BEST SOUP: Tuesday", "BEST BIRD: Swift", "BEST REPAIR: The Wobbling Table", "BEST BOOK: The One With No Cover", "ODDEST NOTES OF THE YEAR"];
export const year = { feed: "Field Notes", byline: "Ana Whitlock", title: "11 Good Things This Year", html: p("Thank you for reading along.", "Happy holidays, and thank you to everyone who wrote back this year, above all the few who have been here since the first letter and still tell me when I get the birds wrong.", "I can't believe it's over.", "It went quickly.") + sections[1][1] + sections[3][1] + "<p><strong><em>***</em></strong></p>" + sections[1][1] + best.map((name, i) => `<hr><p><strong>${name}</strong></p>${[1, 3, 4, 3, 1, 4, 3][i % 7] === 3 ? sections[3][1] : sections[1][1]}${sections[i % 7][1]}`).join("") };
// Linked headings, a repeated title, utility headings, long names, a picture and code.
export const links = { feed: "", byline: "", title: "", html: `<h2>Subscribe</h2>${intro}` + sections.map(([name, html], i) => `<h${i % 3 === 2 ? 3 : 2}><a href="https://example.com/${i}">${name}${i === 1 ? ", and what it quietly takes away while you sit there" : ""}</a></h${i % 3 === 2 ? 3 : 2}>${html}${i === 3 ? "<pre><code>swift  12\nwren    4\nheron   1</code></pre>" : ""}`).join("") + "<h2>Comments</h2><p>None yet.</p>" };
// The two articles that tests/theme.spec.mjs counts marks on.
const line = p("A calm reading surface gives the words enough room to establish their own rhythm without adding another layer of interface.");
export const levels = { feed: "", byline: "", title: "A Field Guide to Quiet Reading", html: [[2, "Opening"], [3, "Supporting detail"], [2, "OPENING"], [2, "Advertisement"], ...["Context", "Method", "Evidence", "Tradeoffs", "Practice", "Examples", "Questions", "Conclusion"].map((name) => [2, name])].map(([level, name]) => `<h${level}>${name}</h${level}>${line}${line}`).join("") + line.repeat(16) };
export const depth = { feed: "", byline: "", title: "A Field Guide to Quiet Reading", html: line.repeat(36) };
export const short = { feed: "Field Notes", byline: "", title: "A Short Note", html: p("The library is shut today.", "It opens again on Monday.") };
// Pictures and quotes, wrapped the way newsletters wrap them: each has its own
// space above it, several boxes deep.
const drawing = (tall) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="728" height="${tall}"><rect width="728" height="${tall}" fill="#c9b98f"/><circle cx="364" cy="${tall / 2}" r="${tall / 3}" fill="#6d5f3d"/></svg>`)}`;
const picture = (tall, words) => `<div class="captioned-image-container"><figure><a href="https://example.com/full"><div class="image2-inset"><picture><source type="image/svg+xml" srcset="${drawing(tall).replace(/ /g, "%20")}"><img src="${drawing(tall)}" width="728" height="${tall}" alt=""></picture><div></div></div></a>${words ? `<figcaption>${words}</figcaption>` : ""}</figure></div>`;
export const pictures = { ...meta, title: "The Heron Keeps Its Own Hours", html: picture(440) + intro + sections.map(([name, html], i) => `<h2>${name}</h2>${i % 2 ? `<figure><img src="${drawing(300)}" width="728" height="300" alt=""></figure>` : picture(380, "The courtyard, a little after seven.")}${html}${i % 3 ? "" : "<div><blockquote><p>The building is warm by seven anyway.</p><p>It seemed a waste to keep it.</p></blockquote></div><div><ul><li>Swift</li><li>Wren</li></ul></div>"}`).join("") };
// Numbered headings that take two lines in the article and one in the list.
export const numbered = { ...meta, title: "7 Lessons From 1 Year of Early Mornings", html: intro + ["Focus on the kettle, not the clock.", "A closed door is still a door.", "Sit where the last person sat, then stay.", "Nobody is ahead of you at 7:05.", "Write it down for someone you won't meet.", "Leave the question mark if you aren't sure.", "Go back."].map((name, i) => `<h2>${i + 1}. ${name}</h2>${sections[i % sections.length][1]}`).join("") };
