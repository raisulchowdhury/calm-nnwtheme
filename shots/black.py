import shutil
src="/home/claude/calm-nnwtheme/Calm.nnwtheme"; dst="/home/claude/black/Calm.nnwtheme"
shutil.rmtree(dst,ignore_errors=True); shutil.copytree(src,dst)
p=dst+"/stylesheet.css"; s=open(p).read()
i=s.index("/* In dark mode on iPhone and iPad, NetNewsWire paints pure black"); j=s.index("/*\n * Articles in Chinese",i)
open(p,"w").write(s[:i]+open("/home/claude/calm-shots/shots/black.css").read()+s[j:])
