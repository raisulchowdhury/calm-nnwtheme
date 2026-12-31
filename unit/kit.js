// Runs inside a test page: fingers, waiting and frames.
const KIT = `
var wait=(ms)=>new Promise(r=>setTimeout(r,ms));
var frame=()=>new Promise(r=>requestAnimationFrame(()=>r()));
var $=(s)=>document.querySelector(s), $$=(s)=>Array.from(document.querySelectorAll(s));
var go=async(y)=>{window.scrollTo({top:y,behavior:"instant"});await frame();await frame();};
var fire=(type,pts,el)=>{const t=pts.map((q,i)=>new Touch({identifier:i,target:el||document.body,clientX:q[0],clientY:q[1]}));const end=/end|cancel/.test(type);const e=new TouchEvent(type,{touches:end?[]:t,targetTouches:end?[]:t,changedTouches:t,bubbles:true,cancelable:true});(el||document.body).dispatchEvent(e);return e;};
var two=(mid,gap)=>[[innerWidth/2-gap*.35,mid-gap*.47],[innerWidth/2+gap*.35,mid+gap*.47]];
var pinch=async(o)=>{const mid=o.mid||innerHeight/2,a=o.from,b=o.to,n=o.steps||10;let blocked=false;blocked=fire("touchstart",two(mid,a),o.el).defaultPrevented||blocked;for(let i=1;i<=n;i++){await frame();blocked=fire("touchmove",two(mid,a+(b-a)*i/n),o.el).defaultPrevented||blocked;}await frame();if(!o.hold){fire(o.end||"touchend",two(mid,b),o.el);await wait(o.wait||650);}return blocked;};
// A trackpad pinch, as WebKit on the Mac reports it.
var squeeze=async(a,b)=>{const send=(type,scale)=>{const e=new Event(type,{bubbles:true,cancelable:true});Object.assign(e,{scale,clientX:innerWidth/2,clientY:innerHeight/2});document.body.dispatchEvent(e);};send("gesturestart",1);for(let i=1;i<=16;i++){await frame();send("gesturechange",a+(b-a)*i/16);}await wait(150);send("gestureend",b);await wait(900);};
// One finger on the outline: down, any moves, up, then the click a browser sends.
// Its events carry their own clock, so a busy machine can't turn a flick into a slide.
var press=async(points,o)=>{o=o||{};const at=(q)=>document.elementFromPoint(q[0],q[1])||$(".calmFold");const el=at(points[0]);let T=performance.now();const go=(e)=>{Object.defineProperty(e,"timeStamp",{value:T});el.dispatchEvent(e);};const rest=async(ms)=>{T+=ms;await wait(ms);};const send=(type,q)=>go(new PointerEvent(type,{pointerId:9,isPrimary:true,clientX:q[0],clientY:q[1],bubbles:true,cancelable:true,pointerType:"touch"}));send("pointerdown",points[0]);await rest(o.hold||40);for(const q of points.slice(1)){send("pointermove",q);await rest(o.step||30);}const lit=$$(".isPressed").length&&$$(".calmFold li").indexOf($(".isPressed"));const last=points[points.length-1];if(!o.flick)await rest(80);send("pointerup",last);if(points.length<2||o.click)go(new MouseEvent("click",{bubbles:true,cancelable:true,clientX:last[0],clientY:last[1]}));return lit;};
var rowAt=(n)=>{const r=$$(".calmRow")[n].getBoundingClientRect();return [r.left+60,r.top+r.height/2,r.height];};
var isOpen=()=>{const l=$(".calmFold");return !!l&&!l.hidden&&!l.classList.contains("isWaiting");};
var seen=(e)=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=="hidden"&&r.top<innerHeight&&r.bottom>0;};
var point=(type,el,x,y,id)=>el.dispatchEvent(new PointerEvent(type,{pointerId:id||7,isPrimary:true,clientX:x,clientY:y,bubbles:true,cancelable:true,button:0,pointerType:"touch"}));
// Draws the rail as if the pointer were on it: a page can't fake :hover.
var unhover=(r)=>{if(r.cssRules&&r.cssRules.length&&!r.selectorText){Array.from(r.cssRules).forEach(unhover);return;}if(r.selectorText&&/readerToc/.test(r.selectorText)&&/hover/.test(r.selectorText)&&!/button[^ ]*:is\\(:hover|button:hover|Back:hover/.test(r.selectorText))r.selectorText=r.selectorText.replace(/:is\\(:hover[^)]*\\)/g,".isScrubbing").replace(/:hover/g,".isScrubbing");};
var h2=(n)=>$$(".articleBody h2")[n];
var topOf=(e)=>e.getBoundingClientRect().top;
`;
