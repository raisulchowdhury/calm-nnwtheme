// Runs inside a test page: fingers, waiting and frames.
const KIT = `
var wait=(ms)=>new Promise(r=>setTimeout(r,ms));
var frame=()=>new Promise(r=>requestAnimationFrame(()=>r()));
var $=(s)=>document.querySelector(s), $$=(s)=>Array.from(document.querySelectorAll(s));
var go=async(y)=>{window.scrollTo({top:y,behavior:"instant"});await frame();await frame();};
var fire=(type,pts,el)=>{const t=pts.map((q,i)=>new Touch({identifier:i,target:el||document.body,clientX:q[0],clientY:q[1]}));const end=/end|cancel/.test(type);const e=new TouchEvent(type,{touches:end?[]:t,targetTouches:end?[]:t,changedTouches:t,bubbles:true,cancelable:true});(el||document.body).dispatchEvent(e);return e;};
var two=(mid,gap)=>[[innerWidth/2-gap*.35,mid-gap*.47],[innerWidth/2+gap*.35,mid+gap*.47]];
var pinch=async(o)=>{const mid=o.mid||innerHeight/2,a=o.from,b=o.to,n=o.steps||10;let blocked=false;blocked=fire("touchstart",two(mid,a),o.el).defaultPrevented||blocked;for(let i=1;i<=n;i++){await frame();blocked=fire("touchmove",two(mid,a+(b-a)*i/n),o.el).defaultPrevented||blocked;}await frame();if(!o.hold){fire(o.end||"touchend",two(mid,b),o.el);await wait(o.wait||650);}return blocked;};
var isOpen=()=>{const l=$(".calmFold");return !!l&&!l.hidden;};
var seen=(e)=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=="hidden"&&r.top<innerHeight&&r.bottom>0;};
var point=(type,el,x,y,id)=>el.dispatchEvent(new PointerEvent(type,{pointerId:id||7,isPrimary:true,clientX:x,clientY:y,bubbles:true,cancelable:true,button:0,pointerType:"touch"}));
// Draws the rail as if the pointer were on it: a page can't fake :hover.
var unhover=(r)=>{if(r.cssRules&&r.cssRules.length&&!r.selectorText){Array.from(r.cssRules).forEach(unhover);return;}if(r.selectorText&&/readerToc/.test(r.selectorText)&&/hover/.test(r.selectorText)&&!/button[^ ]*:is\\(:hover|button:hover|Back:hover/.test(r.selectorText))r.selectorText=r.selectorText.replace(/:is\\(:hover[^)]*\\)/g,".isScrubbing").replace(/:hover/g,".isScrubbing");};
var h2=(n)=>$$(".articleBody h2")[n];
var topOf=(e)=>e.getBoundingClientRect().top;
`;
