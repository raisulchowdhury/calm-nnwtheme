import re, html, datetime
from email.utils import format_datetime
from xml.sax.saxutils import escape
from articles import ARTICLES
BASE="https://raw.githack.com/raisulchowdhury/calm-nnwtheme/calm-test-feed/index.html"
FEED="https://raw.githubusercontent.com/raisulchowdhury/calm-nnwtheme/calm-test-feed/feed.xml"
start=datetime.datetime(2026,12,28,18,30,tzinfo=datetime.timezone.utc)
items=[];toc=[];secs=[]
for i,(slug,title,author,body,*date) in enumerate(ARTICLES):
    when=datetime.datetime.fromisoformat(date[0]) if date else start-datetime.timedelta(minutes=i)
    assert "]]>" not in body
    words=len(re.sub(r"<[^>]+>"," ",body).split())
    print(f"{i+1:2} {slug:16} {words:5} words")
    items.append(f"""<item>
<title>{escape(title)}</title>
<link>{BASE}#{slug}</link>
<guid isPermaLink="false">calm-test-feed:{slug}</guid>
<dc:creator>{escape(author)}</dc:creator>
<pubDate>{format_datetime(when)}</pubDate>
<content:encoded><![CDATA[{body}]]></content:encoded>
</item>""")
    toc.append(f'<li><a href="#{slug}">{html.escape(title,quote=False)}</a></li>')
    web=re.sub(r"<(/?)h1>",r"<\1h3>",body) 
    secs.append(f'<section id="{slug}"><h2>{html.escape(title,quote=False)}</h2><p class="by">{html.escape(author)}</p>{web}</section>')
open("feed.xml","w",encoding="utf8").write(f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Calm Test Feed (not a real blog)</title>
<link>{BASE}</link>
<atom:link href="{FEED}" rel="self" type="application/rss+xml"/>
<description>Made-up articles for testing the Calm theme in NetNewsWire. Not a real blog.</description>
<language>en</language>
{chr(10).join(items)}
</channel>
</rss>
""")
css=""":root{--bg:#fff;--text:#24201d;--head:#0f0e0d;--muted:#6f6a64;--rule:#e6e6e6;--btn:#24201d;--on:#fff;--code:#f3f1ee}
@media (prefers-color-scheme:dark){:root{--bg:#100f0f;--text:#cecdc3;--head:#fffcf0;--muted:#8f8b83;--rule:#2b2a28;--btn:#fffcf0;--on:#100f0f;--code:#1c1b1a}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:var(--bg);color:var(--text);font:18px/1.55 "Iowan Old Style",Charter,Georgia,serif}
main{max-width:36rem;margin:0 auto;padding:3.5rem 1.25rem 5rem}h1,h2,h3{color:var(--head);line-height:1.2}h1{margin:0;font-size:1.75rem}
.sub,.by{color:var(--muted);font:.85rem/1.45 -apple-system,system-ui,sans-serif}.sub{margin:.5rem 0 2rem}.by{margin:-.4rem 0 1.4rem}
.go{display:block;padding:.95rem 1rem;border-radius:12px;background:var(--btn);color:var(--on);font:600 1.05rem/1.3 -apple-system,system-ui,sans-serif;text-align:center;text-decoration:none}
.go:active{opacity:.75}.go:focus-visible{outline:3px solid var(--muted);outline-offset:3px}
a{color:inherit;text-decoration-color:var(--muted);text-underline-offset:.15em}ol,ul{padding-left:1.5rem}li{margin:.45rem 0}
section{margin-top:3rem;padding-top:2rem;border-top:1px solid var(--rule);overflow-wrap:break-word}section h2{margin:0 0 .8rem;font-size:1.35rem}section h2~h2,section h3{margin:2rem 0 .6rem;font-size:1.1rem}
code,pre{font-family:ui-monospace,Menlo,monospace;font-size:.88em}pre{padding:1rem;border-radius:8px;background:var(--code);overflow:auto}pre.wp-block-verse{padding:0;background:none;font:inherit}
details{margin:1rem 0;padding:.7rem 1rem;border:1px solid var(--rule);border-radius:8px}summary h3{display:inline;margin:0;font-size:1em}blockquote{margin:1.2rem 0;padding-left:1rem;border-left:2px solid var(--rule);font-style:italic}"""
open("index.html","w",encoding="utf8").write(f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><meta name="color-scheme" content="light dark"><title>Calm Test Feed (not a real blog)</title><link rel="alternate" type="application/rss+xml" title="Calm Test Feed (not a real blog)" href="{FEED}"><style>{css}</style></head><body><main>
<h1>Calm Test Feed</h1>
<p class="sub">Not a real blog. Made-up articles for testing the Calm theme in NetNewsWire.</p>
<a class="go" href="feed:{FEED}">Add to NetNewsWire</a>
<ol style="margin-top:2rem">{"".join(toc)}</ol>
{"".join(secs)}
</main></body></html>
""")
