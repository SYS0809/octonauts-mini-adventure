#!/usr/bin/env python3
"""Build one self-contained HTML file (for Quick Share fallback deploys):
inlines styles.css, app.js, the icons, and every voice clip in audio/
as base64 data URIs. Multi-file hosting should serve the folder directly.

Usage: python3 tools/build_single_file.py [output.html]
"""
import base64
import pathlib
import re
import sys
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path("/tmp/octonauts-mini-adventure-single.html")


def png_data_uri(path: pathlib.Path) -> str:
    return "data:image/png;base64," + base64.b64encode(path.read_bytes()).decode()


def main():
    html = (ROOT / "index.html").read_text()
    css = (ROOT / "styles.css").read_text()
    js = (ROOT / "app.js").read_text()
    icon = (ROOT / "icon.svg").read_text()

    # embed every referenced voice clip as a data URI
    embedded = 0
    for mp3 in sorted((ROOT / "audio").glob("*.mp3")):
        rel = f"audio/{mp3.name}"
        if f'"{rel}"' in js:
            uri = "data:audio/mpeg;base64," + base64.b64encode(mp3.read_bytes()).decode()
            js = js.replace(f'"{rel}"', f'"{uri}"')
            embedded += 1

    html = html.replace('<link rel="stylesheet" href="styles.css">', f"<style>\n{css}\n</style>")
    html = html.replace('<script src="app.js"></script>', f"<script>\n{js}\n</script>")
    html = html.replace('<link rel="manifest" href="manifest.webmanifest">\n', "")
    html = html.replace(
        '<link rel="icon" href="icon.svg" type="image/svg+xml">',
        '<link rel="icon" href="data:image/svg+xml,' + urllib.parse.quote(icon) + '">',
    )

    apple_icon = ROOT / "apple-touch-icon.png"
    if apple_icon.exists():
        html = html.replace('href="apple-touch-icon.png"', f'href="{png_data_uri(apple_icon)}"')
    icon_192 = ROOT / "icon-192.png"
    if icon_192.exists():
        html = html.replace('href="icon-192.png"', f'href="{png_data_uri(icon_192)}"')

    assert 'href="styles.css"' not in html, "styles.css was not inlined"
    assert 'src="app.js"' not in html, "app.js was not inlined"
    assert "manifest.webmanifest" not in html, "manifest.webmanifest link was not removed"
    assert 'href="apple-touch-icon.png"' not in html, "apple-touch-icon.png was not inlined"
    assert 'href="icon-192.png"' not in html, "icon-192.png was not inlined"
    assert not re.search(r'"audio/[^"]+\.mp3"', html), "one or more audio/*.mp3 clips were not inlined"

    OUT.write_text(html)
    print(f"embedded {embedded} voice clips")
    print(f"wrote {OUT} ({OUT.stat().st_size/1024:.0f}KB)")


if __name__ == "__main__":
    main()
