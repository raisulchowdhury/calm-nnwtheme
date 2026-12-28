import assert from "node:assert/strict";
import vm from "node:vm";
import { extractInlineScript } from "./extract-inline-script.mjs";

const articleTitle = "An Interview with Figma CEO Dylan Field About Design and AI";
const sectionHeadings = [
	"BACKGROUND",
	"WEBGL AND THE FOUNDATION OF FIGMA",
	"WORK IN FIGMA",
	"THE ADOBE ACQUISITION THAT WASN'T",
	"ART VS. DESIGN",
	"AI HEADWINDS",
];

class FakeClassList {
	constructor(node) {
		this.node = node;
	}

	toggle(name, force) {
		const classes = new Set(this.node.className.split(/\s+/).filter(Boolean));
		const shouldAdd = force === undefined ? !classes.has(name) : Boolean(force);
		if (shouldAdd) {
			classes.add(name);
		} else {
			classes.delete(name);
		}
		this.node.className = Array.from(classes).join(" ");
	}

	add(name) {
		this.toggle(name, true);
	}

	remove(name) {
		this.toggle(name, false);
	}
}

class FakeNode {
	constructor(tagName, textContent = "") {
		this.tagName = tagName.toUpperCase();
		this.children = [];
		this._textContent = textContent;
		this.parentElement = null;
		this.attributes = new Map();
		this.hidden = false;
		this.className = "";
		this.rectTop = 0;
		this.type = "";
		this.style = { top: "", setProperty(name, value) { this[name] = value; } };
		this._listeners = new Map();
		this.classList = new FakeClassList(this);
	}

	get textContent() {
		return this._textContent;
	}

	set textContent(value) {
		this._textContent = value;
		if (value === "" && this.children) {
			this.children = [];
		}
	}

	get innerText() {
		return this.textContent || this.children.map((child) => child.innerText).join(" ");
	}

	set innerText(value) {
		this.textContent = value;
	}

	appendChild(child) {
		child.parentElement = this;
		this.children.push(child);
		return child;
	}

	setAttribute(name, value) {
		this.attributes.set(name, String(value));
	}

	getAttribute(name) {
		return this.attributes.get(name) || "";
	}

	getElementsByTagName(name) {
		return this.querySelectorAll(name);
	}

	remove() {
		const parent = this.parentElement;
		if (parent) {
			parent.children = parent.children.filter((child) => child !== this);
		}
	}

	removeAttribute(name) {
		this.attributes.delete(name);
	}

	addEventListener(type, listener) {
		this._listeners.set(type, listener);
	}

	removeEventListener(type, listener) {
		if (this._listeners.get(type) === listener) {
			this._listeners.delete(type);
		}
	}

	getBoundingClientRect() {
		return { top: this.rectTop, height: 16 };
	}

	querySelector(selector) {
		return this.querySelectorAll(selector)[0] || null;
	}

	querySelectorAll(selector) {
		const selectors = selector.split(",").map((part) => part.trim());
		const matches = [];
		function matchesSelector(node, candidate) {
			if (candidate.startsWith(".")) {
				return node.className.split(/\s+/).includes(candidate.slice(1));
			}
			return node.tagName === candidate.toUpperCase();
		}
		function visit(node) {
			for (const child of node.children) {
				if (selectors.some((candidate) => matchesSelector(child, candidate))) {
					matches.push(child);
				}
				visit(child);
			}
		}
		visit(this);
		return matches;
	}
}

function makeHeading(level, text) {
	return new FakeNode(`h${level}`, text);
}

function createFixture(headingCount = sectionHeadings.length, options = {}) {
	const body = new FakeNode("div", "word ".repeat(1200));
	body.id = "bodyContainer";
	body.appendChild(makeHeading(3, articleTitle));
	const headingDefinitions = options.headings || sectionHeadings.slice(0, headingCount).map((text) => ({ level: 4, text }));
	for (const [index, heading] of headingDefinitions.entries()) {
		const headingNode = makeHeading(heading.level, heading.text);
		headingNode.rectTop = (index + 1) * 600;
		body.appendChild(headingNode);
	}

	const toc = new FakeNode("nav");
	toc.className = "readerToc";
	toc.hidden = true;
	const tocList = new FakeNode("ol");
	tocList.id = "readerTocList";
	toc.appendChild(tocList);

	const title = new FakeNode("h1", articleTitle);
	const header = new FakeNode("header");
	header.id = "readerTop";
	const externalLink = new FakeNode("div");
	externalLink.className = "externalLink";

	const documentElement = new FakeNode("html");
	documentElement.scrollHeight = options.scrollHeight || 5000;
	documentElement.scrollTop = 0;
	const documentBody = new FakeNode("body");
	documentBody.scrollTop = 0;
	const compactListeners = new Set();
	const compactMedia = {
		matches: false,
		addEventListener(type, listener) {
			if (type === "change") {
				compactListeners.add(listener);
			}
		},
		addListener(listener) {
			compactListeners.add(listener);
		},
		setMatches(matches) {
			this.matches = matches;
			for (const listener of compactListeners) {
				listener({ matches });
			}
		},
	};

	const document = {
		documentElement,
		body: documentBody,
		getElementById(id) {
			return {
				bodyContainer: body,
				readerTocList: tocList,
				readerTop: header,
			}[id] || null;
		},
		querySelector(selector) {
			return {
				".readerToc": toc,
				".articleTitle h1": title,
				".externalLink": externalLink,
			}[selector] || null;
		},
		createElement(tagName) {
			return new FakeNode(tagName);
		},
		createTreeWalker() {
			return { nextNode: () => null };
		},
	};

	const windowListeners = new Map();
	const window = {
		innerHeight: options.innerHeight || 800,
		pageYOffset: 0,
		PointerEvent: function PointerEvent() {},
		matchMedia(query) {
			return query.includes("(max-width: 820px)") ? compactMedia : { matches: false };
		},
		addEventListener(type, listener) {
			windowListeners.set(type, listener);
		},
		removeEventListener(type, listener) {
			if (windowListeners.get(type) === listener) {
				windowListeners.delete(type);
			}
		},
		requestAnimationFrame(callback) {
			callback();
			return 1;
		},
		cancelAnimationFrame() {},
		ResizeObserver: class ResizeObserver {
			constructor(callback) {
				this.callback = callback;
			}

			observe() {}

			disconnect() {}
		},
		scrollTo() {},
	};

	return { compactMedia, document, window, windowListeners, toc, tocList };
}

function runScript(path, headingCount, options = {}) {
	const { compactMedia, document, window, windowListeners, toc, tocList } =
		createFixture(headingCount, options);
	vm.runInNewContext(extractInlineScript(path), { document, window, NodeFilter: { SHOW_ELEMENT: 1, SHOW_TEXT: 4 } });
	const controls = tocList.querySelectorAll("button");
	const labels = controls.map((button) => button.getAttribute("data-label"));
	const currentLocations = controls.map((button) => button.getAttribute("aria-current"));
	const current = () => controls.find((button) => button.getAttribute("aria-current"))?.getAttribute("data-label") || "";
	const initialSection = current();
	const names = controls.map((button) => button.getAttribute("data-label"));
	const lengths = controls.map((button) => button.parentElement.style["--calm-length"]);
	let scrubSection = "";
	let scrubbingDuring = false;
	let scrubbingAfter = false;
	if (controls.length > 0) {
		controls.forEach((control, index) => {
			control.rectTop = 100 + index * 40;
		});
		const finalControl = controls.at(-1);
		const pointerEvent = {
			button: 0,
			clientY: finalControl.rectTop + 8,
			isPrimary: true,
			pointerId: 1,
			preventDefault() {},
		};
		toc._listeners.get("pointerdown")?.(pointerEvent);
		scrubSection = current();
		scrubbingDuring = toc.className.split(/\s+/).includes("isScrubbing");
		toc._listeners.get("pointerup")?.(pointerEvent);
		scrubbingAfter = toc.className.split(/\s+/).includes("isScrubbing");
	}
	const sectionAfterScrub = current();
	const initialPointerListener = toc._listeners.has("pointerdown");
	const initialScrollListener = windowListeners.has("scroll");
	compactMedia.setMatches(true);
	const compactControlCount = tocList.querySelectorAll("button").length;
	const compactHidden = toc.hidden;
	const compactPointerListener = toc._listeners.has("pointerdown");
	const compactScrollListener = windowListeners.has("scroll");
	compactMedia.setMatches(false);
	const restoredControlCount = tocList.querySelectorAll("button").length;
	const restoredHidden = toc.hidden;
	const restoredPointerListener = toc._listeners.has("pointerdown");
	const restoredScrollListener = windowListeners.has("scroll");
	return {
		compactControlCount,
		compactHidden,
		compactPointerListener,
		compactScrollListener,
		sectionAfterScrub,
		headingBased: toc.className.split(/\s+/).includes("is-heading-based"),
		initialPointerListener,
		initialScrollListener,
		initialSection,
		names,
		lengths,
		labels,
		currentLocations,
		restoredControlCount,
		restoredHidden,
		restoredPointerListener,
		restoredScrollListener,
		scrubSection,
		scrubbingAfter,
		scrubbingDuring,
		tocHidden: toc.hidden,
	};
}

for (const path of ["Calm.nnwtheme/template.html", "preview/index.html"]) {
	const headingRail = runScript(path, 6);
	assert.equal(headingRail.tocHidden, false, `${path} should show the rail for long structured articles`);
	assert.equal(headingRail.headingBased, true, `${path} should mark real-heading navigation`);
	assert.ok(headingRail.labels.includes("BACKGROUND"), `${path} should include real h4 section headings`);
	assert.ok(!headingRail.labels.includes("25%"), `${path} should not fall back to scroll-depth markers`);
	assert.equal(headingRail.scrubSection, sectionHeadings.at(-1), `${path} should follow the pointer while scrubbing`);
	assert.equal(headingRail.scrubbingDuring, true, `${path} should expose the active scrubbing state`);
	assert.equal(headingRail.scrubbingAfter, false, `${path} should clear the active scrubbing state`);
	assert.equal(headingRail.sectionAfterScrub, articleTitle, `${path} should restore the current section after scrubbing`);
	assert.equal(headingRail.initialSection, articleTitle, `${path} should start at the title`);
	assert.deepEqual(headingRail.names, headingRail.labels, `${path} should name every mark`);
	assert.ok(headingRail.lengths.every((length) => /px$/.test(length)), `${path} should size each mark by its section`);
	assert.equal(headingRail.currentLocations[0], "location", `${path} should expose the active marker location`);
	assert.ok(headingRail.currentLocations.slice(1).every((value) => value === ""), `${path} should expose only one current location`);
	assert.equal(headingRail.initialPointerListener, true, `${path} should initialize wide pointer interaction`);
	assert.equal(headingRail.initialScrollListener, true, `${path} should initialize wide scroll tracking`);
	assert.equal(headingRail.compactHidden, true, `${path} should hide the rail after entering Split View`);
	assert.equal(headingRail.compactControlCount, 0, `${path} should remove controls after entering Split View`);
	assert.equal(headingRail.compactPointerListener, false, `${path} should remove compact pointer interaction`);
	assert.equal(headingRail.compactScrollListener, false, `${path} should remove compact scroll tracking`);
	assert.equal(headingRail.restoredHidden, false, `${path} should restore the rail after leaving Split View`);
	assert.ok(headingRail.restoredControlCount > 0, `${path} should rebuild controls after leaving Split View`);
	assert.equal(headingRail.restoredPointerListener, true, `${path} should restore wide pointer interaction`);
	assert.equal(headingRail.restoredScrollListener, true, `${path} should restore wide scroll tracking`);

	const depthRail = runScript(path, 4);
	assert.equal(depthRail.tocHidden, false, `${path} should show depth markers for shallow long articles`);
	assert.equal(depthRail.headingBased, false, `${path} should not mark depth navigation as heading-based`);
	assert.ok(depthRail.labels.includes("25%"), `${path} should preserve scroll-depth markers`);
	assert.ok(depthRail.lengths.every((length) => length === undefined), `${path} should not size depth markers`);

	const shortRail = runScript(path, 0, { scrollHeight: 1500, innerHeight: 800 });
	assert.equal(shortRail.tocHidden, true, `${path} should hide the rail below two viewport heights`);
	assert.equal(shortRail.labels.length, 0, `${path} should not create controls for a short article`);

	const adaptiveRail = runScript(path, 0, {
		headings: [
			{ level: 2, text: "Opening" },
			{ level: 3, text: "A supporting detail" },
			{ level: 2, text: "OPENING" },
			{ level: 2, text: "Advertisement" },
			{ level: 2, text: "Context" },
			{ level: 2, text: "Method" },
			{ level: 2, text: "Evidence" },
			{ level: 2, text: "Tradeoffs" },
			{ level: 2, text: "Practice" },
			{ level: 2, text: "Examples" },
			{ level: 2, text: "Questions" },
			{ level: 2, text: "Conclusion" },
		],
	});
	assert.equal(adaptiveRail.headingBased, true, `${path} should use a coherent heading hierarchy`);
	assert.ok(adaptiveRail.labels.length <= 17, `${path} should cap the title plus body markers at seventeen`);
	assert.equal(adaptiveRail.labels.filter((label) => label.toLowerCase() === "opening").length, 1, `${path} should deduplicate headings`);
	assert.ok(!adaptiveRail.labels.includes("Advertisement"), `${path} should filter utility headings`);
	assert.ok(!adaptiveRail.labels.includes("A supporting detail"), `${path} should prefer the established top-level hierarchy`);
}
