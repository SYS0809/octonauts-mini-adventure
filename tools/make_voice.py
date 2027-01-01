#!/usr/bin/env python3
"""
Generate kid-friendly voice clips for Octonauts Mini Adventure.

Clips use an edge-tts voice, with silence trimming and loudness normalization via ffmpeg. Durations are measured with ffprobe.

Usage:
  python3 tools/make_voice.py [--voice en-IN-NeerjaNeural] [--rate -8%]
Writes clips to ../audio/<id>.mp3 relative to this file's project root.
"""
import argparse
import array
import json
import math
import os
import shutil
import subprocess
import sys
import time
import wave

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
    # Christmas Surprise Levels 11-25 (STEM + Gup A-Z / Alpha-Beta / Terra-Gup Finale)
    ("inst-xrobot", "Program Santa's Helper Bot! Tap arrow buttons to steer the robot around ice blocks to the golden present!"),
    ("inst-xtrain", "Build the Christmas train track! Tap track pieces to rotate them until the rails connect to the tunnel!"),
    ("inst-xrocket", "Fuel up Santa's booster rocket! Add fuel cells until the gauge hits the exact target, then tap Ignite!"),
    ("inst-xgears", "Fix the toy factory gears! Fit the right size gears on every peg to spin the machine!"),
    ("inst-xbridge", "Balance the snowy crane and finish the bridge so the heavy snow truck can roll safely across!"),
    ("inst-xcircuit", "Power up Santa's workshop! Flip the right circuit switches to send green electricity to every light!"),
    ("inst-xmagnet", "Aim the electromagnetic crane! Pick up only the magnetic metal parts for Santa's workshop!"),
    ("inst-xradar", "Track Santa's lost gift pods on the coordinate radar! Match the letter and number clue to beam them home!"),
    ("inst-xdino", "Crack the right numbered ice blocks to rescue the dinosaur bones, then build the Turbo T-Rex!"),
    ("inst-xgupa", "Welcome to the Gup Hangar! Launch the A to Z Gups in alphabetical order and send the right Gup to each rescue!"),
    ("inst-xgupb", "Drive Kwazii's speedy Gup-B! Switch ice lanes to dodge boulders and grab the glowing Alpha Energy Pods!"),
    ("inst-xgups", "Switch Gup-S modes between Ice Drill, Polar Sled, and Sub Shuttle, and tune the heater dial into the green zone!"),
    ("inst-xterragup", "Dispatch Terra-Gup One, Two, and Three to mountain rescues, then aim the snow ramp angle to launch across!"),
    ("inst-xgupx", "Assemble Gup-X modules across Alpha Bay and Beta Bay, then sync the launch sequence switches!"),
    ("inst-xgupz", "Final mission! Combine five Gup units into Mega Gup-Z, then zap the ice meteors to save Christmas!"),
    ("xwin-xrobot", "Beep boop! Great coding! Your Toy Robot rolled right to the present!"),
    ("xwin-xtrain", "Choo choo! Awesome track engineering! You earned the Turbo Train sticker!"),
    ("xwin-xrocket", "Three, two, one, blast off! You earned the Booster Rocket sticker!"),
    ("xwin-xgears", "Whirring and spinning! Fantastic mechanical engineering! You earned the Golden Gear sticker!"),
    ("xwin-xbridge", "Bridge balanced and strong! Vroom vroom! You earned the Snow Truck sticker!"),
    ("xwin-xcircuit", "Circuit complete! Super electrical work! You earned the Power Battery sticker!"),
    ("xwin-xmagnet", "Magnetic snap! You sorted every metal part like a scientist! You earned the Super Magnet sticker!"),
    ("xwin-xradar", "Radar lock complete! Great coordinate navigation! You earned the Explorer Compass sticker!"),
    ("xwin-xdino", "Roar! Amazing fossil discovery! You earned the Turbo Dino sticker!"),
    ("xwin-xgupa", "A to Z launch complete! Captain Barnacles salutes you! You earned the Gup-A Holiday sticker!"),
    ("xwin-xgupb", "Yowzers, what speed! Alpha Pods charged! You earned the Turbo Gup-B sticker!"),
    ("xwin-xgups", "Cool driving across snow and sea! You earned the Polar Gup-S sticker!"),
    ("xwin-xterragup", "Above and Beyond rescue success! You earned the Terra-Gup sticker!"),
    ("xwin-xgupx", "Alpha and Beta Bays synchronized! Gup-X ready! You earned the Armored Gup-X sticker!"),
    ("xwin-xgupz", "Ho ho ho! Merry Christmas, Octo-Engineer! You saved the sky and earned the Golden Mega Gup-Z trophy sticker!"),
    # Avyan's Family Levels 1-10 (8 characters + habits, culture, London life, relations)
    ("crew-avyan", "Avyan is a cheerful five year old boy living in London! He loves buses, cricket, and helping his family!"),
    ("crew-nancy", "Nancy is Avyan's loving Mummy in London! She packs yummy meals and teaches kind habits every day!"),
    ("crew-abhi", "Abhi is Avyan's caring Daddy in London! They ride big red buses and explore parks together!"),
    ("crew-ishumama", "Ishu Mama is Mummy Nancy's fun brother! He plays cricket with Avyan and shares warm smiles!"),
    ("crew-alpumami", "Alpu Mami is Ishu Mama's kind wife! She makes colorful Rangoli art and lovely festival sweets!"),
    ("crew-nani", "Nani is Mummy Nancy's sweet mum! She tells wonderful stories and makes delicious dal and roti!"),
    ("crew-nana", "Nana is Mummy Nancy's wise dad! He takes Avyan on gentle walks and teaches kindness!"),
    ("crew-dada", "Dada is Daddy Abhi's loving dad! He teaches tidy habits and reads cozy bedtime stories!"),
    ("inst-fmorning", "Good morning, Avyan! Follow healthy habits in order: brush teeth, wash hands, wear your jumper, and eat breakfast!"),
    ("inst-fbus", "Help Avyan and Daddy Abhi catch the red London bus! Wait for the green man to cross safely, tap your Oyster card, and stop at your station!"),
    ("inst-fkitchen", "Wash your hands clean, then help Mummy Nancy pack a healthy Indian lunch box for school!"),
    ("inst-ftree", "Explore Avyan's family tree! Tap the right family member to answer each relation puzzle!"),
    ("inst-fnamaste", "Choose kind manners and Indian greetings like Namaste when greeting Nani, Nana, Dada, Mama, and Mami!"),
    ("inst-ftidy", "Help Dada and Avyan tidy the bedroom, then dress Avyan right for rainy London weather!"),
    ("inst-fmama", "Play cricket with Ishu Mama! Tap Swing when the ball enters the green zone, then pour warm chai!"),
    ("inst-frangoli", "Help Alpu Mami finish the festival Rangoli pattern! Match the symmetrical colors and marigold flowers!"),
    ("inst-fdiwali", "Light up the London home for Diwali with Nani and Nana! Follow the number clues safely to glow every clay diya!"),
    ("inst-ffeast", "Sunday family celebration! Serve each family member's favorite cultural treat, then finish bedtime and snap a happy family photo!"),
    ("fwin-fmorning", "Sparkling smile and ready for London school! You earned Avyan's Hero sticker!"),
    ("fwin-fbus", "Ding ding! Safe red bus ride across London! You earned Daddy Abhi's sticker!"),
    ("fwin-fkitchen", "Delicious and healthy! Clean hands and full tiffin! You earned Mummy Nancy's sticker!"),
    ("fwin-ftree", "Wonderful! You know Mummy's side and Daddy's side! You earned Nana's sticker!"),
    ("fwin-fnamaste", "Namaste! Such respectful and kind manners! You earned Nani's sticker!"),
    ("fwin-ftidy", "Spotless room and ready for London rain! You earned Dada's sticker!"),
    ("fwin-fmama", "Howzat! Super cricket and warm chai! You earned Ishu Mama's sticker!"),
    ("fwin-frangoli", "Gorgeous festival Rangoli art! You earned Alpu Mami's sticker!"),
    ("fwin-fdiwali", "Shubh Diwali! Every glowing diya shines bright in London! You earned the Golden Diya sticker!"),
    ("fwin-ffeast", "What a loving family! Namaste and smiles all around! You earned the Golden Family Frame sticker!"),
    ("fam-morn-brush", "Morning time, Avyan! Rub or tap every yellow spot off your teeth until they sparkle!"),
    ("fam-morn-wash", "Sparkly teeth! Now pop every soap bubble to wash your hands clean!"),
    ("fam-morn-dress", "Pick your warm blue London school jumper, then eat three spoons of healthy porridge!"),
    ("fam-morn-tv", "Oops! Screens wait until our healthy morning habits are finished!"),
    ("fam-morn-bag", "Pack your water bottle and healthy tiffin inside your red school bag!"),
    ("fam-bus-look", "Red man at the zebra crossing! Tap Look Left and Right before stepping off the pavement!"),
    ("fam-bus-oyster", "Green walking man is glowing! Tap the yellow Oyster reader to board the big red London bus!"),
    ("fam-bus-drive1", "Off to Reception School with Daddy Abhi! Steer the red bus around orange cones!"),
    ("fam-bus-drive2", "Next stop, sunny Hyde Park swings! Keep steering safely in the green lane!"),
    ("fam-bus-drive3", "Final stop, Nani and Nana's cozy London home! Steer gently to arrive!"),
    ("fam-kit-soap", "Step up to Mummy Nancy's kitchen sink! Scrub away every germ with warm soap bubbles!"),
    ("fam-kit-pack", "Clean hands! Tap healthy homemade Indian foods to fill Avyan's shiny tiffin box!"),
    ("fam-kit-junk", "Too much sugar! Mummy Nancy packs healthy homemade food to help Avyan grow strong!"),
    ("fam-kit-round2", "Yummy tiffin one packed! Now fill one more healthy snack box with Mummy Nancy!"),
    ("ftree-q-avyan", "Tap Avyan, the cheerful five year old boy living in London!"),
    ("ftree-q-mama", "Which family member is Mummy Nancy's brother, Avyan's Mama?"),
    ("ftree-q-mami", "Which family member is Ishu Mama's kind wife, Avyan's Mami?"),
    ("ftree-q-nani", "Tap Mummy Nancy's sweet mum, Avyan's Nani!"),
    ("ftree-q-nana", "Tap Mummy Nancy's wise dad, Avyan's Nana!"),
    ("ftree-q-dada", "Tap Daddy Abhi's loving dad, Avyan's Dada!"),
    ("ftree-q-nancy", "Tap Avyan's loving Mummy in London!"),
    ("ftree-q-abhi", "Tap Avyan's caring Daddy in London!"),
    ("fnam-q-1", "Ding dong! Nani, Nana, and Dada arrive at your London home! How do we greet elders warmly?"),
    ("fnam-q-2", "Splash! Coming indoors with muddy London boots! Where should dirty shoes go?"),
    ("fnam-q-3", "Mmm! Mummy Nancy serves warm dal and soft roti! What kind words do we say?"),
    ("fnam-q-4", "A friend at Hyde Park asks for a turn with your cricket bat! What makes playtime joyful?"),
    ("fnam-q-5", "Alpu Mami brings homemade festival sweets! Who do we offer sweets to first with folded hands?"),
    ("fnam-bad", "Let's pause and choose the polite habit that shows respect and kindness!"),
    ("fam-tidy-room", "Time to help Dada tidy the bedroom! Tap a toy or mess item, then tap where it belongs!"),
    ("fam-tidy-rain", "Pitter patter! It is raining in London! Dress Avyan with his raincoat, wellies, and umbrella!"),
    ("fam-tidy-flipflop", "Brrr! Flip flops are for sunny beaches, not rainy London puddles!"),
    ("fam-mama-bowl", "Watch Ishu Mama bowl the red cricket ball! Tap Swing Bat in the green zone!"),
    ("fam-mama-six", "Sixer! What a huge shot with Ishu Mama!"),
    ("fam-mama-four", "Four runs! Super batting stroke!"),
    ("fam-mama-chai", "Awesome cricket match! Now pour warm spiced masala chai for Ishu Mama and Daddy Abhi!"),
    ("fam-rang-start", "Help Alpu Mami weave the festival Rangoli! Tap the matching color for the glowing mirror petal!"),
    ("fam-rang-center", "Lovely mirror symmetry! Tap the center marigold diya to make your Rangoli sparkle!"),
    ("fam-rang-hint", "Look across the dotted symmetry line at the matching corner color!"),
    ("fam-diw-safe", "Safety first on Diwali! Hold the spark stick gently together with Nana and Nani!"),
    ("fam-diw-order", "Now light each terracotta clay diya in number order to glow London's windows!"),
    ("fam-diw-skip", "Look closely! Count by twos to light up every glowing diya along the street!"),
    ("fam-fst-serve", "Sunday family feast! Look at who is smiling at the table and serve their favorite cultural dish!"),
    ("fam-fst-avyan", "Serve Avyan's cold Mango Lassi!"),
    ("fam-fst-nancy", "Serve Mummy Nancy's steaming Masala Chai!"),
    ("fam-fst-abhi", "Serve Daddy Abhi's crispy golden Samosa!"),
    ("fam-fst-nani", "Serve Nani's warm homemade Dal and Roti!"),
    ("fam-fst-dada", "Serve Dada's bowl of sweet creamy Kheer!"),
    ("fam-fst-nana", "Serve Nana's sweet sliced Alphonso Mango!"),
    ("fam-fst-ishumama", "Serve Ishu Mama's warm syrupy Gulab Jamun!"),
    ("fam-fst-alpumami", "Serve Alpu Mami's sweet spiral Jalebi!"),
    ("fam-fst-bed", "Yummy dinner! Now help Dada guide Avyan through calm bedtime habits!"),
    ("fam-fst-photo", "Everyone gather close! Tap the camera to snap Avyan's happy London family portrait!"),
    # Surprise World: 3 hosts + 15 LEGO / Peppa Pig World / Car Garage & Racing levels + spoken clues
    ("crew-legobuilder", "Brick Builder Leo loves snapping colorful studs together to invent trains, fire trucks, and rockets!"),
    ("crew-peppapal", "Piggy Pal Pip loves splashing in muddy puddles, picking orchard fruit, and sailing down the river!"),
    ("crew-turbomax", "Turbo Mechanic Max builds fast engines, checks tire pressure, and races across three highway lanes!"),
    ("inst-slegotrain", "Assemble the Brick Steam Train from wheels up to smokestack, then load fuel bricks to cross Brick Station!"),
    ("inst-slegofire", "Build the Brick Fire Truck and aim the water ladder at every blazing tower window!"),
    ("inst-slegobot", "Snap Battery, Axle, and Eye onto Brick Bot, then tap Up, Down, Left, Right arrows to walk straight to the Gem!"),
    ("inst-slegobridge", "Swing the giant LEGO crane hook to drop sturdy colored bridge pillars across the river, then drive the dump truck over!"),
    ("inst-slegorocket", "Stack the LEGO rocket stages, count down three two one, and steer past space meteors!"),
    ("inst-speppapuddle", "Pull on golden boots! Tap jump right as muddy puddles pass under Pip to count big splashes!"),
    ("inst-speppatrain", "Count the animal passengers for Grandpa's train tickets, then flip the colored track switch in time!"),
    ("inst-speppagarden", "Pick only the ripe apples and strawberries requested, then spin the smoothie blender!"),
    ("inst-speppatree", "Crank the pulley rope carefully to raise the basket to the treehouse, then share equal cake fractions!"),
    ("inst-speppaboat", "Ahoy Grandpa's Treasure Map! Sail Grandpa's boat around the sunny river islands and dig up every sparkling treasure chest!"),
    ("inst-scarbuild", "Jack up the frame, tighten bolts on engine, wheels, and spoiler, then rev into the green zone!"),
    ("inst-scarfuel", "Quick pit stop! Pump tire pressure, scrub muddy lights, and add exact litres of fuel without overfilling!"),
    ("inst-scarrace", "Three, two, one, go! Steer across three highway lanes, grab nitro bolts, and beat rival racers!"),
    ("inst-scarwash", "Wash the muddy monster truck with pink foam and blue rollers, then wire both bright headlights!"),
    ("inst-scarramp", "Tap Charge Turbo right inside the glowing green power zone to soar over the ramp and smash stunt crates!"),
    ("swin-slegotrain", "Choo choo! Brick Train running smoothly! You earned the Steam Brick Train sticker!"),
    ("swin-slegofire", "Splash! Fires out! Heroic engineering! You earned the Brick Fire Truck sticker!"),
    ("swin-slegobot", "Beep boop! Code ran cleanly! You earned the Coding Brick Bot sticker!"),
    ("swin-slegobridge", "Perfectly balanced! Cargo delivered! You earned the Brick Dump Truck sticker!"),
    ("swin-slegorocket", "Blast off into brick orbit! You earned the Space Brick Rocket sticker!"),
    ("swin-speppapuddle", "Splash splash! Muddy puddles mastered! You earned the Golden Muddy Boots sticker!"),
    ("swin-speppatrain", "All aboard Gertrude! Great ticket math! You earned Grandpa's Park Train sticker!"),
    ("swin-speppagarden", "Yummy fresh berry smoothie! You earned the Orchard Basket sticker!"),
    ("swin-speppatree", "Equal slices shared in the treehouse! You earned the Treehouse Crown sticker!"),
    ("swin-speppaboat", "Ahoy sailor! Clean river steering! You earned the Pirate Toy Boat sticker!"),
    ("swin-scarbuild", "Roaring engine! Amazing garage build! You earned the Turbo Race Car sticker!"),
    ("swin-scarfuel", "Speedy pit crew champion! You earned the Gold Pit Helmet sticker!"),
    ("swin-scarrace", "First place checkered flag! You earned the Grand Prix Trophy sticker!"),
    ("swin-scarwash", "Sparkling shine and glowing headlights! You earned the Monster Wash Truck sticker!"),
    ("swin-scarramp", "Mega sky jump complete! You earned the Golden Nitro Rim sticker!"),
    ("spr-lego-stud", "Snap the glowing brick parts together in order from bottom chassis up!"),
    ("spr-lego-coal", "Add coal fuel bricks until the gauge hits the exact target number!"),
    ("spr-lego-fire", "Set the water ladder aim Low, Middle, or High to match the burning floor and tap Spray!"),
    ("spr-lego-botrun", "Follow the glowing path dots! Tap Up, Down, Left, or Right arrows, then press Go!"),
    ("spr-lego-balance", "Wait for the crane hook over the glowing gap and tap Drop Brick to lock the bridge span!"),
    ("spr-lego-launch", "Count down three, two, one, blast off, then steer left or right past space rocks!"),
    ("spr-pep-jump", "Tap Jump right when each muddy puddle glides under the glowing target ring!"),
    ("spr-pep-ticket", "Add the passengers together, tap their ticket total, then flip the matching track switch!"),
    ("spr-pep-pick", "Tap only the ripe fruits Granny asked for to fill your orchard basket!"),
    ("spr-pep-blend", "Lid locked! Tap Blend three times to swirl a delicious rainbow smoothie!"),
    ("spr-pep-crank", "Tap Wind Pulley to hoist the picnic basket all the way up to the treehouse!"),
    ("spr-pep-slice", "Share fair fractions! Pick the matching equal slice share for the tea party!"),
    ("spr-pep-boat", "Tap on the water or islands to sail Grandpa's boat to the X treasure spot and tap Dig!"),
    ("spr-car-bolt", "Tap to bolt every car part onto the lift, then rev the engine into the green RPM zone!"),
    ("spr-car-psi", "Pump air until the tire pressure gauge lands safely inside the green PSI zone!"),
    ("spr-car-fuel", "Tap fuel nozzles to fill the tank to the exact target litres!"),
    ("spr-car-race", "Steer between highway lanes to grab lightning nitro bolts and reach the checkered flag!"),
    ("spr-car-foam", "Spread pink soap foam, spin the blue brushes, and spray clean water until gleaming!"),
    ("spr-car-wire", "Connect the battery and switch switches so both bright headlights shine through the tunnel!"),
    ("spr-car-ramp", "Tap Charge Turbo inside the green zone to launch your stunt truck through floating crates!"),
    # Surprise World Levels 6-10 (Playful LEGO / Peppa Pig World / Car Garage & Racing)
    ("inst-slegotower", "Build wild LEGO animals by matching funny heads, bodies, and feet, then feed each zoo friend a yummy snack!"),
    ("inst-slegocastle", "Load the brick catapult, aim left, center, or right, and fling soft cannonballs to tumble the castle blocks!"),
    ("inst-slegoheli", "Fly the LEGO rescue chopper left and right over the jungle river and drop the rescue hook to lift stranded toys!"),
    ("inst-slegopark", "Snap the rainbow coaster tracks together, then ride the roller coaster ringing bells at every big drop!"),
    ("inst-slegomonster", "Invent your own silly LEGO monster with googly eyes, funky hats, and wild colors, then start the monster dance party!"),
    ("swin-slegotower", "Roar and stomp! All your LEGO zoo animals are built and fed! You earned the Brick Giraffe sticker!"),
    ("swin-slegocastle", "Kaboom! Friendly castle blocks tumbled safely! You earned the Golden Castle sticker!"),
    ("swin-slegoheli", "Chopper rescue complete! Every safari brick lifted safely! You earned the Jungle Chopper sticker!"),
    ("swin-slegopark", "Wheee! Coaster loops and bells ringing bright! You earned the Brick Coaster sticker!"),
    ("swin-slegomonster", "Best LEGO monster dance crew ever! You earned the Silly Monster sticker!"),
    ("spr-lego-zoo", "Pick matching head, body, and feet bricks to build each animal, then feed its favorite treat!"),
    ("spr-lego-catapult", "Aim the catapult target across the wall and tap Fling to knock down all castle blocks!"),
    ("spr-lego-heli", "Move the chopper left or right over the stranded brick friend and tap Drop Hook!"),
    ("spr-lego-coaster", "Snap the coaster track pieces together, then tap Bell Ring whenever your car hits a rainbow hill!"),
    ("spr-lego-monster", "Customize body, googly eyes, and hat, then hit Dance Party and tap falling musical stars!"),
    ("inst-speppadino", "Oh no, George lost Mr. Dinosaur! Lift cushions, curtains, and garden bushes to find him!"),
    ("inst-speppaice", "Open Miss Rabbit's Seaside Ice Cream Van! Stack tall colorful scoops and sprinkles for hungry friends!"),
    ("inst-speppacamp", "Set up Daddy Pig's tent pegs, sweep your torchlight through the dark woods to spot shy owls, and toast marshmallows!"),
    ("inst-speppafarm", "Help Granny Pig feed her clucking chickens! Search pots for wiggly worms, scatter corn, and tuck cozy nests!"),
    ("inst-speppaparty", "Peppa's birthday party! Pump up colorful balloons gently, pop confetti stars, and swing to open the pinata!"),
    ("swin-speppadino", "Dine-saw! George gives the happiest hug! You earned Mr. Dinosaur sticker!"),
    ("swin-speppaice", "Yummy! Tallest ice cream cones on the beach! You earned Miss Rabbit's Cone sticker!"),
    ("swin-speppacamp", "Cozy campfire and twinkly owl friends! You earned the Campfire Tent sticker!"),
    ("swin-speppafarm", "Bawk bawk! Happy full chickens in Granny's garden! You earned Granny's Chicken sticker!"),
    ("swin-speppaparty", "Happy party! Pinata burst with sweet surprises! You earned the Party Pinata sticker!"),
    ("spr-pep-dino", "Tap behind sofa cushions, curtains, and flowerpots to find George's green Mr. Dinosaur!"),
    ("spr-pep-ice", "Tap scoops in the exact flavor order shown to stack Miss Rabbit's tall ice cream cone!"),
    ("spr-pep-camp", "Hammer tent pegs, shine your yellow flashlight over hiding bushes, then toast fluffy marshmallows!"),
    ("spr-pep-farm", "Peek under flowerpots for worms, tap corn bags to feed chickens, and collect golden eggs!"),
    ("spr-pep-party", "Pump balloons cleanly into the green size band, pop party stars, and whack the star pinata!"),
    ("inst-scarpaint", "Welcome to the Neon Paint Shop! Spray glossy paint on body, roof, and spoiler, add cool decals, and test wild horns!"),
    ("inst-scarpolice", "Switch on red and blue sirens! Race after the sneaky getaway van, dodge traffic, and fire the bubble net when close!"),
    ("inst-scartow", "Drive your heavy Tow Truck to mud-stuck cars, hook the bumper cleanly in the green target, and reel them safely out!"),
    ("inst-scarpizza", "Grab piping-hot pizzas from the brick oven, wait at red traffic lights, zoom across open bridges, and ring doorbells!"),
    ("inst-scarmud", "Hit the giant Monster Arena! Bounce over stacked tires, wheelie-smash wooden crates, and splash through muddy trenches!"),
    ("swin-scarpaint", "Flashy paint job and hilarious horns! You earned the Spray Gun sticker!"),
    ("swin-scarpolice", "Case closed, Officer! You earned the Police Cruiser sticker!"),
    ("swin-scartow", "Heavy crane rescue success! You earned the Tow Truck Hook sticker!"),
    ("swin-scarpizza", "Hot cheese pizzas delivered piping fresh! You earned the Turbo Pizza Box sticker!"),
    ("swin-scarmud", "Mud-splash smash champion! You earned the Monster Belt sticker!"),
    ("spr-car-paint", "Pick spray paint colors for body, roof, and wing, add a flame decal, and beep three funny horns!"),
    ("spr-car-police", "Steer into the van's lane while flashing sirens until you close in to fire the Bubble Net!"),
    ("spr-car-tow", "Line up your Tow Crane hook inside the green bumper box, latch on, and tap Reel In!"),
    ("spr-car-pizza", "Drive to the glowing green bridge signal, stop when red, and tap Ring Bell at each house!"),
    ("spr-car-mud", "Tap Bounce over giant tires and Smash into wooden crates to tear across the mud arena!"),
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
    ("xmas-hoho", "Ha ha ha, ho ho ho! Merry Christmas!"),
    ("xmas-song", "Jingle bells festive holiday chime melody"),
    ("crew-blippi", "Blippi wears bright orange glasses and a blue cap! He loves excavators, dinosaurs, music, and exploring how things work!"),
    ("crew-meekah", "Meekah is Blippi's best explorer buddy! She loves science experiments, dancing, and playground adventures!"),
    ("inst-bexcavator", "Whoa, look at that giant orange excavator! Scoop heavy dirt from the pit, swing over to dump into the truck, and honk the horn!"),
    ("inst-bsinkfloat", "Welcome to Blippi's Sink or Float Lab! Guess whether each fun toy will float on top or sink down splash, then drop it in!"),
    ("inst-bdinopark", "Let's explore the Dino Park! Brush the sand off every dinosaur bone, then wake up friendly T-Rex with a giant roar!"),
    ("inst-bmusicstudio", "Time to jam in Blippi's Music Studio! Tap drums, piano, horns, and guitar to build your silly song, then hit Play!"),
    ("inst-bphoneplay", "Bring bring! Blippi is calling on your play phone! Answer his call, toss rainbow pit balls aside to find his glasses and hat, and zoom down the slide!"),
    ("bwin-bexcavator", "Hey dirt, see ya later! That dump truck is packed! You earned the Orange Excavator sticker!"),
    ("bwin-bsinkfloat", "Splashy curiosity scientist! What an awesome water experiment! You earned the Curiosity Duck Tank sticker!"),
    ("bwin-bdinopark", "RAWR! Dino Park champion! You uncovered every fossil bone and earned the Museum T-Rex sticker!"),
    ("bwin-bmusicstudio", "Dance party superstar! That silly Blippi beat rocks! You earned the Blippi Boombox sticker!"),
    ("bwin-bphoneplay", "Wheee! Thanks for answering Blippi's call and diving in the ball pit! You earned the Magic Walkie Phone sticker!"),
    ("blp-dig-load", "Tap Dig Dirt Pile to scoop up clay with your excavator claw!"),
    ("blp-dig-dump", "Awesome scoop! Now tap Dump Into Truck to fill up the dump bed!"),
    ("blp-sink-ask", "Will this toy float on top or sink down to the bottom? Tap your guess to drop it in!"),
    ("blp-dino-brush", "Brush back and forth across each sandy rock slab until the shiny dinosaur bone appears!"),
    ("blp-dino-roar", "All bones uncovered! Tap Tickle T-Rex to hear a giant friendly dinosaur roar!"),
    ("blp-music-jam", "Tap any instrument pads to add silly sounds to your Blippi song, then tap Play Song!"),
    ("blp-phone-ring", "Ring ring! Tap the green Answer button to talk to Blippi!"),
    ("blp-phone-pit", "Tap colored balls to clear the rainbow ball pit and collect Blippi's hidden props!"),
    ("crew-glowy", "Glowy the Ghost is super friendly! Turn out the lights in the Spooky House to see his neon glow and meet every shy night friend!"),
    ("crew-hoots", "Hoots the Neon Owl shines his bright glow lantern in the belfry, weaving glowing webs and playing midnight bone xylophones!"),
    ("inst-gflashlight", "Step into the dark Glow Attic! Charge up your neon UV lamp, flip Lights Out, and sweep your flashlight beam to find glowing friends!"),
    ("inst-geyes", "Ooh, blinking glowing eyes in the bedroom closets! Look at the clue card and tap the matching pair of neon eyes in the dark!"),
    ("inst-gghost", "Time for friendly ghost hide and seek! Turn out the parlor lights to spot neon glow clues and say Boo to Glowy!"),
    ("inst-gspider", "Help Sammy Spider weave his glowing neon cobweb! Tap each sparkling dewdrop in number order from one up!"),
    ("inst-gpumpkin", "Welcome to the Glow Jack-o'-Lantern porch! Carve silly glowing eyes and a grin, drop in a candle, and turn out the lights!"),
    ("inst-gpotions", "Bubble, bubble, neon glow! Check the glowing potion scroll, drop in the exact ingredients, and stir the witch's cauldron!"),
    ("inst-gskelly", "Down in the glow cellar, watch Skelly's neon bone xylophone chime and repeat the pattern to make him dance!"),
    ("inst-gbatfly", "Steer your glowing star lantern through the dark rafters! Catch flapping baby bats and neon fireflies past the cobwebs!"),
    ("inst-gclock", "Ding dong! Help Hoots the Owl set the glowing grandfather clock and ring the midnight brass bell in the belfry!"),
    ("inst-gmanor", "Spooky House grand finale! Flip every room switch to Lights Out and tap all the glowing friends inside!"),
    ("gwin-gflashlight", "Flash-tastic! Your UV flashlight found every glowing night friend! You earned the Neon Flashlight sticker!"),
    ("gwin-geyes", "Eagle eyes in the dark! You matched every pair of glowing eyes and earned the Hoots Owl sticker!"),
    ("gwin-gghost", "Boo-hoo-hoo, what fun! You found every friendly ghost in the parlor and earned the Glowy Ghost sticker!"),
    ("gwin-gspider", "Spin-tacular cobweb! Sammy's rainbow neon web shines brightly! You earned the Neon Spider sticker!"),
    ("gwin-gpumpkin", "Spook-tacular glowing lantern! Your neon pumpkin lights up the whole porch! You earned the Glow Pumpkin sticker!"),
    ("gwin-gpotions", "Bubble-licious glow magic! That potion shimmered in violet and lime! You earned the Neon Cauldron sticker!"),
    ("gwin-gskelly", "Clickety-clack, Skelly's got the rhythm! You earned the Dancing Skeleton sticker!"),
    ("gwin-gbatfly", "Flap, glide, sparkle! Every baby bat is home safe in the rafters! You earned the Moonbeam Bat sticker!"),
    ("gwin-gclock", "Dong, dong, midnight chime! The belfry clock sparkles bright! You earned the Midnight Clock sticker!"),
    ("gwin-gmanor", "Glow-in-the-dark champion! Every room in the Spooky House shines neon bright! You earned the Haunted Manor sticker!"),
    ("glow-charge", "Tap Charge UV Lamp until it reaches one hundred percent, then tap Lights Out!"),
    ("glow-sweep", "Drag or tap your UV flashlight beam across the dark attic to spot every glowing friend!"),
    ("glow-eyes", "Look closely at the eye shape and neon color on the clue card, then tap the matching blinking eyes!"),
    ("glow-lightsout", "Tap Turn Out Lights first so the neon ghost aura begins to shine in the dark!"),
    ("glow-ghostpeek", "Look for the glowing neon clue and tap where the friendly ghost is hiding!"),
    ("glow-web", "Tap the glowing dewdrops in counting order from one up to spin the rainbow cobweb!"),
    ("glow-pumpkin", "Pick silly glowing eyes, mouth, and neon color, drop in your candle, and flip Lights Out!"),
    ("glow-potion", "Count each glowing ingredient on the recipe scroll, drop them in the cauldron, and stir!"),
    ("glow-bones", "Watch and listen to Skelly's glowing bone xylophone, then tap the matching bones!"),
    ("glow-bat", "Steer your glowing star lantern to catch baby bats and fireflies across the starry rafters!"),
    ("glow-clock", "Match the glowing hour on the belfry clock and ring the midnight brass bell!"),
    ("glow-manor", "Flip each room light switch to Lights Out and tap all the glowing surprises inside!"),
    ("crew-skelly", "Skelly the Skeleton guards the secret belfry gears and haunted pipe organ! He loves tricky number puzzles and glow-in-the-dark music!"),
    ("inst-gmirror", "Step into the UV Laser Attic! Tap to rotate the glowing crystal mirrors so the cyan laser beam bounces straight into the prism!"),
    ("inst-gmaze", "Oh no, Phantom Maze! Plan a full path of Up, Down, Left, and Right arrows around the glowing cobwebs, then press Run Code to guide Glowy out!"),
    ("inst-gscale", "Balance Skelly's Ghost Scale! Calculate the heavy glowing cauldron weight and load the exact combination of potion jars to balance at zero!"),
    ("inst-gcipher", "Secret UV Cipher! Shine your ultraviolet beam across the decoder runes and crack the hidden neon password letter by letter!"),
    ("inst-gpipes", "Down in the potion cellar, twist the glowing elbow and straight neon pipes until luminous potion flows from tank to crystal flask!"),
    ("inst-gcircuits", "Look at the glowing chandelier bulbs in the cellar! Pick the bright neon color bulb that comes next in the pattern!"),
    ("inst-gvault", "Crack the Haunted Vault! Count along with the glowing numbers and tap the missing number to open each lock!"),
    ("inst-gplanets", "Up in the observatory, align all three spinning neon constellation rings inside the golden crosshair when their glowing stars pass top center!"),
    ("inst-ggears", "Fix the Belfry Clockwork! Look at the empty circle size and snap the matching Small, Medium, or Large neon gear into place!"),
    ("inst-gmemory", "Study the flashing neon runes before midnight covers them up, then flip matching pairs cleanly with sharp memory!"),
    ("inst-gbridge", "Cross the Phantom Chasm! Solve each mental math target and step only on the floating glowing stones whose expression equals the lock!"),
    ("inst-gsorting", "Help Hoots sort glowing night creatures! Does each friend have wings to fly, or no wings? Pick the right chamber!"),
    ("inst-gorgan", "Unlock the Haunted Pipe Organ! Listen and watch the four bright glowing pipes, then play back the short neon tune!"),
    ("inst-glaser", "Sneak through the Attic Laser Vault! Wait for pulsing red lasers to switch off before stepping Glowy onto the glowing star shards and diamond!"),
    ("inst-gmansion", "Grand Eclipse Showdown! Solve the easy gate sum, turn two shiny mirrors, tap the three glowing gems in order, and catch floating sparks!"),
    ("gwin-gmirror", "Laser sharp genius! You bounced the UV beam around every corner and earned the UV Laser Prism sticker!"),
    ("gwin-gmaze", "Master navigator! Your coded path dodged every dark web cleanly! You earned the Neon Maze Compass sticker!"),
    ("gwin-gscale", "Perfectly balanced! Your potion weights matched down to zero grams! You earned the Phantom Scale sticker!"),
    ("gwin-gcipher", "Super codebreaker! You cracked the invisible ultraviolet password! You earned the UV Secret Scroll sticker!"),
    ("gwin-gpipes", "Smooth flowing alchemy! Not a single neon drop spilled! You earned the Alchemist Pipe sticker!"),
    ("gwin-gcircuits", "Sparkly glowing pattern! You lit the whole cellar chandelier and earned the Ultraviolet Bulb sticker!"),
    ("gwin-gvault", "Vault cracked wide open! Those pattern locks stood no chance! You earned the Skeleton Key sticker!"),
    ("gwin-gplanets", "Cosmic alignment! All three glowing rings sparkled in tune! You earned the Eclipse Moon sticker!"),
    ("gwin-ggears", "Clockwork champion! All the belfry gears spin together! You earned the Neon Clockwork sticker!"),
    ("gwin-gmemory", "Photographic night vision! Every glowing rune pair matched! You earned the Memory Crystal sticker!"),
    ("gwin-gbridge", "Brave bridge calculator! Every floating chasm stone held strong! You earned the Spectral Bridge sticker!"),
    ("gwin-gsorting", "Sharp night scientist! Every creature sorted into its glowing habitat! You earned the Neon Specimen Jar sticker!"),
    ("gwin-gorgan", "Maestro of midnight! That hauntingly cool organ melody rocked the manor! You earned the Phantom Organ sticker!"),
    ("gwin-glaser", "Stealth ninja! You timed the pulsing vault lasers cleanly and earned the Midnight Diamond sticker!"),
    ("gwin-gmansion", "Supreme Glow Legend! All four enchanted wings of the Spooky Mansion sparkle with your Neon Eclipse Crown!"),
    ("glow-mirror", "Tap a mirror tile to spin its angle until the glowing laser beam reaches the sparkling prism!"),
    ("glow-maze", "Build your arrow sequence to grab the Key first and then reach the Portal, then press Run Code!"),
    ("glow-scale", "Look at the heavy weight on the left and tap potion weights until both sides balance evenly at zero!"),
    ("glow-cipher", "Check each neon symbol in the UV Decoder key below and tap the matching letters to spell the secret word!"),
    ("glow-pipes", "Tap glowing pipe segments to rotate them until continuous green potion connects the tank to the bottle!"),
    ("glow-circuits", "Look closely at the repeating colors on the chandelier and tap the matching neon bulb to light it up!"),
    ("glow-vault", "Look at the glowing number clue and tap the missing number button to pop open the vault lock!"),
    ("glow-planets", "Watch each spinning ring star enter the glowing top zone and tap Lock Ring to snap it in place!"),
    ("glow-gears", "Check the size of the glowing circle and tap the neon gear that fits just right!"),
    ("glow-memory", "Peek while the neon runes glow bright, then remember where matching symbols hide to pair them all!"),
    ("glow-bridge", "Solve the glowing target number on the archway, then tap the floating expression stone with the exact match!"),
    ("glow-sorting", "Look at the glowing creature card and tap Has Wings or No Wings to sort it home!"),
    ("glow-organ", "Watch the four glowing organ pipes flash and tap the matching colors back in order!"),
    ("glow-laser", "Use the step arrows while the red vault lasers are off to grab every star and reach the exit diamond!"),
    ("glow-mansion", "Complete each enchanted mansion challenge step by step to crown the Spooky House in eclipse neon!"),
    # Car Logos tab (crew-rally + 10 inst-cl* + 10 cwin-cl* + 10 car-* step prompts)
    ("crew-rally", "Rally Ruby knows every famous car brand emblem on Earth — from four silver rings and roaring horses to triple stars!"),
    ("inst-clwarmup", "Welcome to Car Logos! Look closely at each famous car emblem and tap the matching brand name!"),
    ("inst-clmatch", "Match every shiny car badge to its garage bay! Tap a car logo, then tap the matching brand card!"),
    ("inst-clscratch", "Dusty garage! Tap the tiles to wipe away the mud and guess which car brand logo hides underneath!"),
    ("inst-clcountry", "Name each famous car logo to unlock fun facts about where it comes from!"),
    ("inst-clparts", "Read the brand clue and pick the exact geometric badge shape that belongs on the front grille!"),
    ("inst-clzoom", "Zoom camera mode! Check the close-up emblem detail and tap Zoom Out anytime if you want a wider look!"),
    ("inst-clspell", "Spell the car brand from the logo! Tap the chrome trunk letters in order, or use a letter hint!"),
    ("inst-clsort", "Sort every car badge into the right pit bay! Put Red and Gold badges on the left, and Blue and Silver badges on the right!"),
    ("inst-clblitz", "Pit-stop blitz! Spot a streak of famous car badges fast, and tap 50/50 Lifeline whenever you want two wrong options cleared!"),
    ("inst-clchamp", "Grand Prix Showdown! Crack the shadow silhouette, spot the matching car emblem, and spell the championship brand!"),
    ("cwin-clwarmup", "Vroom vroom! Awesome car badge spotting! You earned the Four Chrome Rings sticker!"),
    ("cwin-clmatch", "Turbo garage match! Every car emblem parked cleanly! You earned the Prancing Stallion sticker!"),
    ("cwin-clscratch", "Sparkling clean garage reveal! You spotted every hidden logo and earned the Six Pleiades Stars sticker!"),
    ("cwin-clcountry", "Showroom explorer! Every car badge revealed a cool fun fact! You earned the Bavarian Roundel sticker!"),
    ("cwin-clparts", "Sharp designer eye! You built every car grille emblem and earned the Three Diamonds sticker!"),
    ("cwin-clzoom", "Eagle-eye zoom champion! Not a single close-up fooled you! You earned the Silver Wings sticker!"),
    ("cwin-clspell", "Clean trunk spelling! Every chrome brand letter clicked into place! You earned the Electric Shield sticker!"),
    ("cwin-clsort", "Pit lane boss! You sorted Red, Gold, Blue, and Silver badges cleanly and earned the Charging Bull sticker!"),
    ("cwin-clblitz", "Lightning fast streak! That pit-stop blitz was awesome! You earned the Three-Point Star sticker!"),
    ("cwin-clchamp", "Grand Prix Car Logo Legend! You beat every shadow, emblem, and letter stage to win the Grand Prix Trophy!"),
    ("car-warmup", "Look closely at the famous car badge and tap the matching brand name!"),
    ("car-match", "Tap a shiny car emblem, then tap the matching brand garage card!"),
    ("car-scratch", "Tap the muddy garage tiles to reveal the hidden emblem, then pick the matching brand!"),
    ("car-country", "Name each car brand emblem to unlock a cool fun fact about where it was made!"),
    ("car-parts", "Read the car brand name and clue, then pick the matching geometric logo badge!"),
    ("car-zoom", "Inspect the close-up badge inside the zoom lens, or tap Zoom Out to widen your view!"),
    ("car-spell", "Tap the chrome letter tiles in order to spell the car brand shown above!"),
    ("car-sort", "Check the emblem color! Red or Gold goes left, and Blue or Silver goes right!"),
    ("car-blitz", "Spot each car brand logo cleanly, or tap 50/50 Lifeline to remove two wrong options!"),
    ("car-champ", "Crack the Grand Prix shadow emblem, pick the matching car logo, and spell the championship brand!"),
    # Car Logos Levels 11-25
    ("inst-clmemory", "Pit-Lane Card Flip! Flip two cards at a time to match every hidden car brand badge pair!"),
    ("inst-clxray", "Dark Garage Headlight! Shine your bright beam across the dark wall to spot the hidden emblem, or tap High Beam!"),
    ("inst-clslot", "Split-Half Logo Spinner! Spin the bottom half until it snaps into place with the top half!"),
    ("inst-clconvey", "Factory Conveyor Grab! Watch the shiny badges roll across the belt and tap the matching brand emblem!"),
    ("inst-clspin", "Rotate the Crooked Badge! Turn each tilted car emblem upright, then lock it cleanly onto the grille!"),
    ("inst-clmulti", "Wings, Rings and Stars Hunt! Read the rule and tap all three car emblems that belong together!"),
    ("inst-clecho", "Pit-Stop Signal Echo! Watch the car brand lights flash in order, then tap back the exact same beat!"),
    ("inst-cljigsaw", "Four-Piece Emblem Jigsaw! Tap any two puzzle pieces to swap them until the whole car logo snaps together!"),
    ("inst-clodd", "Look-Alike Odd One Out! Three badges match cleanly — spot and tap the sneaky look-alike car emblem!"),
    ("inst-clcount", "Ring and Star Counter! Count the shapes on each famous emblem and tap the exact number!"),
    ("inst-clhighway", "Highway Emblem Dash! Check the overhead brand sign and tap the lane with the matching car logo!"),
    ("inst-clmascot", "Mascot and Symbol Pair! Connect each fun symbol clue on the left to its real car brand emblem!"),
    ("inst-clfirstletter", "First-Letter Chrome Paddock! Spot the starting chrome alphabet letter for each famous car emblem!"),
    ("inst-clgarage", "Three-Bay Shape Garage! Sort each badge into the Animal, Circle or Oval, or Sharp Shape bay!"),
    ("inst-clworldboss", "World Badge Grand Prix! Beat the four-stage finale to unlock the gleaming World Badge Crown!"),
    ("cwin-clmemory", "Pit-lane memory whiz! You matched every badge pair and earned the Three Overlapping Ovals sticker!"),
    ("cwin-clxray", "Super headlight scout! You spotted every emblem in the dark and earned the Stuttgart Pony Crest sticker!"),
    ("cwin-clslot", "Perfect grille alignment! Every split emblem snapped tight! You earned the Stacked V and W Circle sticker!"),
    ("cwin-clconvey", "Fastest hands in the factory! You grabbed every emblem off the belt and earned the Soaring Gull-Wing Circle sticker!"),
    ("cwin-clspin", "Level-headed mechanic! Every badge mounted upright cleanly! You earned the Gold Shield Lion sticker!"),
    ("cwin-clmulti", "Eagle-eye badge hunter! You spotted every trio and earned the Leaping Silver Jaguar sticker!"),
    ("cwin-clecho", "Rhythm pit champion! You echoed every signal pattern and earned the Flared Silver H sticker!"),
    ("cwin-cljigsaw", "Master puzzle builder! Every four-piece badge locked together! You earned the Slanted Handshake Oval sticker!"),
    ("cwin-clodd", "Sharp detective eye! No look-alike fooled you! You earned the Golden Cross Bowtie sticker!"),
    ("cwin-clcount", "Super badge counter! You nailed every shape count and earned the Silver Diamond Prism sticker!"),
    ("cwin-clhighway", "Turbo highway racer! You steered through every clean gate and earned the Crimson Action S sticker!"),
    ("cwin-clmascot", "Symbol superstar! Every mascot found its badge! You earned the Slanted Chrome L sticker!"),
    ("cwin-clfirstletter", "Alphabet paddock pro! Every starting chrome letter shone bright! You earned the Papaya Speedmark sticker!"),
    ("cwin-clgarage", "Tidy master garage! Every badge parked cleanly by shape! You earned the Neptune Silver Trident sticker!"),
    ("cwin-clworldboss", "World Car Logo Champion!! You conquered all twenty-five levels and lifted the World Badge Crown!"),
    ("car-memory", "Tap two cards to flip and match each famous car emblem pair!"),
    ("car-xray", "Move your headlight beam across the dark garage to spot the hidden emblem, or tap High Beam!"),
    ("car-slot", "Use the arrows to spin the bottom badge half until both halves match, then tap Snap Badge!"),
    ("car-convey", "Watch the conveyor belt roll past and tap the car brand logo named on the sign above!"),
    ("car-spin", "Tap Turn ninety degrees until the crooked emblem stands upright, then tap Mount Upright!"),
    ("car-multi", "Read the glowing badge rule and tap all three car emblems that belong together!"),
    ("car-echo", "Watch and listen as the pit-stop badges flash, then tap the exact same sequence back!"),
    ("car-jigsaw", "Tap any two puzzle pieces to swap them until the four-piece car badge matches the mini picture!"),
    ("car-odd", "Look closely at all four car badges and tap the one brand emblem that is different!"),
    ("car-count", "Count the highlighted shapes on this famous car emblem and tap the matching number!"),
    ("car-highway", "Look at the brand sign above the highway and tap the lane with that matching car badge!"),
    ("car-mascot", "Tap a mascot or symbol clue on the left, then tap the matching car brand badge on the right!"),
    ("car-firstletter", "Look closely at this famous car emblem and tap the big starting chrome letter for its brand!"),
    ("car-garage", "Check the emblem shape and park it in the matching pit bay — Animals, Circles, or Sharp Shapes!"),
    ("car-worldboss", "Finish all four World Grand Prix challenges step by step to lift the World Badge Crown!"),
    # --- New Year 2027 Avyan Tab (en-IN-NeerjaNeural lady-only voice clips) ---
    ("crew-sparky", "Happy New Year twenty twenty seven, Avyaan! Let's play twenty five sparkle puzzles!"),
    ("inst-nyodd", "Tap the one picture that is different!"),
    ("inst-nycount", "Count the party items, then tap the number!"),
    ("inst-nypattern", "What comes next in the sparkle pattern?"),
    ("inst-nyfirst", "Tap the letter that starts this word!"),
    ("inst-nyfeelings", "Tap the best feeling or kind word!"),
    ("inst-nyrhyme", "Tap the picture that rhymes!"),
    ("inst-nysort", "Tap the right basket for each item!"),
    ("inst-nymath", "Solve the sum and tap the number!"),
    ("inst-nybuild", "Tap the letters in order to spell the word!"),
    ("inst-nyboss", "Beat four sparkle stages for twenty twenty seven!"),
    ("nwin-nyodd", "Super eyes, Avyaan! Well done!"),
    ("nwin-nycount", "Awesome counting, Avyaan!"),
    ("nwin-nypattern", "Pattern star! Well done!"),
    ("nwin-nyfirst", "Great phonics! Spot on!"),
    ("nwin-nyfeelings", "So kind and smart!"),
    ("nwin-nyrhyme", "Rhyme time champion!"),
    ("nwin-nysort", "Tidy sorting, Avyaan!"),
    ("nwin-nymath", "Rocket math superstar!"),
    ("nwin-nybuild", "Brilliant word builder!"),
    ("nwin-nyboss", "Happy New Year twenty twenty seven, Avyaan! You did it!"),
    ("ny-yes", "Nice one!"),
    ("ny-try", "Almost! Try again."),
    ("ny-stage", "Next stage!"),
    ("ny-count-ask", "Now tap the right number!"),
    ("ny-go2027", "Three, two, one! Happy New Year twenty twenty seven!"),
    ("ny-boss-one", "Stage one! Finish the pattern."),
    ("ny-boss-two", "Stage two! Solve the sum."),
    ("ny-boss-three", "Stage three! Spell the word."),
    ("ny-boss-four", "Stage four! Tap three, two, one, go!"),
    ("ny-song", "Cheerful celesta and party-bell New Year 2027 celebration song loop."),
    # --- Varied praise & workbook levels 10-19 (no repetitive yay) ---
    ("ny-praise-b", "Spot on!"),
    ("ny-praise-c", "Well done!"),
    ("ny-praise-d", "Clever thinking!"),
    ("ny-praise-e", "Awesome!"),
    ("ny-praise-f", "Brilliant!"),
    ("ny-try-b", "Good try! Look closely."),
    ("inst-nyhop", "Help the bunny hop on the number line to add!"),
    ("inst-nycolumn", "Add the top and bottom numbers on the card!"),
    ("inst-nycompare", "Feed the gator the right sign: greater, less, or equal!"),
    ("inst-nyafter", "Tap the number that comes right after!"),
    ("inst-nybefore", "Tap the missing number before or between!"),
    ("inst-nytens", "Build the number using tens and ones blocks!"),
    ("inst-nybackhop", "Hop the bunny backward on the number line!"),
    ("inst-nymake", "Fill the ten frame to make ten!"),
    ("inst-nyshapes", "Count the corners and tap the matching shape!"),
    ("inst-nyorder", "Tap the numbers from smallest to biggest!"),
    ("nwin-nyhop", "Boing, boing! Great bunny hopping!"),
    ("nwin-nycolumn", "Stacking star! Awesome adding!"),
    ("nwin-nycompare", "Chomp, chomp! Smart gator picker!"),
    ("nwin-nyafter", "Rainbow climbed! Super work!"),
    ("nwin-nybefore", "Number bridge complete! Clever!"),
    ("nwin-nytens", "Place value pro! Brilliant!"),
    ("nwin-nybackhop", "Backward bunny master! Well done!"),
    ("nwin-nymake", "Perfect ten! Fantastic job!"),
    ("nwin-nyshapes", "Shape detective! Spot on!"),
    ("nwin-nyorder", "Rocket order champion! Smooth launch!"),
    # --- Levels 20-24: Central London BMW X3 Road Trip & Landmarks ---
    ("inst-nybmw", "Spot Avyaan's car logo, then pick the BMW model!"),
    ("inst-nytraffic", "Watch the London traffic light and tap stop, wait, or go!"),
    ("inst-nycall", "Answer Ishu Mama's call, then count how many times he called!"),
    ("inst-nyjigsaw", "Swap the puzzle pieces to build London Bridge and Big Ben!"),
    ("inst-nytrip", "Answer each Central London road trip clue!"),
    ("nwin-nybmw", "Vroom, vroom! Avyaan's BMW X3 is ready to roll!"),
    ("nwin-nytraffic", "Safe London driver! Super traffic eyes!"),
    ("nwin-nycall", "Ring, ring! Ishu Mama called one time! Sweet call!"),
    ("nwin-nyjigsaw", "London landmark master! Stunning bridge and clock tower!"),
    ("nwin-nytrip", "Central London road trip complete! Helpful boy, Avyaan!"),
    ("ny-bmw-model", "Now tap which BMW model is Avyaan's car!"),
    ("ny-bmw-ready", "Buckle up, lock the doors, and start the engine!"),
    ("ny-call-ask", "How many times did Ishu Mama call in the car?"),
    ("ny-call-hi", "Hi Avyaan! Enjoy your Central London trip!"),
    ("ny-call-kind", "What kind words do we say to Ishu Mama?"),
    ("ny-jig-bridge", "Tap to lift the bridge for the boat!"),
    ("ny-jig-clock", "Tap to ring Big Ben! Chime, chime!"),
    ("ny-trip-help", "Was Avyaan a helpful boy while Daddy Abhi drove?"),
]


def synth_jingle_bells(wav_path: str) -> None:
    """Synthesize a warm polyphonic celesta + sleigh-bell Jingle Bells loop WAV."""
    sr = 22050
    beat_sec = 60.0 / 132.0  # ~132 BPM cheerful holiday tempo
    freqs = {
        "C3": 130.81, "D3": 146.83, "F3": 174.61, "G3": 196.00, "A3": 220.00,
        "C4": 261.63, "D4": 293.66, "G4": 392.00,
        "C5": 523.25, "D5": 587.33, "E5": 659.25, "F5": 698.46, "G5": 783.99,
    }
    # (note_name_or_None, beats, bass_root_note_or_None)
    score = [
        ("E5", 1.0, "C3"), ("E5", 1.0, None), ("E5", 2.0, "G3"),
        ("E5", 1.0, "C3"), ("E5", 1.0, None), ("E5", 2.0, "G3"),
        ("E5", 1.0, "C3"), ("G5", 1.0, None), ("C5", 1.5, "C3"), ("D5", 0.5, None),
        ("E5", 4.0, "C3"),
        ("F5", 1.0, "F3"), ("F5", 1.0, None), ("F5", 1.5, "F3"), ("F5", 0.5, None),
        ("F5", 1.0, "C3"), ("E5", 1.0, None), ("E5", 1.0, "G3"), ("E5", 0.5, None), ("E5", 0.5, None),
        ("E5", 1.0, "D3"), ("D5", 1.0, None), ("D5", 1.0, "A3"), ("E5", 1.0, None),
        ("D5", 2.0, "G3"), ("G5", 2.0, "D4"),
        ("E5", 1.0, "C3"), ("E5", 1.0, None), ("E5", 2.0, "G3"),
        ("E5", 1.0, "C3"), ("E5", 1.0, None), ("E5", 2.0, "G3"),
        ("E5", 1.0, "C3"), ("G5", 1.0, None), ("C5", 1.5, "C3"), ("D5", 0.5, None),
        ("E5", 4.0, "C3"),
        ("F5", 1.0, "F3"), ("F5", 1.0, None), ("F5", 1.5, "F3"), ("F5", 0.5, None),
        ("F5", 1.0, "C3"), ("E5", 1.0, None), ("E5", 1.0, "G3"), ("E5", 0.5, None), ("E5", 0.5, None),
        ("G5", 1.0, "G3"), ("G5", 1.0, None), ("F5", 1.0, "D3"), ("D5", 1.0, "G3"),
        ("C5", 3.5, "C3"), (None, 0.5, None),
    ]
    total_beats = sum(b for _, b, _ in score)
    total_samples = int(round(total_beats * beat_sec * sr))
    buf = [0.0] * total_samples
    tau = 2.0 * math.pi

    def mix_tone(start_idx: int, dur_sec: float, f: float, amp: float, decay: float, bright: bool) -> None:
        end_idx = min(total_samples, start_idx + int(dur_sec * sr))
        attack = max(1, int(0.008 * sr))
        for i in range(start_idx, end_idx):
            dt = (i - start_idx) / sr
            env = min(1.0, (i - start_idx + 1) / attack) * math.exp(-decay * dt)
            if end_idx - i < int(0.025 * sr):
                env *= max(0.0, (end_idx - i) / (0.025 * sr))
            sig = math.sin(tau * f * dt) + 0.24 * math.sin(tau * f * 2.0 * dt)
            if bright:
                sig += 0.12 * math.exp(-10.0 * dt) * math.sin(tau * f * 3.0 * dt)
            buf[i] += amp * env * sig

    def mix_sleighbell(start_idx: int, amp: float) -> None:
        dur_samples = min(total_samples - start_idx, int(0.11 * sr))
        for i in range(start_idx, start_idx + dur_samples):
            dt = (i - start_idx) / sr
            env = min(1.0, (i - start_idx + 1) / 30.0) * math.exp(-38.0 * dt)
            chime = (
                math.sin(tau * 3130.0 * dt)
                + 0.7 * math.sin(tau * 4390.0 * dt)
                + 0.5 * math.sin(tau * 5680.0 * dt)
            )
            buf[i] += amp * env * chime

    beat_cursor = 0.0
    for note, beats, bass in score:
        idx = int(round(beat_cursor * beat_sec * sr))
        if note:
            mix_tone(idx, max(0.32, beats * beat_sec * 1.15), freqs[note], 0.42, 3.1, True)
        if bass:
            mix_tone(idx, beat_sec * 2.1, freqs[bass], 0.22, 1.8, False)
        beat_cursor += beats

    # Crisp background sleigh bells on every beat & light off-beat shimmer
    half_beats = int(round(total_beats * 2))
    for hb in range(half_beats):
        idx = int(round((hb * 0.5) * beat_sec * sr))
        mix_sleighbell(idx, 0.045 if hb % 2 == 0 else 0.022)

    peak = max((abs(s) for s in buf), default=1.0) or 1.0
    scale = 27000.0 / peak
    pcm = array.array("h", (max(-32767, min(32767, int(s * scale))) for s in buf))
    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def synth_new_year_song(wav_path: str) -> None:
    """Synthesize a cheerful upbeat celesta + sparkle-chime Auld Lang Syne loop WAV."""
    sr = 22050
    beat_sec = 60.0 / 124.0  # ~124 BPM festive New Year bounce
    freqs = {
        "C3": 130.81, "D3": 146.83, "F3": 174.61, "G3": 196.00, "A3": 220.00, "Bb3": 233.08,
        "C4": 261.63, "D4": 293.66, "F4": 349.23, "G4": 392.00, "A4": 440.00, "Bb4": 466.16,
        "C5": 523.25, "D5": 587.33, "E5": 659.25, "F5": 698.46, "G5": 783.99, "A5": 880.00,
    }
    # Auld Lang Syne (public domain) in F major — (note_or_None, beats, bass_root_or_None)
    score = [
        # Pickup
        ("C4", 1.0, None),
        # Phrase 1: Should auld acquaintance be forgot
        ("F4", 1.5, "F3"), ("F4", 0.5, None), ("F4", 1.0, "F3"), ("A4", 1.0, None),
        ("G4", 1.5, "C3"), ("F4", 0.5, None), ("G4", 1.0, "C3"), ("A4", 1.0, None),
        # And never brought to mind
        ("F4", 1.5, "F3"), ("F4", 0.5, None), ("A4", 1.0, "A3"), ("C5", 1.0, None),
        ("D5", 3.0, "Bb3"), ("D5", 1.0, None),
        # Phrase 2: Should auld acquaintance be forgot
        ("C5", 1.5, "F3"), ("A4", 0.5, None), ("A4", 1.0, "F3"), ("F4", 1.0, None),
        ("G4", 1.5, "C3"), ("F4", 0.5, None), ("G4", 1.0, "C3"), ("A4", 1.0, None),
        # And auld lang syne
        ("F4", 1.5, "Bb3"), ("D4", 0.5, None), ("D4", 1.0, "C3"), ("C4", 1.0, None),
        ("F4", 3.0, "F3"), ("D5", 1.0, None),
        # Chorus 1: For auld lang syne, my dear
        ("C5", 1.5, "F3"), ("A4", 0.5, None), ("A4", 1.0, "F3"), ("F4", 1.0, None),
        ("G4", 1.5, "C3"), ("F4", 0.5, None), ("G4", 1.0, "C3"), ("D5", 1.0, None),
        # For auld lang syne
        ("C5", 1.5, "F3"), ("A4", 0.5, None), ("A4", 1.0, "A3"), ("C5", 1.0, None),
        ("D5", 3.0, "Bb3"), ("F5", 1.0, None),
        # Chorus 2: We'll take a cup o' kindness yet
        ("C5", 1.5, "F3"), ("A4", 0.5, None), ("A4", 1.0, "F3"), ("F4", 1.0, None),
        ("G4", 1.5, "C3"), ("F4", 0.5, None), ("G4", 1.0, "C3"), ("A4", 1.0, None),
        # For auld lang syne!
        ("F4", 1.5, "Bb3"), ("D4", 0.5, None), ("D4", 1.0, "C3"), ("C4", 1.0, None),
        ("F4", 3.0, "F3"), (None, 1.0, None),
    ]
    total_beats = sum(b for _, b, _ in score)
    total_samples = int(round(total_beats * beat_sec * sr))
    buf = [0.0] * total_samples
    tau = 2.0 * math.pi

    def mix_tone(start_idx: int, dur_sec: float, f: float, amp: float, decay: float, bright: bool) -> None:
        end_idx = min(total_samples, start_idx + int(dur_sec * sr))
        attack = max(1, int(0.008 * sr))
        for i in range(start_idx, end_idx):
            dt = (i - start_idx) / sr
            env = min(1.0, (i - start_idx + 1) / attack) * math.exp(-decay * dt)
            if end_idx - i < int(0.03 * sr):
                env *= max(0.0, (end_idx - i) / (0.03 * sr))
            sig = math.sin(tau * f * dt) + 0.28 * math.sin(tau * f * 2.0 * dt)
            if bright:
                sig += 0.16 * math.exp(-9.0 * dt) * math.sin(tau * f * 3.0 * dt)
            buf[i] += amp * env * sig

    def mix_sparkle(start_idx: int, amp: float, high: bool = False) -> None:
        dur_samples = min(total_samples - start_idx, int(0.16 * sr))
        f1 = 2637.0 if high else 2093.0
        f2 = 3951.0 if high else 3136.0
        for i in range(start_idx, start_idx + dur_samples):
            dt = (i - start_idx) / sr
            env = min(1.0, (i - start_idx + 1) / 28.0) * math.exp(-26.0 * dt)
            chime = math.sin(tau * f1 * dt) + 0.55 * math.sin(tau * f2 * dt)
            buf[i] += amp * env * chime

    beat_cursor = 0.0
    for note, beats, bass in score:
        idx = int(round(beat_cursor * beat_sec * sr))
        if note:
            # Play melody + gentle sparkle octave shimmer above
            mix_tone(idx, max(0.36, beats * beat_sec * 1.18), freqs[note], 0.42, 2.7, True)
            mix_tone(idx, max(0.28, beats * beat_sec * 0.9), freqs[note] * 2.0, 0.12, 4.8, False)
        if bass:
            mix_tone(idx, beat_sec * 2.2, freqs[bass], 0.24, 1.65, False)
            # Light warm fifth pulse on downbeats
            mix_tone(idx, beat_sec * 1.1, freqs[bass] * 1.5, 0.08, 3.2, False)
        beat_cursor += beats

    # Twinkling New Year party chimes on every beat & shimmer on upbeat
    for hb in range(int(round(total_beats * 2))):
        idx = int(round((hb * 0.5) * beat_sec * sr))
        mix_sparkle(idx, 0.036 if hb % 2 == 0 else 0.018, high=(hb % 4 == 0))

    peak = max((abs(s) for s in buf), default=1.0) or 1.0
    scale = 27000.0 / peak
    pcm = array.array("h", (max(-32767, min(32767, int(s * scale))) for s in buf))
    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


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
        is_song = cid in ("xmas-song", "ny-song")
        raw = os.path.join(OUT_DIR, f"{cid}_raw.wav" if is_song else f"{cid}_raw.mp3")
        out = os.path.join(OUT_DIR, f"{cid}.mp3")
        if not (args.only_missing and os.path.exists(out)):
            if is_song:
                if cid == "ny-song":
                    synth_new_year_song(raw)
                else:
                    synth_jingle_bells(raw)
                subprocess.run(
                    [ffmpeg, "-y", "-v", "error", "-i", raw,
                     "-af", "loudnorm=I=-18:TP=-1.5:LRA=9",
                     "-ac", "1", "-ar", "22050", "-b:a", "48k", out],
                    check=True,
                )
            else:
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
