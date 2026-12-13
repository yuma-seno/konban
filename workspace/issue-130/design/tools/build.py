#!/usr/bin/env python3
"""店頭用アセットを SVG で組む。

源はどれも実装物:
  - アイコン: assets/icon.png (1024x1024 実装済み) と、それを起こした icon.svg
  - 画面: npm run screens / screenshots / screenshots:shopping の出力 (780x1688)
  - マスコット: src/mascot のキーフレームを poseAt で評価した姿 (frames.json)

出力は out/ に置く。PNG は rasterize.mjs (resvg) が作る。
"""
import base64
import json
import pathlib

ROOT = pathlib.Path('/home/runner/work/konban/konban')
OUT = pathlib.Path('/tmp/atomaton-workspace/design/out')
OUT.mkdir(parents=True, exist_ok=True)

# テーマA「宵の食卓」のトークン (src/theme/index.ts) と実装済みアイコンの色。
GREEN = '#1F4D42'       # icon.png の地
CREAM = '#F3F1E9'       # 椀 / 画面の地
AMBER = '#E2B271'       # 月
SOFT = '#CFE0D5'        # 緑の上に置く補助文字
PAPER_SURFACE = '#FBFAF4'

FONT = 'Noto Sans JP'

MARK_PATH = 'M143 432.5H880C880 776.5 646 799.5 656 799.5H367C377 799.5 143 776.5 143 432.5Z'


def b64(path) -> str:
    return base64.b64encode(pathlib.Path(path).read_bytes()).decode('ascii')


def mark_group(scale: float, cx: float, cy: float) -> str:
    """icon.svg のマーク(月+椀)だけを、指定の縮尺・中心で置く。座標系は 1024 角。"""
    tx = cx - scale * 511.5
    ty = cy - scale * 512.0
    return (
        f'<g transform="translate({tx:.2f} {ty:.2f}) scale({scale:.5f})">'
        f'<circle cx="512" cy="432" r="208" fill="{AMBER}"/>'
        f'<path d="{MARK_PATH}" fill="{CREAM}"/>'
        f'</g>'
    )


# ---------------------------------------------------------------- アイコン

(OUT / 'icon.svg').write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
  <!-- コンバンのマーク。実装済み assets/icon.png をそのままベクターに起こしたもの。
       地 #1F4D42 / 椀 #F3F1E9 / 月 #E2B271。形は icon.png の画素から採り、
       実装の PNG と突き合わせて、輪郭のずれが 1024px で 3.3px 以内であることを確かめた。 -->
  <rect width="1024" height="1024" fill="{GREEN}"/>
  <circle cx="512" cy="432" r="208" fill="{AMBER}"/>
  <path d="{MARK_PATH}" fill="{CREAM}"/>
</svg>
''')

# ストア提出用のアイコンは、実装済み PNG をその大きさに落としたもの。
# (svg から描き直さない: 店に出す絵は実装と同じ絵であることを優先する。)
icon_png_b64 = b64(ROOT / 'assets/icon.png')
for size in (1024, 512, 48):
    (OUT / f'icon-{size}.svg').write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}">'
        f'<image href="data:image/png;base64,{icon_png_b64}" x="0" y="0" width="{size}" height="{size}"/>'
        f'</svg>\n'
    )

# Android アダプティブアイコン。前景は安全円(108dp 中の 66dp、中心 264px)に収める。
(OUT / 'adaptive-foreground.svg').write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 432">
  <!-- アダプティブアイコンの前景。108dp の画布のうち 66dp の安全円の内側(250/432px)に収まる大きさ。図案は実装のマークのまま。 -->
  {mark_group(250 / 737, 216, 216)}
</svg>
''')
(OUT / 'adaptive-background.svg').write_text(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 432">'
    f'<rect width="432" height="432" fill="{GREEN}"/></svg>\n'
)

# ---------------------------------------------------------------- フィーチャーグラフィック

(OUT / 'feature-graphic.svg').write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 500">
  <!-- Google Play のフィーチャーグラフィック 1024x500。地はアイコンの緑、マークは実装のもの。 -->
  <rect width="1024" height="500" fill="{GREEN}"/>
  {mark_group(0.42, 226.5, 250)}
  <text x="440" y="252" font-family="{FONT}" font-size="96" font-weight="700" fill="{CREAM}">コンバン</text>
  <rect x="440" y="284" width="96" height="6" rx="3" fill="{AMBER}"/>
  <text x="440" y="344" font-family="{FONT}" font-size="34" font-weight="500" fill="{SOFT}">今夜のごはんを、決めておく。</text>
</svg>
''')

# ---------------------------------------------------------------- スクリーンショット

SCREENS = {
    'home': pathlib.Path('/tmp/konban-screens/screens-today.png'),
    'shopping': pathlib.Path('/tmp/shots-shopping/06-shopping.png'),
    'nutrition': pathlib.Path('/tmp/shots-nutri2/today.png'),
    'pantry': pathlib.Path('/tmp/shots-shopping/07-pantry.png'),
}
COPY = {
    'home': ('今夜のごはん、', 'もう決まってる。', '1か月ぶんの献立を、栄養から組み立てています。'),
    'shopping': ('買うのは、', '3日分だけ。', '家にあるものは、リストから外れます。'),
    'nutrition': ('食べたものは、', '栄養になる。', '今日・今週・今月の3つで見ます。'),
    'pantry': ('家政にあるものは、', '買わなくていい。', '残りと期限は、推定で出しています。'),
}
COPY['pantry'] = ('家にあるものは、', '買わなくていい。', '残りと期限は、推定で出しています。')
ORDER = ['home', 'shopping', 'nutrition', 'pantry']
SOURCE = {  # どの実装描画を撮ったか(README と報告に書く)
    'home': 'npm run screens (?panel=today)',
    'shopping': 'npm run screenshots:shopping (screen=shopping)',
    'nutrition': 'scripts/screenshots.mjs (screen=today、2倍で撮り直し)',
    'pantry': 'npm run screenshots:shopping (screen=pantry)',
}

frames = {f'{f["motion"]}@{f["elapsedMs"]}': f['svg'] for f in json.load(open('/tmp/frames.json'))}
STRIP = ['peek@1200', 'peek@2400', 'peek@3600']  # のぞく: 顔が出る → わらう → 目をあける

SCREEN_W, SCREEN_H = 780, 1688


def strip(center_x: float, top: float, scale: float, gap: float) -> str:
    """マスコットの3コマを横に並べ、間に矢印を置く。

    1コマはホームのトップカードそのもの(342x196、角丸22)で、中に実装の舞台
    320x220 を 196/220 で縮めて置く。姿は `src/mascot` のキーフレームを
    `poseAt` で評価したもの。カードで切るので、椀の下端はアプリと同じく切れる。
    """
    card_w, card_h = 342 * scale, 196 * scale
    arrow = gap * 0.7
    total = card_w * len(STRIP) + (gap + arrow) * (len(STRIP) - 1)
    x = center_x - total / 2
    parts = []
    for i, key in enumerate(STRIP):
        parts.append(
            f'<clipPath id="card{i}"><rect x="{x:.1f}" y="{top:.1f}" '
            f'width="{card_w:.1f}" height="{card_h:.1f}" rx="{22 * scale:.1f}"/></clipPath>'
            f'<g clip-path="url(#card{i})">'
            f'<g transform="translate({x:.1f} {top:.1f}) scale({scale:.4f})">'
            f'<rect width="342" height="196" rx="22" fill="#2E6B5C"/>'
            f'<circle cx="272" cy="34" r="38" fill="#FFFFFF" fill-opacity="0.05"/>'
            f'<g transform="translate(28.45 0) scale(0.8909)">{frames[key]}</g>'
            f'</g></g>'
        )
        x += card_w
        if i < len(STRIP) - 1:
            ax, ay = x + gap / 2, top + card_h / 2
            parts.append(
                f'<path d="M{ax - 10:.1f} {ay - 12:.1f} L{ax + 10:.1f} {ay:.1f} '
                f'L{ax - 10:.1f} {ay + 12:.1f}" fill="none" stroke="{AMBER}" stroke-width="6" '
                f'stroke-linecap="round" stroke-linejoin="round"/>'
            )
            x += gap + arrow
    return ''.join(parts)


def screenshot(key: str, w: int, h: int) -> str:
    """1枚ぶんの店頭スクリーンショット。寸法だけを渡して、組は同じにする。"""
    head1, head2, sub = COPY[key]
    m = round(w * 0.10)
    fs = round(min(w * 0.0575, h * 0.0300))
    sub_fs = round(fs * 0.46)
    base1 = round(h * 0.083)
    base2 = base1 + round(fs * 1.30)
    rule_y = base2 + round(fs * 0.60)
    rule_h = max(4, round(fs * 0.082))
    sub_base = rule_y + round(fs * 0.95)
    sy = sub_base + round(h * 0.035)
    band = round(h * 0.115) if key == 'home' else round(h * 0.05)
    screen_h = h - sy - band
    screen_w = round(screen_h * SCREEN_W / SCREEN_H)
    cap = round(w * 0.78)
    if screen_w > cap:
        screen_w = cap
        screen_h = round(screen_w * SCREEN_H / SCREEN_W)
    sx = round((w - screen_w) / 2)
    radius = round(w * 0.033)
    edge = round(w * 0.006)

    art = ''
    if key == 'home':
        gap = round(w * 0.047)
        arrow = round(gap * 0.7)
        margin = round(w * 0.085)
        pose = round(
            min((band - round(h * 0.028)) / 196, (w - 2 * margin - 2 * (gap + arrow)) / (342 * 3)), 4
        )
        pose_top = sy + screen_h + round((band - 196 * pose) / 2)
        art = strip(w / 2, pose_top, pose, gap)

    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">
  <!-- 店頭スクリーンショット {w}x{h}。画面は実装描画の撮影({SOURCE[key]})。
       枠・見出し・マスコットの3コマは当方が組んだもの。色はテーマA「宵の食卓」。 -->
  <rect width="{w}" height="{h}" fill="{GREEN}"/>
  <text x="{m}" y="{base1}" font-family="{FONT}" font-size="{fs}" font-weight="700" fill="{CREAM}">{head1}</text>
  <text x="{m}" y="{base2}" font-family="{FONT}" font-size="{fs}" font-weight="700" fill="{CREAM}">{head2}</text>
  <rect x="{m}" y="{rule_y}" width="{round(w * 0.059)}" height="{rule_h}" rx="{rule_h // 2}" fill="{AMBER}"/>
  <text x="{m}" y="{sub_base}" font-family="{FONT}" font-size="{sub_fs}" font-weight="500" fill="{SOFT}">{sub}</text>
  <rect x="{sx + edge}" y="{sy + round(h * 0.007)}" width="{screen_w}" height="{screen_h}" rx="{radius}" fill="#000000" opacity="0.22"/>
  <rect x="{sx - edge}" y="{sy - edge}" width="{screen_w + 2 * edge}" height="{screen_h + 2 * edge}" rx="{radius + edge}" fill="{PAPER_SURFACE}"/>
  <clipPath id="screen"><rect x="{sx}" y="{sy}" width="{screen_w}" height="{screen_h}" rx="{radius}"/></clipPath>
  <g clip-path="url(#screen)">
    <image href="data:image/png;base64,{b64(SCREENS[key])}" x="{sx}" y="{sy}" width="{screen_w}" height="{screen_h}" preserveAspectRatio="none"/>
  </g>
  {art}
</svg>
'''


for i, key in enumerate(ORDER, start=1):
    for label, (w, h) in (('appstore', (1290, 2796)), ('play', (1080, 1920))):
        (OUT / f'{label}-{i}-{key}.svg').write_text(screenshot(key, w, h))

print('wrote', len(list(OUT.glob('*.svg'))), 'svg')
