import shutil,os
src="/home/claude/calm-nnwtheme/Calm.nnwtheme"; dst="/home/claude/fade/Calm.nnwtheme"
shutil.rmtree(dst,ignore_errors=True); shutil.copytree(src,dst)
p=dst+"/stylesheet.css"; s=open(p).read()
i=s.index("/* In dark mode on iPhone and iPad, NetNewsWire paints pure black"); j=s.index("/*\n * Articles in Chinese",i)
fade='''/* In dark mode on iPhone and iPad, NetNewsWire paints pure black behind the
   bars. The page keeps Calm's charcoal and melts into that black at its top and
   bottom edge, so there is no hard line. */
@supports (-webkit-touch-callout: none) {
	@media screen and (prefers-color-scheme: dark) {
		html {
			min-height: 100%;
			background:
				linear-gradient(#000000, rgba(0, 0, 0, 0.55) 35%, rgba(0, 0, 0, 0.18) 70%, transparent) top / 100% 96px no-repeat,
				linear-gradient(transparent, rgba(0, 0, 0, 0.18) 30%, rgba(0, 0, 0, 0.55) 65%, #000000) bottom / 100% 96px no-repeat,
				var(--reader-bg);
		}

		body {
			background: transparent;
		}
	}
}

'''
open(p,"w").write(s[:i]+fade+s[j:])
