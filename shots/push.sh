set -e
cd /home/claude/calm-shots
export NNW=/home/claude/nnwsrc/NetNewsWire BEFORE=/home/claude/base/Calm.nnwtheme AFTER=/home/claude/calm-nnwtheme/Calm.nnwtheme OUT=/home/claude/calm-shots/web
python3 shots/black.py; rm -f web/*.html; node shots/web.mjs
git add -A; git commit -qm "Temporary: before and after sheets

Not for merging.

Verified: none (screenshot pages)

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; git push 2>&1 | tail -1; git rev-parse HEAD
