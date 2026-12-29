// Builds the test copy and trial pages for the reading map (map-test/).
// Not part of a release: delete this file and map-test/ before merging.
//
//   NNW=/path/to/NetNewsWire node scripts/map-test.mjs
//
// The trial pages wrap the theme in NetNewsWire's own page scripts and core.css
// (read from a checkout of its source) and a made-up article, so Fold can be
// tried in Safari. checks.html measures itself in a desktop browser.
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { essay, news, long, plain, links, levels, depth, three, wordy, year, short } from "../map-test/articles.mjs";

const root = new URL("..", import.meta.url).pathname;
const out = join(root, "map-test");
const nnw = (f) => readFileSync(join(process.env.NNW, f), "utf8");
const AR = "Shared/Article Rendering";
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const read = (theme, f) => readFileSync(join(theme, f), "utf8");

const live = join(root, "Calm.nnwtheme");

const work = mkdtempSync(join(tmpdir(), "calm-map-"));
const themes = {};
// NetNewsWire keeps drawing with the old files when a theme in use is overwritten,
// so every round has a name of its own.
const name = "CalmPinch4";
themes.try = join(work, name + ".nnwtheme");
cpSync(live, themes.try, { recursive: true });
writeFileSync(join(themes.try, "Info.plist"), read(themes.try, "Info.plist").replace("com.raisul.netnewswire.calm<", "com.raisul.netnewswire.calmpinch4<").replace("<string>Calm</string>", "<string>Calm Pinch 4 (test)</string>"));
// Only in the test copy: three amounts of motion, and what the phone itself measured.
{
	const file = join(themes.try, "template7.3.html");
	const swap = (text, from, to) => { if (text.split(from).length !== 2) throw new Error(`Not there once: ${from}`); return text.replace(from, () => to); };
	let html = readFileSync(file, "utf8");
	html = swap(html, "var STYLE = 0;", `var STYLE = 0;
		try { STYLE = +localStorage.getItem("calmStyle") || 0; } catch (error) {}
		function addTry() {
			var box = make("div", "calmTry", layer);
			var said = make("p", "", box);
			var last = { In: "", Out: "" };
			var show = function () {
				Array.prototype.forEach.call(box.querySelectorAll("button"), function (button, index) { button.setAttribute("aria-pressed", String(STYLE === index)); });
				said.textContent = [last.In, last.Out].filter(Boolean).join("\\n");
			};
			["1 All of it", "2 Lighter", "3 Only a fade"].forEach(function (name, index) {
				makeButton(name, box, function () {
					STYLE = index;
					last = { In: "", Out: "" };
					try { localStorage.setItem("calmStyle", String(index)); } catch (error) {}
					prepare(null);
					finish();
					show();
				});
			});
			["pointerdown", "pointerup", "click"].forEach(function (type) { box.addEventListener(type, function (event) { event.stopPropagation(); }); });
			show();
			// Every pinch: how long the page was held up as the fingers landed, then
			// the time between pictures, with the fingers down and after.
			var note = null;
			var middle = function (all) { return all.slice().sort(function (a, b) { return a - b; })[all.length >> 1] || 0; };
			var sum = function (all) {
				var usual = middle(all);
				return Math.round(usual) + "/" + Math.round(Math.max.apply(null, all.concat(0))) + "/" + all.filter(function (one) { return one > usual * 1.6 + 2; }).length + " of " + all.length;
			};
			document.addEventListener("touchstart", function (event) {
				if (event.touches.length !== 2 || note) { return; }
				var mine = note = { way: layer.hidden ? "In" : "Out", at: performance.now(), landed: 0, down: [], after: [], moves: 0, scrolls: 0, seen: 0, last: 0 };
				window.setTimeout(function () { mine.landed = performance.now() - mine.at; }, 0);
				var tick = function (now) {
					if (mine.last) { (fingers ? mine.down : mine.after).push(now - mine.last); }
					mine.last = now;
					mine.seen++;
					if ((fingers || plan || frame !== null) && mine.seen < 600) { window.requestAnimationFrame(tick); return; }
					note = null;
					if (mine.moves > 1) {
						last[mine.way] = mine.way + " " + Math.round(mine.landed) + " | " + sum(mine.down) + " | " + sum(mine.after) + " | " + mine.scrolls;
						show();
					}
				};
				window.requestAnimationFrame(tick);
			}, { capture: true, passive: true });
			document.addEventListener("touchmove", function () { if (note) { note.moves++; } }, { capture: true, passive: true });
			window.addEventListener("scroll", function () { if (note) { note.scrolls++; } }, { passive: true });
		}`);
	// Made with the list, so the first pinch of all isn't measured.
	html = swap(html, "			document.body.appendChild(layer);\n", "			document.body.appendChild(layer);\n			addTry();\n");
	writeFileSync(file, html);
	writeFileSync(join(themes.try, "stylesheet.css"), read(themes.try, "stylesheet.css") + `
.calmTry { position: fixed; right: 0; bottom: 88px; left: 0; z-index: 2; visibility: hidden; text-align: center; }
.isResting .calmTry { visibility: visible; }
.calmTry p { margin: 0 12px 2px; white-space: pre-line; color: var(--reader-muted); font: 500 11px/1.4 var(--reader-sans); font-variant-numeric: tabular-nums; }
.calmTry button { min-height: 40px; margin: 0; padding: 0 12px; border: 0; background: transparent; color: var(--reader-muted); font: 500 0.8125rem/1.3 var(--reader-sans); }
.calmTry button[aria-pressed="true"] { color: var(--reader-heading); text-decoration: underline; text-underline-offset: 0.35em; }
`);
}
execFileSync("zip", ["-qrX", join(work, "out.zip"), name + ".nnwtheme"], { cwd: work });
cpSync(join(work, "out.zip"), join(out, "CalmFold.nnwtheme.zip"));

// An article page as NetNewsWire builds it. `sim` rewrites the iOS and touch
// conditions so a desktop browser draws what a device would.
export function page(theme, article, { ios = true, sim = null, dark = null } = {}) {
	let css = read(theme, "stylesheet.css").replaceAll("[[font-size]]", String(sim?.size ?? 17));
	const on = (yes) => (yes ? "(min-width: 1px)" : "(max-width: 1px)");
	let stub = `window.webkit=window.webkit||{};window.webkit.messageHandlers=new Proxy({},{get:()=>({postMessage(){}})});const nnwGetFeedInfoLabel="";`;
	if (sim) {
		const touch = sim.dev !== "mac";
		if (!touch) stub += "window.ongesturestart=null;"; // As in WebKit on a Mac, for the trackpad.
		css = css.replaceAll("@supports (-webkit-touch-callout: none)", touch ? "@supports (display: block)" : "@supports (display: nope)")
			.replaceAll("(min-device-width: 744px)", on(sim.dev === "ipad"))
			.replaceAll("(any-pointer: coarse)", on(touch))
			.replaceAll("(hover: hover) and (pointer: fine)", on(!touch))
			.replaceAll("(prefers-color-scheme: dark)", on(sim.dark))
			.replaceAll("color-scheme: light dark", `color-scheme: ${sim.dark ? "dark" : "light"}`)
			.replaceAll("(prefers-reduced-motion: reduce)", on(sim.still));
		stub += `const _m=window.matchMedia.bind(window);window.matchMedia=(q)=>_m(q.replace("(any-pointer: coarse)","${on(touch)}").replace("(prefers-reduced-motion: reduce)","${on(sim.still)}"));`;
	}
	const scripts = [`${AR}/main.js`, ios ? "iOS/Resources/main_ios.js" : "Mac/MainWindow/Detail/main_mac.js", `${AR}/newsfoot.js`].map((f) => `<script>${nnw(f)}</script>`).join("\n");
	const values = { title: esc(article.title), preferred_link: "https://example.com/post", feed_link_title: esc(article.feed), feed_link: "https://example.com", byline: esc(article.byline), date_medium: "Dec 28, 2026", text_size_class: sim?.text || "mediumText", body: article.html };
	const body = read(theme, "template7.3.html").replace(/\[\[([a-z_]+)\]\]/g, (m, k) => values[k] ?? "");
	const font = sim ? ["400-normal", "700-normal", "400-italic", "700-italic"].map((v) => { const [w, st] = v.split("-"); return `@font-face{font-family:"Iowan Old Style";font-weight:${w};font-style:${st};src:url("charis-sil-latin-${v}.woff2")}`; }).join("") + "::-webkit-scrollbar{display:none}" : "";
	return `<!doctype html><html dir="auto"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>${esc(article.title)}</title><meta name="viewport" content="width=device-width, initial-scale=1"><script>${stub}</script>${scripts}<style>${font}${nnw(`${AR}/core.css`)}\n${css}</style></head><body>${body}</body></html>`.replace("<!doctype html>", "");
}

// Safari may keep a real pinch for its tabs, so the trial pages also have a
// slider that sends the same two fingers with one thumb.
const slider = readFileSync(join(out, "slider.html"), "utf8");
// NetNewsWire's own script clears styles from the body, so they go in the head.
const [sliderCSS, sliderJS] = slider.split("</style>");
const trial = (article) => page(themes.try, article).replace("</head>", `${sliderCSS}</style></head>`).replace("</body>", `${sliderJS}</body>`).replace("shouldDisableRail() ? 24 :", "shouldDisableRail() ? 88 :"); // Below the slider.
writeFileSync(join(out, "try.html"), trial(year));
writeFileSync(join(out, "try-no-headings.html"), trial(plain));
writeFileSync(join(out, "try-long.html"), trial(long));

const { sheets, checks } = await import("../map-test/checks.mjs");
const base = process.env.BASE;
const js = (value) => JSON.stringify(value).replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--");
const at = (which) => ({ base, released: process.env.RELEASED, live, ...themes })[which];
const articles = { essay, news, long, plain, links, levels, depth, three, wordy, year, short };
const make = (p) => page(at(p.theme || "live"), articles[p.article || "essay"], { ios: p.sim.dev !== "mac", sim: p.sim });
// NetNewsWire's floating buttons, measured from a screenshot of an iPhone 402 wide.
const buttons = (dark) => {
	const [fill, ink, edge] = dark ? ["#2c2c2ce8", "#fff", "#ffffff1f"] : ["#fffffff0", "#1c1c1e", "#0000001a"];
	const pill = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${edge}"/>`;
	const line = (d) => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
	return `<svg width="402" height="874" style="position:absolute;inset:0;pointer-events:none">${pill(16, 62, 44, 44)}${pill(286, 62, 99, 44)}${pill(28, 798, 110, 48)}${pill(177, 798, 48, 48)}${pill(266, 798, 108, 48)}${line("M41 76l-8 8 8 8M301 88l8-8 8 8M354 80l8 8 8-8M194 819l7 6 7-6")}${[[54, 822, 10], [201, 822, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${ink}" stroke-width="2"/>`).join("")}${line("M111 811l3.4 7.2 7.6 1-5.600 5.400 1.400 7.800-6.800-3.800-6.800 3.800 1.400-7.800-5.600-5.400 7.600-1zM284 811h16v22h-16zM288 817h8M288 822h8M288 827h5M348 812v14M343 816l5-5 5 5M342 820h-1v13h14v-13h-1")}</svg>`;
};
for (const s of sheets) {
	const panes = s.panes.map((p) => ({ ...s.base, ...p, sim: { ...s.base?.sim, ...p.sim } }));
	const z = s.zoom || 1;
	const pages = [...new Set(panes.map(make))];
	writeFileSync(join(out, `${s.id}.html`), `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>${s.id}</title><style>html{background:#77756f}body{margin:0;zoom:${z}}main{${s.perRow ? `display:grid;grid-template-columns:repeat(${s.perRow},max-content)` : "display:flex"};gap:${20 / z}px;padding:${14 / z}px ${16 / z}px;width:max-content}figure{margin:0}figcaption{font:600 ${15 / z}px/1.2 system-ui,sans-serif;color:#fff;margin:0 0 ${8 / z}px;height:${20 / z}px}.box{position:relative;overflow:hidden;border-radius:${10 / z}px}iframe{display:block;border:0}</style><main aria-hidden="true">${panes.map((p) => `<figure style="color-scheme:${p.sim.dark ? "dark" : "light"}"><figcaption>${esc(p.label)}</figcaption><div class="box" style="width:${p.w}px;height:${p.bars ? 874 : p.h}px;background:${p.bars ? (p.sim.dark ? (p.top ? "#000" : "#100f0f") : "#fff") : p.sim.dark ? "#000" : "#fff"}"><iframe aria-hidden="true" data-js="${esc(p.js || "")}" style="width:${p.w}px;height:${p.h}px${p.bars ? ";margin-top:106px" : ""}" data-page="${pages.indexOf(make(p))}"></iframe>${p.bars ? buttons(p.sim.dark) : ""}</div></figure>`).join("")}</main><script src="kit.js"></script><script>const P=${js(pages)};addEventListener("load",()=>setTimeout(async()=>{let e=[];for(const f of document.querySelectorAll("iframe"))f.srcdoc=P[f.dataset.page];await new Promise(r=>setTimeout(r,900));for(const f of document.querySelectorAll("iframe")){try{f.contentWindow.eval(KIT);await f.contentWindow.eval("(async()=>{"+f.dataset.js+"})()")}catch(x){e.push(String(x))}}document.title="ready "+e.join("|")},2500))</script>`);
}
// The recordings, three frames at a time. Resizing the window by a pixel moves on.
for (const theme of ["live"]) for (const dark of [false, true]) writeFileSync(join(out, `film-${theme}${dark ? "-dark" : ""}.html`), readFileSync(join(out, "film.tmpl"), "utf8").replace("PAGE", () => js(make({ theme, article: "year", sim: { dev: "iphone", dark } }))).replaceAll("GROUND", dark ? "#100f0f" : "#fff").replace("BUTTONS", () => buttons(dark)));
const docs = checks.map((c) => ({ name: c.name, js: c.js, w: c.w || 390, h: c.h || 760, html: make({ ...c, sim: { dev: "iphone", ...c.sim } }), then: c.same && make({ ...c, theme: "released" }) }));
// Pages repeat, so store each once.
const pool = [...new Set(docs.flatMap((d) => [d.html, d.then].filter(Boolean)))];
writeFileSync(join(out, "checks.html"), `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>running</title><body style="font:14px/1.5 system-ui"><ol id="r"></ol><script src="kit.js"></script><script>const P=${js(pool)},C=${js(docs.map((d) => ({ ...d, html: pool.indexOf(d.html), then: d.then ? pool.indexOf(d.then) : undefined })))};(async()=>{await new Promise(r=>setTimeout(r,2500));let bad=0;const only=location.hash.slice(1);const list=C.filter(c=>!only||c.name.includes(decodeURIComponent(only)));const out=list.map(()=>{const li=document.createElement("li");document.getElementById("r").append(li);return li});const draw=async(c,html,k)=>{const f=document.createElement("iframe");f.style.cssText="position:fixed;right:"+k*40+"px;top:0;border:1px solid #ccc;width:"+c.w+"px;height:"+c.h+"px";f.srcdoc=P[html];document.body.append(f);await new Promise(r=>f.onload=r);await new Promise(r=>setTimeout(r,250));let v;try{f.contentWindow.eval(KIT);v=await f.contentWindow.eval("(async()=>{"+c.js+"})()")}catch(e){v="ERR "+e}document.body.removeChild(f);return v};const run=async(c,li,k)=>{let v=await draw(c,c.html,k);if(c.then!==undefined){const w=await draw(c,c.then,k);if(Array.isArray(v)&&Array.isArray(w)&&v.length>20){const d=v.map((l,i)=>[l,w[i]]).filter(([a,b])=>{if(a===b)return false;if(!b)return true;const n=/-?\\d+(?:\\.\\d+)?/g,x=a.match(n)||[],y=b.match(n)||[];return a.replace(n,"")!==b.replace(n,"")||x.length!==y.length||x.some((t,i)=>Math.abs(t-y[i])>(a[0]==="~"?1.5:.25))});v=!d.length&&v.length===w.length||{lines:v.length,released:w.length,differ:d.length,first:d.slice(0,3)}}else v={v,w}}const info=v&&v.info!==undefined;if(v!==true&&!info)bad++;li.textContent=(v===true?"PASS ":info?"INFO ":"FAIL ")+c.name+(v===true?"":" -> "+JSON.stringify(info?v.info:v))};const timed=c=>/cost|focus|border|line you/.test(c.name);for(let i=0;i<list.length;i++)if(timed(list[i]))await run(list[i],out[i],0);let next=0;await Promise.all([0,1,2,3].map(async k=>{while(next<list.length){const i=next++;if(!timed(list[i]))await run(list[i],out[i],k)}}));document.title="done, "+bad+" failed"})()</script>`);
console.log(sheets.length, "sheets", checks.length, "checks");
