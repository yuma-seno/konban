import sys, re, os
src = open('pr-diffs/yuma-seno-konban-pr-44.diff', encoding='utf-8').read().split('\n')
want = {
 'src/theme/index.ts', 'src/db/recipes/driver.ts', 'src/db/recipes/load.ts',
 'src/db/recipesDb.ts', 'src/db/testing.ts',
}
out = {}
cur = None
in_hunk = False
for line in src:
    m = re.match(r'^diff --git a/(\S+) b/(\S+)$', line)
    if m:
        cur = m.group(2); in_hunk = False; out.setdefault(cur, [])
        continue
    if cur is None:
        continue
    if line.startswith('@@'):
        in_hunk = True
        continue
    if not in_hunk:
        continue
    if line.startswith('+'):
        out[cur].append(line[1:])
    elif line.startswith(' '):
        out[cur].append(line[1:])
    elif line.startswith('-'):
        continue
    elif line.startswith('\\'):
        continue
for path in want:
    body = '\n'.join(out[path])
    if not body.endswith('\n'):
        body += '\n'
    os.makedirs(os.path.dirname(path) or '.', exist_ok=True)
    open(path, 'w', encoding='utf-8').write(body)
    print(path, len(body.split('\n')) - 1, 'lines')
