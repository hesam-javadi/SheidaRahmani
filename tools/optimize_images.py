#!/usr/bin/env python3
"""Dev-only image pipeline (not needed to build or serve the site).

For every WebP in assets/img/:
  * writes a smaller "-sm" WebP for wide case-study shots and the portrait, so
    templates can offer srcset;
  * writes an AVIF twin of every WebP (about 40-55% smaller at the same look);
  * refreshes src/images.json: name -> [width, height, webp bytes, avif bytes].

Needs Pillow >= 11 with AVIF support:  python3 -m pip install pillow
Run from the repo root:                python3 tools/optimize_images.py
"""
import json
import os
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / 'assets' / 'img'
MANIFEST = ROOT / 'src' / 'images.json'

AVIF_QUALITY = 50  # checked by eye on UI screenshots with small Persian text
WEBP_QUALITY = 78
SMALL_WIDTH = {'portrait': 600}  # per-image override
SMALL_DEFAULT = 960  # for case-study shots 1200px wide and up
SKIP_SMALL = ('thumb-',)  # chooser thumbnails are review scaffolding


def needs_small(stem: str, width: int) -> int | None:
    if stem.endswith('-sm') or stem.startswith(SKIP_SMALL) or stem.endswith('-cover'):
        return None  # covers already ship a -sm variant
    target = SMALL_WIDTH.get(stem, SMALL_DEFAULT)
    return target if width > target * 1.15 else None


def main() -> None:
    for src in sorted(IMG.glob('*.webp')):
        stem = src.stem
        with Image.open(src) as im:
            target = needs_small(stem, im.width)
            if target:
                small = IMG / f'{stem}-sm.webp'
                if not small.exists():
                    h = round(im.height * target / im.width)
                    im.resize((target, h), Image.LANCZOS).save(small, quality=WEBP_QUALITY, method=6)
                    print('small', small.name, target, h)

    manifest = {}
    for src in sorted(IMG.glob('*.webp')):
        stem, avif = src.stem, src.with_suffix('.avif')
        with Image.open(src) as im:
            if stem.startswith(SKIP_SMALL):
                manifest[stem] = [im.width, im.height, src.stat().st_size, None]
                continue
            if not avif.exists():
                im.save(avif, quality=AVIF_QUALITY, speed=4)
                print('avif ', avif.name)
            manifest[stem] = [im.width, im.height, src.stat().st_size, avif.stat().st_size]

    MANIFEST.write_text(json.dumps(manifest, indent=1) + '\n')
    pairs = [v for v in manifest.values() if v[3]]
    webp, av = sum(v[2] for v in pairs), sum(v[3] for v in pairs)
    print(f'{len(pairs)} images with AVIF: webp {webp/1024:.0f} KB, avif {av/1024:.0f} KB ({100 - av*100/webp:.0f}% smaller)')


if __name__ == '__main__':
    main()
