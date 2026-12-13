"""designs/130 の 12-mascot-anim.svg を src/mascot/motions.ts に写す(一度きり)。"""
import re

SRC = '/tmp/atomaton-workspace/designs130/12-mascot-anim.svg'
OUT = '/home/runner/work/konban/konban/src/mascot/motions.ts'
IDS = ['peek', 'laugh', 'tip', 'letter', 'blink', 'yawn', 'hop', 'spin', 'wave', 'rest']

src = open(SRC).read()
tag_re = re.compile(r'<(\/?)([a-zA-Z]+)((?:\s+[^>]*?)?)(\/?)>')
attr_re = re.compile(r'([a-zA-Z:-]+)="([^"]*)"')
root = {'tag': '#doc', 'attrs': {}, 'children': []}
stack = [root]
for m in tag_re.finditer(src):
    close, tag, attrs, selfclose = m.groups()
    if close:
        stack.pop(); continue
    n = {'tag': tag, 'attrs': dict(attr_re.findall(attrs)), 'children': []}
    stack[-1]['children'].append(n)
    if not selfclose:
        stack.append(n)
svg = root['children'][0]
caps = [t for t in re.findall(r'<text[^>]*>([^<]*)</text>', src) if re.match(r'^\d\d\s', t)]
bodies = [svg['children'][i + 1] for i, n in enumerate(svg['children'])
          if n['tag'] == 'rect' and n['attrs'].get('rx') == '26']
TEXT = re.search(r'<text x="0" y="0"[^>]*>([^<]*)</text>', src).group(1)
BOWL = [None]

def num(v):
    f = float(v)
    return int(f) if f == int(f) else f

def shape_of(node):
    a, kind = node['attrs'], node['tag']
    out = {'kind': kind}
    if kind == 'path':
        d = a['d']
        if d.startswith('M144 433H879'):
            BOWL[0] = d
            d = '<BOWL>'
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
        raise SystemExit('unexpected shape: ' + kind)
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
        easing = ['EASE' if e == [0.42, 0, 0.58, 1] else e for e in easing]
    else:
        easing = ['linear']
    out = {'keyTimes': kt, 'values': vals, 'easing': easing}
    dur = a.get('dur', '')
    if dur.endswith('s') and dur[:-1].replace('.', '').isdigit():
        own = round(float(dur[:-1]) * 1000)
        if own != motion_ms:
            out['durationMs'] = own   # 体の周期とは別に回る(09 の手)
    return out

def anims_of(node):
    return [c for c in node['children'] if c['tag'] in ('animate', 'animateTransform')]

def tracks_of(node, motion_ms):
    tracks = {}
    for c in anims_of(node):
        if c['tag'] == 'animateTransform':
            tracks[c['attrs']['type']] = track_of(c, motion_ms)
        elif c['attrs'].get('attributeName') == 'opacity':
            tracks['fade'] = track_of(c, motion_ms)
    base = node['attrs'].get('transform')
    if base and tracks:
        assert re.search(r'([a-z]+)\(', base).group(1) in tracks, (base, list(tracks))
        base = None
    return base, {k: tracks[k] for k in ('translate', 'rotate', 'scale', 'fade') if k in tracks}

def kids_of(node):
    return [c for c in node['children'] if c['tag'] not in ('animate', 'animateTransform')]

def is_expression_group(node):
    kids = kids_of(node)
    return (node['tag'] == 'g' and len(kids) >= 2 and all(k['tag'] == 'g' for k in kids)
            and all(any(a['tag'] == 'animate' and a['attrs'].get('attributeName') == 'opacity'
                        for a in k['children']) for k in kids))

def classify(shapes):
    arms = eyes = mouth = None
    blush = False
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
    assert len(parts) == 3, (parts, shapes)
    name = parts[0] + ''.join(p.capitalize() for p in parts[1:])
    return name + ('Blush' if blush else '')

faces, face_order = {}, []

def convert(node, motion_ms):
    if node['tag'] != 'g':
        return shape_of(node)
    base, tracks = tracks_of(node, motion_ms)
    out = {'kind': 'g'}
    if base: out['transform'] = base
    if tracks: out['tracks'] = tracks
    if is_expression_group(node):
        # 表情の束。keyTimes は 1 本で、表情ごとに「いつ出るか」の重みだけが違う。
        kid_nodes = kids_of(node)
        fade = track_of(next(a for a in kid_nodes[0]['children']
                             if a['tag'] == 'animate' and a['attrs'].get('attributeName') == 'opacity'), motion_ms)
        layers = []
        for k in kid_nodes:
            shapes = [convert(c, motion_ms) for c in kids_of(k)]
            name = classify(shapes)
            faces.setdefault(name, shapes)
            if name not in face_order: face_order.append(name)
            track = track_of(next(a for a in k['children']
                                  if a['tag'] == 'animate' and a['attrs'].get('attributeName') == 'opacity'), motion_ms)
            assert track['keyTimes'] == fade['keyTimes'], '表情の keyTimes がそろっていない'
            layers.append({'face': {'<face>': name}, 'weights': [v[0] for v in track['values']]})
        out['children'] = [{'kind': 'faces', 'keyTimes': fade['keyTimes'],
                            'easing': fade['easing'], 'layers': layers}]
        return out
    out['children'] = [convert(c, motion_ms) for c in kids_of(node)]
    return out

motions = []
for i, body in enumerate(bodies):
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
            continue                      # カードの月。MascotCard が描く
        nodes.append(convert(child, motion_ms))
    motions.append({'id': IDS[i], 'label': re.sub(r'^\d\d\s+', '', caps[i]).strip(),
                    'durationMs': motion_ms, 'nodes': nodes})

# ------------------------------------------------ emit
def scalar(v):
    if isinstance(v, bool): return 'true' if v else 'false'
    if isinstance(v, int): return str(v)
    if isinstance(v, float):
        s = ('%.4f' % v).rstrip('0').rstrip('.')
        return s or '0'
    if v == 'linear': return "'linear'"
    if v == 'EASE': return 'EASE'
    if v == '<BOWL>': return 'BOWL'
    if isinstance(v, str):
        return "'" + v.replace('\\', '\\\\').replace("'", "\\'") + "'"
    raise SystemExit(repr(v))

def emit(v, indent):
    pad = '  ' * indent
    if isinstance(v, dict):
        if '<face>' in v: return 'faces.' + v['<face>']
        if isinstance(v.get('face'), dict) and list(v) == ['face', 'weights']:
            return '{ face: ' + emit(v['face'], indent) + ', weights: ' + emit(v['weights'], indent) + ' }'
        if 'kind' in v and 'children' not in v and not isinstance(v.get('layers'), list):
            return '{ ' + ', '.join(f'{k}: {emit(x, indent)}' for k, x in v.items()) + ' }'
        rows = [f"{pad}  {k}: {emit(x, indent + 1)}," for k, x in v.items()]
        if all(len(r) <= 100 for r in rows) and len(rows) <= 3 and not any('\n' in r for r in rows):
            return '{ ' + ' '.join(r.strip() for r in rows) + ' }'
        return '{\n' + '\n'.join(rows) + '\n' + pad + '}'
    if isinstance(v, list):
        if not v: return '[]'
        if all(not isinstance(x, (list, dict)) for x in v):
            one = '[' + ', '.join(scalar(x) for x in v) + ']'
            if len(one) + len(pad) <= 96: return one
            return '[\n' + '\n'.join(pad + '  ' + scalar(x) + ',' for x in v) + '\n' + pad + ']'
        if all(isinstance(x, list) and all(not isinstance(y, (list, dict)) for y in x) for x in v):
            one = '[' + ', '.join('[' + ', '.join(scalar(y) for y in x) + ']' for x in v) + ']'
            if len(one) + len(pad) <= 96: return one
            return '[\n' + '\n'.join(pad + '  [' + ', '.join(scalar(y) for y in x) + '],' for x in v) + '\n' + pad + ']'
        rows = [pad + '  ' + emit(x, indent + 1) + ',' for x in v]
        return '[\n' + '\n'.join(rows) + '\n' + pad + ']'
    return scalar(v)

out = ['''/**
 * マスコット「つきのこ」の 10 の動き。
 *
 * business-docs ブランチ `designs/130/12-mascot-anim.svg` の SMIL を、キーフレームも
 * easing も変えずに写したもの。このファイルが動きの正本で、値を変えるときはここを直す
 * (designs は絵の正本、こちらは再生の正本)。座標は designs の各パネルの内側と同じ
 * 320x220 で、カードへの置き方は `MascotCard` が持っている。
 *
 * 写すときに解釈を足したのは 1 か所だけ。designs は表情 4 種を 4 枚重ねて opacity で
 * 入れ替えるが、ここではそれを `faces` ノード(1 本の keyTimes + 表情ごとの重み)に
 * している。opacity の列を表情の数だけ並べるより、どの表情がいつ出るかが読める。
 */
import type { MascotNode, Motion } from './types';

/** designs の keySplines。1 本(09 の手)を除いて全部この値。 */
const EASE = [0.42, 0, 0.58, 1] as const;

/** お椀。10 の動きで形は同じで、置き場所と傾きだけが違う。 */
const BOWL =
  'M144 433H879C876 505 870 560 849 620C832 665 807 700 772 740C748 765 700 790 650 799H372C322 790 274 765 251 740C216 700 191 665 174 620C152 560 146 505 144 433Z';

/**
 * 表情。腕の位置 × 目 × 口(+ 頬)で名前を付けた。同じ組み合わせが動きをまたいで
 * 使い回されているので、1 か所に置いて名前で参照する。
 */
const faces = {
''']
for name in face_order:
    out.append(f'  {name}: [\n')
    for s in faces[name]:
        out.append('    ' + emit(s, 2) + ',\n')
    out.append('  ],\n')
out.append('} as const satisfies Record<string, readonly MascotNode[]>;\n\nexport const motions = {\n')
for mo in motions:
    out.append(f"  {mo['id']}: {{\n")
    out.append(f"    label: {scalar(mo['label'])},\n")
    out.append(f"    durationMs: {mo['durationMs']},\n")
    out.append('    nodes: ' + emit(mo['nodes'], 2) + ',\n')
    out.append('  },\n')
out.append('} as const satisfies Record<string, Motion>;\n\n')
out.append('export type MotionId = keyof typeof motions;\n\n')
out.append('/** 割り当て表(`schedule.ts`)が見る、動きの並び。 */\nexport const MOTION_IDS = [\n')
for mo in motions:
    out.append(f"  '{mo['id']}',\n")
out.append('] as const satisfies readonly MotionId[];\n')
open(OUT, 'w').write(''.join(out))
print('faces:', len(face_order))
print('duration:', [(m['id'], m['durationMs']) for m in motions])
print('lines:', open(OUT).read().count('\n'))
