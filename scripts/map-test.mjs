// Builds the test copies and trial pages for the reading map (map-test/).
// Not part of a release: delete this file and map-test/ before merging.
//
//   NNW=/path/to/NetNewsWire node scripts/map-test.mjs
//
// The trial pages wrap the theme in NetNewsWire's own page scripts and core.css
// (read from a checkout of its source) and a made-up article, so the phone maps
// can be tried in Safari. checks.html measures itself in a desktop browser.
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { essay, long, plain, links } from "../map-test/articles.mjs";

const root = new URL("..", import.meta.url).pathname;
const out = join(root, "map-test");
const nnw = (f) => readFileSync(join(process.env.NNW, f), "utf8");
const AR = "Shared/Article Rendering";
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const read = (theme, f) => readFileSync(join(theme, f), "utf8");

const shipped = '\tfunction mapIs(name) {\n\t\treturn name === "fold";\n\t}';
const live = join(root, "Calm.nnwtheme");

// "try" has all three behind a small switch in the article; the others have one.
function themeScript(html, style) {
	if (!html.includes(shipped)) throw new Error("mapIs not found");
	if (style !== "try") return html.replace(shipped, `\tfunction mapIs(name) {\n\t\treturn name === ${JSON.stringify(style)};\n\t}`);
	html = html.replace(shipped, `	var tryStyle = "fold";
	var trying = false;
	function mapIs(name) {
		return !trying || name === tryStyle;
	}`);
	return html.replace("\tsafely(enableMap);\n", `	safely(enableMap);
	trying = true;
	safely(function () {
		if (!shouldDisableRail() || !mayHaveOutline()) return;
		var bar = document.createElement("div");
		bar.className = "calmTry";
		[["fold", "Fold"], ["marks", "Marks"], ["thumb", "Thumb"]].forEach(function (pair) {
			var button = document.createElement("button");
			button.type = "button";
			button.textContent = pair[1];
			button.setAttribute("aria-pressed", String(pair[0] === tryStyle));
			button.addEventListener("click", function () {
				tryStyle = pair[0];
				Array.prototype.forEach.call(bar.children, function (other) {
					other.setAttribute("aria-pressed", String(other === button));
				});
				document.documentElement.setAttribute("data-calm-try", tryStyle);
			});
			bar.appendChild(button);
		});
		header.appendChild(bar);
		document.documentElement.setAttribute("data-calm-try", tryStyle);
	});
`);
}
const tryCSS = `
/* Test copy only: the switch between the three maps. */
.calmTry { display: flex; gap: 4px; margin-top: 1rem; }
.calmTry button { flex: 1; min-height: 44px; border: 1px solid var(--reader-rule); border-radius: 10px; background: transparent; color: var(--reader-muted); font: 500 0.9rem/1 var(--reader-sans); touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
.calmTry button[aria-pressed="true"] { border-color: var(--reader-heading); color: var(--reader-heading); }
[data-calm-try="marks"] .calmDashes { display: none; }
[data-calm-try="marks"] .calmOpener { pointer-events: none; }
[data-calm-try]:not([data-calm-try="thumb"]) .calmThumb, [data-calm-try]:not([data-calm-try="marks"]) .calmMarks { display: none; }
`;

const work = mkdtempSync(join(tmpdir(), "calm-map-"));
export const themes = {};
for (const [style, file, name] of [["try", "CalmMap", "Calm Map (test)"], ["fold", "CalmFold", "Calm Fold (test)"], ["marks", "CalmMarks", "Calm Marks (test)"], ["thumb", "CalmThumb", "Calm Thumb (test)"]]) {
	const dir = join(work, `${file}.nnwtheme`);
	cpSync(live, dir, { recursive: true });
	for (const f of ["template.html", "template7.3.html"]) writeFileSync(join(dir, f), themeScript(read(dir, f), style));
	if (style === "try") writeFileSync(join(dir, "stylesheet.css"), read(dir, "stylesheet.css") + tryCSS);
	writeFileSync(join(dir, "Info.plist"), read(dir, "Info.plist").replace("com.raisul.netnewswire.calm<", `com.raisul.netnewswire.${file.toLowerCase()}<`).replace("<string>Calm</string>", `<string>${name}</string>`));
	const zip = join(out, `${file}.nnwtheme.zip`);
	execFileSync("zip", ["-qrXFS", zip, `${file}.nnwtheme`], { cwd: work });
	themes[style] = dir;
}

// An article page as NetNewsWire builds it. `sim` rewrites the iOS and touch
// conditions so a desktop browser draws what a device would.
export function page(theme, article, { ios = true, sim = null, dark = null } = {}) {
	let css = read(theme, "stylesheet.css").replaceAll("[[font-size]]", String(sim?.size ?? 17));
	const on = (yes) => (yes ? "(min-width: 1px)" : "(max-width: 1px)");
	let stub = `window.webkit=window.webkit||{};window.webkit.messageHandlers=new Proxy({},{get:()=>({postMessage(){}})});const nnwGetFeedInfoLabel="";`;
	if (sim) {
		const touch = sim.dev !== "mac";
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
	const values = { title: esc(article.title), preferred_link: "https://example.com/post", feed_link_title: esc(article.feed), feed_link: "https://example.com", byline: esc(article.byline), date_medium: "Dec 28, 2026", text_size_class: "mediumText", body: article.html };
	const body = read(theme, "template7.3.html").replace(/\[\[([a-z_]+)\]\]/g, (m, k) => values[k] ?? "");
	const font = sim ? ["400-normal", "700-normal", "400-italic", "700-italic"].map((v) => { const [w, st] = v.split("-"); return `@font-face{font-family:"Iowan Old Style";font-weight:${w};font-style:${st};src:url("charis-sil-latin-${v}.woff2")}`; }).join("") + "::-webkit-scrollbar{display:none}" : "";
	return `<!doctype html><html dir="auto"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>${esc(article.title)}</title><meta name="viewport" content="width=device-width, initial-scale=1"><script>${stub}</script>${scripts}<style>${font}${nnw(`${AR}/core.css`)}\n${css}</style></head><body>${body}</body></html>`.replace("<!doctype html>", "");
}

writeFileSync(join(out, "try.html"), page(themes.try, essay));
writeFileSync(join(out, "try-no-headings.html"), page(themes.try, plain));

const { sheets, checks } = await import("../map-test/checks.mjs");
const base = process.env.BASE;
const js = (value) => JSON.stringify(value).replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--");
const at = (which) => ({ base, live, ...themes })[which];
const articles = { essay, long, plain, links };
const make = (p) => page(at(p.theme || "live"), articles[p.article || "essay"], { ios: p.sim.dev !== "mac", sim: p.sim });
for (const s of sheets) {
	const panes = s.panes.map((p) => ({ ...s.base, ...p, sim: { ...s.base?.sim, ...p.sim } }));
	const z = s.zoom || 1;
	writeFileSync(join(out, `${s.id}.html`), `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>${s.id}</title><style>html{background:#77756f}body{margin:0;zoom:${z}}main{display:flex;gap:${20 / z}px;padding:${14 / z}px ${16 / z}px;width:max-content}figure{margin:0}figcaption{font:600 ${15 / z}px/1.2 system-ui,sans-serif;color:#fff;margin:0 0 ${8 / z}px;height:${20 / z}px}.box{position:relative;overflow:hidden;border-radius:${10 / z}px}iframe{display:block;border:0}</style><main aria-hidden="true">${panes.map((p) => `<figure style="color-scheme:${p.sim.dark ? "dark" : "light"}"><figcaption>${esc(p.label)}</figcaption><div class="box" style="width:${p.w}px;height:${p.h}px;background:${p.sim.dark ? "#000" : "#fff"}"><iframe aria-hidden="true" data-js="${esc(p.js || "")}" style="width:${p.w}px;height:${p.h}px" data-page="${esc(make(p))}"></iframe></div></figure>`).join("")}</main><script src="kit.js"></script><script>addEventListener("load",()=>setTimeout(async()=>{let e=[];for(const f of document.querySelectorAll("iframe"))f.srcdoc=f.dataset.page;await new Promise(r=>setTimeout(r,900));for(const f of document.querySelectorAll("iframe")){try{f.contentWindow.eval(KIT);await f.contentWindow.eval("(async()=>{"+f.dataset.js+"})()")}catch(x){e.push(String(x))}}document.title="ready "+e.join("|")},2500))</script>`);
}
const docs = checks.map((c) => ({ name: c.name, js: c.js, w: c.w || 390, h: c.h || 760, html: make({ ...c, sim: { dev: "iphone", ...c.sim } }) }));
// Pages repeat, so store each once.
const pool = [...new Set(docs.map((d) => d.html))];
writeFileSync(join(out, "checks.html"), `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>running</title><body style="font:14px/1.5 system-ui"><ol id="r"></ol><script src="kit.js"></script><script>const P=${js(pool)},C=${js(docs.map((d) => ({ ...d, html: pool.indexOf(d.html) })))};(async()=>{await new Promise(r=>setTimeout(r,2500));let bad=0;const only=location.hash.slice(1);const list=C.filter(c=>!only||c.name.includes(decodeURIComponent(only)));const out=list.map(()=>{const li=document.createElement("li");document.getElementById("r").append(li);return li});const run=async(c,li,k)=>{const f=document.createElement("iframe");f.style.cssText="position:fixed;right:"+k*40+"px;top:0;border:1px solid #ccc;width:"+c.w+"px;height:"+c.h+"px";f.srcdoc=P[c.html];document.body.append(f);await new Promise(r=>f.onload=r);await new Promise(r=>setTimeout(r,250));let v;try{f.contentWindow.eval(KIT);v=await f.contentWindow.eval("(async()=>{"+c.js+"})()")}catch(e){v="ERR "+e}const info=v&&v.info!==undefined;if(v!==true&&!info)bad++;li.textContent=(v===true?"PASS ":info?"INFO ":"FAIL ")+c.name+(v===true?"":" -> "+JSON.stringify(info?v.info:v));document.body.removeChild(f)};const timed=c=>/cost|focus/.test(c.name);for(let i=0;i<list.length;i++)if(timed(list[i]))await run(list[i],out[i],0);let next=0;await Promise.all([0,1,2,3].map(async k=>{while(next<list.length){const i=next++;if(!timed(list[i]))await run(list[i],out[i],k)}}));document.title="done, "+bad+" failed"})()</script>`);
console.log(sheets.length, "sheets", checks.length, "checks");
