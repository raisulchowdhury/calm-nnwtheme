// Runs the new Playwright tests' own code in an ordinary browser through a small stand-in for `page`.
import { readFileSync, writeFileSync } from "node:fs";
const R="/home/claude/calm-nnwtheme/";
let src=readFileSync(R+"tests/theme.spec.mjs","utf8");
const { extractInlineScript } = await import(R+"scripts/extract-inline-script.mjs");
const fx = await import(R+"tests/platform-fixtures.mjs");
process.chdir(R);
const grab=(name)=>{const i=src.indexOf(`test("@webkit ${name}`);const j=src.indexOf("\n});\n",i);return src.slice(src.indexOf("=> {",i)+4,j)};
const fn=(name)=>{const i=src.indexOf(`function ${name}(`);const s=src.lastIndexOf("\n",i)+1;return src.slice(s,src.indexOf("\n}\n",i)+2)};
const svgLine=src.match(/^const svg = [\s\S]*?;$/m)?.[0]??"";
const names=["puts one arrow on every platform's fold-out","draws a gist's code as one code block","links to a gist whose script wrote nothing","fades the dark page to black"];
const data={foldCases:fx.foldCases,gistCases:fx.gistCases,gistCardCases:fx.gistCardCases};
const esc=(s)=>JSON.stringify(s).replace(/<\//g,"<\\/").replace(/<!--/g,"<\\!--").replace(/<script/g,"<\\script");
const html=`<!doctype html><meta charset=utf8><title>unit</title><ol id=o></ol><iframe id=f></iframe><script type=module>
const stylesheet=${esc(readFileSync("Calm.nnwtheme/stylesheet.css","utf8"))};
const themeScript=${esc(extractInlineScript("Calm.nnwtheme/template.html"))};
const {foldCases,gistCases,gistCardCases}=${esc(data)};
const withImages=(h)=>h; const svg="";
const articleTitle="T"; const paragraph="A calm reading surface gives the words enough room to establish their own rhythm without adding another layer of interface.";
const f=document.getElementById("f"); let scheme="light",n=0,fails=[];
const media=(css)=>css.replaceAll("(prefers-color-scheme: dark)",scheme==="dark"?"(min-width: 0px)":"(max-width: 0px)");
const page={async setViewportSize(s){f.style.width=s.width+"px";f.style.height=s.height+"px"},async emulateMedia(m){if(m.colorScheme)scheme=m.colorScheme},async route(){},
 async setContent(h){await new Promise(r=>{f.onload=r;f.srcdoc=media(h).replace("<head>",'<head><meta http-equiv="Content-Security-Policy" content="script-src \\'unsafe-inline\\' \\'unsafe-eval\\'"><style>*{transition:none!important}</style>')});await new Promise(r=>setTimeout(r,60))},
 async evaluate(fn){const v=f.contentWindow.eval("("+fn+")()");return JSON.parse(JSON.stringify(await v??null))}};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const expect=(v,m)=>{const c=(ok,w)=>{n++;if(!ok)fails.push(m+": got "+JSON.stringify(v)+" want "+JSON.stringify(w))};return{toBe:w=>c(v===w,w),toEqual:w=>c(eq(v,w),w),toContain:w=>c(String(v).includes(w),w),toBeGreaterThanOrEqual:w=>c(v>=w,w)}};expect.soft=expect;
${fn("fixtureBody")}
${fn("loadFixture").replace(/<\/script>/g,"<\\/script>").replace(/<script>/g,"<\\script>")}
${fn("loadCase")}
${src.match(/const iosStylesheet = [\s\S]*?;\n/)[0]}
const tests=${"{"}${names.map((x,i)=>`${JSON.stringify(x)}:async()=>{${grab(x)}\n}`).join(",")}${"}"};
for(const [k,t] of Object.entries(tests)){n=0;fails=[];try{await t()}catch(e){fails.push(String(e))}const li=document.createElement("li");li.textContent=(fails.length?"FAIL ":"PASS ")+n+" checks: "+k+" "+fails.join(" || ");o.append(li)}
document.title="done";
</script>`;
writeFileSync("/home/claude/calm-shots/web/unit.html",html);
