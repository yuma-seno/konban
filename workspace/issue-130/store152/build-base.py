#!/usr/bin/env python3
"""#152 ストア画像4枚を SVG で組む。

    python3 build.py            # out/ に 8枚(2ストア x 4枚)の SVG

画面は実装描画の撮影(shops/*.png。780x1688)。枠・見出し・副文・重ねた2枚目は当方が組んだ。
色はテーマA「宵の食卓」と実装アイコンの色だけ。

## 決めた比率(1290x2796 を基準に、幅・高さに対する比で持つ)

- 左右の余白 0.100w。天地も 0.100w(=129px)で揃える(枠としての一貫性)。
- 見出し 0.066w / 行間 1.26 / 700。副文 0.028w(見出しの42%) / 500。
- 見出しの上端から1行目のベースラインまで 0.078h。金色の罫は2行目のベースラインの
  0.56em 下、高さ 0.08em。副文は罫から 0.92em 下。
- 画面は縦に残ったぶんに合わせ、幅の 80% を上限にする(高さで決まる)。
- 2枚目を重ねる画像だけ、主画面の右下に 0.46 倍で置き、右端と下端は主画面より外へ出す。
"""
import base64
import pathlib

ROOT = pathlib.Path('/home/runner/work/konban/konban')
HERE = pathlib.Path('/tmp/atomaton-workspace/store152')
OUT = HERE / 'out'
OUT.mkdir(parents=True, exist_ok=True)
SHOTS = HERE / 'shots'

GREEN = '#1F4D42'
CREAM = '#F3F1E9'
AMBER = '#E2B271'
SOFT = '#D7E6DC'
PAPER = '#FBFAF4'
FONT = 'Noto Sans JP'

SHOT_W, SHOT_H = 780, 1688
SIZES = (('appstore', 1290, 2796), ('play', 1080, 1920))

SPECS = [
    dict(
        slot='1-home',
        head=('1か月ぶんの献立を、', '先に組みます。'),
        sub='今日は何を作るか、考えなくて大丈夫です。',
        hero='screens-today.png',
        source='npm run screens (?panel=today)',
    ),
    dict(
        slot='2-shopping',
        head=('買い物リストは、', '3日分ずつ出します。'),
        sub='調味料と、家にあるものは、リストから外れています。',
        hero='06-shopping-tabs.png',
        source='npm run screenshots:shopping (screen=shopping-tabs / pantry)',
    ),
    dict(
        slot='3-nutrition',
        head=('今日の栄養は、', 'ひと目で分かります。'),
        sub='ビタミンとミネラルまで、同じ画面で見られます。',
        hero='nutrition-today.png',
        source='scripts/screenshots.mjs (today, 2倍で撮り直し)',
    ),
    dict(
        slot='4-declare',
        head=('外食した日も、', 'だいたいで大丈夫です。'),
        sub='食べたものを申告すると、残りの日程を組み直します。',
        hero='screens-sheet.png',
        source='npm run screens (?panel=sheet)',
    ),
]


def b64(name: str) -> str:
    return base64.b64encode((SHOTS / name).read_bytes()).decode('ascii')


def width_of(text: str, size: float) -> float:
    """幅の当たり。和文は 1em、英数と約物は 0.55em。"""
    return sum(0.55 if ord(c) < 0x2000 else 1.0 for c in text) * size


def phone(x, y, w, h, radius, edge, shot_b64, shadow_dx, shadow_dy, shadow_op):
    """1台ぶん。影 → 縁(PAPER) → 画面の順に重ねる。

    影はぼかす(feDropShadow)。#150 はぼかさない重ねで、右下に濃い帯が出ていた。
    """
    return (
        f'<filter id="sh{x}" x="-25%" y="-15%" width="150%" height="130%">'
        f'<feDropShadow dx="0" dy="{round(h * 0.008)}" stdDeviation="{round(w * 0.026)}" '
        f'flood-color="#08170F" flood-opacity="{shadow_op}"/></filter>'
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{PAPER}" filter="url(#sh{x})"/>'
        f'<rect x="{x - edge}" y="{y - edge}" width="{w + 2 * edge}" height="{h + 2 * edge}" '
        f'rx="{radius + edge}" fill="{PAPER}"/>'
        f'<clipPath id="clip{x}_{y}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}"/></clipPath>'
        f'<g clip-path="url(#clip{x}_{y})"><image href="data:image/png;base64,{shot_b64}" '
        f'x="{x}" y="{y}" width="{w}" height="{h}" preserveAspectRatio="none"/></g>'
    )


def build(spec: dict, w: int, h: int) -> str:
    m = round(w * 0.100)
    fs = round(w * 0.066)
    sub_fs = round(w * 0.028)
    base1 = round(h * 0.078)
    base2 = base1 + round(fs * 1.26)
    rule_y = base2 + round(fs * 0.56)
    rule_h = max(5, round(fs * 0.08))
    sub_base = rule_y + round(fs * 0.92)
    top = sub_base + round(h * 0.036)
    bottom = m

    screen_h = h - top - bottom
    screen_w = round(screen_h * SHOT_W / SHOT_H)
    cap = round(w * 0.80)
    if screen_w > cap:
        screen_w = cap
        screen_h = round(screen_w * SHOT_H / SHOT_W)
    sx = round((w - screen_w) / 2)
    radius = round(w * 0.033)
    edge = round(w * 0.005)

    head1, head2 = spec['head']
    assert width_of(head1, fs) < w - 2 * m, head1
    assert width_of(head2, fs) < w - 2 * m, head2
    assert width_of(spec['sub'], sub_fs) < w - 2 * m, spec['sub']

    art = phone(sx, top, screen_w, screen_h, radius, edge, b64(spec['hero']),
                0, 0, 0.42)

    if False:
        sec_w = round(screen_w * 0.46)
        sec_h = round(sec_w * SHOT_H / SHOT_W)
        sec_x = w - round(w * 0.055) - sec_w
        sec_y = h - round(h * 0.030) - sec_h
        art += phone(sec_x, sec_y, sec_w, sec_h, round(sec_w * 0.033 / 0.80), round(w * 0.004),
                     b64(spec['second']), 0, 0, 0.5)

    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">
  <!-- 店頭スクリーンショット {w}x{h} / {spec['slot']}。画面は実装描画の撮影({spec['source']})。
       枠・見出し・副文と、重ねた2枚目の配置は当方が組んだもの。色はテーマA「宵の食卓」。 -->
  <rect width="{w}" height="{h}" fill="{GREEN}"/>
  <text x="{m}" y="{base1}" font-family="{FONT}" font-size="{fs}" font-weight="700" fill="{CREAM}">{head1}</text>
  <text x="{m}" y="{base2}" font-family="{FONT}" font-size="{fs}" font-weight="700" fill="{CREAM}">{head2}</text>
  <rect x="{m}" y="{rule_y}" width="{round(w * 0.062)}" height="{rule_h}" rx="{rule_h / 2:.1f}" fill="{AMBER}"/>
  <text x="{m}" y="{sub_base}" font-family="{FONT}" font-size="{sub_fs}" font-weight="500" fill="{SOFT}">{spec['sub']}</text>
  {art}
</svg>
'''


for spec in SPECS:
    for label, w, h in SIZES:
        path = OUT / f'{label}-{spec["slot"]}.svg'
        path.write_text(build(spec, w, h))
print('wrote', len(list(OUT.glob('*.svg'))), 'svg')
