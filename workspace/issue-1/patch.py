import re, os, shutil
REPO='/home/runner/work/konban/konban'
diff = open('pr-diffs/yuma-seno-konban-pr-44.diff', encoding='utf-8').read().split('\n')
targets = {'src/db/recipesDb.ts', 'src/db/testing.ts'}
cur=None; hunks=[]; cur_hunk=None
plan={}
for line in diff:
    m = re.match(r'^diff --git a/(\S+) b/(\S+)$', line)
    if m:
        cur = m.group(2); plan.setdefault(cur, [])
        cur_hunk=None; continue
    if cur not in targets: continue
    m = re.match(r'^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@', line)
    if m:
        cur_hunk = {'start': int(m.group(1)), 'lines': []}
        plan[cur].append(cur_hunk); continue
    if cur_hunk is None: continue
    if line.startswith('+') or line.startswith(' ') or line.startswith('-'):
        cur_hunk['lines'].append(line)
os.makedirs('main-backup/src/db', exist_ok=True)
for path, hs in plan.items():
    if path not in targets: continue
    orig = open(os.path.join(REPO, path), encoding='utf-8').read().split('\n')
    if orig and orig[-1]=='' : orig=orig[:-1]
    shutil.copy(os.path.join(REPO,path), os.path.join('main-backup',path))
    out=[]; pos=0
    for h in hs:
        a_start = h['start']-1
        out.extend(orig[pos:a_start])
        i=a_start
        for l in h['lines']:
            if l.startswith(' '): out.append(l[1:]); i+=1
            elif l.startswith('-'): i+=1
            else: out.append(l[1:])
        pos=i
    out.extend(orig[pos:])
    open(os.path.join(REPO,path),'w',encoding='utf-8').write('\n'.join(out)+'\n')
    print('patched', path, len(out), 'lines')
