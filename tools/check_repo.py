#!/usr/bin/env python3
"""Zero-dependency repository integrity check for Octonauts Mini Adventure.

Verifies HTML/PWA icon links, PNG icon dimensions, VOICE_CLIPS <-> audio/ <->
voice-manifest.json <-> make_voice.py parity, art/CSS/DOM wiring, and the
single-file HTML build output.
"""
import json
import pathlib
import re
import shutil
import struct
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent


def read_png_size(path: pathlib.Path) -> tuple[int, int]:
    data = path.read_bytes()
    assert data[:8] == b"\x89PNG\r\n\x1a\n", f"{path.name} is not a valid PNG"
    assert data[12:16] == b"IHDR", f"{path.name} missing IHDR chunk"
    return struct.unpack(">II", data[16:24])


def extract_block(source: str, start_marker: str, end_marker: str = "};") -> str:
    start = source.index(start_marker)
    end = source.index(end_marker, start)
    return source[start:end]


def main() -> int:
    errors: list[str] = []

    def check(cond: bool, msg: str) -> None:
        if not cond:
            errors.append(msg)

    required_files = [
        "index.html",
        "styles.css",
        "app.js",
        "manifest.webmanifest",
        "icon.svg",
        "apple-touch-icon.png",
        "icon-192.png",
        "icon-512.png",
        "audio/voice-manifest.json",
        "tools/make_voice.py",
        "tools/build_single_file.py",
    ]
    for rel in required_files:
        p = ROOT / rel
        check(p.exists() and p.stat().st_size > 0, f"missing or empty required file: {rel}")

    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "styles.css").read_text(encoding="utf-8")
    app = (ROOT / "app.js").read_text(encoding="utf-8")
    manifest = json.loads((ROOT / "manifest.webmanifest").read_text(encoding="utf-8"))
    voice_manifest = json.loads((ROOT / "audio/voice-manifest.json").read_text(encoding="utf-8"))
    make_voice = (ROOT / "tools/make_voice.py").read_text(encoding="utf-8")

    # 1. PWA & iOS icon checks
    expected_pngs = {
        "apple-touch-icon.png": (180, 180),
        "icon-192.png": (192, 192),
        "icon-512.png": (512, 512),
    }
    for name, dims in expected_pngs.items():
        actual = read_png_size(ROOT / name)
        check(actual == dims, f"{name} dimensions {actual} != expected {dims}")

    for icon in manifest.get("icons", []):
        src = icon.get("src", "")
        check(bool(src) and (ROOT / src).exists(), f"manifest icon missing on disk: {src}")

    for expected_tag in (
        'rel="manifest" href="manifest.webmanifest"',
        'rel="apple-touch-icon"',
        'href="apple-touch-icon.png"',
        'name="apple-mobile-web-app-capable" content="yes"',
        'href="icon-192.png"',
    ):
        check(expected_tag in html, f"index.html missing expected PWA/iOS tag: {expected_tag}")

    # 2. VOICE_CLIPS <-> audio/*.mp3 <-> voice-manifest.json <-> make_voice.py parity
    vc_block = extract_block(app, "const VOICE_CLIPS = {")
    vc_map = dict(re.findall(r'"([^"]+)":\s*"([^"]+)"', vc_block))
    on_disk = {f"audio/{p.name}" for p in (ROOT / "audio").glob("*.mp3") if p.stat().st_size > 0}
    manifest_map = {c["id"]: c["file"] for c in voice_manifest.get("clips", [])}
    make_voice_ids = set(re.findall(r'\(\s*"([^"]+)"\s*,', extract_block(make_voice, "CLIPS = [", "]")))

    check(set(vc_map.values()) <= on_disk, f"VOICE_CLIPS missing .mp3 on disk: {sorted(set(vc_map.values()) - on_disk)}")
    check(on_disk <= set(vc_map.values()), f"Unused .mp3 files in audio/: {sorted(on_disk - set(vc_map.values()))}")
    check(set(vc_map) == set(manifest_map), f"VOICE_CLIPS vs voice-manifest.json mismatch: {sorted(set(vc_map) ^ set(manifest_map))}")
    check(set(vc_map) == make_voice_ids, f"VOICE_CLIPS vs tools/make_voice.py CLIPS mismatch: {sorted(set(vc_map) ^ make_voice_ids)}")

    # 3. Games, sea friends, crew, art, CSS thumbnails, and DOM IDs
    friends_block = extract_block(app, "const SEA_FRIENDS = [", "];")
    friend_ids = re.findall(r'\{\s*id:\s*"([a-z]+)"', friends_block)
    crew_block = extract_block(app, "const CREW = [", "];")
    crew_ids = re.findall(r'\{\s*id:\s*"([a-z]+)"', crew_block)
    games_block = extract_block(app, "const GAMES = [", "];")
    game_ids = re.findall(r'\{\s*id:\s*"([a-z]+)"', games_block)
    game_hosts = re.findall(r'host:\s*"([a-z]+)"', games_block)
    game_stickers = re.findall(r'sticker:\s*"([a-z]+)"', games_block)
    game_thumbs = re.findall(r'thumb:\s*"([a-z0-9-]+)"', games_block)

    creature_art = set(re.findall(r"^\s{2}([a-z]+):\s*\(", extract_block(app, "const CREATURE_ART = {"), re.M))
    crew_art = set(re.findall(r"^\s{2}([a-z]+):\s*\(", extract_block(app, "const CREW_ART = {"), re.M))
    starters = set(re.findall(r"([a-z]+):\s*start[A-Z][a-zA-Z]+", extract_block(app, "const GAME_STARTERS = {")))
    css_thumbs = set(re.findall(r"\.(thumb-[a-z0-9-]+)\{", css))

    check(set(friend_ids) <= creature_art, f"SEA_FRIENDS missing CREATURE_ART: {sorted(set(friend_ids) - creature_art)}")
    check(set(crew_ids) <= crew_art, f"CREW missing CREW_ART: {sorted(set(crew_ids) - crew_art)}")
    check(set(game_hosts) <= crew_art, f"GAMES hosts missing CREW_ART: {sorted(set(game_hosts) - crew_art)}")
    check(set(game_stickers) <= set(friend_ids), f"GAMES stickers missing SEA_FRIENDS: {sorted(set(game_stickers) - set(friend_ids))}")
    check(set(game_ids) == starters, f"GAMES vs GAME_STARTERS mismatch: {sorted(set(game_ids) ^ starters)}")
    check(set(game_thumbs) <= css_thumbs, f"GAMES missing CSS .thumb-* classes: {sorted(set(game_thumbs) - css_thumbs)}")

    # The bonus challenges use the browser's speech synthesis for instructions.
    bonus_games = {"hello", "colors", "bubblesort", "shapes", "matching", "bigsmall", "patterns", "rescue", "moreless", "sequence"}
    for gid in set(game_ids) - bonus_games:
        check(f"inst-{gid}" in vc_map, f"Missing instruction voice clip: inst-{gid}")
    for fid in friend_ids:
        check(f"friend-{fid}" in vc_map, f"Missing friend voice clip: friend-{fid}")
        check(f"sticker-{fid}" in vc_map, f"Missing sticker voice clip: sticker-{fid}")
    for cid in crew_ids:
        check(f"crew-{cid}" in vc_map, f"Missing crew voice clip: crew-{cid}")

    html_ids = set(re.findall(r'id="([^"]+)"', html))
    dyn_ids = set(re.findall(r'id="([A-Za-z0-9_-]+)"', app))
    js_ids = set(re.findall(r'\$\(\s*"#([A-Za-z0-9_-]+)"', app))
    check(js_ids <= (html_ids | dyn_ids), f"app.js queries missing DOM IDs: {sorted(js_ids - html_ids - dyn_ids)}")

    # 4. Single-file build verification
    with tempfile.TemporaryDirectory() as tmp:
        out_html = pathlib.Path(tmp) / "single.html"
        proc = subprocess.run(
            [sys.executable, str(ROOT / "tools/build_single_file.py"), str(out_html)],
            capture_output=True,
            text=True,
        )
        check(proc.returncode == 0, f"build_single_file.py failed: {proc.stderr or proc.stdout}")
        if out_html.exists():
            built = out_html.read_text(encoding="utf-8")
            check(f"embedded {len(vc_map)} voice clips" in proc.stdout, f"Unexpected build_single_file output: {proc.stdout.strip()}")
            check(len(built) > 100_000, "Single-file HTML output unexpectedly small")

    # 5. JS syntax check via node --check or macOS JavaScriptCore (jsc)
    node = shutil.which("node")
    jsc = pathlib.Path("/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc")
    syntax_checked = ""
    if node:
        proc = subprocess.run([node, "--check", str(ROOT / "app.js")], capture_output=True, text=True)
        check(proc.returncode == 0, f"node --check app.js failed: {proc.stderr}")
        syntax_checked = " (+ node --check)"
    elif jsc.exists():
        proc = subprocess.run(
            [str(jsc), "-e", f"if (!checkSyntax({json.dumps(str(ROOT / 'app.js'))})) quit(1)"],
            capture_output=True,
            text=True,
        )
        check(proc.returncode == 0, f"jsc checkSyntax app.js failed: {proc.stderr or proc.stdout}")
        syntax_checked = " (+ jsc checkSyntax)"

    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1

    print(
        f"OK: {len(game_ids)} games, {len(friend_ids)} sea friends, "
        f"{len(vc_map)} voice clips, {len(expected_pngs)} PNG icons verified"
        + syntax_checked
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
