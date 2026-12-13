# Octonauts Mini Adventure

A mobile-friendly collection of ocean-themed mini-games for young children. Explore with the crew, complete activities, and collect sea-friend stickers.

**[Play the game](https://octonauts-mini-adventure.vercel.app/)**

This is an unofficial fan project inspired by Octonauts. It is not affiliated with the rights holders.

## Features

- Ten activities covering counting, matching, memory, searching, and touch interaction.
- Two age settings, spoken instructions, and an audio mute control.
- Collectible stickers and locally saved player profiles.
- Responsive layout, keyboard-accessible controls, and reduced-motion support.

## Run locally

The app is built with HTML, CSS, and JavaScript; no build step or package installation is required. Serve the project directory with any static server, for example:

```sh
python3 -m http.server 8765
```

Open `http://localhost:8765` in a browser. Google Fonts are loaded when available, with local font fallbacks.

## Project structure

- `index.html` — application screens and controls
- `styles.css` — responsive styles
- `app.js` — games, illustrations, audio, and saved progress
- `audio/` — spoken instructions and rewards
- `tools/` — utilities for generating voice clips and a single-file version

Voice clips can be regenerated using `tools/make_voice.py`; the script requires `edge-tts`, `ffmpeg`, and `ffprobe`.
