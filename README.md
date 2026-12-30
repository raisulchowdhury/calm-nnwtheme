# Calm

<picture>
  <source media="(max-width: 600px)" srcset="assets/social-preview-mobile.jpg">
  <img src="assets/social-preview.jpg" alt="Calm for NetNewsWire with undistorted light, dark, and iPhone article screenshots and the line Navigate long articles without distraction">
</picture>

**Not everything is meant to be scrolled.**

Calm is a free, open-source NetNewsWire theme for long reads. On wider Mac and iPad layouts, its interactive reading map lets you jump between sections.

<a href="https://raisul.xyz/calm#get">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/install-button-dark.svg">
    <img src="assets/install-button-light.svg" alt="Install in NetNewsWire" width="196" height="32">
  </picture>
</a>

Free for Mac, iPhone and iPad. 4,800+ downloads, and one of the most downloaded themes on the
[NetNewsWire theme marketplace](https://dave-atx.github.io/nnw-theme-marketplace/).

[Latest release](https://github.com/raisulchowdhury/calm-nnwtheme/releases/latest) ·
[Report a theme issue](https://github.com/raisulchowdhury/calm-nnwtheme/issues/new?template=theme_issue.yml) ·
[Contribute](CONTRIBUTING.md)

The reading map adapts to the article. Structured pieces get a heading map
while simpler pieces get five quiet depth markers. Tap a marker or scrub the
rail to move through the article. On iPhone, Split View, and short landscape
layouts, the rail disappears entirely.

Pinch in on a longer article and its text fades to the title and a list of
headings, on iPhone, iPad, or a Mac's trackpad. Tap a heading to go there, or
pinch out to go back to where you were.

<img src="assets/calm-map.gif" width="720" alt="Scrubbing Calm's reading map in NetNewsWire on a Mac: the article jumps from section to section as the pointer moves along the small markers beside the text">

The reading surface stays deliberately familiar: a narrow serif column, strong
editorial headings, restrained links, soft source metadata, and system light
and dark appearances.

## What makes Calm different

Calm's typography sets the mood. The reading map is the product idea.

- It reads the article first. A coherent hierarchy of five or more meaningful
  headings becomes real section destinations; duplicates and utility headings
  are removed, and the result is capped at eight body markers. Simpler posts
  use five evenly spaced depth markers instead of a forced table of contents.
- It supports direct navigation. Click or tap a marker to jump, or drag along
  the rail to scrub through the article. Wide Mac layouts reveal the active
  section name only while you interact.
- It knows when to leave. The rail sits outside the unchanged reading measure on
  wide layouts, uses 44-point targets on iPad, and is removed completely from
  compact layouts and articles shorter than two viewport heights.
- It keeps secondary information quiet. Source identity stays visible, reading
  time appears only for articles estimated at four minutes or longer, and
  there is no persistent progress bar, word count, or statistics footer.
- It tidies what feeds send. Footnotes open in the text under their line,
  sign-up forms that can't work in a reader become one quiet button, and
  link cards, galleries, captions and code read the same whatever platform
  published them. See
  [what's new in 1.5](docs/releases/2026-12-30-calm-1.5.2.md).

## Screenshots

| Desktop light | Desktop dark |
| --- | --- |
| <img src="assets/screenshots/calm-light.png" alt="Calm light theme showing a long-form article and quiet reading rail outside the article column" width="520"> | <img src="assets/screenshots/calm-dark.png" alt="Calm dark theme showing the active section label revealed beside the reading rail" width="520"> |

| Structured article | iPad |
| --- | --- |
| <img src="assets/screenshots/calm-structured-light.png" alt="Calm light theme showing source identity, conditional reading time, and a heading-based reading map" width="520"> | <img src="assets/screenshots/calm-ipad-light.png" alt="Calm on iPad with 44-point marker targets and no section text under the pointer" width="400"> |

| iPhone light | iPhone dark |
| --- | --- |
| <img src="assets/screenshots/calm-ios-light.png" alt="Calm rail-free iPhone layout in light mode" width="195"> | <img src="assets/screenshots/calm-ios-dark.png" alt="Calm rail-free iPhone layout in dark mode" width="195"> |

Screenshots use
[“If You’re So Smart, Why Aren’t You Happy?”](https://navalsarchive.substack.com/p/if-youre-so-smart-why-arent-you-happy)
from Naval’s Archive and
[“You Can’t Max a Life”](https://yewjin.substack.com/p/you-cant-max-a-life)
by Yew Jin Lim.

## Install

1. Get [NetNewsWire](https://netnewswire.com/) if you don't have it. It's free.
2. On that device, open [raisul.xyz/calm](https://raisul.xyz/calm#get) and tap
   **Install in NetNewsWire**, then confirm. Updating? Choose Overwrite.
3. Choose Calm as your theme. On a Mac, it's in Settings, Appearance, Article
   Theme. On iPhone and iPad, it's in Settings, Articles, Theme.

In the two weeks after a new release, Calm ends long articles with one faint
line and an Update link. To know about a release, Calm asks GitHub for its
latest version, only while you read an article of 250 words or more, and sends
nothing about what you read. Calm tries to ask once a week, but NetNewsWire
forgets when it last asked once you quit the app, or sooner, so it can ask more
often. To turn this off, turn off JavaScript for articles in NetNewsWire's
settings. You can also subscribe to Calm's
[release feed](https://github.com/raisulchowdhury/calm-nnwtheme/releases.atom)
in NetNewsWire.

GitHub can't link straight into NetNewsWire, so the button above opens the
install page on raisul.xyz.

<details>
<summary>Install didn't work? Manual install</summary>

### iPhone and iPad


GitHub removes non-HTTPS links from rendered Markdown. Copy the full installer
URL below, paste it into Safari's address bar, and confirm that you want to open
NetNewsWire:

```text
netnewswire://theme/add?url=https%3A%2F%2Fgithub.com%2Fraisulchowdhury%2Fcalm-nnwtheme%2Freleases%2Flatest%2Fdownload%2FCalm.nnwtheme.zip
```

NetNewsWire then fetches the package itself, so the release asset must be
publicly accessible without a GitHub login. Opening the raw zip in Safari or the
GitHub app only downloads it; opening the full `netnewswire://` URL invokes
NetNewsWire's theme installer.

### macOS

Paste the same installer URL into Safari, run it from Terminal with `open`, or
download the latest package and open the bundle manually:

```sh
open 'netnewswire://theme/add?url=https%3A%2F%2Fgithub.com%2Fraisulchowdhury%2Fcalm-nnwtheme%2Freleases%2Flatest%2Fdownload%2FCalm.nnwtheme.zip'
```

[Calm.nnwtheme.zip](https://github.com/raisulchowdhury/calm-nnwtheme/releases/latest/download/Calm.nnwtheme.zip)

```sh
unzip Calm.nnwtheme.zip
open Calm.nnwtheme
```

The repository also keeps the current package at
[Calm.nnwtheme.zip](Calm.nnwtheme.zip). NetNewsWire documents the bundle format
and installer URL in its
[theme technote](https://github.com/Ranchero-Software/NetNewsWire/blob/main/Technotes/Themes.md).

</details>

## Compatibility

Calm follows NetNewsWire's documented theme bundle format and uses only the
HTML, CSS, and JavaScript supported by that reader surface. Automated checks
cover the package on macOS runners and exercise typography, adaptive
navigation, real media reflow, Split View, and accessibility in WebKit. A
canonical Chromium screenshot catches visual drift, and the preview matrix also
covers desktop, iPad, iPhone, light, dark, precise-pointer, and coarse-pointer
layouts.

NetNewsWire and WebKit updates can still affect rendering. When reporting an
issue, include your device, OS version, NetNewsWire version, Calm version,
window mode, text size, and a screenshot.

## How it works

Calm uses the system serif stack that best matches Apple's reader surfaces:

```css
"Iowan Old Style", "Charter", "Bitstream Charter", "Sitka Text", Cambria, Georgia, "Times New Roman", Times, serif
```

The theme includes:

- system light and dark mode
- the system text size (Dynamic Type) on iPhone and iPad, set larger than
  the Mac's so it reads at the same apparent size; NetNewsWire's text size
  setting on the Mac
- an article-aware reading map beside the centered column on wider screens
- hierarchy-aware, deduplicated, capped heading destinations for structured
  articles and scroll-depth markers for simpler long articles
- click, tap, keyboard, and Tap + Scrub navigation
- an intent-revealed active-section label on wide, precise-pointer layouts
- 44-point marker targets and marker-only feedback on iPad
- a rail-free compact layout for phone, Split View, and short coarse landscape
- a pinch that swaps the text for its headings, also behind the reading time on
  iPhone; page zoom is off in articles on touch screens to make room for it
- textual source identity and conditional reading time in the opening metadata
- no persistent statistics footer or visible word count
- one faint update line after long articles, only in a release's first two weeks
- undistorted authored image colors in light and dark appearances
- restrained code, table, blockquote, and figure styling
- footnotes that open in the text under their line
- NetNewsWire 7.3 primary media and enclosures inside the reading measure

## Credits

Calm's dark palette uses base values from
[Flexoki](https://stephango.com/flexoki) by Steph Ango (MIT License).

## Development

The source theme lives in:

```text
Calm.nnwtheme/
```

The bundle must contain exactly:

```text
Info.plist
stylesheet.css
template.html
template7.3.html
```

NetNewsWire 7.3 and later load `template7.3.html`, which adds the article's
primary media above the body and its other enclosures below it. Older versions
ignore it and load `template.html`. Keep the two files identical apart from
those media tags; the validator enforces this.

Validate changes:

```sh
scripts/validate.sh
npm run test:browser
```

The validator uses standard macOS tools (`plutil`, `ditto`, and `unzip`) plus
Node.js. GitHub Actions runs the same suite for every pull request and every
push to `main`.

The validation runner checks:

- `Info.plist` syntax
- theme and preview inline JavaScript syntax
- theme and preview inline JavaScript parity
- responsive title hierarchy and article-relative rail geometry
- compact rail removal, touch-capable interaction targets, and keyboard focus
- conditional reading time, robust metadata separators, and footer removal
- heading-only intent labels, coarse-pointer suppression, and reduced motion
- release version, documentation, and shipped screenshot synchronization
- root zip content against `Calm.nnwtheme/`

Build an installable zip:

```sh
ditto -c -k --norsrc --keepParent Calm.nnwtheme Calm.nnwtheme.zip
```

The root `Calm.nnwtheme.zip` is committed for direct access. GitHub Releases
publish that same rebuilt file.

## Preview

The local preview page is only for screenshots and quick visual checks:

```text
preview/index.html
```

It uses the real theme stylesheet from `Calm.nnwtheme/stylesheet.css`.

## Support

Use the
[Calm issue form](https://github.com/raisulchowdhury/calm-nnwtheme/issues/new?template=theme_issue.yml)
for theme-specific rendering or interaction problems. If the same problem
appears in NetNewsWire's built-in themes, report it to the
[NetNewsWire project](https://github.com/Ranchero-Software/NetNewsWire/issues/new/choose).

Pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the
project's design constraints, test matrix, and packaging rules.

## Credits

Made by [Raisul Chowdhury](https://raisul.xyz).

Calm is not affiliated with NetNewsWire or Ranchero Software.

## License

MIT. See [LICENSE](LICENSE). Community participation is covered by the
[Code of Conduct](CODE_OF_CONDUCT.md), and security reports should follow
[SECURITY.md](SECURITY.md).
