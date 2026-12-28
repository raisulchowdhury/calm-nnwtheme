// Renders each real feed item with NetNewsWire's default theme and with Calm, the way
// NetNewsWire builds the page, and lists what a reader could see in the default theme
// but not in Calm: text lines, pictures, video, audio, embeds and links. Also Calm-only
// page errors and sideways overflow. Items live in .corpus/platforms/*.json and
// .corpus/*.json (gitignored: feed content stays local). Network is blocked; pages are
// checked at 390 and 900 wide.
//
// Expected differences are Calm's own removals (credit lines, tracking pixels, loose
// counts, duplicate covers, embeds drawn as cards), the hidden KaTeX text copy, and
// larger srcset files picked for Calm's wider column. Anything else is worth a look.
//
// Usage: node scripts/check-vs-default.mjs [--json out.json] [--app /Applications/NetNewsWire.app] [name-filter]
import { existsSync, readdirSync, readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { webkit } from "playwright";
import { buildPage } from "./before-after-page.mjs";

const args = process.argv.slice(2);
const take = (flag) => {
	const at = args.indexOf(flag);
	return at >= 0 ? args.splice(at, 2)[1] : null;
};
const jsonOut = take("--json");
const app = take("--app") || "/Applications/NetNewsWire.app";
const filter = args[0] || "";
const defaultTheme = join(app, "Contents/Resources");
if (!existsSync(join(defaultTheme, "template.html"))) {
	console.error(`NetNewsWire's default theme not found in ${defaultTheme}. Pass --app <path to NetNewsWire.app>.`);
	process.exit(1);
}
const root = new URL("..", import.meta.url).pathname;
const corpus = join(root, ".corpus");
const jsonIn = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".json")).sort().map((f) => join(dir, f)) : []);
const files = [...jsonIn(join(corpus, "platforms")), ...jsonIn(corpus)].filter((f) => f.includes(filter));
if (!files.length) {
	console.error(`No feed items in ${corpus}${filter ? ` matching "${filter}"` : ""}.`);
	process.exit(1);
}
const work = mkdtempSync(join(tmpdir(), "calm-vs-default-"));

function collect() {
	const root = document.querySelector("article") || document.body;
	const body = document.getElementById("bodyContainer");
	const shown = (el) =>
		el.getClientRects().length > 0 &&
		getComputedStyle(el).visibility !== "hidden" &&
		!el.closest("[hidden]") &&
		parseFloat(getComputedStyle(el).opacity) > 0.05;
	const media = (sel) =>
		[...root.querySelectorAll(sel)]
			.filter((el) => !el.closest("header") && el.id !== "nnwImageIcon" && shown(el))
			.map((el) =>
				(el.currentSrc || el.src || el.getAttribute("src") || el.querySelector("source")?.src || el.getAttribute("data-src") || el.outerHTML.slice(0, 60))
					.replace(/^https?:/, "")
					.split("?")[0],
			);
	const links = [...body.querySelectorAll("a[href]")].filter(shown).map((a) => a.getAttribute("href")).filter((h) => !h.startsWith("#"));
	return {
		text: (body.innerText || "").replace(/ /g, " "),
		imgs: media("img, svg image"),
		videos: media("video"),
		audios: media("audio"),
		iframes: media("iframe"),
		links,
		overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
	};
}

const norm = (s) => s.replace(/[\s​]+/g, " ").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').trim().toLowerCase();
const browser = await webkit.launch();
const findings = [];
let n = 0;
for (const file of files) {
	const article = JSON.parse(readFileSync(file, "utf8"));
	const name = file.slice(corpus.length + 1);
	const pages = {
		default: buildPage({ theme: defaultTheme, article, template: "template.html" }),
		calm: buildPage({ theme: join(root, "Calm.nnwtheme"), article }),
	};
	for (const width of [390, 900]) {
		const out = {};
		for (const [kind, html] of Object.entries(pages)) {
			const path = join(work, `${n}-${kind}.html`);
			writeFileSync(path, html);
			const page = await browser.newPage({ viewport: { width, height: 900 } });
			const errors = [];
			page.on("pageerror", (e) => {
				if (!/postRenderProcessing/.test(e.message)) errors.push(e.message.slice(0, 120));
			});
			await page.route(/^https?:/, (r) => r.abort());
			await page.goto("file://" + path, { waitUntil: "load" }).catch((e) => errors.push("load " + e.message));
			await page.waitForTimeout(120);
			out[kind] = { ...(await page.evaluate(collect)), errors };
			await page.close();
		}
		n++;
		const d = out.default;
		const c = out.calm;
		const f = [];
		const calmText = norm(c.text);
		const missingText = d.text.split(/\n+/).map((l) => l.trim()).filter((l) => l.length > 2 && !calmText.includes(norm(l)));
		if (missingText.length) f.push({ kind: "text", items: missingText.map((s) => s.slice(0, 140)) });
		for (const kind of ["imgs", "videos", "audios", "iframes"]) {
			const miss = d[kind].filter((s) => !c[kind].includes(s));
			if (miss.length || c[kind].length < d[kind].length) f.push({ kind, items: miss, counts: `${d[kind].length}->${c[kind].length}` });
		}
		const missLinks = [...new Set(d.links)].filter((h) => !c.links.includes(h));
		if (missLinks.length) f.push({ kind: "links", items: missLinks.slice(0, 8) });
		const newErrors = c.errors.filter((e) => !d.errors.includes(e));
		if (newErrors.length) f.push({ kind: "errors", items: newErrors });
		if (c.overflow > 1 && c.overflow > d.overflow) f.push({ kind: "overflow", items: [`calm ${c.overflow}px, default ${d.overflow}px`] });
		if (f.length) findings.push({ name, width, title: article.title, findings: f });
	}
}
await browser.close();
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(findings, null, 1));

console.log(`${files.length} items x 2 widths; ${findings.length} item-widths with differences`);
const tally = {};
for (const x of findings) for (const f of x.findings) tally[f.kind] = (tally[f.kind] || 0) + 1;
if (findings.length) console.log(tally);
for (const x of findings) {
	console.log(`\n## ${x.name} @${x.width} - ${x.title || "(untitled)"}`);
	for (const f of x.findings) console.log(`  ${f.kind}${f.counts ? " " + f.counts : ""}: ${f.items.map((s) => JSON.stringify(s)).join(" | ").slice(0, 600)}`);
}
