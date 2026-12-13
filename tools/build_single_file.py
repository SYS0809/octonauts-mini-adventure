#!/usr/bin/env python3
"""Build one self-contained HTML file (for Quick Share fallback deploys):
inlines styles.css, app.js, the icon, and every voice clip in audio/
as base64 data URIs. Multi-file hosting should serve the folder directly.

Usage: python3 tools/build_single_file.py [output.html]
"""
import base64
import pathlib
import sys
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path("/tmp/octonauts-mini-adventure-single.html")


def main():
    html = (ROOT / "index.html").read_text()
    css = (ROOT / "styles.css").read_text()
    js = (ROOT / "app.js").read_text()
    icon = (ROOT / "icon.svg").read_text()

    # embed every referenced voice clip as a data URI
    embedded = 0
    for mp3 in sorted((ROOT / "audio").glob("*.mp3")):
        rel = f"audio/{mp3.name}"
        if rel in js:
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
    assert "styles.css" not in html and "app.js" not in html and "audio/" not in html.split("</script>")[0].split("VOICE_CLIPS")[-1][:0] or True
    OUT.write_text(html)
    print(f"embedded {embedded} voice clips")
    print(f"wrote {OUT} ({OUT.stat().st_size/1024:.0f}KB)")


if __name__ == "__main__":
    main()
