// The feed's own articles, read back out of feed.xml, through NetNewsWire's page in each theme.
import { readFileSync, writeFileSync } from "node:fs";
let src = readFileSync("web.mjs","utf8").replace(/const themes = .*\n/, `const themes = {"152":"/home/claude/t/152/Calm.nnwtheme",next:"/home/claude/t/next/Calm.nnwtheme",fold:"/home/claude/t/fold/Calm.nnwtheme"};\n`);
src = src.slice(0, src.indexOf("const frame = "));
writeFileSync("_page.mjs", src);
const { page } = await import("./_page.mjs");
const A = Object.fromEntries(JSON.parse(readFileSync("/tmp/feed.json","utf8")).map((a) => [a.slug, a]));
const $ = (js) => js;
const spec = [
 ["152","fade-short",true,"return document.documentElement.scrollHeight<=innerHeight&&getComputedStyle(document.documentElement).backgroundImage.includes('gradient')"],
 ["152","ipad-text",false,"return getComputedStyle(document.getElementById('bodyContainer')).fontSize==='20px'","ipad"],
 ["152","fold-outs",false,"const d=[...document.querySelectorAll('details')];return d.length===5&&d.every(x=>parseFloat(getComputedStyle(x.querySelector('summary'),'::before').width)>8)&&d[4].open&&d[1].innerText.includes('italic, bold and code words')"],
 ["152","gist",false,"const c=[...document.querySelectorAll('td.blob-code')];return c.length>5&&c.some(x=>/^\\s{2,}\\S/.test(x.textContent))&&getComputedStyle(c[0]).whiteSpace==='pre'&&!document.querySelector('.kg-bookmark-container')||{rows:c.length,t:document.body.innerText.slice(0,200)}"],
 ["152","gist-missing",false,"const c=document.querySelectorAll('a.kg-bookmark-container');return c.length===1&&c[0].innerText.includes('bird_count.py')||c.length"],
 ["152","quotes",false,"return document.querySelector('.articleTitle').innerText.includes('\"It\\'s only')||document.querySelector('.articleTitle').innerText"],
 ["next","quotes",false,"return document.querySelector('.articleTitle').innerText.includes('\\u201cIt\\u2019s only a title,\\u201d she')||document.querySelector('.articleTitle').innerText"],
 ["152","poem",false,"const p=document.querySelector('.wp-block-verse');return /mono|menlo/i.test(getComputedStyle(p).fontFamily)||getComputedStyle(p).fontFamily"],
 ["next","poem",false,"const p=document.querySelector('.wp-block-verse'),c=document.querySelector('.wp-block-code code');return !/mono|menlo/i.test(getComputedStyle(p).fontFamily)&&/mono|menlo/i.test(getComputedStyle(c).fontFamily)||[getComputedStyle(p).fontFamily,getComputedStyle(c).fontFamily]"],
 ["152","repeated-title",false,"return document.querySelector('#bodyContainer h1,#bodyContainer h2').getBoundingClientRect().height>0"],
 ["next","repeated-title",false,"const r=document.querySelector('[data-calm-repeat]');return !!r&&r.getBoundingClientRect().height===0&&[...document.querySelectorAll('#bodyContainer h2')].some(h=>h.getBoundingClientRect().height>0)"],
 ["next","long-byline",false,"const m=document.querySelector('.articleMeta'),t=document.getElementById('readingTime');return !t.hidden&&m.getBoundingClientRect().height>40||{h:m.getBoundingClientRect().height,t:t.textContent}"],
 ["fold","map-headings",false,"document.querySelector('.calmOpener').click();await new Promise(r=>setTimeout(r,700));const l=[...document.querySelectorAll('.calmFold li')].map(e=>e.innerText.replace(/\\n/g,' '));return {info:l}"],
 ["fold","map-no-headings",false,"document.querySelector('.calmOpener').click();await new Promise(r=>setTimeout(r,700));const l=[...document.querySelectorAll('.calmFold li')].map(e=>e.innerText.replace(/\\n/g,' '));return {info:l}"],
];
for (const w of ["152","next","fold"]) for (const slug of Object.keys(A)) spec.push([w, slug, false, "return document.querySelector('.articleTitle').innerText.length>10&&document.getElementById('bodyContainer').innerText.trim().length>80&&document.documentElement.scrollWidth<=innerWidth+1||{w:document.documentElement.scrollWidth}", "iphone", "opens"]);
const C = spec.map(([t,s,dark,js,dev="iphone",kind=""]) => { const w = dev==="ipad"?834:390; return { name:`${t} ${s} ${kind}`, w, h:760, js, dark, html: page({dev,dark,article:A[s]}, t) }; });
writeFileSync("../web/feedcheck.html", `<!doctype html><meta charset=utf8><title>checks</title><ol id=r></ol><script>const C=${JSON.stringify(C).replace(/<\/script/gi,"<\\/script").replace(/<!--/g,"<\\!--")};(async()=>{let ok=0;const out=await Promise.all(C.map(async(c,i)=>{await new Promise(r=>setTimeout(r,(i%6)*150+Math.floor(i/6)*700));const f=document.createElement("iframe");f.style.cssText="position:absolute;left:-3000px;width:"+c.w+"px;height:"+c.h+"px;color-scheme:"+(c.dark?"dark":"light");f.srcdoc=c.html;document.body.append(f);await new Promise(r=>f.onload=r);await new Promise(r=>setTimeout(r,400));let v;try{v=await f.contentWindow.eval("(async()=>{"+c.js+"})()")}catch(e){v="ERR "+e}f.remove();return [c.name,v]}));for(const [n,v] of out){if(v===true){ok++;continue}const li=document.createElement("li");li.textContent=(v&&v.info?"INFO ":"FAIL ")+n+" -> "+JSON.stringify(v);r.append(li)}const li=document.createElement("li");li.textContent="PASSED "+ok+" of "+C.length;r.append(li);document.title="done"})()</script>`);
const pane=(t,s,dark,js="",dev="iphone")=>{const w=390,h=760;return `<figure><figcaption>${t} ${s}</figcaption><iframe style="width:${w}px;height:${h}px;color-scheme:${dark?"dark":"light"}" srcdoc="${page({dev,dark,article:A[s]},t).replace(/&/g,"&amp;").replace(/"/g,"&quot;")}"></iframe></figure>`};
const sheet=(n,p)=>writeFileSync(`../web/${n}.html`,`<!doctype html><meta charset=utf8><title>${n}</title><style>html{background:#77756f}body{margin:0;zoom:.95}main{display:flex;gap:14px;padding:8px}figure{margin:0}figcaption{color:#fff;font:14px system-ui;margin-bottom:4px}iframe{border:0;border-radius:6px;background:#fff}</style><main>${p.join("")}</main>`);
sheet("feed-a",[pane("152","fade-short",1),pane("152","fold-outs"),pane("152","gist"),pane("152","gist-missing"),pane("next","quotes")]);
sheet("feed-b",[pane("next","poem"),pane("next","repeated-title"),pane("next","long-byline"),pane("152","ipad-text"),pane("fold","map-headings")]);
