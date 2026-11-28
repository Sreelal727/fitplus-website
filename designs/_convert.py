"""Turn the Claude Design canvas files (*.dc.html) into pages that run on localhost.

Usage:  python3 website/designs/_convert.py <folder holding the canvas's project/*.dc.html files>

Each page keeps the design's markup and logic, swaps uploaded images for the site's own
files in ../assets, and runs on dc-lite.js instead of the canvas runtime.
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))

# uploaded canvas images -> files in website/assets
BLOBS = {
    "e8c617457e8ba5a73143442b6b6d953e": "brand/logo_dark.png",
    "7c0f973ba252d5c1710af8d7861ae6fc": "brand/logo_light.png",
    "c6b7deb462490d956551d7387e7c0dac": "home/hero.jpg",
    "805cfc9e43861f7678ab7d3b13a98d32": "home/pause.jpg",
    "8db81b851588a144235535c45b20e738": "studios/fitness.jpg",
    "203ee7f49a1c6b7c0d2b03b179c63b7e": "studios/skin.jpg",
    "f7706b7be09f0fe06b4d742f15cd130a": "studios/physio.jpg",
    "e8ac4e4b7a9e9c46644ef88de663ee5a": "studios/styling.jpg",
    "092fd1db9018cf1341f8272a6890adaa": "studios/cafe.jpg",
    "eea987ab00c862ca14ec64ca0d0ee44a": "studios/mind.jpg",
    "e1e593ca8eb33a3fe3105415bd30c124": "photos/massage.jpg",
    "01adf75ac28cec72dad9e82aaec4df1b": "media/leaves.jpg",
    "f0181190842956eec009e0b320e43b97": "team/muhammed-ali.jpg",
    "20e81e4b4c512d24082b43601792c1bb": "team/sharaf-mishal.jpg",
    "00609123d86779347541f693c00eaf27": "team/salmanul-faris.jpg",
    "f69f0ac659e4234ca3397bbed937e3fe": "team/mashood.jpg",
    "4f0197b7d00840dfc1cbf15eb6fc8d34": "team/sajeer.jpg",
    "ff4f4ae360884eb075b5c6dc9bf264ea": "team/shameer.jpg",
    "c984660ac9a528264b5bc5f201a7ad51": "team/shifa-gafoor.jpg",
}

# canvas file -> (local page, name)
PAGES = [
    ("Main", "sanctuary", "Sanctuary"),
    ("Clinic", "clinic", "Clinic"),
    ("Evergreen", "evergreen", "Evergreen"),
    ("Journal", "journal", "Journal"),
    ("Bento", "bento", "Bento"),
]

PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Fitplus · {name} (design option)</title>
<link rel="icon" href="../assets/brand/brandmark.png">
<style>body{{margin:0}}
.dc-back{{position:fixed;left:16px;bottom:16px;z-index:999;display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;background:rgba(20,20,19,.82);color:#fff;font:600 13px/1 system-ui,sans-serif;text-decoration:none;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}}
.dc-back:hover{{background:#141413;color:#fff}}</style>
</head>
<body>
<!-- converted from the Claude Design canvas "Fitplus Website Directions" by _convert.py; runs on dc-lite.js -->
<div id="app"></div>
<a class="dc-back" href="./">← All designs</a>
<template id="dc">{inner}</template>
{script}
<script src="dc-lite.js"></script>
</body>
</html>
"""


def blob(m):
    key = m.group(1)
    if key not in BLOBS:
        sys.exit(f"unknown canvas image {key}: add it to BLOBS")
    return "../assets/" + BLOBS[key]


def main(src):
    for canvas, slug, name in PAGES:
        with open(os.path.join(src, canvas + ".dc.html"), encoding="utf-8") as f:
            s = re.sub(r"/_blob/([0-9a-f]{32})", blob, f.read())
        inner = s[s.index("<x-dc>") + len("<x-dc>"): s.index("</x-dc>")]
        script = re.search(r'<script type="text/x-dc"[\s\S]*?</script>', s).group(0)
        out = os.path.join(HERE, slug + ".html")
        with open(out, "w", encoding="utf-8") as f:
            f.write(PAGE.format(name=name, inner=inner, script=script))
        print("wrote", os.path.relpath(out))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
