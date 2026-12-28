// Before and after sheets for a desktop browser, standing in for NetNewsWire on each device.
// NetNewsWire's own page scripts and core.css run around each theme. The iOS-only and
// touch-only rules are switched on by rewriting their conditions, since a desktop browser
// can't match them, and Iowan Old Style is replaced by Charis SIL.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { sheets, checks } from "./sheets.mjs";
const S = process.env.NNW, OUT = process.env.OUT; mkdirSync(OUT, { recursive: true });
const R = (f) => readFileSync(`${S}/${f}`, "utf8"), AR = "Shared/Article Rendering";
const core = R(`${AR}/core.css`);
const themes = { before: process.env.BEFORE, after: process.env.AFTER, black: "/home/claude/black/Calm.nnwtheme" };
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const font = ["400-normal", "700-normal", "400-italic", "700-italic"].map((v) => { const [w, st] = v.split("-"); return `@font-face{font-family:"Iowan Old Style";font-weight:${w};font-style:${st};src:url("charis-sil-latin-${v}.woff2")}`; }).join("\n");
export function page(s, which) {
	const ios = s.dev !== "mac", a = s.article;
	let css = readFileSync(`${themes[which]}/stylesheet.css`, "utf8").replaceAll("[[font-size]]", "17")
		.replaceAll("@supports (-webkit-touch-callout: none)", ios ? "@supports (display: block)" : "@supports (display: nope)")
		.replaceAll("(min-device-width: 744px)", s.dev === "ipad" ? "(min-width: 1px)" : "(max-width: 1px)")
		.replaceAll("(prefers-color-scheme: dark)", s.dark ? "(min-width: 1px)" : "(max-width: 1px)")
		.replaceAll("color-scheme: light dark", `color-scheme: ${s.dark ? "dark" : "light"}`);
	if (ios) css = css.replaceAll("(any-pointer: coarse)", "(min-width: 1px)").replaceAll("(hover: hover) and (pointer: fine)", "(max-width: 1px)");
	const stub = `<script>window.webkit={messageHandlers:new Proxy({},{get:()=>({postMessage(){}})})};const nnwGetFeedInfoLabel="";${ios ? `const _m=window.matchMedia.bind(window);window.matchMedia=q=>_m(/fine|hover/.test(q)?"(max-width: 1px)":q);` : ""}</script>`;
	const user = [`${AR}/main.js`, ios ? "iOS/Resources/main_ios.js" : "Mac/MainWindow/Detail/main_mac.js", `${AR}/newsfoot.js`].map((f) => `<script>${R(f)}</script>`).join("\n");
	const v = { title: esc(a.title), preferred_link: "https://example.com/post", feed_link_title: esc(a.feedTitle), feed_link: "https://example.com", byline: esc(a.byline), date_medium: a.date || "", dateline_style: "articleDateline", text_size_class: "mediumText", body: a.html };
	const body = readFileSync(`${themes[which]}/template7.3.html`, "utf8").replace(/\[\[([a-z_]+)\]\]/g, (m, k) => v[k] ?? "");
	return `<html dir="auto"><head><meta charset="utf-8">${stub}${user}<style>${font}\n${core}\n${css}\n::-webkit-scrollbar{display:none}</style></head><body>${body}</body></html>`;
}
const frame = (p) => {
	const html = page(p, p.which), h = p.h, dark = p.dark ? "dark" : "light";
	const f = `<iframe scrolling="yes" data-js="${esc(p.js || "")}" data-y="${p.y ?? 0}" style="width:${p.w}px;height:${p.band ? (p.at === "end" ? h - 86 : p.at === "short" ? h - 202 : h - 116) : h}px;${p.band && p.at !== "end" ? "margin-top:116px" : ""}" srcdoc="${esc(html)}"></iframe>`;
	const bars = p.band ? `<div class="bar" style="top:58px;left:16px;width:44px"></div><div class="bar" style="top:58px;right:16px;width:100px"></div><div class="bar" style="bottom:30px;left:28px;width:110px"></div><div class="bar" style="bottom:30px;left:178px;width:46px"></div><div class="bar" style="bottom:30px;right:28px;width:108px"></div>` : "";
	return `<figure style="color-scheme:${dark}"><figcaption>${esc(p.label)}</figcaption><div class="box" style="width:${p.w}px;height:${h}px;background:${p.dark ? "#000" : "#fff"}">${f}${bars}</div></figure>`;
};
for (const s of sheets) {
	const z = s.zoom || 1;
	writeFileSync(`${OUT}/${s.id}.html`, `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>${s.id}</title><style>html{background:#77756f}body{margin:0;zoom:${z}}main{display:flex;gap:${24 / z}px;padding:${14 / z}px ${20 / z}px;width:max-content}figure{margin:0}figcaption{font:600 ${17 / z}px/1.2 system-ui,sans-serif;color:#fff;margin:0 0 ${10 / z}px;height:${20 / z}px}.box{position:relative;overflow:hidden;border-radius:${s.sheetRadius ?? 6}px}iframe{display:block;border:0}.bar{position:absolute;height:44px;border-radius:22px;background:#1d1d1d;border:.5px solid #333}pre{display:none}</style><main>${s.panes.map((p) => frame({ ...s.base, ...p })).join("")}</main><pre id="m"></pre><script>addEventListener("load",()=>setTimeout(()=>{const o=[];document.querySelectorAll("iframe").forEach((f,i)=>{const w=f.contentWindow,d=w.document;try{const r=w.eval("(()=>{"+(f.dataset.js||"")+"})()");if(r!==undefined)o.push(i+": "+JSON.stringify(r))}catch(e){o.push(i+": ERR "+e)}w.scrollTo({top:f.dataset.y==="end"?1e6:+f.dataset.y,behavior:"instant"})});document.title="ready "+o.join(" | ").slice(0,180);document.getElementById("m").textContent=o.join("\\n")},900))</script>`);
}
// Checks: small pages measured by the page itself.
const docs = checks.map((c) => ({ ...c, html: page(c, c.which || "after") }));
writeFileSync(`${OUT}/checks.html`, `<!doctype html><meta charset="utf-8"><title>checks</title><body><ol id="r"></ol><script>const C=${JSON.stringify(docs.map(({ name, html, w, h, js, dark }) => ({ name, html, w, h, js, dark }))).replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--")};(async()=>{for(const c of C){const f=document.createElement("iframe");f.style.cssText="position:absolute;left:-3000px;width:"+(c.w||402)+"px;height:"+(c.h||800)+"px;color-scheme:"+(c.dark?"dark":"light");f.srcdoc=c.html;document.body.append(f);await new Promise(r=>f.onload=r);await new Promise(r=>setTimeout(r,250));let v;try{v=await f.contentWindow.eval("(async()=>{"+c.js+"})()")}catch(e){v="ERR "+e}const li=document.createElement("li");li.textContent=(v===true?"PASS ":v&&v.info!==undefined?"INFO ":"FAIL ")+c.name+(v===true?"":" -> "+JSON.stringify(v&&v.info!==undefined?v.info:v));document.getElementById("r").append(li);f.remove()}document.title="done"})()</script>`);
console.log(sheets.length, "sheets", checks.length, "checks");
