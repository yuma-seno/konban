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
import sys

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

# 画面の地の色。申告シートはシートの下が暗くなるので、上の帯もその色で塗る。
# 画面の上下の帯の色(撮影の端の色を実測)。申告シートはシートで下が暗くなるので上が #A2A59E。
TOP = {'4-declare': '#A2A59E'}
BOT = {'3-nutrition': '#F3F1E9'}
CHROME = (sys.argv[1] if len(sys.argv) > 1 else 'bar')
SUFFIX = '' if CHROME == 'bar' else f'-{CHROME}'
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


BAR = 0.125          # ステータスバーの高さ(画面の幅に対して)。780幅で 97.5px ≒ 49pt
BOTTOM = 0.0872      # 画面下のジェスチャー領域の高さ。780幅で 68px ≒ 34pt
ASPECT = 1688 / 780  # 撮影した画面の縦横比


def status_bar(x, y, w, h, ground, ink):
    """ステータスバー。時刻は左、アンテナと電池は右。

    画面の撮影には OS のバーが写っていない(ブラウザで描いているため)ので、
    実機で隠れる上部をここで足している。寸法は 780px 幅の画面を基準にした比。
    """
    s = w / 780.0
    mid = y + h * 0.52
    out = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{ground}"/>']
    out.append(
        f'<text x="{x + 56 * s:.1f}" y="{y + h * 0.70:.1f}" font-family="{FONT}" '
        f'font-size="{34 * s:.1f}" font-weight="600" fill="{ink}">21:40</text>'
    )

    bx = x + w - 56 * s          # 電池の右端
    bt = mid - 11 * s
    out.append(f'<rect x="{bx - 40 * s:.1f}" y="{bt:.1f}" width="{40 * s:.1f}" height="{22 * s:.1f}" '
               f'rx="{6 * s:.1f}" fill="none" stroke="{ink}" stroke-width="{2.6 * s:.1f}"/>')
    out.append(f'<rect x="{bx - 35 * s:.1f}" y="{bt + 5 * s:.1f}" width="{20 * s:.1f}" height="{12 * s:.1f}" '
               f'rx="{3 * s:.1f}" fill="{ink}"/>')
    out.append(f'<rect x="{bx - 1.5 * s:.1f}" y="{bt + 7 * s:.1f}" width="{3 * s:.1f}" height="{8 * s:.1f}" '
               f'rx="{1.5 * s:.1f}" fill="{ink}"/>')

    sx = bx - 40 * s - 22 * s - 34 * s   # アンテナの左端
    bottom = mid + 11 * s
    for i, hh in enumerate((8, 13, 18, 22)):
        out.append(f'<rect x="{sx + i * 8.4 * s:.1f}" y="{bottom - hh * s:.1f}" width="{5 * s:.1f}" '
                   f'height="{hh * s:.1f}" rx="{1.6 * s:.1f}" fill="{ink}"/>')
    return ''.join(out)


def bottom_bar(x, y, w, h, ground, ink):
    """画面下のジェスチャー領域と、ホームインジケーター。"""
    s = w / 780.0
    iw, ih = 266 * s, 10 * s
    return (
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{ground}"/>'
        f'<rect x="{x + (w - iw) / 2:.1f}" y="{y + h - 16 * s - ih:.1f}" width="{iw:.1f}" '
        f'height="{ih:.1f}" rx="{ih / 2:.1f}" fill="{ink}" opacity="0.55"/>'
    )


def phone(x, y, w, radius, edge, shot_b64, chrome, ground_top, ground_bot):
    """1台ぶん。影 → 縁(またはベゼル) → 画面 → 上のバーと下のバー。

    chrome:
      'none' 撮影した画面だけ
      'bar'  上下のバーを足す
      'bezel' 上下のバー + 濃いベゼル + インカメラの穴
    """
    h_bar = round(w * BAR) if chrome != 'none' else 0
    h_bot = round(w * BOTTOM) if chrome != 'none' else 0
    shot_h = round(w * ASPECT)
    h = shot_h + h_bar + h_bot

    if chrome == 'bezel':
        bz = round(w * 0.019)
        frame = (
            f'<rect x="{x - bz}" y="{y - bz}" width="{w + 2 * bz}" height="{h + 2 * bz}" '
            f'rx="{radius + bz}" fill="#0F231D"/>'
        )
    else:
        frame = (
            f'<rect x="{x - edge}" y="{y - edge}" width="{w + 2 * edge}" height="{h + 2 * edge}" '
            f'rx="{radius + edge}" fill="{PAPER}"/>'
        )

    body = (
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{ground_top}"/>'
        f'<clipPath id="clip{x}_{y}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}"/></clipPath>'
        f'<g clip-path="url(#clip{x}_{y})">'
        f'<image href="data:image/png;base64,{shot_b64}" x="{x}" y="{y + h_bar}" '
        f'width="{w}" height="{shot_h}" preserveAspectRatio="none"/>'
        f'{status_bar(x, y, w, h_bar, ground_top, "#26302B") if h_bar else ""}'
        f'{bottom_bar(x, y + h_bar + shot_h, w, h_bot, ground_bot, "#26302B") if h_bot else ""}</g>'
    )
    island = ''
    if chrome == 'bezel':
        island = (
            f'<rect x="{x + w / 2 - 125 * w / 780:.1f}" y="{y + 22 * w / 780:.1f}" '
            f'width="{250 * w / 780:.1f}" height="{70 * w / 780:.1f}" '
            f'rx="{35 * w / 780:.1f}" fill="#050C09"/>'
        )
    return (
        f'<filter id="sh{x}" x="-25%" y="-15%" width="150%" height="130%">'
        f'<feDropShadow dx="0" dy="{round(h * 0.008)}" stdDeviation="{round(w * 0.026)}" '
        f'flood-color="#08170F" flood-opacity="0.42"/></filter>'
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{PAPER}" filter="url(#sh{x})"/>'
        f'{frame}{body}{island}'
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

    avail = h - top - bottom
    factor = ASPECT + (BAR + BOTTOM if CHROME != 'none' else 0)
    reserve = 0
    if CHROME == 'bezel':
        # ベゼルの幅は画面の幅から決まるので、2回まわして収める(枠の下の余白を本文と同じ129pxにする)
        for _ in range(2):
            reserve = round(round((avail - 2 * reserve) / factor) * 0.019)
    screen_w = round((avail - 2 * reserve) / factor)
    cap = round(w * 0.80)
    if screen_w > cap:
        screen_w = cap
    sx = round((w - screen_w) / 2)
    radius = round(screen_w * 0.13)
    edge = round(w * 0.005)

    head1, head2 = spec['head']
    assert width_of(head1, fs) < w - 2 * m, head1
    assert width_of(head2, fs) < w - 2 * m, head2
    assert width_of(spec['sub'], sub_fs) < w - 2 * m, spec['sub']

    art = phone(sx, top + reserve, screen_w, radius, edge, b64(spec['hero']), CHROME,
                TOP.get(spec['slot'], '#F3F1E9'), BOT.get(spec['slot'], '#FBFAF4'))

    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">
  <!-- 店頭スクリーンショット {w}x{h} / {spec['slot']}。画面は実装描画の撮影({spec['source']})。
       枠・見出し・副文・ステータスバーは当方が組んだもの。色はテーマA「宵の食卓」。 -->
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
        path = OUT / f'{label}-{spec["slot"]}{SUFFIX}.svg'
        path.write_text(build(spec, w, h))
print('wrote', len(list(OUT.glob('*.svg'))), 'svg')
