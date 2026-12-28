const p = "<p>A calm reading surface gives the words enough room to establish their own rhythm without adding another layer of interface.</p>";
const art = (html) => ({ title: "Probe", url: "https://example.com/post", feedTitle: "Field Notes", byline: "", date: "Dec 28, 2026", html });
export const shots = [
	{ id: "probe-gist", dev: "iphone", only: "before", article: art(p + `<script src="https://gist.github.com/mbostock/3885304.js"></script>` + p) },
	{ id: "probe-details", dev: "mac", only: "before", article: art(p + `<details><summary>Show the full list</summary><p>Hidden text.</p></details>` + p) },
];
