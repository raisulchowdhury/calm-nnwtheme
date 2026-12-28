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

const pointer = stylesheet.match(/@media \(hover: hover\) and \(pointer: fine\) \{\n\t\.readerToc,[\s\S]*?\n\}\n/)?.[0];
assert.ok(pointer, "names in the margin should need a precise pointer");
assert.ok(pointer.includes("max-width: min(19rem, var(--calm-room, 12rem));"), "names should stay inside the margin that was measured");
assert.ok(pointer.includes(".readerToc:is(:hover, :focus-within, .isScrubbing) .readerTocName"), "pointer, keyboard and dragging should all show the names");
assert.doesNotMatch(pointer, /(?:background|border|box-shadow)\s*:/, "names in the margin should stay plain text");
assert.match(stylesheet, /\.readerToc\.isNarrow ol::before \{[^}]*background: var\(--reader-popover-bg\)/, "names over the text should have a panel behind them");

const preview = readFileSync("preview/index.html", "utf8");
assert.ok(
	preview.includes('<h2 id="intention">Practice with intention</h2>'),
	"the live preview should exercise real-heading navigation",
);
