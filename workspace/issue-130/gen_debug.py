import re
SRC = '/tmp/atomaton-workspace/designs130/12-mascot-anim.svg'
OUT = '/home/runner/work/konban/konban/src/mascot/motions.ts'
src = open(SRC).read()

tag_re = re.compile(r'<(\/?)([a-zA-Z]+)((?:\s+[^>]*?)?)(\/?)>')
attr_re = re.compile(r'([a-zA-Z:-]+)="([^"]*)"')
root = {'tag': '#doc', 'attrs': {}, 'children': []}
stack = [root]
for m in tag_re.finditer(src):
    close, tag, attrs, sc = m.groups()
    if close:
        stack.pop(); continue
    n = {'tag': tag, 'attrs': dict(attr_re.findall(attrs)), 'children': []}
    stack[-1]['children'].append(n)
    if not sc: stack.append(n)
svg = root['children'][0]
caps = [t for t in re.findall(r'<text[^>]*>([^<]*)</text>', src) if re.match(r'^\d\d\s', t)]
bodies = [svg['children'][i + 1] for i, n in enumerate(svg['children']) if n['tag'] == 'rect' and n['attrs'].get('rx') == '26']
IDS = ['peek', 'laugh', 'tip', 'letter', 'blink', 'yawn', 'hop', 'spin', 'wave', 'rest']
TEXT = re.search(r'<text x="0" y="0"[^>]*>([^<]*)</text>', src).group(1)

def num(v):
    f = float(v)
    return int(f) if f == int(f) else f

BOWL = [None]

def shape_of(node):
    a = node['attrs']; kind = node['tag']; out = {'kind': kind}
    if kind == 'path':
        d = a['d']
        if d.startswith('M144 433H879'): BOWL[0] = d; d = '<BOWL>'
        out['d'] = d
        for k in ('fill', 'stroke'):
            if k in a: out[k] = a[k]
        if 'stroke-width' in a: out['strokeWidth'] = num(a['stroke-width'])
        if 'stroke-linecap' in a: out['strokeLinecap'] = a['stroke-linecap']
    elif kind == 'circle':
        out.update(cx=num(a['cx']), cy=num(a['cy']), r=num(a['r']))
        for k in ('fill', 'stroke'):
            if k in a: out[k] = a[k]
        if 'stroke-width' in a: out['strokeWidth'] = num(a['stroke-width'])
        if 'stroke-linecap' in a: out['strokeLinecap'] = a['stroke-linecap']
        if 'opacity' in a: out['opacity'] = num(a['opacity'])
    elif kind == 'ellipse':
        out.update(cx=num(a['cx']), cy=num(a['cy']), rx=num(a['rx']), ry=num(a['ry']), fill=a['fill'])
    elif kind == 'rect':
        out.update(x=num(a['x']), y=num(a['y']), width=num(a['width']), height=num(a['height']))
        if 'rx' in a: out['rx'] = num(a['rx'])
        out['fill'] = a['fill']
    elif kind == 'text':
        out.update(x=num(a['x']), y=num(a['y']), text=TEXT, fontSize=num(a['font-size']),
                   fontWeight=a['font-weight'], fill=a['fill'])
    else:
        raise SystemExit('unexpected shape ' + kind)
    if 'transform' in a: out['transform'] = a['transform']
    return out

def track_of(anim, motion_ms):
    a = anim['attrs']
    kt = [num(x) for x in a['keyTimes'].split(';')]
    vals = [[num(v) for v in item.split()] for item in a['values'].split(';')]
    assert len(kt) == len(vals), (a['keyTimes'], a['values'])
    if 'keySplines' in a:
        sp = [[num(v) for v in item.split()] for item in a['keySplines'].split(';')]
        assert len(sp) == len(kt) - 1, (a['keySplines'], a['keyTimes'])
        easing = [sp[0]] if all(x == sp[0] for x in sp) else sp
    else:
        easing = ['linear']
    easing = ['EASE' if e == [0.42, 0, 0.58, 1] else e for e in easing]
    out = {'keyTimes': kt, 'values': vals, 'easing': easing}
    dur = a.get('dur', '')
    if dur.endswith('s') and dur[:-1].replace('.', '').isdigit():
        own = round(float(dur[:-1]) * 1000)
        if own != motion_ms:
            out['durationMs'] = own   # 体の周期とは別に回る(09 の手)
    return out

def is_expression_group(n):
    if n['tag'] != 'g':
        return False
    kids = [c for c in n['children'] if c['tag'] not in ('animate', 'animateTransform')]
    return (len(kids) >= 2 and all(c['tag'] == 'g' for c in kids)
            and all(any(x['tag'] == 'animate' and x['attrs'].get('attributeName') == 'opacity'
                        for x in c['children']) for c in kids))

def classify(shapes):
    arms = eyes = mouth = None; blush = False
    for s in shapes:
        if s['kind'] == 'path' and s.get('stroke') == '#E2B271':
            d = s['d']
            if 'M-34.96 1.52' in d: arms = 'down'
            elif 'M-34.96 0' in d: arms = 'up'
            elif 'M-32.68 3.8' in d: arms = 'low'
            elif 'M-35.72 0.76' in d: arms = 'forward'
            else: arms = 'left'
        elif s['kind'] == 'circle' and s.get('fill') == '#D08A3E':
            blush = True
        elif s['kind'] == 'circle' and s.get('fill') == '#1F4D42':
            if s['cx'] == 0: mouth = 'dot'
            else: eyes = 'wide' if s['r'] > 4.5 else 'open'
        elif s['kind'] == 'path' and s.get('stroke') == '#1F4D42':
            d = s['d']
            if 'h6.08' in d: eyes = 'shut'
            elif 'q3.42 4.56' in d: eyes = 'happy'
            elif 'q3.42 -4.56' in d: eyes = 'squeezed'
            elif 'M-7.6 6.08' in d: mouth = 'smile'
            elif 'M-5.7 7.6h11.4' in d: mouth = 'line'
        elif s['kind'] == 'path' and s.get('fill') == '#1F4D42':
            mouth = 'open' if 'M-7.6 4.56' in s['d'] else 'wide'
        elif s['kind'] == 'circle' and s.get('cx') == 0 and s.get('cy', 0) > 5:
            mouth = 'ring'
    parts = [p for p in (arms, eyes, mouth) if p]
    assert len(parts) == 3, (parts, [s['kind'] for s in shapes])
    name = parts[0] + ''.join(p.capitalize() for p in parts[1:])
    if blush: name += 'Blush'
    return name

faces = {}
face_order = []

def convert(node, motion_ms):
    if node['tag'] != 'g':
        return shape_of(node)
    if is_expression_group(node):
        kids = []
        for c in node['children']:
            shapes = [convert(x, motion_ms) for x in c['children'] if x['tag'] != 'animate']
            if not shapes:
                print('EMPTY KID', [x['tag'] for x in c['children']], {k: v for k, v in c['attrs'].items()})
                for x in c['children']: print('   ', x['tag'], x['attrs'].get('attributeName'), x['attrs'].get('type'), len(x['children']))
                raise SystemExit(1)
            name = classify(shapes)
            faces.setdefault(name, shapes)
            if name not in face_order: face_order.append(name)
            fade = track_of(next(x for x in c['children'] if x['tag'] == 'animate'), motion_ms)
            kids.append({'kind': 'g', 'tracks': {'fade': fade}, 'children': [{'<face>': name}]})
        return {'kind': 'g', 'children': kids}
    tracks = {}
    for c in node['children']:
        if c['tag'] == 'animateTransform':
            tracks[c['attrs']['type']] = track_of(c, motion_ms)
        elif c['tag'] == 'animate' and c['attrs'].get('attributeName') == 'opacity':
            tracks['fade'] = track_of(c, motion_ms)
    base = node['attrs'].get('transform')
    if base and tracks:
        assert re.search(r'([a-z]+)\(', base).group(1) in tracks, (base, list(tracks))
        base = None
    out = {'kind': 'g'}
    if base: out['transform'] = base
    if tracks: out['tracks'] = {k: tracks[k] for k in ('translate', 'rotate', 'scale', 'fade') if k in tracks}
    out['children'] = [convert(c, motion_ms) for c in node['children'] if c['tag'] not in ('animate', 'animateTransform')]
    return out

motions = []
for i, body in enumerate(bodies):
    # 動きの長さは、いちばん長いトラック(体の周期)。09 の手だけは短い周期で別に回る。
    durs = []
    def collect(n):
        for c in n['children']:
            if c['tag'] == 'animateTransform':
                durs.append(float(c['attrs']['dur'].rstrip('s')))
            collect(c)
    collect(body)
    motion_ms = round(max(durs) * 1000)
    nodes = []
    for child in body['children']:
        if child['tag'] == 'circle' and child['attrs'].get('r') == '38':
            continue
        nodes.append(convert(child, motion_ms))
    label = re.sub(r'^\d\d\s+', '', caps[i]).strip()
    motions.append({'id': IDS[i], 'label': label, 'durationMs': motion_ms, 'nodes': nodes})

# ---------------- emit TypeScript -------------------------------------------
def fmt_scalar(v):
    if isinstance(v, bool): return 'true' if v else 'false'
    if isinstance(v, int): return str(v)
    if isinstance(v, float):
        s = ('%.4f' % v).rstrip('0').rstrip('.')
        return s if s else '0'
    if v in ('linear', 'EASE'): return v if v == 'EASE' else "'linear'"
    if isinstance(v, str):
        return "'" + v.replace("\\", "\\\\").replace("'", "\\'") + "'"
    raise SystemExit(repr(v))

def fmt_pair(v):
    return '[' + ', '.join(fmt_scalar(x) for x in v) + ']'

def fmt_value(v, indent):
    pad = '  ' * indent
    if isinstance(v, dict):
        if '<face>' in v:
            return 'faces.' + v['<face>']
        if 'kind' in v and 'children' not in v:
            return '{ ' + ', '.join(f'{k}: {fmt_value(x, indent)}' for k, x in v.items()) + ' }'
        lines = ['{']
        for k, x in v.items():
            lines.append(f"{pad}  {k}: {fmt_value(x, indent + 1)},")
        lines.append(pad + '}')
        return '\n'.join(lines)
    if isinstance(v, list):
        if not v:
            return '[]'
        if all(isinstance(x, list) and all(not isinstance(y, (list, dict)) for y in x) for x in v):
            one = '[' + ', '.join(fmt_pair(x) for x in v) + ']'
            if len(one) + len(pad) <= 96: return one
            rows = []
            for x in v: rows.append(pad + '  ' + fmt_pair(x) + ',')
            return '[\n' + '\n'.join(rows) + '\n' + pad + ']'
        if all(not isinstance(x, (list, dict)) for x in v):
            one = '[' + ', '.join(fmt_scalar(x) for x in v) + ']'
            if len(one) + len(pad) <= 96: return one
            rows = [pad + '  ' + fmt_scalar(x) + ',' for x in v]
            return '[\n' + '\n'.join(rows) + '\n' + pad + ']'
        rows = [pad + '  ' + fmt_value(x, indent + 1) + ',' for x in v]
        return '[\n' + '\n'.join(rows) + '\n' + pad + ']'
    return fmt_scalar(v)

header = '''/**
 * マスコット「つきのこ」の 10 の動き。
 *
 * business-docs ブランチ `designs/130/12-mascot-anim.svg` の SMIL を、キーフレームも
 * easing も変えずに写したもの。このファイルが動きの正本になったあとは、値を変えるなら
 * designs ではなくここを直す(designs は絵の正本、こちらは再生の正本)。
 *
 * `faces` は表情の組み立て。腕の位置・目・口の組み合わせが動きをまたいで使い回されて
 * いるので、1 か所に置いて名前で参照している。
 *
 * 形状の座標は 320x220 のカード 1 枚分(designs の各パネルの内側)で、カードへの
 * 置き方は MascotCard が持っている。
 */
import type { Motion, MascotNode } from './types';

/** SMIL の keySplines は 1 本を除いて全部この値だった。 */
const EASE = [0.42, 0, 0.58, 1] as const;

/** お椀。10 の動きで形は同じで、置き場所と傾きだけが違う。 */
const BOWL =
  'M144 433H879C876 505 870 560 849 620C832 665 807 700 772 740C748 765 700 790 650 799H372C322 790 274 765 251 740C216 700 191 665 174 620C152 560 146 505 144 433Z';

/** 表情。腕の位置 × 目 × 口(+ 頬)で名前を付けた。 */
const faces = {
'''

lines = [header]
for name in face_order:
    lines.append(f'  {name}: [\n')
    for s in faces[name]:
        lines.append('    ' + fmt_value(s, 2) + ',\n')
    lines.append('  ],\n')
lines.append('} as const satisfies Record<string, readonly MascotNode[]>;\n\n')
lines.append('export const motions = {\n')
for mo in motions:
    lines.append(f"  {mo['id']}: {{\n")
    lines.append(f"    label: {fmt_scalar(mo['label'])},\n")
    lines.append(f"    durationMs: {mo['durationMs']},\n")
    lines.append('    nodes: ' + fmt_value(mo['nodes'], 2) + ',\n')
    lines.append('  },\n')
lines.append('''} as const satisfies Record<string, Motion>;

export type MotionId = keyof typeof motions;

/** 割り当て表(`schedule.ts`)と画面が使う、動きの並び。 */
export const MOTION_IDS = [
''')
for mo in motions:
    lines.append(f"  '{mo['id']}',\n")
lines.append('] as const satisfies readonly MotionId[];\n')

out = ''.join(lines).replace('<BOWL>', "' + BOWL + '")
open(OUT, 'w').write(out)
print('faces:', len(face_order), face_order)
print('motions:', [(m['id'], m['durationMs']) for m in motions])
print('lines:', out.count('\n'))
