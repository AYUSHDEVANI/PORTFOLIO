"""Prepare a small, progressively ordered WebP stream for fast scrolls."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import cv2 as cv
cv.setNumThreads(1)
def encode(i):
    src=cv.imread(f'public/frames/{i:04}.webp')
    frame=cv.resize(src,(640,360),interpolation=cv.INTER_AREA)
    ok,buf=cv.imencode('.webp',frame,[cv.IMWRITE_WEBP_QUALITY,74])
    assert ok
    return buf.tobytes()
dest=Path('public/motion')
dest.mkdir(exist_ok=True)
with ThreadPoolExecutor(4) as workers:
    for offset in (0,4,2,6,1,5,3,7):
        data=b''.join(workers.map(encode,range(offset,576,8)))
        (dest/f'{offset}.bin').write_bytes(data)
        print(offset,len(data),flush=True)
