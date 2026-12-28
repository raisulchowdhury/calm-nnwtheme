const p = "<p>A calm reading surface gives the words enough room to establish their own rhythm without adding another layer of interface.</p>";
const probe = (html, js) => ({ title: "Probe", url: "https://example.com/post", feedTitle: "Field Notes", byline: "", date: "Dec 28, 2026", html });
const gistJs = `JSON.stringify({ran: !!document.querySelector('.gist'), scripts: document.querySelectorAll("#bodyContainer script").length, html: document.getElementById('bodyContainer').innerHTML.slice(0, 6000)})`;
const markerJs = `(()=>{const s=document.querySelector('summary');const c=getComputedStyle(s);return JSON.stringify({display:c.display,list:c.listStyleType,h:s.getBoundingClientRect().height})})()`;
export const shots = (kind) => {
	const size = kind === "mac" ? { w: 900, h: 900 } : {};
	return [
		{ id: "probe-gist-single", only: "before", ...size, wait: 4, article: probe(p + `<script src="https://gist.github.com/mbostock/3885304.js"></script>` + p), js: gistJs },
		{ id: "probe-gist-dark", only: "before", dark: true, ...size, wait: 4, article: probe(p + `<script src="https://gist.github.com/defunkt/2059.js"></script>` + p), js: gistJs },
		{ id: "probe-gist-noscript", only: "before", ...size, wait: 4, article: probe(p + `<noscript><pre>puts "hello"\nputs 2</pre></noscript><script src="https://gist.github.com/defunkt/2059.js"> </script>` + p), js: gistJs },
		{ id: "probe-gist-missing", only: "before", ...size, wait: 4, article: probe(p + `<script src="https://gist.github.com/defunkt/00000000000000000000000000000000.js"></script>` + p), js: gistJs },
		{ id: "probe-details", only: "before", ...size, article: probe(p + `<details><summary>Show the full list</summary><p>Hidden text.</p></details>` + p), js: markerJs },
	];
};
