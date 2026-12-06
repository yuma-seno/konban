import re, os, shutil
REPO='/home/runner/work/konban/konban'
diff = open('pr-diffs/yuma-seno-konban-pr-44.diff', encoding='utf-8').read().split('\n')
targets = {'src/config.ts', 'src/config.test.ts', 'src/db/recipes/load.test.ts', 'src/app/_layout.tsx', 'src/app/index.tsx'}
plan={}; cur=None; cur_hunk=None
for line in diff:
    m = re.match(r'^diff --git a/(\S+) b/(\S+)$', line)
    if m:
        cur = m.group(2); plan.setdefault(cur, []); cur_hunk=None; continue
    if cur not in targets: continue
    m = re.match(r'^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@', line)
    if m:
        cur_hunk = {'start': int(m.group(1)), 'lines': []}
        plan[cur].append(cur_hunk); continue
    if cur_hunk is not None and line[:1] in ('+',' ','-'):
        cur_hunk['lines'].append(line)
for path, hs in plan.items():
    dst = os.path.join(REPO, path)
    new_file = all(h['start'] == 0 for h in hs)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if new_file:
        body = '\n'.join(l[1:] for h in hs for l in h['lines'] if l.startswith('+')) + '\n'
        open(dst,'w',encoding='utf-8').write(body)
        print('created', path, len(body.split('\n'))-1)
        continue
    orig = open(dst, encoding='utf-8').read().split('\n')
    if orig and orig[-1]=='' : orig=orig[:-1]
    shutil.copy(dst, os.path.join('main-backup', path))
    out=[]; pos=0
    for h in hs:
        a=h['start']-1
        out.extend(orig[pos:a]); i=a
        for l in h['lines']:
            if l.startswith(' '): out.append(l[1:]); i+=1
            elif l.startswith('-'): i+=1
            else: out.append(l[1:])
        pos=i
    out.extend(orig[pos:])
    open(dst,'w',encoding='utf-8').write('\n'.join(out)+'\n')
    print('patched', path, len(out))
