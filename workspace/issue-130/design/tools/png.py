"""PNG を自前で解く (PIL も ImageMagick も無い環境のため)。8bit RGB/RGBA のみ。"""
import struct, zlib

def read_png(path):
    data = open(path, 'rb').read()
    assert data[:8] == b'\x89PNG\r\n\x1a\n', path
    pos = 8
    idat = b''
    w = h = bit = ctype = None
    while pos < len(data):
        length, = struct.unpack('>I', data[pos:pos+4])
        kind = data[pos+4:pos+8]
        body = data[pos+8:pos+8+length]
        pos += 12 + length
        if kind == b'IHDR':
            w, h, bit, ctype, _, _, interlace = struct.unpack('>IIBBBBB', body)
            assert bit == 8 and interlace == 0, (bit, interlace)
        elif kind == b'IDAT':
            idat += body
        elif kind == b'IEND':
            break
    channels = {0: 1, 2: 3, 4: 2, 6: 4}[ctype]
    raw = zlib.decompress(idat)
    stride = w * channels
    out = bytearray(h * stride)
    prev = bytearray(stride)
    p = 0
    for y in range(h):
        f = raw[p]; p += 1
        line = bytearray(raw[p:p+stride]); p += stride
        if f == 1:
            for i in range(channels, stride):
                line[i] = (line[i] + line[i-channels]) & 0xFF
        elif f == 2:
            for i in range(stride):
                line[i] = (line[i] + prev[i]) & 0xFF
        elif f == 3:
            for i in range(stride):
                left = line[i-channels] if i >= channels else 0
                line[i] = (line[i] + ((left + prev[i]) >> 1)) & 0xFF
        elif f == 4:
            for i in range(stride):
                a = line[i-channels] if i >= channels else 0
                b = prev[i]
                c = prev[i-channels] if i >= channels else 0
                pa, pb, pc = abs(b-c), abs(a-c), abs(a+b-2*c)
                pr = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                line[i] = (line[i] + pr) & 0xFF
        out[y*stride:(y+1)*stride] = line
        prev = line
    return w, h, channels, bytes(out)

def pixel(img, x, y):
    w, h, c, buf = img
    i = (y*w + x) * c
    return tuple(buf[i:i+3])

if __name__ == '__main__':
    import sys
    img = read_png(sys.argv[1])
    w, h, c, _ = img
    print(sys.argv[1], w, h, 'channels', c)
    from collections import Counter
    cnt = Counter(pixel(img, x, y) for y in range(0, h, 4) for x in range(0, w, 4))
    for col, n in cnt.most_common(8):
        print('  #%02X%02X%02X' % col, n)
