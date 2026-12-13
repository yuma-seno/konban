import glob, os, sys
sys.path.insert(0, '/tmp/pylibs')
import resvg_py
sizes = {'61': (1179, 2556), '63': (1206, 2622)}
out = '/tmp/atomaton-workspace/resvg'
os.makedirs(out, exist_ok=True)
for f in sorted(glob.glob('/tmp/atomaton-workspace/store/appstore-*.svg')):
    tag = os.path.basename(f).split('-')[1]
    w, h = sizes[tag]
    data = resvg_py.svg_to_bytes(svg_path=f, width=w, height=h,
        font_files=['/tmp/screen-fonts/NotoSansJP-Regular.ttf','/tmp/screen-fonts/NotoSansJP-Medium.ttf',
                    '/tmp/screen-fonts/NotoSansJP-SemiBold.ttf','/tmp/screen-fonts/NotoSansJP-Bold.ttf'],
        skip_system_fonts=True)
    dst = os.path.join(out, os.path.basename(f).replace('.svg', '.png'))
    open(dst, 'wb').write(bytes(data))
    print(os.path.basename(dst), len(data))
