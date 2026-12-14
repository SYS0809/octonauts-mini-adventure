#!/usr/bin/env python3
"""
Generate kid-friendly voice clips for Octonauts Mini Adventure.

Clips use an edge-tts voice, with silence trimming and loudness normalization via ffmpeg. Durations are measured with ffprobe.

Usage:
  python3 tools/make_voice.py [--voice en-IN-NeerjaNeural] [--rate -8%]
Writes clips to ../audio/<id>.mp3 relative to this file's project root.
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import time

PROJECT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(PROJECT, "audio")


def find_bin(name, fallbacks):
    found = shutil.which(name)
    if found:
        return found
    for fb in fallbacks:
        if os.path.exists(fb):
            return fb
    raise RuntimeError(f"Required binary '{name}' not found on PATH.")


CLIPS = [
    # game instructions (id inst-<game>)
    ("inst-dive", "Help Captain Barnacles! Drag the Gup-A to collect all the stars."),
    ("inst-count", "Tap each fish cookie to count it. Then tap the right number!"),
    ("inst-silhouette", "A sea friend is hiding in shadow. Can you guess who it is?"),
    ("inst-hide", "Irving is hiding! Tap the seaweed, rocks and shells to find him."),
    ("inst-feed", "Tap the cookie when Irving's mouth is wide open!"),
    ("inst-memory", "Watch and listen... then copy Dashi's light pattern!"),
    ("inst-wash", "Oh no, the Gup-A is covered in ink! Rub the spots to wash it clean."),
    ("inst-cables", "Help Tweak! Tap a plug, then tap the matching socket."),
    ("inst-bubbles", "Pop the bubbles with the starfish inside. Turtle is watching!"),
    ("inst-teeth", "Tap each dirty tooth to make the friendly shark smile sparkly!"),
    ("inst-treasure", "Ahoy! Tap the chest that matches each shiny treasure!"),
    ("inst-sizes", "Help Captain Barnacles! Tap the sea friends from smallest to biggest."),
    ("inst-photo", "Wait until the right sea friend swims into the camera frame, then tap Snap!"),
    ("inst-oddone", "Look closely at the sea friends! Tap the one that is different."),
    ("inst-catch", "Drag the basket left and right to catch the falling ocean pearls!"),
    # counting numbers (num-1 .. num-10)
    ("num-1", "One!"), ("num-2", "Two!"), ("num-3", "Three!"), ("num-4", "Four!"),
    ("num-5", "Five!"), ("num-6", "Six!"), ("num-7", "Seven!"), ("num-8", "Eight!"),
    ("num-9", "Nine!"), ("num-10", "Ten!"),
    # creature name + fact (friend-<id>) — silhouette rewards
    ("friend-whale", "Blue Whale! The biggest animal in the whole ocean!"),
    ("friend-turtle", "Sea Turtle! Swims slowly and takes deep breaths at the top."),
    ("friend-crab", "Crab! Walks sideways and loves to hide under rocks."),
    ("friend-octopus", "Octopus! Has eight arms and can squeeze itself very small!"),
    ("friend-jellyfish", "Jellyfish! No brain and no bones. Just floats and glows!"),
    ("friend-seahorse", "Seahorse! Daddy seahorses carry the babies in a tummy pocket!"),
    ("friend-starfish", "Starfish! Has five arms, and can grow a new one!"),
    ("friend-shark", "Friendly Shark! A gentle story shark with a happy smile."),
    ("friend-penguin", "Penguin! Cannot fly, but swims like a rocket!"),
    ("friend-squid", "Irving the Giant Squid! Professor Inkling's cousin. He was just hungry!"),
    ("friend-narwhal", "Narwhal! The unicorn of the sea! Its long tusk is actually a giant tooth."),
    ("friend-clownfish", "Clownfish! Lives safely inside stinging sea anemones!"),
    ("friend-dolphin", "Dolphin! Swims in playful pods and talks with clicks and whistles!"),
    ("friend-manta", "Manta Ray! Glides gracefully through the ocean like an underwater bird!"),
    ("friend-otter", "Sea Otter! Holds hands with a friend while floating so they stay together!"),
    ("friend-seal", "Harbor Seal! Bounces playfully on waves and claps its flippers when happy!"),
    ("friend-beluga", "Beluga Whale! Known as the sea canary because it loves to sing and whistle!"),
    ("friend-orca", "Orca Whale! Swims together in loving family pods across the ocean!"),
    ("friend-puffer", "Pufferfish! Puffs up like a bouncy spiky balloon when surprised!"),
    ("friend-lobster", "Spiny Lobster! Uses long feelers to explore rocky caves at night!"),
    ("friend-walrus", "Arctic Walrus! Has long white tusks and whiskers for finding shells!"),
    ("friend-angelfish", "Rainbow Angelfish! Glides gracefully through coral gardens with bright stripes!"),
    ("friend-stingray", "Spotted Ray! Flaps wide wings as it dances softly over sandy seabeds!"),
    ("friend-manatee", "Gentle Manatee! Munches peaceful sea grass while taking cozy naps in warm water!"),
    ("friend-hermit", "Hermit Crab! Carries a cozy spiraled shell home right on its back!"),
    # sticker celebrations (sticker-<id>) — win moments
    ("sticker-whale", "Great job! You earned the Blue Whale sticker!"),
    ("sticker-starfish", "Great job! You earned the Starfish sticker!"),
    ("sticker-seahorse", "Great job! You earned the Seahorse sticker!"),
    ("sticker-squid", "Great job! You found Irving! You earned the Giant Squid sticker!"),
    ("sticker-octopus", "Great job! You earned the Octopus sticker!"),
    ("sticker-jellyfish", "Great job! You earned the Jellyfish sticker!"),
    # replay-bonus stickers (second win of a game)
    ("sticker-shark", "Great job! You earned the Friendly Shark sticker!"),
    ("sticker-turtle", "Great job! You earned the Sea Turtle sticker!"),
    ("sticker-crab", "Great job! You earned the Crab sticker!"),
    ("sticker-penguin", "Great job! You earned the Penguin sticker!"),
    ("sticker-narwhal", "Great job! You earned the Narwhal sticker!"),
    ("sticker-clownfish", "Great job! You earned the Clownfish sticker!"),
    ("sticker-dolphin", "Great job! You earned the Dolphin sticker!"),
    ("sticker-manta", "Great job! You earned the Manta Ray sticker!"),
    ("sticker-otter", "Great job! You earned the Sea Otter sticker!"),
    ("sticker-seal", "Great job! You earned the Harbor Seal sticker!"),
    ("sticker-beluga", "Great job! You earned the Beluga Whale sticker!"),
    ("sticker-orca", "Great job! You earned the Orca Whale sticker!"),
    ("sticker-puffer", "Great job! You earned the Pufferfish sticker!"),
    ("sticker-lobster", "Great job! You earned the Spiny Lobster sticker!"),
    ("sticker-walrus", "Great job! You earned the Arctic Walrus sticker!"),
    ("sticker-angelfish", "Great job! You earned the Rainbow Angelfish sticker!"),
    ("sticker-stingray", "Great job! You earned the Spotted Ray sticker!"),
    ("sticker-manatee", "Great job! You earned the Gentle Manatee sticker!"),
    ("sticker-hermit", "Great job! You earned the Hermit Crab sticker!"),
    # crew introductions (crew-<id>)
    ("crew-barnacles", "Captain Barnacles the polar bear drives the Gup-A and leads every rescue!"),
    ("crew-kwazii", "Kwazii the cat kitten loves pirate stories and exciting missions!"),
    ("crew-peso", "Peso the penguin is the medic. He helps every hurt sea creature!"),
    ("crew-inkling", "Professor Inkling the octopus studies the ocean and loves old photos."),
    ("crew-tweak", "Tweak the rabbit is the engineer. She fixes everything with gadgets!"),
    ("crew-dashi", "Dashi the dog works the computers and takes pictures of creatures."),
    # one-off encouragements
    ("found", "Found you, Irving!"),
    # Christmas Surprise crew + game instructions (inst-x*) + celebrations (xwin-x*)
    ("crew-santa", "Santa Claus rides his sleigh with Rudolph to bring Christmas gifts, music, and cheer!"),
    ("inst-xtree", "Let's make the Christmas tree shine! Tap ornaments to hang them on the tree, then place the golden star on top!"),
    ("inst-xgift", "Help Santa pack the presents! Tap the box that matches each toy, then tie a sparkly bow!"),
    ("inst-xcookies", "Tap cookies onto Santa's plate to count them, then tap Santa's snack when he opens wide!"),
    ("inst-xbell", "Listen to the jingle bells ring... then tap the bells in the same musical order!"),
    ("inst-xreindeer", "Santa's reindeer are hiding in the snow! Tap the snowy spots to find Rudolph and his friends!"),
    ("inst-xsnowman", "Build a jolly snowman! Stack the snowballs from biggest to smallest, then add his nose, scarf, and hat!"),
    ("inst-xlights", "Help light up the Christmas village! Tap a glowing plug, then tap its matching bulb socket!"),
    ("inst-xstocking", "Slide the stocking left and right to catch all the falling Christmas gifts and candy canes!"),
    ("inst-xsleigh", "Help Santa pack special Christmas surprises for Mummy! Put each gift into its matching sleigh sack!"),
    ("inst-xchimney", "Fly Santa and Daddy's sleigh across the starry sky! Drop presents down every glowing chimney!"),
    ("xwin-xtree", "Hurray! What a sparkly Christmas tree! You earned the Starry Tree keepsake!"),
    ("xwin-xgift", "Ho ho ho! Every gift is packed and bowed! You earned the Gift Box keepsake!"),
    ("xwin-xcookies", "Yum yum! Santa loved the milk and cookies! You earned the Gingerbread keepsake!"),
    ("xwin-xbell", "Ding dong merrily! What a joyful song! You earned the Jingle Bells keepsake!"),
    ("xwin-xreindeer", "You found Rudolph and the reindeer! Now Santa can fly! You earned the Rudolph keepsake!"),
    ("xwin-xsnowman", "Look at that jolly snowman! You earned the Frosty Snowman keepsake!"),
    ("xwin-xlights", "So bright and cozy! The village is glowing! You earned the Fairy Lights keepsake!"),
    ("xwin-xstocking", "Woohoo! Your stocking is full of treats! You earned the Stocking keepsake!"),
    ("xwin-xsleigh", "Ho ho ho! Mummy will love her Christmas surprise! You earned the Mummy Christmas sticker!"),
    ("xwin-xchimney", "Ho ho ho! Merry Christmas! You helped Santa and earned the Daddy Christmas sticker!"),
    ("win-hello", "Sea friend expert! You solved the ocean riddles and got to know our sea friends!"),
    ("win-colors", "Colour lab complete! You mixed the colours and made the ocean brighter!"),
    ("win-bubblesort", "Bubble maths champion! You counted and added the bubbly groups together!"),
    ("win-shapes", "Shape detective! You followed the clues and found the ocean shapes!"),
    ("win-matching", "Perfect match! You spotted every sea friend and found their twin!"),
    ("win-bigsmall", "Super size sorter! You compared the sea friends from smallest to biggest!"),
    ("win-patterns", "Pattern explorer! You followed the repeating shapes and cracked the pattern!"),
    ("win-rescue", "Shadow detective! You looked closely and found the friends hiding in the shadows!"),
    ("win-moreless", "Bubble comparison complete! You counted carefully and compared the bubble groups!"),
    ("win-sequence", "Number trail complete! You followed the number patterns all the way to the end!"),
    ("inst-hello", "Listen to the clue and find the sea friend it describes."),
    ("inst-colors", "Which colour do the two paints make together?"),
    ("inst-bubblesort", "Count both groups of bubbles and add them together."),
    ("inst-shapes", "Use the clue about sides and corners to identify the shape."),
    ("inst-matching", "Look carefully at the sea friend and find its match among four choices."),
    ("inst-bigsmall", "Choose the smallest, biggest, or middle-sized sea friend."),
    ("inst-patterns", "Look carefully at the three-shape pattern. What comes next?"),
    ("inst-rescue", "A friend is hiding in the shadows! Match the outline to the right creature."),
    ("inst-moreless", "Count carefully and pick the group with more or fewer bubbles."),
    ("inst-sequence", "Follow the number pattern and work out which number comes next."),
    ("bonus-fact-whale", "The biggest animal in the whole ocean!"),
    ("bonus-fact-starfish", "Has 5 arms, and can grow a new one!"),
    ("bonus-fact-octopus", "Has 8 arms and can squeeze itself very small!"),
    ("bonus-fact-penguin", "Cannot fly, but swims like a rocket!"),
    ("bonus-fact-crab", "Walks sideways and loves to hide under rocks."),
    ("bonus-fact-turtle", "Swims slowly and takes deep breaths at the top."),
    ("bonus-fact-shark", "A gentle story shark with a happy smile."),
    ("bonus-fact-narwhal", "The unicorn of the sea! Its long tusk is actually a giant tooth."),
    ("bonus-fact-clownfish", "Lives safely inside stinging sea anemones!"),
    ("bonus-fact-dolphin", "Swims in playful pods and talks with clicks and whistles!"),
    ("bonus-fact-manta", "Glides gracefully through the ocean like an underwater bird!"),
    ("bonus-fact-otter", "Holds hands with a friend while floating so they stay together!"),
    ("mix-green", "Blue and yellow make which colour?"),
    ("mix-purple", "Red and blue make which colour?"),
    ("mix-orange", "Red and yellow make which colour?"),
    ("mix-pink", "Red and white make which colour?"),
    ("mix-lightblue", "Blue and white make which colour?"),
    ("mix-teal", "Blue and green make which colour?"),
    ("shape-circle", "Which shape has no straight sides?"),
    ("shape-star", "Which shape has five points?"),
    ("shape-triangle", "Which shape has three sides?"),
    ("shape-square", "Which shape has four equal sides?"),
    ("shape-rectangle", "Which shape has two long and two short sides?"),
    ("shape-hexagon", "Which shape has six sides?"),
    ("bonus-matching", "Find the matching friend!"),
    ("bonus-rescue", "Whose shadow is this?"),
    ("bonus-add", "How many bubbles altogether?"),
    ("bonus-small", "Tap the smallest friend!"),
    ("bonus-middle", "Tap the middle-sized friend!"),
    ("bonus-big", "Tap the biggest friend!"),
    ("bonus-pattern", "What comes next? Look at the repeating shapes."),
    ("bonus-more", "Which group has more bubbles?"),
    ("bonus-fewer", "Which group has fewer bubbles?"),
    ("bonus-sequence", "Which number comes next?"),
    ("bonus-win", "Great job, explorer! Adventure complete!"),
]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", default="en-IN-NeerjaNeural")
    ap.add_argument("--rate", default="-8%")
    ap.add_argument("--pitch", default="+6Hz")
    ap.add_argument("--only-missing", action="store_true", help="Keep existing MP3 files and generate only missing clips")
    args = ap.parse_args()

    ffmpeg = find_bin("ffmpeg", ["/opt/homebrew/bin/ffmpeg", "/usr/local/bin/ffmpeg"])
    ffprobe = find_bin("ffprobe", ["/opt/homebrew/bin/ffprobe", "/usr/local/bin/ffprobe"])
    os.makedirs(OUT_DIR, exist_ok=True)

    results = []
    for cid, text in CLIPS:
        raw = os.path.join(OUT_DIR, f"{cid}_raw.mp3")
        out = os.path.join(OUT_DIR, f"{cid}.mp3")
        if not (args.only_missing and os.path.exists(out)):
            for attempt in range(3):
                try:
                    subprocess.run(
                        [sys.executable, "-m", "edge_tts", "--voice", args.voice,
                         f"--rate={args.rate}", f"--pitch={args.pitch}",
                         "--text", text, "--write-media", raw],
                        check=True, capture_output=True,
                    )
                    break
                except subprocess.CalledProcessError:
                    if attempt == 2:
                        raise
                    time.sleep(1.0 * (attempt + 1))
            time.sleep(0.3)
            # trim silence (generate_vo.py filter) -> loudnorm -16 LUFS (finalize_video.sh) -> small mono mp3
            subprocess.run(
                [ffmpeg, "-y", "-v", "error", "-i", raw,
                 "-af", "silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.35:stop_threshold=-45dB,"
                        "apad=pad_dur=0.12,loudnorm=I=-16:TP=-1.5:LRA=11",
                 "-ac", "1", "-ar", "22050", "-b:a", "32k", out],
                check=True,
            )
            os.remove(raw)
        dur = float(subprocess.check_output(
            [ffprobe, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out]
        ).decode().strip())
        size = os.path.getsize(out)
        results.append({"id": cid, "file": f"audio/{cid}.mp3", "durationSec": round(dur, 3),
                        "bytes": size, "text": text})
        print(f"{cid}: {dur:.2f}s {size//1024}KB | {text[:56]}")

    total = sum(r["bytes"] for r in results)
    manifest = {"voice": args.voice, "rate": args.rate, "pitch": args.pitch,
                "targetLUFS": -16, "clips": results, "totalBytes": total}
    with open(os.path.join(OUT_DIR, "voice-manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    print(f"\n{len(results)} clips, {total/1024:.0f}KB total -> {OUT_DIR}")


if __name__ == "__main__":
    main()
