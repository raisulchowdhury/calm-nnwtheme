// Self-contained pages for a desktop browser, standing in for NetNewsWire on each device.
// The iOS-only and touch-only rules are switched on by rewriting their conditions, since a
// desktop browser can't match them, and Iowan Old Style is replaced by Charis SIL.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { shots } from "./webcases.mjs";
const S = process.env.NNW, OUT = process.env.OUT; mkdirSync(OUT, { recursive: true });
const R = (f) => readFileSync(`${S}/${f}`, "utf8"), AR = "Shared/Article Rendering";
const core = R(`${AR}/core.css`);
const themes = { before: process.env.BEFORE, after: process.env.AFTER };
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const font = ["400-normal", "700-normal", "400-italic", "700-italic"].map((v) => { const [w, st] = v.split("-"); return `@font-face{font-family:"Iowan Old Style";font-weight:${w};font-style:${st};src:url("charis-sil-latin-${v}.woff2")}`; }).join("\n") + `@font-face{font-family:"Inter Stand-in";src:local("Inter")}`;
const devs = { mac: { ios: false, W: 900 }, ipad: { ios: true, W: 834, pad: true }, iphone: { ios: true, W: 402 } };
export function page(s, which) {
	const d = devs[s.dev], a = s.article;
	let css = readFileSync(`${themes[which]}/stylesheet.css`, "utf8").replaceAll("[[font-size]]", "17")
		.replaceAll("@supports (-webkit-touch-callout: none)", d.ios ? "@supports (display: block)" : "@supports (display: nope)")
		.replaceAll("(min-device-width: 744px)", d.pad ? "(min-width: 1px)" : "(max-width: 1px)");
	if (d.ios) css = css.replaceAll("(any-pointer: coarse)", "(min-width: 1px)").replaceAll("(hover: hover) and (pointer: fine)", "(max-width: 1px)");
	const stub = d.ios ? `<script>window.webkit={messageHandlers:new Proxy({},{get:()=>({postMessage(){}})})};const nnwGetFeedInfoLabel="";const _m=window.matchMedia.bind(window);window.matchMedia=q=>_m(/fine|hover/.test(q)?"(max-width: 1px)":q);</script>` : `<script>window.webkit={messageHandlers:new Proxy({},{get:()=>({postMessage(){}})})}</script>`;
	const user = [`${AR}/main.js`, d.ios ? "iOS/Resources/main_ios.js" : "Mac/MainWindow/Detail/main_mac.js", `${AR}/newsfoot.js`].map((f) => `<script>${R(f)}</script>`).join("\n");
	const v = { title: esc(a.title), preferred_link: esc(a.url), feed_link_title: esc(a.feedTitle), feed_link: "https://example.com", byline: esc(a.byline), date_medium: a.date || "", dateline_style: "articleDateline", text_size_class: "mediumText", body: a.html };
	const body = readFileSync(`${themes[which]}/template7.3.html`, "utf8").replace(/\[\[([a-z_]+)\]\]/g, (m, k) => v[k] ?? "");
	return `<html dir="auto"><head><meta charset="utf-8"><title>${esc(a.title)}</title><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">${stub}${user}<style>${font}\n${core}\n${css}</style>${s.head || ""}</head><body>${body}${s.tail || ""}</body></html>`;
}
for (const s of shots) for (const w of s.only ? [s.only] : ["before", "after"]) writeFileSync(`${OUT}/${s.id}-${w}.html`, page(s, w));
console.log(shots.length);
