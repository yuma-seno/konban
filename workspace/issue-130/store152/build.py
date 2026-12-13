#!/usr/bin/env python3
"""#152 ストア画像の1枚目(今日ホーム)を SVG で組む。

前回(#150)の枠を土台にしているが、次の2点を変えた:
  - 見出しを大きくした(店頭の一覧では幅200pxほどで表示されるので、見出しが読めるかが先)。
  - 画面下のマスコット3コマを外した。1枚目は画面の中にマスコットが大きく出るので、
    下の3コマは同じものの繰り返しになり、縮小表示では点にしかならない。
画面は実装描画の撮影(npm run screens ?panel=today)。色はテーマA「宵の食卓」。
"""
import base64
import pathlib

ROOT = pathlib.Path('/home/runner/work/konban/konban')
OUT = pathlib.Path('/tmp/atomaton-workspace/store152/out')
OUT.mkdir(parents=True, exist_ok=True)
SHOT = pathlib.Path('/tmp/atomaton-workspace/store152/shots/screens-today.png')

GREEN = '#1F4D42'
CREAM = '#F3F1E9'
AMBER = '#E2B271'
SOFT = '#D7E6DC'   # 前回 #CFE0D5。緑地の上で少し明るくした(縮小表示での読みやすさ)
PAPER = '#FBFAF4'
FONT = 'Noto Sans JP'

SCREEN_W, SCREEN_H = 780, 1688

HEAD = ['1か月ぶんの献立を、', '先に組みます。']
SUB = '開いたときには、朝・昼・夕が決まっています。'


def b64(path) -> str:
    return base64.b64encode(pathlib.Path(path).read_bytes()).decode('ascii')


def estimate(text: str, size: float) -> float:
    """幅の当たり。和文は1em、英数と約物は0.55em で見積もる。"""
    total = 0.0
    for ch in text:
        total += 0.55 if ord(ch) < 0x2000 else 1.0
    return total * size


def shot(w: int, h: int, moon: bool = False) -> str:
    m = round(w * 0.10)
    fs = round(w * 0.066)
    sub_fs = round(w * 0.028)
    base1 = round(h * 0.078)
    base2 = base1 + round(fs * 1.26)
    rule_y = base2 + round(fs * 0.56)
    rule_h = max(5, round(fs * 0.08))
    sub_base = rule_y + round(fs * 0.92)
    sy = sub_base + round(h * 0.036)
    bottom = round(h * 0.055)
    screen_h = h - sy - bottom
    screen_w = round(screen_h * SCREEN_W / SCREEN_H)
    cap = round(w * 0.80)
    if screen_w > cap:
        screen_w = cap
        screen_h = round(screen_w * SCREEN_H / SCREEN_W)
    sx = round((w - screen_w) / 2)
    radius = round(w * 0.033)
    edge = round(w * 0.005)

    for label, text in (('head1', HEAD[0]), ('head2', HEAD[1])):
        assert estimate(text, fs) < w - 2 * m, (label, estimate(text, fs))
    assert estimate(SUB, sub_fs) < w - 2 * m, estimate(SUB, sub_fs)

    glow = (
        f'\n  <circle cx="{round(w * 0.86)}" cy="{round(h * 0.055)}" r="{round(w * 0.30)}" fill="{AMBER}" opacity="0.10"/>'
        if moon else ''
    )
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">
  <!-- 店頭スクリーンショット {w}x{h}。今日ホームの実装描画(npm run screens ?panel=today)、
       12月12日。枠・見出しは当方が組んだもの。色はテーマA「宵の食卓」。 -->
  <rect width="{w}" height="{h}" fill="{GREEN}"/>{glow}
  <text x="{m}" y="{base1}" font-family="{FONT}" font-size="{fs}" font-weight="700" fill="{CREAM}">{HEAD[0]}</text>
  <text x="{m}" y="{base2}" font-family="{FONT}" font-size="{fs}" font-weight="700" fill="{CREAM}">{HEAD[1]}</text>
  <rect x="{m}" y="{rule_y}" width="{round(w * 0.062)}" height="{rule_h}" rx="{rule_h // 2}" fill="{AMBER}"/>
  <text x="{m}" y="{sub_base}" font-family="{FONT}" font-size="{sub_fs}" font-weight="500" fill="{SOFT}">{SUB}</text>
  <rect x="{sx + edge}" y="{sy + round(h * 0.006)}" width="{screen_w}" height="{screen_h}" rx="{radius}" fill="#000000" opacity="0.22"/>
  <rect x="{sx - edge}" y="{sy - edge}" width="{screen_w + 2 * edge}" height="{screen_h + 2 * edge}" rx="{radius + edge}" fill="{PAPER}"/>
  <clipPath id="screen"><rect x="{sx}" y="{sy}" width="{screen_w}" height="{screen_h}" rx="{radius}"/></clipPath>
  <g clip-path="url(#screen)">
    <image href="data:image/png;base64,{b64(SHOT)}" x="{sx}" y="{sy}" width="{screen_w}" height="{screen_h}" preserveAspectRatio="none"/>
  </g>
</svg>
'''


for name, (w, h) in (('appstore-1-home', (1290, 2796)), ('play-1-home', (1080, 1920))):
    path = OUT / f'{name}.svg'
    path.write_text(shot(w, h))
    print(path, path.stat().st_size)
    path = OUT / f'{name}-moon.svg'
    path.write_text(shot(w, h, moon=True))
