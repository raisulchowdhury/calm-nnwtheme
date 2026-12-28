import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { extractInlineScript } from "./extract-inline-script.mjs";

const stylesheet = readFileSync("Calm.nnwtheme/stylesheet.css", "utf8");

for (const path of ["Calm.nnwtheme/template.html", "preview/index.html"]) {
	const script = extractInlineScript(path);
	assert.ok(
		script.includes('toc.classList.toggle("is-heading-based", useHeadingTargets);'),
		`${path} should mark only real-heading navigation`,
	);
	assert.ok(script.includes('control.setAttribute("data-label", text);'), `${path} should give every mark its name`);
}

const names = stylesheet.match(/@media \(min-width: 1080px\) and \(hover: hover\) and \(pointer: fine\) \{\n\t\.readerToc,[\s\S]*?\n\}\n/)?.[0];
assert.ok(names, "names should need a wide layout and a precise pointer");
assert.ok(names.includes("content: attr(data-label);"), "names should come from the marks");
assert.ok(names.includes("50vw - var(--reader-half-measure) - 3.75rem"), "names should truncate inside the outer margin");
assert.ok(names.includes(".readerToc:is(:hover, :focus-within, .isScrubbing) button::after"), "pointer, keyboard and dragging should all show the names");
assert.doesNotMatch(names, /(?:background|border|box-shadow)\s*:/, "names should stay plain text");

const preview = readFileSync("preview/index.html", "utf8");
assert.ok(
	preview.includes('<h2 id="intention">Practice with intention</h2>'),
	"the live preview should exercise real-heading navigation",
);
