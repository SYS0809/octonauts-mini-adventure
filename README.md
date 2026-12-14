# Octonauts Mini Adventure

A mobile-friendly collection of mini-games for young children ages 4–8. Switch between 25 **Christmas Surprise** (holiday, STEM & A–Z / Terra-Gup) levels with Santa and 25 **Ocean Adventures** with the Octonauts crew!

**[Play the game](https://octonauts-mini-adventure.vercel.app/)**

This is an unofficial fan project inspired by Octonauts. It is not affiliated with the rights holders.

## Features

- Opens on **Christmas Surprise** (Levels 1–25: holiday classics 1–10, medium-to-hard STEM & boy-focused engineering games 11–19, and A–Z / Alpha-Beta / Terra-Gup missions 20–25 + reusable Jingle Bells & *"Ha ha ha, ho ho ho!"* landing audio) and **Christmas Stickers (`0/25`)** by default, with a top switcher for all 25 **Ocean Adventures** (`0/25` General stickers) with matching `en-IN-NeerjaNeural` spoken voice clips.
- Optional **Order** sequential unlock toggle (**Order 1–25** on both worlds) alongside open-play mode.
- Two age settings (`Ages 4–5` and `Ages 6–8`), matching `en-IN-NeerjaNeural` spoken instructions and celebrations across all 50 levels, plus an audio mute control.
- **Ask the Crew!** AI buddy & ocean riddles powered by Groq free tier (`openai/gpt-oss-20b` with automatic model fallback) via `api/crew-buddy.js`, with browser voice and automatic offline fallback.
- 25 collectible General sea-friend stickers and 25 **Christmas Stickers** (including **Mummy** at L9, **Daddy** at L10, STEM inventions 11–19, and **Gup A–Z / Terra-Gup / Mega Gup-Z** 20–25), plus locally saved player profiles with shareable links.
- Responsive layout, keyboard-accessible controls, and reduced-motion support.

## Levels 1–25

| Level | Game | Crew | Skill | Sticker |
|---|---|---|---|---|
| 1 | Deep Dive Rescue | Captain Barnacles | Driving & steering | Blue Whale |
| 2 | Count the Cookies | Peso | Counting 1–10 | Starfish |
| 3 | Who's Hiding? | Professor Inkling | Sea creatures | Seahorse |
| 4 | Find Irving! | Kwazii | Looking & searching | Irving the Giant Squid |
| 5 | Feed Irving | Professor Inkling | Waiting your turn | Octopus |
| 6 | Octo-Alert! | Dashi | Memory & listening | Jellyfish |
| 7 | Wash the Gup-A! | Tweak | Scrubbing clean | Penguin |
| 8 | Connect the Cables | Tweak | Matching plugs | Crab |
| 9 | Turtle Bubble Rings | Professor Inkling | Spotting & tapping | Sea Turtle |
| 10 | Shark Smile Check | Peso | Careful looking | Friendly Shark |
| 11 | Treasure Chest Sort | Kwazii | Color matching | Narwhal |
| 12 | Line Them Up! | Captain Barnacles | Small to big | Clownfish |
| 13 | Snap the Sea Friend! | Dashi | Camera timing | Dolphin |
| 14 | Spot the Different One! | Professor Inkling | Careful looking | Manta Ray |
| 15 | Catch the Pearls! | Tweak | Drag & catch | Sea Otter |
| 16 | Sea Friend Riddles | Captain Barnacles | Ocean facts | Harbor Seal |
| 17 | Colour Lab | Dashi | Mixing colours | Beluga Whale |
| 18 | Bubble Addition | Peso | Adding groups | Orca Whale |
| 19 | Shape Detective | Tweak | Shape properties | Pufferfish |
| 20 | Find My Twin | Professor Inkling | Careful matching | Spiny Lobster |
| 21 | Size Challenge | Captain Barnacles | Comparing sizes | Arctic Walrus |
| 22 | Pattern Puzzle | Dashi | Three-part patterns | Angelfish |
| 23 | Shadow Rescue | Kwazii | Silhouette matching | Spotted Ray |
| 24 | Bubble Comparison | Peso | Comparing groups | Gentle Manatee |
| 25 | Skip-counting Trail | Professor Inkling | Number patterns | Hermit Crab |

All 25 ocean levels award their own collectible General sea-friend sticker; existing saved progress remains attached to its original game.

## Christmas Surprise Levels 1–25

| Level | Game | Host | Skill / STEM Focus | Sticker |
|---|---|---|---|---|
| 1 | Decorate the Tree! | Tweak | Tree making | Starry Tree |
| 2 | Pack Santa's Gifts! | Santa Claus | Packing & bows | Wrapped Gift |
| 3 | Milk & Cookies | Santa Claus | Counting treats | Santa's Cookie |
| 4 | Jingle Bell Song | Dashi | Bell memory | Golden Bells |
| 5 | Find Rudolph! | Santa Claus | Snowy seek | Rudolph |
| 6 | Build a Snowman! | Peso | Size & dress | Frosty Snowman |
| 7 | Light the Village! | Professor Inkling | Matching lights | Fairy Lights |
| 8 | Catch the Presents! | Kwazii | Slide & catch | Holiday Stocking |
| 9 | Mummy's Surprise! | Santa Claus | Mummy's sleigh | Mummy |
| 10 | Santa & Daddy's Flight! | Santa Claus | Daddy finale | Daddy |
| 11 | Santa's Bot Lab | Tweak | Coding paths (STEM) | Helper Bot |
| 12 | North Pole Express | Captain Barnacles | Track rotation angles (STEM) | Turbo Train |
| 13 | Toy Rocket Launch | Kwazii | Fuel equations & thrust (STEM) | Booster Rocket |
| 14 | Workshop Gear Machine | Tweak | Gear ratios & spin (STEM) | Golden Gear |
| 15 | Build the Snow Bridge | Captain Barnacles | Mass balance & spans (STEM) | Snow Plough Truck |
| 16 | Santa's Power Grid | Dashi | AND/OR circuit switches (STEM) | Power Battery |
| 17 | Magnetic Crane Sort | Kwazii | Magnetism physics (STEM) | Super Magnet |
| 18 | North Pole Radar | Professor Inkling | X/Y Grid coordinates (STEM) | Radar Compass |
| 19 | Dino Fossil Excavator | Peso | Number logic & T-Rex build | Turbo T-Rex |
| 20 | Gup A–Z Hangar | Tweak | A–Z Gup sequencing & specs | Gup-A Holiday |
| 21 | Turbo Gup-B & Alpha Pod | Kwazii | High-speed 3-lane Alpha race | Turbo Gup-B |
| 22 | Gup-S Arctic Split | Captain Barnacles | Sub/Ski/Drill + thermal dial | Polar Gup-S |
| 23 | Terra-Gup Rescue | Captain Barnacles | TG-1/2/3 dispatch & launch angle | Terra-Gup 1 |
| 24 | Alpha & Beta Overdrive | Tweak | Even/Odd bay sort & launch code | Armored Gup-X |
| 25 | Mega Gup-Z Finale | Santa Claus | 5-Gup combine & meteor shield | Mega Gup-Z |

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
- `api/crew-buddy.js` — Vercel serverless Groq endpoint (uses `GROQ_API_KEY` env var on Vercel; falls back offline locally)
- `package.json` — Node ESM configuration for the serverless function
- `audio/` — spoken instructions and rewards
- `tools/` — utilities for generating voice clips, building a single-file version, and running integrity checks (`python3 tools/check_repo.py`)

Voice clips can be regenerated using `tools/make_voice.py`; the script requires `edge-tts`, `ffmpeg`, and `ffprobe`.
