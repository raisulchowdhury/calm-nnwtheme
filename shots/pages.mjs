// Builds the pages and spec.json for one device: pages.mjs mac|ipad|iphone OUT
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { shots } from "./cases.mjs";
const [kind, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const S = process.env.NNW; const R = (f) => readFileSync(`${S}/${f}`, "utf8");
const AR = "Shared/Article Rendering";
const ios = kind !== "mac";
const shell = R(ios ? "iOS/Resources/page.html" : "Mac/MainWindow/Detail/page.html");
const core = R(`${AR}/core.css`);
for (const [f, t] of [[`${AR}/main.js`, "main.js"], [`${AR}/newsfoot.js`, "newsfoot.js"], ["iOS/Resources/main_ios.js", "main_ios.js"], ["Mac/MainWindow/Detail/main_mac.js", "main_mac.js"], ["Shared/Resources/ContentRules.json", "ContentRules.json"]]) copyFileSync(`${S}/${f}`, `${out}/${t}`);
const themes = { before: process.env.BEFORE, after: process.env.AFTER };
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const spec = [];
for (const s of shots(kind)) {
	for (const which of s.only ? [s.only] : ["before", "after"]) {
		const css = (core + "\n" + readFileSync(`${themes[which]}/stylesheet.css`, "utf8")).replaceAll("[[font-size]]", String(s.fontSize || (ios ? 17 : 13)));
		const a = s.article;
		const values = { title: esc(a.title), preferred_link: esc(a.url), feed_link_title: esc(a.feedTitle), feed_link: "https://example.com", byline: esc(a.byline), date_medium: a.date || "", dateline_style: "articleDateline", text_size_class: s.textSize || "mediumText", body: a.html };
		const body = readFileSync(`${themes[which]}/template7.3.html`, "utf8").replace(/\[\[([a-z_]+)\]\]/g, (m, k) => values[k] ?? "");
		const html = shell.replace("[[title]]", () => esc(a.title)).replace("[[style]]", () => css).replace("[[baseURL]]", () => esc(a.url)).replace("[[windowScrollY]]", "0").replace("[[body]]", () => body);
		const file = `${s.id}-${which}.html`;
		writeFileSync(`${out}/${file}`, html);
		spec.push({ id: `${s.id}-${which}`, html: file, base: a.url, w: s.w, h: s.h, dark: s.dark, js: s.js, wait: s.wait, js2: s.js2, wait2: s.wait2 });
	}
}
writeFileSync(`${out}/spec.json`, JSON.stringify({ shots: spec }));
console.log(spec.length, "shots for", kind);
