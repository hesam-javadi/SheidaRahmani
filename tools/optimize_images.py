#!/usr/bin/env python3
"""Dev-only image pipeline (not needed to build or serve the site).

For every source WebP in assets/img/ (not the generated variants):
  * writes resized variants `<name>-600` and `<name>-900` (WebP + AVIF) when the
    source is clearly wider, for srcset (Designer 3, rule 3.7: 600/900/full);
  * writes an AVIF twin of the full-size WebP (about half the bytes at the same look);
  * refreshes src/images.json:
      name -> [width, height, webp bytes, avif bytes, [variant widths]]
    [0] and [1] stay width/height, so content.mjs's img() keeps working.

Needs Pillow >= 11 with AVIF support:  python3 -m pip install pillow
Run from the repo root:                python3 tools/optimize_images.py
Delete a variant file to force it to be rebuilt.
"""
import json
import re
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / 'assets' / 'img'
MANIFEST = ROOT / 'src' / 'images.json'

WIDTHS = (600, 900)
AVIF_QUALITY = 50  # checked by eye on UI screenshots with small Persian text
WEBP_QUALITY = 80
VARIANT = re.compile('-(' + '|'.join(map(str, WIDTHS)) + ')$')  # name-600, name-900
SCAFFOLDING = ('thumb-',)  # chooser thumbnails: review-only, no variants or AVIF
LEGACY = '-sm'  # demo-only cover variants, kept as plain WebP for the demos


def save_pair(im: Image.Image, stem: str) -> None:
    webp, avif = IMG / f'{stem}.webp', IMG / f'{stem}.avif'
    if not webp.exists():
        im.save(webp, quality=WEBP_QUALITY, method=6)
        print('webp', webp.name)
    if not avif.exists():
        im.save(avif, quality=AVIF_QUALITY, speed=4)
        print('avif', avif.name)


def main() -> None:
    sources = [p for p in sorted(IMG.glob('*.webp')) if not VARIANT.search(p.stem)]
    manifest = {}
    for src in sources:
        stem = src.stem
        with Image.open(src) as im:
            im.load()
            w, h = im.size
            if stem.startswith(SCAFFOLDING) or stem.endswith(LEGACY):
                manifest[stem] = [w, h, src.stat().st_size, None, []]
                continue
            save_pair(im, stem)  # AVIF twin of the full size
            widths = []
            for target in WIDTHS:
                if w > target * 1.15:  # skip variants that barely save anything
                    small = im.resize((target, round(h * target / w)), Image.LANCZOS)
                    save_pair(small, f'{stem}-{target}')
                    widths.append(target)
            manifest[stem] = [w, h, src.stat().st_size, src.with_suffix('.avif').stat().st_size, widths]

    MANIFEST.write_text(json.dumps(manifest, indent=1) + '\n')
    pairs = [v for v in manifest.values() if v[3]]
    webp, avif = sum(v[2] for v in pairs), sum(v[3] for v in pairs)
    print(f'{len(pairs)} images: full-size webp {webp / 1024:.0f} KB, avif {avif / 1024:.0f} KB '
          f'({100 - avif * 100 / webp:.0f}% smaller)')


if __name__ == '__main__':
    main()
