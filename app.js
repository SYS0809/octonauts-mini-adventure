/* Octonauts Mini Adventure: a collection of browser-based mini-games. */
"use strict";

/* ---------- Game settings ---------- */
const TUNING = {
  targetMinPx: 64,          // smallest tappable element we ship
  diveStars:      { little: 4, big: 6 },
  diveSpeed:      { little: 26, big: 40 },   // px/s creature wander
  countRounds:    { little: 3, big: 4 },
  countRange:     { little: [1, 5], big: [3, 10] },
  silhouetteRounds:{ little: 3, big: 4 },
  silhouetteChoices:{ little: 3, big: 4 },
  hideRounds:     { little: 2, big: 3 },
  feedNeeded:     { little: 4, big: 6 },
  memoryRounds:   { little: 2, big: 3 },
  memoryStart:    { little: 3, big: 4 },
  memoryMax:      { little: 4, big: 6 },
  // the 4 "level-5" adventures: more steps, still impossible to fail
  washSpots:      { little: 5, big: 8 },
  cablePairs:     { little: 3, big: 4 },
  cableRounds:    { little: 2, big: 2 },
  bubbleNeed:     { little: 5, big: 8 },
  teethCount:     { little: 6, big: 10 },
  // levels 11-15: five more gentle, distinct ocean games
  treasureCount:  { little: 6, big: 9 },
  treasureChests: { little: 3, big: 4 },
  sizeRounds:     { little: 2, big: 3 },
  sizeCount:      { little: 3, big: 4 },
  photoNeed:      { little: 3, big: 5 },
  oddRounds:      { little: 3, big: 4 },
  oddCards:       { little: 4, big: 6 },
  catchNeed:      { little: 6, big: 10 },
  catchSpeed:     { little: 105, big: 145 },
  // Christmas Surprise (10 festive holiday levels)
  xtreeSpots:     { little: 5, big: 8 },
  xgiftRounds:    { little: 3, big: 4 },
  xcookieRounds:  { little: 3, big: 4 },
  xcookieRange:   { little: [1, 5], big: [3, 8] },
  xbellRounds:    { little: 2, big: 3 },
  xbellStart:     { little: 3, big: 4 },
  xbellMax:       { little: 4, big: 6 },
  xreindeerFind:  { little: 2, big: 3 },
  xreindeerSpots: { little: 6, big: 9 },
  xsnowRounds:    { little: 1, big: 2 },
  xlightPairs:    { little: 3, big: 4 },
  xstockingNeed:  { little: 7, big: 10 },
  xstockingSpeed: { little: 100, big: 140 },
  xsleighNeed:    { little: 6, big: 9 },
  xsleighSacks:   { little: 3, big: 4 },
  xchimneyNeed:   { little: 4, big: 6 },
  // Christmas Surprise Levels 11-25 (STEM + Gup A-Z / Terra-Gup Finale)
  xrobotRounds:   { little: 2, big: 2 },
  xtrainRounds:   { little: 1, big: 2 },
  xrocketRounds:  { little: 2, big: 3 },
  xgearsRounds:   { little: 2, big: 3 },
  xbridgeRounds:  { little: 2, big: 3 },
  xcircuitRounds: { little: 2, big: 3 },
  xmagnetRounds:  { little: 2, big: 3 },
  xradarRounds:   { little: 3, big: 4 },
  xdinoRounds:    { little: 2, big: 3 },
  xgupaRounds:    { little: 2, big: 2 },
  xgupbNeed:      { little: 6, big: 9 },
  xgupsRounds:    { little: 3, big: 4 },
  xterragupRounds:{ little: 2, big: 3 },
  xgupxRounds:    { little: 2, big: 3 },
  xgupzTargets:   { little: 5, big: 8 },
  // Avyan's Family Levels 1-10 (Habits, London & Indian Culture)
  fbusTrips:      { little: 2, big: 3 },
  fkitchenRounds: { little: 1, big: 2 },
  ftreeQuestions: { little: 4, big: 6 },
  fnamasteRounds: { little: 4, big: 5 },
  fmamaRuns:      { little: 12, big: 24 },
  frangoliRounds: { little: 2, big: 3 },
  fdiwaliRounds:  { little: 2, big: 3 },
  // Glow in the Dark Spooky House Levels 1-10
  glowFindTargets:{ little: 3, big: 5 },
  glowEyeRounds:  { little: 3, big: 4 },
  glowGhostRounds:{ little: 3, big: 4 },
  glowWebCount:   { little: 6, big: 10 },
  glowPotionRounds:{ little: 2, big: 3 },
  glowBatTargets: { little: 5, big: 8 },
  glowClockRounds:{ little: 3, big: 4 },
  // Glow in the Dark Spooky House Levels 11-25 (7-8yo STEM & logic challenges)
  glowMirrorRounds:{ little: 2, big: 3 },
  glowMazeRounds:  { little: 2, big: 3 },
  glowScaleRounds: { little: 2, big: 3 },
  glowCipherRounds:{ little: 2, big: 3 },
  glowPipeRounds:  { little: 2, big: 3 },
  glowGateRounds:  { little: 2, big: 3 },
  glowVaultRounds: { little: 2, big: 3 },
  glowGearRounds:  { little: 2, big: 3 },
  glowBridgeRounds:{ little: 2, big: 3 },
  glowSortCount:   { little: 4, big: 4 },
  glowOrganRounds: { little: 2, big: 3 },
  // Car Logos (10 car brand badge quiz levels)
  carQuizRounds:   { little: 3, big: 4 },
  carMatchPairs:   { little: 3, big: 4 },
  carScratchRounds:{ little: 2, big: 3 },
  carCountryRounds:{ little: 2, big: 3 },
  carSpellRounds:  { little: 2, big: 3 },
  carSortCount:    { little: 4, big: 6 },
  carBlitzRounds:  { little: 4, big: 5 },
};

/* ---------- tiny utils ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rand = (a, b) => a + Math.random() * (b - a);
const randInt = (a, b) => Math.floor(rand(a, b + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
function shuffle(arr){ for (let i = arr.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; }
const level = () => state.level; // "little" | "big"

/* ============================================================
   ART — one SVG creature family (create-game-assets)
   Shared stroke #07304d, flat fills, round caps, faces forward.
   ============================================================ */
const INK = "#07304d";
function svgWrap(inner, vb = "0 0 200 160", cls = ""){
  return `<svg viewBox="${vb}" class="${cls}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`;
}
const face = (x, y, r = 7) => `
  <circle cx="${x - 16}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="4"/>
  <circle cx="${x + 16}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="4"/>
  <circle cx="${x - 16}" cy="${y + 1}" r="${r * .45}" fill="${INK}"/>
  <circle cx="${x + 16}" cy="${y + 1}" r="${r * .45}" fill="${INK}"/>
  <path d="M${x - 12} ${y + 16} Q${x} ${y + 26} ${x + 12} ${y + 16}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <circle cx="${x - 30}" cy="${y + 13}" r="7" fill="#ffb3c7" opacity=".85"/>
  <circle cx="${x + 30}" cy="${y + 13}" r="7" fill="#ffb3c7" opacity=".85"/>`;

const CREATURE_ART = {
  whale: () => svgWrap(`
    <path d="M168 62 Q196 50 190 84 Q196 104 168 100" fill="#2bb3e6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="98" cy="86" rx="80" ry="48" fill="#38bdf8" stroke="${INK}" stroke-width="5"/>
    <path d="M34 104 Q98 142 162 104 Q150 136 98 138 Q46 136 34 104Z" fill="#e0f2fe"/>
    <path d="M84 42 Q80 24 64 18 M104 40 Q104 20 96 10 M122 44 Q130 26 142 20" fill="none" stroke="#2bb3e6" stroke-width="7" stroke-linecap="round"/>
    <path d="M78 92 Q92 106 108 92 Q92 98 78 92Z" fill="#0a6ea8"/>
    <ellipse cx="92" cy="116" rx="22" ry="13" fill="#7dd3fc" stroke="${INK}" stroke-width="4"/>
    ${face(72, 76, 8)}`),

  turtle: () => svgWrap(`
    <ellipse cx="52" cy="118" rx="22" ry="12" fill="#34d399" stroke="${INK}" stroke-width="4" transform="rotate(-18 52 118)"/>
    <ellipse cx="146" cy="118" rx="22" ry="12" fill="#34d399" stroke="${INK}" stroke-width="4" transform="rotate(18 146 118)"/>
    <circle cx="164" cy="92" r="24" fill="#6ee7b7" stroke="${INK}" stroke-width="5"/>
    ${face(164, 88, 6)}
    <ellipse cx="96" cy="92" rx="68" ry="50" fill="#10b981" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="96" cy="88" rx="40" ry="28" fill="#34d399" stroke="${INK}" stroke-width="4"/>
    <circle cx="96" cy="88" r="12" fill="#6ee7b7" stroke="${INK}" stroke-width="4"/>
    <circle cx="68" cy="102" r="9" fill="#6ee7b7"/><circle cx="124" cy="102" r="9" fill="#6ee7b7"/>`),

  crab: () => svgWrap(`
    <path d="M58 108 L24 130 M142 108 L176 130 M66 118 L44 142 M134 118 L156 142" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="30" cy="64" r="24" fill="#f87171" stroke="${INK}" stroke-width="5"/>
    <path d="M30 40 L16 52 L38 56Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="172" cy="64" r="24" fill="#f87171" stroke="${INK}" stroke-width="5"/>
    <path d="M172 40 L186 52 L164 56Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="100" cy="102" rx="62" ry="42" fill="#ef4444" stroke="${INK}" stroke-width="5"/>
    <path d="M84 64 L84 52 M116 64 L116 52" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="84" cy="48" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="116" cy="48" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <circle cx="84" cy="49" r="4" fill="${INK}"/><circle cx="116" cy="49" r="4" fill="${INK}"/>
    <path d="M82 106 Q100 122 118 106" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="72" cy="98" r="8" fill="#fca5a5"/><circle cx="128" cy="98" r="8" fill="#fca5a5"/>`),

  octopus: () => svgWrap(`
    <path d="M52 108 Q40 132 58 138 Q74 132 68 112 M84 118 Q80 142 98 144 Q114 140 112 118 M128 112 Q122 136 140 140 Q158 134 146 108" fill="#a78bfa" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M40 96 Q40 34 100 32 Q160 34 160 96 L160 112 Q100 128 40 112Z" fill="#8b5cf6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="68" cy="58" r="8" fill="#c4b5fd"/><circle cx="132" cy="52" r="6" fill="#c4b5fd"/><circle cx="100" cy="44" r="5" fill="#c4b5fd"/>
    ${face(100, 84, 8)}`),

  jellyfish: () => svgWrap(`
    <path d="M64 118 Q56 140 68 148 M88 124 Q82 146 94 152 M112 124 Q118 146 106 152 M136 118 Q144 140 132 148" fill="none" stroke="#f472b6" stroke-width="7" stroke-linecap="round"/>
    <path d="M36 88 Q36 30 100 28 Q164 30 164 88 Q146 74 132 88 Q118 74 100 88 Q82 74 68 88 Q54 74 36 88Z" fill="#f9a8d4" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="72" cy="52" r="10" fill="#fbcfe8"/><circle cx="128" cy="46" r="7" fill="#fbcfe8"/>
    ${face(100, 70, 7)}`),

  seahorse: () => svgWrap(`
    <path d="M108 108 Q150 118 140 138 Q130 154 112 144 Q126 138 120 128 Q114 118 100 122" fill="none" stroke="#f59e0b" stroke-width="12" stroke-linecap="round"/>
    <path d="M92 30 Q128 26 132 58 Q134 78 118 92 Q104 104 92 116 Q72 130 58 116 Q70 104 86 98 Q96 84 92 66 Q84 50 92 30Z" fill="#fbbf24" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M104 34 L92 14 L84 36 M122 44 L114 22 L104 42" fill="#f97316" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="112" cy="56" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="113" cy="57" r="4" fill="${INK}"/>
    <path d="M126 66 L152 72 L126 80Z" fill="#fbbf24" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M92 84 Q76 90 84 104 M96 100 Q80 106 88 118" fill="none" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>`),

  starfish: () => svgWrap(`
    <polygon points="100,22 118,76 174,78 130,112 146,166 100,134 54,166 70,112 26,78 82,76" fill="#fb923c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="72" cy="96" r="6" fill="#fdba74"/><circle cx="128" cy="96" r="6" fill="#fdba74"/><circle cx="100" cy="124" r="6" fill="#fdba74"/>
    ${face(100, 88, 6)}`),

  shark: () => svgWrap(`
    <path d="M176 84 Q196 74 190 98 Q196 118 174 110Z" fill="#64748b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M28 88 Q70 40 130 48 Q172 56 176 90 Q172 124 126 132 Q64 140 28 88Z" fill="#94a3b8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M44 106 Q90 134 150 112 Q128 136 88 134 Q56 130 44 106Z" fill="#f1f5f9"/>
    <path d="M92 48 Q104 16 126 22 Q118 42 116 52Z" fill="#64748b" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M74 118 L90 96 L104 120 L120 100 L132 116 Q100 132 74 118Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    ${face(66, 80, 7)}`),

  penguin: () => svgWrap(`
    <ellipse cx="76" cy="124" rx="18" ry="9" fill="#fb923c" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="126" cy="124" rx="18" ry="9" fill="#fb923c" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="100" cy="88" rx="54" ry="62" fill="#334155" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="100" cy="102" rx="34" ry="42" fill="#fff"/>
    <path d="M88 70 L112 70 L100 86Z" fill="#fb923c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="82" cy="58" r="8" fill="#fff"/><circle cx="118" cy="58" r="8" fill="#fff"/>
    <circle cx="83" cy="59" r="3.5" fill="${INK}"/><circle cx="117" cy="59" r="3.5" fill="${INK}"/>
    <path d="M48 88 Q30 112 44 128 Q60 122 58 100Z" fill="#334155" stroke="${INK}" stroke-width="4"/>
    <path d="M152 88 Q170 112 156 128 Q140 122 142 100Z" fill="#334155" stroke="${INK}" stroke-width="4"/>`),

  squid: () => svgWrap(`
    <path d="M58 118 Q44 142 66 148 Q84 142 78 120 M90 126 Q86 152 104 156 Q122 152 116 126 M128 118 Q120 144 140 148 Q158 142 146 116" fill="#c084fc" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M100 8 Q152 44 148 108 Q146 128 126 132 L74 132 Q54 128 52 108 Q48 44 100 8Z" fill="#a855f7" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M60 66 Q52 46 68 34 M140 66 Q148 46 132 34" fill="#7e22ce" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="74" cy="54" r="9" fill="#d8b4fe"/><circle cx="124" cy="48" r="6" fill="#d8b4fe"/><circle cx="104" cy="70" r="5" fill="#d8b4fe"/>
    <ellipse cx="52" cy="104" rx="18" ry="13" fill="#9333ea" stroke="${INK}" stroke-width="4" transform="rotate(-24 52 104)"/>
    <ellipse cx="148" cy="104" rx="18" ry="13" fill="#9333ea" stroke="${INK}" stroke-width="4" transform="rotate(24 148 104)"/>
    ${face(100, 96, 10)}`),

  fish: (body = "#fb923c", stripe = "#ea580c") => svgWrap(`
    <path d="M158 80 L190 48 Q184 80 190 112Z" fill="${stripe}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="96" cy="80" rx="70" ry="44" fill="${body}" stroke="${INK}" stroke-width="5"/>
    <path d="M84 42 Q74 80 84 118 M118 48 Q108 80 118 112" fill="none" stroke="${stripe}" stroke-width="9"/>
    <path d="M88 48 Q100 28 118 40 Q104 54 88 48Z" fill="${stripe}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    ${face(66, 74, 7)}`),

  squidplain: () => svgWrap(`
    <path d="M58 118 Q44 142 66 148 Q84 142 78 120 M90 126 Q86 152 104 156 Q122 152 116 126 M128 118 Q120 144 140 148 Q158 142 146 116" fill="#c084fc" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M100 8 Q152 44 148 108 Q146 128 126 132 L74 132 Q54 128 52 108 Q48 44 100 8Z" fill="#a855f7" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M60 66 Q52 46 68 34 M140 66 Q148 46 132 34" fill="#7e22ce" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="74" cy="54" r="9" fill="#d8b4fe"/><circle cx="124" cy="48" r="6" fill="#d8b4fe"/><circle cx="104" cy="70" r="5" fill="#d8b4fe"/>
    <ellipse cx="52" cy="104" rx="18" ry="13" fill="#9333ea" stroke="${INK}" stroke-width="4" transform="rotate(-24 52 104)"/>
    <ellipse cx="148" cy="104" rx="18" ry="13" fill="#9333ea" stroke="${INK}" stroke-width="4" transform="rotate(24 148 104)"/>
    <circle cx="78" cy="74" r="10" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="122" cy="74" r="10" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <circle cx="79" cy="75" r="4.5" fill="${INK}"/><circle cx="121" cy="75" r="4.5" fill="${INK}"/>`),

  fishcookie: () => svgWrap(`
    <path d="M150 80 L178 56 Q172 80 178 104Z" fill="#d97706" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="94" cy="80" rx="64" ry="40" fill="#f59e0b" stroke="${INK}" stroke-width="5"/>
    <path d="M80 44 Q70 80 80 116 M112 48 Q102 80 112 112" fill="none" stroke="#b45309" stroke-width="8"/>
    <circle cx="62" cy="74" r="8" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="63" cy="75" r="3.5" fill="${INK}"/>
    <path d="M42 88 Q54 96 66 88" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`),

  seaweed: () => svgWrap(`
    <path d="M60 150 Q40 105 66 74 Q86 50 64 16" fill="none" stroke="#059669" stroke-width="13" stroke-linecap="round"/>
    <path d="M118 150 Q138 108 114 78 Q96 54 120 20" fill="none" stroke="#10b981" stroke-width="11" stroke-linecap="round"/>
    <circle cx="140" cy="118" r="13" fill="#f472b6" stroke="${INK}" stroke-width="4"/><circle cx="140" cy="118" r="4" fill="#fff"/>`),

  rock: () => svgWrap(`
    <path d="M34 122 Q30 74 76 58 Q110 38 142 62 Q172 84 164 122 Q100 140 34 122Z" fill="#94a3b8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M64 92 Q92 72 122 84" fill="none" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round"/>
    <circle cx="88" cy="106" r="6" fill="#cbd5e1"/><circle cx="126" cy="100" r="5" fill="#cbd5e1"/>`),

  shell: () => svgWrap(`
    <path d="M100 18 Q168 44 162 104 Q158 138 100 140 Q42 138 38 104 Q32 44 100 18Z" fill="#fda4af" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M100 22 L100 136 M62 44 Q78 86 70 132 M138 44 Q122 86 130 132" fill="none" stroke="#e11d48" stroke-width="6"/>
    <circle cx="100" cy="132" r="12" fill="#fff" stroke="${INK}" stroke-width="4"/>`),

  narwhal: () => svgWrap(`
    <path d="M158 76 Q190 62 186 92 Q192 114 156 106Z" fill="#38bdf8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="98" cy="92" rx="68" ry="42" fill="#67e8f9" stroke="${INK}" stroke-width="5"/>
    <path d="M46 112 Q98 140 150 112 Q136 134 98 134 Q60 134 46 112Z" fill="#ecfeff"/>
    <polygon points="38,76 6,34 52,64" fill="#fde047" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M22 54 L36 48 M30 64 L44 58" stroke="#ca8a04" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="88" cy="64" r="6" fill="#a5f3fc"/><circle cx="118" cy="72" r="8" fill="#a5f3fc"/>
    ${face(74, 84, 7)}`),

  clownfish: () => svgWrap(`
    <path d="M154 84 L186 52 Q180 84 186 116Z" fill="#fb923c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="96" cy="84" rx="68" ry="44" fill="#f97316" stroke="${INK}" stroke-width="5"/>
    <path d="M84 42 Q74 84 84 126 L102 126 Q92 84 102 42Z" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <path d="M124 46 Q116 84 124 122 L138 120 Q130 84 138 48Z" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <path d="M90 42 Q104 22 122 36 Q108 50 90 42Z" fill="#fb923c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    ${face(62, 78, 7)}`),

  dolphin: () => svgWrap(`
    <path d="M162 84 Q194 68 188 94 Q196 114 160 104Z" fill="#0284c7" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M92 48 Q106 16 126 24 Q118 44 114 54Z" fill="#0284c7" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M22 92 Q42 52 104 50 Q158 52 166 90 Q154 128 96 128 Q42 126 22 92Z" fill="#38bdf8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M16 94 Q32 82 44 90 Q34 104 16 94Z" fill="#7dd3fc" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M44 108 Q96 134 148 106 Q132 128 96 128 Q60 128 44 108Z" fill="#e0f2fe"/>
    ${face(68, 82, 7)}`),

  manta: () => svgWrap(`
    <path d="M100 116 L100 154" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <path d="M100 32 Q132 48 186 72 Q156 106 100 126 Q44 106 14 72 Q68 48 100 32Z" fill="#6366f1" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M74 44 Q64 24 76 18 M126 44 Q136 24 124 18" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="100" cy="88" rx="34" ry="26" fill="#c7d2fe"/>
    <circle cx="52" cy="72" r="7" fill="#a5b4fc"/><circle cx="148" cy="72" r="7" fill="#a5b4fc"/>
    ${face(100, 74, 7)}`),

  otter: () => svgWrap(`
    <circle cx="58" cy="36" r="14" fill="#b45309" stroke="${INK}" stroke-width="5"/>
    <circle cx="142" cy="36" r="14" fill="#b45309" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="100" cy="116" rx="54" ry="34" fill="#b45309" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="100" cy="122" rx="32" ry="22" fill="#fde68a"/>
    <circle cx="100" cy="68" r="46" fill="#d97706" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="100" cy="80" rx="28" ry="20" fill="#fef3c7" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="100" cy="72" rx="9" ry="7" fill="${INK}"/>
    <path d="M100 79 L100 86 M88 89 Q100 97 112 89" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M58 78 L76 80 M58 88 L76 86 M142 78 L124 80 M142 88 L124 86" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="80" cy="58" r="7" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="120" cy="58" r="7" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <circle cx="81" cy="59" r="3" fill="${INK}"/><circle cx="119" cy="59" r="3" fill="${INK}"/>`),

  xmastree: () => svgWrap(`
    <rect x="86" y="124" width="28" height="24" rx="5" fill="#92400e" stroke="${INK}" stroke-width="5"/>
    <polygon points="100,66 164,128 36,128" fill="#15803d" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="100,44 150,96 50,96" fill="#16a34a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="100,26 136,68 64,68" fill="#22c55e" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="100,6 107,20 122,22 111,32 114,47 100,40 86,47 89,32 78,22 93,20" fill="#fde047" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="84" cy="82" r="8" fill="#ef4444" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="118" cy="84" r="8" fill="#38bdf8" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="72" cy="114" r="9" fill="#facc15" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="104" cy="108" r="8" fill="#f472b6" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="132" cy="116" r="8" fill="#ef4444" stroke="${INK}" stroke-width="3.5"/>`),

  giftbox: () => svgWrap(`
    <rect x="44" y="56" width="112" height="86" rx="14" fill="#ef4444" stroke="${INK}" stroke-width="5"/>
    <rect x="38" y="42" width="124" height="26" rx="10" fill="#f87171" stroke="${INK}" stroke-width="5"/>
    <rect x="88" y="42" width="24" height="100" fill="#fde047" stroke="${INK}" stroke-width="4"/>
    <rect x="44" y="88" width="112" height="20" fill="#fde047" stroke="${INK}" stroke-width="4"/>
    <path d="M100 42 C78 14 54 22 66 42 Z" fill="#facc15" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M100 42 C122 14 146 22 134 42 Z" fill="#facc15" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="100" cy="42" r="9" fill="#fde047" stroke="${INK}" stroke-width="4"/>`),

  gingerbread: () => svgWrap(`
    <circle cx="100" cy="48" r="30" fill="#d97706" stroke="${INK}" stroke-width="5"/>
    <path d="M50 86 Q100 66 150 86 Q142 106 124 98 L130 144 Q112 152 106 130 L94 130 Q88 152 70 144 L76 98 Q58 106 50 86Z" fill="#d97706" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="88" cy="44" r="5" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="112" cy="44" r="5" fill="#fff" stroke="${INK}" stroke-width="3"/>
    <path d="M88 58 Q100 68 112 58" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="100" cy="96" r="7" fill="#ef4444" stroke="#fff" stroke-width="3"/>
    <circle cx="100" cy="116" r="7" fill="#22c55e" stroke="#fff" stroke-width="3"/>`),

  jinglebell: () => svgWrap(`
    <path d="M68 110 C68 58 84 42 100 42 C116 42 132 58 132 110 L146 126 L54 126 Z" fill="#facc15" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="100" cy="132" r="12" fill="#eab308" stroke="${INK}" stroke-width="4.5"/>
    <path d="M82 40 C66 20 50 26 60 44 Z" fill="#ef4444" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M118 40 C134 20 150 26 140 44 Z" fill="#ef4444" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="100" cy="40" r="10" fill="#dc2626" stroke="${INK}" stroke-width="4"/>
    <path d="M82 72 Q80 94 74 108" fill="none" stroke="#fef9c3" stroke-width="6" stroke-linecap="round"/>`),

  reindeer: () => svgWrap(`
    <path d="M72 48 L56 16 M56 28 L42 22 M64 36 L78 24" fill="none" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
    <path d="M128 48 L144 16 M144 28 L158 22 M136 36 L122 24" fill="none" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="52" cy="64" rx="18" ry="10" fill="#b45309" stroke="${INK}" stroke-width="4.5" transform="rotate(-24 52 64)"/>
    <ellipse cx="148" cy="64" rx="18" ry="10" fill="#b45309" stroke="${INK}" stroke-width="4.5" transform="rotate(24 148 64)"/>
    <ellipse cx="100" cy="88" rx="46" ry="44" fill="#b45309" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="100" cy="104" rx="30" ry="24" fill="#fde68a" stroke="${INK}" stroke-width="4"/>
    <circle cx="82" cy="74" r="7" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="118" cy="74" r="7" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <circle cx="83" cy="75" r="3" fill="${INK}"/><circle cx="117" cy="75" r="3" fill="${INK}"/>
    <circle cx="100" cy="96" r="12" fill="#ef4444" stroke="${INK}" stroke-width="4"/>
    <circle cx="96" cy="92" r="4" fill="#fecaca"/>
    <path d="M88 114 Q100 124 112 114" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`),

  snowman: () => svgWrap(`
    <circle cx="100" cy="112" r="36" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <circle cx="100" cy="66" r="26" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <path d="M74 84 Q100 94 126 84" fill="none" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
    <path d="M114 86 L124 112" stroke="#ef4444" stroke-width="9" stroke-linecap="round"/>
    <rect x="74" y="34" width="52" height="10" rx="5" fill="#1e293b" stroke="${INK}" stroke-width="4"/>
    <rect x="82" y="12" width="36" height="24" rx="5" fill="#334155" stroke="${INK}" stroke-width="4"/>
    <rect x="82" y="28" width="36" height="6" fill="#ef4444"/>
    <circle cx="90" cy="60" r="4" fill="${INK}"/><circle cx="110" cy="60" r="4" fill="${INK}"/>
    <polygon points="100,66 126,71 100,76" fill="#f97316" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="100" cy="104" r="4.5" fill="${INK}"/><circle cx="100" cy="120" r="4.5" fill="${INK}"/>`),

  xmaslights: () => svgWrap(`
    <path d="M18 54 Q60 92 100 58 Q140 28 182 64" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="42" cy="84" rx="14" ry="20" fill="#ef4444" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="82" cy="88" rx="14" ry="20" fill="#facc15" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="122" cy="66" rx="14" ry="20" fill="#22c55e" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="162" cy="86" rx="14" ry="20" fill="#38bdf8" stroke="${INK}" stroke-width="4"/>
    <circle cx="42" cy="78" r="4" fill="#fecaca"/><circle cx="82" cy="82" r="4" fill="#fef9c3"/>
    <circle cx="122" cy="60" r="4" fill="#bbf7d0"/><circle cx="162" cy="80" r="4" fill="#e0f2fe"/>`),

  stocking: () => svgWrap(`
    <path d="M98 16 Q118 4 126 24 L112 52" fill="none" stroke="#ef4444" stroke-width="14" stroke-linecap="round"/>
    <path d="M98 16 Q118 4 126 24 L112 52" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="7 8" stroke-linecap="round"/>
    <path d="M74 44 L126 44 L126 98 Q126 138 82 142 Q50 144 50 120 Q50 100 74 98 Z" fill="#dc2626" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M50 120 Q64 114 74 138" fill="#f87171"/>
    <rect x="66" y="34" width="68" height="24" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/>`),

  sleigh: () => svgWrap(`
    <path d="M24 128 L158 128 Q182 128 182 102" fill="none" stroke="#facc15" stroke-width="8" stroke-linecap="round"/>
    <path d="M62 112 L56 128 M126 112 L132 128" stroke="#ca8a04" stroke-width="7" stroke-linecap="round"/>
    <rect x="96" y="42" width="32" height="34" rx="6" fill="#22c55e" stroke="${INK}" stroke-width="4"/>
    <rect x="64" y="48" width="30" height="28" rx="6" fill="#38bdf8" stroke="${INK}" stroke-width="4"/>
    <path d="M34 62 Q48 116 96 116 L152 116 Q168 82 146 68 Q128 90 92 84 Q66 80 56 54 Z" fill="#dc2626" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M40 62 L56 54 Q66 80 92 84" fill="none" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>`),

  santahat: () => svgWrap(`
    <polygon points="44,34 49,44 60,46 52,53 54,64 44,58 34,64 36,53 28,46 39,44" fill="#fde047" stroke="${INK}" stroke-width="3.5"/>
    <polygon points="164,46 168,54 177,55 170,61 172,70 164,65 156,70 158,61 151,55 160,54" fill="#fde047" stroke="${INK}" stroke-width="3.5"/>
    <path d="M52 102 Q72 28 134 38 Q154 42 154 78 L138 102 Z" fill="#dc2626" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="154" cy="78" r="16" fill="#fff" stroke="${INK}" stroke-width="4.5"/>
    <rect x="42" y="96" width="112" height="30" rx="15" fill="#fff" stroke="${INK}" stroke-width="5"/>`),

  seal: () => svgWrap(`
    <path d="M148 104 Q182 94 186 120 Q168 128 148 120Z" fill="#64748b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="100" cy="100" rx="64" ry="38" fill="#94a3b8" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="52" cy="122" rx="22" ry="11" fill="#64748b" stroke="${INK}" stroke-width="4.5" transform="rotate(-18 52 122)"/>
    <circle cx="68" cy="72" r="34" fill="#cbd5e1" stroke="${INK}" stroke-width="5"/>
    <circle cx="120" cy="88" r="6" fill="#64748b"/><circle cx="138" cy="102" r="5" fill="#64748b"/>
    <path d="M36 78 L54 80 M36 88 L54 86 M84 78 L102 80 M84 88 L102 86" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    ${face(68, 66, 6.5)}`),

  beluga: () => svgWrap(`
    <path d="M156 84 Q188 64 182 92 Q188 118 154 104Z" fill="#bae6fd" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M22 92 Q26 42 86 42 Q146 44 162 88 Q150 126 92 126 Q32 126 22 92Z" fill="#f8fafc" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M40 60 Q58 46 82 52" fill="none" stroke="#bae6fd" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="92" cy="122" rx="18" ry="10" fill="#e0f2fe" stroke="${INK}" stroke-width="4.5" transform="rotate(14 92 122)"/>
    ${face(66, 82, 7)}`),

  orca: () => svgWrap(`
    <path d="M158 84 Q190 62 184 94 Q190 116 154 104Z" fill="#1e293b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M90 48 L110 14 L120 50Z" fill="#1e293b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="98" cy="88" rx="68" ry="42" fill="#1e293b" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="94" cy="110" rx="44" ry="18" fill="#fff"/>
    <ellipse cx="86" cy="70" rx="13" ry="8" fill="#fff" transform="rotate(-15 86 70)"/>
    <circle cx="52" cy="80" r="6" fill="#fff"/><circle cx="78" cy="80" r="6" fill="#fff"/>
    <circle cx="52" cy="81" r="2.8" fill="${INK}"/><circle cx="78" cy="81" r="2.8" fill="${INK}"/>
    <path d="M54 96 Q66 105 78 96" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`),

  puffer: () => svgWrap(`
    <polygon points="100,14 110,32 132,20 130,42 156,38 144,58 170,66 150,82 172,100 148,108 156,132 132,126 122,148 100,134 78,148 68,126 44,132 52,108 28,100 50,82 30,66 56,58 44,38 70,42 68,20 90,32" fill="#facc15" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="100" cy="82" r="46" fill="#fde047" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="100" cy="100" rx="28" ry="18" fill="#fef9c3"/>
    ${face(100, 74, 7)}`),

  lobster: () => svgWrap(`
    <path d="M84 38 Q56 16 38 30 M116 38 Q144 16 162 30" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M54 54 C30 22 10 38 22 66 C18 82 40 84 54 66Z" fill="#ef4444" stroke="${INK}" stroke-width="4.5"/>
    <path d="M146 54 C170 22 190 38 178 66 C182 82 160 84 146 66Z" fill="#ef4444" stroke="${INK}" stroke-width="4.5"/>
    <ellipse cx="100" cy="86" rx="34" ry="48" fill="#ef4444" stroke="${INK}" stroke-width="5"/>
    <path d="M72 100 Q100 108 128 100 M74 118 Q100 126 126 118" fill="none" stroke="#b91c1c" stroke-width="4.5"/>
    <path d="M76 132 L124 132 L134 150 L66 150Z" fill="#f87171" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    ${face(100, 66, 6.5)}`),

  walrus: () => svgWrap(`
    <ellipse cx="100" cy="102" rx="64" ry="44" fill="#a16207" stroke="${INK}" stroke-width="5"/>
    <circle cx="100" cy="64" r="40" fill="#ca8a04" stroke="${INK}" stroke-width="5"/>
    <polygon points="78,86 72,126 88,88" fill="#fefce8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="122,86 128,126 112,88" fill="#fefce8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="84" cy="78" rx="18" ry="13" fill="#fde68a" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="116" cy="78" rx="18" ry="13" fill="#fde68a" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="100" cy="68" rx="8" ry="6" fill="${INK}"/>
    <circle cx="82" cy="54" r="6.5" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="118" cy="54" r="6.5" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="83" cy="55" r="3" fill="${INK}"/><circle cx="117" cy="55" r="3" fill="${INK}"/>`),

  angelfish: () => svgWrap(`
    <path d="M148 80 L182 54 Q174 80 182 106Z" fill="#facc15" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="100,14 146,80 100,146 34,80" fill="#fde047" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M74 44 L74 116 M106 24 L106 136 M128 52 L128 108" stroke="#0284c7" stroke-width="11" stroke-linecap="round"/>
    ${face(72, 74, 6.5)}`),

  stingray: () => svgWrap(`
    <path d="M100 116 Q106 144 96 154" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <path d="M100 26 Q142 42 184 80 Q152 118 100 124 Q48 118 16 80 Q58 42 100 26Z" fill="#0d9488" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="52" cy="78" r="6" fill="#99f6e4"/><circle cx="148" cy="78" r="6" fill="#99f6e4"/>
    <circle cx="70" cy="96" r="5" fill="#99f6e4"/><circle cx="130" cy="96" r="5" fill="#99f6e4"/>
    ${face(100, 68, 7)}`),

  manatee: () => svgWrap(`
    <ellipse cx="164" cy="92" rx="22" ry="26" fill="#94a3b8" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="98" cy="86" rx="68" ry="42" fill="#cbd5e1" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="90" cy="118" rx="18" ry="10" fill="#94a3b8" stroke="${INK}" stroke-width="4.5"/>
    <ellipse cx="52" cy="90" rx="22" ry="18" fill="#e2e8f0" stroke="${INK}" stroke-width="4"/>
    <circle cx="44" cy="72" r="5.5" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="72" cy="72" r="5.5" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="44" cy="73" r="2.6" fill="${INK}"/><circle cx="72" cy="73" r="2.6" fill="${INK}"/>
    <path d="M44 94 Q54 102 64 94" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`),

  hermit: () => svgWrap(`
    <path d="M72 58 Q112 18 152 46 Q178 72 162 114 Q134 134 90 124 Q58 106 72 58Z" fill="#fb923c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M104 42 Q130 60 122 106 M132 46 Q152 68 142 108" fill="none" stroke="#fde047" stroke-width="7" stroke-linecap="round"/>
    <circle cx="68" cy="108" r="26" fill="#ef4444" stroke="${INK}" stroke-width="5"/>
    <circle cx="42" cy="126" r="12" fill="#dc2626" stroke="${INK}" stroke-width="4"/>
    ${face(64, 102, 6)}`),

  mummy: () => svgWrap(`
    <path d="M26 30 C26 20 38 20 40 28 C42 20 54 20 54 30 C54 40 40 48 40 48 C40 48 26 40 26 30Z" fill="#f472b6" stroke="${INK}" stroke-width="3.5"/>
    <path d="M148 34 C148 25 158 25 160 32 C162 25 172 25 172 34 C172 42 160 49 160 49 C160 49 148 42 148 34Z" fill="#fde047" stroke="${INK}" stroke-width="3.5"/>
    <path d="M62 110 C62 88 138 88 138 110 L146 146 L54 146Z" fill="#dc2626" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M68 116 Q100 130 132 116" fill="none" stroke="#22c55e" stroke-width="11" stroke-linecap="round"/>
    <path d="M56 80 Q54 34 100 34 Q146 34 144 80 L148 112 Q100 118 52 112Z" fill="#78350f" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="100" cy="76" r="34" fill="#fed7aa" stroke="${INK}" stroke-width="5"/>
    <path d="M64 60 Q98 18 138 30 L144 54 L64 60Z" fill="#dc2626" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="144" cy="40" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <rect x="64" y="48" width="72" height="14" rx="7" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <circle cx="122" cy="52" r="6" fill="#22c55e"/><circle cx="126" cy="56" r="4" fill="#ef4444"/>
    ${face(100, 74, 6)}`),

  daddy: () => svgWrap(`
    <polygon points="36,34 40,44 50,45 43,52 45,62 36,57 27,62 29,52 22,45 32,44" fill="#fde047" stroke="${INK}" stroke-width="3.5"/>
    <polygon points="164,34 168,44 178,45 171,52 173,62 164,57 155,62 157,52 150,45 160,44" fill="#fde047" stroke="${INK}" stroke-width="3.5"/>
    <path d="M58 110 C58 88 142 88 142 110 L148 146 L52 146Z" fill="#15803d" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M70 116 Q100 128 130 116" fill="none" stroke="#ef4444" stroke-width="11" stroke-linecap="round"/>
    <circle cx="100" cy="76" r="35" fill="#fed7aa" stroke="${INK}" stroke-width="5"/>
    <path d="M66 58 Q98 14 140 28 L146 52 L66 58Z" fill="#dc2626" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="146" cy="38" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <rect x="64" y="48" width="74" height="14" rx="7" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <path d="M74 96 Q100 112 126 96" fill="none" stroke="#78350f" stroke-width="4" stroke-linecap="round" opacity=".35"/>
    ${face(100, 72, 6)}`),

  toyrobot: () => svgWrap(`
    <line x1="100" y1="20" x2="100" y2="38" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="100" cy="18" r="9" fill="#fde047" stroke="${INK}" stroke-width="4"/>
    <rect x="64" y="38" width="72" height="44" rx="14" fill="#ef4444" stroke="${INK}" stroke-width="5"/>
    <rect x="74" y="48" width="52" height="22" rx="8" fill="#0f172a" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="88" cy="59" r="5" fill="#38bdf8"/><circle cx="112" cy="59" r="5" fill="#38bdf8"/>
    <path d="M36 92 H60 M140 92 H164" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="32" cy="92" r="9" fill="#facc15" stroke="${INK}" stroke-width="4"/><circle cx="168" cy="92" r="9" fill="#facc15" stroke="${INK}" stroke-width="4"/>
    <rect x="58" y="84" width="84" height="52" rx="14" fill="#dc2626" stroke="${INK}" stroke-width="5"/>
    <circle cx="100" cy="110" r="14" fill="#fde047" stroke="${INK}" stroke-width="4"/>
    <circle cx="100" cy="110" r="5" fill="#dc2626"/>
    <rect x="66" y="136" width="24" height="14" rx="5" fill="#475569" stroke="${INK}" stroke-width="4"/>
    <rect x="110" y="136" width="24" height="14" rx="5" fill="#475569" stroke="${INK}" stroke-width="4"/>`),

  train: () => svgWrap(`
    <circle cx="62" cy="24" r="10" fill="#e2e8f0" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="46" cy="18" r="7" fill="#f8fafc" stroke="${INK}" stroke-width="3"/>
    <rect x="114" y="44" width="50" height="58" rx="8" fill="#15803d" stroke="${INK}" stroke-width="5"/>
    <rect x="124" y="54" width="30" height="22" rx="5" fill="#fef08a" stroke="${INK}" stroke-width="4"/>
    <rect x="108" y="34" width="62" height="12" rx="6" fill="#facc15" stroke="${INK}" stroke-width="4.5"/>
    <rect x="44" y="64" width="72" height="44" rx="10" fill="#dc2626" stroke="${INK}" stroke-width="5"/>
    <rect x="52" y="38" width="18" height="26" rx="4" fill="#334155" stroke="${INK}" stroke-width="4.5"/>
    <polygon points="44,108 24,126 48,126" fill="#facc15" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="38" y="106" width="132" height="14" rx="6" fill="#b91c1c" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="64" cy="126" r="14" fill="#facc15" stroke="${INK}" stroke-width="5"/>
    <circle cx="102" cy="126" r="14" fill="#facc15" stroke="${INK}" stroke-width="5"/>
    <circle cx="144" cy="122" r="18" fill="#facc15" stroke="${INK}" stroke-width="5"/>
    <circle cx="64" cy="126" r="5" fill="${INK}"/><circle cx="102" cy="126" r="5" fill="${INK}"/><circle cx="144" cy="122" r="6" fill="${INK}"/>`),

  rocket: () => svgWrap(`
    <path d="M86 122 Q100 156 114 122 Z" fill="#f97316" stroke="${INK}" stroke-width="4.5"/>
    <path d="M92 122 Q100 144 108 122 Z" fill="#fde047"/>
    <polygon points="66,94 42,126 70,118" fill="#dc2626" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="134,94 158,126 130,118" fill="#dc2626" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M100 16 C128 38 134 80 128 118 H72 C66 80 72 38 100 16Z" fill="#f8fafc" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M84 32 Q100 22 116 32 L120 46 H80 Z" fill="#ef4444" stroke="${INK}" stroke-width="4"/>
    <circle cx="100" cy="74" r="17" fill="#38bdf8" stroke="${INK}" stroke-width="5"/>
    <circle cx="95" cy="69" r="5" fill="#e0f2fe"/>
    <rect x="74" y="102" width="52" height="12" rx="4" fill="#22c55e" stroke="${INK}" stroke-width="3.5"/>`),

  gear: () => svgWrap(`
    <g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">
      <circle cx="76" cy="76" r="38" fill="#f59e0b" stroke-dasharray="14 9"/>
      <circle cx="76" cy="76" r="34" fill="#fbbf24"/>
      <circle cx="76" cy="76" r="14" fill="#fff"/>
      <circle cx="136" cy="108" r="27" fill="#0ea5e9" stroke-dasharray="11 7"/>
      <circle cx="136" cy="108" r="24" fill="#38bdf8"/>
      <circle cx="136" cy="108" r="9" fill="#fff"/>
    </g>`),

  snowtruck: () => svgWrap(`
    <rect x="84" y="26" width="24" height="12" rx="6" fill="#fde047" stroke="${INK}" stroke-width="4"/>
    <path d="M74 38 H134 Q158 38 164 64 L168 106 H62 V54 Q62 38 74 38Z" fill="#2563eb" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="114" y="50" width="38" height="24" rx="6" fill="#bae6fd" stroke="${INK}" stroke-width="4"/>
    <path d="M58 68 L28 96 Q20 112 36 122 L58 118 Z" fill="#facc15" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="64" y="48" width="40" height="40" rx="6" fill="#dc2626" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="84" cy="122" r="20" fill="#334155" stroke="${INK}" stroke-width="5"/>
    <circle cx="144" cy="122" r="20" fill="#334155" stroke="${INK}" stroke-width="5"/>
    <circle cx="84" cy="122" r="8" fill="#facc15"/><circle cx="144" cy="122" r="8" fill="#facc15"/>`),

  battery: () => svgWrap(`
    <rect x="78" y="20" width="44" height="16" rx="6" fill="#cbd5e1" stroke="${INK}" stroke-width="4.5"/>
    <rect x="54" y="34" width="92" height="106" rx="18" fill="#0f172a" stroke="${INK}" stroke-width="5"/>
    <rect x="66" y="46" width="68" height="82" rx="10" fill="#22c55e" stroke="${INK}" stroke-width="4"/>
    <polygon points="108,54 82,90 100,90 90,122 122,82 103,82" fill="#fde047" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`),

  magnet: () => svgWrap(`
    <path d="M52 38 V94 C52 126 148 126 148 94 V38 H118 V92 C118 106 82 106 82 92 V38 Z" fill="#ef4444" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="52" y="34" width="30" height="22" rx="4" fill="#cbd5e1" stroke="${INK}" stroke-width="4.5"/>
    <rect x="118" y="34" width="30" height="22" rx="4" fill="#cbd5e1" stroke="${INK}" stroke-width="4.5"/>
    <path d="M88 22 L100 12 L104 26 L116 18" fill="none" stroke="#fde047" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`),

  compass: () => svgWrap(`
    <circle cx="100" cy="24" r="10" fill="none" stroke="#facc15" stroke-width="6"/>
    <circle cx="100" cy="86" r="54" fill="#facc15" stroke="${INK}" stroke-width="5"/>
    <circle cx="100" cy="86" r="42" fill="#0f172a" stroke="${INK}" stroke-width="4"/>
    <circle cx="100" cy="86" r="28" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4 4"/>
    <polygon points="100,48 112,86 100,82 88,86" fill="#ef4444" stroke="#fff" stroke-width="2.5"/>
    <polygon points="100,124 112,86 100,90 88,86" fill="#f8fafc" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="100" cy="86" r="6" fill="#fde047"/>`),

  dino: () => svgWrap(`
    <path d="M54 110 L26 124 L58 130 Z" fill="#16a34a" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M62 74 C52 88 52 126 76 136 H122 C136 122 134 94 116 84 L120 48 Q112 24 84 26 Q62 30 62 56 Z" fill="#22c55e" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M114 54 H150 Q156 70 140 74 H114" fill="#22c55e" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M72 34 Q96 8 128 22 L134 38 L72 40Z" fill="#dc2626" stroke="${INK}" stroke-width="4"/>
    <circle cx="134" cy="26" r="7" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
    <rect x="70" y="34" width="52" height="10" rx="5" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="106" cy="50" r="6" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="108" cy="50" r="3" fill="${INK}"/>
    <ellipse cx="98" cy="110" rx="18" ry="20" fill="#bbf7d0"/>`),

  gupa: () => svgWrap(`
    <path d="M100 32 Q126 12 152 24" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="154" cy="26" r="9" fill="#fde047" stroke="${INK}" stroke-width="4"/>
    <polygon points="34,82 14,62 18,104" fill="#f97316" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <ellipse cx="100" cy="86" rx="68" ry="42" fill="#facc15" stroke="${INK}" stroke-width="5"/>
    <circle cx="122" cy="80" r="24" fill="#bae6fd" stroke="${INK}" stroke-width="5"/>
    <path d="M58 66 L70 102 M82 66 L70 102 M61 88 H79" stroke="#dc2626" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M44 114 Q100 132 156 114" fill="none" stroke="#ea580c" stroke-width="7" stroke-linecap="round"/>`),

  gupb: () => svgWrap(`
    <polygon points="88,42 106,14 118,44" fill="#ea580c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="34,86 12,64 16,108" fill="#fb923c" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M36 92 C40 50 132 42 178 86 C150 116 46 118 36 92Z" fill="#f97316" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M62 66 L54 96 M80 62 L72 96" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <path d="M114 62 Q144 62 156 84 H114 Z" fill="#bae6fd" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="96" cy="84" r="13" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <text x="96" y="89" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="16" fill="#dc2626">B</text>`),

  gups: () => svgWrap(`
    <polygon points="160,78 192,86 160,94" fill="#fde047" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="46" y="114" width="112" height="14" rx="7" fill="#0ea5e9" stroke="${INK}" stroke-width="4.5"/>
    <path d="M40 94 Q48 48 110 48 Q154 48 164 86 Q154 112 104 112 H48 Z" fill="#f8fafc" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M98 58 Q138 58 148 86 H98 Z" fill="#38bdf8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="72" cy="84" r="14" fill="#0284c7" stroke="${INK}" stroke-width="4"/>
    <text x="72" y="90" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="16" fill="#fff">S</text>`),

  terragup: () => svgWrap(`
    <rect x="64" y="34" width="72" height="16" rx="6" fill="#facc15" stroke="${INK}" stroke-width="4"/>
    <path d="M42 66 Q52 46 86 46 H134 Q158 46 164 74 V104 H36 V76 Z" fill="#ea580c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="106" y="54" width="44" height="24" rx="6" fill="#bae6fd" stroke="${INK}" stroke-width="4"/>
    <circle cx="66" cy="116" r="24" fill="#1e293b" stroke="${INK}" stroke-width="5"/>
    <circle cx="136" cy="116" r="24" fill="#1e293b" stroke="${INK}" stroke-width="5"/>
    <circle cx="66" cy="116" r="10" fill="#22c55e"/><circle cx="136" cy="116" r="10" fill="#22c55e"/>
    <text x="74" y="84" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="15" fill="#fff">TG1</text>`),

  gupx: () => svgWrap(`
    <rect x="92" y="20" width="16" height="18" rx="4" fill="#fde047" stroke="${INK}" stroke-width="4"/>
    <path d="M36 96 C36 52 164 52 164 96 V112 H36 Z" fill="#dc2626" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="74" y="60" width="52" height="24" rx="8" fill="#bae6fd" stroke="${INK}" stroke-width="4.5"/>
    <rect x="28" y="108" width="144" height="26" rx="13" fill="#334155" stroke="${INK}" stroke-width="5"/>
    <circle cx="54" cy="121" r="7" fill="#94a3b8"/><circle cx="100" cy="121" r="7" fill="#94a3b8"/><circle cx="146" cy="121" r="7" fill="#94a3b8"/>
    <circle cx="100" cy="94" r="12" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
    <text x="100" y="99" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="15" fill="#dc2626">X</text>`),

  gupz: () => svgWrap(`
    <polygon points="100,12 106,24 120,25 110,34 112,47 100,40 88,47 90,34 80,25 94,24" fill="#fde047" stroke="${INK}" stroke-width="3.5"/>
    <polygon points="44,72 22,52 24,104 48,100" fill="#ef4444" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="156,72 178,52 176,104 152,100" fill="#ef4444" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="52" y="44" width="96" height="82" rx="22" fill="#facc15" stroke="${INK}" stroke-width="5"/>
    <rect x="66" y="54" width="68" height="26" rx="10" fill="#38bdf8" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="100" cy="100" r="18" fill="#dc2626" stroke="${INK}" stroke-width="4.5"/>
    <text x="100" y="106" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="20" fill="#fde047">Z</text>`),

  avyan: () => svgWrap(familyFaceSvg({ skin: "#e6b488", hair: "#1e293b", style: "boy", shirt: "#dc2626", trim: "#fde047" })),
  nancy: () => svgWrap(familyFaceSvg({ skin: "#ebb88e", hair: "#1e293b", style: "woman", shirt: "#0d9488", trim: "#fde047", bindi: "#ef4444" })),
  abhi: () => svgWrap(familyFaceSvg({ skin: "#dfa878", hair: "#1e293b", style: "man", shirt: "#2563eb", trim: "#fde047", glasses: true })),
  ishumama: () => svgWrap(familyFaceSvg({ skin: "#e6b488", hair: "#0f172a", style: "sport", shirt: "#16a34a", trim: "#facc15" })),
  alpumami: () => svgWrap(familyFaceSvg({ skin: "#ebb88e", hair: "#1e293b", style: "woman", shirt: "#db2777", trim: "#fde047", bindi: "#f43f5e", flower: true })),
  nani: () => svgWrap(familyFaceSvg({ skin: "#ebb88e", hair: "#94a3b8", style: "bun", shirt: "#f59e0b", trim: "#dc2626", glasses: true, bindi: "#dc2626" })),
  nana: () => svgWrap(familyFaceSvg({ skin: "#dfa878", hair: "#cbd5e1", style: "man", shirt: "#ea580c", trim: "#fde047", glasses: true, mustache: "#e2e8f0" })),
  dada: () => svgWrap(familyFaceSvg({ skin: "#dfa878", hair: "#cbd5e1", style: "elder", shirt: "#991b1b", trim: "#fde047", glasses: true, mustache: "#f1f5f9", beard: true })),
  diyalamp: () => svgWrap(`
    <path d="M100 22 Q122 50 100 72 Q78 50 100 22 Z" fill="#f97316" stroke="${INK}" stroke-width="4.5"/>
    <path d="M100 34 Q112 50 100 66 Q88 50 100 34 Z" fill="#fde047"/>
    <path d="M36 88 Q100 74 164 88 L142 126 Q100 136 58 126 Z" fill="#b45309" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="80" cy="106" r="5" fill="#fde047"/><circle cx="100" cy="110" r="6" fill="#22c55e"/><circle cx="120" cy="106" r="5" fill="#fde047"/>`),
  familyframe: () => svgWrap(`
    <rect x="24" y="20" width="152" height="120" rx="18" fill="#fef3c7" stroke="#f59e0b" stroke-width="8"/>
    <rect x="30" y="26" width="140" height="108" rx="12" fill="#dbeafe" stroke="${INK}" stroke-width="4"/>
    <circle cx="62" cy="72" r="18" fill="#ebb88e" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="138" cy="72" r="18" fill="#dfa878" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="100" cy="84" r="16" fill="#e6b488" stroke="${INK}" stroke-width="3.5"/>
    <path d="M46 122 Q62 96 78 122 M122 122 Q138 96 154 122 M84 126 Q100 104 116 126" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M90 42 C90 34 99 34 100 40 C101 34 110 34 110 42 C110 50 100 57 100 57 C100 57 90 50 90 42Z" fill="#ef4444" stroke="${INK}" stroke-width="3"/>`),
  bricktrain: () => svgWrap(`
    <rect x="36" y="64" width="128" height="44" rx="8" fill="#dc2626" stroke="${INK}" stroke-width="5"/>
    <rect x="44" y="28" width="44" height="38" rx="6" fill="#2563eb" stroke="${INK}" stroke-width="4.5"/>
    <rect x="116" y="34" width="22" height="32" rx="4" fill="#facc15" stroke="${INK}" stroke-width="4.5"/>
    <rect x="112" y="26" width="30" height="10" rx="3" fill="#fde047" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="66" cy="114" r="16" fill="#1e293b" stroke="${INK}" stroke-width="4.5"/><circle cx="132" cy="114" r="16" fill="#1e293b" stroke="${INK}" stroke-width="4.5"/>`),
  brickfire: () => svgWrap(`
    <rect x="30" y="60" width="140" height="48" rx="8" fill="#ef4444" stroke="${INK}" stroke-width="5"/>
    <rect x="122" y="38" width="40" height="24" rx="4" fill="#bae6fd" stroke="${INK}" stroke-width="4"/>
    <rect x="38" y="32" width="78" height="18" rx="5" fill="#facc15" stroke="${INK}" stroke-width="4"/>
    <circle cx="62" cy="114" r="15" fill="#1e293b" stroke="${INK}" stroke-width="4.5"/><circle cx="138" cy="114" r="15" fill="#1e293b" stroke="${INK}" stroke-width="4.5"/>`),
  brickbot: () => svgWrap(`
    <rect x="52" y="42" width="96" height="68" rx="14" fill="#0ea5e9" stroke="${INK}" stroke-width="5"/>
    <rect x="70" y="24" width="20" height="18" rx="4" fill="#facc15" stroke="${INK}" stroke-width="4"/><rect x="110" y="24" width="20" height="18" rx="4" fill="#facc15" stroke="${INK}" stroke-width="4"/>
    <circle cx="82" cy="72" r="11" fill="#fde047" stroke="${INK}" stroke-width="4"/><circle cx="118" cy="72" r="11" fill="#fde047" stroke="${INK}" stroke-width="4"/>
    <rect x="74" y="92" width="52" height="10" rx="5" fill="#fff"/>`),
  bricktruck: () => svgWrap(`
    <rect x="32" y="54" width="84" height="52" rx="6" fill="#eab308" stroke="${INK}" stroke-width="5"/>
    <rect x="116" y="42" width="52" height="64" rx="8" fill="#16a34a" stroke="${INK}" stroke-width="5"/>
    <rect x="128" y="52" width="28" height="20" rx="3" fill="#bae6fd" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="64" cy="114" r="16" fill="#1e293b" stroke="${INK}" stroke-width="4.5"/><circle cx="142" cy="114" r="16" fill="#1e293b" stroke="${INK}" stroke-width="4.5"/>`),
  brickrocket: () => svgWrap(`
    <polygon points="100,14 134,58 66,58" fill="#ef4444" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="66" y="58" width="68" height="52" rx="6" fill="#f8fafc" stroke="${INK}" stroke-width="5"/>
    <circle cx="100" cy="84" r="14" fill="#38bdf8" stroke="${INK}" stroke-width="4"/>
    <polygon points="66,94 42,122 66,112" fill="#f59e0b" stroke="${INK}" stroke-width="4"/><polygon points="134,94 158,122 134,112" fill="#f59e0b" stroke="${INK}" stroke-width="4"/>`),
  goldenboots: () => svgWrap(`
    <path d="M46 28h36v62h24a12 12 0 0 1 12 14v14H38V28z" fill="#facc15" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M104 34h36v56h22a12 12 0 0 1 12 14v14H98V34z" fill="#fbbf24" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="100" cy="126" rx="64" ry="12" fill="#92400e" stroke="${INK}" stroke-width="4"/>`),
  parktrain: () => svgWrap(`
    <rect x="36" y="52" width="128" height="54" rx="14" fill="#22c55e" stroke="${INK}" stroke-width="5"/>
    <rect x="46" y="34" width="44" height="22" rx="5" fill="#dc2626" stroke="${INK}" stroke-width="4"/>
    <rect x="124" y="28" width="22" height="26" rx="4" fill="#facc15" stroke="${INK}" stroke-width="4"/>
    <circle cx="64" cy="112" r="15" fill="#1e293b" stroke="${INK}" stroke-width="4"/><circle cx="136" cy="112" r="15" fill="#1e293b" stroke="${INK}" stroke-width="4"/>`),
  fruitbasket: () => svgWrap(`
    <circle cx="72" cy="56" r="22" fill="#ef4444" stroke="${INK}" stroke-width="4.5"/><circle cx="122" cy="54" r="20" fill="#ec4899" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="98" cy="48" r="19" fill="#84cc16" stroke="${INK}" stroke-width="4.5"/>
    <path d="M40 70h120l-16 48H56z" fill="#d97706" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`),
  treecrown: () => svgWrap(`
    <rect x="86" y="88" width="28" height="40" fill="#92400e" stroke="${INK}" stroke-width="4.5"/>
    <rect x="44" y="46" width="112" height="46" rx="10" fill="#f59e0b" stroke="${INK}" stroke-width="5"/>
    <polygon points="36,48 100,14 164,48" fill="#16a34a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="82" y="58" width="36" height="22" rx="4" fill="#bae6fd" stroke="${INK}" stroke-width="4"/>`),
  pirateboat: () => svgWrap(`
    <path d="M34 86h132l-18 34H52z" fill="#b45309" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M98 22v64" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <polygon points="98,26 148,54 98,74" fill="#ef4444" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`),
  turbocar: () => svgWrap(`
    <path d="M34 82l24-30h66l32 30z" fill="#ef4444" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="26" y="76" width="148" height="32" rx="14" fill="#dc2626" stroke="${INK}" stroke-width="5"/>
    <circle cx="62" cy="110" r="17" fill="#0f172a" stroke="#facc15" stroke-width="4.5"/><circle cx="138" cy="110" r="17" fill="#0f172a" stroke="#facc15" stroke-width="4.5"/>`),
  pithelmet: () => svgWrap(`
    <path d="M44 86a56 54 0 0 1 112 0v26H44z" fill="#facc15" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="56" y="64" width="88" height="26" rx="10" fill="#1e293b" stroke="${INK}" stroke-width="4"/>
    <path d="M84 36l32 20" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>`),
  racetrophy: () => svgWrap(`
    <path d="M58 26h84v34c0 24-18 40-42 40S58 84 58 60z" fill="#facc15" stroke="${INK}" stroke-width="5"/>
    <rect x="92" y="100" width="16" height="18" fill="#ca8a04"/><rect x="66" y="116" width="68" height="14" rx="5" fill="#92400e" stroke="${INK}" stroke-width="4"/>
    <polygon points="100,40 105,54 120,54 108,63 113,77 100,68 87,77 92,63 80,54 95,54" fill="#fff"/>`),
  monstertruck: () => svgWrap(`
    <rect x="44" y="40" width="112" height="44" rx="12" fill="#2563eb" stroke="${INK}" stroke-width="5"/>
    <rect x="58" y="48" width="42" height="18" rx="4" fill="#bae6fd" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="64" cy="102" r="24" fill="#0f172a" stroke="#f97316" stroke-width="5"/><circle cx="136" cy="102" r="24" fill="#0f172a" stroke="#f97316" stroke-width="5"/>`),
  nitrowheel: () => svgWrap(`
    <circle cx="100" cy="72" r="46" fill="#1e293b" stroke="${INK}" stroke-width="5"/>
    <circle cx="100" cy="72" r="28" fill="#facc15" stroke="${INK}" stroke-width="4.5"/>
    <polygon points="104,48 88,74 102,74 96,96 116,68 102,68" fill="#ef4444" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`),
  brickgiraffe: () => svgWrap(`
    <rect x="86" y="42" width="24" height="58" rx="4" fill="#facc15" stroke="${INK}" stroke-width="4.5"/>
    <rect x="66" y="90" width="66" height="28" rx="6" fill="#facc15" stroke="${INK}" stroke-width="4.5"/>
    <rect x="74" y="114" width="12" height="16" rx="3" fill="#92400e" stroke="${INK}" stroke-width="3.5"/>
    <rect x="112" y="114" width="12" height="16" rx="3" fill="#92400e" stroke="${INK}" stroke-width="3.5"/>
    <rect x="82" y="20" width="38" height="26" rx="6" fill="#fde047" stroke="${INK}" stroke-width="4.5"/>
    <rect x="88" y="10" width="8" height="12" rx="2" fill="#ea580c" stroke="${INK}" stroke-width="3"/>
    <rect x="104" y="10" width="8" height="12" rx="2" fill="#ea580c" stroke="${INK}" stroke-width="3"/>
    <circle cx="96" cy="58" r="5" fill="#b45309"/><circle cx="102" cy="78" r="5" fill="#b45309"/><circle cx="88" cy="102" r="6" fill="#b45309"/>
    <circle cx="93" cy="30" r="3.5" fill="${INK}"/><circle cx="109" cy="30" r="3.5" fill="${INK}"/>`),
  goldencastle: () => svgWrap(`
    <rect x="46" y="54" width="108" height="66" rx="6" fill="#fde047" stroke="${INK}" stroke-width="5"/>
    <rect x="34" y="34" width="32" height="86" rx="5" fill="#facc15" stroke="${INK}" stroke-width="4.5"/>
    <rect x="134" y="34" width="32" height="86" rx="5" fill="#facc15" stroke="${INK}" stroke-width="4.5"/>
    <polygon points="34,34 50,12 66,34" fill="#ef4444" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="134,34 150,12 166,34" fill="#ef4444" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M84 120V88a16 16 0 0 1 32 0v32z" fill="#92400e" stroke="${INK}" stroke-width="4.5"/>
    <rect x="74" y="44" width="14" height="10" fill="#facc15" stroke="${INK}" stroke-width="3"/><rect x="112" y="44" width="14" height="10" fill="#facc15" stroke="${INK}" stroke-width="3"/>`),
  junglechopper: () => svgWrap(`
    <line x1="42" y1="30" x2="158" y2="30" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <rect x="92" y="30" width="16" height="14" fill="#facc15" stroke="${INK}" stroke-width="3.5"/>
    <rect x="52" y="44" width="90" height="44" rx="18" fill="#22c55e" stroke="${INK}" stroke-width="5"/>
    <rect x="140" y="58" width="34" height="14" rx="6" fill="#16a34a" stroke="${INK}" stroke-width="4"/>
    <rect x="64" y="52" width="38" height="22" rx="8" fill="#bae6fd" stroke="${INK}" stroke-width="3.5"/>
    <path d="M96 88v20a8 8 0 1 0 12 8" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>`),
  brickcoaster: () => svgWrap(`
    <path d="M22 104 Q66 26 106 88 T178 48" fill="none" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
    <path d="M22 104 Q66 26 106 88 T178 48" fill="none" stroke="#fef08a" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>
    <g transform="translate(64 38) rotate(-18)">
      <rect x="0" y="8" width="44" height="22" rx="6" fill="#2563eb" stroke="${INK}" stroke-width="4"/>
      <rect x="8" y="0" width="12" height="8" fill="#facc15" stroke="${INK}" stroke-width="2.5"/><rect x="24" y="0" width="12" height="8" fill="#facc15" stroke="${INK}" stroke-width="2.5"/>
    </g>`),
  sillymonster: () => svgWrap(`
    <rect x="54" y="34" width="92" height="80" rx="22" fill="#a855f7" stroke="${INK}" stroke-width="5"/>
    <polygon points="64,36 52,14 78,28" fill="#facc15" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="136,36 148,14 122,28" fill="#facc15" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="76" cy="60" r="11" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="100" cy="54" r="12" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="124" cy="60" r="11" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="77" cy="61" r="4.5" fill="${INK}"/><circle cx="100" cy="54" r="5" fill="${INK}"/><circle cx="123" cy="61" r="4.5" fill="${INK}"/>
    <path d="M76 86q24 18 48 0" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <polygon points="88,88 94,98 100,88" fill="#fff"/><polygon points="104,88 110,98 116,88" fill="#fff"/>`),
  mrdinosaur: () => svgWrap(`
    <polygon points="62,48 48,36 70,34" fill="#16a34a" stroke="${INK}" stroke-width="3.5"/><polygon points="56,68 40,60 58,54" fill="#16a34a" stroke="${INK}" stroke-width="3.5"/>
    <path d="M64 114V60c0-20 14-34 36-34 20 0 34 10 34 24 0 12-10 18-24 18h-12v46z" fill="#4ade80" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M64 96q-26 12-34 0" fill="none" stroke="#4ade80" stroke-width="14" stroke-linecap="round"/>
    <path d="M64 96q-26 12-34 0" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="110" cy="40" r="6" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="112" cy="40" r="3" fill="${INK}"/>
    <path d="M112 58h18" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`),
  icecreamcone: () => svgWrap(`
    <polygon points="72,68 128,68 100,128" fill="#f59e0b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="86" cy="58" r="20" fill="#f472b6" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="114" cy="58" r="20" fill="#fef3c7" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="100" cy="36" r="20" fill="#4ade80" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="100" cy="14" r="7" fill="#ef4444" stroke="${INK}" stroke-width="3"/>`),
  campfiretent: () => svgWrap(`
    <polygon points="28,110 82,30 136,110" fill="#0ea5e9" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="70,110 82,66 94,110" fill="#fef08a" stroke="${INK}" stroke-width="3.5"/>
    <path d="M142 108c0-16 14-26 14-36 10 10 14 22 14 36z" fill="#fb923c" stroke="${INK}" stroke-width="4"/>
    <path d="M150 108c0-8 6-14 6-20 4 6 6 12 6 20z" fill="#fde047"/>
    <rect x="136" y="108" width="40" height="10" rx="4" fill="#92400e" stroke="${INK}" stroke-width="3.5"/>`),
  grannychick: () => svgWrap(`
    <ellipse cx="96" cy="82" rx="40" ry="30" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <circle cx="122" cy="52" r="20" fill="#fff" stroke="${INK}" stroke-width="4.5"/>
    <path d="M114 32q8-12 18-2q-4 8-18 2z" fill="#ef4444" stroke="${INK}" stroke-width="3.5"/>
    <polygon points="140,50 156,56 140,62" fill="#f59e0b" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="126" cy="48" r="3.5" fill="${INK}"/>
    <ellipse cx="52" cy="112" rx="14" ry="10" fill="#fde047" stroke="${INK}" stroke-width="4"/>`),
  partypinata: () => svgWrap(`
    <line x1="100" y1="8" x2="100" y2="28" stroke="#fef08a" stroke-width="4" stroke-linecap="round"/>
    <polygon points="100,24 114,52 146,56 122,78 128,110 100,94 72,110 78,78 54,56 86,52" fill="#ec4899" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="100" cy="68" r="14" fill="#fde047" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="48" cy="42" r="5" fill="#38bdf8"/><circle cx="154" cy="42" r="5" fill="#4ade80"/><circle cx="144" cy="112" r="5" fill="#facc15"/>`),
  neonspray: () => svgWrap(`
    <rect x="64" y="48" width="54" height="74" rx="12" fill="#38bdf8" stroke="${INK}" stroke-width="5"/>
    <rect x="78" y="24" width="26" height="24" rx="5" fill="#ef4444" stroke="${INK}" stroke-width="4"/>
    <polygon points="104,30 132,24 132,42 104,38" fill="#facc15" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="148" cy="24" r="6" fill="#f472b6"/><circle cx="164" cy="36" r="5" fill="#fde047"/><circle cx="152" cy="48" r="4.5" fill="#4ade80"/>`),
  policecar: () => svgWrap(`
    <rect x="34" y="64" width="132" height="38" rx="14" fill="#1d4ed8" stroke="${INK}" stroke-width="5"/>
    <path d="M56 64l14-26h54l16 26z" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="86" y="28" width="14" height="10" rx="3" fill="#ef4444" stroke="${INK}" stroke-width="3"/><rect x="100" y="28" width="14" height="10" rx="3" fill="#38bdf8" stroke="${INK}" stroke-width="3"/>
    <circle cx="64" cy="102" r="15" fill="#1e293b" stroke="${INK}" stroke-width="4.5"/><circle cx="136" cy="102" r="15" fill="#1e293b" stroke="${INK}" stroke-width="4.5"/>`),
  towhook: () => svgWrap(`
    <path d="M36 96 L94 34 L126 34" fill="none" stroke="#f97316" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M36 96 L94 34 L126 34" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="126" y1="34" x2="126" y2="74" stroke="#64748b" stroke-width="6"/>
    <path d="M126 74v10a16 16 0 1 1-14 24" fill="none" stroke="#facc15" stroke-width="10" stroke-linecap="round"/>
    <path d="M126 74v10a16 16 0 1 1-14 24" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`),
  pizzabox: () => svgWrap(`
    <rect x="38" y="42" width="124" height="76" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <rect x="38" y="42" width="124" height="20" rx="8" fill="#ef4444" stroke="${INK}" stroke-width="4.5"/>
    <polygon points="100,66 138,108 62,108" fill="#fde047" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="94" cy="92" r="5" fill="#dc2626"/><circle cx="110" cy="98" r="5" fill="#dc2626"/>`),
  monsterbelt: () => svgWrap(`
    <rect x="24" y="54" width="152" height="36" rx="10" fill="#1e293b" stroke="${INK}" stroke-width="5"/>
    <circle cx="100" cy="72" r="32" fill="#facc15" stroke="${INK}" stroke-width="5"/>
    <polygon points="100,48 107,64 124,66 111,78 114,94 100,86 86,94 89,78 76,66 93,64" fill="#ef4444" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`),
  blippiexcavator: () => svgWrap(`
    <rect x="44" y="64" width="66" height="38" rx="8" fill="#f97316" stroke="${INK}" stroke-width="4.5"/>
    <rect x="54" y="42" width="38" height="24" rx="6" fill="#2563eb" stroke="${INK}" stroke-width="4"/>
    <rect x="62" y="48" width="22" height="12" rx="3" fill="#bae6fd"/>
    <path d="M108 72 L144 38 L166 74" fill="none" stroke="#f97316" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M108 72 L144 38 L166 74" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <polygon points="154,70 182,76 168,96" fill="#38bdf8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="38" y="102" width="78" height="18" rx="9" fill="#1e293b" stroke="${INK}" stroke-width="4.5"/>`),
  blippifloat: () => svgWrap(`
    <rect x="36" y="28" width="128" height="86" rx="14" fill="#bae6fd" stroke="${INK}" stroke-width="5"/>
    <path d="M38 66 Q70 56 100 66 T162 66 V112 H38 Z" fill="#0284c7" opacity=".82"/>
    <circle cx="88" cy="54" r="18" fill="#fde047" stroke="${INK}" stroke-width="4"/>
    <circle cx="102" cy="40" r="12" fill="#fde047" stroke="${INK}" stroke-width="4"/>
    <polygon points="113,38 124,42 113,46" fill="#f97316" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="104" cy="37" r="2.5" fill="${INK}"/>
    <circle cx="136" cy="90" r="10" fill="#ef4444" stroke="${INK}" stroke-width="3.5"/>`),
  blippidino: () => svgWrap(`
    <path d="M62 114 V60 c0-22 18-36 42-36 22 0 36 10 36 24 0 12-10 18-24 18 h-14 v48 z" fill="#22c55e" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M62 98 Q34 110 26 96" fill="none" stroke="#22c55e" stroke-width="14" stroke-linecap="round"/>
    <path d="M62 98 Q34 110 26 96" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="114" cy="40" r="6" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="116" cy="40" r="3" fill="${INK}"/>
    <rect x="44" y="20" width="24" height="8" rx="4" transform="rotate(-24 56 24)" fill="#fef08a" stroke="${INK}" stroke-width="3"/>`),
  blippimusic: () => svgWrap(`
    <rect x="42" y="48" width="116" height="66" rx="14" fill="#f97316" stroke="${INK}" stroke-width="5"/>
    <path d="M72 48 V34 H128 V48" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="74" cy="82" r="20" fill="#1e293b" stroke="${INK}" stroke-width="4"/><circle cx="74" cy="82" r="8" fill="#38bdf8"/>
    <circle cx="126" cy="82" r="20" fill="#1e293b" stroke="${INK}" stroke-width="4"/><circle cx="126" cy="82" r="8" fill="#fde047"/>
    <text x="100" y="30" text-anchor="middle" font-size="20">🎵</text>`),
  blippiphone: () => svgWrap(`
    <rect x="66" y="18" width="68" height="106" rx="16" fill="#f97316" stroke="${INK}" stroke-width="5"/>
    <rect x="75" y="30" width="50" height="72" rx="8" fill="#bae6fd" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="91" cy="64" r="9" fill="#fff" stroke="#f97316" stroke-width="3.5"/>
    <circle cx="109" cy="64" r="9" fill="#fff" stroke="#f97316" stroke-width="3.5"/>
    <circle cx="100" cy="111" r="6" fill="#22c55e" stroke="${INK}" stroke-width="2.5"/>`),
  glowlamp: () => svgWrap(`
    <rect x="44" y="64" width="66" height="32" rx="12" fill="#7e22ce" stroke="${INK}" stroke-width="5"/>
    <polygon points="110,60 144,44 144,116 110,100" fill="#22d3ee" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M144 48 L186 30 M144 80 L190 80 M144 112 L186 130" stroke="#a3e635" stroke-width="6" stroke-linecap="round"/>
    <rect x="64" y="56" width="22" height="10" rx="4" fill="#fde047" stroke="${INK}" stroke-width="3"/>`),
  glowowl: () => svgWrap(`
    <ellipse cx="100" cy="88" rx="48" ry="52" fill="#4c1d95" stroke="${INK}" stroke-width="5"/>
    <polygon points="64,46 56,22 82,38" fill="#7e22ce" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="136,46 144,22 118,38" fill="#7e22ce" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="80" cy="72" r="18" fill="#090418" stroke="#22d3ee" stroke-width="4"/>
    <circle cx="120" cy="72" r="18" fill="#090418" stroke="#22d3ee" stroke-width="4"/>
    <circle cx="80" cy="72" r="8" fill="#a3e635"/><circle cx="120" cy="72" r="8" fill="#a3e635"/>
    <polygon points="100,82 92,96 108,96" fill="#fde047" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`),
  glowghost: () => svgWrap(`
    <path d="M54 118c0-48 20-84 46-84s46 36 46 84l-14 14-16-12-16 12-16-12-16 12z" fill="#a3e635" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="84" cy="76" r="10" fill="#0f172a"/><circle cx="116" cy="76" r="10" fill="#0f172a"/>
    <circle cx="82" cy="73" r="3" fill="#22d3ee"/><circle cx="114" cy="73" r="3" fill="#22d3ee"/>
    <ellipse cx="100" cy="100" rx="10" ry="7" fill="#0f172a"/>`),
  glowspider: () => svgWrap(`
    <path d="M100 18v34" stroke="#22d3ee" stroke-width="4" stroke-linecap="round"/>
    <path d="M72 72L38 54M70 86L32 90M74 100L42 122M128 72L162 54M130 86L168 90M126 100L158 122" stroke="#c084fc" stroke-width="6" stroke-linecap="round"/>
    <circle cx="100" cy="86" r="30" fill="#7e22ce" stroke="${INK}" stroke-width="5"/>
    <circle cx="88" cy="82" r="7" fill="#a3e635"/><circle cx="112" cy="82" r="7" fill="#a3e635"/>
    <path d="M88 98q12 9 24 0" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>`),
  glowpumpkin: () => svgWrap(`
    <path d="M94 26c0-10 8-16 14-14" stroke="#22c55e" stroke-width="8" stroke-linecap="round" fill="none"/>
    <ellipse cx="100" cy="88" rx="58" ry="48" fill="#ea580c" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="100" cy="88" rx="28" ry="48" fill="#f97316" stroke="${INK}" stroke-width="3.5"/>
    <polygon points="78,66 68,84 88,84" fill="#a3e635" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="122,66 112,84 132,84" fill="#a3e635" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M72 104q28 20 56 0l-8 14h-40z" fill="#fde047" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`),
  glowcauldron: () => svgWrap(`
    <circle cx="84" cy="40" r="10" fill="#a3e635" stroke="${INK}" stroke-width="3"/>
    <circle cx="114" cy="30" r="12" fill="#22d3ee" stroke="${INK}" stroke-width="3"/>
    <circle cx="102" cy="52" r="8" fill="#c084fc" stroke="${INK}" stroke-width="3"/>
    <path d="M50 64h100c4 44-16 68-50 68s-54-24-50-68z" fill="#1e293b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="44" y="54" width="112" height="14" rx="7" fill="#334155" stroke="${INK}" stroke-width="4.5"/>
    <path d="M68 62c12-10 52-10 64 0" fill="#a3e635"/>`),
  glowskelly: () => svgWrap(`
    <circle cx="100" cy="60" r="34" fill="#ecfeff" stroke="${INK}" stroke-width="5"/>
    <rect x="82" y="88" width="36" height="20" rx="8" fill="#ecfeff" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="86" cy="56" r="9" fill="#0f172a"/><circle cx="114" cy="56" r="9" fill="#0f172a"/>
    <circle cx="86" cy="56" r="4" fill="#22d3ee"/><circle cx="114" cy="56" r="4" fill="#a3e635"/>
    <path d="M88 96h24M94 90v16M106 90v16" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M54 126l92-12" stroke="#c084fc" stroke-width="10" stroke-linecap="round"/>`),
  glowbat: () => svgWrap(`
    <path d="M100 66c-18-24-54-24-70-2 14 6 24 22 22 36 16-10 34-6 48-2 14-4 32-8 48 2-2-14 8-30 22-36-16-22-52-22-70 2z" fill="#6d28d9" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="100" cy="80" r="24" fill="#7e22ce" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="90" cy="76" r="6" fill="#fde047"/><circle cx="110" cy="76" r="6" fill="#fde047"/>
    <path d="M90 90q10 7 20 0" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`),
  glowclock: () => svgWrap(`
    <path d="M62 134V52l38-30 38 30v82z" fill="#312e81" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="100" cy="68" r="26" fill="#090418" stroke="#22d3ee" stroke-width="4.5"/>
    <path d="M100 68V52M100 68h14" stroke="#a3e635" stroke-width="5" stroke-linecap="round"/>
    <circle cx="100" cy="112" r="10" fill="#fde047" stroke="${INK}" stroke-width="3"/>`),
  glowmanor: () => svgWrap(`
    <path d="M48 130V66l52-38 52 38v64z" fill="#1e1b4b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="64" y="72" width="22" height="24" rx="4" fill="#22d3ee" stroke="${INK}" stroke-width="3"/>
    <rect x="114" y="72" width="22" height="24" rx="4" fill="#a3e635" stroke="${INK}" stroke-width="3"/>
    <path d="M88 130v-26c0-10 24-10 24 0v26z" fill="#fde047" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="152" cy="36" r="14" fill="#c084fc" stroke="${INK}" stroke-width="4"/>`),
  glowprism: () => svgWrap(`
    <polygon points="100,20 156,126 44,126" fill="#22d3ee" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M18 82h52M130 74l56-22M130 90l56 26" stroke="#a3e635" stroke-width="6" stroke-linecap="round"/>
    <circle cx="100" cy="86" r="12" fill="#fde047"/>`),
  glowcompass: () => svgWrap(`
    <circle cx="100" cy="82" r="54" fill="#1e1b4b" stroke="#22d3ee" stroke-width="6"/>
    <polygon points="100,36 114,82 100,128 86,82" fill="#c084fc" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="100,36 114,82 86,82" fill="#a3e635"/>
    <circle cx="100" cy="82" r="9" fill="#fde047" stroke="${INK}" stroke-width="3"/>`),
  glowscale: () => svgWrap(`
    <rect x="94" y="34" width="12" height="92" rx="4" fill="#c084fc" stroke="${INK}" stroke-width="4"/>
    <rect x="46" y="42" width="108" height="10" rx="5" fill="#22d3ee" stroke="${INK}" stroke-width="4"/>
    <circle cx="56" cy="94" r="22" fill="#a3e635" stroke="${INK}" stroke-width="4"/>
    <circle cx="144" cy="94" r="22" fill="#fde047" stroke="${INK}" stroke-width="4"/>`),
  glowscroll: () => svgWrap(`
    <rect x="48" y="32" width="104" height="96" rx="14" fill="#312e81" stroke="#c084fc" stroke-width="5"/>
    <path d="M68 58h64M68 80h46M68 102h56" stroke="#22d3ee" stroke-width="7" stroke-linecap="round"/>
    <circle cx="140" cy="108" r="14" fill="#a3e635" stroke="${INK}" stroke-width="3"/>`),
  glowpipe: () => svgWrap(`
    <path d="M40 50h60v54h60" fill="none" stroke="#22d3ee" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M40 50h60v54h60" fill="none" stroke="#a3e635" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="40" cy="50" r="16" fill="#7e22ce" stroke="${INK}" stroke-width="4"/>`),
  glowbulb: () => svgWrap(`
    <circle cx="100" cy="64" r="38" fill="#fde047" stroke="${INK}" stroke-width="5"/>
    <path d="M84 98h32v22H84z" fill="#64748b" stroke="${INK}" stroke-width="4"/>
    <path d="M86 64q14-18 28 0" fill="none" stroke="#7e22ce" stroke-width="6" stroke-linecap="round"/>
    <path d="M44 48l16 8M156 48l-16 8M100 10v14" stroke="#a3e635" stroke-width="5" stroke-linecap="round"/>`),
  glowkey: () => svgWrap(`
    <circle cx="64" cy="80" r="28" fill="#fde047" stroke="${INK}" stroke-width="5"/>
    <circle cx="64" cy="80" r="10" fill="#1e1b4b"/>
    <path d="M92 80h74M140 80v22M160 80v26" stroke="#fde047" stroke-width="12" stroke-linecap="round"/>`),
  glowmoon: () => svgWrap(`
    <circle cx="100" cy="80" r="46" fill="#1e1b4b" stroke="#22d3ee" stroke-width="5"/>
    <circle cx="96" cy="80" r="34" fill="#fde047"/>
    <circle cx="114" cy="70" r="30" fill="#1e1b4b"/>
    <circle cx="44" cy="40" r="6" fill="#a3e635"/><circle cx="158" cy="112" r="7" fill="#c084fc"/>`),
  glowgear: () => svgWrap(`
    <circle cx="100" cy="80" r="44" fill="#22d3ee" stroke="${INK}" stroke-width="5"/>
    <circle cx="100" cy="80" r="18" fill="#090418" stroke="#a3e635" stroke-width="5"/>
    <circle cx="100" cy="24" r="10" fill="#c084fc"/><circle cx="100" cy="136" r="10" fill="#c084fc"/>
    <circle cx="44" cy="80" r="10" fill="#a3e635"/><circle cx="156" cy="80" r="10" fill="#a3e635"/>`),
  glowcrystal: () => svgWrap(`
    <polygon points="100,16 146,64 128,138 72,138 54,64" fill="#c084fc" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="100,16 128,138 72,138" fill="#22d3ee" opacity=".7"/>
    <circle cx="100" cy="76" r="10" fill="#fff"/>`),
  glowplank: () => svgWrap(`
    <rect x="28" y="64" width="144" height="32" rx="10" fill="#a3e635" stroke="${INK}" stroke-width="5"/>
    <path d="M52 64v32M100 64v32M148 64v32" stroke="#1e1b4b" stroke-width="4"/>
    <circle cx="68" cy="42" r="8" fill="#22d3ee"/><circle cx="132" cy="42" r="8" fill="#fde047"/>`),
  glowjar: () => svgWrap(`
    <rect x="64" y="42" width="72" height="86" rx="16" fill="#083344" stroke="#22d3ee" stroke-width="5"/>
    <rect x="72" y="24" width="56" height="18" rx="6" fill="#c084fc" stroke="${INK}" stroke-width="4"/>
    <circle cx="88" cy="82" r="9" fill="#a3e635"/><circle cx="112" cy="96" r="11" fill="#fde047"/><circle cx="104" cy="64" r="7" fill="#f472b6"/>`),
  gloworgan: () => svgWrap(`
    <rect x="52" y="34" width="16" height="72" rx="5" fill="#22d3ee" stroke="${INK}" stroke-width="3.5"/>
    <rect x="78" y="22" width="16" height="84" rx="5" fill="#a3e635" stroke="${INK}" stroke-width="3.5"/>
    <rect x="104" y="22" width="16" height="84" rx="5" fill="#c084fc" stroke="${INK}" stroke-width="3.5"/>
    <rect x="130" y="34" width="16" height="72" rx="5" fill="#f472b6" stroke="${INK}" stroke-width="3.5"/>
    <rect x="40" y="100" width="120" height="28" rx="8" fill="#1e293b" stroke="${INK}" stroke-width="4.5"/>`),
  glowgem: () => svgWrap(`
    <polygon points="62,42 138,42 164,76 100,136 36,76" fill="#f43f5e" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="62,42 138,42 100,76" fill="#fda4af"/>
    <circle cx="100" cy="86" r="8" fill="#fde047"/>`),
  glowcrown: () => svgWrap(`
    <polygon points="34,116 44,44 74,78 100,30 126,78 156,44 166,116" fill="#fde047" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="100" cy="84" r="11" fill="#22d3ee"/><circle cx="64" cy="92" r="8" fill="#a3e635"/><circle cx="136" cy="92" r="8" fill="#c084fc"/>`),
  badgeaudi: () => carLogoSvg("audi"),
  badgeferrari: () => carLogoSvg("ferrari"),
  badgesubaru: () => carLogoSvg("subaru"),
  badgebmw: () => carLogoSvg("bmw"),
  badgemitsubishi: () => carLogoSvg("mitsubishi"),
  badgebentley: () => carLogoSvg("bentley"),
  badgetesla: () => carLogoSvg("tesla"),
  badgelambo: () => carLogoSvg("lambo"),
  badgemercedes: () => carLogoSvg("mercedes"),
  badgechamp: () => svgWrap(`
    <path d="M56 34h88l-10 46c-4 18-18 28-34 28s-30-10-34-28z" fill="#facc15" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M56 44H36c0 22 10 34 26 36M144 44h20c0 22-10 34-26 36" fill="none" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
    <rect x="88" y="108" width="24" height="20" fill="#f59e0b" stroke="${INK}" stroke-width="4"/>
    <rect x="64" y="126" width="72" height="18" rx="6" fill="#dc2626" stroke="${INK}" stroke-width="4"/>
    <polygon points="100,48 106,62 120,64 110,74 112,88 100,81 88,88 90,74 80,64 94,62" fill="#fff"/>`),
};
function familyFaceSvg({ skin, hair, style, shirt, trim, glasses, bindi, mustache, beard, flower }){
  const hairBack = style === "woman"
    ? `<path d="M52 72 Q46 30 100 28 Q154 30 148 72 L154 116 Q100 124 46 116 Z" fill="${hair}" stroke="${INK}" stroke-width="4.5"/>`
    : style === "bun"
    ? `<circle cx="100" cy="24" r="18" fill="${hair}" stroke="${INK}" stroke-width="4.5"/>` : "";
  const hairTop = style === "boy" || style === "sport"
    ? `<path d="M62 60 Q68 24 98 30 L108 18 L116 32 Q138 28 138 60 Q100 48 62 60Z" fill="${hair}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`
    : `<path d="M60 62 Q64 26 100 26 Q136 26 140 62 Q122 46 100 46 Q78 46 60 62Z" fill="${hair}" stroke="${INK}" stroke-width="4.5"/>`;
  return `
    ${hairBack}
    <path d="M58 112 C58 88 142 88 142 112 L148 146 H52 Z" fill="${shirt}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M76 112 Q100 124 124 112" fill="none" stroke="${trim}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="100" cy="72" r="36" fill="${skin}" stroke="${INK}" stroke-width="5"/>
    ${beard ? `<path d="M68 78 Q100 120 132 78 Q128 110 100 112 Q72 110 68 78Z" fill="${hair}" stroke="${INK}" stroke-width="4"/>` : ""}
    ${hairTop}
    ${flower ? `<circle cx="134" cy="40" r="8" fill="#facc15" stroke="${INK}" stroke-width="3"/>` : ""}
    ${bindi ? `<circle cx="100" cy="54" r="4" fill="${bindi}"/>` : ""}
    <circle cx="85" cy="70" r="5" fill="${INK}"/><circle cx="115" cy="70" r="5" fill="${INK}"/>
    ${glasses ? `<rect x="72" y="61" width="24" height="17" rx="6" fill="none" stroke="${INK}" stroke-width="3.5"/><rect x="104" y="61" width="24" height="17" rx="6" fill="none" stroke="${INK}" stroke-width="3.5"/><line x1="96" y1="69" x2="104" y2="69" stroke="${INK}" stroke-width="3.5"/>` : ""}
    ${mustache ? `<path d="M84 84 Q92 78 100 84 Q108 78 116 84" fill="none" stroke="${mustache}" stroke-width="6" stroke-linecap="round"/>` : ""}
    <path d="M88 90 Q100 100 112 90" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
}
function creature(id, cls = ""){ const f = CREATURE_ART[id]; return f ? f() : CREATURE_ART.fish(); }
function silhouette(id){ return `<span class="silhouette-svg" style="display:block">${creature(id)}</span>`; }

const CREW_ART = {
  barnacles: () => svgWrap(`
    <circle cx="30" cy="34" r="17" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="30" cy="34" r="8" fill="#fde68a"/>
    <circle cx="94" cy="34" r="17" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="94" cy="34" r="8" fill="#fde68a"/>
    <circle cx="62" cy="66" r="42" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="62" cy="80" rx="22" ry="15" fill="#fde68a" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="62" cy="74" rx="9" ry="7" fill="${INK}"/>
    <path d="M52 88 Q62 96 72 88" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="46" cy="58" r="6" fill="${INK}"/><circle cx="78" cy="58" r="6" fill="${INK}"/>`, "0 0 124 124"),
  kwazii: () => svgWrap(`
    <path d="M24 58 L28 16 L56 38Z" fill="#fb923c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M100 58 L96 16 L68 38Z" fill="#fb923c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M35 48 L39 30 L50 40Z" fill="#fbcfe8"/><path d="M89 48 L85 30 L74 40Z" fill="#fbcfe8"/>
    <circle cx="62" cy="72" r="40" fill="#fdba74" stroke="${INK}" stroke-width="5"/>
    <path d="M52 44 L52 58 M62 42 L62 56 M72 44 L72 58" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/>
    <path d="M18 78 L36 82 M20 94 L36 88 M106 78 L88 82 M104 94 L88 88" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M56 84 L68 84 L62 92Z" fill="#f472b6" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M62 92 Q54 100 46 94 M62 92 Q70 100 78 94" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="46" cy="68" r="6" fill="${INK}"/><circle cx="78" cy="68" r="6" fill="${INK}"/>`, "0 0 124 124"),
  peso: () => svgWrap(`
    <ellipse cx="62" cy="64" rx="44" ry="50" fill="#334155" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="62" cy="78" rx="27" ry="33" fill="#fff"/>
    <path d="M52 62 L72 62 L62 76Z" fill="#fb923c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="46" cy="52" r="6" fill="#fff"/><circle cx="78" cy="52" r="6" fill="#fff"/>
    <circle cx="47" cy="53" r="3" fill="${INK}"/><circle cx="77" cy="53" r="3" fill="${INK}"/>
    <path d="M58 34 Q62 24 68 34" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`, "0 0 124 124"),
  inkling: () => svgWrap(`
    <path d="M28 92 Q20 110 36 112 Q48 108 44 94 M54 100 Q52 118 66 118 Q78 116 76 100 M88 94 Q84 112 98 112 Q110 108 102 90" fill="#a78bfa" stroke="${INK}" stroke-width="4"/>
    <path d="M24 84 Q24 28 66 28 Q108 28 108 84 Q92 96 66 94 Q40 96 24 84Z" fill="#8b5cf6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="48" cy="62" r="13" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="84" cy="62" r="13" fill="none" stroke="${INK}" stroke-width="4"/>
    <path d="M61 62 L71 62" stroke="${INK}" stroke-width="4"/>
    <circle cx="48" cy="63" r="5" fill="${INK}"/><circle cx="84" cy="63" r="5" fill="${INK}"/>
    <path d="M56 82 Q66 90 76 82" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`, "0 0 124 124"),
  tweak: () => svgWrap(`
    <ellipse cx="42" cy="30" rx="12" ry="28" fill="#e2e8f0" stroke="${INK}" stroke-width="5" transform="rotate(-10 42 30)"/>
    <ellipse cx="84" cy="30" rx="12" ry="28" fill="#e2e8f0" stroke="${INK}" stroke-width="5" transform="rotate(10 84 30)"/>
    <ellipse cx="42" cy="32" rx="6" ry="18" fill="#fbcfe8" transform="rotate(-10 42 32)"/>
    <ellipse cx="84" cy="32" rx="6" ry="18" fill="#fbcfe8" transform="rotate(10 84 32)"/>
    <circle cx="63" cy="78" r="38" fill="#f1f5f9" stroke="${INK}" stroke-width="5"/>
    <circle cx="49" cy="70" r="6" fill="${INK}"/><circle cx="77" cy="70" r="6" fill="${INK}"/>
    <ellipse cx="63" cy="82" rx="8" ry="6" fill="#f472b6" stroke="${INK}" stroke-width="3.5"/>
    <rect x="57" y="90" width="12" height="11" rx="3" fill="#fff" stroke="${INK}" stroke-width="3.5"/>`, "0 0 124 124"),
  dashi: () => svgWrap(`
    <ellipse cx="26" cy="66" rx="15" ry="28" fill="#b45309" stroke="${INK}" stroke-width="5" transform="rotate(12 26 66)"/>
    <ellipse cx="100" cy="66" rx="15" ry="28" fill="#b45309" stroke="${INK}" stroke-width="5" transform="rotate(-12 100 66)"/>
    <circle cx="63" cy="66" r="42" fill="#f59e0b" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="63" cy="82" rx="23" ry="16" fill="#fde68a" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="63" cy="76" rx="9" ry="7" fill="${INK}"/>
    <path d="M63 84 L63 92 M52 96 Q63 104 74 96" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="46" cy="58" r="6" fill="${INK}"/><circle cx="80" cy="58" r="6" fill="${INK}"/>`, "0 0 124 124"),
  santa: () => svgWrap(`
    <path d="M24 54 Q52 10 92 22 L106 46 L24 54Z" fill="#dc2626" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="104" cy="36" r="11" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <circle cx="62" cy="70" r="36" fill="#fed7aa" stroke="${INK}" stroke-width="5"/>
    <path d="M26 74 Q62 118 98 74 Q96 110 62 114 Q28 110 26 74Z" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M40 74 Q62 84 84 74 Q74 88 62 82 Q50 88 40 74Z" fill="#f8fafc" stroke="${INK}" stroke-width="3.5"/>
    <rect x="24" y="42" width="76" height="16" rx="8" fill="#fff" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="48" cy="64" r="5" fill="${INK}"/><circle cx="76" cy="64" r="5" fill="${INK}"/>
    <circle cx="62" cy="72" r="7" fill="#f87171" stroke="${INK}" stroke-width="3"/>`, "0 0 124 124"),
  avyan: () => `<svg viewBox="30 14 140 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${familyFaceSvg({ skin: "#e6b488", hair: "#1e293b", style: "boy", shirt: "#dc2626", trim: "#fde047" })}</svg>`,
  nancy: () => `<svg viewBox="30 14 140 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${familyFaceSvg({ skin: "#ebb88e", hair: "#1e293b", style: "woman", shirt: "#0d9488", trim: "#fde047", bindi: "#ef4444" })}</svg>`,
  abhi: () => `<svg viewBox="30 14 140 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${familyFaceSvg({ skin: "#dfa878", hair: "#1e293b", style: "man", shirt: "#2563eb", trim: "#fde047", glasses: true })}</svg>`,
  ishumama: () => `<svg viewBox="30 14 140 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${familyFaceSvg({ skin: "#e6b488", hair: "#0f172a", style: "sport", shirt: "#16a34a", trim: "#facc15" })}</svg>`,
  alpumami: () => `<svg viewBox="30 14 140 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${familyFaceSvg({ skin: "#ebb88e", hair: "#1e293b", style: "woman", shirt: "#db2777", trim: "#fde047", bindi: "#f43f5e", flower: true })}</svg>`,
  nani: () => `<svg viewBox="30 14 140 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${familyFaceSvg({ skin: "#ebb88e", hair: "#94a3b8", style: "bun", shirt: "#f59e0b", trim: "#dc2626", glasses: true, bindi: "#dc2626" })}</svg>`,
  nana: () => `<svg viewBox="30 14 140 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${familyFaceSvg({ skin: "#dfa878", hair: "#cbd5e1", style: "man", shirt: "#ea580c", trim: "#fde047", glasses: true, mustache: "#e2e8f0" })}</svg>`,
  dada: () => `<svg viewBox="30 14 140 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${familyFaceSvg({ skin: "#dfa878", hair: "#cbd5e1", style: "elder", shirt: "#991b1b", trim: "#fde047", glasses: true, mustache: "#f1f5f9", beard: true })}</svg>`,
  legobuilder: () => svgWrap(`
    <rect x="42" y="22" width="40" height="14" rx="4" fill="#ef4444" stroke="${INK}" stroke-width="4.5"/>
    <rect x="30" y="34" width="64" height="58" rx="14" fill="#fde047" stroke="${INK}" stroke-width="5"/>
    <circle cx="49" cy="58" r="5.5" fill="${INK}"/><circle cx="75" cy="58" r="5.5" fill="${INK}"/>
    <path d="M48 74q14 10 28 0" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <rect x="26" y="90" width="72" height="24" rx="8" fill="#2563eb" stroke="${INK}" stroke-width="4.5"/>`, "0 0 124 124"),
  peppapal: () => svgWrap(`
    <ellipse cx="42" cy="24" rx="7.5" ry="15" transform="rotate(-10 42 24)" fill="#f9a8d4" stroke="#db2777" stroke-width="3.8"/>
    <ellipse cx="64" cy="22" rx="7.5" ry="15" transform="rotate(8 64 22)" fill="#f9a8d4" stroke="#db2777" stroke-width="3.8"/>
    <path d="M22 92c-10-4-11-15-4-16 6-1 8 6 2 8" fill="none" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
    <path d="M32 82l10 28h46l8-28z" fill="#ef4444" stroke="#b91c1c" stroke-width="4" stroke-linejoin="round"/>
    <path d="M34 86l-14-10M92 86l14-10" stroke="#f9a8d4" stroke-width="5.5" stroke-linecap="round"/>
    <rect x="46" y="109" width="12" height="9" rx="4" fill="#facc15" stroke="#854d0e" stroke-width="2.5"/>
    <rect x="70" y="109" width="12" height="9" rx="4" fill="#facc15" stroke="#854d0e" stroke-width="2.5"/>
    <path d="M28 56c0-18 14-31 32-31 12 0 21 5 27 12l24-3c8-1 11 16 1 18l-20 4c-5 15-17 24-32 24-18 0-32-11-32-24z" fill="#fbcfe8" stroke="#db2777" stroke-width="4.2" stroke-linejoin="round"/>
    <ellipse cx="105" cy="44" rx="7" ry="10" transform="rotate(-8 105 44)" fill="#f472b6" stroke="#db2777" stroke-width="3.2"/>
    <circle cx="102" cy="42" r="2" fill="#9d174d"/><circle cx="108" cy="45" r="2" fill="#9d174d"/>
    <circle cx="48" cy="44" r="7" fill="#fff" stroke="#db2777" stroke-width="2.8"/><circle cx="67" cy="42" r="7" fill="#fff" stroke="#db2777" stroke-width="2.8"/>
    <circle cx="50" cy="44" r="3.2" fill="${INK}"/><circle cx="69" cy="42" r="3.2" fill="${INK}"/>
    <circle cx="44" cy="60" r="8" fill="#fb7185" opacity=".75"/>
    <path d="M56 64q10 9 20 1" fill="none" stroke="#be185d" stroke-width="3.8" stroke-linecap="round"/>`, "0 0 124 124"),
  turbomax: () => svgWrap(`
    <path d="M24 62a38 36 0 0 1 76 0v14H24z" fill="#2563eb" stroke="${INK}" stroke-width="5"/>
    <rect x="30" y="54" width="64" height="20" rx="8" fill="#38bdf8" stroke="${INK}" stroke-width="4"/>
    <circle cx="62" cy="78" r="24" fill="#fdba74" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="52" cy="76" r="4" fill="${INK}"/><circle cx="72" cy="76" r="4" fill="${INK}"/>
    <path d="M52 88q10 7 20 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <rect x="28" y="96" width="68" height="20" rx="8" fill="#ef4444" stroke="${INK}" stroke-width="4.5"/>`, "0 0 124 124"),
  blippi: () => svgWrap(`
    <path d="M34 86h56l6 28H28z" fill="#38bdf8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="46" y1="86" x2="46" y2="114" stroke="#f97316" stroke-width="6"/><line x1="78" y1="86" x2="78" y2="114" stroke="#f97316" stroke-width="6"/>
    <polygon points="48,92 62,88 62,96" fill="#f97316" stroke="${INK}" stroke-width="2"/><polygon points="76,92 62,88 62,96" fill="#f97316" stroke="${INK}" stroke-width="2"/>
    <circle cx="62" cy="58" r="28" fill="#fed7aa" stroke="${INK}" stroke-width="4.5"/>
    <path d="M34 44c0-18 56-18 56 0z" fill="#2563eb" stroke="${INK}" stroke-width="4.5"/>
    <rect x="28" y="42" width="68" height="9" rx="4" fill="#f97316" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="50" cy="58" r="10" fill="#fff" stroke="#f97316" stroke-width="4"/><circle cx="74" cy="58" r="10" fill="#fff" stroke="#f97316" stroke-width="4"/>
    <line x1="60" y1="58" x2="64" y2="58" stroke="#f97316" stroke-width="3.5"/>
    <circle cx="50" cy="58" r="3.5" fill="${INK}"/><circle cx="74" cy="58" r="3.5" fill="${INK}"/>
    <path d="M51 73q11 8 22 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`, "0 0 124 124"),
  meekah: () => svgWrap(`
    <path d="M34 86h56l6 28H28z" fill="#facc15" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="62,92 66,99 74,100 68,105 69,112 62,108 55,112 56,105 50,100 58,99" fill="#9333ea"/>
    <circle cx="62" cy="58" r="28" fill="#b45309" stroke="${INK}" stroke-width="4.5"/>
    <path d="M34 48c2-20 54-20 56 0" fill="#1e293b" stroke="${INK}" stroke-width="4"/>
    <path d="M40 38l22-12 22 12" fill="none" stroke="#a855f7" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="52" cy="58" r="4.5" fill="${INK}"/><circle cx="72" cy="58" r="4.5" fill="${INK}"/>
    <path d="M50 72q12 9 24 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`, "0 0 124 124"),
  glowy: () => svgWrap(`
    <path d="M30 98c0-38 14-66 32-66s32 28 32 66l-10 10-11-9-11 9-11-9-11 9z" fill="#a3e635" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="52" cy="62" r="7" fill="#0f172a"/><circle cx="72" cy="62" r="7" fill="#0f172a"/>
    <circle cx="50" cy="60" r="2.2" fill="#22d3ee"/><circle cx="70" cy="60" r="2.2" fill="#22d3ee"/>
    <path d="M54 78q8 6 16 0" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="96" cy="78" r="11" fill="#22d3ee" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="96" cy="78" r="5" fill="#fde047"/>`, "0 0 124 124"),
  hoots: () => svgWrap(`
    <ellipse cx="62" cy="72" rx="34" ry="38" fill="#4c1d95" stroke="${INK}" stroke-width="4.5"/>
    <polygon points="36,42 30,22 50,36" fill="#7e22ce" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="88,42 94,22 74,36" fill="#7e22ce" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="48" cy="60" r="12" fill="#090418" stroke="#22d3ee" stroke-width="3.5"/>
    <circle cx="76" cy="60" r="12" fill="#090418" stroke="#22d3ee" stroke-width="3.5"/>
    <circle cx="48" cy="60" r="5" fill="#a3e635"/><circle cx="76" cy="60" r="5" fill="#a3e635"/>
    <polygon points="62,68 56,78 68,78" fill="#fde047" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`, "0 0 124 124"),
  skelly: () => svgWrap(`
    <circle cx="62" cy="52" r="28" fill="#ecfeff" stroke="${INK}" stroke-width="4.5"/>
    <rect x="46" y="74" width="32" height="18" rx="6" fill="#ecfeff" stroke="${INK}" stroke-width="4"/>
    <circle cx="52" cy="50" r="7" fill="#0f172a"/><circle cx="72" cy="50" r="7" fill="#0f172a"/>
    <circle cx="52" cy="50" r="3" fill="#22d3ee"/><circle cx="72" cy="50" r="3" fill="#a3e635"/>
    <path d="M52 82h18M56 76v14M66 76v14" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <rect x="28" y="96" width="68" height="12" rx="6" fill="#c084fc" stroke="${INK}" stroke-width="3.5"/>`, "0 0 124 124"),
  rally: () => svgWrap(`
    <path d="M26 62a36 34 0 0 1 72 0v14H26z" fill="#dc2626" stroke="${INK}" stroke-width="4.5"/>
    <rect x="34" y="42" width="56" height="14" rx="5" fill="#fff" stroke="${INK}" stroke-width="3"/>
    <rect x="42" y="44" width="10" height="10" fill="#0f172a"/><rect x="62" y="44" width="10" height="10" fill="#0f172a"/>
    <circle cx="62" cy="78" r="24" fill="#fde68a" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="52" cy="76" r="4" fill="${INK}"/><circle cx="72" cy="76" r="4" fill="${INK}"/>
    <path d="M52 88q10 7 20 0" fill="none" stroke="#b91c1c" stroke-width="4" stroke-linecap="round"/>
    <path d="M30 98h64l6 18H24z" fill="#1e293b" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="96" cy="96" r="10" fill="#facc15" stroke="${INK}" stroke-width="3"/>`, "0 0 124 124"),
};
const crewArt = id => (CREW_ART[id] || CREW_ART.barnacles)();

function subArt(){ return svgWrap(`
  <path d="M150 58 L168 44 L164 78Z" fill="#f97316" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M34 96 L10 80 L14 112Z" fill="#f97316" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <rect x="72" y="26" width="52" height="34" rx="14" fill="#fb923c" stroke="${INK}" stroke-width="5"/>
  <path d="M98 26 L98 8 L118 8" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="96" cy="86" rx="76" ry="38" fill="#ffc93c" stroke="${INK}" stroke-width="5"/>
  <circle cx="70" cy="84" r="15" fill="#bae6fd" stroke="${INK}" stroke-width="5"/>
  <circle cx="112" cy="84" r="15" fill="#bae6fd" stroke="${INK}" stroke-width="5"/>
  <circle cx="148" cy="86" r="11" fill="#bae6fd" stroke="${INK}" stroke-width="5"/>
  <path d="M52 110 Q96 128 140 110" fill="none" stroke="#d97706" stroke-width="7" stroke-linecap="round"/>`, "0 0 200 140"); }

function missionArt(){ return svgWrap(`
  <circle cx="36" cy="30" r="5" fill="#7dd3fc"/><circle cx="168" cy="24" r="7" fill="#7dd3fc"/><circle cx="182" cy="52" r="4" fill="#7dd3fc"/>
  <g transform="translate(18 30) scale(.72)">${CREATURE_ART.squid().replace(/<\/?svg[^>]*>/g, "")}</g>
</svg>`.replace("</svg></svg>", "</svg>"), "0 18 220 148"); }

/* ============================================================
   DATA
   ============================================================ */
const SEA_FRIENDS = [
  { id: "whale",     name: "Blue Whale",   fact: "The biggest animal in the whole ocean!", hint: "Play Level 1: Deep Dive Rescue!" },
  { id: "starfish",  name: "Starfish",     fact: "Has 5 arms, and can grow a new one!", hint: "Play Level 2: Count the Cookies!" },
  { id: "seahorse",  name: "Seahorse",     fact: "Dad seahorses carry the babies in a tummy pocket!", hint: "Play Level 3: Who's Hiding?" },
  { id: "squid",     name: "Irving the Giant Squid", fact: "Professor Inkling's cousin. He was just hungry!", gold: true, hint: "Play Level 4: Find Irving!" },
  { id: "octopus",   name: "Octopus",      fact: "Has 8 arms and can squeeze itself very small!", hint: "Play Level 5: Feed Irving!" },
  { id: "jellyfish", name: "Jellyfish",    fact: "No brain and no bones — just floats and glows.", hint: "Play Level 6: Octo-Alert!" },
  { id: "penguin",   name: "Penguin",      fact: "Cannot fly, but swims like a rocket!", hint: "Play Level 7: Wash the Gup-A!" },
  { id: "crab",      name: "Crab",         fact: "Walks sideways and loves to hide under rocks.", hint: "Play Level 8: Connect the Cables!" },
  { id: "turtle",    name: "Sea Turtle",   fact: "Swims slowly and takes deep breaths at the top.", hint: "Play Level 9: Turtle Bubble Rings!" },
  { id: "shark",     name: "Friendly Shark", fact: "A gentle story shark with a happy smile.", hint: "Play Level 10: Shark Smile Check!" },
  { id: "narwhal",   name: "Narwhal",      fact: "The unicorn of the sea! Its long tusk is actually a giant tooth.", hint: "Play Level 11: Treasure Chest Sort!" },
  { id: "clownfish", name: "Clownfish",    fact: "Lives safely inside stinging sea anemones!", hint: "Play Level 12: Line Them Up!" },
  { id: "dolphin",   name: "Dolphin",      fact: "Swims in playful pods and talks with clicks and whistles!", hint: "Play Level 13: Snap the Sea Friend!" },
  { id: "manta",     name: "Manta Ray",    fact: "Glides gracefully through the ocean like an underwater bird!", hint: "Play Level 14: Spot the Different One!" },
  { id: "otter",     name: "Sea Otter",    fact: "Holds hands with a friend while floating so they stay together!", hint: "Play Level 15: Catch the Pearls!" },
  { id: "seal",      name: "Harbor Seal",  fact: "Bounces playfully on waves and claps its flippers when happy!", hint: "Play Level 16: Sea Friend Riddles!" },
  { id: "beluga",    name: "Beluga Whale", fact: "Known as the sea canary because it loves to sing and whistle!", hint: "Play Level 17: Colour Lab!" },
  { id: "orca",      name: "Orca Whale",   fact: "Swims together in loving family pods across the ocean!", hint: "Play Level 18: Bubble Addition!" },
  { id: "puffer",    name: "Pufferfish",   fact: "Puffs up like a bouncy spiky balloon when surprised!", hint: "Play Level 19: Shape Detective!" },
  { id: "lobster",   name: "Spiny Lobster",fact: "Uses long feelers to explore rocky caves at night!", hint: "Play Level 20: Find My Twin!" },
  { id: "walrus",    name: "Arctic Walrus",fact: "Has long white tusks and whiskers for finding shells!", hint: "Play Level 21: Size Challenge!" },
  { id: "angelfish", name: "Angelfish",    fact: "Glides gracefully through coral gardens with bright stripes!", hint: "Play Level 22: Pattern Puzzle!" },
  { id: "stingray",  name: "Spotted Ray",  fact: "Flaps wide wings as it dances softly over sandy seabeds!", hint: "Play Level 23: Shadow Rescue!" },
  { id: "manatee",   name: "Gentle Manatee",fact: "Munches peaceful sea grass while taking cozy naps in warm water!", hint: "Play Level 24: Bubble Comparison!" },
  { id: "hermit",    name: "Hermit Crab",  fact: "Carries a cozy spiraled shell home right on its back!", gold: true, hint: "Play Level 25: Skip-counting Trail!" },
];
const friendById = id => SEA_FRIENDS.find(f => f.id === id);

const CREW = [
  { id: "barnacles", name: "Captain Barnacles", job: "Captain Barnacles the polar bear drives the Gup-A and leads every rescue!" },
  { id: "kwazii",    name: "Kwazii",            job: "Kwazii the cat kitten loves pirate stories and exciting missions!" },
  { id: "peso",      name: "Peso",              job: "Peso the penguin is the medic. He helps every hurt sea creature!" },
  { id: "inkling",   name: "Professor Inkling", job: "Professor Inkling the octopus studies the ocean and loves old photos." },
  { id: "tweak",     name: "Tweak",             job: "Tweak the rabbit is the engineer. She fixes everything with gadgets!" },
  { id: "dashi",     name: "Dashi",             job: "Dashi the dog works the computers and takes pictures of creatures." },
  { id: "santa",     name: "Santa Claus",       job: "Santa Claus rides his sleigh with Rudolph to bring Christmas gifts, music, and cheer!", xmas: true },
  { id: "avyan",     name: "Avyan",             job: "Avyan is a cheerful 5-year-old boy living in London with Indian-origin parents!", family: true },
  { id: "nancy",     name: "Nancy",             job: "Nancy is Avyan's loving Mummy in London who cooks warm tiffins and teaches kind habits!", family: true },
  { id: "abhi",      name: "Abhi",              job: "Abhi is Avyan's caring Daddy in London who rides the red bus with him!", family: true },
  { id: "ishumama",  name: "Ishu Mama",         job: "Ishu Mama is Mummy Nancy's fun brother who loves cricket and warm chai!", family: true },
  { id: "alpumami",  name: "Alpu Mami",         job: "Alpu Mami is Ishu Mama's kind wife who makes colorful Rangoli patterns!", family: true },
  { id: "nani",      name: "Nani",              job: "Nani is Mummy Nancy's sweet mum who tells stories and makes delicious roti!", family: true },
  { id: "nana",      name: "Nana",              job: "Nana is Mummy Nancy's wise dad who teaches good values and family love!", family: true },
  { id: "dada",      name: "Dada",              job: "Dada is Daddy Abhi's loving dad who teaches tidy habits and reads bedtime stories!", family: true },
  { id: "legobuilder",name: "Brick Builder Leo",job: "Brick Builder Leo snaps colorful bricks into trains, bots & space rockets!", surprise: true },
  { id: "peppapal",  name: "Piggy Pal Pip",     job: "Piggy Pal Pip loves muddy puddles, counting orchard fruit & river boat races!", surprise: true },
  { id: "turbomax",  name: "Turbo Max",         job: "Turbo Max tunes racing engines, fills pit-stop fuel & jumps giant stunt ramps!", surprise: true, carlogos: true },
  { id: "rally",     name: "Rally Ruby",        job: "Rally Ruby knows every famous car brand emblem on Earth — from four silver rings and roaring horses to triple stars!", carlogos: true },
  { id: "blippi",    name: "Blippi",            job: "Blippi wears bright orange glasses and loves excavators, sink or float experiments, dinosaurs & music!", blippi: true },
  { id: "meekah",    name: "Meekah",            job: "Meekah explores Dino Park, playground ball pits & colorful musical beats with Blippi!", blippi: true },
  { id: "glowy",     name: "Glowy the Ghost",   job: "Glowy the Ghost is super friendly! Turn out the lights in the Spooky House to see his neon glow and meet every shy night friend!", glow: true },
  { id: "hoots",     name: "Hoots the Owl",     job: "Hoots the Neon Owl shines his bright glow lantern in the belfry, weaving glowing webs and playing midnight bone xylophones!", glow: true },
  { id: "skelly",    name: "Skelly",            job: "Skelly the Skeleton guards the secret belfry gears and haunted pipe organ! He loves tricky number puzzles and glow-in-the-dark music!", glow: true },
];

const XMAS_KEEPSAKES = [
  { id: "xmastree",    name: "Starry Tree",       fact: "Shines bright from snowy branches up to its golden star!", hint: "Play Christmas Level 1: Decorate the Tree!" },
  { id: "giftbox",     name: "Wrapped Gift",      fact: "Packed with care and bowed in Santa's busy workshop!", hint: "Play Christmas Level 2: Pack Santa's Gifts!" },
  { id: "gingerbread", name: "Santa's Cookie",    fact: "Sweet spiced treats shared by the fire on Christmas Eve!", hint: "Play Christmas Level 3: Milk & Cookies for Santa!" },
  { id: "jinglebell",  name: "Golden Bells",      fact: "Ring out merry holiday music across the snowy sky!", hint: "Play Christmas Level 4: Santa's Jingle Bells!" },
  { id: "reindeer",    name: "Rudolph",           fact: "His glowing red nose guides Santa's sleigh through winter clouds!", gold: true, hint: "Play Christmas Level 5: Find Santa's Reindeer!" },
  { id: "snowman",     name: "Frosty Snowman",    fact: "Rolled from three snowy balls with a carrot nose and scarf!", hint: "Play Christmas Level 6: Build the Snowman!" },
  { id: "xmaslights",  name: "Fairy Lights",      fact: "Twinkling rainbow bulbs warm every roof in the village!", hint: "Play Christmas Level 7: Light Up the Village!" },
  { id: "stocking",    name: "Holiday Stocking",  fact: "Filled to the brim with sweet candy canes and surprises!", hint: "Play Christmas Level 8: Catch the Presents!" },
  { id: "mummy",       name: "Mummy",             fact: "Mummy's warm Christmas hug makes every winter night shine!", gold: true, hint: "Play Christmas Level 9: Mummy's Surprise!" },
  { id: "daddy",       name: "Daddy",             fact: "Daddy helped Santa guide the sleigh across the starry sky!", gold: true, hint: "Play Christmas Level 10: Santa & Daddy's Flight!" },
  { id: "toyrobot",    name: "Helper Bot",        fact: "Rolls along coded workshop paths using clever step commands!", hint: "Play Christmas Level 11: Santa's Bot Lab!" },
  { id: "train",       name: "Turbo Train",       fact: "Races through rotated holiday tunnels powered by winter steam!", hint: "Play Christmas Level 12: North Pole Express!" },
  { id: "rocket",      name: "Booster Rocket",    fact: "Launches presents higher when fuel cells add up to exact thrust!", hint: "Play Christmas Level 13: Toy Rocket Launch!" },
  { id: "gear",        name: "Golden Gear",       fact: "Meshes tooth-to-tooth so Santa's toy press spins cleanly!", hint: "Play Christmas Level 14: Workshop Gear Machine!" },
  { id: "snowtruck",   name: "Snow Plough Truck", fact: "Crosses balanced bridges and clears heavy North Pole drifts!", hint: "Play Christmas Level 15: Build the Snow Bridge!" },
  { id: "battery",     name: "Power Battery",     fact: "Sends safe green voltage across AND and OR logic gates!", hint: "Play Christmas Level 16: Santa's Power Grid!" },
  { id: "magnet",      name: "Super Magnet",      fact: "Pulls steel gears and bolts cleanly with magnetic force!", hint: "Play Christmas Level 17: Magnetic Crane Sort!" },
  { id: "compass",     name: "Radar Compass",     fact: "Locks onto North Pole coordinates across X and Y grid lines!", hint: "Play Christmas Level 18: North Pole Radar!" },
  { id: "dino",        name: "Turbo T-Rex",       fact: "Ancient ice dinosaur fossil rebuilt in Santa's science lab!", gold: true, hint: "Play Christmas Level 19: Dino Fossil Excavator!" },
  { id: "gupa",        name: "Gup-A Holiday",     fact: "Captain Barnacles' classic A-to-Z flagship leads the polar hangar!", hint: "Play Christmas Level 20: Gup A–Z Hangar!" },
  { id: "gupb",        name: "Turbo Gup-B",       fact: "Kwazii's tiger-shark speedster powered by Alpha Energy Pods!", hint: "Play Christmas Level 21: Turbo Gup-B & Alpha Pod!" },
  { id: "gups",        name: "Polar Gup-S",       fact: "Splits from heated drill sub into an arctic snow-ski crawler!", hint: "Play Christmas Level 22: Gup-S Arctic Split!" },
  { id: "terragup",    name: "Terra-Gup 1",       fact: "Above & Beyond mountain rover built for steep snowy peaks!", hint: "Play Christmas Level 23: Terra-Gup Rescue!" },
  { id: "gupx",        name: "Armored Gup-X",     fact: "Heavy-duty tank and glider launched across Alpha & Beta Bays!", hint: "Play Christmas Level 24: Alpha & Beta Bay Overdrive!" },
  { id: "gupz",        name: "Mega Gup-Z",        fact: "Five Gups combined into the ultimate Christmas Sky Champion!", gold: true, hint: "Play Christmas Level 25: Mega Gup-Z Finale!" },
];
const keepsakeById = id => XMAS_KEEPSAKES.find(k => k.id === id);

const FAMILY_KEEPSAKES = [
  { id: "avyan",       name: "Avyan",        fact: "5-year-old London explorer with big dreams and bright morning habits!", gold: true, hint: "Play Family Level 1: Avyan's Morning Routine!" },
  { id: "abhi",        name: "Abhi (Daddy)", fact: "Always checks both ways at London zebra crossings with Avyan!", hint: "Play Family Level 2: London Red Bus Ride!" },
  { id: "nancy",       name: "Nancy (Mummy)",fact: "Washed hands cleanly and packed a healthy warm Indian tiffin box!", hint: "Play Family Level 3: Nancy's Tiffin & Clean Hands!" },
  { id: "nana",        name: "Nana",         fact: "Mummy Nancy's wise dad who teaches family roots and gentle kindness!", hint: "Play Family Level 4: Avyan's Family Tree!" },
  { id: "nani",        name: "Nani",         fact: "Welcomes everyone with a warm Namaste smile and respectful manners!", hint: "Play Family Level 5: Namaste & Kind Manners!" },
  { id: "dada",        name: "Dada",         fact: "Daddy Abhi's dad who helps Avyan keep his London room spotless!", hint: "Play Family Level 6: Tidy Room & Puddle Safety!" },
  { id: "ishumama",    name: "Ishu Mama",    fact: "Mummy's brother who bowls crisp backyard cricket and sips warm masala chai!", hint: "Play Family Level 7: Cricket & Chai with Ishu Mama!" },
  { id: "alpumami",    name: "Alpu Mami",    fact: "Ishu Mama's wife who weaves symmetrical festival Rangoli colors!", hint: "Play Family Level 8: Alpu Mami's Diwali Rangoli!" },
  { id: "diyalamp",    name: "Golden Diya",  fact: "Warm Indian clay lights glowing bright in Avyan's London window!", gold: true, hint: "Play Family Level 9: Light Up Diwali in London!" },
  { id: "familyframe", name: "Avyan's Family",fact: "Avyan, Nancy, Abhi, Ishu Mama, Alpu Mami, Nani, Nana & Dada forever!", gold: true, hint: "Play Family Level 10: Sunday Family Celebration!" },
];
const familyById = id => FAMILY_KEEPSAKES.find(f => f.id === id);

const SURPRISE_KEEPSAKES = [
  { id: "bricktrain",   sub: "lego",  name: "Steam Brick Train",   fact: "Built from 2x4 & 2x2 studs, chugging across Brick Station!", gold: true, hint: "Play LEGO Level 1: Steam Train Build!" },
  { id: "brickfire",    sub: "lego",  name: "Brick Fire Truck",    fact: "Extended ladder water jet cooled every floor safely!", hint: "Play LEGO Level 2: Brick Fire Rescue!" },
  { id: "brickbot",     sub: "lego",  name: "Coding Brick Bot",    fact: "Followed arrow code sequences cleanly to the gems!", hint: "Play LEGO Level 3: Program Brick Bot!" },
  { id: "bricktruck",   sub: "lego",  name: "Brick Cargo Truck",   fact: "Crossed the perfectly balanced beam bridge with zero wobble!", hint: "Play LEGO Level 4: Balance Bridge!" },
  { id: "brickrocket",  sub: "lego",  name: "Space Brick Rocket",  fact: "Stacked thrusters to orbit while dodging asteroid rocks!", gold: true, hint: "Play LEGO Level 5: Orbit Rocket!" },
  { id: "goldenboots",  sub: "peppa", name: "Golden Muddy Boots",  fact: "Timed big jumps right into every splashing puddle!", gold: true, hint: "Play Peppa Level 1: Muddy Puddle Jump!" },
  { id: "parktrain",    sub: "peppa", name: "Grandpa's Train",     fact: "Sold exact animal tickets and flipped the track lever cleanly!", hint: "Play Peppa Level 2: Gertrude Express!" },
  { id: "fruitbasket",  sub: "peppa", name: "Orchard Fruit Bowl",  fact: "Picked ripe berries and blended a healthy smoothie!", hint: "Play Peppa Level 3: Orchard Smoothie!" },
  { id: "treecrown",    sub: "peppa", name: "Treehouse Crown",     fact: "Hoisted picnic treats up the pulley and shared equal slices!", hint: "Play Peppa Level 4: Treehouse Fractions!" },
  { id: "pirateboat",   sub: "peppa", name: "Pirate Toy Boat",     fact: "Steered cleanly down Duck River through math & shape buoys!", gold: true, hint: "Play Peppa Level 5: River Boat Race!" },
  { id: "turbocar",     sub: "cars",  name: "Turbo Race Car",      fact: "Assembled engine, wheels & spoiler cleanly on the garage lift!", gold: true, hint: "Play Cars Level 1: Garage Build & Dyno!" },
  { id: "pithelmet",    sub: "cars",  name: "Gold Pit Helmet",     fact: "Pumped green PSI pressure and poured exact fuel litres!", hint: "Play Cars Level 2: Pit Stop & Fuel!" },
  { id: "racetrophy",   sub: "cars",  name: "Grand Prix Trophy",   fact: "Swerved 3 highway lanes with nitro speed to cross first!", gold: true, hint: "Play Cars Level 3: 3-Lane Grand Prix!" },
  { id: "monstertruck", sub: "cars",  name: "Monster Wash Truck",  fact: "Foam washed & wired both night headlights cleanly!", hint: "Play Cars Level 4: Car Wash & Lights!" },
  { id: "nitrowheel",   sub: "cars",  name: "Golden Nitro Rim",    fact: "Charged Turbo power into green zone & smashed stunt crates!", gold: true, hint: "Play Cars Level 5: Stunt Crate Jump!" },
  { id: "brickgiraffe", sub: "lego",  name: "Brick Giraffe",       fact: "Built silly LEGO zoo animals & fed every buddy's favorite treat!", hint: "Play LEGO Level 6: Brick Zoo Mix!" },
  { id: "goldencastle", sub: "lego",  name: "Golden Castle",       fact: "Aimed & flung catapult balls to tumble every brick tower!", hint: "Play LEGO Level 7: Castle Catapult!" },
  { id: "junglechopper",sub: "lego",  name: "Jungle Chopper",      fact: "Piloted the spinning LEGO chopper & hooked safari crates!", hint: "Play LEGO Level 8: Chopper Rescue!" },
  { id: "brickcoaster", sub: "lego",  name: "Brick Coaster",       fact: "Snapped rainbow coaster loops & rang bells at big drops!", gold: true, hint: "Play LEGO Level 9: Rainbow Coaster!" },
  { id: "sillymonster", sub: "lego",  name: "Silly Monster",       fact: "Invented a funky 3-eyed LEGO monster & rocked the dance floor!", gold: true, hint: "Play LEGO Level 10: Monster Party!" },
  { id: "mrdinosaur",   sub: "peppa", name: "Mr. Dinosaur",        fact: "Dine-saw!! Searched cushions, curtains & pots until found!", gold: true, hint: "Play Peppa Level 6: Find Mr. Dinosaur!" },
  { id: "icecreamcone", sub: "peppa", name: "Miss Rabbit's Cone",  fact: "Stacked tall pink & mint scoops cleanly on the beach!", hint: "Play Peppa Level 7: Seaside Ice Cream!" },
  { id: "campfiretent", sub: "peppa", name: "Campfire Tent",       fact: "Pitched Daddy's tent, swept torchlight for owls & toasted mallows!", hint: "Play Peppa Level 8: Woods Campfire!" },
  { id: "grannychick",  sub: "peppa", name: "Granny's Chicken",    fact: "Found wiggly worms, scattered corn & gathered golden eggs!", hint: "Play Peppa Level 9: Granny's Chickens!" },
  { id: "partypinata",  sub: "peppa", name: "Party Pinata",        fact: "Pumped balloons, popped confetti bubbles & cracked open the pinata!", gold: true, hint: "Play Peppa Level 10: Party Pinata!" },
  { id: "neonspray",    sub: "cars",  name: "Neon Spray Gun",      fact: "Painted glossy stripes, added flame decals & honked wild horns!", hint: "Play Cars Level 6: Neon Paint Studio!" },
  { id: "policecar",    sub: "cars",  name: "Police Cruiser",      fact: "Flashed red-blue sirens, chased bandit van & fired Bubble Net!", hint: "Play Cars Level 7: Police Chase!" },
  { id: "towhook",      sub: "cars",  name: "Tow Truck Hook",      fact: "Aligned the heavy crane hook in green zone & towed muddy trucks!", hint: "Play Cars Level 8: Tow Truck Rescue!" },
  { id: "pizzabox",     sub: "cars",  name: "Turbo Pizza Box",     fact: "Paused at red traffic lights & delivered piping-hot pizza fast!", hint: "Play Cars Level 9: Hot Pizza Dash!" },
  { id: "monsterbelt",  sub: "cars",  name: "Monster Belt",        fact: "Bounced over monster tires & smashed mud arena crates to victory!", gold: true, hint: "Play Cars Level 10: Monster Mud Smash!" },
];
const surpriseById = id => SURPRISE_KEEPSAKES.find(s => s.id === id);

const BLIPPI_KEEPSAKES = [
  { id: "blippiexcavator", name: "Orange Excavator",    fact: "Scooped dirt mounds and filled the giant dump truck!", gold: true, hint: "Play Blippi Level 1: Excavator Dirt Sandbox!" },
  { id: "blippifloat",     name: "Curiosity Duck Tank", fact: "Tested floating ducks and heavy steel toys inside the tank!", hint: "Play Blippi Level 2: Sink or Float Tank!" },
  { id: "blippidino",      name: "Museum T-Rex",        fact: "Brushed away sand to uncover fossil bones & wake T-Rex!", gold: true, hint: "Play Blippi Level 3: Dino Fossil Brush & Roar!" },
  { id: "blippimusic",     name: "Blippi Boombox",      fact: "Jammed drums, piano, kazoo horn & guitar on Blippi's stage!", hint: "Play Blippi Level 4: Blippi's Silly Song Mixer!" },
  { id: "blippiphone",     name: "Magic Walkie Phone",  fact: "Answered Blippi's call, dug through pit balls & slid down!", gold: true, hint: "Play Blippi Level 5: Blippi Call & Ball Pit!" },
];
const blippiById = id => BLIPPI_KEEPSAKES.find(b => b.id === id);

const GLOW_KEEPSAKES = [
  { id: "glowlamp",     name: "Neon Flashlight",   fact: "Charged in light and swept across the dark attic to wake night friends!", gold: true, hint: "Play Glow Level 1: UV Flashlight Attic!" },
  { id: "glowowl",      name: "Hoots Owl",         fact: "Spotted blinking glowing eye pairs peeking out from dark closet doors!", hint: "Play Glow Level 2: Glowing Eyes Closet!" },
  { id: "glowghost",    name: "Glowy Ghost",       fact: "Followed glowing green footprints in the parlor when lights went out!", gold: true, hint: "Play Glow Level 3: Friendly Ghost Peek!" },
  { id: "glowspider",   name: "Neon Spider",       fact: "Connected every sparkling dewdrop from one up to spin a rainbow web!", hint: "Play Glow Level 4: Neon Spiderweb!" },
  { id: "glowpumpkin",  name: "Glow Pumpkin",      fact: "Carved silly glowing faces and dropped a porch candle in the dark!", hint: "Play Glow Level 5: Glow Pumpkin Studio!" },
  { id: "glowcauldron", name: "Neon Cauldron",     fact: "Mixed bubbling violet, lime & cyan glow drops cleanly into magic stew!", hint: "Play Glow Level 6: Glowing Cauldron Lab!" },
  { id: "glowskelly",   name: "Dancing Skeleton",  fact: "Played Skelly's glowing bone xylophone rhythm so everyone danced!", gold: true, hint: "Play Glow Level 7: Bone Xylophone!" },
  { id: "glowbat",      name: "Moonbeam Bat",      fact: "Glided star-lantern beams high up to guide baby bats and fireflies!", hint: "Play Glow Level 8: Moonbeam Bat Glide!" },
  { id: "glowclock",    name: "Midnight Clock",    fact: "Set glowing neon hands cleanly and rang midnight belfry chimes!", hint: "Play Glow Level 9: Midnight Chime Clock!" },
  { id: "glowmanor",    name: "Haunted Manor",     fact: "Flipped every Spooky House switch to Lights Out and revealed all secrets!", gold: true, hint: "Play Glow Level 10: Manor Lights Out!" },
  { id: "glowprism",    name: "UV Laser Prism",    fact: "Bounced cyan UV beams cleanly across tilted mirrors straight into the crystal!", hint: "Play Glow Level 11: UV Mirror Laser!" },
  { id: "glowcompass",  name: "Neon Maze Compass", fact: "Coded an entire step-by-step arrow route past cobwebs to unlock the portal!", hint: "Play Glow Level 12: Phantom D-Pad Maze!" },
  { id: "glowscale",    name: "Phantom Scale",     fact: "Calculated exact two-digit potion jars to balance both sides to zero!", hint: "Play Glow Level 13: Ghost Balance Scale!" },
  { id: "glowscroll",   name: "UV Secret Scroll",  fact: "Cracked invisible neon rune passwords with the ultraviolet symbol key!", gold: true, hint: "Play Glow Level 14: UV Secret Decoder!" },
  { id: "glowpipe",     name: "Alchemist Pipe",    fact: "Twisted elbow and straight neon pipes so glowing liquid reached the flask!", hint: "Play Glow Level 15: Neon Potion Pipes!" },
  { id: "glowbulb",     name: "Ultraviolet Bulb",  fact: "Completed glowing neon bulb patterns to light up the spooky cellar chandelier!", hint: "Play Glow Level 16: Cellar Glow Bulbs!" },
  { id: "glowkey",      name: "Skeleton Key",      fact: "Counted along glowing number trails cleanly to unlock every vault!", gold: true, hint: "Play Glow Level 17: Haunted Lock Cracker!" },
  { id: "glowmoon",     name: "Eclipse Moon",      fact: "Locked three spinning observatory constellation rings onto top alignment!", hint: "Play Glow Level 18: Attic Planetarium!" },
  { id: "glowgear",     name: "Neon Clockwork",    fact: "Matched Small, Medium, and Big neon gears to spin the belfry clock!", hint: "Play Glow Level 19: Belfry Clockwork!" },
  { id: "glowcrystal",  name: "Memory Crystal",    fact: "Memorized shimmering rune positions before shadows fell to match every pair!", hint: "Play Glow Level 20: Neon Rune Pairs!" },
  { id: "glowplank",    name: "Spectral Bridge",   fact: "Solved easy number stones mid-air to hop safely across the phantom chasm!", hint: "Play Glow Level 21: Phantom Chasm Bridge!" },
  { id: "glowjar",      name: "Neon Specimen Jar", fact: "Sorted glowing night creatures with wings or no wings into cozy habitats!", hint: "Play Glow Level 22: Glow Lab Classifier!" },
  { id: "gloworgan",    name: "Phantom Organ",     fact: "Echoed cheerful glowing melodies across the four neon organ pipes!", gold: true, hint: "Play Glow Level 23: Haunted Pipe Organ!" },
  { id: "glowgem",      name: "Midnight Diamond",  fact: "Timed moving vault lasers with cool nerve to snatch star shards & the gem!", hint: "Play Glow Level 24: Attic Laser Vault!" },
  { id: "glowcrown",    name: "Neon Eclipse Crown",fact: "Conquered all four enchanted mansion boss wings in one grand glow finale!", gold: true, hint: "Play Glow Level 25: Grand Eclipse Showdown!" },
];
const glowById = id => GLOW_KEEPSAKES.find(g => g.id === id);

const CARLOGOS_KEEPSAKES = [
  { id: "badgeaudi",       name: "Four Chrome Rings", fact: "Audi's four linked rings honor four historic German car makers joining together!", hint: "Play Car Logos Level 1: Emblem Spotlight!" },
  { id: "badgeferrari",    name: "Prancing Stallion", fact: "Ferrari's black prancing horse rides on bright yellow racing Modena shields!", gold: true, hint: "Play Car Logos Level 2: Garage Badge Match!" },
  { id: "badgesubaru",     name: "Six Pleiades Stars",fact: "Subaru's royal blue badge shines with a cluster of six bright stars!", hint: "Play Car Logos Level 3: Scratch & Wipe Mud!" },
  { id: "badgebmw",        name: "Bavarian Roundel",  fact: "BMW's crisp blue and white quarters honor the checkered flag of Bavaria!", hint: "Play Car Logos Level 4: World Car Flags!" },
  { id: "badgemitsubishi", name: "Three Diamonds",    fact: "Mitsubishi literally translates to Three Diamonds in Japanese!", hint: "Play Car Logos Level 5: Badge Shape Builder!" },
  { id: "badgebentley",    name: "Silver Wings",      fact: "Bentley's feathered silver wings fly cleanly across British grand tourers!", gold: true, hint: "Play Car Logos Level 6: Macro Lens Close-Up!" },
  { id: "badgetesla",      name: "Electric Shield",   fact: "Tesla's sleek red T crest represents a cross-section of an electric motor!", hint: "Play Car Logos Level 7: Chrome Letter Tiles!" },
  { id: "badgelambo",      name: "Charging Bull",     fact: "Lamborghini's golden charging bull bursts across fierce Italian supercars!", gold: true, hint: "Play Car Logos Level 8: Pit Lane Trait Sort!" },
  { id: "badgemercedes",   name: "Three-Point Star",  fact: "Mercedes-Benz's three points stand for travel by land, sea, and sky!", hint: "Play Car Logos Level 9: 50/50 Logo Blitz!" },
  { id: "badgechamp",      name: "Grand Prix Trophy", fact: "Master car logo spotter across rings, stars, wings, and flags worldwide!", gold: true, hint: "Play Car Logos Level 10: Grand Prix Finale!" },
];
const carlogosById = id => CARLOGOS_KEEPSAKES.find(c => c.id === id);

const CAR_BRANDS = {
  audi: { name: "Audi", word: "AUDI", country: "Germany", flag: "\ud83c\udde9\ud83c\uddea", tone: "cool", clue: "Count 4 silver interlocking rings!", vb: "0 0 512 512", zoom: "110 155 240 200", art: "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M401.087 180.001C383.517 179.972 366.481 186.049 352.888 197.194C339.204 186.048 322.094 179.975 304.451 180.001C286.876 179.931 269.829 186.013 256.259 197.194C243.018 186.476 226.285 180.001 208.053 180.001C190.485 179.974 173.452 186.051 159.861 197.194C146.626 186.476 129.893 180.001 111.655 180.001C69.212 180.001 35 214.137 35 256.5C35 298.857 69.212 333 111.662 333C129.893 333 146.871 326.518 159.861 315.806C173.095 326.518 189.828 332.994 208.053 332.994C226.285 332.994 243.262 326.518 256.252 315.806C269.939 326.951 287.052 333.023 304.696 332.994C323.178 332.994 339.905 326.518 353.139 315.806C366.374 326.518 383.107 332.994 401.338 332.994C443.788 332.994 478 298.864 478 256.5C477.749 214.388 443.537 180.001 401.087 180.001ZM352.888 290.888C345.712 280.864 341.869 268.833 341.905 256.5C341.905 243.793 345.898 231.833 352.888 222.113C360.067 232.136 363.912 244.167 363.879 256.5C363.879 269.458 359.634 281.168 352.888 290.888ZM256.252 290.888C249.074 280.864 245.229 268.833 245.262 256.5C245.262 243.793 249.256 231.833 256.252 222.113C263.429 232.137 267.272 244.168 267.236 256.5C267.236 269.458 262.992 281.168 256.252 290.888ZM159.61 290.888C152.431 280.864 148.586 268.833 148.62 256.5C148.62 243.793 152.62 231.833 159.61 222.113C166.786 232.137 170.629 244.168 170.594 256.5C170.594 269.458 166.35 281.168 159.61 290.888ZM51.733 256.5C51.733 223.857 78.2023 197.194 111.167 197.194C124.251 197.155 136.98 201.448 147.372 209.406C137.134 222.364 131.141 238.56 131.141 256.5C131.141 274.19 137.134 290.637 147.372 303.595C137.385 311.32 124.896 315.806 111.167 315.806C78.4531 315.806 51.733 289.394 51.733 256.5ZM171.591 303.595C181.829 290.637 187.822 274.441 187.822 256.5C187.822 238.804 181.829 222.364 171.591 209.406C181.578 201.681 194.066 197.194 207.796 197.194C221.532 197.194 234.021 201.681 244.002 209.406C233.77 222.364 227.777 238.56 227.777 256.5C227.777 274.19 233.77 290.637 244.008 303.595C234.021 311.32 221.532 315.806 207.803 315.806C194.066 315.806 181.578 311.32 171.591 303.595ZM268.233 303.595C278.471 290.637 284.464 274.441 284.464 256.5C284.464 238.804 278.471 222.364 268.233 209.406C278.22 201.681 290.702 197.194 304.439 197.194C317.522 197.155 330.252 201.448 340.644 209.406C330.413 222.364 324.419 238.56 324.419 256.5C324.419 274.19 330.413 290.637 340.651 303.595C330.657 311.32 318.175 315.806 304.445 315.806C291.359 315.847 278.627 311.554 268.233 303.595ZM401.081 315.806C387.997 315.846 375.267 311.553 364.875 303.595C375.107 290.637 381.1 274.441 381.1 256.5C381.1 238.804 375.107 222.364 364.869 209.406C374.862 201.681 387.345 197.194 401.075 197.194C433.795 197.194 460.515 223.606 460.515 256.5C460.515 289.394 433.795 315.806 401.081 315.806Z\" fill=\"white\"/>" },
  bmw: { name: "BMW", word: "BMW", country: "Germany", flag: "\ud83c\udde9\ud83c\uddea", tone: "cool", clue: "Black circle framing blue & white sky!", vb: "0 0 293.274 293.275", zoom: "68 68 156 156", art: "<linearGradient id=\"c_bmw_a\" x1=\"26.509\" x2=\"266.765\" y1=\"62.523\" y2=\"230.752\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#c7d3da\"/><stop offset=\"1\" stop-color=\"#595756\"/></linearGradient><linearGradient id=\"c_bmw_b\" x1=\"101.957\" x2=\"193.75\" y1=\"66.595\" y2=\"225.586\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".033\" stop-color=\"#8c8c8c\"/><stop offset=\".092\" stop-color=\"#646464\"/><stop offset=\".165\" stop-color=\"#393939\"/><stop offset=\".23\" stop-color=\"#1a1a1a\"/><stop offset=\".286\" stop-color=\"#070707\"/><stop offset=\".324\"/></linearGradient><linearGradient id=\"c_bmw_c\" x1=\"149.788\" x2=\"208.776\" y1=\"148.068\" y2=\"207.057\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".379\" stop-color=\"#4eb4e2\"/><stop offset=\".984\" stop-color=\"#5e8ba9\"/></linearGradient><linearGradient id=\"c_bmw_d\" x1=\"134.622\" x2=\"233.227\" y1=\"86.989\" y2=\"143.919\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".214\" stop-color=\"#fff\"/><stop offset=\".879\" stop-color=\"#b3b3b3\"/></linearGradient><linearGradient id=\"c_bmw_e\" x1=\"886.663\" x2=\"814.954\" y1=\"76.751\" y2=\"35.35\" gradientTransform=\"rotate(180 483.581 82.786)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".308\" stop-color=\"#5eb4e1\"/><stop offset=\".615\" stop-color=\"#34a7db\"/></linearGradient><linearGradient id=\"c_bmw_f\" x1=\"228.488\" x2=\"66.262\" y1=\"193.558\" y2=\"99.896\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#a5abaf\"/><stop offset=\"1\" stop-color=\"#94999a\"/></linearGradient><g fill=\"none\" stroke=\"#e2001a\" stroke-width=\".5\"><circle cx=\"147.409\" cy=\"146.534\" r=\"87.375\"/><circle cx=\"146.874\" cy=\"145.071\" r=\"134.131\"/><circle cx=\"147.409\" cy=\"146.534\" r=\"97.667\"/></g><circle cx=\"146.475\" cy=\"146.924\" r=\"141.928\"/><path fill=\"url(#c_bmw_a)\" d=\"M146.637 0C65.651 0 0 65.652 0 146.638c0 80.985 65.651 146.637 146.637 146.637s146.637-65.651 146.637-146.637C293.273 65.652 227.622 0 146.637 0m0 286.1c-77.024 0-139.463-62.44-139.463-139.462 0-77.023 62.439-139.463 139.463-139.463S286.1 69.614 286.1 146.638c0 77.022-62.44 139.462-139.463 139.462\"/><path fill=\"#fff\" d=\"M125.466 49.721V12.884h11.313l9.934 25.938 10.071-25.8h11.037v36.699h-7.588v-25.11l-9.519 23.802h-8.14l-9.658-23.94v25.248zM259.481 74.08l-19.618 8.958 13.045-18.349-5.791-7.042-20.659 9.32 12.932-17.286-5.889-5.963-21.441 27.545 7.199 7.043 20.078-8.388-12.052 18.025 5.747 8.361 30.519-15.494z\"/><path fill=\"#262626\" d=\"M80.625 59.608c-4.939-3.725-10.698-.738-10.698-.738 1.694-5.266-3.426-9.509-3.426-9.509-7.521-5.724-14.176 2.462-14.176 2.462l-18.701 22.03 28.418 23.625 19.936-23.605c6.64-8.608-1.353-14.265-1.353-14.265M44.872 70.525s10.182-11.979 10.5-12.326c1.414-1.54 3.753-1.99 5.699-.625 1.945 1.367 2.549 3.862 1.348 5.572L51.46 75.982zm30.244 1.676L63.418 85.903l-7.033-5.825s10.87-12.789 11.209-13.158c1.509-1.644 4.007-2.125 6.083-.667 2.078 1.459 2.722 4.122 1.439 5.948\"/><path fill=\"#fff\" d=\"M79.261 59.043c-4.939-3.725-10.698-.738-10.698-.738 1.694-5.266-3.425-9.509-3.425-9.509-7.521-5.724-14.176 2.462-14.176 2.462l-18.701 22.03 28.418 23.625 19.936-23.605c6.64-8.608-1.354-14.265-1.354-14.265M43.509 69.96s10.182-11.979 10.5-12.326c1.413-1.54 3.752-1.99 5.698-.625 1.946 1.367 2.55 3.862 1.349 5.572L50.097 75.417zm30.244 1.676L62.054 85.338l-7.033-5.825s10.87-12.789 11.209-13.158c1.51-1.644 4.007-2.125 6.084-.667 2.077 1.459 2.721 4.123 1.439 5.948\"/><circle cx=\"147.853\" cy=\"146.091\" r=\"91.778\" fill=\"url(#c_bmw_b)\"/><path fill=\"#fff\" stroke=\"#999\" stroke-width=\"1.966\" d=\"M144.882 232.059c-45.298 0-83.828-38.605-83.41-84.1h83.293z\"/><path fill=\"url(#c_bmw_c)\" stroke=\"#424f51\" stroke-width=\"1.966\" d=\"M149.78 232.059c45.297 0 83.897-38.475 83.897-84.1h-83.78z\"/><path fill=\"#647180\" d=\"M234.73 148.969h-83.78l-.115 79.447-.019 4.65h-1.962l.122-86.055h85.752z\"/><path fill=\"url(#c_bmw_d)\" stroke=\"#a6a6a6\" stroke-width=\"1.954\" d=\"M149.78 60.736c45.297 0 81.26 38.263 83.879 82.438l-83.763-.059z\"/><path fill=\"url(#c_bmw_e)\" stroke=\"#a1bbd1\" stroke-width=\"1.954\" d=\"M144.882 60.736c-45.298 0-83.37 37.318-83.37 82.379h83.253z\"/><path fill=\"#bbd8ea\" d=\"M144.862 59.682h.979v1.884l-1.963.066c-21.997.266-42.209 9.429-56.998 24.002-14.789 14.579-24.133 34.551-24.403 56.426h-.002v1.946h-1.967v-.974c.012-45.614 38.504-83.342 84.354-83.35\"/><path fill=\"#4d4d4d\" d=\"M150.636 142.119V59.788c-.329-.004-.652-.026-.984-.026h-.982l.002.974.118 83.357 85.896.08-.063-1.021c-.018-.274-.05-.544-.069-.818h-12.852l-70.954-.201z\"/><circle cx=\"147.018\" cy=\"146.525\" r=\"139.462\" fill=\"none\" stroke=\"#262626\" stroke-width=\"1.1\"/><path fill=\"url(#c_bmw_f)\" d=\"M83.631 82.984c-16.316 16.318-26.402 38.844-26.402 63.743 0 24.897 10.086 47.424 26.402 63.741 16.32 16.317 38.844 26.404 63.743 26.404 24.898 0 47.425-10.087 63.743-26.404 16.315-16.317 26.403-38.844 26.403-63.741 0-24.899-10.088-47.425-26.403-63.743-16.318-16.317-38.845-26.404-63.743-26.404-24.899.001-47.423 10.087-63.743 26.404m-29.902 63.744c.002-51.721 41.926-93.646 93.646-93.648 51.721.002 93.646 41.927 93.647 93.648-.002 51.72-41.927 93.644-93.647 93.646-51.721-.003-93.645-41.927-93.646-93.646\"/>" },
  mercedes: { name: "Mercedes-Benz", word: "MERCEDES", country: "Germany", flag: "\ud83c\udde9\ud83c\uddea", tone: "cool", clue: "Three-pointed silver star inside a circle!", vb: "0 0 64 64", zoom: "16 14 32 32", art: "<style>.st3{fill:#fff}.st5{fill:#565f64}.st7{fill:#a4aaae;fill-opacity:.6}</style><linearGradient id=\"c_mercedes_outer_1_\" x1=\"7.998\" x2=\"56.002\" y1=\"54.102\" y2=\"13.898\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#fff\"/><stop offset=\".1\" stop-color=\"#e7e8e6\"/><stop offset=\".1\" stop-color=\"#cdd0d0\"/><stop offset=\".2\" stop-color=\"#b5bbbd\"/><stop offset=\".2\" stop-color=\"#a5acaf\"/><stop offset=\".3\" stop-color=\"#9ba3a7\"/><stop offset=\".3\" stop-color=\"#98a0a4\"/><stop offset=\".4\" stop-color=\"#828a8f\"/><stop offset=\".5\" stop-color=\"#667075\"/><stop offset=\".6\" stop-color=\"#535c63\"/><stop offset=\".7\" stop-color=\"#475158\"/><stop offset=\".8\" stop-color=\"#434d54\"/><stop offset=\"1\" stop-color=\"#475157\"/></linearGradient><path id=\"c_mercedes_outer_24_\" d=\"M63.3 32c0 17.3-14 31.3-31.3 31.3S.7 49.3.7 32 14.7.7 32 .7s31.3 14 31.3 31.3M32 2.6C15.7 2.6 2.6 15.7 2.6 32S15.8 61.4 32 61.4c16.3 0 29.4-13.2 29.4-29.4C61.4 15.7 48.3 2.6 32 2.6\" style=\"fill:url(#c_mercedes_outer_1_)\"/><linearGradient id=\"c_mercedes_SVGID_1_\" x1=\"9.471\" x2=\"54.471\" y1=\"52.941\" y2=\"15.141\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#0b1f2a\"/><stop offset=\".2\" stop-color=\"#333f47\"/><stop offset=\".5\" stop-color=\"#777f84\"/><stop offset=\".5\" stop-color=\"#81898d\"/><stop offset=\".7\" stop-color=\"#b3b8b8\"/><stop offset=\".8\" stop-color=\"#d2d5d3\"/><stop offset=\".8\" stop-color=\"#dee0dd\"/><stop offset=\"1\" stop-color=\"#fbfbfb\"/></linearGradient><path d=\"M32 2.6C15.7 2.6 2.6 15.7 2.6 32S15.8 61.4 32 61.4c16.3 0 29.4-13.2 29.4-29.4C61.4 15.7 48.3 2.6 32 2.6m0 56.9C16.8 59.5 4.5 47.2 4.5 32S16.8 4.5 32 4.5 59.5 16.8 59.5 32 47.2 59.5 32 59.5\" style=\"fill:url(#c_mercedes_SVGID_1_)\"/><linearGradient id=\"c_mercedes_SVGID_2_\" x1=\"1648.736\" x2=\"1670.636\" y1=\"-160.944\" y2=\"-221.143\" gradientTransform=\"matrix(-1 0 0 1 1691.673 223.007)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#e1e3e1\"/><stop offset=\".1\" stop-color=\"#c1c5c4\"/><stop offset=\".3\" stop-color=\"#9ba1a2\"/><stop offset=\".5\" stop-color=\"#7d8487\"/><stop offset=\".7\" stop-color=\"#687074\" stop-opacity=\"0\"/><stop offset=\".8\" stop-color=\"#5b6469\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#576065\" stop-opacity=\"0\"/></linearGradient><path d=\"M32 63.3c17.3 0 31.3-14 31.3-31.3S49.3.7 32 .7.7 14.7.7 32s14 31.3 31.3 31.3M32 0c17.6 0 32 14.4 32 32S49.6 64 32 64 0 49.6 0 32 14.4 0 32 0\" style=\"opacity:.4;fill:url(#c_mercedes_SVGID_2_)\"/><path d=\"M2.2 32.1C2.2 15.7 15.5 2.2 32 2.2s29.8 13.4 29.8 29.9c0 16.4-13.3 29.7-29.8 29.7S2.2 48.5 2.2 32.1m9.3-20.6c-5.3 5.3-8.6 12.6-8.6 20.6s3.3 15.3 8.5 20.5c5.3 5.2 12.6 8.5 20.6 8.5s15.3-3.2 20.5-8.5c5.3-5.2 8.5-12.5 8.5-20.5s-3.3-15.3-8.5-20.6S40 2.9 32 2.9s-15.3 3.3-20.5 8.6\" class=\"st3\"/><linearGradient id=\"c_mercedes_SVGID_3_\" x1=\"18.201\" x2=\"45.799\" y1=\"57.899\" y2=\"10.101\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#e1e3e1\"/><stop offset=\".1\" stop-color=\"#c1c5c4\"/><stop offset=\".3\" stop-color=\"#9ba1a2\"/><stop offset=\".5\" stop-color=\"#7d8487\"/><stop offset=\".7\" stop-color=\"#687074\" stop-opacity=\"0\"/><stop offset=\".8\" stop-color=\"#5b6469\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#576065\" stop-opacity=\"0\"/></linearGradient><path d=\"M32 59.6c-7.4 0-14.3-2.9-19.5-8.1S4.4 39.4 4.4 32s2.9-14.3 8.1-19.5S24.6 4.4 32 4.4s14.3 2.9 19.5 8.1 8.1 12.1 8.1 19.5-2.9 14.3-8.1 19.5-12.1 8.1-19.5 8.1m0-.8c7.1 0 13.9-2.8 18.9-7.8 5.1-5.1 7.8-11.8 7.8-18.9s-2.8-13.9-7.8-18.9C45.8 8.1 39.1 5.4 32 5.4s-13.9 2.8-18.9 7.8C8 18.1 5.2 24.9 5.2 32S8 45.9 13 50.9c5.1 5.1 11.9 7.9 19 7.9\" style=\"opacity:.4;fill:url(#c_mercedes_SVGID_3_)\"/><path d=\"M56.3 45c-.5-.4-19.8-15.7-19.8-15.7L32 3.6c-.3.1-.7.4-.9.8l-3.2 25L8 44.7s-.4.5-.6.8c-.1.2-.1.5-.1.8l24.6-10.1 24.6 10.1c.2-.5 0-1-.2-1.3\" class=\"st3\"/><path d=\"m32.2 32.8-.2 4.6 22.6 9.1c.8.4 1.4.2 2-.2L32.5 32.7c-.1-.1-.3 0-.3.1\" class=\"st5\"/><linearGradient id=\"c_mercedes_SVGID_4_\" x1=\"44.488\" x2=\"42.788\" y1=\"26.607\" y2=\"23.807\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#27343c\"/><stop offset=\"1\" stop-color=\"#00111e\" stop-opacity=\"0\"/></linearGradient><path d=\"M32.2 32.8s1.3 2.3 2.8 3.9c2.1 2.3 4.9 3.9 4.9 3.9l14.7 5.9c.8.4 1.4.2 2-.2L32.5 32.7c-.1-.1-.3 0-.3.1\" style=\"fill:url(#c_mercedes_SVGID_4_)\"/><path d=\"M56.5 45.4c0-.1-.1-.2-.2-.4L35.7 29.9l-2.8 1.8s.2.1.3 0c.3-.1.9-.2 1.5 0 .5.2 21.8 13.8 21.8 13.7q0 .15 0 0\" class=\"st7\"/><path d=\"M55.8 44.5 36.6 29.3l-.9.6 20.6 15.2c-.1-.2-.3-.4-.5-.6\" style=\"fill:#333e46\"/><path d=\"m32.5 31.3-.1.1s0 .2.2.1c.1-.1 3-1.6 4-2.2l-3.5-24c-.1-.9-.5-1.3-1.2-1.6l.4 27.8z\" class=\"st5\"/><path d=\"M30.8 5.3v1.3l-2.2 22.1c0 .3.1.6.4.8l1.3 1 .9-24.4.1-1.9c-.3.2-.4.6-.5 1.1m-1.2 25.6-1.2-1L8.1 44.6s-.6.4-.7.8l.7-.4 21.3-13.4c.4-.2.5-.4.2-.7\" class=\"st7\"/><path d=\"M31.7 32.8c0-.1-.1-.2-.2-.1L7.3 46.4c.6.4 1.2.5 2 .2l22.6-9.1z\" class=\"st5\"/><linearGradient id=\"c_mercedes_SVGID_5_\" x1=\"39.58\" x2=\"36.78\" y1=\"36.888\" y2=\"41.388\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".1\" stop-color=\"#02131f\"/><stop offset=\".9\" stop-color=\"#02131f\" stop-opacity=\"0\"/></linearGradient><path d=\"m32.4 31.4.1-.1zs0 .1.1.1h.1c.1-.1 3-1.6 4-2.2l-.4-2.9-3.1-21.1q0-.6-.3-.9s1.5 20.2 1.5 22.4c0 2.9-1.9 4.6-1.9 4.6\" style=\"fill:url(#c_mercedes_SVGID_5_)\"/><linearGradient id=\"c_mercedes_SVGID_6_\" x1=\"31.982\" x2=\"27.782\" y1=\"29.664\" y2=\"28.464\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".2\" stop-color=\"#02131f\"/><stop offset=\".9\" stop-color=\"#02131f\" stop-opacity=\"0\"/></linearGradient><path d=\"M31.7 32.8c0-.1-.1-.2-.2-.1L7.3 46.4c.6.4 1.2.5 2 .2l22.6-9.1z\" style=\"fill:url(#c_mercedes_SVGID_6_);fill-opacity:.8\"/><linearGradient id=\"c_mercedes_SVGID_7_\" x1=\"20.791\" x2=\"20.191\" y1=\"24.096\" y2=\"25.596\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#02131f\"/><stop offset=\".1\" stop-color=\"#02131f\"/><stop offset=\"1\" stop-color=\"#02131f\" stop-opacity=\"0\"/></linearGradient><path d=\"m9.3 46.5 22.6-9.1-.2-4.4c-.4 1.2-1.1 2.5-3 3.5-1.4.8-14.8 7.4-19.6 9.7-.3.2-.7.3-.9.4.4.2.7.1 1.1-.1\" style=\"opacity:.8;fill:url(#c_mercedes_SVGID_7_)\"/><linearGradient id=\"c_mercedes_SVGID_8_\" x1=\"35.602\" x2=\"32.202\" y1=\"48.786\" y2=\"48.386\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".3\" stop-color=\"#02131f\"/><stop offset=\".3\" stop-color=\"#02131f\"/><stop offset=\".8\" stop-color=\"#02131f\" stop-opacity=\"0\"/></linearGradient><path d=\"m32.5 31.3-.1.1s0 .2.2.1c.1-.1 3-1.6 4-2.2l-3.5-24c-.1-.9-.5-1.3-1.2-1.6l.4 27.8z\" style=\"fill:url(#c_mercedes_SVGID_8_)\"/><linearGradient id=\"c_mercedes_SVGID_9_\" x1=\"35.708\" x2=\"33.407\" y1=\"48.843\" y2=\"48.543\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".4\" stop-color=\"#27343c\"/><stop offset=\"1\" stop-color=\"#3b474e\" stop-opacity=\"0\"/></linearGradient><path d=\"m32.5 31.3-.1.1s0 .2.2.1c.1-.1 3-1.6 4-2.2l-3.5-24c-.1-.9-.5-1.3-1.2-1.6l.4 27.8z\" style=\"fill:url(#c_mercedes_SVGID_9_)\"/><linearGradient id=\"c_mercedes_SVGID_10_\" x1=\"-.36\" x2=\"27.54\" y1=\"33.169\" y2=\"17.069\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#24303a\" stop-opacity=\"0\"/><stop offset=\"0\" stop-color=\"#25323b\" stop-opacity=\"0\"/><stop offset=\".1\" stop-color=\"#27343c\"/></linearGradient><path d=\"M5.1 44.4C4.4 42.8.4 35 4.8 20H3.1c-.9 3-1.6 4.8-2 7.5 0 0-.2 1-.3 2.1S.7 31.3.7 32c0 6 1.5 9.5 1.5 9.5 1.6 5 4.4 9.5 8.2 12.9 3.3 2.9 8.4 5.1 12.6 5.9-.7-.1-12.7-5.2-17.9-15.9\" style=\"fill:url(#c_mercedes_SVGID_10_)\"/><linearGradient id=\"c_mercedes_SVGID_11_\" x1=\"31.95\" x2=\"31.95\" y1=\"28.6\" y2=\"33.4\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".3\" stop-color=\"#a5abaf\"/><stop offset=\"1\" stop-color=\"#a5abaf\" stop-opacity=\"0\"/></linearGradient><path d=\"M32.4 32.6h-.9c.1 0 .2 0 .2.1l.2 4.6h.1l.2-4.6c0-.1.1-.2.2-.1\" style=\"fill:url(#c_mercedes_SVGID_11_)\"/><linearGradient id=\"c_mercedes_SVGID_12_\" x1=\"47.65\" x2=\"47.65\" y1=\"63.7\" y2=\"2.7\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#dee0dd\"/><stop offset=\"0\" stop-color=\"#c5c9c7\"/><stop offset=\"0\" stop-color=\"#9ea4a5\"/><stop offset=\"0\" stop-color=\"#82898c\"/><stop offset=\"0\" stop-color=\"#71797d\"/><stop offset=\"0\" stop-color=\"#6b7378\"/><stop offset=\".2\" stop-color=\"#333f47\"/><stop offset=\".5\" stop-color=\"#27343c\"/><stop offset=\".8\" stop-color=\"#333f47\"/><stop offset=\"1\" stop-color=\"#434d54\"/></linearGradient><path d=\"M42 2.3c10.5 4 20.4 15 20.4 28.9C62.4 48 49 61.7 32 61.7v1.6c17 0 31.3-14 31.3-31.3 0-13.8-8.8-25.4-21.3-29.7\" style=\"fill:url(#c_mercedes_SVGID_12_)\"/><linearGradient id=\"c_mercedes_SVGID_13_\" x1=\"32\" x2=\"32.3\" y1=\"65.3\" y2=\"65.3\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#dee0dd\"/><stop offset=\"0\" stop-color=\"#c5c9c7\"/><stop offset=\"0\" stop-color=\"#9ea4a5\"/><stop offset=\"0\" stop-color=\"#82898c\"/><stop offset=\"0\" stop-color=\"#71797d\"/><stop offset=\"0\" stop-color=\"#6b7378\"/><stop offset=\".2\" stop-color=\"#333f47\"/><stop offset=\".5\" stop-color=\"#27343c\"/><stop offset=\".8\" stop-color=\"#333f47\"/><stop offset=\"1\" stop-color=\"#434d54\"/></linearGradient><path d=\"M32.3.7H32z\" style=\"fill:url(#c_mercedes_SVGID_13_)\"/><linearGradient id=\"c_mercedes_SVGID_14_\" x1=\"57.289\" x2=\"43.789\" y1=\"57.907\" y2=\"38.107\" gradientTransform=\"matrix(1 0 0 -1 0 66)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".7\" stop-color=\"#27343c\"/><stop offset=\".7\" stop-color=\"#2b373f\"/><stop offset=\".7\" stop-color=\"#36424a\"/><stop offset=\".7\" stop-color=\"#49545b\"/><stop offset=\".8\" stop-color=\"#646d73\" stop-opacity=\"0\"/><stop offset=\".8\" stop-color=\"#868d92\" stop-opacity=\"0\"/><stop offset=\".8\" stop-color=\"#b0b5b8\" stop-opacity=\"0\"/><stop offset=\".8\" stop-color=\"#e1e3e4\" stop-opacity=\"0\"/><stop offset=\".8\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient><path d=\"M58.8 20.2C51.8 4.1 36 3.2 35.1 3.1H35c12.1 2.2 19.8 10.1 22.5 18.4v.1c1.2 3.2 1.8 6.6 1.9 10.3.1 3.5-.7 7.4-2.2 11-.1.5-.2 1.1-.3 1.1h1.6c4.8-9 2.7-18.1.3-23.8\" style=\"fill:url(#c_mercedes_SVGID_14_)\"/><path d=\"M2.2 32.1C2.2 15.7 15.5 2.2 32 2.2s29.8 13.4 29.8 29.9c0 16.4-13.3 29.7-29.8 29.7S2.2 48.5 2.2 32.1m9.3-20.6c-5.3 5.3-8.6 12.6-8.6 20.6s3.3 15.3 8.5 20.5c5.3 5.2 12.6 8.5 20.6 8.5s15.3-3.2 20.5-8.5c5.3-5.2 8.5-12.5 8.5-20.5s-3.3-15.3-8.5-20.6S40 2.9 32 2.9s-15.3 3.3-20.5 8.6\" style=\"fill:#fbfbfb\"/><path d=\"m7.9 44.8 20.4-14.7c1.1.6 2.9 1.4 3.1 1.4.2.1.2-.1.2-.1l-2.5-2.1c-.3-.2-.4-.5-.4-.8l2.4-24.1c-.1.1-.1.3-.2.4-.1.2-.1.3-.1.5l-3.5 24.1L8.1 44.5c-.1.1-.2.2-.2.3\" style=\"fill:#333f47\"/>" },
  toyota: { name: "Toyota", word: "TOYOTA", country: "Japan", flag: "\ud83c\uddef\ud83c\uddf5", tone: "cool", clue: "Three silver interlocking ovals!", vb: "0 0 512 512", zoom: "128 135 256 242", art: "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M244.847 360.114C226.185 348.423 212.431 308.079 212.431 260.134C212.431 258.375 212.438 256.638 212.483 254.908L212.497 254.93C160.581 246.772 123.072 224.422 122.108 197.981L121.959 198.293C109.258 214.082 102.006 232.335 102.006 251.783C102.006 309.014 164.827 355.906 244.513 360.055L244.847 360.114ZM78 255.955C78 191.924 157.693 140 255.996 140C354.307 140 434 191.924 434 255.955C434 319.993 354.307 371.917 255.996 371.917C157.693 371.917 78 319.993 78 255.955ZM256.004 156.731C274.984 156.731 291.129 185.525 297.112 225.699L297.127 225.632C334.057 219.886 359.904 206.629 359.904 191.196C359.904 170.494 313.384 153.725 256.004 153.725C198.631 153.725 152.111 170.494 152.111 191.196C152.111 206.629 177.958 219.879 214.88 225.632L214.903 225.699C220.885 185.525 237.031 156.731 256.004 156.731ZM267.495 360.048C347.18 355.898 410.009 309.007 410.009 251.776C410.009 232.327 402.749 214.074 390.056 198.285L389.9 197.974C388.942 224.414 351.434 246.765 299.51 254.923L299.532 254.901C299.569 256.63 299.584 258.367 299.584 260.127C299.584 308.072 285.822 348.416 267.168 360.107L267.495 360.048ZM256.004 228.675C264.242 228.685 272.477 228.333 280.685 227.621L280.678 227.629C276.744 201.886 267.183 183.707 256.011 183.707C244.84 183.707 235.286 201.886 231.344 227.629L231.337 227.621C239.54 228.33 247.77 228.682 256.004 228.675ZM256.004 324.031C270.293 324.031 281.955 294.295 282.571 257.009L282.645 257.031C264.924 258.664 247.091 258.664 229.37 257.031L229.444 257.009C230.06 294.295 241.714 324.031 256.004 324.031Z\" fill=\"white\"/>" },
  tesla: { name: "Tesla", word: "TESLA", country: "USA", flag: "\ud83c\uddfa\ud83c\uddf8", tone: "warm", clue: "Sleek bright red T shield!", vb: "0 0 512 512", zoom: "110 95 292 240", art: "<path d=\"M255.806 382.502L291.282 182.983C325.097 182.983 335.763 186.691 337.303 201.826C337.303 201.826 359.987 193.368 371.428 176.19C326.782 155.502 281.923 154.569 281.923 154.569L255.747 186.451L255.806 186.447L229.63 154.564C229.63 154.564 184.77 155.498 140.13 176.186C151.561 193.364 174.254 201.822 174.254 201.822C175.803 186.686 186.456 182.978 220.044 182.954L255.806 382.502Z\" fill=\"#E82127\"/>\n<path d=\"M255.792 145.36C291.882 145.084 333.191 150.943 375.479 169.374C381.131 159.201 382.584 154.705 382.584 154.705C336.357 136.416 293.066 130.157 255.787 130C218.51 130.157 175.221 136.417 129 154.705C129 154.705 131.062 160.243 136.1 169.374C178.38 150.943 219.696 145.084 255.787 145.36H255.792Z\" fill=\"#E82127\"/>" },
  vw: { name: "Volkswagen", word: "VW", country: "Germany", flag: "\ud83c\udde9\ud83c\uddea", tone: "cool", clue: "Blue circle with V stacked over W!", vb: "0 0 512 512", zoom: "128 128 256 256", art: "<circle cx=\"256\" cy=\"256\" r=\"162\" fill=\"#f8fafc\"/><path fill=\"#001e50\" d=\"M256.212 416.579C168.015 416.579 95.757 343.967 95.757 255.769C95.757 235.934 99.2991 217.161 106.029 199.451L199.894 388.242C200.956 390.722 202.727 392.847 205.561 392.847C208.394 392.847 210.165 390.722 211.228 388.242L254.441 291.544C254.795 290.481 255.504 289.419 256.566 289.419C257.629 289.419 257.983 290.481 258.692 291.544L301.905 388.242C302.967 390.722 304.738 392.847 307.572 392.847C310.406 392.847 312.177 390.722 313.239 388.242L407.104 199.451C413.834 217.161 417.376 235.934 417.376 255.769C416.667 343.967 344.409 416.579 256.212 416.579ZM256.212 219.286C255.15 219.286 254.795 218.224 254.087 217.161L203.79 103.815C220.083 97.7936 237.794 94.6058 256.212 94.6058C274.631 94.6058 292.341 97.7936 308.635 103.815L258.337 217.161C257.629 218.578 257.275 219.286 256.212 219.286ZM204.852 335.82C203.79 335.82 203.436 334.757 202.727 333.695L121.26 169.343C135.782 147.028 155.264 128.255 178.995 115.15L237.794 245.852C238.502 247.977 240.273 248.685 242.044 248.685H270.38C272.506 248.685 273.923 248.331 274.985 245.852L333.783 115.15C357.161 128.255 376.996 147.028 391.519 169.343L309.343 333.695C308.989 334.757 308.28 335.82 307.218 335.82C306.155 335.82 305.801 334.757 305.093 333.695L274.277 263.562C273.214 261.082 271.797 260.728 269.672 260.728H241.336C239.21 260.728 237.794 261.082 236.731 263.562L206.978 333.695C206.623 334.757 205.915 335.82 204.852 335.82ZM256.212 432.872C354.327 432.872 433.315 353.884 433.315 255.769C433.315 157.654 354.327 78.6665 256.212 78.6665C158.097 78.6665 79.1094 157.654 79.1094 255.769C79.1094 353.884 158.097 432.872 256.212 432.872Z\" fill=\"#001E50\"/>" },
  ferrari: { name: "Ferrari", word: "FERRARI", country: "Italy", flag: "\ud83c\uddee\ud83c\uddf9", tone: "warm", clue: "Yellow shield with black prancing horse!", vb: "-2 -1 20.05 32.1", zoom: "1.5 6.5 13 17", art: "<path fill=\"#f6d33c\" d=\"M16.05.803v3.089H0v25.406c0 .442.363.805.806.805h14.438a.81.81 0 0 0 .806-.805z\"/><path fill=\"#2f9c5c\" d=\"M15.244 0H.806C.363 0 0 .387 0 .86v.428h16.05V.857C16.048.386 15.687 0 15.244 0\"/><path fill=\"#fff\" d=\"M0 1.321v1.22zm0 0h16.05v1.22H0zm0-.115v.115z\"/><path fill=\"#cf4037\" d=\"M0 2.558h16.05v1.334H0z\"/><path fill=\"#d35b31\" d=\"M0 2.541v.017zm0 0h16.05v.017H0z\"/><path d=\"m14.372 13.132-.072-.033v.109l-.057.064-.103.154-.058.038-.225.297-.077.173-.084.014-.077-.046-.045-.205.012-.238.052-.22.386-.591.153-.314.02-.22-.024-.069-.046.045-.077.192-.117.193-.372.333-.296.348-.058-.006-.02-.059.013-.405.09-.295.161-.328.213-.264.264-.225.024-.053-.032-.024-.244.142-.418.366-.166.226-.162.295-.089.238-.039.559.154.625.148.455.154.963-.025.463-.11.411-.271.341-.275.251-.354.199-.34.02-.046-.166-.122-.239-.424-.565-.316-.302-.462-.373-.443-.301-.637-.533-.346-.432-.381-.623-.103-.373.026-.232.052-.045.348.193.172-.007.412.22.252.187.146.02.034-.064-.039-.007-.045.02-.072-.046-.154-.244-.174-.16-.269-.084.019-.051h.135l.155.051.328.193.039-.052-.064-.09-.174-.155-.271-.141-.327-.128-.064-.052.064-.046.146.072.271.045.443.192.271.038.193-.026.257-.142.064-.062.007-.045-.059.004-.058.06-.359.089-.142-.02-.136-.108-.123-.143-.145-.108-.431-.117-.091-.058.007-.05.084.012.668-.031.084.069.244.033.051-.038-.089-.026-.226-.18-.187-.098-.295-.038-.051-.031.103-.058H9.8l.463.191.206.007.109-.052.032-.07-.083-.038-.173-.007-.148-.051-.129-.11-.142-.071-.187-.031-.161-.058-.07-.091.012-.045.232.06.077.057.11.013.012-.058-.115-.091-.033-.082.155.024.146.077.187.021.072.135.192.115.011-.002.042-.018.05-.031-.024-.038-.072.005-.193-.288-.225-.2-.231-.104-.205-.244-.129-.069-.02-.065.058-.039.534.153.083.117.135.07h.103l.137.038.148-.026.057-.051-.083-.071-.264-.051-.084-.071-.11-.16-.026-.104-.47-.333-.191-.18-.013-.052h.044l.251.2.393.251.173.161.244.109.045-.071-.064-.024-.134-.122-.039-.136-.258-.252-.058-.146-.199-.298-.271-.237-.012-.076.096.012.354.161.225.012.167.079.18.031.153-.046-.012-.064-.175-.038-.63-.309-.087-.109.031-.038.046.031.069.025.091.008.469-.026.148.058.154.109.065.02.007-.058-.052-.052-.154-.142-.239-.122-.501-.039-.244-.257-.256-.192.058-.045.431.187.244.058h.211l.174.194.142.083.051-.052-.193-.284-.302-.218-.251-.06-.213-.223-.187-.109-.256-.065.142-.122.438-.142.044-.058-.024-.045-.203-.045-.725.014-.129-.143-.334-.179-.244-.039h-.211l-.256-.29-.239-.217-.147.244-.007.076.069.091.007.077-.05.045-.163.013-.584-.147-.354.051.026.076.123-.005.05.009-.002.068-.071.016-.093-.013-.244.063-.084.006-.026.036.03.051.063.014.059-.017.068-.03.07-.003.148.006.247.067.197.089.018.043-.02.033-.093.033-.056.026-.436.278-.531.272-.441.042-.066.018-.038.08-.03.087-.033.06-.165.264-.054.068-.005.079.005.227.072.064.063.033.075-.006.447-.149.075.003.017.048-.017.045-.063.033-.334.113-.028.047-.005.051.047.042.1.013h.08l.211-.03.158-.084.105-.021.09-.018.068.022.198.008.08.047.29.062.089.013.138-.024.175.012.077.03.042.071-.072.338-.224.621-.471.655-.494.474-.061.2L6 11.61l-.439.307-.169.086-.185.223-.077.048-.108.054-.07-.016-.769-.395-.472-.377-.192-.069-.169-.031-.216.046-.286.178-.292.81-.009.224-.169.546-.1.193-.054.192-.032.239-.14.315-.014.647-.038.14.022.122-.009.2.07.161.054.038.1-.031.225-.244.115-.186.046-.153-.185-.803.031-.293.077-.237.201-.271.099-.009.047-.029.216-.224.055-.2.029-.232.054-.068.054-.016.069.023.1.054.354.446.263.224.123.054.038.077-.038.038-.785-.138h-.44l-.255.192-.108.185-.082.21-.009.154.047.277.108.354.253 1.117.047.307.045.108.225.201.122.185.085.217.131.191.192.186.14.085.092.007.077-.022.099-.201.032-.13v-.301l-.037-.085c-.007 0-.007-.055-.007-.062l-.016-.054-.178-.208-.215-.093-.078-.024-.014-.131.007-.083-.146-.17-.093-.215-.14-.592-.106-.224-.038-.27.061-.163.108-.061h.084l.124.108.178.107.631.285.216.124v.116l.199.115.255.086h.532l-.038.1-.023.054.199.323.462.484.621.503.574.307.607.423.251.213.262.354.012.148.059.153.161.115.146.058.09-.012.175-.18.024-.148.122-.211.058-.483.041-.089.082-.04h.078l.005.059-.058.063-.089.22-.014.32-.031.11-.354.61-.075.302-.038.316.038.353.05.206.4.843.167.263.199.245.038.083v.058l-.026.072-.405.558-.431.47-.271.122-.108.104-.058.116-.455.508-.11.191-.103.354.007.129.077.082.405-.012.295-.153.027-.065h.058l.089-.039.084-.078.045-.308-.026-.064-.012-.064.045.013.05.014.053-.038.083-.053.199-.271.057-.141.013-.115.071-.053.187-.108.069-.142.426-.411.424-.259.051-.05.02-.053.045-.058-.031-.077-.035-.273-.033-.077-.248-.382-.012-.271.096-.328.072-.115.076-.045.534-.424.47-.522.301-.577.065-.22.031-.359.052-.051.058-.014.051.033.045.107.033.29-.026.56.038.25.046.064.038-.005.019-.046-.026-.103v-.175l.053-.146.05-.361.033-.069h.039l.031.031.058.239-.05.436-.227.478-.064.199v.264l.046.136h.084l.043-.06-.024-.064-.019-.115.481-.771.096-.521v-.295l-.058-.206-.115-.16-.014-.077.052-.025.064.031.188.29.07.504.064.201.007.005.089.199.058.021.026-.052-.007-.032-.044-.147v-.367l.039-.366-.014-.103-.192-.354.031-.058.122-.025.347-.173.161-.142.206-.277.213-.45.038-.668-.192-1.266.077-.431.108-.237.155-.244.058-.155.012-.077zM5.628 8.479l-.05.05-.072.04-.096.021-.033-.021-.012-.068.028-.096.068-.095.056-.028.051.005.061.051.028.045zm.252-.064-.018.009-.034.002-.029-.014-.022-.026.003-.032.026-.042.021-.014h.028l.025.006.009.026.003.045zm.31.286-.026.013h-.033l-.019-.011-.01-.028.003-.034.02-.021.024-.001.026.007.012.019.008.031zm.595-.9-.04.011-.049.012-.054.045-.121.073-.368.079-.05-.006.08-.068.438-.205.064-.031.049-.007.04.009.032.051zm-4.493 7.232-.052-.012-.026-.051.052-.026.045.005.012.046zm.676-2.697-.084.29-.084.129-.045.012-.016-.034v-.068l.042-.268.074-.127.038-.045.056-.017.021.032zm.371-.512-.084.032-.08.008-.049-.019-.012-.035.014-.047.042-.029.087-.011.045-.004.031.009.028.026.002.029zm.682.92-.018.002-.041-.026-.06-.033-.051-.042-.047-.047-.021-.026-.005-.038.01-.02.018.002.03.005.033.03.039.034.061.037.037.044.022.033.002.029zm-1.146.916-.031.044-.031.012-.021-.018.001-.062.053-.091.016-.026.026-.012.025.016v.052l-.016.037zm.218 1.621-.011.016H3.07l-.022-.02-.018-.033-.028-.061-.04-.081-.061-.244.016-.273.011-.016h.019l.02.018.019.082.002.084.115.481zm.779 1.485.021-.005.05.011.023.024.005.029-.005.035-.03.022-.037-.007-.026-.024-.01-.055zm.503-2.35-.052.003-.068-.011-.047-.021-.34-.222-.042-.031.056-.002.061.022.312.122.08.037.042.038.007.035zm.582-1.505-.138.403-.114.142-.057.044-.061.022-.035-.024-.003-.046.048-.052.115-.226.073-.267.068-.127.046-.065.038-.01.035.014.01.042zM7.755 8.83l.058-.073.066-.062.059-.04.044-.005.03.02v.054l-.016.06-.145.112-.08.021-.039-.013-.004-.032zm-.234-1.353.056-.019.039-.018.048.017.016.035-.036.042-.05.02-.062.003-.023-.042zm-.485.452-.022-.062.033-.067.073-.062.117-.005.085.016.067.045.033.079.028.084-.005.072-.073.029h-.079l-.178-.084zm.187.918h-.089l-.016-.03.022-.031.027-.016.281-.19.064-.04h.023l.003.047-.043.034-.02.071-.055.084zm-1.062 3.166-.012-.019.003-.047.031-.035.338-.117.368-.028.115.024.108.055.085.084.005.047-.009.033-.037.007-.055-.007-.085-.024-.08-.024-.523.014-.083.021-.08.018-.052.004zm1.447 4.736-.874-.598-.456-.42-.051-.079-.019-.094.003-.087.033-.033.058.003.188.148.406.459.718.641.022.036.016.026zm.08-3.989-.037.021-.089.001-.059-.014-.033-.044-.029-.034v-.057l.043-.056.066-.052.063-.009.058.016.017.031.007.069.009.073zm.176-2.875-.119.349-.232.408-.195.274-.148.155-.103.04-.033-.002-.006-.026.032-.073.485-.907.155-.249.08-.076.061-.011.026.043zm.357-.932L8.202 9l-.068.08-.189.084-.097.002h-.061l-.021-.028.023-.04.054-.024.202-.112.051-.036.077-.037.048.011zm.511 2.943-.035.01-.045-.003-.03-.03.007-.025.03-.021.045-.003.039.031.001.026zm.053-.17h-.053l-.027-.016v-.039l.012-.026.028-.009h.037l.035.023.003.027zm.096-.264-.035.018-.037.005-.038-.009-.012-.026v-.031l.031-.022.039-.007h.037l.022.019.005.03zm.049-.222-.047.014-.053-.002-.028-.019-.002-.021.009-.031.042-.019.045-.008.039.02.014.036zm.113-.31-.026.035-.024.031-.049.01h-.049l-.042-.021-.004-.033.03-.031.023-.026.033-.012.054-.016h.042l.019.023zm.07-.26-.023.036-.04.007-.042.011-.052-.002-.023-.026.003-.038.018-.026.035-.024.054-.008.049.011.021.029zm.074-.192-.055.022-.042.015h-.052l-.021-.004-.026-.009-.014-.026.007-.033.035-.031.03-.016.033-.014.047-.002.045.016.019.037zm.006-.298-.019.031-.033.027-.049.018-.058.006-.047-.008-.012-.027.007-.022.019-.015.084-.043.04-.009.049.005.019.018zm-.132-.707.016-.011.007-.031.006-.025.014-.018.026-.001.031.009.028.016.003.033-.003.054-.042.036-.053.027-.023-.003-.023-.009-.023-.029-.003-.031.009-.018h.03zm-.03-.224v-.025l.023-.024.036-.013.044-.002.026.008.007.022-.014.024-.023.025-.036.008h-.039zm.002.707.031-.02.037-.009.037-.003.026.002.01.016v.025l-.012.029-.024.028-.062.026-.03-.003-.028-.009-.007-.029.005-.033zm.156-.215-.008.023-.038.026-.053.02-.029-.007-.028-.017-.006-.027.003-.035.021-.021.03-.021.043-.009.037-.001.025.007.008.024zm.015-.738-.005.03-.02.027-.032.011-.029.007-.026.004-.035-.004-.009-.02.009-.028.021-.019.022-.013.038-.026.041.002zm-.055-.256.021.012.003.03-.001.027-.034.03-.031.012-.02-.003-.016-.008v-.029l.002-.029.023-.024.021-.013zm-.04-.145-.008.032-.023.016-.021.013-.028.004-.023-.015-.005-.024.011-.021.021-.028.021-.01.028-.002.022.014zm-.286-.563.051-.003.071-.028.065-.015.054-.004.028.026-.038.058-.039.011-.065.022-.083.047-.08.042-.093.039-.031.003-.026-.008.003-.039-.014-.037v-.066l.03-.075.042-.045.026-.035.028-.034h.042l.03.029L8.816 8zm-.03-.695.019.013-.006.018-.028.033-.039.004-.045-.007-.026-.012-.02-.023.023-.019.033-.014.05-.002zm-.24-.271.087-.009.047.016.037.02.002.031-.032.015-.048.002-.048-.002-.036-.008-.032-.023zm.675 9.062-.042.038-.039.044-.038.08-.012.056-.026.021-.05-.007-.024-.029.037-.239.014-.073.033-.093.024-.027.037-.008h.049l.021.02.037.055.007.103zm-.136-1.377-.307-.302-.175-.22-.154-.25-.122-.309-.051-.213.024-.122.069-.02.072.033.154.508.426.643.282.366zm.186 4.004-.024.066-.081.224-.01.035-.012.022h-.033l-.026-.079-.002-.089.063-.289.136-.184.058-.007.016.052zm.304 1.689-.012.002-.022-.011-.042-.062-.063-.103-.03-.067-.018-.094v-.088l.003-.052.013-.016h.028l.029.012.039.046.028.078.019.104.002.084.001.029.016.041.016.08zm-1.29 3.017-.026.051-.031.047-.051.033-.049.011h-.02l-.022-.018-.007-.037.009-.045.026-.053.071-.071.054-.033.039-.002.019.016.005.037zm.479-.772-.026.037-.033.019-.04.015-.03-.009-.018-.031.004-.032.029-.036.06-.036.043-.008.021.013.005.031zm1.068-1.064-.18.234-.447.429-.051.033-.033-.002-.016-.025.007-.044.582-.614.045-.049.068-.044.024.006.021.026zm.445-.344.03-.01.038.001.018.009.002.02-.016.024-.035.031-.031.035h-.021l-.024-.014-.005-.03.01-.029zm1.287-3.512-.007.058-.018.054-.011.049-.035.021-.033-.009-.018-.032-.011-.109-.073-.102-.007-.083.042-.053.043-.014.042.003.035.031.04.051.011.058zm2.172-1.994-.003.082-.131.467-.168.272-.288.304-.079.02-.042-.02-.007-.056.033-.075.382-.576.1-.265.045-.479-.04-.436-.009-.082.045-.046.029.016.023.071.107.474v.329z\"/>" },
  lambo: { name: "Lamborghini", word: "LAMBO", country: "Italy", flag: "\ud83c\uddee\ud83c\uddf9", tone: "warm", clue: "Black & gold shield with charging bull!", vb: "60 70 392 365", zoom: "145 160 220 200", art: "<path d=\"M256.385 404.001C252.646 404.001 249.498 402.741 244.354 399.186C205.456 370.539 177.07 338.218 157.522 300.341C146.934 279.825 138.844 257.268 133.477 233.296C127.853 208.19 125.002 180.59 125.002 151.259C125.002 144.646 125.906 139.962 127.847 136.519C129.772 133.109 132.841 130.564 137.799 128.269C152.509 122.059 169.796 117.159 189.243 113.674C210.28 109.908 232.87 108 256.385 108C279.897 108 302.485 109.91 323.523 113.675C342.97 117.159 360.258 122.06 374.904 128.242C379.926 130.566 382.994 133.11 384.919 136.52C386.859 139.964 387.763 144.647 387.763 151.26C387.763 180.592 384.912 208.193 379.289 233.297C373.922 257.269 365.832 279.827 355.244 300.342C335.697 338.217 307.311 370.538 268.464 399.152C263.268 402.742 260.119 404.002 256.384 404.002L256.385 404.001Z\" fill=\"#111827\" stroke=\"#eab308\" stroke-width=\"14\"/><path d=\"M341.565 264.185C341.33 264.32 339.873 265.018 339.467 265.175C336.495 266.5 333.829 266.28 330.854 264.533C328.718 263.274 326.736 260.512 325.959 259.541C325.347 258.776 324.608 257.771 323.544 256.823C321.569 255.046 318.896 253.878 314.274 253.96C313.903 253.968 313.535 253.882 313.206 253.71C308.532 251.238 300.486 248.225 292.796 248.614C291.269 248.718 291.052 247.609 290.548 246.366C289.148 242.629 288.129 240.896 287.181 239.546C285.971 237.82 285.441 237.806 284.441 237.526C283.324 237.212 282.115 237.093 281.372 235.801C281.282 235.641 280.917 234.957 281.331 234.475C282.354 233.285 285.184 231.645 280.931 229.245C278.337 227.778 279.491 226.837 279.924 226.617C280.521 226.307 281.548 226.064 282.779 226.311C284.011 226.557 285.445 227.289 286.845 228.931C288.234 230.559 292.919 238.141 295.765 243.902C295.801 243.98 295.865 244.395 296.387 244.443C297.183 244.522 298.542 244.522 298.822 244.548C299.258 244.585 299.266 244.231 299.221 244.088C295.185 230.698 290.545 214.028 282.488 202.432C282.328 202.1 282.466 201.749 282.974 201.802C290.183 202.54 292.274 212.8 296.499 219.538C301.928 228.203 305.109 224.806 305.624 218.963C305.982 214.879 304.907 209.679 302.062 206.763C301.382 205.941 300.184 204.896 299.684 204.28C299.504 204.06 299.479 203.687 299.957 203.567C300.154 203.518 300.434 203.497 300.819 203.511C304.153 203.769 308.779 206.464 310.724 209.466C314.714 215.626 314.42 218.941 313.871 221.121C312.937 224.858 311.191 227.005 313.355 232.911C317.638 244.604 316.518 242.162 314.08 249.517C313.87 250.077 314.214 250.491 314.696 250.45C320.303 249.935 322.016 251.204 323.226 251.854C323.353 251.917 323.458 252.018 323.544 252C323.757 251.925 323.835 251.652 323.872 251.287C324.332 248.132 323.675 246.799 322.954 244.94C322.532 243.85 322.054 242.618 321.905 241.42C321.658 239.881 321.938 239.015 322.401 237.862C323.189 235.898 323.66 234.378 323.021 231.425C321.602 225.19 316.491 214.924 313.229 209.01C312.959 208.499 310.724 204.276 310.372 203.66C310.13 203.238 310.234 202.723 310.41 202.324C310.56 201.992 310.806 201.327 310.806 201.327C311.586 199.341 311.996 197.821 312.232 196.089C312.99 190.497 311.522 186.521 307.479 183.19C303.727 180.103 297.041 178.737 288.141 179.237L286.255 179.345C277.87 179.823 268.369 180.365 261.219 179.775C254.298 179.203 250.255 178.105 248.859 176.425C248.407 175.88 248.231 175.275 248.309 174.525C248.463 173.021 249.373 171.524 250.807 170.419C252.047 169.463 253.514 168.948 254.552 169.112C256.415 169.187 258.457 170.236 260.82 171.449C262.94 172.539 265.341 173.771 268.134 174.574C270.494 175.254 272.834 175.552 275.078 175.466C277.194 175.387 279.281 174.941 281.245 174.148C282.078 173.812 282.679 173.428 282.94 173.2C283.074 173.08 283.123 172.85 282.962 172.629C282.865 172.499 282.742 172.499 282.309 172.499C279.337 172.499 276.69 172.028 275.007 171.636C273.151 171.166 272.991 170.714 273.006 170.542C273.046 170.142 274.028 169.766 275.145 169.713C280.633 169.467 284.833 169.766 287.61 169.959C288.559 170.027 289.305 170.083 289.847 170.09C290.399 170.101 291.127 170.083 291.157 170.08C291.321 170.06 291.37 169.956 291.385 169.91C291.397 169.861 291.396 169.809 291.382 169.76C291.368 169.711 291.342 169.667 291.306 169.631C289.372 168.033 283.089 165.625 275.921 164.356C264.393 162.314 256.669 163.99 252.218 165.756C251.334 166.106 249.052 167.096 247.025 168.668C244.793 170.396 243.545 172.285 243.318 174.275C243.019 176.937 244.949 180.375 255.862 181.641C267.421 182.981 278.214 182.791 287.737 182.623C288.734 182.604 289.709 182.59 290.664 182.574C296.697 182.484 301.804 183.937 303.996 186.379C306.516 189.194 306.666 192.957 306.031 195.328C305.844 196.011 305.471 197.038 305.023 197.691C304.328 198.628 303.57 198.911 302.174 198.546C297.713 197.366 289.761 194.746 285.904 193.446C282.469 192.285 279.759 191.37 277.459 190.806C270.631 189.13 268.499 190.239 263.915 193.136C262.81 193.834 261.686 194.6 260.387 195.488C258.505 196.768 256.37 198.221 253.532 199.99C251.822 201.058 249.579 202.294 247.204 203.6C244.789 204.93 242.295 206.304 239.846 207.767C232.002 212.374 230.752 218.549 229.303 225.698C228.273 230.772 227.108 236.521 223.233 242.341C222.807 242.98 219.451 247.057 218.734 248.211C216.08 252.478 214.657 256.159 215.217 262.348C215.639 266.978 214.057 271.006 212.525 274.904C211.32 277.969 210.181 280.866 209.995 283.964C209.852 285.884 209.92 287.675 209.987 289.408C210.099 292.286 210.144 295.15 209.263 297.632C208.59 299.54 206.881 301.414 206.22 303.258C205.365 305.629 204.771 309.004 204.771 312.103C204.715 314.713 202.778 316.631 200.724 318.663C198.918 320.45 197.024 322.333 196.334 324.766C196.241 325.091 196.181 325.337 196.061 325.532C195.882 325.819 195.617 326.002 195.259 326.256C194.561 326.749 193.724 327.398 192.806 329.243C192.033 330.799 192.257 333.573 192.963 334.921C193.071 335.13 193.377 335.619 193.848 335.675C194.165 335.712 194.482 335.541 194.8 335.175C194.8 335.175 196.804 332.856 197.585 332.158C197.69 332.06 197.826 332.002 197.969 331.992C198.113 331.983 198.255 332.023 198.372 332.106C198.592 332.27 198.642 332.546 198.507 332.846C198.425 333.016 197.219 335.171 196.513 336.982L196.494 337.026C196.401 337.284 196.282 337.606 196.454 337.87C196.618 338.128 197.01 338.27 197.689 338.315C197.988 338.325 198.275 338.333 198.555 338.333C202.27 338.333 204.222 337.343 205.227 336.478C205.619 336.056 205.697 335.877 205.824 335.574C205.858 335.496 205.899 335.41 205.947 335.298C206.694 333.304 207.19 331.001 207.25 329.284C207.25 328.552 207.456 328.347 207.956 327.846C209.912 325.875 209.912 323.269 209.916 320.749C209.916 318.431 209.92 316.034 211.443 314.145C215.594 309.497 217.756 304.065 219.843 298.812C221.997 293.392 224.222 287.788 228.643 283.113C229.755 281.971 230.845 281.343 231.566 281.459C231.916 281.516 232.196 281.739 232.398 282.135C233.342 283.882 233.058 286.238 232.783 288.512C232.473 291.084 232.178 293.514 233.541 295.105C234.451 296.285 234.698 297.528 234.25 298.704C233.667 300.567 231.894 306.226 227.672 308.731C227.571 308.791 226.458 309.586 226.107 309.923C225.924 310.098 225.794 310.337 225.641 310.609C225.271 311.27 224.808 312.092 223.36 312.521C221.77 312.921 220.272 313.887 219.455 315.041C217.222 318.196 217.319 322.104 217.528 323.224C217.61 323.657 217.756 324.229 218.17 324.796C218.424 325.143 218.719 325.349 219.021 325.393C219.271 325.431 219.521 325.356 219.757 325.177C220.003 324.99 220.294 324.654 220.66 324.229C221.239 323.56 221.956 322.728 222.86 322.063C223.15 321.85 223.434 321.903 223.606 322.019C223.766 322.13 223.838 322.306 223.793 322.47C223.707 322.765 223.438 323.187 223.094 323.728C222.662 324.412 222.12 325.259 221.694 326.263C221.59 326.487 221.575 326.693 221.657 326.875C221.777 327.159 222.083 327.279 222.172 327.309C224.86 328.164 228.877 327.148 231.125 325.035C232.252 323.975 232.801 322.571 232.801 320.742C232.801 320.279 233.021 319.558 233.503 319.08C235.086 317.725 235.739 315.608 236.433 313.368C236.598 312.834 236.77 312.286 236.953 311.741C237.673 309.631 238.618 307.817 240.899 305.82C243.859 303.053 245.199 300.44 246.043 298.83C246.903 297.102 247.093 296.135 247.72 295.123C248.955 293.175 253.126 292.809 254.667 293.716C255.306 294.093 255.451 294.616 255.089 295.269C254.858 295.695 252.655 299.256 251.621 301.687C251.113 302.881 249.963 303.329 249.281 303.729C245.147 306.144 244.393 310.695 244.274 312.559C244.236 313.141 244.3 313.913 244.594 314.347C244.763 314.597 245.002 314.761 245.263 314.802C245.521 314.843 245.786 314.768 246.028 314.582C246.268 314.399 248.504 312.144 248.772 311.905C249.142 311.584 249.467 311.636 249.635 311.782C249.81 311.938 249.881 312.244 249.654 312.584C249.34 313.047 247.798 315.374 247.977 315.884C248.283 316.744 249.165 316.728 250.045 316.736C257.131 316.135 259.64 311.087 259.64 311.087C259.808 310.796 260.025 310.407 259.909 309.359C259.707 307.466 259.259 300.906 263.052 296.822C264.18 295.572 264.841 296.415 265.098 296.975C265.558 297.979 266.238 299.719 266.621 300.589C267.443 302.441 268.003 303.807 268.948 305.637C270.538 308.727 272.931 309.153 275.895 308.784C279.725 308.302 282.365 308.608 284.937 308.862C287.125 309.045 288.335 309.191 289.94 307.723C290.814 306.925 292.494 305.457 293.621 303.863C294.338 302.851 294.558 302.213 294.379 300.645C293.849 292.76 297.948 285.91 305.336 282.325C306.445 281.878 307.677 282.015 308.431 283.027C310.089 285.484 313.945 291.782 313.945 297.125C313.945 297.629 313.748 298.185 313.516 298.827C312.993 300.29 312.344 302.109 313.553 304.587C313.628 306.73 312.833 308.407 312.131 309.885C311.134 311.991 310.343 313.655 313.075 315.291C313.848 315.754 314.849 316.168 316.137 316.561C316.212 316.583 316.287 316.594 316.361 316.594C316.465 316.597 316.568 316.568 316.656 316.512C316.7 316.485 316.738 316.449 316.766 316.406C316.795 316.362 316.813 316.313 316.82 316.262C316.899 315.642 316.97 313.499 317.085 312.992C317.134 312.79 317.235 312.547 317.47 312.532C317.686 312.521 317.903 312.696 317.962 312.868C318.179 313.383 318.735 315.481 318.888 315.814C319.019 316.101 319.176 316.295 319.385 316.359C320.482 316.676 321.975 314.791 322.535 313.82C323.503 311.823 323.107 308.855 321.531 306.268C321.3 305.771 321.266 305.569 321.266 305.118C321.849 302.766 321.423 301.571 320.976 300.309C320.718 299.581 320.456 298.827 320.336 297.793C319.915 294.086 322.181 282.348 322.398 281.143C322.782 278.958 323.103 277.401 323.241 275.8C323.376 274.247 322.737 272.428 321.658 271.275C320.669 270.218 319.478 269.251 318.325 268.315C317.309 267.489 316.346 266.709 315.562 265.903C314.292 264.603 313.886 262.703 313.897 262.165C313.901 262.02 313.93 261.93 313.979 261.882C314.02 261.848 314.083 261.833 314.177 261.841C315.927 261.964 317.327 263.125 319.101 264.592C320.688 265.906 322.487 267.4 325.007 268.516C329.987 270.722 334.714 270.398 339.459 267.519C341.479 266.086 342.102 264.857 342.203 264.689C342.33 264.473 342.143 263.853 341.565 264.185ZM231.237 244.492C231.528 242.196 233.223 239.747 233.966 236.88C235.026 233.643 235.318 227.983 235.896 223.5C236.184 221.263 237.035 220.319 238.651 220.117C239.715 220.024 240.828 220.949 241.403 224.107C243.385 237.04 247.272 238.832 249.527 242.256C249.567 242.319 249.605 242.383 249.642 242.45C250.221 243.521 250.404 244.522 249.497 245.25C248.967 245.672 247.197 246.31 244.192 244.496C240.582 242.319 240.036 239.975 234.052 244.765C234.052 244.765 233.252 245.385 232.484 245.555C231.834 245.702 231.118 245.448 231.237 244.492ZM262.563 291.935C262.351 292.07 262.108 291.98 261.757 291.756C259.379 290.236 252.793 289.038 247.231 291.263C241.511 293.559 236.269 296.796 235.919 291.136C235.851 286.123 236.919 283.938 235.176 280.956C235.176 280.956 235.101 280.855 235.023 280.731C234.873 280.493 235.056 280.441 235.113 280.437C243.15 279.809 245.293 277.297 245.793 276.42C245.905 276.225 245.76 276.02 245.554 275.998C243.71 275.792 234.507 275.516 230.804 276.05C224.297 276.99 219.921 286.794 219.077 287.724C218.099 288.796 216.867 287.974 216.867 287C216.867 285.365 217.834 277.42 218.477 274.669C219.492 270.312 220.892 267.071 225.14 266.418C228.12 265.958 235.433 265.186 234.93 263.208C234.511 261.572 234.302 260.291 234.298 259.568C234.295 258.6 234.788 258.406 235.769 258.626C236.489 258.783 237.46 259.216 238.704 259.507C247.903 261.673 252.614 259.947 258.094 257.514C258.251 257.443 260.29 256.524 260.414 256.457C261.402 255.909 262.642 256.902 262.094 258.077C261.802 258.697 261.41 258.989 260.566 259.799C258.756 261.542 252.002 267.079 256.071 276.439C259.241 283.733 260.163 285.622 262.414 290.602C262.78 291.405 262.831 291.771 262.563 291.935ZM279.662 304.565C279.214 305.26 278.524 305.756 277.179 305.756C275.529 305.756 274.357 305.26 273.659 304.513C272.218 302.983 272.039 300.88 272.393 299.506C272.613 298.636 273.136 298.062 273.7 297.897C273.946 297.815 274.077 297.834 274.2 297.994C274.447 298.394 275.343 299.809 275.548 300.1C275.787 300.444 276.224 300.75 276.582 300.892C277.254 301.16 278.109 301.392 278.565 301.597C279.95 302.198 280.271 303.62 279.662 304.565ZM306.184 278.76C306.008 279.044 305.851 279.089 305.62 279.193C297.287 282.348 290.664 290.853 291.866 301.075C291.889 301.608 291.721 302.355 291.221 302.859C291.221 302.859 289.47 304.632 288.368 305.39C287.995 305.648 287.569 305.86 286.588 305.797C285.351 305.719 284.113 305.641 282.876 305.562C282.294 305.465 282.544 304.957 282.586 304.849C282.626 304.741 282.668 304.617 282.701 304.475C283.015 302.941 282.791 300.795 280.637 299.988C280.327 299.816 280.521 299.533 280.558 299.439C281.48 297.159 282.638 294.339 283.568 290.386C284.131 287.996 283.784 286.556 282.948 284.834C282.758 284.455 282.521 284.101 282.242 283.782L280.932 282.046C280.566 281.62 280.662 281.172 281.189 280.986L283.037 280.515C283.485 280.355 283.444 279.671 283.011 279.559L282.055 279.257C281.152 278.883 280.603 278.163 280.2 277.607C280.093 277.454 279.995 277.296 279.905 277.133C279.702 276.766 279.556 276.371 279.472 275.96L279.36 275.423C279.348 275.146 278.915 275.143 278.729 275.333C277.269 276.796 276.817 279.044 277.889 280.829C279.389 283.329 279.326 283.083 280.663 284.976C281.107 285.603 281.368 286.111 281.513 286.727C281.715 287.582 281.659 289.744 281.088 291.289L279.572 295.893C278.654 297.953 277.635 297.457 277.056 297.073C276.31 296.576 275.611 295.288 275.234 293.925C275.234 293.925 274.193 290.08 274.23 284.969C274.16 284.353 273.737 283.345 272.397 284.226L268.832 287.186C268.328 287.456 267.454 287.306 267.63 286.148C267.63 286.148 270.194 274.713 272.953 268.27C275.029 263.017 272.722 260.056 269.97 256.8C265.475 251.07 264.471 243.357 274.932 247.58C277.743 248.864 278.748 247.202 282.212 246.9C284.698 246.683 285.516 247.691 285.725 248.117C285.915 248.497 285.983 248.92 286.005 249.14C286.013 249.233 285.983 249.297 285.878 249.297C280.009 249.633 273.013 254.505 278.419 262.151C283.724 269.644 298.333 272.16 304.859 265.018C304.944 264.921 304.967 264.708 304.836 264.6C304.79 264.561 304.735 264.536 304.675 264.527C304.616 264.517 304.556 264.524 304.5 264.547C303.074 265.089 301.76 265.496 300.442 265.712C297.324 266.227 290.724 265.85 287.602 262.289C285.815 260.254 285.863 257.899 288.883 257.54C290.563 257.406 291.385 257.715 292.113 257.73C293.998 257.704 294.383 255.819 293.994 254.968C293.674 254.154 292.923 253.165 291.866 252.31C290.892 251.615 291.418 250.89 292.053 250.91C298.097 251.253 303.873 252.298 306.049 259.552C306.135 259.825 306.281 260.739 306.512 261.082C306.979 261.777 307.792 262.296 308.689 263.08C310.884 264.992 312.851 268.4 306.184 278.76ZM314.031 274.276C315.091 272.056 316.533 273.545 317.22 275.979C318.093 279.074 318.22 284.054 317.85 286.619C317.372 289.972 315.797 289.299 314.953 288.109C313.624 286.227 312.183 283.722 311.183 282.005C311.149 281.952 311.123 281.9 311.093 281.845C310.63 280.877 310.559 280.112 311.048 279.395C311.548 278.622 313.546 275.295 314.031 274.276ZM256.385 109.998C279.785 109.998 302.256 111.898 323.171 115.643C342.468 119.1 359.611 123.957 374.127 130.083C378.681 132.193 381.474 134.485 383.177 137.502C384.942 140.634 385.764 145.006 385.764 151.259C385.764 180.435 382.93 207.89 377.337 232.859C372.007 256.666 363.972 279.066 353.467 299.424C334.064 337.019 305.87 369.114 267.279 397.54C262.511 400.833 259.655 402.002 256.385 402.002C253.111 402.002 250.255 400.832 245.491 397.54C206.896 369.115 178.701 337.02 159.299 299.424C148.794 279.066 140.759 256.666 135.429 232.859C129.836 207.89 127.002 180.435 127.002 151.259C127.002 145.006 127.823 140.634 129.589 137.502C131.292 134.485 134.084 132.193 138.639 130.084C153.154 123.957 170.298 119.1 189.595 115.644C210.51 111.899 232.98 109.998 256.385 109.998ZM256.385 106C207.115 106 165.459 114.411 137.019 126.425C126.606 131.234 123 137.64 123 151.26C123 272.22 170.264 347.123 243.165 400.797C248.373 404.399 251.975 406.001 256.385 406.001C260.79 406.001 264.393 404.399 269.601 400.797C342.498 347.123 389.766 272.221 389.766 151.26C389.766 137.641 386.159 131.235 375.747 126.426C347.307 114.411 305.65 106 256.385 106Z\" fill=\"#facc15\"/>" },
  porsche: { name: "Porsche", word: "PORSCHE", country: "Germany", flag: "\ud83c\udde9\ud83c\uddea", tone: "warm", clue: "Gold shield with red-black bars & antlers!", vb: "20 4 152 185", zoom: "54 46 84 96", art: "<path fill=\"#edc95e\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-miterlimit=\"2.613\" stroke-width=\".989\" d=\"M137.486 161.109c-10.898 9.93-20.281 15.281-40.045 25.65-18.399-8.367-30.407-16.615-40.821-24.742-14.391-11.203-24.729-29.396-25.625-40.553l-7.18-106.199c48.639-12.643 100.374-12.355 145.126.85l-7.285 105.122c-.927 9.519-9.443 28.031-24.17 39.872z\" clip-rule=\"evenodd\"/><path fill=\"#edc95e\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-miterlimit=\"2.613\" stroke-width=\".989\" d=\"m153.322 117.756 6.574-93.874c-38.514-12.266-84.648-12.447-127.154-1.289l6.71 95.102c.698 9.883 7.818 24.998 21.466 36.58 8.213 6.975 24.304 18.68 36.189 23.166 13.693-6.928 26.143-15.541 36.01-24.043 12.237-11.144 19.463-25.002 20.205-35.642z\" clip-rule=\"evenodd\"/><path fill=\"#edc95e\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-miterlimit=\"2.613\" stroke-width=\".989\" d=\"M131.539 150.92c-9.459 8.156-22.195 17.297-34.432 23.135-10.929-3.381-27.082-15.844-34.854-22.545-13.556-11.703-19.067-23.953-19.901-35.535l-6.59-90.78c40.472-10.628 84.647-10.628 121.354 1.062l-6.512 89.568c-.94 11.913-6.481 23.3-19.065 35.095z\" clip-rule=\"evenodd\"/><path fill=\"none\" stroke=\"#000\" stroke-miterlimit=\"2.613\" stroke-width=\".989\" d=\"m38.788 26.958 1.305 15.646m0 0c38.635-9.656 79.106-8.687 112.702 1.472m0 0 1.441-15.919m0 0c-34.809-10.672-77.071-11.249-115.448-1.198\"/><path fill=\"none\" stroke=\"#000\" stroke-miterlimit=\"2.613\" stroke-width=\".989\" d=\"M73.642 82.553v-9.202l.01-3.88.005-1.88 21.814-.016-.014-29.805m0 0c-16.973 0-35.568 1.606-55.289 7.111m0 0 4.068 55.986h29.405V82.553\"/><path fill-rule=\"evenodd\" d=\"M73.611 72.456c0-.197-2.414-.38-3.614-.229-3.188.379-11.158 2.881-14.528 5.201-.075.197-.061 1.303-.288 1.819-.197.469-.698.955-1.184 1.167-.866.378-1.868-.773-2.308-.606-.456.166-1.427.561-2.475-.182-.47-.333-.712-1.273-.546-1.971.152-.501.577-.895.912-1.213.304-.303.09-1.47 1.183-2.168.759-.484 1.807-.089 2.612.334.182-.061.304-.136.44-.257.105-.32.273-1.29.425-2.048.183-.819.244-1.35.486-2.107.607-1.834 2.064-4.472 3.583-5.852 1.199-1.061 3.066-1.91 4.447-1.819-.137.211-1.852 1.743-2.354 2.426-1.184 1.575-2.276 4.001-2.792 6.063-.183.697-.183.956-.061 1.41 1.123-.501 2.58-.985 3.431-1.259.334-.742.516-1.592.805-2.273.455-1.062.745-1.517 1.214-2.259 1.351-2.092 4.205-4.154 6.315-4.108-.699.606-2.156 2.122-2.732 3.031-.47.758-.911 1.577-1.245 2.426-.288.758-.379 1.319-.455 1.94 1.093-.317 2.171-.545 2.869-.591.471-.258.622-.758.881-1.228.804-1.501 2.382-3.184 3.385-3.729.804-.44 1.988-.865 2.838-.591-.911.682-1.867 1.772-2.292 2.425-.44.697-1.154 2.047-1.124 2.684.745.06 1.714.021 2.14-.085zl.01-3.881z\" clip-rule=\"evenodd\"/><path fill-rule=\"evenodd\" d=\"M63.944 47.901c1.154-1.606 4.189-4.031 6.528-3.895-1.275 1.106-2.399 2.334-3.188 3.638-1.033 1.682-1.868 3.791-2.049 5.412.773-.288 2.595-.803 3.643-1.031.926-2.016 2.141-4.245 3.644-5.443 1.077-.864 2.625-1.607 4.068-1.44-.334.47-.881.834-1.291 1.214-.745.651-1.26 1.531-1.67 2.425-.304.667-.82 2.668-.835 2.76 1.047-.015 2.9.105 3.294.227 1.23-1.607 3.917-3.941 7.136-3.411-1.397.758-3.947 2.971-3.795 4.184 2.094 1.35 5.221 4.184 5.358 6.806-1.427-1.485-3.78-2.956-4.964-3.365-2.839-1.001-6.224-1.137-9.048-.622-5.89 1.107-11.097 3.654-16.091 6.641-.121.804-.562 2.016-.926 2.425s-.911.804-1.502.896c-.744.12-1.503-.182-2.141-.516-.41-.228-1.488.061-2.17-.305-.471-.242-1.2-.924-1.002-2 .167-.955 1.123-1.531 1.259-2.441.198-1.333 1.168-1.911 1.67-2 .546-.107 1.108.076 1.609.302.212.106.439.289.638.35.197-.061.485-.304.653-.379.045-.153.546-2.926.819-4.139s.744-2.245 1.139-3.38c1.184-3.365 4.843-6.762 7.773-6.58-.152.213-1.094.895-2.399 2.41-2.11 2.472-2.642 5.095-3.431 9.597 1.624-.758 3.036-1.303 4.508-1.835.35-1.394.82-2.759 1.397-4.078.38-.849.835-1.684 1.366-2.427\" clip-rule=\"evenodd\"/><path fill=\"#ca3132\" fill-rule=\"evenodd\" d=\"m152.418 51.629-54.256.047.045 15.948 52.996-.03z\" clip-rule=\"evenodd\"/><path fill-rule=\"evenodd\" d=\"M110.631 122.969c-.379 1.529-.562 4.107-.531 4.17.926-.381 1.791-.715 2.551-.941.059-.092 1.139-2.441 1.625-3.078 1.137-1.758 2.67-3.26 4.537-4.26 1.17-.592 2.596-1.137 3.857-.666-1.656.787-2.945 2.213-3.721 3.031-.713.758-1.549 1.879-1.928 3.031-.061.197-.121.607-.121.607.773-.242 3.248-.607 4.281-.744.121-.016.439-.697.682-1.031.305-.408.486-.666.973-1.211 1.246-1.35 3.355-2.791 5.404-2.473-1.123.713-2.354 1.85-3.34 3.639-.137.273-.318.652-.242.818.303.062 1.807.031 2.717.139 1.047-.652 2.156-1.23 3.355-1.486 1.35-.305 3.111-.061 3.811.574-.82-.045-1.596.107-2.338.395-.426.168-1.275.562-1.596 1.107.807.227 2.127 1.092 2.961 1.789.576.484 1.275 1.182 1.715 1.82 1.109 1.5 1.336 4.197.744 5.002-.166-.471-.35-.939-.605-1.381-.533-.893-1.369-1.863-2.082-2.395-3.445-2.621-8.41-2.758-12.461-1.941-3.479.715-9.748 2.018-13.846 4.928.105.518-.215 1.379-.684 1.715-.623.453-1.504-.168-1.959.076-.621.318-1.396.119-1.715-.016-.547-.229-.91-.789-.957-1.441-.045-.516.455-1.137.562-1.697.047-.229-.197-1.35.76-1.926.182-.105.729-.303 1.107-.242.379.076.684.318 1.062.379a7.5 7.5 0 0 0 1.473-.713c.305-1.168.531-2.518.684-3.715z\" clip-rule=\"evenodd\"/><path fill=\"none\" stroke=\"#000\" stroke-miterlimit=\"2.613\" stroke-width=\".989\" d=\"M107.367 124.832c-2.719 1.35-6.271 2.26-9.291 2.381m0 0 .016 43.615m0 0c12.676-6.426 26.58-16.947 32.502-22.723 9.578-9.326 16.031-18.771 17.016-32.385m-.001.001.896-12.4-28.797-.031m.001-.001c0 7.035-2.338 14.32-9.09 19.645m0 0-3.252 1.898\"/><path fill-rule=\"evenodd\" d=\"M111.154 139.105c.457-.697 1.004-1.715 1.275-2.154.957-1.531 2.338-2.668 3.281-3.107 1.289-.621 3.369-.986 4.295-.531-1.018.244-1.791.713-2.506 1.213-.729.5-2.156 1.805-2.52 2.35-.408.607-.684 1.152-.789 1.439 1.152-.256 2.535-.469 3.248-.469.518-.652 1.883-2.213 2.9-2.941.82-.576 2.566-1.152 3.658-.682-1.047.334-2.898 1.789-3.582 2.834-.152.244-.289.502-.318.637.561.047 1.623.152 2.201.229.059 0 1.639-.971 2.352-1.168.928-.258 2.445-.59 3.4.426-.697.014-1.352.074-1.867.303-.742.334-1.062.576-1.396 1.045 1.457.773 2.977 1.578 3.873 3.004.316.5.803 1.682.529 2.455-.455-.576-1.078-1.137-1.578-1.426-.713-.41-1.23-.803-2.096-1.137-2.717-1.016-6.27-1.289-9.109-.91-3.672.471-8.182 2.291-10.488 3.867.152.711-.197 1.545-.607 1.742-.865.439-1.699-.303-1.852-.258-.229.076-.928.318-1.428.107-.5-.197-.818-1.078-.621-1.639.15-.424.758-1.031.758-1.031-.092-.924.516-1.484 1.352-1.592.471-.045.805.32 1.184.395.35-.166.592-.287.775-.379.213-.758.531-1.531.742-2.168.35-1.076.867-2.031 1.52-3.031.939-1.441 2.611-2.805 4.6-2.836-.607.471-.957.729-1.336 1.199-.652.818-1.154 1.561-1.609 2.439-.41.773-.789 1.926-.852 2.941.73-.347 1.853-.863 2.611-1.166m-.293 8.2c.516-.211 1.062-.363 1.609-.303-1.275.818-2.445 2.016-2.764 3.439-.029.154-.029.455.107.547.363-.092 1.289-.289 1.533-.408.152-.318.531-.818.789-1.152.91-1.213 2.217-2.426 4.021-1.971-1.182.529-1.865 1.273-2.383 2.213-.09.168-.152.484-.031.484.305 0 1.459-.045 1.625-.045.531-.471 2.08-1.365 3.143-1.031a5.5 5.5 0 0 0-1.441.986c-.105.121-.244.273-.273.455.941.469 1.775 1 2.551 1.668.41.348 1.002 1 1.365 2.121-.91-.787-3.887-2.197-5.51-2.273-1.062-.045-2.383.152-3.051.303-2.566.576-5.209 1.729-7.469 3.018.014.439-.061.971-.562 1.379-.334.273-1.062.41-1.336.016-.15-.213-1.139.014-1.352-.258 0 0-.258-.395-.289-.865-.029-.5.305-.803.578-1.061.076-.09.061-.939.697-1.229.395-.182.791-.119 1.125.092.137-.076.242-.152.332-.211.076-.986.26-1.896.623-2.881.502-1.396 2.141-3.094 3.553-3.033-.955 1.031-1.73 2.457-1.988 3.639-.076.379-.105 1.121-.105 1.471a7 7 0 0 1 1.061-.531c.152-.363.592-1.273.82-1.684.579-1.061 1.868-2.425 3.022-2.895\" clip-rule=\"evenodd\"/><path fill=\"#ca3132\" fill-rule=\"evenodd\" d=\"M45.688 117.326c.182 5.275 2.338 11.643 5.298 16.055h44.161l-.091-6.156c-5.678 0-14.346-3.744-17.777-9.867z\" clip-rule=\"evenodd\"/><path fill=\"none\" stroke=\"#000\" stroke-miterlimit=\"2.613\" stroke-width=\".989\" d=\"M76.046 103.566c0 28.047 41.079 28.047 41.079.289m0 0 .016-33.747-41.094-.015v33.472\"/><path fill-rule=\"evenodd\" d=\"M89.28 90.126c.486-.531.912-1.229 1.002-1.82.075-.485-1.29-.454-1.792-.151-.273.167-.532.5-.744.804-.152.227-.698.409-.971.151-.289-.273.228-.743.213-1.031 0-.484-.927.243-1.352.046-.288-.137-.304-.575-.106-.833.106-.138.41-.076.547-.228s.137-.378.183-.576c.061-.228.303-.333.455-.5.577-.561 1.67-1.516 1.882-1.501.5.046 1.214.303 1.654.075.091-.044.258-.195.106-.287l-1.184-.773a.83.83 0 0 1 .272-.652c.547-.485 1.397-.152 2.111-.258.5-.076.972-.273 1.335-.622.091.364-.137.728-.137 1.107.456.425.927.788 1.367 1.198 1.305 1.304 1.867 3.198 1.958 4.866.076.773.076 1.562.076 2.851.213-.545.349-1.35.395-2.047.197-2.062-.122-3.896-1.29-5.458a12.3 12.3 0 0 0-1.61-1.818c.061-.606.578-1.638 1.063-1.259.319.243-.151.606.183.819.365.228.896.197 1.123.151.532-.136 1.048-.272 1.532-.317.229-.016.607-.122.684.106.062.151-.105.257-.273.318-.197.061-.5.016-.668.183-.137.136-.273.287-.227.484.059.228.303.349.545.273a12 12 0 0 1 2.809-.425c.502 0 .395.364.152.501-.166.09-.426.167-.592.182-.896.106-1.564.167-1.457.683.076.348.637.014.758.271.137.273-.242.425-.211.607.09.575 1.199.455 1.715.333.379-.091.986-.394 1.17-.151.166.211.029.545-.184.606-.547.152-1.488.424-1.746.728-.242.288.047.879.334.909.652.076 1.367.076 1.883.228.197.06.365.197.365.409 0 .228-.229.304-.41.364-.35.106-.941.106-1.262.242-.105.046-.318.122-.287.243.09.228.547.167.926.212.213.016.623.182.623.409 0 .243-.213.318-.594.289-.592-.046-1.137.029-1.395.136-.078.03-.531.09-.518.304.031.256.518.09.637.348.107.242-.227.379-.256.682 0 .122.059.182.182.228.395.167.85.151 1.244.076.41-.076.562.47.457.531-.533.288-1.717-.015-1.99.151-.379.243.637.789.607.911-.031.136-.152.272-.244.303-.514.197-1.182-.182-1.562.03-.318.197-.182.697-.379.956-.244.318-.791.182-1.033.364-.318.227-.334.772.016 1.106.273.258.531.439.881.605 1.58.789 3.219 1.578 4.752 1.471.789-.045 2.078-.09 2.793.092.926.227 1.865.939 2.354 1.242.393.242 1.031.305 1.533.123.363-.123.605-.547.531-.91-.229-1.213-2.232-1.592-2.264-2.805-.029-1.394-.15-2.152-.607-3.033-.166-.333-.197-1.106.199-1.212.318-.076.424.365.682.258 1.17-.456 1.215-2.305 2.43-2.654.713-.197 3.111-.228 2.914-.531-.5-.712-.273-1.531 0-1.91.182-.242.684-.486.881-.242.273.317-.41.696-.363 1.167.045.439.682 1.288.197 1.743-.289.272-2.461.364-3.098 1.334-.395.591-.439 1.062.031 1.016.379-.045.697-.5 1.045-.758.623-.454 1.125-.637 1.475-.304.182.167-.061.486-.395.576-.273.091-.941.805-.76.985.273.288 1.791-1.03 2.172-.757.197.151-.746 1.122-.578 1.38.197.318.836-.182 1.033.061.287.364-.502 1.076-.957 1.394-.348.228-.213 1.076-.713 1.334-.562.273-.82.757-.76.833.061.121.197.211.41.076.621-.395 1.396-.864 1.715-.742.182.076-.074.939-.303 1.348s.926.184.758.531a1.7 1.7 0 0 0-.121 1.016c.092.471-1.244.576-1.365.895-.137.365.135.455.273.471.805.121.697.863.379 1.182-.424.426-1.154.592-1.791.486-.547-.092-1.777-.32-2.504-.865-.229-.166-.562-.045-.609.182-.045.258.229.729.35 1.123.168.59.076 1.334-.121 1.91-.424 1.197-1.564 2.197-1.883 3.637-.076.381.031.85.184 1.215.332.787.818 1.531 1.365 2.197.076.213.182.455.092.652-.121.303-1.064.955-1.336 1.213-.865.803-1.609 1.85-1.777 2.986-.061.408-.939.818-1.533.986-.439.119-.895.242-1.26.529-.045.334.152.623.197.955.076.576-.652.865-1.215 1.047a2.5 2.5 0 0 1-.834.166c-.105 0-.137-.182-.121-.271.166-.789.318-1.426.621-2.076.123-.244.32-.441.518-.607l2.17-1.82 1.701-2.441c.15-.227.211-.424.211-.59 0-.471-.197-.91-.531-1.213-.424-.379-1.047-.439-1.518-.684-.607-.301-1.488-1.152-1.609-1.213-.334-.166-.531.439-.576.789-.076.531.09 1.031.076 1.561 0 .244-.031.381-.152.531-1.426.818-3.203 1.121-4.25 2.426-.184.227-.348.471-.592.637-.594.41-1.579-.061-2.02.576-.197.289.031.668-.045.986-.046.182-.395.424-.667.561a3.4 3.4 0 0 1-1.154.287c-.44-.211-.167-.832-.016-1.273.152-.455.365-.908.714-1.213.517-.453 1.168-1.029 1.58-1.229.348-.166.88-.166 1.304-.332a4.6 4.6 0 0 0 1.26-.607c.623-.393 1.199-.879 1.549-1.547.395-.756.35-1.771-.152-2.424-.455-.592-.986-1.168-1.289-1.836-.168-.363-.047-.863.213-1.197-.016-.014-.197-.137-.305-.105-2.17.092-4.371-.15-6.39-.955-.532-.213-1.078-.895-1.458-.939-.349-.047-.562.393-.911.484-.562.152-1.291.061-1.943 0-.759-.076-2.338-.41-3.477-.773-.182.031-.379.061-.546.168-.243.166-.288.529-.304.834-.03.408.091.787.045 1.211-.014.213-.135.441-.075.639.061.242.303.348.47.5.273.258.319.787.319 1.211 0 .471-.167 1.092.228 1.412.243.197.577-.062.881 0 .334.059.439.469.455.787.016.363-.288 1.137-.486 1.334-.137.137-.365.031-.531-.045-.439-.197-.85-.516-1.092-.939-.106-.184-.106-.41-.213-.605-.167-.334-.471-.531-.774-.76-.364-.273-.44-.771-.501-1.213-.045-.408.031-.805.061-1.213a7.7 7.7 0 0 0-.152-2.426c-.137-.605-.47-1.213-.319-1.818.076-.289.273-.561.547-.682 1.472-.076 2.93-.32 4.326-.76l-.91-.895c-.229 0-.41.229-.638.229-.243 0-.577-.348-.667-.471-.471-.697-.774-1.5-.987-2.318-.198-.318-.44-.639-.805-.789a1.8 1.8 0 0 0-.804-.152c-.76.334-1.458.986-1.519 1.82-.015.213.106.395.076.605-.045.365-.319.607-.577.865s-.501.516-.607.879c-.091.303.016.621.151.91.092.197.198.393.122.605-.183.5-1.381 1.016-1.73 1.016-.121 0-.228-.166-.273-.303-.137-.455-.106-.939-.015-1.396.319-.348.562-.756.698-1.211.182-.605.091-1.258.38-1.82.758-1.287 2.701-3.864 3.082-4.244.167-.167.576-.258.744-.152.82.531 1.306 1.183 2.094 1.592.426.212.957.531 1.337.227.379-.303.44-2.334.683-2.85.437-.898 1.667-2.081 2.516-3.036m15.111-12.628-.334 1.273h-1.215l1.58-5.974h1.381l1.517 5.929h-1.213l-.304-1.228zm-3.19-2.984c.016-.394-.105-.909-.424-1.031-.336-.121-.684-.016-.834.212-.26.425-.26 1.001-.244 1.879 0 .531.016 1.275.121 1.623.258.804.941.85 1.275.349.168-.242.168-.712.152-1.136h-.699v-.88h1.807v3.214h-.865v-.44c-.016.031-.395.318-.578.41-.303.136-.879.136-1.35-.062-.395-.166-.773-.696-.941-1.378-.166-.714-.092-1.639-.092-2.427.016-.833.455-1.759 1.062-2.107.426-.243 1.215-.243 1.717-.061.607.213 1.076 1.092.986 1.834zm-20.336-1.626c.486.303.744.864.654 1.517h-.958c0-.606-.258-.896-.773-.91-.319-.016-.714.349-.714.622-.016.802.699.97 1.184 1.121.364.107.804.334 1.017.652.395.575.44 1.183.122 1.971-.151.378-.729.833-1.214.939-.547.122-1.215.061-1.761-.349-.44-.334-.638-.986-.547-1.577h1.078c0 .289.045.5.167.683.091.122.258.318.547.334a.78.78 0 0 0 .834-.864c-.061-.925-1.609-.986-2.141-1.578-.638-.727-.439-1.895.077-2.365.713-.665 1.685-.665 2.428-.196m30.653 3.953c.014.228.031 1.031.061 1.547.016.151.166.348.166.363h-1.139c-.15 0-.166-.273-.182-.5-.029-.606.031-2.047-.561-2.047h-.73v2.532h-1.139v-5.913h2.051c1.031 0 1.549.592 1.549 1.395 0 .531-.016 1.152-.623 1.41.318.304.5.759.547 1.213\" clip-rule=\"evenodd\"/><path fill=\"none\" stroke=\"#000\" stroke-miterlimit=\"2.613\" stroke-width=\".989\" d=\"M91.181 81.518c.334-.287.804-.683 1.351-1.03.486-.319-.061.409-.091.712-.092.818-.714.909-1.397.758-.121-.03-.075-.258.137-.44\"/><path fill=\"#ca3132\" fill-rule=\"evenodd\" d=\"m119.729 100.631 28.996-.016 1.289-16.008-30.285.015zM95.275 150.49l-29.906-.061c6.163 5.533 20.433 15.889 29.815 20.088z\" clip-rule=\"evenodd\"/><path fill-rule=\"evenodd\" d=\"M73.642 87.358v2.563c-1.184-.879-6.68-1.516-10.065-.197-.819.317-3.491 1.47-4.706 2.425l-3.415 2.699c-.335.271-.364.864-.364 1.319 0 1-1.169 1.758-1.822 1.545-.531-.182-1.26-.287-1.928-.137-.714.152-1.351-.742-1.412-1.258-.091-.636.411-1.469.44-1.743.03-.258-.137-1.273.804-1.895.425-.273 1.018-.258 1.442-.03a.55.55 0 0 0 .41.06c.152-.06.562-.424.668-.515.046-.605-.045-1.561.016-2.091.136-1.032.197-1.622.516-2.624.273-.864.866-2.122 1.305-2.834.79-1.289 2.354-2.532 3.522-2.426-.456.606-.607.925-.941 1.547-.622 1.137-1.199 3.017-1.472 4.289-.183.819-.274 1.456-.229 2.32.896-.667 1.837-1.212 2.459-1.562a16.3 16.3 0 0 1 1.518-4.32c.759-1.44 2.808-3.002 4.144-2.881-1.26 1.365-2.155 3.26-2.489 4.473-.137.484-.304 1.045-.228 1.349.5-.272 1.534-.545 2.034-.591.334-.834.789-1.835 1.169-2.425 1.184-1.82 3.051-2.927 4.115-2.881-.835 1.121-1.55 2.138-2.065 3.638-.153.439-.228.91-.228 1.137.652-.107 1.669-.107 2.08-.107 1.106-.993.997-1.265 2.217-2.197.759-.592 2.17-1.396 2.504-1.457v1.792c-.578.517-1.746 1.627-1.975 2.204.503.184 1.505.493 1.976.811\" clip-rule=\"evenodd\"/><path fill-rule=\"evenodd\" d=\"m151.043 69.183-31.205.013v13.816l30.248.037.92-13.32zm1.436-19.076.277-4.504c-19.582-6.043-37.688-7.854-54.658-7.854l-.008 12.283zm-75.947 65.598c-2.121-3.916-2.958-8.217-2.958-12.428l-28.798.031.896 12.4zM95.167 148.4l.005-12.924-43.096-.047c2.798 4.465 6.391 8.566 10.582 12.646q.173.17.356.346z\" clip-rule=\"evenodd\"/>" },
  honda: { name: "Honda", word: "HONDA", country: "Japan", flag: "\ud83c\uddef\ud83c\uddf5", tone: "cool", clue: "Wide flared silver H in rounded box!", vb: "0 0 512 512", zoom: "120 120 272 272", art: "<path d=\"M337.645 135.491C329.556 171.871 326.225 188.754 319.563 214.91C313.14 240.114 308.143 263.654 299.579 275.068C291.014 286.719 279.356 289.097 271.505 290.048C267.46 290.523 264.367 290.761 255.564 290.761C246.762 290.761 243.669 290.523 239.624 290.048C231.773 289.097 220.115 286.719 211.55 275.068C202.985 263.654 197.989 240.114 191.803 214.91C185.142 188.516 181.811 171.871 173.722 135.491C173.722 135.491 165.633 135.729 162.064 135.967C157.068 136.205 153.261 136.68 149.217 137.156C149.217 137.156 153.975 212.056 156.116 243.919C158.258 277.208 162.302 333.562 165.871 376.124C165.871 376.124 172.77 377.313 184.19 377.788C196.086 378.502 201.558 378.502 201.558 378.502C206.554 359.717 212.502 333.799 219.401 322.624C225.111 313.588 233.676 312.637 238.673 311.924C246.286 310.972 252.947 310.735 255.802 310.735C258.895 310.735 265.319 310.735 272.932 311.924C277.928 312.637 286.493 313.588 292.203 322.624C299.103 333.799 305.289 359.717 310.047 378.502C310.047 378.502 315.281 378.502 327.177 377.788C338.596 377.075 345.496 376.124 345.496 376.124C349.065 333.562 353.109 277.446 355.25 243.919C357.392 212.294 362.15 137.156 362.15 137.156C358.105 136.68 354.061 136.205 349.303 135.967C345.734 135.729 337.645 135.491 337.645 135.491Z\" fill=\"white\"/>\n<path d=\"M432.097 179.718C427.338 132.162 395.458 122.176 367.622 117.42C353.585 115.042 328.604 113.14 312.664 112.427C298.627 111.476 265.795 111 255.802 111C245.81 111 212.978 111.476 198.941 112.427C183.001 113.14 158.02 115.042 143.983 117.42C116.147 122.176 84.2661 132.162 79.5079 179.718C78.0804 192.796 77.8425 209.678 78.0804 227.75C78.5562 257.948 81.1733 278.159 82.6007 292.426C83.5524 302.175 87.5969 331.184 92.831 346.164C99.9685 366.851 106.392 372.795 114.005 378.977C127.804 390.153 150.644 393.72 155.402 394.671C181.097 399.189 232.963 400.14 256.04 400.14C278.88 400.14 330.983 399.427 356.678 394.671C361.436 393.72 384.276 390.391 398.075 378.977C405.688 372.795 412.112 366.851 419.249 346.164C424.483 331.184 428.528 301.937 429.48 292.426C430.907 278.397 433.524 257.948 434 227.75C433.762 209.441 433.286 192.558 432.097 179.718ZM414.491 259.612C411.636 297.657 408.305 320.484 403.547 336.891C399.264 351.395 394.03 360.906 386.417 367.802C373.57 379.453 355.964 381.831 345.496 383.495C323.132 386.824 285.304 388.013 255.802 388.013C226.063 388.013 188.473 386.824 166.109 383.495C155.64 381.831 138.035 379.453 125.187 367.802C117.574 360.906 112.34 351.157 108.058 336.891C103.299 320.484 99.7305 297.657 97.1135 259.612C95.4481 236.785 95.686 199.692 98.3031 179.718C101.872 149.758 116.622 134.778 148.265 129.309C163.016 126.693 183.001 124.791 201.796 123.84C217.022 122.889 241.765 122.413 255.802 122.413C269.601 122.176 294.582 122.889 309.571 123.84C328.366 124.791 348.351 126.693 363.102 129.309C394.744 135.016 409.495 149.996 413.301 179.718C415.919 199.454 416.156 236.548 414.491 259.612Z\" fill=\"white\"/>" },
  hyundai: { name: "Hyundai", word: "HYUNDAI", country: "South Korea", flag: "\ud83c\uddf0\ud83c\uddf7", tone: "cool", clue: "Silver oval with slanted handshake H!", vb: "0 0 512 512", zoom: "128 138 256 236", art: "<path d=\"M255.983 358.916C366.433 358.916 456 313.066 456 256.516C456 199.933 366.433 154.083 255.983 154.083C145.567 154.083 56 199.933 56 256.516C56 313.066 145.567 358.916 255.983 358.916ZM293.65 308.666C290.317 316.4 284.567 332.9 271.383 339.5C267.383 341.483 262.433 342.4 258.05 342.583H256C219.1 342.583 184.733 337.416 155.967 328.683L154.867 328.266C152.2 327.383 150.867 326.15 150.867 324.633C150.867 323.316 151.583 322.3 152.517 321.383L154.333 319.766C161 314.233 180.967 299.766 218.633 285.316C231.85 280.3 248.4 274 265.717 270.316C275.85 268.216 313.533 262.433 293.65 308.666ZM394.667 205.433C395.383 204.2 396.333 203.15 398.05 203.066C398.983 202.966 400.25 203.183 402.183 204.4C425.667 218.85 439.6 236.933 439.6 256.483C439.6 291.783 394.2 322.15 329.267 335.4C325.133 336.233 322.333 336.2 321.417 335.15C320.75 334.516 320.583 333.383 321.417 331.983C321.904 331.116 322.485 330.306 323.15 329.566C358.483 287.9 385.417 226.416 393.067 208.683C393.65 207.45 394.2 206.233 394.667 205.433ZM218.95 204.116C222.283 196.4 228.033 179.883 241.2 173.35C245.2 171.35 250.15 170.383 254.533 170.266C255.55 170.233 256.267 170.266 256.533 170.266C293.483 170.266 327.8 175.366 356.6 184.15C356.817 184.25 357.483 184.483 357.7 184.566C360.367 185.466 361.7 186.683 361.7 188.2C361.7 189.516 361 190.483 360.067 191.416C359.476 191.973 358.865 192.507 358.233 193.016C351.617 198.6 331.6 213.033 293.933 227.483C280.683 232.55 264.167 238.8 246.9 242.466C236.733 244.633 199.067 250.35 218.95 204.116ZM182.667 177.566C186.833 176.766 189.583 176.766 190.6 177.816C191.183 178.483 191.35 179.583 190.567 180.983C190.069 181.827 189.488 182.62 188.833 183.35C153.5 225.066 126.55 286.5 118.867 304.283C118.385 305.391 117.851 306.475 117.267 307.533C116.6 308.75 115.617 309.8 113.933 309.9C113 309.983 111.683 309.716 109.75 308.55C86.2833 294.1 72.3333 276.033 72.3333 256.483C72.3333 221.183 117.733 190.816 182.667 177.566Z\" fill=\"white\"/>" },
  chevy: { name: "Chevrolet", word: "CHEVY", country: "USA", flag: "\ud83c\uddfa\ud83c\uddf8", tone: "warm", clue: "Shiny golden cross-bowtie badge!", vb: "0 0 512 512", zoom: "110 155 292 202", art: "<path d=\"M78.1333 279.103L101.7 233.79H200.575V202.312H311.18V233.924H433.922L410.355 279.236H311.18V310.822H200.575V279.103H78.1333ZM329.863 184H181.782V215.612H70.6323L28 297.495H181.782V329H329.863V297.495H441.368L484 215.692H329.918L329.863 184Z\" fill=\"#eab308\" stroke=\"#f8fafc\" stroke-width=\"10\" stroke-linejoin=\"round\"/>" },
  renault: { name: "Renault", word: "RENAULT", country: "France", flag: "\ud83c\uddeb\ud83c\uddf7", tone: "cool", clue: "Glowing silver geometric diamond!", vb: "0.306 0.394 379.652 500", zoom: "70 100 240 280", art: "<path fill=\"#f8fafc\" fill-rule=\"evenodd\" d=\"m304.375 250.394-133.72 250h-36.628l-133.721-250 133.14-250h37.79l-133.14 250L152.05 464.93l113.953-214.536-66.279-124.997 19.186-35.47zM247.4.394h-38.372l-132.558 250 85.465 160.467 18.604-35.47-66.279-124.997L228.213 35.277l113.953 215.117-133.14 250H247.4l132.558-250z\"/>" },
  mitsubishi: { name: "Mitsubishi", word: "MITSUBISHI", country: "Japan", flag: "\ud83c\uddef\ud83c\uddf5", tone: "warm", clue: "Three bright red diamonds!", vb: "0 0 512 512", zoom: "130 90 252 240", art: "<path d=\"M253.724 107.818L195.908 200.688L311.995 403.271L434 402.816L372.087 302.662H138.092L78 404.182H191.811L313.816 198.867L253.724 107.818Z\" fill=\"#EE1D23\"/>" },
  subaru: { name: "Subaru", word: "SUBARU", country: "Japan", flag: "\ud83c\uddef\ud83c\uddf5", tone: "cool", clue: "Blue oval with 6 glowing silver stars!", vb: "0 0 512 512", zoom: "210 165 215 178", art: "<path d=\"M256.005 152.816C300.556 152.816 348.319 161.861 386.332 185.891C411.018 201.626 434 225.468 434 256.542C434 292.826 402.891 319.21 373.089 334.653C337.628 352.941 295.724 360.183 255.995 360.183C211.454 360.183 163.786 351.243 125.762 327.119C101.076 311.384 78 287.542 78 256.542C78 220.091 109.026 193.8 138.911 178.347C174.477 160.069 216.287 152.816 256.005 152.816ZM255.629 163.841C214.205 163.841 169.56 171.563 133.618 193.133C111.013 206.607 88.6906 227.812 88.6906 255.979C88.6906 289.064 118.953 312.218 146.003 325.515C179.487 341.802 218.641 348.137 255.629 348.137C297.136 348.137 341.791 340.395 377.733 318.825C400.244 305.257 422.661 284.156 422.661 255.989C422.661 222.831 392.483 199.646 365.348 186.464C331.854 170.146 292.7 163.841 255.629 163.841ZM99.287 233.085L167.479 221.498L188.002 177.117L208.442 221.498L276.623 233.085L208.442 244.777L188.002 289.251L167.479 244.777L99.287 233.085ZM249.195 266.9L279.269 261.637L288.255 241.567L297.24 261.637L327.324 266.9L297.24 272.078L288.255 292.159L279.269 272.078L249.195 266.9ZM311.435 213.39L341.509 208.212L350.494 188.058L359.48 208.212L389.554 213.39L359.48 218.663L350.494 238.743L341.498 218.663L311.435 213.39ZM279.269 308.373L309.249 303.194L318.234 283.03L327.314 303.194L357.388 308.373L327.314 313.646L318.234 333.726L309.249 313.646L279.269 308.373ZM186.872 315.626L216.946 310.447L226.026 290.262L235.001 310.447L265.085 315.626L235.001 320.898L226.026 340.979L216.946 320.898L186.872 315.626ZM338.109 266.076L368.089 260.793L377.074 240.723L386.154 260.793L416.228 266.076L386.154 271.255L377.064 291.304L368.078 271.245L338.109 266.076Z\" fill=\"white\"/>" },
  mazda: { name: "Mazda", word: "MAZDA", country: "Japan", flag: "\ud83c\uddef\ud83c\uddf5", tone: "cool", clue: "Silver circle cradling soaring gull-wings!", vb: "90 -15 770 615", zoom: "250 110 450 380", art: "<path d=\"M475.378 0C401.976 0 339.75 11.508 283.213 37.263c-36.68 16.71-71.559 40.102-102.61 73.2-16.191 17.258-33.696 42.249-44.284 64.713-23.835 50.572-26.386 90.791-26.386 122.2 0 17.842.123 34.396 4.847 59.382 3.634 19.223 9.912 40.103 20.67 62.822 36.864 77.85 105.004 120.125 147.003 139.108 56.965 25.747 118.256 37.622 192.925 37.622s135.653-11.604 192.495-37.622c35.37-16.19 108.05-57.696 146.623-139.108 25.097-52.97 25.57-100.366 25.57-122.203 0-33.119-2.957-73.094-26.547-122.2-35.543-73.985-97.698-115.268-146.08-137.425C611.659 12.207 548.779 0 475.378 0m0 32.152c62.304 0 115.979 11.016 164.044 35.073 42.023 21.033 75.738 49.353 97.278 81.837 0 0-66.744 33.485-100.188 50.147-18.579 9.256-78.127 39.528-88.2 48.78-12.11 11.123-25.348 30.22-33.986 42.587-13.18 18.87-26.491 38.966-39.308 58.217-12.898-19.088-26.218-39.347-39.398-58.217-8.639-12.367-21.004-30.688-34.004-42.628-5.825-5.351-37.806-23.802-87.621-48.63l-100.9-50.289c24.348-35.17 55.786-60.77 97.809-81.804 48.065-24.057 102.17-35.073 164.474-35.073m294.456 190.276c8.277 20.084 11.856 48.008 11.856 74.949 0 49.687-9.641 87.69-28.985 124.043-8.227 15.46-20.89 34.522-37.96 52.324-19.135 19.956-44.109 39.73-74.645 54.985-48.278 24.119-100.779 35.432-164.722 35.432s-117.096-11.36-165.234-35.273c-59.12-29.367-94.212-72.548-113.002-107.794-18.042-33.842-28.94-71.528-28.94-123.717 0-26.94 3.877-55 11.774-74.922 42.83 18.122 85.21 36.444 127.345 55.871 50.811 23.427 82.939 40.395 89.446 46.196 10.646 9.49 27.274 31.996 32.296 38.85 13.74 18.751 27.153 37.358 40.653 56.254h10.435c13.5-18.896 27.137-37.734 40.786-56.254 5.44-7.382 20.976-28.645 30.92-37.51 8.052-7.178 36.023-22.413 90.985-47.753 42.135-19.427 84.162-37.56 126.992-55.681\" fill=\"#f8fafc\"/>" },
  bentley: { name: "Bentley", word: "BENTLEY", country: "UK", flag: "\ud83c\uddec\ud83c\udde7", tone: "cool", clue: "Wide feathered silver wings around B!", vb: "0 0 512 512", zoom: "150 155 212 202", art: "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M291.815 198.846C279.627 192.927 268.542 191 255.389 191C243.467 191 231.003 193.525 219.69 198.405C207.915 194.313 179.707 196.743 173.542 196.881C166.483 197.042 137.277 195.281 130.38 195.281C123.482 195.281 109.222 195.505 98.4647 196.24C82.0885 197.365 63.5737 195.77 61.3395 195.215C60.2557 194.949 59.4521 195.604 59.4521 195.604C58.9722 196.24 54 201.846 54 201.846L54.4849 203.455L66.1927 209.379L64.5909 217.073L75.9899 222.204C75.9899 222.204 75.9899 228.603 76.622 229.405C77.2639 230.217 88.6629 233.093 88.6629 233.093C88.6629 233.093 89.7988 240.574 90.5879 241.262C91.9238 242.449 103.912 243.674 103.912 243.674C103.912 243.674 107.596 250.4 109.198 251.04C110.805 251.681 123.644 253.608 126.045 252.963C126.045 252.963 127.11 258.564 129.382 259.575C131.811 260.648 145.782 260.182 145.782 260.182C145.782 260.182 147.516 265.703 150.297 266.567C152.897 267.369 165.038 264.179 165.038 264.179C165.038 264.179 166.811 268.271 168.575 268.987C171.265 270.084 181.072 266.609 181.072 266.609C186.115 287.357 202.914 302.038 222.699 309.714L225.465 315.267L231.968 312.809L235.367 318.016L241.304 314.793L245.349 319.691L250.683 315.837L255.384 320.194L260.066 315.709L265.414 319.615L269.44 314.726L275.387 317.959L278.795 312.794L285.327 315.296L288.017 309.737C306.357 302.632 323.336 287.836 328.855 269.078C330.571 269.842 333.827 270.953 336.518 271.066C336.518 271.066 339.584 269.961 340.829 266.087C340.829 266.087 351.472 269.405 353.417 268.812C353.417 268.812 355.204 268.717 356.853 263.282C357.942 263.78 358.845 263.515 360.466 263.866C368.752 265.665 372.364 264.692 372.364 264.692C372.364 264.692 374.218 264.378 375.687 257.41C376.424 257.52 376.951 257.61 377.508 257.576C377.508 257.576 389.81 257.928 391.939 256.864C391.939 256.864 393.884 256.376 394.582 249.393C399.654 250.153 404.218 250.485 407.911 250.063C407.911 250.063 412.047 248.643 413.639 240.522C416.43 240.346 424.658 239.8 425.68 238.59C425.68 238.59 427.705 237.66 427.705 230.364C430.923 230.155 436.157 229.481 438.044 227.478C438.044 227.478 440.041 225.171 439.175 219.613C446.776 218.023 449.415 215.55 449.415 215.55C449.362 212.863 446.995 207.922 446.995 207.922C446.995 207.922 455.499 204.647 457.567 202.985L458.237 201.756C458.237 201.756 453.089 195.595 452.291 195.429C450.46 195.049 434.008 197.427 423.375 197.427C412.732 197.427 393.551 195.813 385.655 195.813C377.755 195.813 353.089 197.588 341.485 197.588C329.877 197.588 325.375 195.813 316.833 195.813C311.523 195.813 299.331 196.15 291.815 198.846Z\" fill=\"black\"/>\n<path d=\"M431.353 210.3C428.595 210.304 425.848 210.314 423.1 210.314C418.404 210.532 413.365 210.399 408.516 210.475C402.132 210.575 387.434 210.694 386.688 210.751C383.641 210.751 380.589 210.751 377.547 210.751C372.361 210.751 367.783 210.732 362.602 210.732C361.723 210.77 356.47 210.912 354.811 210.902C354.069 210.883 352.729 210.793 351.992 210.902C350.765 211.092 348.764 213.67 351.174 213.67C351.279 213.646 351.393 213.627 351.507 213.613C351.75 213.58 351.992 213.542 352.239 213.499C352.914 213.29 353.794 213.542 354.483 213.594C355.766 213.684 357.064 213.784 358.352 213.874C361.742 214.106 365.126 214.334 368.506 214.572C370.935 214.766 373.373 214.97 375.803 215.16C393.595 216.28 411.174 217.871 429.613 217.871C433.876 217.871 437.684 216.005 439.025 215.578C439.595 215.393 440.793 215.26 441.244 214.856C442.195 214.026 441.102 211.012 440.189 210.461C439.567 210.081 432.042 210.262 431.353 210.3Z\" fill=\"white\"/>\n<path d=\"M73.4301 211.65C72.4984 212.002 72.0896 212.467 71.966 213.497C71.866 214.247 72.4364 215.975 74.2618 216.919C75.5643 217.513 80.5129 219.819 81.7869 220.09C82.9658 220.342 157.463 215.994 157.582 215.975C158.59 215.514 161.323 214.759 161.086 213.169C161.019 212.714 160.301 212.263 159.902 212.101C159.061 211.783 149.881 212.619 149.197 212.623C142.87 212.623 75.1414 211.65 73.4301 211.65Z\" fill=\"white\"/>\n<path d=\"M334.539 212.772C333.716 212.753 332.884 213.247 332.561 214.134C332.29 214.865 332.2 215.862 332.832 216.37C333.488 216.892 334.505 217.039 335.328 217.253C336.654 217.595 337.985 217.936 339.302 218.278C340.832 218.653 342.106 218.867 343.879 219.042C345.248 219.17 346.437 218.867 346.793 217.77C347.188 216.498 347.045 215.648 346.052 215.084C345.586 214.823 343.67 214.281 340.875 213.769C338.147 213.27 335.352 212.824 334.539 212.772Z\" fill=\"white\"/>\n<path d=\"M174.787 212.713C172.187 213.515 169.501 213.909 166.792 214.412C165.731 214.597 164.334 214.654 163.474 215.252C163.079 215.528 162.86 215.945 162.751 216.387C162.656 216.828 162.718 217.351 162.984 217.664C163.378 218.134 165.883 219.221 167.509 218.941C170.086 218.319 172.329 217.498 174.725 216.724C175.557 216.482 176.641 216.344 177.24 215.684C177.896 214.958 177.463 214.156 176.945 213.534C176.408 212.908 175.571 212.528 174.787 212.713Z\" fill=\"white\"/>\n<path d=\"M350.835 216.842C350.526 216.979 350.217 217.07 349.97 217.326C349.129 218.18 348.924 219.59 350.555 219.59C351.216 219.391 353.003 219.661 353.64 219.761C354.824 219.937 356.003 220.122 357.177 220.307C361.945 221.057 366.717 221.807 371.485 222.557C377.241 223.497 383.022 224.455 388.873 225.101C392.98 225.557 397.068 226.278 401.218 226.672C407.617 227.28 413.929 228.177 420.693 228.177C421.102 228.163 421.516 228.139 421.925 228.125C422.163 228.096 422.41 228.082 422.652 228.072C422.819 228.044 422.999 228.03 423.165 228.011C423.346 227.992 423.532 227.973 423.722 227.949C423.921 227.935 424.13 227.916 424.335 227.901C424.511 227.873 424.672 227.864 424.844 227.845C424.977 227.816 425.105 227.802 425.228 227.783C425.347 227.769 425.457 227.745 425.576 227.731C425.69 227.712 425.794 227.693 425.903 227.674C426.017 227.655 426.136 227.64 426.246 227.617C426.859 227.46 427.472 227.299 428.076 227.137C430.22 226.482 431.313 225.585 432.059 223.463C432.221 222.984 432.425 222.31 432.05 221.878C431.712 221.498 431.189 221.432 430.676 221.408C427.985 221.408 425.29 221.399 422.6 221.399C418.93 221.266 415.274 221.128 411.595 220.995C398 220.359 384.5 219.272 371.033 218.408C366.47 218.057 361.906 217.706 357.338 217.35C355.451 217.203 352.808 216.842 350.835 216.842Z\" fill=\"white\"/>\n<path d=\"M178.007 218.713C175.511 219.198 173.291 220.266 170.943 221.053C169.973 221.371 168.728 221.599 168.01 222.387C167.573 222.867 167.459 223.479 167.616 224.148C167.716 224.594 167.915 225.264 168.229 225.615C168.856 226.327 170.515 226.992 171.633 226.992C172.255 226.973 173.215 226.778 173.62 226.617C175.454 225.629 177.28 224.647 179.115 223.659C179.742 223.322 180.55 223.223 181.064 222.691C182.813 220.892 179.495 218.462 178.007 218.713Z\" fill=\"white\"/>\n<path d=\"M331.108 219.621C330.062 219.963 327.686 221.254 328.708 222.407C329.112 222.872 330.41 223.309 330.966 223.499C331.655 223.798 331.608 223.883 332.292 224.182C333.067 224.538 333.827 224.899 334.597 225.25C336.033 225.948 336.798 226.708 338.605 226.708C340.734 226.66 341.69 226.988 342.745 224.975C343.03 224.453 342.84 223.869 342.536 223.475C342.037 222.825 339.213 221.8 337.987 221.382C335.581 220.565 331.783 219.44 331.108 219.621Z\" fill=\"white\"/>\n<path d=\"M159.499 219.048C157.816 219.219 145.519 220.401 141.041 220.685C138.645 220.88 96.8237 223.476 93.1775 223.529C92.5025 223.581 83.6609 223.486 82.7437 224.264C82.2683 224.668 82.7958 227.055 83.2521 227.492C84.1032 228.313 85.6574 228.555 86.7747 228.864C90.0212 229.775 92.9398 230.81 96.7096 230.81C96.9568 230.791 162.347 222.465 163.535 222.465C163.706 222.299 163.872 222.181 163.844 221.915C163.792 221.321 161.505 219.508 160.935 219.247C160.512 219.057 160.022 219.048 159.499 219.048Z\" fill=\"white\"/>\n<path d=\"M346.967 221.731C346.325 221.974 345.559 222.306 345.721 223.193C345.83 223.829 346.106 224.841 346.634 225.244C347.537 225.937 349.562 226.208 350.717 226.507C353.926 227.337 357.149 228.163 360.362 228.984C365.111 230.204 369.898 231.211 374.727 232.35C380.569 233.736 386.611 234.951 392.629 235.924C395.942 236.451 399.265 237.049 402.678 237.49C404.437 237.713 406.148 238.036 408.002 238.036C408.178 238.022 408.339 238.003 408.516 237.979C408.824 237.965 409.157 237.946 409.471 237.927C409.694 237.908 409.913 237.894 410.146 237.87C410.307 237.851 410.474 237.837 410.645 237.813C410.892 237.799 411.139 237.78 411.372 237.761C411.624 237.737 411.862 237.718 412.104 237.709C412.351 237.68 412.589 237.666 412.836 237.647C413.026 237.628 413.207 237.609 413.393 237.59C413.564 237.571 413.73 237.552 413.901 237.538C414.068 237.514 414.239 237.5 414.405 237.481C414.572 237.457 414.738 237.443 414.914 237.419C415.056 237.405 415.209 237.386 415.351 237.367C415.47 237.353 415.579 237.329 415.698 237.31C415.807 237.291 415.922 237.277 416.036 237.253C416.15 237.234 416.259 237.22 416.363 237.196C416.482 237.182 416.592 237.158 416.711 237.139C417.371 236.835 418.08 236.85 418.698 236.437C419.534 235.872 421.55 233.085 420.48 232.203C419.634 231.495 415.042 231.638 413.616 231.524C409.271 231.182 404.95 230.655 400.663 230.242C394.502 229.663 388.379 228.576 382.314 227.798C375.112 226.872 368.02 225.7 360.937 224.518C357.648 223.953 354.349 223.398 351.069 222.828C349.638 222.486 348.573 221.731 346.967 221.731Z\" fill=\"white\"/>\n<path d=\"M158.604 225.953C154.953 226.594 151.312 227.225 147.661 227.861C141.891 228.915 119.193 232.304 113.597 232.926C109.975 233.329 106.363 233.747 102.655 234.041C95.8716 233.714 94.6737 234.829 95.5339 236.638C95.9047 237.416 96.2709 238.446 97.0125 239.006C97.9202 239.685 105.474 241.214 108.397 241.214C111.915 241.332 127.511 238.854 130.092 238.218C134.109 237.236 164.698 229.015 165.483 228.497C166.086 228.094 165.592 226.257 164.841 225.322C164.185 224.51 160.287 225.649 158.604 225.953Z\" fill=\"white\"/>\n<path d=\"M183.285 225.151C182.192 225.203 174.733 229.836 174.201 230.534C173.835 231.008 173.845 231.583 174.025 232.157C174.168 232.613 174.296 233.087 174.648 233.439C175.465 234.26 177.291 234.283 178.522 234.283C178.855 234.155 179.192 234.022 179.53 233.889C180.186 233.524 180.713 232.969 181.327 232.494C182.586 231.473 183.546 230.752 184.806 229.736C185.448 229.285 186.921 228.915 187.335 228.208C188.395 226.376 184.545 225.122 183.285 225.151Z\" fill=\"white\"/>\n<path d=\"M326.26 225.151C325.02 225.218 322.743 225.982 322.534 227.62C322.477 228.037 322.548 228.465 322.857 228.716C323.413 229.181 327.81 231.393 329.212 232.29C330.277 232.964 331.1 233.776 332.511 233.776C334.413 233.714 335.088 233.249 335.553 232.969C336.376 232.461 337.365 231.208 336.652 230.23C336.024 229.357 334.688 228.982 333.776 228.564C332.768 228.09 331.765 227.615 330.752 227.14C330.077 226.803 327.358 225.151 326.26 225.151Z\" fill=\"white\"/>\n<path d=\"M344.493 228.401C343.833 228.691 343.177 228.985 342.516 229.275C341.613 229.635 339.345 230.12 339.887 231.491C340.329 232.616 351.02 235.773 354.295 236.941C362.823 239.888 370.12 242.404 379.109 244.383C385.64 245.822 392.595 247.445 399.825 247.445C400.119 247.431 400.424 247.416 400.709 247.393C400.923 247.374 401.118 247.355 401.332 247.34C401.45 247.317 401.555 247.303 401.669 247.284C402.163 247.032 402.648 246.923 403.114 246.605C403.837 246.087 404.241 245.318 404.802 244.697C405.32 244.127 406.095 243.69 406.404 243.007C406.537 242.689 406.551 242.276 406.342 241.991C406.099 241.682 405.734 241.592 405.372 241.493C403.713 241.27 402.049 241.046 400.381 240.819C397.144 240.296 393.911 239.774 390.669 239.252C386.325 238.526 381.961 237.581 377.707 236.656C370.895 235.18 364.206 233.684 357.571 231.98C354.485 231.169 351.395 230.366 348.311 229.56C347.659 229.355 347.003 229.161 346.347 228.957C345.725 228.734 345.211 228.449 344.493 228.401Z\" fill=\"white\"/>\n<path d=\"M189.838 230.406C188.725 230.406 185.483 233.71 184.285 234.678C183.715 235.153 182.313 236.378 182.023 237.066C181.476 238.414 182.322 239.135 183.202 239.786C184.01 240.388 186.486 240.004 187.584 239.183C188.388 238.58 193.545 233.966 193.854 233.425C195.347 230.791 191.572 230.406 189.838 230.406Z\" fill=\"white\"/>\n<path d=\"M169.088 230.42C168.65 230.539 168.199 230.667 167.762 230.79C166.606 231.279 139.777 239.586 127.062 242.287C123.392 243.065 119.679 243.568 115.895 244.123C114.736 244.294 112.278 244.133 111.47 244.817C110.947 245.286 112.492 247.764 112.934 248.438C114.056 250.104 127.214 250.66 133.065 249.117C135.433 248.424 170.276 236.244 170.989 235.337C171.721 234.402 171.54 232.072 171.441 231.649C171.189 230.577 170.152 230.42 169.088 230.42Z\" fill=\"white\"/>\n<path d=\"M319.912 230.59C318.861 230.87 317.236 230.419 316.58 231.402C316.219 231.928 316.142 232.783 316.48 233.3C316.889 233.913 322.569 238.559 323.244 238.906C324.138 239.362 325.302 239.333 326.42 239.333C327.361 239.314 329.305 238.526 329.072 237.036C329.015 236.642 328.749 236.291 328.449 236.015C327.584 235.232 326.519 234.729 325.578 234.074C324.775 233.533 323.872 232.849 323.068 232.308C322.336 231.758 321.695 231.345 320.963 230.794C320.644 230.637 320.302 230.614 319.912 230.59Z\" fill=\"white\"/>\n<path d=\"M311.443 235.071C310.492 235.303 309.399 235.702 309.584 236.969C309.603 237.211 311.091 238.346 311.657 238.897C312.936 240.178 313.877 242.4 315.503 243.273C316.634 243.885 318.307 244.63 319.581 243.98C321.169 243.207 320.76 241.65 320.498 241.313C319.334 239.803 317.751 238.645 316.396 237.292C315.74 236.637 315.122 235.688 314.305 235.308C313.52 234.952 312.403 235.071 311.443 235.071Z\" fill=\"white\"/>\n<path d=\"M196.235 235.275C195.374 235.773 194.31 237.145 193.63 237.876C193.126 238.412 192.636 238.949 192.142 239.476C191.139 240.496 189.043 242.248 190.83 243.501C191.572 244.018 192.803 244.44 193.616 244.203C194.272 243.899 194.89 243.842 195.46 243.358C196.025 242.884 196.406 242.186 196.786 241.583C197.233 240.909 198.735 238.806 199.111 238.479C199.885 237.795 201.026 237.278 200.266 235.897C199.928 235.27 197.048 234.81 196.235 235.275Z\" fill=\"white\"/>\n<path d=\"M338.428 235.349C337.667 235.676 335.01 236.606 335.057 237.366C335.138 238.467 336.735 238.951 337.705 239.284C338.437 239.54 339.093 239.953 339.768 240.299C341.147 241.03 342.535 241.757 343.908 242.488C346.1 243.589 348.291 244.69 350.483 245.791C353.658 247.462 356.895 249 360.199 250.372C363.593 251.782 367.063 253.467 370.809 254.155C373.989 254.739 377.678 254.568 381.186 254.568C381.466 254.544 381.752 254.53 382.027 254.511C382.498 254.492 382.964 254.473 383.434 254.454C383.682 254.435 383.919 254.416 384.161 254.402C384.309 254.373 384.461 254.364 384.613 254.34C384.76 254.321 384.912 254.307 385.065 254.283C385.174 254.264 385.279 254.25 385.393 254.226C385.726 254.079 386.068 253.927 386.41 253.785C387.19 253.234 389.02 251.345 388.249 250.372C387.527 249.479 384.471 249.266 383.268 249C380.639 248.426 378.029 247.813 375.467 247.173C366.193 244.856 357.29 241.833 348.42 238.828C346.138 237.993 343.851 237.157 341.57 236.317C340.557 235.942 339.583 235.387 338.428 235.349Z\" fill=\"white\"/>\n<path d=\"M173.914 237.589C172.174 237.665 165.904 241.282 163.408 242.322C156.411 245.293 149.114 247.814 141.813 250.244C139.878 250.832 137.934 251.426 135.995 252.005C134.782 252.347 133.333 252.541 132.253 253.139C131.935 253.305 131.664 253.595 131.612 253.96C131.502 254.611 132.049 255.119 132.506 255.46C133.061 255.869 133.594 256.343 134.24 256.585C135.253 256.951 136.432 256.927 137.615 256.984C140.377 257.112 145.868 257.976 149.452 256.41C152.751 254.976 166.698 247.643 170.377 245.654C172.112 244.681 179.732 241.13 179.627 239.725C179.461 237.509 175.886 237.589 173.914 237.589Z\" fill=\"white\"/>\n<path d=\"M331.418 239.89C330.79 240.303 329.126 241.565 329.34 242.424C329.587 243.378 332.687 244.807 333.195 245.177C337.93 248.728 342.65 252.25 347.589 255.454C350.308 257.21 353.07 259.052 356.093 260.186C359.045 261.292 362.558 261.677 366.042 261.677C366.242 261.663 366.451 261.644 366.66 261.629C366.95 261.501 367.245 261.387 367.54 261.269C368.353 260.765 370.287 259.118 369.698 258.069C369.551 257.818 369.303 257.637 369.047 257.519C368.329 257.277 367.611 257.03 366.893 256.783C365.653 256.332 364.407 255.872 363.171 255.425C359.326 253.883 355.575 252.207 351.843 250.422C346.729 247.968 341.699 245.377 336.765 242.662C335.22 241.784 333.68 240.896 332.145 240.013C332.017 239.98 331.883 239.947 331.755 239.904C331.636 239.904 331.536 239.894 331.418 239.89Z\" fill=\"white\"/>\n<path d=\"M324.012 243.14C323.722 243.287 323.456 243.434 323.252 243.719C322.891 244.222 322.767 244.905 322.539 245.48C322.315 245.997 322.082 246.5 321.849 247.008C321.778 247.293 321.773 247.635 321.892 247.891C322.187 248.48 322.967 248.494 323.49 248.764C323.936 248.992 324.345 249.296 324.725 249.647C328.181 252.899 331.433 256.326 334.931 259.402C336.229 260.555 337.365 261.979 338.844 262.767C340.027 263.408 341.463 263.716 342.798 264.063C344.866 264.59 346.877 265.321 349.206 265.321C350.052 264.898 352.567 264.125 352.144 262.758C352.125 262.705 352.101 262.653 352.072 262.601C352.02 262.52 351.963 262.43 351.906 262.349C351.055 261.409 349.777 260.93 348.75 260.289C346.825 259.098 344.957 257.845 343.069 256.606C338.477 253.587 334.128 250.122 329.698 246.804C328.062 245.579 326.95 243.676 324.906 243.201C324.787 243.187 324.682 243.178 324.568 243.154C324.478 243.144 324.388 243.144 324.293 243.144C324.193 243.14 324.112 243.14 324.012 243.14Z\" fill=\"white\"/>\n<path d=\"M181.383 243.189C180.128 243.54 151.431 259.242 151.017 259.921C150.328 261.032 152.448 262.755 153.503 262.987C155.076 263.334 163.771 262.494 167.54 260.249C168.638 259.427 181.63 249.232 182.652 248.382C183.897 247.319 187.957 245.221 187.505 244.338C186.992 243.336 182.566 242.814 181.383 243.189Z\" fill=\"white\"/>\n<path d=\"M189.408 247.172C188.614 247.073 184.041 252.735 173.146 260.349C172.209 260.994 170.084 262.352 169.619 263.316C168.939 265.195 172.048 265.665 173.189 265.665C173.45 265.641 179.359 264.887 182.101 263.297C183.361 262.561 195.606 250.272 195.987 249.731C196.158 249.489 196.286 248.24 196.234 248.131C195.587 247.153 193.553 247.827 192.407 247.68C191.528 247.557 190.273 247.305 189.408 247.172Z\" fill=\"white\"/>\n<path d=\"M315.48 247.228C314.41 247.56 313.374 248.827 313.854 250.09C314.106 250.769 314.838 250.911 315.352 251.338C315.831 251.756 316.183 252.231 316.535 252.729C318.722 255.748 320.885 258.809 323.228 261.733C324.127 262.844 325.049 264.259 326.28 265.118C327.872 266.238 331.052 267.344 333.215 267.344C333.99 266.955 335.91 266.883 335.949 265.706C335.949 265.659 335.949 265.602 335.939 265.55C335.811 264.429 333.743 262.967 332.925 262.198C329.679 259.089 326.437 255.98 323.18 252.871C322.505 252.183 321.826 251.5 321.146 250.816C320.518 250.104 319.991 249.316 319.221 248.704C318.199 247.878 316.911 247.27 315.48 247.228Z\" fill=\"white\"/>\n<path d=\"M186.737 270.961C186.243 271.132 186.414 272.02 186.552 272.476C186.794 273.273 189.984 278.466 191.395 280.55C192.608 282.344 193.768 284.186 195.208 285.866C200.651 292.245 207.225 297.908 214.298 301.539C215.377 302.08 221.262 305.137 222.598 305.014C222.878 304.99 222.974 304.72 222.921 304.558C222.831 304.221 222.536 304.022 222.261 303.846C220.925 303.22 219.584 302.588 218.244 301.962C215.938 300.875 213.666 299.56 211.503 298.164C206.431 294.88 201.754 290.992 197.447 286.26C195.479 284.1 194.162 281.864 192.38 279.282C190.697 276.857 188.463 272.409 187.897 271.493C187.602 271.009 187.189 270.696 186.737 270.961Z\" fill=\"white\"/>\n<path d=\"M322.667 271.485C322.096 271.789 318.893 277.713 316.135 281.714C313.069 286.148 309.195 290.42 304.912 293.866C301.333 296.752 297.834 298.855 293.851 300.934C291.355 302.144 288.213 303.558 287.624 304.057C286.835 304.707 287.234 305.21 288.156 305.21C288.964 304.873 292.634 303.34 296.332 301.304C304.114 297.022 312.019 289.945 317.443 282.569C319.777 279.384 322.933 273.436 323.275 272.606C323.542 271.955 323.394 271.557 322.667 271.485Z\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M224.635 200.664C224.635 200.664 223.841 199.183 225.571 198.319C227.321 197.45 240.279 193.307 255.6 193.307C272.427 193.307 287.049 198.751 287.9 199.444C289.06 200.384 288.004 202.135 286.697 201.874C285.404 201.618 272.142 195.998 255.775 195.998C239.409 195.998 227.977 200.336 226.969 200.925C225.771 201.618 224.635 200.664 224.635 200.664Z\" fill=\"white\"/>\n<path d=\"M206.908 253.313C206.908 233.239 228.418 216.968 254.957 216.968C281.501 216.968 303.016 233.239 303.016 253.313C303.016 273.391 281.501 289.663 254.957 289.663C228.418 289.663 206.908 273.391 206.908 253.313Z\" stroke=\"white\" stroke-width=\"5.52926\" stroke-miterlimit=\"3.864\"/>\n<path d=\"M251.351 224.145C250.976 224.363 250.339 224.225 249.892 224.277C247.948 224.534 246.004 224.776 244.121 225.132C238.669 226.143 233.421 228.269 228.981 231.312C227.854 232.086 226.566 232.973 225.668 234.079C225.644 234.127 225.616 234.169 225.578 234.222C225.254 234.758 224.684 235.166 224.465 235.755C224.38 235.992 224.299 236.358 224.389 236.623C224.694 237.492 226.314 238.987 227.122 239.467C227.522 239.709 228.202 240.169 228.263 240.672C228.349 241.441 228.178 242.177 228.13 242.856C228.121 243.772 228.121 244.688 228.121 245.604V259.104V264.477C228.107 265.265 228.088 266.038 228.064 266.822C227.959 267.211 226.409 268.701 226.044 269.119C225.559 269.674 225.307 270.372 224.907 270.961C224.903 271.008 224.879 271.051 224.86 271.094C225.093 271.312 225.05 271.734 225.211 272C225.682 272.774 226.466 273.59 227.213 274.165C233.293 278.907 242.434 281.522 250.562 282.172C253.776 282.424 257.079 282.187 260.336 282.187C260.611 281.907 262.631 281.907 263.188 281.907C263.449 281.65 264.866 281.631 265.322 281.631C265.588 281.342 266.477 281.342 266.896 281.342C267.057 281.176 267.366 281.176 267.628 281.176C267.889 280.9 268.507 280.9 268.911 280.9C269.101 280.687 269.619 280.62 269.923 280.62C270.109 280.421 270.584 280.335 270.874 280.335C271.06 280.131 271.592 280.06 271.882 280.06C272.172 279.742 273.018 279.5 273.46 279.5C273.679 279.196 274.073 279.149 274.382 279.006C275.167 278.627 275.946 278.247 276.721 277.867C279.435 276.267 281.874 274.108 283.309 271.284C283.595 270.738 284.008 270.206 284.008 269.522C284.232 269.299 284.284 268.863 284.284 268.516C284.612 268.193 284.564 267.448 284.564 266.95C284.926 266.542 284.74 265.293 284.731 264.709C284.65 259.161 280.329 253.821 275.509 251.761C275.418 251.723 275.195 251.713 275.195 251.594C275.547 251.352 276.027 250.863 276.493 250.863C276.849 250.332 278.019 249.876 278.561 249.411C279.697 248.457 282.435 245.761 282.435 244.318C282.625 244.137 282.71 243.867 282.71 243.587C282.939 243.373 282.996 242.956 282.996 242.628C283.395 242.21 283.276 241.133 283.276 240.501C283.633 240.117 283.385 239.206 283.309 238.764C282.825 236.12 281.755 233.908 279.934 231.962C279.521 231.521 279.06 231.193 278.651 230.776C277.363 229.442 275.671 228.587 274.092 227.799C269.662 225.588 264.519 224.406 259.152 224.154C256.542 224.149 253.947 224.145 251.351 224.145Z\" fill=\"white\"/>\n<path d=\"M254.092 228.964C257.13 228.964 260.129 229.225 262.468 230.597C266.1 232.723 267.179 237.114 266.642 241.291C266.309 243.783 265.477 246.189 263.59 247.841C261.746 249.45 259.355 249.844 256.85 250.167C251.302 250.879 245.56 248.952 243.982 243.631C243.597 242.345 243.297 240.93 243.278 239.497C243.311 238.789 243.349 238.073 243.383 237.37C243.621 237.109 243.659 236.449 243.659 236.079C243.849 235.889 243.948 235.519 243.948 235.239C244.1 235.101 244.22 234.845 244.22 234.622C244.329 234.522 244.391 234.389 244.391 234.228C244.695 233.991 245.237 233.165 245.237 232.771C245.674 232.524 245.921 232.04 246.278 231.703C247.238 230.806 249.035 229.695 250.394 229.695C250.527 229.543 250.746 229.529 250.955 229.529C251.245 229.215 252.077 229.244 252.529 229.244C252.866 228.878 253.679 229.192 254.092 228.964Z\" fill=\"black\"/>\n<path d=\"M253.373 254.569C257.1 254.569 260.385 254.622 263.342 255.984C269.65 258.894 270.234 269.369 265.871 274.173C262.709 277.686 255.902 278.303 251.225 277.073C250.155 276.784 249.081 276.556 248.13 276.019C246.871 275.293 245.877 274.363 245.017 273.176C243.8 271.501 243.101 269.094 242.997 266.892C242.94 265.653 243.101 264.423 243.101 263.246C243.334 263.018 243.381 262.487 243.381 262.131C243.586 261.927 243.657 261.533 243.657 261.234C243.843 261.082 243.947 260.806 243.947 260.56C244.151 260.384 244.389 259.957 244.389 259.658C244.888 259.283 245.216 258.533 245.573 258.034C245.982 257.465 247.588 256.14 248.263 256.14C248.496 255.841 249.11 255.571 249.499 255.571C249.675 255.367 250.112 255.296 250.393 255.296C250.612 255.053 251.173 255.016 251.519 255.016C251.928 254.579 252.917 254.959 253.373 254.569Z\" fill=\"black\"/>\n<path d=\"M298.065 201.741C298.778 201.532 299.472 201.694 299.947 202.206C300.399 202.7 300.271 203.531 299.691 203.853C299.22 204.114 298.592 204.138 298.065 204.276C296.71 204.627 292.056 205.306 291.8 206.92C291.662 207.85 292.893 208.928 293.363 209.26C294.005 209.82 292.893 208.766 293.535 209.326C294.471 210.147 296.558 211.586 295.431 213.062C295.156 213.418 294.704 213.584 294.238 213.537C292.018 213.313 288.99 208.913 288.729 208.187C288.41 207.285 288.539 206.36 289.052 205.614C290.787 203.132 295.398 202.652 298.065 201.741Z\" fill=\"black\"/>\n<path d=\"M335.095 208.899C334.976 210.783 340.381 210.399 341.697 210.518C343.651 210.693 347.454 212.098 348.181 211.448C349.061 210.665 349.997 206.953 348.419 206.882C346.128 206.787 345.262 207.043 342.71 207.238C340.086 207.399 335.213 207.062 335.095 208.899Z\" fill=\"white\"/>\n<path d=\"M175.098 209.554C175.175 210.855 169.646 210.841 168.334 210.959C166.385 211.135 163.262 212.473 162.212 211.315C161.418 210.447 160.4 207.912 161.988 207.845C164.27 207.746 165.882 207.902 168.424 208.097C171.063 208.258 174.98 207.67 175.098 209.554Z\" fill=\"white\"/>\n<path d=\"M216.976 201.357C219.562 202.003 221.04 201.932 222.533 204.362C223.284 205.568 223.331 207.499 222.072 209.17C221.259 210.262 220.95 210.604 220.056 211.691C219.144 212.792 219.034 213.537 217.49 213.76C216.976 213.836 216.534 213.713 216.249 213.3C215.227 211.824 217.399 210.034 218.545 208.743C218.982 208.249 219.971 206.783 219.809 206.17C219.505 204.153 217.081 204.186 215.474 203.688C214.885 203.498 213.24 203.194 212.722 202.867C212.099 202.473 212.284 201.713 212.655 201.148C212.945 200.707 214.447 200.764 216.976 201.357Z\" fill=\"black\"/>\n<path d=\"M330.973 208.259C331.529 208.401 332.233 208.415 332.342 209.094C332.466 209.939 331.824 210.741 330.108 210.931C328.915 210.808 326.505 208.681 325.568 210.556C324.765 212.141 329.818 212.773 329.59 214.344C329.409 215.659 328.929 215.872 327.765 215.872C327.237 215.901 325.992 215.141 325.568 214.985C324.409 214.448 321.661 212.27 320.625 214.016C319.603 215.744 326.581 218.089 326.396 219.437C326.21 220.714 324.927 221.72 323.957 221.388C322.617 221.065 318.324 216.034 316.375 218.008C314.578 219.831 321.756 223.025 321.4 224.136C320.791 226.002 319.156 226.557 316.879 224.668C315.691 223.68 313.818 221.844 312.748 223.282C311.431 225.057 315.225 227.293 315.557 227.886C316.39 229.381 314.479 231.109 313.219 230.824C312.049 230.668 310.324 226.263 308.689 227.777C307.434 228.93 310.5 231.679 310.181 232.775C310.053 233.796 307.453 235.139 306.245 234.194C304.586 233.093 308.499 227.369 304.658 221.972C302.799 219.679 301.287 216.119 301.183 215.493C301.036 214.396 301.116 212.512 301.82 211.572C304.51 207.969 316.717 208.211 321.932 207.969C325.426 207.803 327.394 208.259 330.973 208.259Z\" fill=\"white\"/>\n<path d=\"M178.402 208.79C177.699 208.79 177.09 208.942 176.986 209.644C176.852 210.508 176.981 211.88 178.445 211.918C180.17 211.947 182.276 209.654 183.284 211.102C184.425 212.735 178.53 213.717 179.471 215.701C180.684 218.236 183.075 215.915 183.512 215.758C184.7 215.203 188.408 211.904 189.915 214.078C191.251 215.991 185.162 218.767 184.425 219.679C184.216 219.945 183.783 221.378 183.949 221.729C185.28 224.682 188.641 221.853 190.894 219.389C191.731 218.473 192.34 217.97 193.176 217.752C194.331 217.453 195.339 217.681 195.648 218.715C195.833 219.304 195.658 219.997 195.225 220.4C194.754 220.851 189.506 224.634 189.682 225.764C190.043 228.057 191.431 228.36 192.449 227.872C193.542 227.387 196.613 222.18 198.424 222.869C198.904 223.054 199.503 223.134 199.693 223.595C199.959 224.226 199.855 225.109 199.455 225.641C198.947 226.324 197.987 227.221 197.34 227.791C196.789 228.275 196.175 228.849 195.848 229.452C194.992 230.985 196.261 231.688 197.664 231.688C198.158 231.688 198.424 231.413 198.766 231.118C199.622 230.392 200.511 227.155 202.246 228.019C204.062 228.93 200.701 231.493 201.034 233.311C201.528 234.683 203.71 234.963 204.314 233.943C204.979 232.314 204.585 229.803 205.255 226.974C205.906 224.44 207.732 220.562 208.611 219.033C209.172 218.131 209.852 217.424 210.108 216.347C210.127 216.271 210.141 216.2 210.156 216.124C210.303 214.989 209.585 214.054 208.815 213.361C207.551 212.208 205.844 211.5 204.261 210.973C199.593 209.421 194.597 209.279 189.245 209.032C185.647 208.856 182.072 208.79 178.402 208.79Z\" fill=\"white\"/>\n<path d=\"M304.207 237.825C304.863 236.501 307.843 237.953 308.119 238.205C308.941 238.926 309.222 240.108 309.83 240.972C310.576 242.035 312.516 244.285 312.407 245.491C312.316 246.469 308.547 249.388 307.724 248.7C307.701 248.676 307.682 248.643 307.644 248.614C307.087 244.978 305.885 241.485 304.121 238.214C304.121 238.072 304.159 237.939 304.207 237.825Z\" fill=\"white\"/>\n<path d=\"M308.286 250.534C309.322 250.534 311.091 250.938 311.808 251.569C312.403 252.086 312.702 252.865 313.125 253.506L315.312 256.586L320.389 263.398L322.713 266.393C323.146 267.128 323.027 267.674 322.385 268.182L321.99 268.234C319.628 268.234 315.958 267.356 314.352 265.942C313.548 265.23 313.12 264.385 312.607 263.535L310.126 258.955C309.726 258.271 308.3 256.178 308.048 255.433C308.02 255.347 307.982 255.233 307.953 255.1C307.991 254.507 308.005 253.914 308.005 253.311C308.005 252.518 307.977 251.726 307.92 250.938C308.005 250.71 308.125 250.558 308.286 250.534Z\" fill=\"white\"/>\n<path d=\"M196.481 252.82C197.84 250.941 199.609 249.389 201.258 249.64C201.638 249.654 201.914 249.797 202.095 250.01C201.971 251.097 201.914 252.203 201.914 253.314L201.928 253.827L201.885 253.941C201.42 255.607 201.248 255.222 200.122 257.401C198.411 260.7 196.542 265.418 195.44 265.926C193.833 266.666 191.385 266.576 189.617 267.018C187.088 267.658 185.291 267.003 185.291 265.826C185.301 264.317 195.468 254.349 196.481 252.82Z\" fill=\"white\"/>\n<path d=\"M197.15 268.404C198.638 268.546 199.109 270.526 200.863 270.943C201.975 271.209 203.263 270.611 204.138 270.108C204.704 269.781 205.493 269.135 206.244 269.216C211.282 278.035 220.386 285.217 231.77 289.408C231.794 289.455 231.813 289.498 231.837 289.546C231.927 289.987 231.799 290.352 231.647 290.538C231.048 291.221 225.253 300.325 224.07 300.61C223.033 300.975 219.055 298.431 217.624 297.653C210.07 293.571 202.926 288.103 197.398 280.992C195.648 278.756 190.709 273.018 190.766 270.649C190.814 268.978 196.276 268.366 197.15 268.404Z\" fill=\"white\"/>\n<path d=\"M313.204 269.755C313.831 269.503 318.343 271.169 318.419 272.275C318.376 273.187 315.614 277.051 312.519 281.194C307.096 288.466 300.369 293.389 292.854 297.57C291.238 298.467 289.522 299.284 287.811 299.991L286.361 300.561C285.909 300.561 285.5 300.442 285.215 300.138C284.635 299.54 278.774 290.816 278.499 290.441C278.275 290.142 278.337 289.629 278.546 289.273C289.227 285.243 297.864 278.584 302.965 270.41C303.825 270.173 305.332 271.464 305.988 271.787C307.129 272.347 308.569 272.912 309.977 272.522C311.45 272.119 312.049 270.282 313.204 269.755Z\" fill=\"white\"/>\n<path d=\"M262.913 292.993C263.507 293.344 263.816 294.014 264.039 294.465C264.491 295.385 265.922 303.687 266.668 306.929C266.896 308.007 267.196 309.673 267.02 310.807C266.868 311.799 265.717 313.185 264.519 313.347C263.526 313.494 261.539 311.994 261.201 311.244C260.764 310.252 260.835 309.037 260.731 307.879C260.469 304.385 259.956 295.969 259.956 295.067C259.956 294.536 260.132 293.715 260.688 293.207C261.434 293.145 262.176 293.079 262.913 292.993Z\" fill=\"white\"/>\n<path d=\"M269.762 291.854C270.081 292.134 270.318 292.48 270.508 292.732C271.136 293.586 274.064 301.717 275.39 304.874C275.823 305.913 276.422 307.551 276.441 308.723C276.464 309.758 275.552 311.362 274.378 311.732C273.389 312.06 271.121 310.907 270.651 310.199C270.024 309.278 269.881 308.04 269.562 306.881C268.678 303.397 266.653 294.986 266.491 294.08C266.415 293.648 266.42 293.012 266.667 292.456C267.718 292.281 268.74 292.077 269.762 291.854Z\" fill=\"white\"/>\n<path d=\"M276.018 290.15C276.427 290.402 276.75 290.758 277.007 291.024C277.729 291.793 281.632 299.511 283.334 302.477C283.88 303.46 284.684 305.007 284.855 306.17C284.993 307.191 284.285 308.89 283.163 309.412C282.226 309.849 279.83 308.98 279.274 308.34C278.542 307.499 278.252 306.289 277.796 305.178C276.489 301.827 273.456 293.725 273.185 292.842C273.038 292.372 272.966 291.627 273.242 290.991C274.178 290.729 275.11 290.454 276.018 290.15Z\" fill=\"white\"/>\n<path d=\"M256.051 293.429C256.593 293.861 256.812 294.554 256.983 295.019C257.32 295.997 257.734 304.412 258.067 307.726C258.167 308.813 258.266 310.512 257.952 311.608C257.672 312.577 256.37 313.811 255.162 313.83C254.155 313.844 252.358 312.126 252.125 311.338C251.801 310.298 252.034 309.102 252.063 307.93C252.234 304.436 252.738 296.02 252.852 295.133C252.914 294.62 253.17 293.87 253.731 293.429C254.15 293.438 254.558 293.438 254.958 293.438C255.324 293.438 255.69 293.438 256.051 293.429Z\" fill=\"white\"/>\n<path d=\"M249.71 293.246C250.147 293.745 250.252 294.452 250.337 294.922C250.523 295.942 249.61 304.311 249.429 307.643C249.348 308.73 249.182 310.424 248.702 311.459C248.27 312.37 246.791 313.386 245.603 313.215C244.595 313.078 243.107 311.089 242.993 310.277C242.841 309.195 243.25 308.056 243.459 306.907C244.177 303.48 246.002 295.244 246.249 294.385C246.368 293.958 246.667 293.389 247.138 293.009C247.989 293.099 248.849 293.18 249.71 293.246Z\" fill=\"white\"/>\n<path d=\"M243.32 292.465C243.857 293.068 243.834 293.932 243.843 294.492C243.843 295.527 241.49 303.61 240.725 306.852C240.459 307.92 240.002 309.553 239.346 310.498C238.766 311.314 237.136 312.059 235.995 311.684C235.035 311.371 233.899 309.164 233.927 308.338C233.965 307.251 234.569 306.197 234.987 305.101C236.28 301.849 239.508 294.06 239.902 293.253C240.107 292.854 240.497 292.332 241.043 292.033C241.785 292.199 242.55 292.337 243.32 292.465Z\" fill=\"white\"/>\n<path d=\"M237.064 291.096C237.444 291.76 237.287 292.558 237.211 293.085C237.059 294.101 233.465 301.728 232.201 304.814C231.773 305.825 231.06 307.367 230.271 308.189C229.567 308.915 227.832 309.39 226.763 308.844C225.869 308.383 225.099 306.024 225.256 305.212C225.46 304.149 226.221 303.2 226.805 302.184C228.593 299.175 232.999 291.988 233.517 291.248C233.732 290.944 234.088 290.579 234.535 290.355C235.367 290.621 236.217 290.863 237.064 291.096Z\" fill=\"white\"/>\n<path d=\"M203.251 237.526C204.13 237.308 205.88 236.638 206.203 237.497C204.33 240.777 203.033 244.28 202.386 247.94C201.706 248.334 199.995 247.342 198.241 246.606C195.869 245.595 199.405 243.587 200.637 241.774C201.302 240.792 202.405 238.2 203.251 237.526Z\" fill=\"white\"/>\n<path d=\"M202.167 257.365C202.647 260.844 203.688 264.181 205.247 267.333C204.9 267.974 201.406 269.298 199.519 267.708C198.454 266.393 200.959 257.213 202.167 257.365Z\" fill=\"white\"/>\n<path d=\"M443.695 197.867C444.556 197.867 445.316 197.867 445.991 198.214C446.923 198.688 449.675 201.413 449.646 202.509C449.627 203.093 446.191 204.166 444.646 204.75C443.495 205.267 440.905 206.302 440.463 206.444C440.173 206.549 438.114 206.568 437.772 206.558C437.306 206.573 434.098 206.606 432.752 206.606C432.21 206.625 422.437 206.881 419.115 206.881C415.421 206.881 411.794 206.967 408.115 206.967C407.292 206.967 403.09 207.033 402.843 207.061H387.076H383.658L382.313 207.114L381.471 207.166H371.317C370.547 207.166 365.414 207.318 363.122 207.451C359.961 207.712 355.303 208.106 355.098 208.12C354.48 208.12 353.244 208.353 353.059 207.664C352.864 206.929 354.39 206.582 354.87 206.492C360.522 205.381 366.193 204.028 372.591 203.231C383.235 201.897 388.359 201.736 390.094 201.223C391.102 200.915 390.898 199.604 390.094 199.505C378.681 198.161 353.154 203.16 349.489 203.919C342.682 205.386 337.639 205.751 335.961 205.766H320.089C311.261 205.751 307.439 206.72 306.836 206.838C305.129 207.228 303.518 207.764 302.001 208.547C298.788 210.194 296.744 212.226 298.099 216.08C298.579 216.911 299.035 218.055 299.501 218.885C300.594 221.055 302.001 223.727 303.137 225.849C303.96 227.358 304.468 229.252 304.468 231.146L304.012 233.5C303.984 233.904 302.995 235.641 302.477 235.332C302.424 235.295 302.334 235.195 302.215 235.062C301.592 234.151 300.932 233.253 300.228 232.385C300 232.067 299.819 231.81 299.738 231.716C298.916 230.643 301.293 229.176 301.074 227.814C300.628 225.113 296.654 219.944 293.668 217.48C291.919 216.037 290.298 214.124 288.744 212.359C288.102 211.481 287.384 210.754 286.733 209.886C286.162 209.117 285.896 208.637 285.663 207.697C285.212 205.823 286.338 204.683 287.55 203.72C288.273 203.145 289.642 202.291 290.759 201.835C293.773 200.597 300.841 199.343 305.024 198.798C306.412 198.66 309.806 198.256 312.345 198.204C315.178 198.204 317.878 198.29 320.531 198.494C325.702 198.897 330.756 199.861 336.132 199.937C343.956 200.06 351.486 199.571 359.077 199.206C362.462 199.044 366.031 198.821 369.654 198.517C375.211 198.043 392.152 198.256 394.653 198.413C395.884 198.484 407.102 198.945 412.773 199.381C414.033 199.476 415.055 199.595 415.868 199.737C418.359 199.685 420.83 199.794 423.269 199.647C427.828 199.358 432.401 198.854 436.902 198.494L443.695 197.867Z\" fill=\"white\"/>\n<path d=\"M129.901 197.425C137.136 197.425 143.534 198.032 150.522 198.369C154.11 198.531 157.585 198.607 161.174 198.773C164.792 198.944 168.504 199.219 172.183 199.219C178.781 199.219 184.999 198.792 191.421 198.493L196.36 198.478C199.44 198.426 202.844 198.298 205.958 198.597C207.897 198.777 209.855 198.792 211.733 199.01C214.286 199.304 218.697 199.826 220.551 200.662C222.262 201.421 223.508 202.575 224.164 203.301C225.423 204.687 227.301 206.851 226.25 208.484C225.818 209.306 224.615 210.502 223.988 211.223C223.151 212.158 216.615 217.579 214.989 219.886C213.516 221.941 213.088 223.488 212.18 225.102C210.939 227.177 212.303 228.719 211.847 229.934C210.497 231.368 209.257 232.863 208.149 234.43C207.906 234.562 207.692 234.605 207.521 234.482C206.399 233.699 206.618 232.023 206.889 229.849C207.008 228.211 208.325 224.827 208.805 223.954C209.727 222.216 212.703 218.571 212.94 217.911C214.847 212.576 209.537 209.277 205.501 207.962C204.161 207.526 202.82 207.027 201.413 206.771C196.213 205.831 190.642 205.935 185.032 205.76C181.177 205.641 177.113 205.489 173.187 205.489L164.711 205.47C162.006 205.257 159.268 205.1 156.744 204.502C152.418 203.477 148.791 202.537 144.466 201.583C140.786 200.776 136.812 200.073 132.881 199.826C130.205 199.66 125.546 199.366 122.77 199.366C120.726 199.366 105.586 199.209 103.347 199.831C102.572 199.983 102.696 201.44 103.219 201.568C106.128 202.399 116.928 202.636 124.087 202.39C128.294 202.594 132.995 203.116 136.974 203.685C142.122 204.416 146.875 205.352 151.648 206.861L156.744 208.19C157.585 208.451 158.683 209.011 157.533 209.799C154.382 209.799 151.467 209.187 148.273 209.139C140.23 209.139 128.627 208.897 120.56 208.897C119.719 208.845 80.611 208.427 75.943 208.162C70.7475 207.863 66.0651 205.375 64.3158 204.516C63.6503 204.222 61.6918 202.703 61.8109 202.404C62.1862 201.44 64.3158 197.809 65.9845 197.676C69.5211 198.008 73.8799 198.478 77.5261 198.64C77.5261 198.64 103.647 198.35 104.417 198.293C108.353 197.985 117.703 197.581 121.744 197.51C123.982 197.472 127.771 197.33 129.901 197.425Z\" fill=\"white\"/>\n<path d=\"M308.132 259.171C309.34 259.019 311.854 269.419 310.257 270.207C308.641 271.066 304.795 269.096 304.349 268.574C304.263 268.484 304.216 268.374 304.206 268.26C305.675 265.498 306.744 262.593 307.367 259.569C307.576 259.356 307.814 259.237 308.132 259.171Z\" fill=\"white\"/>\n<path d=\"M255.868 198.23C242.786 198.23 228.758 201.923 228.235 202.721C227.023 204.624 229.628 204.548 229.562 207.192C229.481 210.429 226.961 212.599 226.087 213.534C222.754 217.065 218.505 218.864 215.567 222.809C215.343 223.103 215.125 224.432 215.424 224.84C216.199 225.875 218.02 224.731 218.457 224.385C224.637 219.557 230.436 217.621 237.443 215.447C239.183 214.901 248.01 213.059 259.399 213.548C269.467 213.98 278.751 216.609 286.832 221.347C290.06 223.236 292.94 225.585 296.002 228.125C297.114 229.06 297.984 227.693 298.022 227.185C298.065 226.596 297.585 225.766 297.281 225.272C294.956 221.394 289.827 217.891 286.271 213.724C284.513 211.659 283.633 210.914 282.972 209.732C280.8 206.062 284.123 205.854 283.705 204.173C283.381 202.835 270.494 198.23 255.868 198.23Z\" fill=\"white\"/>" },
  jaguar: { name: "Jaguar", word: "JAGUAR", country: "UK", flag: "\ud83c\uddec\ud83c\udde7", tone: "cool", clue: "Sleek silver jaguar leaping forward!", vb: "0 0 512 512", zoom: "120 140 272 232", art: "<path d=\"M84.6748 195.676C84.8042 195.487 85.3284 193.534 87.9837 193.286C87.9837 193.286 89.3181 193.192 90.8568 193.68C90.8568 193.68 89.9786 196.114 86.3769 196.551L84.3684 196.755L84.6748 195.676ZM439.672 306.855C438.759 309.288 434.885 312.283 430.365 313.938C425.605 315.606 415.57 315.657 410.443 313.857C410.443 313.857 409.347 312.626 405.813 311.467C397.426 308.822 394.689 306.993 390.467 302.752C387.458 299.815 384.129 296.041 380.97 292.492C379.513 290.896 376.054 287.238 369.933 286.101C363.615 284.95 348.017 283.675 342.25 281.452C338.397 280.009 333.753 277.225 328.048 268.022C325.291 263.613 323.187 262.324 319.211 259.627C319.211 259.627 322.254 262.185 323.854 265.304C326.128 269.822 327.258 273.05 328.497 275.477C329.811 277.925 331.241 280.031 333.542 282.006C336.368 284.454 338.226 284.986 341.447 285.708C344.49 286.349 354.982 286.859 363.962 287.201C372.8 287.602 376.592 290.51 379.336 292.987C381.889 295.261 385.919 301.826 388.779 304.523C392.564 308.071 392.66 308.166 397.065 311.066C399.311 312.553 401.272 313.559 403.077 314.236C407.182 316.801 405.493 321.225 405.493 321.225C404.302 324.766 400.115 326.019 395.226 325.298C387.873 324.591 381.507 318.018 376.17 313.311C373.222 310.724 372.126 309.412 366.475 305.208C357.848 298.788 337.457 299.342 337.457 299.342L322.594 299.21C293.611 299.662 282.997 274.733 280.076 269.465C279.068 267.658 278.156 266.171 277.25 264.976C275.916 263.009 268.611 252.858 260.829 249.272C260.829 249.272 268.304 256.195 267.521 259.97C265.962 259.97 264.09 260.05 261.938 260.145C232.717 261.048 226.61 259.292 221.973 258.301C217.35 257.332 209.684 254.869 202.106 251.145C202.106 251.145 202.937 243.487 199.941 237.096C199.941 237.096 224.063 246.168 243.263 243.581C243.263 243.581 212.278 241.985 192.942 225.531C192.942 225.531 197.708 242.918 193.963 250.242C193.963 250.242 188.864 263.482 162.842 254.643C162.842 254.643 150.818 249.637 141.532 249.637C141.532 249.637 134.533 249.957 133.675 253.841C133.675 253.841 133.212 255.7 135.05 256.625C135.05 256.625 137.1 257.237 136.099 258.869C134.533 261.529 132.354 263.54 130.155 264.699C122.884 264.349 123.455 257.98 123.455 257.98C123.592 255.7 124.293 254.126 124.872 252.588C129.481 241.687 145.508 240.076 145.508 240.076C162.604 238.269 180.51 242.67 180.51 242.67C167.696 239.391 163.319 236.994 159.697 233.737C154.726 229.35 150.144 214.521 150.144 214.521C148.184 221.8 150.621 229.117 152.255 232.899C149.845 228.745 146.345 225.247 143.309 222.595C135.37 215.861 123.939 213.668 123.939 213.668C120.657 213.056 119.35 209.398 119.35 209.398C115.081 201.025 110.302 200.668 110.302 200.668C112.671 204.137 112.426 208.866 112.426 208.866C112.426 217.581 101.9 220.481 101.9 220.481C94.0432 228.832 92.6747 228.679 91.1428 228.781C89.5905 228.876 88.4875 227.186 88.4875 227.186C87.9633 226.413 88.7939 225.692 88.7939 225.692C90.1556 224.781 91.3743 223.659 91.3743 223.659C99.0405 217.049 100.116 213.705 99.4899 209.15C98.2644 199.961 91.313 200.639 91.313 200.639C88.0654 200.639 86.4654 203.284 86.4654 203.284C85.2263 204.88 82.4621 209.864 82.4621 209.864C80.0519 214.142 77.8868 213.515 77.8868 213.515C75.2316 213.705 73.298 211.139 73.298 211.139L73.0256 210.855C71.0716 208.596 72.7805 205.842 72.7805 205.842C76.0009 199.699 81.6315 199.109 82.3531 199.036C83.1633 198.999 85.7097 198.824 85.7097 198.824C92.0892 198.307 96.1742 191.843 96.1742 191.843C93.5121 190.474 88.7939 191.195 88.7939 191.195C84.1097 191.501 82.8842 196.806 82.8842 196.806C78.9149 197.403 79.0783 194.117 79.9021 193.243C80.6034 192.412 82.9863 188.258 98.4074 185.788C98.4074 185.788 106.598 184.024 121.107 185.752C121.638 185.81 122.114 186.32 121.454 187.172C119.622 189.49 113.924 194.532 104.732 192.062C104.732 192.062 104.589 196.012 114.598 197.928C114.598 197.928 123.592 200.02 138.291 212.604C138.291 212.604 131.203 198.54 118.846 194.212C118.846 194.212 117.954 193.629 118.744 192.718C118.744 192.718 124.592 187.136 134.887 187.704C134.887 187.704 168.908 189.584 188.067 210.935C188.067 210.935 187.386 207.365 184.486 202.22L184.227 201.164C184.227 201.164 184.486 200.253 187.774 200.952C187.774 200.952 199.941 203.116 228.162 214.142C228.162 214.142 249.275 222.048 260.829 227.171C278.142 234.815 321.553 253.637 348.97 269.88C353.818 272.722 374.243 283.485 374.243 283.485C389.494 293.614 403.546 300.937 403.546 300.937C417.313 307.751 427.382 304.617 427.382 304.617C430.569 303.328 436.683 299.815 439.093 302.3C440.318 303.612 440.346 305.273 439.672 306.855ZM443.083 301.163C441.347 296.667 435.491 297.768 435.491 297.768C432.816 297.921 429.493 300.937 424.789 301.921C414.807 304.144 407.155 300.5 407.155 300.5C392.312 293.439 382.345 285.737 375.836 281.78C369.3 277.757 345.219 264.262 321.165 251.313C321.165 251.313 293.577 236.185 252.733 218.171C252.733 218.171 174.008 180.002 117.355 180.002C117.355 180.002 87.9837 179.565 78.0639 191.683C78.0639 191.683 76.2937 193.221 77.1447 195.123L76.8996 196.012C76.8996 196.012 72.5354 199.072 68.9746 203.474C68.9746 203.474 67.0751 205.558 68.5797 208.676C68.5797 208.676 70.4725 212.203 71.6503 213.705C72.9235 215.213 75.3337 217.836 79.0443 217.45C80.6579 217.275 80.6783 216.845 80.6783 216.845C82.3804 218.682 85.3284 218.82 85.3284 218.82C85.0493 217.647 83.9395 215.439 83.8306 214.142C83.7353 212.713 84.2459 211.314 84.2459 211.314C84.8859 209.777 86.0297 207.766 87.1871 206.796C88.2424 205.944 90.8568 205.011 92.7768 206.476C94.3223 207.613 95.9836 211.314 94.1385 216.291C94.1385 216.291 92.0075 220.146 90.0807 220.598L89.5632 220.634C88.4399 220.598 85.9616 219.119 85.9616 219.119C85.9616 219.119 85.8527 219.41 86.1318 220.758C86.2816 221.509 86.5063 222.362 86.7173 223.017L86.1999 223.484C86.1999 223.484 84.634 224.781 85.3284 226.748C85.3284 226.748 86.8739 232.862 91.0951 232.862C94.8329 232.957 97.9376 229.182 97.9376 229.182C105.999 219.92 117.355 218.645 117.355 218.645C129.923 217.734 147.836 231.499 152.738 235.456C134.131 235.216 126.628 242.896 126.628 242.896C116.191 251.582 120.235 262.098 120.235 262.098C120.95 264.357 123.129 266.047 124.538 266.71C126.478 267.599 128.133 267.658 129.631 267.468C130.761 267.337 131.98 266.9 132.558 266.441C134.015 265.544 136.555 263.766 137.78 261.886C138.584 260.924 139.428 258.622 138.863 256.406C138.863 256.406 138.516 254.643 140.061 254.264C140.061 254.264 144.95 252.916 154.924 257.66C154.924 257.66 165.722 264.357 179.761 265.683C179.761 265.683 195.706 267.468 199.56 258.192C199.56 258.192 208.724 262.214 222.157 263.861C222.157 263.861 235.181 265.304 256.403 263.577C260.59 263.234 265.506 263.628 265.506 263.628C272.253 264.473 276.576 268.248 278.299 271.221C285.216 283.274 293.55 306.927 327.442 305.966L342.849 305.528C352.156 305.528 359.761 305.645 367.203 309.871C370.464 311.715 379.097 320.882 384.415 323.986C400.074 335.274 409.197 330.013 409.197 330.013C414.569 326.682 414.12 320.787 412.806 317.428C411.192 316.896 432.237 320.751 441.278 308.166C443.369 305.317 443.75 302.737 443.083 301.163Z\" fill=\"white\"/>" },
  suzuki: { name: "Suzuki", word: "SUZUKI", country: "Japan", flag: "\ud83c\uddef\ud83c\uddf5", tone: "warm", clue: "Sharp bright crimson geometric S!", vb: "0 0 220.417 220.256", zoom: "40 40 140 140", art: "<path d=\"m86.161 49 46.927 31.517c9.723 6.53 19.678 12.91 36.83 12.91 26.7 0 50.48-19.403 50.48-19.403L110.183 0S98.156 13.223 60.411 36.732C20.781 61.417 0 68.585 0 68.585L142.248 164.2l-9.352 6.125-45.634-30.65c-9.676-6.498-19.668-12.903-36.822-12.903-26.699 0-50.43 19.456-50.43 19.456l110.222 74.028s12.028-13.224 49.773-36.733c39.63-24.685 60.412-31.853 60.412-31.853L76.822 55.133Z\" class=\"st0\" style=\"fill:#de0039;stroke-width:7.98271\"/>" },
  peugeot: { name: "Peugeot", word: "PEUGEOT", country: "France", flag: "\ud83c\uddeb\ud83c\uddf7", tone: "warm", clue: "Golden roaring lion inside a dark shield!", vb: "24 0 124 114", zoom: "42 22 88 76", art: "<path d=\"M86.11 8.79c14.14 0 28.82 1.21 43.72 3.78.22 5.97.47 15.2.05 23.04-.95 17.47-4.79 31.02-12.1 42.67-7.29 11.61-18.57 21.59-31.67 27.52-13.1-5.93-24.38-15.91-31.67-27.52-7.31-11.64-11.15-25.2-12.1-42.67-.43-7.83-.17-17.07.05-23.04C57.29 10 71.97 8.79 86.11 8.79m0 1.68c-13.94 0-28.1 1.19-42.09 3.53-.31 8.86-.31 15.91 0 21.52.93 17.17 4.7 30.47 11.85 41.86s17.87 20.8 30.25 26.56c12.38-5.76 23.1-15.17 30.25-26.56s10.91-24.69 11.85-41.86c.31-5.61.31-12.66 0-21.52-14.01-2.34-28.17-3.53-42.11-3.53m-.12 51.01s.28 1.63.36 2.11c.05.27.06.34-.01.6-.22.85-1.24 5.32-2.05 9.89l-.13.72c-.33 1.93-.62 3.84-.79 5.47-.09.93-.06 1.15.18 1.98.7 2.33 3.27 8.42 3.76 9.53.05.12.09.25.1.38l.19 1.44c-.82-1.25-5.3-9.48-7.06-14.04-.21-.54-.25-.8-.02-1.79 1.23-5.23 4.54-14.14 5.47-16.29m-6.53-12.66s.34 1.12.68 2.33l.12.43c.21.79.4 1.57.46 2.06.06.47.05.6-.11 1.06-.41 1.09-1.16 2.84-1.96 4.63l-.35.77c-.98 2.17-1.98 4.27-2.47 5.18-.24.45-.46.74-.91 1.2-1.02 1.04-2.99 3.02-4.2 4.12-.44.4-.56.74-.65 1.26-.14.83-.29 2.26-.33 2.99-.03.65.07.95.43 1.59 2.14 3.82 9.28 12.61 11.32 14.45.15.13.26.22.57.43.3.2 1.27.83 1.27.83.04.03.07.06.1.1l.35.62s-.03-.02-.09-.05l-.15-.08c-.12-.06-.28-.14-.47-.24l-.45-.23c-.7-.35-1.52-.77-1.96-1-.18-.1-.35-.21-.5-.34-2.38-1.98-9.69-10.53-11.83-14.11-.54-.89-.59-1.18-.52-2.02.13-1.57.34-3.55.53-4.41.11-.52.23-.83.63-1.29 1.34-1.55 2.98-3.59 4.58-5.69l.56-.74c2.42-3.22 4.65-6.44 5.48-8.08.19-.37.21-.5.21-.86.01-1.02-.32-3.01-.4-3.52-.01-.08-.02-.16-.01-.24zm19.93-1.92.62.27c.18.08.35.19.49.34 3.79 3.95 6.81 8.05 7.42 9.14.12.21.2.42.23.65.68 5.77.1 11.88-1.29 17.19-.13.48-.27.72-.73 1.07-1.48 1.12-3.7 2.9-5.9 4.71l-.69.57c-2.65 2.2-5.17 4.35-6.24 5.34q-.405.375-.69.84c-.5.82-1.27 2.22-1.64 2.92l-.1.2c-.08.14-.12.22-.12.22-.5-1.09-1.59-3.75-1.96-4.82-.12-.35-.14-.53-.01-1 .61-2.23 3.48-8.7 4.04-9.88v.48c0 .07-.01.14-.03.2-.25.77-1.8 5.87-2.11 8.08-.07.49-.06.63 0 1.11.14 1.03.76 2.93.76 2.93s.37-.76.71-1.28c.17-.25.27-.38.54-.65 1.38-1.37 3.74-3.48 6.2-5.61l.87-.75c1.89-1.62 3.77-3.2 5.26-4.4.39-.31.53-.52.62-1.12.43-2.93.55-8.19.29-12.02-.05-.72-.28-1.42-.69-2.02-.93-1.38-2.05-2.69-3.74-4.37-.24-.24-.41-.55-.47-.88-.54-2.64-1.64-7.46-1.64-7.46M67.38 53c.24-.08.49-.08.73-.03 1.08.26 3.36.82 5.09 1.26.24.06.54.29.67.5l.38.63c.13.22.14.49.02.72-.31.61-.76 1.43-1.23 2.28l-.36.64a86 86 0 0 1-1.69 2.89c-.25.39-.38.57-.82.72-1.7.6-3.81 1.31-5.06 1.72-.26.08-.34.24-.29.52.09.52.38 2.28.49 2.79.04.19.19.34.47.29.74-.14 2.71-.62 2.71-.62s-.58.54-.93.86c-.06.06-.14.1-.22.13-.54.18-1.85.55-2.26.64-.32.07-.52-.06-.6-.42 0 0-.56-2.38-.76-3.2-.03-.12-.06-.23-.1-.35-.15-.47-.52-1.39-.72-1.88-.02-.06-.04-.12-.03-.18.01-.55.11-1.78.11-1.78s1.21 1.13 1.79 1.54c.13.09.21.11.37.07.8-.21 2.65-.82 3.66-1.2.23-.09.43-.23.59-.42 1.05-1.27 2.36-3.24 3.12-4.73.1-.2.12-.44.06-.66l-.16-.54c-.05-.16-.21-.34-.37-.39-1.79-.68-3.19-1.19-4.85-1.75zm35.33-15.35c.39-.14.82-.13 1.21.03 2.99 1.26 8.03 4.22 10.83 6.3.27.2.38.34.45.67.66 2.99.91 7.62.49 11.51-.03.28-.09.45-.23.75-1.77 3.63-3.77 7.05-5.87 9.68v-.04c.03-.28.18-1.86.19-2.72 0-.1.05-.19.12-.24.39-.3.93-.73 1.23-1 .15-.13.23-.22.31-.35.86-1.38 2.39-4.28 3-6.03.15-.43.21-.88.17-1.33-.2-2.43-.58-5.8-1.15-7.99-.1-.37-.34-.69-.69-.87-.49-.25-1.45-.69-3.64-1.57-.3-.12-.59-.29-.84-.5-1.43-1.21-3.68-3.01-5.07-4.06-.41-.3-.93-.42-1.43-.3-1.02.23-2.31.55-3.04.75-.25.07-.35.07-.6.04-.13-.02-.3-.03-.49-.05l-.27-.02c-.32-.03-.62-.05-.73-.06h-.05c2.39-1.11 4.67-2.07 6.1-2.6M71.05 57.29c-.74 1.22-1.63 2.52-2.3 3.33-.09.11-.2.19-.34.24-.73.27-1.96.69-2.85.96zm-9.8-1.6-.44 3.02-1.49-1.75c.27-.59 1.06-1.14 1.93-1.27m8.02-17.13-.41.5-.07.07c-.36.26-1.87 1.42-2.27 1.74-.12.09-.16.17-.19.32-.09.51-.24 1.48-.29 2.02-.01.16-.08.24-.24.3-.7.28-1.53.58-2.2.85-.14.06-.18.08-.27.14-.07.05-.96.85-.96.85s1.94-.48 2.65-.64c.17-.04.24-.03.4.05.15.07.39.16.52.21.2.07.3.07.52.02.8-.18 2.15-.5 2.86-.69.37-.1.58-.2.89-.42.34-.24 1.21-.89 1.21-.89s-.02.11-.03.18a.3.3 0 0 1-.06.13c-.18.21-.49.56-.64.72-.35.36-.56.49-1 .68-2.03.85-5.51 2.17-8.12 3.07a.8.8 0 0 0-.37.24c-.14.14-.32.34-.32.34s2.13.15 2.78.23c.21.02.36.09.52.23.53.46 2.3 2.28 2.83 2.91 0 0-5.02.84-7.35 1.41-.29.07-.43.25-.5.48-.19.68-.65 2.85-.65 2.85s-.16-.05-.39-.18c-.15-.09-.23-.16-.4-.34-.55-.58-1.46-1.7-1.89-2.34-.13-.19-.18-.43-.02-.63.47-.58 1.42-1.64 1.94-2.19.06-.06.13-.16.2-.31.18-.35.41-1.24.49-1.56l.03-.1v-.01l-.01.01-.1.06c-.13.08-.34.21-.43.27-.13.09-.17.12-.23.24-.08.18-.23.46-.35.65-.04.06-.14.16-.19.2-.67.51-1.4 1.06-1.93 1.43-.04.02-.08.01-.11-.02-.07-.07-.35-.39-.4-.46a.34.34 0 0 1-.06-.2c0-.13.01-.37.02-.54.02-.21.07-.3.33-.56.28-.29.59-.6.91-.91.79-.66 2.77-2.28 6.32-4.81.07-.05.13-.1.18-.17.37-.5 1.43-1.88 1.69-2.2.04-.05.08-.09.12-.13.42-.33.62-.47 1.05-.74 1-.6 2.91-1.73 3.99-2.36m21.62-1.12c.15-.03.3 0 .44.06l1.04.5c.1.05.18.14.2.25.14.59.31 1.38.43 2.05.05.28 0 .56-.15.81-.43.75-1.31 2.09-1.8 2.81-.11.16-.12.36-.09.55.22 1.24 1.16 5.55 1.16 5.55l-.59-.53a.8.8 0 0 1-.24-.37c-.42-1.22-1.2-3.77-1.56-5.01-.06-.2-.01-.42.12-.59.61-.74 1.5-1.93 2.02-2.68.15-.21.19-.45.11-.62-.12-.25-.32-.62-.51-.96a.48.48 0 0 0-.24-.2l-.7-.23a.55.55 0 0 0-.38.01c-1.53.56-3.59 1.36-4.85 1.88-.18.08-.26.08-.48.05-.37-.05-1.43-.24-1.95-.34-.09-.02-.14-.12-.09-.21l.62-1.07c.08-.14.22-.25.39-.28 1.97-.47 4.6-.99 7.1-1.43m-22.01 4.92c.09-.01.18.04.22.13.12.29.09.62-.03.89-.05.11-.19.22-.31.25l-.99.22c-.06.01-.11-.03-.11-.1l.09-1.17a.17.17 0 0 1 .15-.15zm11.3-7.49c.11 0 .19.12.13.22l-2.42 4.17c-.13.25-.36.43-.63.51l-4.54 1.42c-.53.16-.97.25-1.52.29-1.01.08-4 .17-4 .17l.07-.14c.03-.07.09-.12.15-.15l1.41-.6a.6.6 0 0 0 .27-.2l2.18-2.69c.12-.14.27-.28.43-.37 1.44-.76 4.01-1.9 5.81-2.5.17-.06.4-.09.58-.09zm-2.43-4.84c5.01-.44 11.78-.56 18.26-.07.37.03.73.11 1.07.26 2.12.89 5.88 2.85 10.07 5.24.18.11.36.23.52.37 1.11.98 3.92 3.85 3.92 3.85l-.88-.17a.85.85 0 0 1-.34-.14c-1.77-1.19-4.36-2.74-6.53-3.84-.26-.13-.54-.21-.82-.24-1.05-.11-2.48-.21-3.41-.25-.46-.02-.77-.1-1.22-.32-.86-.44-2.94-1.38-3.98-1.78-.44-.17-.67-.21-1.11-.2-1.78.03-5.84.16-7.92.28-.07 0-.14 0-.21-.01l-.99-.15c2.8-.48 9.73-1.1 12.6-1.25l-1.17-.39c-.23-.07-.46-.11-.7-.12-.62-.01-2.01-.04-3.8-.04h-.61c-2.72.01-6.22.07-9.45.32-.28.02-.56.09-.82.2-1.3.57-4.49 2.3-7.68 4.07l-.71.39c-.82.46-1.64.92-2.42 1.35 0 0 .4-.51.47-.61.07-.09.09-.1.18-.16.13-.08.57-.37 1.01-.67l.33-.22c.26-.18.5-.34.63-.43.07-.04.11-.08.19-.14.96-.72 2.48-2 3.38-2.8.2-.18.38-.39.52-.62.29-.47.61-.99.81-1.27.17-.24.45-.41.81-.44\" fill=\"#fde047\"/>" },
};
function carLogoSvg(id, opts = {}){
  const br = CAR_BRANDS[id] || CAR_BRANDS.audi;
  const vb = opts.zoom ? br.zoom : br.vb;
  return `<svg viewBox="${vb}" class="${opts.silhouette ? "car-silhouette-svg" : ""}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${br.art}</svg>`;
}

const GAMES = [
  { id: "dive",       title: "Deep Dive Rescue",    skill: "Driving & steering", host: "barnacles", hostName: "Captain Barnacles",
    sticker: "whale", time: "2 min", thumb: "thumb-dive",
    say: "Help Captain Barnacles! Drag the Gup-A to collect all the stars." },
  { id: "count",      title: "Count the Cookies",   skill: "Counting 1–10", host: "peso", hostName: "Peso",
    sticker: "starfish", time: "2 min", thumb: "thumb-count",
    say: "Tap each fish cookie to count it. Then tap the right number!" },
  { id: "silhouette", title: "Who's Hiding?",       skill: "Sea creatures", host: "inkling", hostName: "Professor Inkling",
    sticker: "seahorse", time: "2 min", thumb: "thumb-silhouette",
    say: "A sea friend is hiding in shadow. Can you guess who it is?" },
  { id: "hide",       title: "Find Irving!",        skill: "Looking & searching", host: "kwazii", hostName: "Kwazii",
    sticker: "squid", time: "2 min", thumb: "thumb-hide",
    say: "Irving is hiding! Tap the seaweed, rocks and shells to find him." },
  { id: "feed",       title: "Feed Irving",         skill: "Waiting your turn", host: "inkling", hostName: "Professor Inkling",
    sticker: "octopus", time: "2 min", thumb: "thumb-feed",
    say: "Tap the cookie when Irving's mouth is wide open!" },
  { id: "memory",     title: "Octo-Alert!",         skill: "Memory & listening", host: "dashi", hostName: "Dashi",
    sticker: "jellyfish", time: "2 min", thumb: "thumb-memory",
    say: "Watch and listen… then copy Dashi's light pattern!" },
  // --- four level-5 adventures (more steps, still impossible to fail) ---
  { id: "wash",       title: "Wash the Gup-A!",     skill: "Scrubbing clean", host: "tweak", hostName: "Tweak",
    sticker: "penguin", time: "3 min", thumb: "thumb-wash",
    say: "Oh no, the Gup-A is covered in ink! Rub the spots to wash it clean." },
  { id: "cables",     title: "Connect the Cables",  skill: "Matching plugs", host: "tweak", hostName: "Tweak",
    sticker: "crab", time: "3 min", thumb: "thumb-cables",
    say: "Help Tweak! Tap a plug, then tap the matching socket." },
  { id: "bubbles",    title: "Turtle Bubble Rings", skill: "Spotting & tapping", host: "inkling", hostName: "Professor Inkling",
    sticker: "turtle", time: "3 min", thumb: "thumb-bubbles",
    say: "Pop the bubbles with the starfish inside. Turtle is watching!" },
  { id: "teeth",      title: "Shark Smile Check",   skill: "Careful looking", host: "peso", hostName: "Peso",
    sticker: "shark", time: "3 min", thumb: "thumb-teeth",
    say: "Tap each dirty tooth to make the friendly shark smile sparkly!" },
  // --- levels 11-15: five more gentle ocean adventures ---
  { id: "treasure",   title: "Treasure Chest Sort", skill: "Color matching", host: "kwazii", hostName: "Kwazii",
    sticker: "narwhal", time: "2 min", thumb: "thumb-treasure",
    say: "Ahoy! Tap the chest that matches each shiny treasure!" },
  { id: "sizes",      title: "Line Them Up!",       skill: "Small to big", host: "barnacles", hostName: "Captain Barnacles",
    sticker: "clownfish", time: "2 min", thumb: "thumb-sizes",
    say: "Help Captain Barnacles! Tap the sea friends from smallest to biggest." },
  { id: "photo",      title: "Snap the Sea Friend!",skill: "Camera timing", host: "dashi", hostName: "Dashi",
    sticker: "dolphin", time: "2 min", thumb: "thumb-photo",
    say: "Wait until the right sea friend swims into the camera frame, then tap Snap!" },
  { id: "oddone",     title: "Spot the Different One!", skill: "Careful looking", host: "inkling", hostName: "Professor Inkling",
    sticker: "manta", time: "2 min", thumb: "thumb-oddone",
    say: "Look closely at the sea friends! Tap the one that is different." },
  { id: "catch",      title: "Catch the Pearls!",   skill: "Drag & catch", host: "tweak", hostName: "Tweak",
    sticker: "otter", time: "2 min", thumb: "thumb-catch",
    say: "Drag the basket left and right to catch the falling ocean pearls!" },
  { id: "hello", title: "Sea Friend Riddles", skill: "Ocean knowledge", host: "barnacles", hostName: "Captain Barnacles", sticker: "seal", time: "3 min", thumb: "thumb-dive", say: "Listen to the clue and find the sea friend it describes." },
  { id: "colors", title: "Colour Lab", skill: "Mixing colours", host: "dashi", hostName: "Dashi", sticker: "beluga", time: "3 min", thumb: "thumb-count", say: "Which colour do the two paints make together?" },
  { id: "bubblesort", title: "Bubble Addition", skill: "Adding groups", host: "peso", hostName: "Peso", sticker: "orca", time: "3 min", thumb: "thumb-bubbles", say: "Count both groups of bubbles and add them together." },
  { id: "shapes", title: "Shape Detective", skill: "Shape properties", host: "tweak", hostName: "Tweak", sticker: "puffer", time: "3 min", thumb: "thumb-cables", say: "Use the clue about sides and corners to identify the shape." },
  { id: "matching", title: "Find My Twin", skill: "Careful matching", host: "inkling", hostName: "Professor Inkling", sticker: "lobster", time: "3 min", thumb: "thumb-silhouette", say: "Look carefully at the sea friend and find its match among four choices." },
  { id: "bigsmall", title: "Size Challenge", skill: "Comparing sizes", host: "barnacles", hostName: "Captain Barnacles", sticker: "walrus", time: "3 min", thumb: "thumb-sizes", say: "Choose the smallest, biggest, or middle-sized sea friend." },
  { id: "patterns", title: "Pattern Puzzle", skill: "Three-part patterns", host: "dashi", hostName: "Dashi", sticker: "angelfish", time: "3 min", thumb: "thumb-memory", say: "Look carefully at the three-shape pattern. What comes next?" },
  { id: "rescue", title: "Shadow Rescue", skill: "Silhouette matching", host: "kwazii", hostName: "Kwazii", sticker: "stingray", time: "3 min", thumb: "thumb-hide", say: "A friend is hiding in the shadows! Match the outline to the right creature." },
  { id: "moreless", title: "Bubble Comparison", skill: "Comparing groups", host: "peso", hostName: "Peso", sticker: "manatee", time: "3 min", thumb: "thumb-photo", say: "Count carefully and pick the group with more or fewer bubbles." },
  { id: "sequence", title: "Skip-counting Trail", skill: "Number patterns", host: "inkling", hostName: "Professor Inkling", sticker: "hermit", time: "3 min", thumb: "thumb-treasure", say: "Follow the number pattern and work out which number comes next." },
  // --- Christmas Surprise (10 festive levels) ---
  { id: "xtree",     tab: "xmas", title: "Decorate the Tree!",   skill: "Tree making",    host: "tweak",   hostName: "Tweak",
    art: "xmastree",    keepsake: "xmastree",    time: "2 min", thumb: "thumb-xtree",
    say: "Let's make the Christmas tree shine! Tap ornaments to hang them on the tree, then place the golden star on top!" },
  { id: "xgift",     tab: "xmas", title: "Pack Santa's Gifts!",  skill: "Packing & bows", host: "santa",   hostName: "Santa Claus",
    art: "giftbox",     keepsake: "giftbox",     time: "2 min", thumb: "thumb-xgift",
    say: "Help Santa pack the presents! Tap the box that matches each toy, then tie a sparkly bow!" },
  { id: "xcookies",  tab: "xmas", title: "Milk & Cookies",       skill: "Counting treats",host: "santa",   hostName: "Santa Claus",
    art: "gingerbread", keepsake: "gingerbread", time: "2 min", thumb: "thumb-xcookies",
    say: "Tap cookies onto Santa's plate to count them, then tap Santa's snack when he opens wide!" },
  { id: "xbell",     tab: "xmas", title: "Jingle Bell Song",     skill: "Bell memory",    host: "dashi",   hostName: "Dashi",
    art: "jinglebell",  keepsake: "jinglebell",  time: "2 min", thumb: "thumb-xbell",
    say: "Listen to the jingle bells ring... then tap the bells in the same musical order!" },
  { id: "xreindeer", tab: "xmas", title: "Find Rudolph!",        skill: "Snowy seek",     host: "santa",   hostName: "Santa Claus",
    art: "reindeer",    keepsake: "reindeer",    time: "2 min", thumb: "thumb-xreindeer",
    say: "Santa's reindeer are hiding in the snow! Tap the snowy spots to find Rudolph and his friends!" },
  { id: "xsnowman",  tab: "xmas", title: "Build a Snowman!",     skill: "Size & dress",   host: "peso",    hostName: "Peso",
    art: "snowman",     keepsake: "snowman",     time: "2 min", thumb: "thumb-xsnowman",
    say: "Build a jolly snowman! Stack the snowballs from biggest to smallest, then add his nose, scarf, and hat!" },
  { id: "xlights",   tab: "xmas", title: "Light the Village!",   skill: "Matching lights",host: "inkling", hostName: "Professor Inkling",
    art: "xmaslights",  keepsake: "xmaslights",  time: "2 min", thumb: "thumb-xlights",
    say: "Help light up the Christmas village! Tap a glowing plug, then tap its matching bulb socket!" },
  { id: "xstocking", tab: "xmas", title: "Catch the Presents!",  skill: "Slide & catch",  host: "kwazii",  hostName: "Kwazii",
    art: "stocking",    keepsake: "stocking",    time: "2 min", thumb: "thumb-xstocking",
    say: "Slide the stocking left and right to catch all the falling Christmas gifts and candy canes!" },
  { id: "xsleigh",   tab: "xmas", title: "Mummy's Surprise!",     skill: "Mummy's sleigh",  host: "santa",   hostName: "Santa Claus",
    art: "mummy",       keepsake: "mummy",       time: "2 min", thumb: "thumb-xsleigh",
    say: "Help Santa pack special Christmas surprises for Mummy! Put each gift into its matching sleigh sack!" },
  { id: "xchimney",  tab: "xmas", title: "Santa & Daddy's Flight!",skill: "Daddy finale",   host: "santa",   hostName: "Santa Claus",
    art: "daddy",       keepsake: "daddy",       time: "3 min", thumb: "thumb-xchimney",
    say: "Fly Santa and Daddy's sleigh across the starry sky! Drop presents down every glowing chimney!" },
  // --- Christmas Surprise Levels 11-19 (Medium-to-Hard STEM & Engineering) ---
  { id: "xrobot",    tab: "xmas", title: "Santa's Bot Lab",       skill: "Coding paths",   host: "tweak",    hostName: "Tweak",
    art: "toyrobot",    keepsake: "toyrobot",    time: "3 min", thumb: "thumb-xrobot",
    say: "Program Santa's Helper Bot! Tap arrow buttons to steer the robot around ice blocks to the golden present!" },
  { id: "xtrain",    tab: "xmas", title: "North Pole Express",    skill: "Track angles",   host: "barnacles",hostName: "Captain Barnacles",
    art: "train",       keepsake: "train",       time: "3 min", thumb: "thumb-xtrain",
    say: "Build the Christmas train track! Tap track pieces to rotate them until the rails connect to the tunnel!" },
  { id: "xrocket",   tab: "xmas", title: "Toy Rocket Launch",     skill: "Fuel equations", host: "kwazii",   hostName: "Kwazii",
    art: "rocket",      keepsake: "rocket",      time: "3 min", thumb: "thumb-xrocket",
    say: "Fuel up Santa's booster rocket! Add fuel cells until the gauge hits the exact target, then tap Ignite!" },
  { id: "xgears",    tab: "xmas", title: "Workshop Gear Machine", skill: "Gear ratios",    host: "tweak",    hostName: "Tweak",
    art: "gear",        keepsake: "gear",        time: "3 min", thumb: "thumb-xgears",
    say: "Fix the toy factory gears! Fit the right size gears on every peg to spin the machine!" },
  { id: "xbridge",   tab: "xmas", title: "Build the Snow Bridge", skill: "Balance & mass", host: "barnacles",hostName: "Captain Barnacles",
    art: "snowtruck",   keepsake: "snowtruck",   time: "3 min", thumb: "thumb-xbridge",
    say: "Balance the snowy crane and finish the bridge so the heavy snow truck can roll safely across!" },
  { id: "xcircuit",  tab: "xmas", title: "Santa's Power Grid",    skill: "Logic switches", host: "dashi",    hostName: "Dashi",
    art: "battery",     keepsake: "battery",     time: "3 min", thumb: "thumb-xcircuit",
    say: "Power up Santa's workshop! Flip the right circuit switches to send green electricity to every light!" },
  { id: "xmagnet",   tab: "xmas", title: "Magnetic Crane Sort",   skill: "Magnet science", host: "kwazii",   hostName: "Kwazii",
    art: "magnet",      keepsake: "magnet",      time: "3 min", thumb: "thumb-xmagnet",
    say: "Aim the electromagnetic crane! Pick up only the magnetic metal parts for Santa's workshop!" },
  { id: "xradar",    tab: "xmas", title: "North Pole Radar",      skill: "Grid XY coords", host: "inkling",  hostName: "Professor Inkling",
    art: "compass",     keepsake: "compass",     time: "3 min", thumb: "thumb-xradar",
    say: "Track Santa's lost gift pods on the coordinate radar! Match the letter and number clue to beam them home!" },
  { id: "xdino",     tab: "xmas", title: "Dino Fossil Excavator", skill: "Number logic",   host: "peso",     hostName: "Peso",
    art: "dino",        keepsake: "dino",        time: "3 min", thumb: "thumb-xdino",
    say: "Crack the right numbered ice blocks to rescue the dinosaur bones, then build the Turbo T-Rex!" },
  // --- Christmas Surprise Levels 20-25 (Gup A-Z & Alpha/Beta/Terra-Gup Finale) ---
  { id: "xgupa",     tab: "xmas", title: "Gup A–Z Hangar",        skill: "A–Z fleet specs",host: "tweak",    hostName: "Tweak",
    art: "gupa",        keepsake: "gupa",        time: "3 min", thumb: "thumb-xgupa",
    say: "Welcome to the Gup Hangar! Launch the A to Z Gups in alphabetical order and send the right Gup to each rescue!" },
  { id: "xgupb",     tab: "xmas", title: "Turbo Gup-B & Alpha Pod",skill: "Speed & lanes", host: "kwazii",   hostName: "Kwazii",
    art: "gupb",        keepsake: "gupb",        time: "3 min", thumb: "thumb-xgupb",
    say: "Drive Kwazii's speedy Gup-B! Switch ice lanes to dodge boulders and grab the glowing Alpha Energy Pods!" },
  { id: "xgups",     tab: "xmas", title: "Gup-S Arctic Split",    skill: "Mode & thermal", host: "barnacles",hostName: "Captain Barnacles",
    art: "gups",        keepsake: "gups",        time: "3 min", thumb: "thumb-xgups",
    say: "Switch Gup-S modes between Ice Drill, Polar Sled, and Sub Shuttle, and tune the heater dial into the green zone!" },
  { id: "xterragup", tab: "xmas", title: "Terra-Gup Rescue",      skill: "Angles & terrain",host: "barnacles",hostName: "Captain Barnacles",
    art: "terragup",    keepsake: "terragup",    time: "3 min", thumb: "thumb-xterragup",
    say: "Dispatch Terra-Gup One, Two, and Three to mountain rescues, then aim the snow ramp angle to launch across!" },
  { id: "xgupx",     tab: "xmas", title: "Alpha & Beta Overdrive",skill: "Bay sequence",   host: "tweak",    hostName: "Tweak",
    art: "gupx",        keepsake: "gupx",        time: "3 min", thumb: "thumb-xgupx",
    say: "Assemble Gup-X modules across Alpha Bay and Beta Bay, then sync the launch sequence switches!" },
  { id: "xgupz",     tab: "xmas", title: "Mega Gup-Z Finale",     skill: "Combine & save!",host: "santa",    hostName: "Santa Claus",
    art: "gupz",        keepsake: "gupz",        time: "4 min", thumb: "thumb-xgupz",
    say: "Final mission! Combine five Gup units into Mega Gup-Z, then zap the ice meteors to save Christmas!" },
  // --- Avyan's Family Levels 1-10 (Habits, Daily Routine, Relations, London & Culture) ---
  { id: "fmorning",  tab: "family", title: "Avyan's Morning Routine", skill: "Good habits",   host: "avyan",    hostName: "Avyan",
    art: "avyan",       keepsake: "avyan",       time: "2 min", thumb: "thumb-fmorning",
    say: "Good morning, Avyan! Follow healthy habits in order: brush teeth, wash hands, wear your jumper, and eat breakfast!" },
  { id: "fbus",      tab: "family", title: "London Red Bus Ride",     skill: "Road & London", host: "abhi",     hostName: "Abhi",
    art: "abhi",        keepsake: "abhi",        time: "2 min", thumb: "thumb-fbus",
    say: "Help Avyan and Daddy Abhi catch the red London bus! Wait for the green man to cross safely, tap your Oyster card, and stop at your station!" },
  { id: "fkitchen",  tab: "family", title: "Nancy's Tiffin & Hands",  skill: "Healthy food",  host: "nancy",    hostName: "Nancy",
    art: "nancy",       keepsake: "nancy",       time: "2 min", thumb: "thumb-fkitchen",
    say: "Wash your hands clean, then help Mummy Nancy pack a healthy Indian lunch box for school!" },
  { id: "ftree",     tab: "family", title: "Avyan's Family Tree",     skill: "Family relations",host: "nana",   hostName: "Nana",
    art: "nana",        keepsake: "nana",        time: "2 min", thumb: "thumb-ftree",
    say: "Explore Avyan's family tree! Tap the right family member to answer each relation puzzle!" },
  { id: "fnamaste",  tab: "family", title: "Namaste & Kind Manners",  skill: "Respect & culture",host: "nani", hostName: "Nani",
    art: "nani",        keepsake: "nani",        time: "2 min", thumb: "thumb-fnamaste",
    say: "Choose kind manners and Indian greetings like Namaste when greeting Nani, Nana, Dada, Mama, and Mami!" },
  { id: "ftidy",     tab: "family", title: "Tidy Room & Rain Gear", skill: "Responsibility",host: "dada",     hostName: "Dada",
    art: "dada",        keepsake: "dada",        time: "2 min", thumb: "thumb-ftidy",
    say: "Help Dada and Avyan tidy the bedroom, then dress Avyan right for rainy London weather!" },
  { id: "fmama",     tab: "family", title: "Cricket & Chai Time",     skill: "Timing & bond", host: "ishumama", hostName: "Ishu Mama",
    art: "ishumama",    keepsake: "ishumama",    time: "3 min", thumb: "thumb-fmama",
    say: "Play cricket with Ishu Mama! Tap Swing when the ball enters the green zone, then pour warm chai!" },
  { id: "frangoli",  tab: "family", title: "Alpu Mami's Rangoli",     skill: "Art symmetry",  host: "alpumami", hostName: "Alpu Mami",
    art: "alpumami",    keepsake: "alpumami",    time: "3 min", thumb: "thumb-frangoli",
    say: "Help Alpu Mami finish the festival Rangoli pattern! Match the symmetrical colors and marigold flowers!" },
  { id: "fdiwali",   tab: "family", title: "Diwali in London",        skill: "Diwali patterns",host: "nani",    hostName: "Nani",
    art: "diyalamp",    keepsake: "diyalamp",    time: "3 min", thumb: "thumb-fdiwali",
    say: "Light up the London home for Diwali with Nani and Nana! Follow the number clues safely to glow every clay diya!" },
  { id: "ffeast",    tab: "family", title: "Sunday Family Feast!",    skill: "Tradition & sleep",host: "avyan", hostName: "Avyan",
    art: "familyframe", keepsake: "familyframe", time: "3 min", thumb: "thumb-ffeast",
    say: "Sunday family celebration! Serve each family member's favorite cultural treat, then finish bedtime and snap a happy family photo!" },
  // --- Surprise World (LEGO Bricks 1-5, Peppa Pig World 1-5, Car Garage & Race 1-5) ---
  { id: "slegotrain", tab: "surprise", sub: "lego", title: "Steam Train Build",   skill: "Studs & math",     host: "legobuilder", hostName: "Brick Builder Leo",
    art: "bricktrain",  keepsake: "bricktrain",  time: "3 min", thumb: "thumb-slegotrain",
    say: "Assemble the Brick Steam Train from wheels up to smokestack, then load fuel bricks to cross Brick Station!" },
  { id: "slegofire",  tab: "surprise", sub: "lego", title: "Fire Truck Aim",      skill: "Angles & rescue",  host: "legobuilder", hostName: "Brick Builder Leo",
    art: "brickfire",   keepsake: "brickfire",   time: "3 min", thumb: "thumb-slegofire",
    say: "Build the Brick Fire Truck and aim the water ladder at every blazing tower window!" },
  { id: "slegobot",   tab: "surprise", sub: "lego", title: "Program Brick Bot",   skill: "Easy D-Pad code",  host: "legobuilder", hostName: "Brick Builder Leo",
    art: "brickbot",    keepsake: "brickbot",    time: "3 min", thumb: "thumb-slegobot",
    say: "Snap Battery, Axle, and Eye onto Brick Bot, then tap Up, Down, Left, Right arrows to walk straight to the Gem!" },
  { id: "slegobridge",tab: "surprise", sub: "lego", title: "Crane Drop Bridge",   skill: "Crane timing",     host: "legobuilder", hostName: "Brick Builder Leo",
    art: "bricktruck",  keepsake: "bricktruck",  time: "3 min", thumb: "thumb-slegobridge",
    say: "Swing the giant LEGO crane hook to drop sturdy colored bridge pillars across the river, then drive the dump truck over!" },
  { id: "slegorocket",tab: "surprise", sub: "lego", title: "Orbit Brick Rocket",  skill: "Count & dodge",    host: "legobuilder", hostName: "Brick Builder Leo",
    art: "brickrocket", keepsake: "brickrocket", time: "3 min", thumb: "thumb-slegorocket",
    say: "Stack the LEGO rocket stages, count down three two one, and steer past space meteors!" },
  { id: "slegotower", tab: "surprise", sub: "lego", title: "Brick Zoo Mix!",      skill: "Build & feed",     host: "legobuilder", hostName: "Brick Builder Leo",
    art: "brickgiraffe",keepsake: "brickgiraffe",time: "3 min", thumb: "thumb-slegotower",
    say: "Build wild LEGO animals by matching funny heads, bodies, and feet, then feed each zoo friend a yummy snack!" },
  { id: "slegocastle",tab: "surprise", sub: "lego", title: "Castle Catapult!",    skill: "Aim & tumble",     host: "legobuilder", hostName: "Brick Builder Leo",
    art: "goldencastle",keepsake: "goldencastle",time: "3 min", thumb: "thumb-slegocastle",
    say: "Load the brick catapult, aim left, center, or right, and fling soft cannonballs to tumble the castle blocks!" },
  { id: "slegoheli",  tab: "surprise", sub: "lego", title: "Chopper Rescue!",     skill: "Fly & hook",       host: "legobuilder", hostName: "Brick Builder Leo",
    art: "junglechopper",keepsake:"junglechopper",time:"3 min", thumb: "thumb-slegoheli",
    say: "Fly the LEGO rescue chopper left and right over the jungle river and drop the rescue hook to lift stranded toys!" },
  { id: "slegopark",  tab: "surprise", sub: "lego", title: "Rainbow Coaster!",    skill: "Track & rhythm",   host: "legobuilder", hostName: "Brick Builder Leo",
    art: "brickcoaster",keepsake: "brickcoaster",time: "3 min", thumb: "thumb-slegopark",
    say: "Snap the rainbow coaster tracks together, then ride the roller coaster ringing bells at every big drop!" },
  { id: "slegomonster",tab:"surprise", sub: "lego", title: "Monster Dance Party", skill: "Dress & groove",   host: "legobuilder", hostName: "Brick Builder Leo",
    art: "sillymonster",keepsake: "sillymonster",time: "3 min", thumb: "thumb-slegomonster",
    say: "Invent your own silly LEGO monster with googly eyes, funky hats, and wild colors, then start the monster dance party!" },
  { id: "speppapuddle",tab: "surprise", sub: "peppa", title: "Muddy Puddles Jump", skill: "Rhythm & count",   host: "peppapal",   hostName: "Piggy Pal Pip",
    art: "goldenboots", keepsake: "goldenboots", time: "2 min", thumb: "thumb-speppapuddle",
    say: "Pull on golden boots! Tap jump right as muddy puddles pass under Pip to count big splashes!" },
  { id: "speppatrain",tab: "surprise", sub: "peppa", title: "Grandpa's Track Switch",skill:"Tickets & track", host: "peppapal",   hostName: "Piggy Pal Pip",
    art: "parktrain",   keepsake: "parktrain",   time: "3 min", thumb: "thumb-speppatrain",
    say: "Count the animal passengers for Grandpa's train tickets, then flip the colored track switch in time!" },
  { id: "speppagarden",tab: "surprise", sub: "peppa", title: "Orchard Smoothie",  skill: "Harvest & blend",  host: "peppapal",   hostName: "Piggy Pal Pip",
    art: "fruitbasket", keepsake: "fruitbasket", time: "3 min", thumb: "thumb-speppagarden",
    say: "Pick only the ripe apples and strawberries requested, then spin the smoothie blender!" },
  { id: "speppatree", tab: "surprise", sub: "peppa", title: "Treehouse Winch",    skill: "Pulley & halves",  host: "peppapal",   hostName: "Piggy Pal Pip",
    art: "treecrown",   keepsake: "treecrown",   time: "3 min", thumb: "thumb-speppatree",
    say: "Crank the pulley rope carefully to raise the basket to the treehouse, then share equal cake fractions!" },
  { id: "speppaboat", tab: "surprise", sub: "peppa", title: "Pirate Boat Map",    skill: "Island treasure",  host: "peppapal",   hostName: "Piggy Pal Pip",
    art: "pirateboat",  keepsake: "pirateboat",  time: "3 min", thumb: "thumb-speppaboat",
    say: "Ahoy Grandpa's Treasure Map! Sail Grandpa's boat around the sunny river islands and dig up every sparkling treasure chest!" },
  { id: "speppadino", tab: "surprise", sub: "peppa", title: "Find Mr. Dinosaur!", skill: "Peek & find",      host: "peppapal",   hostName: "Piggy Pal Pip",
    art: "mrdinosaur",  keepsake: "mrdinosaur",  time: "3 min", thumb: "thumb-speppadino",
    say: "Oh no, George lost Mr. Dinosaur! Lift cushions, curtains, and garden bushes to find him!" },
  { id: "speppaice",  tab: "surprise", sub: "peppa", title: "Seaside Ice Cream",   skill: "Scoop & stack",    host: "peppapal",   hostName: "Piggy Pal Pip",
    art: "icecreamcone",keepsake: "icecreamcone",time: "3 min", thumb: "thumb-speppaice",
    say: "Open Miss Rabbit's Seaside Ice Cream Van! Stack tall colorful scoops and sprinkles for hungry friends!" },
  { id: "speppacamp", tab: "surprise", sub: "peppa", title: "Woods Campfire!",    skill: "Torch & camp",     host: "peppapal",   hostName: "Piggy Pal Pip",
    art: "campfiretent",keepsake: "campfiretent",time: "3 min", thumb: "thumb-speppacamp",
    say: "Set up Daddy Pig's tent pegs, sweep your torchlight through the dark woods to spot shy owls, and toast marshmallows!" },
  { id: "speppafarm", tab: "surprise", sub: "peppa", title: "Granny's Chickens",  skill: "Feed & farm",      host: "peppapal",   hostName: "Piggy Pal Pip",
    art: "grannychick", keepsake: "grannychick", time: "3 min", thumb: "thumb-speppafarm",
    say: "Help Granny Pig feed her clucking chickens! Search pots for wiggly worms, scatter corn, and tuck cozy nests!" },
  { id: "speppaparty",tab: "surprise", sub: "peppa", title: "Party Pinata!",      skill: "Blow & swing",     host: "peppapal",   hostName: "Piggy Pal Pip",
    art: "partypinata", keepsake: "partypinata", time: "3 min", thumb: "thumb-speppaparty",
    say: "Peppa's birthday party! Pump up colorful balloons gently, pop confetti stars, and swing to open the pinata!" },
  { id: "scarbuild",  tab: "surprise", sub: "cars", title: "Garage Car Build",    skill: "Build & dyno",     host: "turbomax",   hostName: "Turbo Max",
    art: "turbocar",    keepsake: "turbocar",    time: "3 min", thumb: "thumb-scarbuild",
    say: "Jack up the frame, tighten bolts on engine, wheels, and spoiler, then rev into the green zone!" },
  { id: "scarfuel",   tab: "surprise", sub: "cars", title: "Pit Stop & Fuel",     skill: "PSI & exact fuel", host: "turbomax",   hostName: "Turbo Max",
    art: "pithelmet",   keepsake: "pithelmet",   time: "3 min", thumb: "thumb-scarfuel",
    say: "Quick pit stop! Pump tire pressure, scrub muddy lights, and add exact litres of fuel without overfilling!" },
  { id: "scarrace",   tab: "surprise", sub: "cars", title: "3-Lane Grand Prix",   skill: "Arcade race",      host: "turbomax",   hostName: "Turbo Max",
    art: "racetrophy",  keepsake: "racetrophy",  time: "3 min", thumb: "thumb-scarrace",
    say: "Three, two, one, go! Steer across three highway lanes, grab nitro bolts, and beat rival racers!" },
  { id: "scarwash",   tab: "surprise", sub: "cars", title: "Car Wash & Headlights",skill:"Clean & circuits", host: "turbomax",   hostName: "Turbo Max",
    art: "monstertruck",keepsake: "monstertruck",time: "3 min", thumb: "thumb-scarwash",
    say: "Wash the muddy monster truck with pink foam and blue rollers, then wire both bright headlights!" },
  { id: "scarramp",   tab: "surprise", sub: "cars", title: "Stunt Crate Jump!",   skill: "Turbo smash",      host: "turbomax",   hostName: "Turbo Max",
    art: "nitrowheel",  keepsake: "nitrowheel",  time: "3 min", thumb: "thumb-scarramp",
    say: "Tap Charge Turbo right inside the glowing green power zone to soar over the ramp and smash stunt crates!" },
  { id: "scarpaint",  tab: "surprise", sub: "cars", title: "Neon Paint Studio",   skill: "Spray & horns",    host: "turbomax",   hostName: "Turbo Max",
    art: "neonspray",   keepsake: "neonspray",   time: "3 min", thumb: "thumb-scarpaint",
    say: "Welcome to the Neon Paint Shop! Spray glossy paint on body, roof, and spoiler, add cool decals, and test wild horns!" },
  { id: "scarpolice", tab: "surprise", sub: "cars", title: "Police Car Chase",    skill: "Sirens & net",     host: "turbomax",   hostName: "Turbo Max",
    art: "policecar",   keepsake: "policecar",   time: "3 min", thumb: "thumb-scarpolice",
    say: "Switch on red and blue sirens! Race after the sneaky getaway van, dodge traffic, and fire the bubble net when close!" },
  { id: "scartow",    tab: "surprise", sub: "cars", title: "Tow Truck Rescue",    skill: "Hook & winch",     host: "turbomax",   hostName: "Turbo Max",
    art: "towhook",     keepsake: "towhook",     time: "3 min", thumb: "thumb-scartow",
    say: "Drive your heavy Tow Truck to mud-stuck cars, hook the bumper cleanly in the green target, and reel them safely out!" },
  { id: "scarpizza",  tab: "surprise", sub: "cars", title: "Hot Pizza Dash!",     skill: "Stop & deliver",   host: "turbomax",   hostName: "Turbo Max",
    art: "pizzabox",    keepsake: "pizzabox",    time: "3 min", thumb: "thumb-scarpizza",
    say: "Grab piping-hot pizzas from the brick oven, wait at red traffic lights, zoom across open bridges, and ring doorbells!" },
  { id: "scarmud",    tab: "surprise", sub: "cars", title: "Monster Mud Smash",   skill: "Bounce & smash",   host: "turbomax",   hostName: "Turbo Max",
    art: "monsterbelt", keepsake: "monsterbelt", time: "3 min", thumb: "thumb-scarmud",
    say: "Hit the giant Monster Arena! Bounce over stacked tires, wheelie-smash wooden crates, and splash through muddy trenches!" },
  // --- Blippi Fun Levels 1-5 (Blippi's Curiosity Club Playful Sandboxes) ---
  { id: "bexcavator",  tab: "blippi", title: "Excavator Dirt Sandbox!",  skill: "Scoop & dump",    host: "blippi", hostName: "Blippi",
    art: "blippiexcavator", keepsake: "blippiexcavator", time: "3 min", thumb: "thumb-bexcavator",
    say: "Whoa, look at that giant orange excavator! Scoop heavy dirt from the pit, swing over to dump into the truck, and honk the horn!" },
  { id: "bsinkfloat",  tab: "blippi", title: "Sink or Float Tank!",      skill: "Curiosity water", host: "blippi", hostName: "Blippi",
    art: "blippifloat",     keepsake: "blippifloat",     time: "3 min", thumb: "thumb-bsinkfloat",
    say: "Welcome to Blippi's Sink or Float Lab! Guess whether each fun toy will float on top or sink down splash, then drop it in!" },
  { id: "bdinopark",   tab: "blippi", title: "Dino Fossil Brush & Roar!",skill: "Brush & roar",    host: "blippi", hostName: "Blippi",
    art: "blippidino",      keepsake: "blippidino",      time: "3 min", thumb: "thumb-bdinopark",
    say: "Let's explore the Dino Park! Brush the sand off every dinosaur bone, then wake up friendly T-Rex with a giant roar!" },
  { id: "bmusicstudio",tab: "blippi", title: "Blippi's Silly Song Mixer!",skill:"Music studio",    host: "blippi", hostName: "Blippi",
    art: "blippimusic",     keepsake: "blippimusic",     time: "3 min", thumb: "thumb-bmusicstudio",
    say: "Time to jam in Blippi's Music Studio! Tap drums, piano, horns, and guitar to build your silly song, then hit Play!" },
  { id: "bphoneplay",  tab: "blippi", title: "Blippi Call & Ball Pit!",  skill: "Call & playground",host:"blippi", hostName: "Blippi",
    art: "blippiphone",     keepsake: "blippiphone",     time: "3 min", thumb: "thumb-bphoneplay",
    say: "Bring bring! Blippi is calling on your play phone! Answer his call, toss rainbow pit balls aside to find his glasses and hat, and zoom down the slide!" },
  { id: "gflashlight", tab: "glow",   title: "UV Flashlight Attic",      skill: "Charge & seek",    host: "glowy",  hostName: "Glowy the Ghost",
    art: "glowlamp",        keepsake: "glowlamp",        time: "2 min", thumb: "thumb-gflashlight",
    say: "Step into the dark Glow Attic! Charge up your neon UV lamp, flip Lights Out, and sweep your flashlight beam to find glowing friends!" },
  { id: "geyes",       tab: "glow",   title: "Glowing Eyes Closet",      skill: "Match neon eyes",  host: "hoots",  hostName: "Hoots the Owl",
    art: "glowowl",         keepsake: "glowowl",         time: "2 min", thumb: "thumb-geyes",
    say: "Ooh, blinking glowing eyes in the bedroom closets! Look at the clue card and tap the matching pair of neon eyes in the dark!" },
  { id: "gghost",      tab: "glow",   title: "Friendly Ghost Peek",      skill: "Lights-out hunt",  host: "glowy",  hostName: "Glowy the Ghost",
    art: "glowghost",       keepsake: "glowghost",       time: "2 min", thumb: "thumb-gghost",
    say: "Time for friendly ghost hide and seek! Turn out the parlor lights to spot neon glow clues and say Boo to Glowy!" },
  { id: "gspider",     tab: "glow",   title: "Neon Spiderweb",           skill: "Counting connect", host: "hoots",  hostName: "Hoots the Owl",
    art: "glowspider",      keepsake: "glowspider",      time: "2 min", thumb: "thumb-gspider",
    say: "Help Sammy Spider weave his glowing neon cobweb! Tap each sparkling dewdrop in number order from one up!" },
  { id: "gpumpkin",    tab: "glow",   title: "Glow Pumpkin Studio",      skill: "Carve & light",    host: "glowy",  hostName: "Glowy the Ghost",
    art: "glowpumpkin",     keepsake: "glowpumpkin",     time: "3 min", thumb: "thumb-gpumpkin",
    say: "Welcome to the Glow Jack-o'-Lantern porch! Carve silly glowing eyes and a grin, drop in a candle, and turn out the lights!" },
  { id: "gpotions",    tab: "glow",   title: "Glowing Cauldron Lab",     skill: "Recipe counting",  host: "glowy",  hostName: "Glowy the Ghost",
    art: "glowcauldron",    keepsake: "glowcauldron",    time: "3 min", thumb: "thumb-gpotions",
    say: "Bubble, bubble, neon glow! Check the glowing potion scroll, drop in the exact ingredients, and stir the witch's cauldron!" },
  { id: "gskelly",     tab: "glow",   title: "Bone Xylophone",           skill: "Rhythm memory",    host: "hoots",  hostName: "Hoots the Owl",
    art: "glowskelly",      keepsake: "glowskelly",      time: "3 min", thumb: "thumb-gskelly",
    say: "Down in the glow cellar, watch Skelly's neon bone xylophone chime and repeat the pattern to make him dance!" },
  { id: "gbatfly",     tab: "glow",   title: "Moonbeam Bat Glide",       skill: "Lantern steering", host: "hoots",  hostName: "Hoots the Owl",
    art: "glowbat",         keepsake: "glowbat",         time: "3 min", thumb: "thumb-gbatfly",
    say: "Steer your glowing star lantern through the dark rafters! Catch flapping baby bats and neon fireflies past the cobwebs!" },
  { id: "gclock",      tab: "glow",   title: "Midnight Chime Clock",     skill: "Clock & chimes",   host: "hoots",  hostName: "Hoots the Owl",
    art: "glowclock",       keepsake: "glowclock",       time: "3 min", thumb: "thumb-gclock",
    say: "Ding dong! Help Hoots the Owl set the glowing grandfather clock and ring the midnight brass bell in the belfry!" },
  { id: "gmanor",      tab: "glow",   title: "Manor Lights Out!",        skill: "Full house finale",host: "glowy",  hostName: "Glowy the Ghost",
    art: "glowmanor",       keepsake: "glowmanor",       time: "3 min", thumb: "thumb-gmanor",
    say: "Spooky House grand finale! Flip every room switch to Lights Out and tap all the glowing friends inside!" },
  { id: "gmirror",     tab: "glow",   title: "UV Mirror Laser",          skill: "Beam reflections", host: "hoots",  hostName: "Hoots the Owl",
    art: "glowprism",       keepsake: "glowprism",       time: "3 min", thumb: "thumb-gmirror",
    say: "Step into the UV Laser Attic! Tap to rotate the glowing crystal mirrors so the cyan laser beam bounces straight into the prism!" },
  { id: "gmaze",       tab: "glow",   title: "Phantom D-Pad Maze",       skill: "Program a path",   host: "glowy",  hostName: "Glowy the Ghost",
    art: "glowcompass",     keepsake: "glowcompass",     time: "3 min", thumb: "thumb-gmaze",
    say: "Oh no, Phantom Maze! Plan a full path of Up, Down, Left, and Right arrows around the glowing cobwebs, then press Run Code to guide Glowy out!" },
  { id: "gscale",      tab: "glow",   title: "Ghost Balance Scale",      skill: "2-digit weights",  host: "hoots",  hostName: "Hoots the Owl",
    art: "glowscale",       keepsake: "glowscale",       time: "3 min", thumb: "thumb-gscale",
    say: "Balance Skelly's Ghost Scale! Calculate the heavy glowing cauldron weight and load the exact combination of potion jars to balance at zero!" },
  { id: "gcipher",     tab: "glow",   title: "UV Secret Decoder",        skill: "Symbol cipher",    host: "glowy",  hostName: "Glowy the Ghost",
    art: "glowscroll",      keepsake: "glowscroll",      time: "3 min", thumb: "thumb-gcipher",
    say: "Secret UV Cipher! Shine your ultraviolet beam across the decoder runes and crack the hidden neon password letter by letter!" },
  { id: "gpipes",      tab: "glow",   title: "Neon Potion Pipes",        skill: "Pipe spatial flow",host: "skelly", hostName: "Skelly",
    art: "glowpipe",        keepsake: "glowpipe",        time: "3 min", thumb: "thumb-gpipes",
    say: "Down in the potion cellar, twist the glowing elbow and straight neon pipes until luminous potion flows from tank to crystal flask!" },
  { id: "gcircuits",   tab: "glow",   title: "Cellar Glow Bulbs",        skill: "Color patterns",   host: "skelly", hostName: "Skelly",
    art: "glowbulb",        keepsake: "glowbulb",        time: "2 min", thumb: "thumb-gcircuits",
    say: "Look at the glowing chandelier bulbs in the cellar! Pick the bright neon color bulb that comes next in the pattern!" },
  { id: "gvault",      tab: "glow",   title: "Haunted Lock Cracker",     skill: "Counting patterns",host: "glowy",  hostName: "Glowy the Ghost",
    art: "glowkey",         keepsake: "glowkey",         time: "2 min", thumb: "thumb-gvault",
    say: "Crack the Haunted Vault! Count along with the glowing numbers and tap the missing number to open each lock!" },
  { id: "gplanets",    tab: "glow",   title: "Attic Planetarium",        skill: "Orbit ring timing",host: "hoots",  hostName: "Hoots the Owl",
    art: "glowmoon",        keepsake: "glowmoon",        time: "2 min", thumb: "thumb-gplanets",
    say: "Up in the observatory, align all three spinning neon constellation rings inside the golden crosshair when their glowing stars pass top center!" },
  { id: "ggears",      tab: "glow",   title: "Belfry Clockwork",         skill: "Gear size match",  host: "hoots",  hostName: "Hoots the Owl",
    art: "glowgear",        keepsake: "glowgear",        time: "2 min", thumb: "thumb-ggears",
    say: "Fix the Belfry Clockwork! Look at the empty circle size and snap the matching Small, Medium, or Large neon gear into place!" },
  { id: "gmemory",     tab: "glow",   title: "Neon Rune Pairs",          skill: "Easy glow memory", host: "glowy",  hostName: "Glowy the Ghost",
    art: "glowcrystal",     keepsake: "glowcrystal",     time: "2 min", thumb: "thumb-gmemory",
    say: "Study the flashing neon runes before midnight covers them up, then flip matching pairs cleanly with sharp memory!" },
  { id: "gbridge",     tab: "glow",   title: "Phantom Chasm Bridge",     skill: "Easy sums to 10",  host: "skelly", hostName: "Skelly",
    art: "glowplank",       keepsake: "glowplank",       time: "2 min", thumb: "thumb-gbridge",
    say: "Cross the Phantom Chasm! Solve each mental math target and step only on the floating glowing stones whose expression equals the lock!" },
  { id: "gsorting",    tab: "glow",   title: "Glow Lab Classifier",      skill: "Wings or no wings",host: "hoots",  hostName: "Hoots the Owl",
    art: "glowjar",         keepsake: "glowjar",         time: "2 min", thumb: "thumb-gsorting",
    say: "Help Hoots sort glowing night creatures! Does each friend have wings to fly, or no wings? Pick the right chamber!" },
  { id: "gorgan",      tab: "glow",   title: "Haunted Pipe Organ",       skill: "4-key echo music", host: "skelly", hostName: "Skelly",
    art: "gloworgan",       keepsake: "gloworgan",       time: "2 min", thumb: "thumb-gorgan",
    say: "Unlock the Haunted Pipe Organ! Listen and watch the four bright glowing pipes, then play back the short neon tune!" },
  { id: "glaser",      tab: "glow",   title: "Attic Laser Vault",        skill: "Easy laser dodge", host:"glowy",  hostName: "Glowy the Ghost",
    art: "glowgem",         keepsake: "glowgem",         time: "2 min", thumb: "thumb-glaser",
    say: "Sneak through the Attic Laser Vault! Wait for pulsing red lasers to switch off before stepping Glowy onto the glowing star shards and diamond!" },
  { id: "gmansion",    tab: "glow",   title: "Grand Eclipse Showdown!",  skill: "4-wing finale",    host: "glowy",  hostName: "Glowy the Ghost",
    art: "glowcrown",       keepsake: "glowcrown",       time: "3 min", thumb: "thumb-gmansion",
    say: "Grand Eclipse Showdown! Solve the easy gate sum, turn two shiny mirrors, tap the three glowing gems in order, and catch floating sparks!" },
  // --- Car Logos Tab (10 World Car Brand Logo Quiz Levels) ---
  { id: "clwarmup",  tab: "carlogos", title: "Emblem Spotlight Quiz",   skill: "Classic 4-choice", host: "rally",    hostName: "Rally Ruby",
    art: "badgeaudi",       keepsake: "badgeaudi",       time: "2 min", thumb: "thumb-clwarmup",
    say: "Welcome to Car Logos! Look closely at each famous car emblem and tap the matching brand name!" },
  { id: "clmatch",   tab: "carlogos", title: "Garage Badge Match",      skill: "Logo-to-brand",    host: "turbomax", hostName: "Turbo Max",
    art: "badgeferrari",    keepsake: "badgeferrari",    time: "2 min", thumb: "thumb-clmatch",
    say: "Match every shiny car badge to its garage bay! Tap a car logo, then tap the matching brand card!" },
  { id: "clscratch", tab: "carlogos", title: "Scratch & Wipe Reveal",   skill: "Wipe & guess",     host: "rally",    hostName: "Rally Ruby",
    art: "badgesubaru",     keepsake: "badgesubaru",     time: "2 min", thumb: "thumb-clscratch",
    say: "Dusty garage! Tap the tiles to wipe away the mud and guess which car brand logo hides underneath!" },
  { id: "clcountry", tab: "carlogos", title: "Showroom Fact Spotlight", skill: "Brand & fun fact", host: "rally",    hostName: "Rally Ruby",
    art: "badgebmw",        keepsake: "badgebmw",        time: "2 min", thumb: "thumb-clcountry",
    say: "Name each famous car logo to unlock fun facts about where it comes from!" },
  { id: "clparts",   tab: "carlogos", title: "Badge Shape Builder",     skill: "Spot emblem shape",host: "turbomax", hostName: "Turbo Max",
    art: "badgemitsubishi", keepsake: "badgemitsubishi", time: "2 min", thumb: "thumb-clparts",
    say: "Read the brand clue and pick the exact geometric badge shape that belongs on the front grille!" },
  { id: "clzoom",    tab: "carlogos", title: "Macro Lens Close-Up",     skill: "Zoom detail quiz", host: "rally",    hostName: "Rally Ruby",
    art: "badgebentley",    keepsake: "badgebentley",    time: "3 min", thumb: "thumb-clzoom",
    say: "Zoom camera mode! Check the close-up emblem detail and tap Zoom Out anytime if you want a wider look!" },
  { id: "clspell",   tab: "carlogos", title: "Chrome Trunk Tiles",      skill: "Spell the brand",  host: "turbomax", hostName: "Turbo Max",
    art: "badgetesla",      keepsake: "badgetesla",      time: "3 min", thumb: "thumb-clspell",
    say: "Spell the car brand from the logo! Tap the chrome trunk letters in order, or use a letter hint!" },
  { id: "clsort",    tab: "carlogos", title: "Pit Lane Color Sort",     skill: "Red/Gold vs Blue/Silver", host: "rally", hostName: "Rally Ruby",
    art: "badgelambo",      keepsake: "badgelambo",      time: "2 min", thumb: "thumb-clsort",
    say: "Sort every car badge into the right pit bay! Put Red and Gold badges on the left, and Blue and Silver badges on the right!" },
  { id: "clblitz",   tab: "carlogos", title: "Pit-Stop 50/50 Blitz",    skill: "50/50 lifelines",  host: "turbomax", hostName: "Turbo Max",
    art: "badgemercedes",   keepsake: "badgemercedes",   time: "3 min", thumb: "thumb-clblitz",
    say: "Pit-stop blitz! Spot a streak of famous car badges fast, and tap 50/50 Lifeline whenever you want two wrong options cleared!" },
  { id: "clchamp",   tab: "carlogos", title: "Grand Prix Badge Boss!",  skill: "3-stage finale",   host: "rally",    hostName: "Rally Ruby",
    art: "badgechamp",      keepsake: "badgechamp",      time: "3 min", thumb: "thumb-clchamp",
    say: "Grand Prix Showdown! Crack the shadow silhouette, spot the matching car emblem, and spell the championship brand!" },
];
const _tabCounts = { ocean: 0, xmas: 0, family: 0, surprise: 0, blippi: 0, glow: 0, carlogos: 0 };
const _subCounts = { lego: 0, peppa: 0, cars: 0 };
const normalizeTab = t => (t === "xmas" || t === "family" || t === "ocean" || t === "surprise" || t === "blippi" || t === "glow" || t === "carlogos") ? t : "xmas";
const normalizeSub = s => (s === "lego" || s === "peppa" || s === "cars") ? s : "lego";
GAMES.forEach(g => {
  g.tab = normalizeTab(g.tab || "ocean");
  _tabCounts[g.tab] += 1;
  if (g.tab === "surprise"){
    g.sub = normalizeSub(g.sub);
    _subCounts[g.sub] += 1;
    g.level = _subCounts[g.sub];
  } else {
    g.level = _tabCounts[g.tab];
  }
});
const gamesForTab = (tab = state.tab, sub = state.surpriseSub) => {
  const t = normalizeTab(tab);
  return t === "surprise"
    ? GAMES.filter(g => g.tab === "surprise" && g.sub === normalizeSub(sub))
    : GAMES.filter(g => g.tab === t);
};
const gameById = id => GAMES.find(g => g.id === id);

/* ============================================================
   STATE + PROFILES + SAVE
   "Login" = ?profile=<name> in the URL. Each profile's stickers/done are
   kept in localStorage (per device/browser, forever until reset), AND can
   be encoded into a shareable profile link (?profile=x&s=...) — opening
   that link on any device restores the score there. No accounts, no ads.
   ============================================================ */
const SAVE_KEY = "octonauts-mini-adventure-v1";            // legacy single-profile save (migrated once)
const PROFILE_KEY = "octonauts-mini-profiles-v2";
let state = { stickers: [], xmas: [], family: [], surprise: [], blippi: [], glow: [], carlogos: [], done: {}, muted: false, level: "little", sequential: false, tab: "xmas", albumTab: "xmas", surpriseSub: "lego" };
let profiles = {}, currentProfile = "explorer", prefs = { muted: false, level: "little", sequential: false, tab: "xmas", surpriseSub: "lego", homeVersion: "xmas-default-v1" };

function sanitizeProfileName(name){
  return String(name || "").toLowerCase().trim().replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-_]/g, "").slice(0, 24);
}
function displayName(name){ return name ? name.charAt(0).toUpperCase() + name.slice(1) : "Explorer"; }
function encodeState(s){
  const json = JSON.stringify({ stickers: s.stickers, xmas: s.xmas || [], family: s.family || [], surprise: s.surprise || [], blippi: s.blippi || [], glow: s.glow || [], carlogos: s.carlogos || [], done: s.done });
  return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
const validStickerSet = () => new Set(SEA_FRIENDS.map(f => f.id));
const validXmasSet = () => new Set(XMAS_KEEPSAKES.map(k => k.id));
const validFamilySet = () => new Set(FAMILY_KEEPSAKES.map(f => f.id));
const validSurpriseSet = () => new Set(SURPRISE_KEEPSAKES.map(s => s.id));
const validBlippiSet = () => new Set(BLIPPI_KEEPSAKES.map(b => b.id));
const validGlowSet = () => new Set(GLOW_KEEPSAKES.map(g => g.id));
const validCarlogosSet = () => new Set(CARLOGOS_KEEPSAKES.map(c => c.id));
function decodeState(str){
  try {
    const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(escape(atob(b64)));
    const obj = JSON.parse(json);
    const validStickers = validStickerSet();
    const validXmas = validXmasSet();
    const validFamily = validFamilySet();
    const validSurprise = validSurpriseSet();
    const validBlippi = validBlippiSet();
    const validGlow = validGlowSet();
    const validCarlogos = validCarlogosSet();
    const validGames = new Set(GAMES.map(g => g.id));
    return {
      stickers: (obj.stickers || []).filter(id => validStickers.has(id)),
      xmas: (obj.xmas || []).filter(id => validXmas.has(id)),
      family: (obj.family || []).filter(id => validFamily.has(id)),
      surprise: (obj.surprise || []).filter(id => validSurprise.has(id)),
      blippi: (obj.blippi || []).filter(id => validBlippi.has(id)),
      glow: (obj.glow || []).filter(id => validGlow.has(id)),
      carlogos: (obj.carlogos || []).filter(id => validCarlogos.has(id)),
      done: Object.fromEntries(Object.entries(obj.done || {}).filter(([k, v]) => validGames.has(k) && v)),
    };
  } catch (e) { return null; }
}
function persistAll(){
  try { localStorage.setItem(PROFILE_KEY, JSON.stringify({ current: currentProfile, profiles, prefs })); } catch (e) {}
}
function save(){
  profiles[currentProfile] = { stickers: state.stickers, xmas: state.xmas, family: state.family, surprise: state.surprise, blippi: state.blippi, glow: state.glow, carlogos: state.carlogos, done: state.done };
  prefs = { muted: state.muted, level: state.level, sequential: !!state.sequential, tab: normalizeTab(state.tab), surpriseSub: normalizeSub(state.surpriseSub), homeVersion: prefs.homeVersion || "xmas-default-v1" };
  persistAll();
}
function applyProfile(name, imported){
  currentProfile = name;
  if (imported) profiles[name] = { stickers: imported.stickers, xmas: imported.xmas || [], family: imported.family || [], surprise: imported.surprise || [], blippi: imported.blippi || [], glow: imported.glow || [], carlogos: imported.carlogos || [], done: imported.done };
  else if (!profiles[name]) profiles[name] = { stickers: [], xmas: [], family: [], surprise: [], blippi: [], glow: [], carlogos: [], done: {} };
  const validStickers = validStickerSet(), validXmas = validXmasSet(), validFamily = validFamilySet(), validSurprise = validSurpriseSet(), validBlippi = validBlippiSet(), validGlow = validGlowSet(), validCarlogos = validCarlogosSet();
  const defaultTab = normalizeTab(prefs.tab);
  const defaultSub = normalizeSub(prefs.surpriseSub);
  state = {
    stickers: [...new Set((profiles[name].stickers || []).filter(id => validStickers.has(id)))],
    xmas: [...new Set((profiles[name].xmas || []).filter(id => validXmas.has(id)))],
    family: [...new Set((profiles[name].family || []).filter(id => validFamily.has(id)))],
    surprise: [...new Set((profiles[name].surprise || []).filter(id => validSurprise.has(id)))],
    blippi: [...new Set((profiles[name].blippi || []).filter(id => validBlippi.has(id)))],
    glow: [...new Set((profiles[name].glow || []).filter(id => validGlow.has(id)))],
    carlogos: [...new Set((profiles[name].carlogos || []).filter(id => validCarlogos.has(id)))],
    done: { ...(profiles[name].done || {}) },
    muted: prefs.muted, level: prefs.level, sequential: !!prefs.sequential,
    tab: defaultTab,
    albumTab: defaultTab,
    surpriseSub: defaultSub,
  };
  save();
}
function loadProfiles(){
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw){
      const data = JSON.parse(raw);
      profiles = data.profiles || {};
      prefs = data.prefs || prefs;
      currentProfile = data.current || currentProfile;
      if (!prefs.homeVersion){
        prefs.tab = "xmas";
        prefs.homeVersion = "xmas-default-v1";
      }
    }
    else {
      const legacy = localStorage.getItem(SAVE_KEY);
      if (legacy){
        const old = JSON.parse(legacy);
        profiles.explorer = { stickers: old.stickers || [], xmas: [], family: [], surprise: [], blippi: [], glow: [], carlogos: [], done: old.done || {} };
        prefs = { muted: !!old.muted, level: old.level === "big" ? "big" : "little", tab: "xmas", surpriseSub: "lego", homeVersion: "xmas-default-v1" };
      }
    }
  } catch (e) { /* private mode: play unsaved */ }
  const params = new URLSearchParams(location.search);
  const urlTab = params.get("tab");
  if (urlTab === "xmas" || urlTab === "ocean" || urlTab === "family" || urlTab === "surprise" || urlTab === "blippi" || urlTab === "glow" || urlTab === "carlogos") prefs.tab = urlTab;
  const urlSub = params.get("sub");
  if (urlSub === "lego" || urlSub === "peppa" || urlSub === "cars") prefs.surpriseSub = urlSub;
  const urlProfile = sanitizeProfileName(params.get("profile"));
  const imported = params.get("s") ? decodeState(params.get("s")) : null;
  applyProfile(urlProfile || sanitizeProfileName(currentProfile) || "explorer", imported);
  if (imported){
    // score now lives in this profile — strip it from the URL, keep ?profile=
    try {
      params.delete("s"); params.set("profile", currentProfile);
      history.replaceState(null, "", location.pathname + "?" + params.toString() + location.hash);
    } catch (e) {}
    setTimeout(() => toast(`Welcome back, ${displayName(currentProfile)}! Your stickers travelled with the link.`), 600);
  }
}
loadProfiles();
function profileShareUrl(){
  const u = new URL(location.href);
  u.searchParams.set("profile", currentProfile);
  u.searchParams.set("s", encodeState({ stickers: state.stickers, xmas: state.xmas, family: state.family, surprise: state.surprise, blippi: state.blippi, glow: state.glow, carlogos: state.carlogos, done: state.done }));
  return u.toString();
}
function renderProfileChip(){
  const nameEl = $("#profileName"), avatarEl = $("#profileAvatar"), btn = $("#profileBtn");
  if (!nameEl || !btn) return;
  const disp = displayName(currentProfile);
  nameEl.textContent = disp;
  avatarEl.textContent = disp.charAt(0) || "E";
  btn.setAttribute("aria-label", `Profile ${disp}. Tap to switch profile or copy your profile link.`);
}

/* ============================================================
   AUDIO — one synth bus, pitch variation (audio-design)
   ============================================================ */
let actx = null;
function audioCtx(){
  if (!actx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) actx = new AC(); }
  if (actx && actx.state !== "running") actx.resume().catch(() => {});
  return actx;
}
function tone(freq, dur = .18, type = "sine", vol = .16, delay = 0){
  if (state.muted) return;
  const ctx = audioCtx(); if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator(), g = ctx.createGain();
  // small random detune = SFX variation so repeats don't machine-gun
  osc.frequency.value = freq * rand(.97, 1.03);
  osc.type = type;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + .02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t0); osc.stop(t0 + dur + .05);
}
const sfxPop   = (step = 0) => tone(520 + step * 90, .12, "triangle", .18);
const sfxGood  = () => [523, 659, 784, 1046].forEach((f, i) => tone(f, .22, "triangle", .16, i * .09));
const sfxGentle= () => tone(240, .22, "sine", .1);
const sfxBloop = () => tone(rand(300, 420), .16, "sine", .14);
const sfxBell  = (freq = 880, delay = 0) => { tone(freq, .28, "sine", .15, delay); tone(freq * 2, .16, "sine", .05, delay); };
const sfxSleigh= () => [659, 784, 988, 1047].forEach((f, i) => sfxBell(f, i * .07));

/* Human storyteller voice: clips pre-generated with edge-tts
   (en-IN-NeerjaNeural, -8% rate, +6Hz pitch, loudnorm -16 LUFS) by
   tools/make_voice.py — see audio/voice-manifest.json. The device
   speechSynthesis voice below is ONLY a fallback if a clip can't play.
   One clip at a time, previous one stopped first (no overlaps). */
const VOICE_CLIPS = {
  "inst-dive": "audio/inst-dive.mp3",
  "inst-count": "audio/inst-count.mp3",
  "inst-silhouette": "audio/inst-silhouette.mp3",
  "inst-hide": "audio/inst-hide.mp3",
  "inst-feed": "audio/inst-feed.mp3",
  "inst-memory": "audio/inst-memory.mp3",
  "num-1": "audio/num-1.mp3",
  "num-2": "audio/num-2.mp3",
  "num-3": "audio/num-3.mp3",
  "num-4": "audio/num-4.mp3",
  "num-5": "audio/num-5.mp3",
  "num-6": "audio/num-6.mp3",
  "num-7": "audio/num-7.mp3",
  "num-8": "audio/num-8.mp3",
  "num-9": "audio/num-9.mp3",
  "num-10": "audio/num-10.mp3",
  "friend-whale": "audio/friend-whale.mp3",
  "friend-turtle": "audio/friend-turtle.mp3",
  "friend-crab": "audio/friend-crab.mp3",
  "friend-octopus": "audio/friend-octopus.mp3",
  "friend-jellyfish": "audio/friend-jellyfish.mp3",
  "friend-seahorse": "audio/friend-seahorse.mp3",
  "friend-starfish": "audio/friend-starfish.mp3",
  "friend-shark": "audio/friend-shark.mp3",
  "friend-penguin": "audio/friend-penguin.mp3",
  "friend-squid": "audio/friend-squid.mp3",
  "sticker-whale": "audio/sticker-whale.mp3",
  "sticker-starfish": "audio/sticker-starfish.mp3",
  "sticker-seahorse": "audio/sticker-seahorse.mp3",
  "sticker-squid": "audio/sticker-squid.mp3",
  "sticker-octopus": "audio/sticker-octopus.mp3",
  "sticker-jellyfish": "audio/sticker-jellyfish.mp3",
  "crew-barnacles": "audio/crew-barnacles.mp3",
  "crew-kwazii": "audio/crew-kwazii.mp3",
  "crew-peso": "audio/crew-peso.mp3",
  "crew-inkling": "audio/crew-inkling.mp3",
  "crew-tweak": "audio/crew-tweak.mp3",
  "crew-dashi": "audio/crew-dashi.mp3",
  "found": "audio/found.mp3",
  "sticker-shark": "audio/sticker-shark.mp3",
  "sticker-turtle": "audio/sticker-turtle.mp3",
  "sticker-crab": "audio/sticker-crab.mp3",
  "sticker-penguin": "audio/sticker-penguin.mp3",
  "inst-wash": "audio/inst-wash.mp3",
  "inst-cables": "audio/inst-cables.mp3",
  "inst-bubbles": "audio/inst-bubbles.mp3",
  "inst-teeth": "audio/inst-teeth.mp3",
  "inst-treasure": "audio/inst-treasure.mp3",
  "inst-sizes": "audio/inst-sizes.mp3",
  "inst-photo": "audio/inst-photo.mp3",
  "inst-oddone": "audio/inst-oddone.mp3",
  "inst-catch": "audio/inst-catch.mp3",
  "friend-narwhal": "audio/friend-narwhal.mp3",
  "friend-clownfish": "audio/friend-clownfish.mp3",
  "friend-dolphin": "audio/friend-dolphin.mp3",
  "friend-manta": "audio/friend-manta.mp3",
  "friend-otter": "audio/friend-otter.mp3",
  "sticker-narwhal": "audio/sticker-narwhal.mp3",
  "sticker-clownfish": "audio/sticker-clownfish.mp3",
  "sticker-dolphin": "audio/sticker-dolphin.mp3",
  "sticker-manta": "audio/sticker-manta.mp3",
  "sticker-otter": "audio/sticker-otter.mp3",
  "friend-seal": "audio/friend-seal.mp3",
  "friend-beluga": "audio/friend-beluga.mp3",
  "friend-orca": "audio/friend-orca.mp3",
  "friend-puffer": "audio/friend-puffer.mp3",
  "friend-lobster": "audio/friend-lobster.mp3",
  "friend-walrus": "audio/friend-walrus.mp3",
  "friend-angelfish": "audio/friend-angelfish.mp3",
  "friend-stingray": "audio/friend-stingray.mp3",
  "friend-manatee": "audio/friend-manatee.mp3",
  "friend-hermit": "audio/friend-hermit.mp3",
  "sticker-seal": "audio/sticker-seal.mp3",
  "sticker-beluga": "audio/sticker-beluga.mp3",
  "sticker-orca": "audio/sticker-orca.mp3",
  "sticker-puffer": "audio/sticker-puffer.mp3",
  "sticker-lobster": "audio/sticker-lobster.mp3",
  "sticker-walrus": "audio/sticker-walrus.mp3",
  "sticker-angelfish": "audio/sticker-angelfish.mp3",
  "sticker-stingray": "audio/sticker-stingray.mp3",
  "sticker-manatee": "audio/sticker-manatee.mp3",
  "sticker-hermit": "audio/sticker-hermit.mp3",
  "crew-santa": "audio/crew-santa.mp3",
  "inst-xtree": "audio/inst-xtree.mp3",
  "inst-xgift": "audio/inst-xgift.mp3",
  "inst-xcookies": "audio/inst-xcookies.mp3",
  "inst-xbell": "audio/inst-xbell.mp3",
  "inst-xreindeer": "audio/inst-xreindeer.mp3",
  "inst-xsnowman": "audio/inst-xsnowman.mp3",
  "inst-xlights": "audio/inst-xlights.mp3",
  "inst-xstocking": "audio/inst-xstocking.mp3",
  "inst-xsleigh": "audio/inst-xsleigh.mp3",
  "inst-xchimney": "audio/inst-xchimney.mp3",
  "inst-xrobot": "audio/inst-xrobot.mp3",
  "inst-xtrain": "audio/inst-xtrain.mp3",
  "inst-xrocket": "audio/inst-xrocket.mp3",
  "inst-xgears": "audio/inst-xgears.mp3",
  "inst-xbridge": "audio/inst-xbridge.mp3",
  "inst-xcircuit": "audio/inst-xcircuit.mp3",
  "inst-xmagnet": "audio/inst-xmagnet.mp3",
  "inst-xradar": "audio/inst-xradar.mp3",
  "inst-xdino": "audio/inst-xdino.mp3",
  "inst-xgupa": "audio/inst-xgupa.mp3",
  "inst-xgupb": "audio/inst-xgupb.mp3",
  "inst-xgups": "audio/inst-xgups.mp3",
  "inst-xterragup": "audio/inst-xterragup.mp3",
  "inst-xgupx": "audio/inst-xgupx.mp3",
  "inst-xgupz": "audio/inst-xgupz.mp3",
  "xwin-xtree": "audio/xwin-xtree.mp3",
  "xwin-xgift": "audio/xwin-xgift.mp3",
  "xwin-xcookies": "audio/xwin-xcookies.mp3",
  "xwin-xbell": "audio/xwin-xbell.mp3",
  "xwin-xreindeer": "audio/xwin-xreindeer.mp3",
  "xwin-xsnowman": "audio/xwin-xsnowman.mp3",
  "xwin-xlights": "audio/xwin-xlights.mp3",
  "xwin-xstocking": "audio/xwin-xstocking.mp3",
  "xwin-xsleigh": "audio/xwin-xsleigh.mp3",
  "xwin-xchimney": "audio/xwin-xchimney.mp3",
  "xwin-xrobot": "audio/xwin-xrobot.mp3",
  "xwin-xtrain": "audio/xwin-xtrain.mp3",
  "xwin-xrocket": "audio/xwin-xrocket.mp3",
  "xwin-xgears": "audio/xwin-xgears.mp3",
  "xwin-xbridge": "audio/xwin-xbridge.mp3",
  "xwin-xcircuit": "audio/xwin-xcircuit.mp3",
  "xwin-xmagnet": "audio/xwin-xmagnet.mp3",
  "xwin-xradar": "audio/xwin-xradar.mp3",
  "xwin-xdino": "audio/xwin-xdino.mp3",
  "xwin-xgupa": "audio/xwin-xgupa.mp3",
  "xwin-xgupb": "audio/xwin-xgupb.mp3",
  "xwin-xgups": "audio/xwin-xgups.mp3",
  "xwin-xterragup": "audio/xwin-xterragup.mp3",
  "xwin-xgupx": "audio/xwin-xgupx.mp3",
  "xwin-xgupz": "audio/xwin-xgupz.mp3",
  "win-hello": "audio/win-hello.mp3",
  "win-colors": "audio/win-colors.mp3",
  "win-bubblesort": "audio/win-bubblesort.mp3",
  "win-shapes": "audio/win-shapes.mp3",
  "win-matching": "audio/win-matching.mp3",
  "win-bigsmall": "audio/win-bigsmall.mp3",
  "win-patterns": "audio/win-patterns.mp3",
  "win-rescue": "audio/win-rescue.mp3",
  "win-moreless": "audio/win-moreless.mp3",
  "win-sequence": "audio/win-sequence.mp3",
  "inst-hello": "audio/inst-hello.mp3",
  "inst-colors": "audio/inst-colors.mp3",
  "inst-bubblesort": "audio/inst-bubblesort.mp3",
  "inst-shapes": "audio/inst-shapes.mp3",
  "inst-matching": "audio/inst-matching.mp3",
  "inst-bigsmall": "audio/inst-bigsmall.mp3",
  "inst-patterns": "audio/inst-patterns.mp3",
  "inst-rescue": "audio/inst-rescue.mp3",
  "inst-moreless": "audio/inst-moreless.mp3",
  "inst-sequence": "audio/inst-sequence.mp3",
  "bonus-fact-whale": "audio/bonus-fact-whale.mp3",
  "bonus-fact-starfish": "audio/bonus-fact-starfish.mp3",
  "bonus-fact-octopus": "audio/bonus-fact-octopus.mp3",
  "bonus-fact-penguin": "audio/bonus-fact-penguin.mp3",
  "bonus-fact-crab": "audio/bonus-fact-crab.mp3",
  "bonus-fact-turtle": "audio/bonus-fact-turtle.mp3",
  "bonus-fact-shark": "audio/bonus-fact-shark.mp3",
  "bonus-fact-narwhal": "audio/bonus-fact-narwhal.mp3",
  "bonus-fact-clownfish": "audio/bonus-fact-clownfish.mp3",
  "bonus-fact-dolphin": "audio/bonus-fact-dolphin.mp3",
  "bonus-fact-manta": "audio/bonus-fact-manta.mp3",
  "bonus-fact-otter": "audio/bonus-fact-otter.mp3",
  "mix-green": "audio/mix-green.mp3",
  "mix-purple": "audio/mix-purple.mp3",
  "mix-orange": "audio/mix-orange.mp3",
  "mix-pink": "audio/mix-pink.mp3",
  "mix-lightblue": "audio/mix-lightblue.mp3",
  "mix-teal": "audio/mix-teal.mp3",
  "shape-circle": "audio/shape-circle.mp3",
  "shape-star": "audio/shape-star.mp3",
  "shape-triangle": "audio/shape-triangle.mp3",
  "shape-square": "audio/shape-square.mp3",
  "shape-rectangle": "audio/shape-rectangle.mp3",
  "shape-hexagon": "audio/shape-hexagon.mp3",
  "bonus-matching": "audio/bonus-matching.mp3",
  "bonus-rescue": "audio/bonus-rescue.mp3",
  "bonus-add": "audio/bonus-add.mp3",
  "bonus-small": "audio/bonus-small.mp3",
  "bonus-middle": "audio/bonus-middle.mp3",
  "bonus-big": "audio/bonus-big.mp3",
  "bonus-pattern": "audio/bonus-pattern.mp3",
  "bonus-more": "audio/bonus-more.mp3",
  "bonus-fewer": "audio/bonus-fewer.mp3",
  "bonus-sequence": "audio/bonus-sequence.mp3",
  "bonus-win": "audio/bonus-win.mp3",
  "xmas-hoho": "audio/xmas-hoho.mp3",
  "xmas-song": "audio/xmas-song.mp3",
  "crew-avyan": "audio/crew-avyan.mp3",
  "crew-nancy": "audio/crew-nancy.mp3",
  "crew-abhi": "audio/crew-abhi.mp3",
  "crew-ishumama": "audio/crew-ishumama.mp3",
  "crew-alpumami": "audio/crew-alpumami.mp3",
  "crew-nani": "audio/crew-nani.mp3",
  "crew-nana": "audio/crew-nana.mp3",
  "crew-dada": "audio/crew-dada.mp3",
  "inst-fmorning": "audio/inst-fmorning.mp3",
  "inst-fbus": "audio/inst-fbus.mp3",
  "inst-fkitchen": "audio/inst-fkitchen.mp3",
  "inst-ftree": "audio/inst-ftree.mp3",
  "inst-fnamaste": "audio/inst-fnamaste.mp3",
  "inst-ftidy": "audio/inst-ftidy.mp3",
  "inst-fmama": "audio/inst-fmama.mp3",
  "inst-frangoli": "audio/inst-frangoli.mp3",
  "inst-fdiwali": "audio/inst-fdiwali.mp3",
  "inst-ffeast": "audio/inst-ffeast.mp3",
  "fwin-fmorning": "audio/fwin-fmorning.mp3",
  "fwin-fbus": "audio/fwin-fbus.mp3",
  "fwin-fkitchen": "audio/fwin-fkitchen.mp3",
  "fwin-ftree": "audio/fwin-ftree.mp3",
  "fwin-fnamaste": "audio/fwin-fnamaste.mp3",
  "fwin-ftidy": "audio/fwin-ftidy.mp3",
  "fwin-fmama": "audio/fwin-fmama.mp3",
  "fwin-frangoli": "audio/fwin-frangoli.mp3",
  "fwin-fdiwali": "audio/fwin-fdiwali.mp3",
  "fwin-ffeast": "audio/fwin-ffeast.mp3",
  "fam-morn-brush": "audio/fam-morn-brush.mp3",
  "fam-morn-wash": "audio/fam-morn-wash.mp3",
  "fam-morn-dress": "audio/fam-morn-dress.mp3",
  "fam-morn-tv": "audio/fam-morn-tv.mp3",
  "fam-morn-bag": "audio/fam-morn-bag.mp3",
  "fam-bus-look": "audio/fam-bus-look.mp3",
  "fam-bus-oyster": "audio/fam-bus-oyster.mp3",
  "fam-bus-drive1": "audio/fam-bus-drive1.mp3",
  "fam-bus-drive2": "audio/fam-bus-drive2.mp3",
  "fam-bus-drive3": "audio/fam-bus-drive3.mp3",
  "fam-kit-soap": "audio/fam-kit-soap.mp3",
  "fam-kit-pack": "audio/fam-kit-pack.mp3",
  "fam-kit-junk": "audio/fam-kit-junk.mp3",
  "fam-kit-round2": "audio/fam-kit-round2.mp3",
  "ftree-q-avyan": "audio/ftree-q-avyan.mp3",
  "ftree-q-mama": "audio/ftree-q-mama.mp3",
  "ftree-q-mami": "audio/ftree-q-mami.mp3",
  "ftree-q-nani": "audio/ftree-q-nani.mp3",
  "ftree-q-nana": "audio/ftree-q-nana.mp3",
  "ftree-q-dada": "audio/ftree-q-dada.mp3",
  "ftree-q-nancy": "audio/ftree-q-nancy.mp3",
  "ftree-q-abhi": "audio/ftree-q-abhi.mp3",
  "fnam-q-1": "audio/fnam-q-1.mp3",
  "fnam-q-2": "audio/fnam-q-2.mp3",
  "fnam-q-3": "audio/fnam-q-3.mp3",
  "fnam-q-4": "audio/fnam-q-4.mp3",
  "fnam-q-5": "audio/fnam-q-5.mp3",
  "fnam-bad": "audio/fnam-bad.mp3",
  "fam-tidy-room": "audio/fam-tidy-room.mp3",
  "fam-tidy-rain": "audio/fam-tidy-rain.mp3",
  "fam-tidy-flipflop": "audio/fam-tidy-flipflop.mp3",
  "fam-mama-bowl": "audio/fam-mama-bowl.mp3",
  "fam-mama-six": "audio/fam-mama-six.mp3",
  "fam-mama-four": "audio/fam-mama-four.mp3",
  "fam-mama-chai": "audio/fam-mama-chai.mp3",
  "fam-rang-start": "audio/fam-rang-start.mp3",
  "fam-rang-center": "audio/fam-rang-center.mp3",
  "fam-rang-hint": "audio/fam-rang-hint.mp3",
  "fam-diw-safe": "audio/fam-diw-safe.mp3",
  "fam-diw-order": "audio/fam-diw-order.mp3",
  "fam-diw-skip": "audio/fam-diw-skip.mp3",
  "fam-fst-serve": "audio/fam-fst-serve.mp3",
  "fam-fst-avyan": "audio/fam-fst-avyan.mp3",
  "fam-fst-nancy": "audio/fam-fst-nancy.mp3",
  "fam-fst-abhi": "audio/fam-fst-abhi.mp3",
  "fam-fst-nani": "audio/fam-fst-nani.mp3",
  "fam-fst-dada": "audio/fam-fst-dada.mp3",
  "fam-fst-nana": "audio/fam-fst-nana.mp3",
  "fam-fst-ishumama": "audio/fam-fst-ishumama.mp3",
  "fam-fst-alpumami": "audio/fam-fst-alpumami.mp3",
  "fam-fst-bed": "audio/fam-fst-bed.mp3",
  "fam-fst-photo": "audio/fam-fst-photo.mp3",
  "crew-legobuilder": "audio/crew-legobuilder.mp3",
  "crew-peppapal": "audio/crew-peppapal.mp3",
  "crew-turbomax": "audio/crew-turbomax.mp3",
  "inst-slegotrain": "audio/inst-slegotrain.mp3",
  "inst-slegofire": "audio/inst-slegofire.mp3",
  "inst-slegobot": "audio/inst-slegobot.mp3",
  "inst-slegobridge": "audio/inst-slegobridge.mp3",
  "inst-slegorocket": "audio/inst-slegorocket.mp3",
  "inst-speppapuddle": "audio/inst-speppapuddle.mp3",
  "inst-speppatrain": "audio/inst-speppatrain.mp3",
  "inst-speppagarden": "audio/inst-speppagarden.mp3",
  "inst-speppatree": "audio/inst-speppatree.mp3",
  "inst-speppaboat": "audio/inst-speppaboat.mp3",
  "inst-scarbuild": "audio/inst-scarbuild.mp3",
  "inst-scarfuel": "audio/inst-scarfuel.mp3",
  "inst-scarrace": "audio/inst-scarrace.mp3",
  "inst-scarwash": "audio/inst-scarwash.mp3",
  "inst-scarramp": "audio/inst-scarramp.mp3",
  "swin-slegotrain": "audio/swin-slegotrain.mp3",
  "swin-slegofire": "audio/swin-slegofire.mp3",
  "swin-slegobot": "audio/swin-slegobot.mp3",
  "swin-slegobridge": "audio/swin-slegobridge.mp3",
  "swin-slegorocket": "audio/swin-slegorocket.mp3",
  "swin-speppapuddle": "audio/swin-speppapuddle.mp3",
  "swin-speppatrain": "audio/swin-speppatrain.mp3",
  "swin-speppagarden": "audio/swin-speppagarden.mp3",
  "swin-speppatree": "audio/swin-speppatree.mp3",
  "swin-speppaboat": "audio/swin-speppaboat.mp3",
  "swin-scarbuild": "audio/swin-scarbuild.mp3",
  "swin-scarfuel": "audio/swin-scarfuel.mp3",
  "swin-scarrace": "audio/swin-scarrace.mp3",
  "swin-scarwash": "audio/swin-scarwash.mp3",
  "swin-scarramp": "audio/swin-scarramp.mp3",
  "spr-lego-stud": "audio/spr-lego-stud.mp3",
  "spr-lego-coal": "audio/spr-lego-coal.mp3",
  "spr-lego-fire": "audio/spr-lego-fire.mp3",
  "spr-lego-botrun": "audio/spr-lego-botrun.mp3",
  "spr-lego-balance": "audio/spr-lego-balance.mp3",
  "spr-lego-launch": "audio/spr-lego-launch.mp3",
  "spr-pep-jump": "audio/spr-pep-jump.mp3",
  "spr-pep-ticket": "audio/spr-pep-ticket.mp3",
  "spr-pep-pick": "audio/spr-pep-pick.mp3",
  "spr-pep-blend": "audio/spr-pep-blend.mp3",
  "spr-pep-crank": "audio/spr-pep-crank.mp3",
  "spr-pep-slice": "audio/spr-pep-slice.mp3",
  "spr-pep-boat": "audio/spr-pep-boat.mp3",
  "spr-car-bolt": "audio/spr-car-bolt.mp3",
  "spr-car-psi": "audio/spr-car-psi.mp3",
  "spr-car-fuel": "audio/spr-car-fuel.mp3",
  "spr-car-race": "audio/spr-car-race.mp3",
  "spr-car-foam": "audio/spr-car-foam.mp3",
  "spr-car-wire": "audio/spr-car-wire.mp3",
  "spr-car-ramp": "audio/spr-car-ramp.mp3",
  "inst-slegotower": "audio/inst-slegotower.mp3",
  "inst-slegocastle": "audio/inst-slegocastle.mp3",
  "inst-slegoheli": "audio/inst-slegoheli.mp3",
  "inst-slegopark": "audio/inst-slegopark.mp3",
  "inst-slegomonster": "audio/inst-slegomonster.mp3",
  "swin-slegotower": "audio/swin-slegotower.mp3",
  "swin-slegocastle": "audio/swin-slegocastle.mp3",
  "swin-slegoheli": "audio/swin-slegoheli.mp3",
  "swin-slegopark": "audio/swin-slegopark.mp3",
  "swin-slegomonster": "audio/swin-slegomonster.mp3",
  "spr-lego-zoo": "audio/spr-lego-zoo.mp3",
  "spr-lego-catapult": "audio/spr-lego-catapult.mp3",
  "spr-lego-heli": "audio/spr-lego-heli.mp3",
  "spr-lego-coaster": "audio/spr-lego-coaster.mp3",
  "spr-lego-monster": "audio/spr-lego-monster.mp3",
  "inst-speppadino": "audio/inst-speppadino.mp3",
  "inst-speppaice": "audio/inst-speppaice.mp3",
  "inst-speppacamp": "audio/inst-speppacamp.mp3",
  "inst-speppafarm": "audio/inst-speppafarm.mp3",
  "inst-speppaparty": "audio/inst-speppaparty.mp3",
  "swin-speppadino": "audio/swin-speppadino.mp3",
  "swin-speppaice": "audio/swin-speppaice.mp3",
  "swin-speppacamp": "audio/swin-speppacamp.mp3",
  "swin-speppafarm": "audio/swin-speppafarm.mp3",
  "swin-speppaparty": "audio/swin-speppaparty.mp3",
  "spr-pep-dino": "audio/spr-pep-dino.mp3",
  "spr-pep-ice": "audio/spr-pep-ice.mp3",
  "spr-pep-camp": "audio/spr-pep-camp.mp3",
  "spr-pep-farm": "audio/spr-pep-farm.mp3",
  "spr-pep-party": "audio/spr-pep-party.mp3",
  "inst-scarpaint": "audio/inst-scarpaint.mp3",
  "inst-scarpolice": "audio/inst-scarpolice.mp3",
  "inst-scartow": "audio/inst-scartow.mp3",
  "inst-scarpizza": "audio/inst-scarpizza.mp3",
  "inst-scarmud": "audio/inst-scarmud.mp3",
  "swin-scarpaint": "audio/swin-scarpaint.mp3",
  "swin-scarpolice": "audio/swin-scarpolice.mp3",
  "swin-scartow": "audio/swin-scartow.mp3",
  "swin-scarpizza": "audio/swin-scarpizza.mp3",
  "swin-scarmud": "audio/swin-scarmud.mp3",
  "spr-car-paint": "audio/spr-car-paint.mp3",
  "spr-car-police": "audio/spr-car-police.mp3",
  "spr-car-tow": "audio/spr-car-tow.mp3",
  "spr-car-pizza": "audio/spr-car-pizza.mp3",
  "spr-car-mud": "audio/spr-car-mud.mp3",
  "crew-blippi": "audio/crew-blippi.mp3",
  "crew-meekah": "audio/crew-meekah.mp3",
  "inst-bexcavator": "audio/inst-bexcavator.mp3",
  "inst-bsinkfloat": "audio/inst-bsinkfloat.mp3",
  "inst-bdinopark": "audio/inst-bdinopark.mp3",
  "inst-bmusicstudio": "audio/inst-bmusicstudio.mp3",
  "inst-bphoneplay": "audio/inst-bphoneplay.mp3",
  "bwin-bexcavator": "audio/bwin-bexcavator.mp3",
  "bwin-bsinkfloat": "audio/bwin-bsinkfloat.mp3",
  "bwin-bdinopark": "audio/bwin-bdinopark.mp3",
  "bwin-bmusicstudio": "audio/bwin-bmusicstudio.mp3",
  "bwin-bphoneplay": "audio/bwin-bphoneplay.mp3",
  "blp-dig-load": "audio/blp-dig-load.mp3",
  "blp-dig-dump": "audio/blp-dig-dump.mp3",
  "blp-sink-ask": "audio/blp-sink-ask.mp3",
  "blp-dino-brush": "audio/blp-dino-brush.mp3",
  "blp-dino-roar": "audio/blp-dino-roar.mp3",
  "blp-music-jam": "audio/blp-music-jam.mp3",
  "blp-phone-ring": "audio/blp-phone-ring.mp3",
  "blp-phone-pit": "audio/blp-phone-pit.mp3",
  "crew-glowy": "audio/crew-glowy.mp3",
  "crew-hoots": "audio/crew-hoots.mp3",
  "inst-gflashlight": "audio/inst-gflashlight.mp3",
  "inst-geyes": "audio/inst-geyes.mp3",
  "inst-gghost": "audio/inst-gghost.mp3",
  "inst-gspider": "audio/inst-gspider.mp3",
  "inst-gpumpkin": "audio/inst-gpumpkin.mp3",
  "inst-gpotions": "audio/inst-gpotions.mp3",
  "inst-gskelly": "audio/inst-gskelly.mp3",
  "inst-gbatfly": "audio/inst-gbatfly.mp3",
  "inst-gclock": "audio/inst-gclock.mp3",
  "inst-gmanor": "audio/inst-gmanor.mp3",
  "gwin-gflashlight": "audio/gwin-gflashlight.mp3",
  "gwin-geyes": "audio/gwin-geyes.mp3",
  "gwin-gghost": "audio/gwin-gghost.mp3",
  "gwin-gspider": "audio/gwin-gspider.mp3",
  "gwin-gpumpkin": "audio/gwin-gpumpkin.mp3",
  "gwin-gpotions": "audio/gwin-gpotions.mp3",
  "gwin-gskelly": "audio/gwin-gskelly.mp3",
  "gwin-gbatfly": "audio/gwin-gbatfly.mp3",
  "gwin-gclock": "audio/gwin-gclock.mp3",
  "gwin-gmanor": "audio/gwin-gmanor.mp3",
  "glow-charge": "audio/glow-charge.mp3",
  "glow-sweep": "audio/glow-sweep.mp3",
  "glow-eyes": "audio/glow-eyes.mp3",
  "glow-lightsout": "audio/glow-lightsout.mp3",
  "glow-ghostpeek": "audio/glow-ghostpeek.mp3",
  "glow-web": "audio/glow-web.mp3",
  "glow-pumpkin": "audio/glow-pumpkin.mp3",
  "glow-potion": "audio/glow-potion.mp3",
  "glow-bones": "audio/glow-bones.mp3",
  "glow-bat": "audio/glow-bat.mp3",
  "glow-clock": "audio/glow-clock.mp3",
  "glow-manor": "audio/glow-manor.mp3",
  "crew-skelly": "audio/crew-skelly.mp3",
  "inst-gmirror": "audio/inst-gmirror.mp3",
  "inst-gmaze": "audio/inst-gmaze.mp3",
  "inst-gscale": "audio/inst-gscale.mp3",
  "inst-gcipher": "audio/inst-gcipher.mp3",
  "inst-gpipes": "audio/inst-gpipes.mp3",
  "inst-gcircuits": "audio/inst-gcircuits.mp3",
  "inst-gvault": "audio/inst-gvault.mp3",
  "inst-gplanets": "audio/inst-gplanets.mp3",
  "inst-ggears": "audio/inst-ggears.mp3",
  "inst-gmemory": "audio/inst-gmemory.mp3",
  "inst-gbridge": "audio/inst-gbridge.mp3",
  "inst-gsorting": "audio/inst-gsorting.mp3",
  "inst-gorgan": "audio/inst-gorgan.mp3",
  "inst-glaser": "audio/inst-glaser.mp3",
  "inst-gmansion": "audio/inst-gmansion.mp3",
  "gwin-gmirror": "audio/gwin-gmirror.mp3",
  "gwin-gmaze": "audio/gwin-gmaze.mp3",
  "gwin-gscale": "audio/gwin-gscale.mp3",
  "gwin-gcipher": "audio/gwin-gcipher.mp3",
  "gwin-gpipes": "audio/gwin-gpipes.mp3",
  "gwin-gcircuits": "audio/gwin-gcircuits.mp3",
  "gwin-gvault": "audio/gwin-gvault.mp3",
  "gwin-gplanets": "audio/gwin-gplanets.mp3",
  "gwin-ggears": "audio/gwin-ggears.mp3",
  "gwin-gmemory": "audio/gwin-gmemory.mp3",
  "gwin-gbridge": "audio/gwin-gbridge.mp3",
  "gwin-gsorting": "audio/gwin-gsorting.mp3",
  "gwin-gorgan": "audio/gwin-gorgan.mp3",
  "gwin-glaser": "audio/gwin-glaser.mp3",
  "gwin-gmansion": "audio/gwin-gmansion.mp3",
  "glow-mirror": "audio/glow-mirror.mp3",
  "glow-maze": "audio/glow-maze.mp3",
  "glow-scale": "audio/glow-scale.mp3",
  "glow-cipher": "audio/glow-cipher.mp3",
  "glow-pipes": "audio/glow-pipes.mp3",
  "glow-circuits": "audio/glow-circuits.mp3",
  "glow-vault": "audio/glow-vault.mp3",
  "glow-planets": "audio/glow-planets.mp3",
  "glow-gears": "audio/glow-gears.mp3",
  "glow-memory": "audio/glow-memory.mp3",
  "glow-bridge": "audio/glow-bridge.mp3",
  "glow-sorting": "audio/glow-sorting.mp3",
  "glow-organ": "audio/glow-organ.mp3",
  "glow-laser": "audio/glow-laser.mp3",
  "glow-mansion": "audio/glow-mansion.mp3",
  "crew-rally": "audio/crew-rally.mp3",
  "inst-clwarmup": "audio/inst-clwarmup.mp3",
  "inst-clmatch": "audio/inst-clmatch.mp3",
  "inst-clscratch": "audio/inst-clscratch.mp3",
  "inst-clcountry": "audio/inst-clcountry.mp3",
  "inst-clparts": "audio/inst-clparts.mp3",
  "inst-clzoom": "audio/inst-clzoom.mp3",
  "inst-clspell": "audio/inst-clspell.mp3",
  "inst-clsort": "audio/inst-clsort.mp3",
  "inst-clblitz": "audio/inst-clblitz.mp3",
  "inst-clchamp": "audio/inst-clchamp.mp3",
  "cwin-clwarmup": "audio/cwin-clwarmup.mp3",
  "cwin-clmatch": "audio/cwin-clmatch.mp3",
  "cwin-clscratch": "audio/cwin-clscratch.mp3",
  "cwin-clcountry": "audio/cwin-clcountry.mp3",
  "cwin-clparts": "audio/cwin-clparts.mp3",
  "cwin-clzoom": "audio/cwin-clzoom.mp3",
  "cwin-clspell": "audio/cwin-clspell.mp3",
  "cwin-clsort": "audio/cwin-clsort.mp3",
  "cwin-clblitz": "audio/cwin-clblitz.mp3",
  "cwin-clchamp": "audio/cwin-clchamp.mp3",
  "car-warmup": "audio/car-warmup.mp3",
  "car-match": "audio/car-match.mp3",
  "car-scratch": "audio/car-scratch.mp3",
  "car-country": "audio/car-country.mp3",
  "car-parts": "audio/car-parts.mp3",
  "car-zoom": "audio/car-zoom.mp3",
  "car-spell": "audio/car-spell.mp3",
  "car-sort": "audio/car-sort.mp3",
  "car-blitz": "audio/car-blitz.mp3",
  "car-champ": "audio/car-champ.mp3",
};
const voiceEl = new Audio();
voiceEl.preload = "auto";
const bgMusicEl = new Audio();
bgMusicEl.loop = true;
bgMusicEl.preload = "auto";
bgMusicEl.volume = 0.34;
let bgMusicWanted = true;
let bgMusicPlaying = false;
let greetedXmas = false;

let queuedSpeech = null;
let voiceBusy = false;

function duckMusic(ducked){
  try { bgMusicEl.volume = ducked ? 0.12 : 0.34; } catch (e) {}
}
voiceEl.addEventListener("ended", () => {
  voiceBusy = false;
  duckMusic(false);
  if (queuedSpeech){
    const q = queuedSpeech;
    queuedSpeech = null;
    speak(q.text, q.clip);
  }
});
function renderMusicBtn(){
  const btn = $("#musicBtn");
  if (!btn) return;
  btn.hidden = state.tab !== "xmas";
  const on = bgMusicPlaying && !state.muted;
  btn.classList.toggle("is-playing", on);
  btn.setAttribute("aria-pressed", String(on));
  const lbl = $("#musicBtnLabel");
  if (lbl) lbl.textContent = on ? "Jingle Bells: On" : "Play Holiday Song";
}
function stopHolidayMusic(){
  bgMusicPlaying = false;
  try { bgMusicEl.pause(); } catch (e) {}
  renderMusicBtn();
}
function startHolidayMusic({ withHoHo = false } = {}){
  if (state.muted || !bgMusicWanted || state.tab !== "xmas" || currentGame){
    renderMusicBtn();
    return;
  }
  const songSrc = VOICE_CLIPS["xmas-song"];
  if (!bgMusicEl.getAttribute("src")) bgMusicEl.src = songSrc;
  bgMusicEl.loop = true;
  duckMusic(false);
  if (withHoHo && !greetedXmas){
    greetedXmas = true;
    speak("Ha ha ha, ho ho ho! Merry Christmas!", "xmas-hoho");
  }
  const played = bgMusicEl.play();
  if (played && played.then){
    played.then(() => { bgMusicPlaying = true; renderMusicBtn(); })
          .catch(() => { bgMusicPlaying = false; renderMusicBtn(); });
  } else {
    bgMusicPlaying = true;
    renderMusicBtn();
  }
}
let speakSeq = 0;
let cachedSynthVoice = null;
function pickFemaleSynthVoice(){
  if (cachedSynthVoice) return cachedSynthVoice;
  const vs = ("speechSynthesis" in window && speechSynthesis.getVoices?.()) || [];
  if (!vs.length) return null;
  const en = vs.filter(v => /^en/i.test(v.lang || ""));
  const list = en.length ? en : vs;
  const femaleRx = /neerja|heera|veena|samantha|victoria|karen|moira|tessa|kate|serena|fiona|zira|aria|jenny|ava|allison|susan|female/i;
  const maleRx = /rishi|daniel|alex|fred|thomas|oliver|arthur|david|mark|george|ryan|guy|prabhat|male/i;
  cachedSynthVoice =
    list.find(v => /en[-_]in/i.test(v.lang || "") && femaleRx.test(v.name || "")) ||
    list.find(v => femaleRx.test(v.name || "")) ||
    list.find(v => !maleRx.test(v.name || "")) ||
    null;
  return cachedSynthVoice;
}
if ("speechSynthesis" in window && speechSynthesis.addEventListener){
  speechSynthesis.addEventListener("voiceschanged", () => { cachedSynthVoice = null; });
}
function synthSpeak(text){
  if (!("speechSynthesis" in window) || !text) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickFemaleSynthVoice();
    if (v) u.voice = v;
    u.lang = (v && v.lang) || "en-IN";
    u.rate = .92; u.pitch = 1.14;
    speechSynthesis.speak(u);
  } catch (e) {}
}
function speak(text, clipKey, dataUri, opts = {}){
  if (state.muted) return;
  const seq = ++speakSeq;
  if (!opts.keepQueue) queuedSpeech = null;
  voiceBusy = true;
  try { voiceEl.pause(); } catch (e) {}
  try { speechSynthesis.cancel(); } catch (e) {}
  const src = dataUri || (clipKey && VOICE_CLIPS[clipKey]);
  if (!src){ voiceBusy = false; synthSpeak(text); return; }
  duckMusic(true);
  voiceEl.src = src;
  voiceEl.onerror = () => {
    if (seq !== speakSeq) return;
    voiceBusy = false; duckMusic(false); synthSpeak(text);
  };
  const played = voiceEl.play();
  if (played && played.catch){
    played.catch(err => {
      if (seq !== speakSeq) return;
      voiceBusy = false; duckMusic(false);
      // Interrupted or browser autoplay-gated MP3 clips must not swap to an OS male fallback voice
      if (err && (err.name === "AbortError" || err.name === "NotAllowedError")) return;
      if (!clipKey || !VOICE_CLIPS[clipKey]) synthSpeak(text);
    });
  }
}
function speakPrompt(text, clipKey, isInitial = false){
  if (state.muted) return;
  if (isInitial && voiceBusy){
    queuedSpeech = { text, clip: clipKey };
    return;
  }
  speak(text, clipKey);
}
function stopSpeaking(){
  queuedSpeech = null;
  voiceBusy = false;
  voiceEl.onerror = null;
  duckMusic(false);
  try { voiceEl.pause(); voiceEl.currentTime = 0; } catch (e) {}
  try { speechSynthesis.cancel(); } catch (e) {}
}

/* ============================================================
   FEEDBACK HELPERS (game-feel: small tier — pops + bursts)
   ============================================================ */
function burst(stage, x, y){
  const colors = ["#ffc93c", "#ff7a59", "#2bb3e6", "#ff6fa5", "#3ecf6e"];
  for (let i = 0; i < 10; i++){
    const p = document.createElement("span");
    p.className = "burst-particle";
    p.style.background = pick(colors);
    p.style.left = x + "px"; p.style.top = y + "px";
    stage.appendChild(p);
    const ang = (i / 10) * Math.PI * 2 + rand(-.2, .2), dist = rand(44, 92);
    if (p.animate){
      p.animate([
        { transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist}px)) scale(.3)`, opacity: 0 },
      ], { duration: 550, easing: "ease-out" }).onfinish = () => p.remove();
    } else setTimeout(() => p.remove(), 550);
  }
}
let toastTimer = null;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}
function feedback(msg){ $("#gameFeedback").textContent = msg; }
function setDots(done, total){
  const wrap = $("#progressDots");
  wrap.innerHTML = Array.from({ length: total }, (_, i) =>
    `<span class="${i < done ? "filled" : ""}"></span>`).join("");
}

/* ============================================================
   HUB RENDERING
   ============================================================ */
function isLevelUnlocked(game){
  if (!state.sequential || state.done[game.id] || game.level === 1) return true;
  const list = gamesForTab(game.tab, game.sub);
  const prev = list[game.level - 2];
  return !prev || !!state.done[prev.id];
}
function nextUnplayedGame(tab = state.tab, sub = state.surpriseSub){
  const list = gamesForTab(tab, sub);
  return list.find(g => !state.done[g.id]) || list[0];
}
function renderSequentialBtn(){
  const btn = $("#seqBtn");
  if (!btn) return;
  const on = !!state.sequential;
  const total = gamesForTab(state.tab, state.surpriseSub).length;
  btn.classList.toggle("is-active", on);
  btn.setAttribute("aria-pressed", String(on));
  btn.textContent = `Order 1–${total}: ${on ? "On" : "Off"}`;
}

let activeCrewId = "inkling";
function renderHub(){
  const tab = normalizeTab(state.tab);
  const sub = normalizeSub(state.surpriseSub);
  const isXmas = tab === "xmas", isFamily = tab === "family", isSurprise = tab === "surprise", isBlippi = tab === "blippi", isGlow = tab === "glow", isCarlogos = tab === "carlogos";
  document.body.classList.toggle("is-xmas", isXmas);
  document.body.classList.toggle("is-family", isFamily);
  document.body.classList.toggle("is-surprise", isSurprise);
  document.body.classList.toggle("is-blippi", isBlippi);
  document.body.classList.toggle("is-glow", isGlow);
  document.body.classList.toggle("is-carlogos", isCarlogos);
  $$(".mode-btn").forEach(b => {
    const on = b.dataset.tab === tab;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", String(on));
  });

  const subBar = $("#surpriseSubTabs");
  if (subBar) subBar.toggleAttribute("hidden", !isSurprise);
  const subLabelMap = { lego: "LEGO Bricks", peppa: "Peppa Pig World", cars: "Car Garage & Race" };
  const subHostMap = { lego: "legobuilder", peppa: "peppapal", cars: "turbomax" };
  $$(".sub-tab").forEach(b => {
    const on = b.dataset.sub === sub;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", String(on));
  });
  ["lego", "peppa", "cars"].forEach(k => {
    const gList = gamesForTab("surprise", k);
    const dCount = gList.filter(g => state.done[g.id]).length;
    const el = $(k === "lego" ? "#subCountLego" : k === "peppa" ? "#subCountPeppa" : "#subCountCars");
    if (el) el.textContent = `${dCount}/${gList.length}`;
  });

  const list = gamesForTab(tab, sub);
  const doneCount = list.filter(g => state.done[g.id]).length;
  const nextGame = nextUnplayedGame(tab, sub);
  const keepsakeCount = XMAS_KEEPSAKES.filter(k => (state.xmas || []).includes(k.id)).length;
  const familyCount = FAMILY_KEEPSAKES.filter(k => (state.family || []).includes(k.id)).length;
  const surpriseCount = SURPRISE_KEEPSAKES.filter(s => (state.surprise || []).includes(s.id)).length;
  const blippiCount = BLIPPI_KEEPSAKES.filter(b => (state.blippi || []).includes(b.id)).length;
  const glowCount = GLOW_KEEPSAKES.filter(g => (state.glow || []).includes(g.id)).length;
  const carlogosCount = CARLOGOS_KEEPSAKES.filter(c => (state.carlogos || []).includes(c.id)).length;

  $("#stickerCount").textContent = isCarlogos ? carlogosCount : isGlow ? glowCount : isBlippi ? blippiCount : isSurprise ? surpriseCount : isFamily ? familyCount : isXmas ? keepsakeCount : state.stickers.length;
  $("#stickerCountBtn")?.setAttribute("aria-label", isCarlogos ? "Open Car Logo sticker album" : isGlow ? "Open Glow sticker album" : isBlippi ? "Open Blippi sticker album" : isSurprise ? "Open Surprise sticker album" : isFamily ? "Open Family sticker album" : isXmas ? "Open Christmas sticker album" : "Open sticker album");
  $("#brandBadge").innerHTML = isCarlogos ? crewArt("rally") : isGlow ? crewArt("glowy") : isBlippi ? crewArt("blippi") : isSurprise ? crewArt(subHostMap[sub]) : isFamily ? crewArt("avyan") : isXmas ? crewArt("santa") : crewArt("inkling");
  $("#missionArt").innerHTML = isCarlogos ? crewArt("rally") : isGlow ? crewArt("glowy") : isBlippi ? crewArt("blippi") : isSurprise ? crewArt(subHostMap[sub]) : isFamily ? crewArt("avyan") : isXmas ? crewArt("santa") : missionArt();
  const scOcean = $("#sceneOcean"), scXmas = $("#sceneXmas"), scFamily = $("#sceneFamily"), scSurprise = $("#sceneSurprise"), scBlippi = $("#sceneBlippi"), scGlow = $("#sceneGlow"), scCarlogos = $("#sceneCarlogos");
  if (scOcean) scOcean.toggleAttribute("hidden", tab !== "ocean");
  if (scXmas) scXmas.toggleAttribute("hidden", !isXmas);
  if (scFamily) scFamily.toggleAttribute("hidden", !isFamily);
  if (scSurprise) scSurprise.toggleAttribute("hidden", !isSurprise);
  if (scBlippi) scBlippi.toggleAttribute("hidden", !isBlippi);
  if (scGlow) scGlow.toggleAttribute("hidden", !isGlow);
  if (scCarlogos) scCarlogos.toggleAttribute("hidden", !isCarlogos);
  if ($("#missionSceneLabel")) $("#missionSceneLabel").textContent = isCarlogos ? "CAR BRAND SHOWROOM" : isGlow ? "GLOW SPOOKY HOUSE" : isBlippi ? "BLIPPI'S CURIOSITY CLUB" : isSurprise ? `SURPRISE · ${subLabelMap[sub].toUpperCase()}` : isFamily ? "LONDON & INDIA HOME" : isXmas ? "CHRISTMAS SURPRISE" : "OCEAN ADVENTURE";
  if ($("#missionEyebrow")) $("#missionEyebrow").textContent = isCarlogos ? "Car Brand Quiz" : isGlow ? "Glow in the Dark" : isBlippi ? "Blippi Fun" : isSurprise ? `${subLabelMap[sub]} Challenge` : isFamily ? "Avyan's Family Life" : isXmas ? "Holiday mission" : "Today's mission";
  if ($("#missionTitle")) $("#missionTitle").textContent = isCarlogos ? "Name Every Famous Car Logo!" : isGlow ? "Explore the Glow Spooky House!" : isBlippi ? "Explore, Dig, Splash & Play!" : isSurprise ? `${subLabelMap[sub]}: Build, Play & Race!` : isFamily ? "Avyan's Family, Habits & Culture!" : isXmas ? "Help Santa's Christmas Surprise!" : "Find Irving the Giant Squid!";
  if ($("#missionSubtitle")) $("#missionSubtitle").textContent = isCarlogos
    ? "Spot iconic emblems, wipe muddy badges, unlock showroom fun facts, zoom in on details & spell brand tiles!"
    : isGlow
    ? "Turn out the lights, bounce UV lasers, crack ciphers, wire logic gates & conquer all 25 Spooky House levels!"
    : isBlippi
    ? "Scoop dirt in the excavator, test Sink or Float toys, brush Dino fossils & mix silly beats!"
    : isSurprise
    ? "Snap LEGO machines together, jump Peppa's puddles, tune engines, fuel up & race!"
    : isFamily
    ? "Play with Avyan (5, London), Nancy, Abhi, Ishu Mama, Alpu Mami, Nani, Nana & Dada!"
    : isXmas
    ? "Decorate the tree, build STEM bots & rockets, and command A–Z & Terra-Gups!"
    : "Explore the ocean, meet sea friends and help Irving find his way home!";

  $("#missionTrack").innerHTML = list.map(g => `
    <span class="mission-dot ${state.done[g.id] ? "done" : ""} ${!isLevelUnlocked(g) ? "locked" : ""}" title="Level ${g.level}: ${g.title}">
      ${state.done[g.id]
        ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        : `<span class="dot-num">${g.level}</span>`}
    </span>`).join("");
  $("#missionStatus").textContent = isCarlogos
    ? (doneCount >= list.length
        ? "Grand Prix Master!! All 10 Car Logos levels cleared and all 10 brand badge stickers unlocked!"
        : doneCount === 0
        ? "10 car brand logo quiz challenges await — from 4-choice spotlights to mud reveal & spelling!"
        : `${doneCount} of ${list.length} Car Logos quizzes cleared · ${carlogosCount} of ${CARLOGOS_KEEPSAKES.length} Car stickers!`)
    : isGlow
    ? (doneCount >= list.length
        ? "Glow-tastic!! All 25 Spooky House levels cleared and all 25 Glow stickers unlocked!"
        : doneCount === 0
        ? "25 glow-in-the-dark rooms & 7–8yo brainteasers await — turn out the lights and shine!"
        : `${doneCount} of ${list.length} Glow House levels cleared · ${glowCount} of ${GLOW_KEEPSAKES.length} Glow stickers!`)
    : isBlippi
    ? (doneCount >= list.length
        ? "Whoa, awesome job! All 5 Blippi Fun games cleared and all 5 Blippi stickers unlocked!"
        : doneCount === 0
        ? "5 playful Curiosity Club adventures await — dig, splash, brush & jam!"
        : `${doneCount} of ${list.length} Blippi Fun adventures cleared · ${blippiCount} of ${BLIPPI_KEEPSAKES.length} Blippi stickers!`)
    : isSurprise
    ? (doneCount >= list.length
        ? `Awesome! All ${list.length} ${subLabelMap[sub]} levels cleared · ${surpriseCount} of ${SURPRISE_KEEPSAKES.length} Surprise stickers!`
        : doneCount === 0
        ? `${list.length} hands-on ${subLabelMap[sub]} levels await — switch sub-tabs for all ${SURPRISE_KEEPSAKES.length} Surprise missions!`
        : `${doneCount} of ${list.length} ${subLabelMap[sub]} levels cleared · ${surpriseCount} of ${SURPRISE_KEEPSAKES.length} Surprise stickers!`)
    : isFamily
    ? (doneCount >= list.length
        ? "Namaste, Avyan! All 10 Family levels cleared and all 10 Family stickers unlocked!"
        : doneCount === 0
        ? "10 London home, Indian culture, good habits & family relation games await!"
        : `${doneCount} of ${list.length} Family levels cleared · ${familyCount} of ${FAMILY_KEEPSAKES.length} Family stickers found!`)
    : isXmas
    ? (doneCount >= list.length
        ? "Merry Christmas! All 25 holiday levels cleared and every Christmas sticker collected!"
        : doneCount === 0
        ? "25 Santa, STEM & Gup adventures await — pick a game and celebrate!"
        : `${doneCount} of ${list.length} Christmas levels cleared · ${keepsakeCount} of ${XMAS_KEEPSAKES.length} Christmas stickers found!`)
    : (doneCount >= list.length && state.stickers.length >= SEA_FRIENDS.length
        ? "Mission complete! All 25 levels cleared and every sea friend sticker collected!"
        : doneCount === 0
        ? "25 ocean adventures await — pick a game and collect all 25 stickers!"
        : `${doneCount} of ${list.length} levels cleared · ${state.stickers.length} of ${SEA_FRIENDS.length} stickers found!`);

  const nextPill = $("#missionNextBtn");
  if (nextPill){
    nextPill.textContent = doneCount >= list.length ? "Play Level 1 again" : `Play Level ${nextGame.level}: ${nextGame.title}`;
    nextPill.dataset.game = nextGame.id;
  }
  if ($("#gamesTitle")) $("#gamesTitle").textContent = isCarlogos ? "Car Brand Logo Quizzes" : isGlow ? "Glow in the Dark adventures" : isBlippi ? "Blippi Fun adventures" : isSurprise ? `${subLabelMap[sub]} adventures` : isFamily ? "Avyan's Family adventures" : isXmas ? "Christmas Surprise adventures" : "Choose an adventure";
  if ($("#gamesHint")) $("#gamesHint").textContent = isCarlogos ? "10 progressive car emblem quizzes — spot rings, shields, flags & letter tiles" : isGlow ? "25 spooky glow rooms, logic brainteasers & animated adventures" : isBlippi ? "5 playful Curiosity Club games & surprises" : isSurprise ? `${list.length} creative, hands-on & action games (${surpriseCount}/${SURPRISE_KEEPSAKES.length} stickers)` : isFamily ? "10 habits, London & Indian culture games" : isXmas ? "25 festive holiday, STEM & Gup games" : "Tap a card to play";

  // game cards for active tab
  $("#gameGrid").innerHTML = list.map(g => {
    const done = !!state.done[g.id];
    const unlocked = isLevelUnlocked(g);
    const isNext = !done && unlocked && g.id === nextGame.id;
    return `
    <button type="button" class="game-card ${unlocked ? "" : "is-locked"} ${isNext ? "is-next" : ""}" data-game="${g.id}" aria-label="Level ${g.level}: ${g.title}${unlocked ? "" : " (locked)"}">
      ${done ? `<span class="done-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#07293f" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>` : ""}
      ${!unlocked ? `<span class="lock-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="3" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></span>` : ""}
      <span class="thumb ${g.thumb}">
        <span class="level-badge">Level ${g.level}</span>
        ${g.id === "dive" || g.id === "wash" ? subArt() : creature(g.art || g.sticker)}
      </span>
      <span class="tag">${g.skill}</span>
      <h3>${g.title}</h3>
      <span class="card-foot"><span class="duration">${g.time}</span>
        <span class="play-pill">${unlocked ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z" fill="currentColor"/></svg>Play` : `Level ${g.level - 1} first`}</span></span>
    </button>`;
  }).join("");
  $$("#gameGrid .game-card").forEach(btn =>
    btn.addEventListener("click", () => {
      const g = gameById(btn.dataset.game);
      if (!isLevelUnlocked(g)){
        sfxGentle();
        toast(`Finish Level ${g.level - 1} first to unlock Level ${g.level}!`);
        btn.animate?.([{ transform: "translateX(0)" }, { transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "translateX(0)" }], { duration: 280 });
        return;
      }
      sfxBloop(); openGame(btn.dataset.game, btn);
    }));

  // sticker album tabs (General 25 + Christmas 25 + Family 10 + Surprise 15)
  const albumTab = normalizeTab(state.albumTab || "xmas");
  if ($("#albumTabOceanCount")) $("#albumTabOceanCount").textContent = `${state.stickers.length}/${SEA_FRIENDS.length}`;
  if ($("#albumTabXmasCount")) $("#albumTabXmasCount").textContent = `${keepsakeCount}/${XMAS_KEEPSAKES.length}`;
  if ($("#albumTabFamilyCount")) $("#albumTabFamilyCount").textContent = `${familyCount}/${FAMILY_KEEPSAKES.length}`;
  if ($("#albumTabSurpriseCount")) $("#albumTabSurpriseCount").textContent = `${surpriseCount}/${SURPRISE_KEEPSAKES.length}`;
  if ($("#albumTabBlippiCount")) $("#albumTabBlippiCount").textContent = `${blippiCount}/${BLIPPI_KEEPSAKES.length}`;
  if ($("#albumTabGlowCount")) $("#albumTabGlowCount").textContent = `${glowCount}/${GLOW_KEEPSAKES.length}`;
  if ($("#albumTabCarlogosCount")) $("#albumTabCarlogosCount").textContent = `${carlogosCount}/${CARLOGOS_KEEPSAKES.length}`;
  $$(".album-tab").forEach(b => {
    const on = b.dataset.album === albumTab;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", String(on));
  });

  if (albumTab === "carlogos"){
    if ($("#albumTitle")) $("#albumTitle").textContent = "My sticker album";
    $("#albumHint").textContent = `${carlogosCount} of ${CARLOGOS_KEEPSAKES.length} Car Logo stickers found`;
    $("#albumGrid").innerHTML = CARLOGOS_KEEPSAKES.map(k => {
      const owned = (state.carlogos || []).includes(k.id);
      if (owned){
        const gid = (GAMES.find(g => g.keepsake === k.id && g.tab === "carlogos") || {}).id;
        return `<button type="button" class="sticker owned ${k.gold ? "gold" : ""}" data-cwin="${gid || ""}" aria-label="Celebrate ${k.name}">
          ${creature(k.id)}
          <span class="s-name">${k.name}</span>
          <span class="s-fact">${k.fact}</span>
        </button>`;
      }
      return `<div class="sticker locked">
        ${creature(k.id)}
        <span class="s-name">???</span>
        <span class="s-fact">${k.hint}</span>
      </div>`;
    }).join("");
    $$("#albumGrid button.sticker.owned").forEach(btn => btn.addEventListener("click", () => {
      sfxGood();
      if (btn.dataset.cwin) speak("", "cwin-" + btn.dataset.cwin);
    }));
  } else if (albumTab === "glow"){
    if ($("#albumTitle")) $("#albumTitle").textContent = "My sticker album";
    $("#albumHint").textContent = `${glowCount} of ${GLOW_KEEPSAKES.length} Glow stickers found`;
    $("#albumGrid").innerHTML = GLOW_KEEPSAKES.map(k => {
      const owned = (state.glow || []).includes(k.id);
      if (owned){
        const gid = (GAMES.find(g => g.keepsake === k.id && g.tab === "glow") || {}).id;
        return `<button type="button" class="sticker owned ${k.gold ? "gold" : ""}" data-gwin="${gid || ""}" aria-label="Celebrate ${k.name}">
          ${creature(k.id)}
          <span class="s-name">${k.name}</span>
          <span class="s-fact">${k.fact}</span>
        </button>`;
      }
      return `<div class="sticker locked">
        ${creature(k.id)}
        <span class="s-name">???</span>
        <span class="s-fact">${k.hint}</span>
      </div>`;
    }).join("");
    $$("#albumGrid button.sticker.owned").forEach(btn => btn.addEventListener("click", () => {
      sfxBell(880);
      if (btn.dataset.gwin) speak("", "gwin-" + btn.dataset.gwin);
    }));
  } else if (albumTab === "blippi"){
    if ($("#albumTitle")) $("#albumTitle").textContent = "My sticker album";
    $("#albumHint").textContent = `${blippiCount} of ${BLIPPI_KEEPSAKES.length} Blippi stickers found`;
    $("#albumGrid").innerHTML = BLIPPI_KEEPSAKES.map(k => {
      const owned = (state.blippi || []).includes(k.id);
      if (owned){
        const gid = (GAMES.find(g => g.keepsake === k.id && g.tab === "blippi") || {}).id;
        return `<button type="button" class="sticker owned ${k.gold ? "gold" : ""}" data-bwin="${gid || ""}" aria-label="Celebrate ${k.name}">
          ${creature(k.id)}
          <span class="s-name">${k.name}</span>
          <span class="s-fact">${k.fact}</span>
        </button>`;
      }
      return `<div class="sticker locked">
        ${creature(k.id)}
        <span class="s-name">???</span>
        <span class="s-fact">${k.hint}</span>
      </div>`;
    }).join("");
    $$("#albumGrid button.sticker.owned").forEach(btn => btn.addEventListener("click", () => {
      sfxGood();
      if (btn.dataset.bwin) speak("", "bwin-" + btn.dataset.bwin);
    }));
  } else if (albumTab === "surprise"){
    if ($("#albumTitle")) $("#albumTitle").textContent = "My sticker album";
    $("#albumHint").textContent = `${surpriseCount} of ${SURPRISE_KEEPSAKES.length} Surprise stickers found`;
    $("#albumGrid").innerHTML = SURPRISE_KEEPSAKES.map(k => {
      const owned = (state.surprise || []).includes(k.id);
      if (owned){
        const gid = (GAMES.find(g => g.keepsake === k.id && g.tab === "surprise") || {}).id;
        return `<button type="button" class="sticker owned ${k.gold ? "gold" : ""}" data-swin="${gid || ""}" aria-label="Celebrate ${k.name}">
          ${creature(k.id)}
          <span class="s-name">${k.name}</span>
          <span class="s-fact">${k.fact}</span>
        </button>`;
      }
      return `<div class="sticker locked">
        ${creature(k.id)}
        <span class="s-name">???</span>
        <span class="s-fact">${k.hint}</span>
      </div>`;
    }).join("");
    $$("#albumGrid button.sticker.owned").forEach(btn => btn.addEventListener("click", () => {
      sfxGood();
      if (btn.dataset.swin) speak("", "swin-" + btn.dataset.swin);
    }));
  } else if (albumTab === "family"){
    if ($("#albumTitle")) $("#albumTitle").textContent = "My sticker album";
    $("#albumHint").textContent = `${familyCount} of ${FAMILY_KEEPSAKES.length} Family stickers found`;
    $("#albumGrid").innerHTML = FAMILY_KEEPSAKES.map(k => {
      const owned = (state.family || []).includes(k.id);
      if (owned){
        const gid = (GAMES.find(g => g.keepsake === k.id && g.tab === "family") || {}).id;
        return `<button type="button" class="sticker owned ${k.gold ? "gold" : ""}" data-fwin="${gid || ""}" aria-label="Celebrate ${k.name}">
          ${creature(k.id)}
          <span class="s-name">${k.name}</span>
          <span class="s-fact">${k.fact}</span>
        </button>`;
      }
      return `<div class="sticker locked">
        ${creature(k.id)}
        <span class="s-name">???</span>
        <span class="s-fact">${k.hint}</span>
      </div>`;
    }).join("");
    $$("#albumGrid button.sticker.owned").forEach(btn => btn.addEventListener("click", () => {
      sfxBell(784);
      if (btn.dataset.fwin) speak("", "fwin-" + btn.dataset.fwin);
    }));
  } else if (albumTab === "xmas"){
    if ($("#albumTitle")) $("#albumTitle").textContent = "My sticker album";
    $("#albumHint").textContent = `${keepsakeCount} of ${XMAS_KEEPSAKES.length} Christmas stickers found`;
    $("#albumGrid").innerHTML = XMAS_KEEPSAKES.map(k => {
      const owned = (state.xmas || []).includes(k.id);
      if (owned){
        const gid = (GAMES.find(g => g.keepsake === k.id && g.tab === "xmas") || {}).id;
        return `<button type="button" class="sticker owned ${k.gold ? "gold" : ""}" data-xwin="${gid || ""}" aria-label="Celebrate ${k.name}">
          ${creature(k.id)}
          <span class="s-name">${k.name}</span>
          <span class="s-fact">${k.fact}</span>
        </button>`;
      }
      return `<div class="sticker locked">
        ${creature(k.id)}
        <span class="s-name">???</span>
        <span class="s-fact">${k.hint}</span>
      </div>`;
    }).join("");
    $$("#albumGrid button.sticker.owned").forEach(btn => btn.addEventListener("click", () => {
      sfxSleigh();
      if (btn.dataset.xwin) speak("", "xwin-" + btn.dataset.xwin);
    }));
  } else {
    if ($("#albumTitle")) $("#albumTitle").textContent = "My sticker album";
    $("#albumGrid").innerHTML = SEA_FRIENDS.map(f => {
      const owned = state.stickers.includes(f.id);
      if (owned){
        return `<button type="button" class="sticker owned ${f.gold ? "gold" : ""}" data-friend="${f.id}" aria-label="Ask the crew about ${f.name}">
          ${creature(f.id)}
          <span class="s-name">${f.name}</span>
          <span class="s-fact">${f.fact}</span>
        </button>`;
      }
      return `<div class="sticker locked">
        ${creature(f.id)}
        <span class="s-name">???</span>
        <span class="s-fact">${f.hint}</span>
      </div>`;
    }).join("");
    $$("#albumGrid button.sticker.owned").forEach(btn => btn.addEventListener("click", () => {
      sfxBloop();
      openBuddy({ creatureId: btn.dataset.friend });
    }));
    $("#albumHint").textContent = `${state.stickers.length} of ${SEA_FRIENDS.length} General stickers found`;
  }

  // crew strip (Glow guides in Glow mode; Blippi/Surprise/Family in their modes; Santa + Octonauts in Xmas; Octonauts in Ocean)
  if ($("#crewTitle")) $("#crewTitle").textContent = isCarlogos ? "Meet Rally Ruby & Turbo Max" : isGlow ? "Meet Glowy, Hoots & Skelly" : isBlippi ? "Meet Blippi & Meekah" : isSurprise ? "Meet the Surprise Builders" : isFamily ? "Meet Avyan's Family" : "Meet the crew";
  if ($("#crewHint")) $("#crewHint").textContent = isCarlogos ? "Tap Rally Ruby or Turbo Max to hear about famous car brand emblems!" : isGlow ? "Tap Glowy, Hoots, or Skelly to hear about the Glow Spooky House!" : isBlippi ? "Tap Blippi or Meekah to hear all about their curious world!" : isSurprise ? "Tap Leo, Pip, or Max to hear about their Surprise worlds!" : isFamily ? "Tap a family member to say Namaste & hear their story!" : "Tap a friend to hear their job";
  const crewList = isCarlogos
    ? CREW.filter(c => c.carlogos)
    : isGlow
    ? CREW.filter(c => c.glow)
    : isBlippi
    ? CREW.filter(c => c.blippi)
    : isSurprise
    ? CREW.filter(c => c.surprise)
    : isFamily
    ? CREW.filter(c => c.family)
    : isXmas
    ? [CREW.find(c => c.xmas), ...CREW.filter(c => !c.xmas && !c.family && !c.surprise && !c.blippi && !c.glow && !c.carlogos)]
    : CREW.filter(c => !c.xmas && !c.family && !c.surprise && !c.blippi && !c.glow && !c.carlogos);
  if (isCarlogos && !crewList.some(c => c.id === activeCrewId)) activeCrewId = "rally";
  if (isGlow && !crewList.some(c => c.id === activeCrewId)) activeCrewId = "glowy";
  if (isBlippi && !crewList.some(c => c.id === activeCrewId)) activeCrewId = "blippi";
  if (isSurprise && !crewList.some(c => c.id === activeCrewId)) activeCrewId = subHostMap[sub];
  if (isFamily && !crewList.some(c => c.id === activeCrewId)) activeCrewId = "avyan";
  if (isXmas && !crewList.some(c => c.id === activeCrewId)) activeCrewId = "santa";
  $("#crewRow").innerHTML = crewList.map(c => `
    <button type="button" class="crew-btn" data-crew="${c.id}" aria-label="${c.name}">
      ${crewArt(c.id)}<span>${c.id === "santa" ? "Santa" : (c.family || c.surprise || c.blippi || c.glow || c.carlogos) ? c.name : c.name.split(" ").pop()}</span>
    </button>`).join("");
  $$("#crewRow .crew-btn").forEach(btn => btn.addEventListener("click", () => {
    const c = CREW.find(x => x.id === btn.dataset.crew);
    activeCrewId = c.id;
    $("#crewFact").textContent = c.job;
    const cb = $("#crewBuddyBtn");
    if (cb) cb.textContent = (c.id === "santa" || c.family || c.surprise || c.blippi || c.glow || c.carlogos) ? "Ask the Octonauts Crew for a Story!" : `Ask ${c.name} for a Story or Riddle!`;
    if (c.id === "santa") sfxSleigh(); else sfxPop(randInt(0, 3));
    speak(c.job, "crew-" + c.id);
    btn.animate?.([{ transform: "scale(1)" }, { transform: "scale(.92)" }, { transform: "scale(1)" }], { duration: 250 });
  }));

  // age switch
  $$(".age-btn").forEach(b => {
    const on = b.dataset.level === state.level;
    b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on);
  });

  renderSoundBtn();
  renderMusicBtn();
  renderSequentialBtn();
  renderProfileChip();
}
function renderSoundBtn(){
  const btn = $("#soundBtn");
  btn.setAttribute("aria-pressed", String(!state.muted));
  btn.setAttribute("aria-label", state.muted ? "Sound off" : "Sound on");
  btn.innerHTML = state.muted
    ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
}

/* ============================================================
   SCREEN STACK (game-ui-ux): hub ⇄ game, focus first control
   ============================================================ */
let currentGame = null, currentCleanup = null, lastCardBtn = null, activeTimers = [];
function gameTimeout(fn, ms){
  const id = setTimeout(() => {
    activeTimers = activeTimers.filter(t => t !== id);
    fn();
  }, ms);
  activeTimers.push(id);
  return id;
}
function setInstruction(game){
  $("#instructionText").textContent = game.say;
  $("#instructionAvatar").innerHTML = crewArt(game.host);
}
function openGame(id, opener){
  cleanupGame();
  stopHolidayMusic();
  currentGame = gameById(id);
  lastCardBtn = opener || null;
  $("#hubScreen").hidden = true;
  const gs = $("#gameScreen"); gs.hidden = false;
  $("#gameTitle").textContent = currentGame.title;
  const worldLbl = currentGame.tab === "surprise"
    ? (currentGame.sub === "lego" ? "LEGO " : currentGame.sub === "peppa" ? "Peppa World " : "Car Garage ")
    : currentGame.tab === "carlogos" ? "Car Logos "
    : currentGame.tab === "blippi" ? "Blippi Fun "
    : currentGame.tab === "xmas" ? "Christmas " : currentGame.tab === "family" ? "Family " : "";
  $("#gameSkill").textContent = `${worldLbl}Level ${currentGame.level} · ${currentGame.skill}`;
  $("#winPanel").hidden = true;
  feedback("");
  setInstruction(currentGame);
  if (GAME_STARTERS[currentGame.id] !== startStarter) speak(currentGame.say, "inst-" + currentGame.id);
  window.scrollTo({ top: 0 });
  const starter = GAME_STARTERS[currentGame.id];
  starter($("#gameStage"), { finish: finishGame });
  $("#backBtn").focus({ preventScroll: true });
}
function closeGame(){
  cleanupGame(); stopSpeaking();
  currentGame = null;
  $("#gameScreen").hidden = true;
  $("#hubScreen").hidden = false;
  renderHub();
  if (state.tab === "xmas" && bgMusicWanted && !state.muted) startHolidayMusic();
  window.scrollTo({ top: 0 });
  if (lastCardBtn) lastCardBtn.focus({ preventScroll: true });
}
function cleanupGame(){
  activeTimers.forEach(clearTimeout);
  activeTimers = [];
  if (currentCleanup){ try { currentCleanup(); } catch (e) {} currentCleanup = null; }
  const stage = $("#gameStage");
  stage.innerHTML = "";
  stage.onpointerdown = stage.onpointermove = stage.onpointerup = stage.onpointercancel = null;
}
function onCleanup(fn){ currentCleanup = fn; }

const BONUS_CELEBRATIONS = {
  "hello": { title: "Sea friend expert!", text: "You solved the ocean riddles and got to know our sea friends!" },
  "colors": { title: "Colour lab complete!", text: "You mixed the colours and made the ocean brighter!" },
  "bubblesort": { title: "Bubble maths champion!", text: "You counted and added the bubbly groups together!" },
  "shapes": { title: "Shape detective!", text: "You followed the clues and found the ocean shapes!" },
  "matching": { title: "Perfect match!", text: "You spotted every sea friend and found their twin!" },
  "bigsmall": { title: "Super size sorter!", text: "You compared the sea friends from smallest to biggest!" },
  "patterns": { title: "Pattern explorer!", text: "You followed the repeating shapes and cracked the pattern!" },
  "rescue": { title: "Shadow detective!", text: "You looked closely and found the friends hiding in the shadows!" },
  "moreless": { title: "Bubble comparison complete!", text: "You counted carefully and compared the bubble groups!" },
  "sequence": { title: "Number trail complete!", text: "You followed the number patterns all the way to the end!" },
};

function finishGame(){
  const g = currentGame; if (!g) return;
  const list = gamesForTab(g.tab, g.sub);
  const stage = $("#gameStage"), r = stage.getBoundingClientRect();
  if (g.tab === "carlogos"){
    const ksId = g.keepsake;
    if (!state.carlogos) state.carlogos = [];
    const isNew = !!ksId && !state.carlogos.includes(ksId);
    if (isNew) state.carlogos.push(ksId);
    state.done[g.id] = true; save();
    const ks = carlogosById(ksId);
    $("#winSticker").innerHTML = creature(ksId || g.art);
    $("#winTitle").textContent = isNew ? "Vroom-tastic, Spotter!" : "Grand Prix Replay!";
    $("#winText").textContent = ks
      ? (isNew ? `Car Sticker unlocked: ${ks.name}! ${ks.fact}` : `You already earned the ${ks.name} sticker. Spot more car brands!`)
      : "Car Logos level complete!";
    $("#winPanel").hidden = false;
    $("#nextBtn").textContent = g.level < list.length ? `Next: Level ${g.level + 1}` : "Replay Level 1";
    requestAnimationFrame(() => $("#winPanel").scrollIntoView({ behavior: "smooth", block: "nearest" }));
    sfxBell(920, 0); sfxGood();
    speak("Vroom-tastic, car spotter!", "cwin-" + g.id);
    burst(stage, r.width / 2, r.height / 2.4);
    $("#playAgainBtn").focus({ preventScroll: true });
    return;
  }
  if (g.tab === "glow"){
    const ksId = g.keepsake;
    if (!state.glow) state.glow = [];
    const isNew = !!ksId && !state.glow.includes(ksId);
    if (isNew) state.glow.push(ksId);
    state.done[g.id] = true; save();
    const ks = glowById(ksId);
    $("#winSticker").innerHTML = creature(ksId || g.art);
    $("#winTitle").textContent = isNew ? "Glow-tastic, Explorer!" : "Spooky-cute replay!";
    $("#winText").textContent = ks
      ? (isNew ? `Glow Sticker unlocked: ${ks.name}! ${ks.fact}` : `You already earned the ${ks.name} Glow sticker. Explore another room!`)
      : "Glow Spooky House level complete!";
    $("#winPanel").hidden = false;
    $("#nextBtn").textContent = g.level < list.length ? `Next: Level ${g.level + 1}` : "Replay Level 1";
    requestAnimationFrame(() => $("#winPanel").scrollIntoView({ behavior: "smooth", block: "nearest" }));
    sfxBell(880, 0); sfxGood();
    speak("Glow-tastic, explorer!", "gwin-" + g.id);
    burst(stage, r.width / 2, r.height / 2.4);
    $("#playAgainBtn").focus({ preventScroll: true });
    return;
  }
  if (g.tab === "blippi"){
    const ksId = g.keepsake;
    if (!state.blippi) state.blippi = [];
    const isNew = !!ksId && !state.blippi.includes(ksId);
    if (isNew) state.blippi.push(ksId);
    state.done[g.id] = true; save();
    const ks = blippiById(ksId);
    $("#winSticker").innerHTML = creature(ksId || g.art);
    $("#winTitle").textContent = isNew ? "Whoa, So Much Fun!" : "Curious replay!";
    $("#winText").textContent = ks
      ? (isNew ? `Blippi Sticker unlocked: ${ks.name}! ${ks.fact}` : `You already earned the ${ks.name} sticker. Try another Blippi game!`)
      : "Blippi Fun adventure complete!";
    $("#winPanel").hidden = false;
    $("#nextBtn").textContent = g.level < list.length ? `Next: Level ${g.level + 1}` : "Replay Level 1";
    requestAnimationFrame(() => $("#winPanel").scrollIntoView({ behavior: "smooth", block: "nearest" }));
    sfxGood();
    speak("Whoa, awesome explorer!", "bwin-" + g.id);
    burst(stage, r.width / 2, r.height / 2.4);
    $("#playAgainBtn").focus({ preventScroll: true });
    return;
  }
  if (g.tab === "surprise"){
    const ksId = g.keepsake;
    if (!state.surprise) state.surprise = [];
    const isNew = !!ksId && !state.surprise.includes(ksId);
    if (isNew) state.surprise.push(ksId);
    state.done[g.id] = true; save();
    const ks = surpriseById(ksId);
    $("#winSticker").innerHTML = creature(ksId || g.art);
    $("#winTitle").textContent = isNew ? "Awesome build, Explorer!" : "Champion replay!";
    $("#winText").textContent = ks
      ? (isNew ? `Surprise Sticker unlocked: ${ks.name}! ${ks.fact}` : `You already earned the ${ks.name} sticker. Try the next mission!`)
      : "Surprise level complete!";
    $("#winPanel").hidden = false;
    $("#nextBtn").textContent = g.level < list.length ? `Next: Level ${g.level + 1}` : "Replay Level 1";
    requestAnimationFrame(() => $("#winPanel").scrollIntoView({ behavior: "smooth", block: "nearest" }));
    sfxGood();
    speak("Awesome job, Explorer!", "swin-" + g.id);
    burst(stage, r.width / 2, r.height / 2.4);
    $("#playAgainBtn").focus({ preventScroll: true });
    return;
  }
  if (g.tab === "family"){
    const ksId = g.keepsake;
    if (!state.family) state.family = [];
    const isNew = !!ksId && !state.family.includes(ksId);
    if (isNew) state.family.push(ksId);
    state.done[g.id] = true; save();
    const ks = familyById(ksId);
    $("#winSticker").innerHTML = creature(ksId || g.art);
    $("#winTitle").textContent = isNew ? "Shabash, Avyan!" : "Wonderful habit again!";
    $("#winText").textContent = ks
      ? (isNew ? `Family Sticker unlocked: ${ks.name}! ${ks.fact}` : `You already have the ${ks.name} Family sticker. Play another!`)
      : "Family level complete!";
    $("#winPanel").hidden = false;
    $("#nextBtn").textContent = g.level < list.length ? `Next: Level ${g.level + 1}` : "Replay Level 1";
    requestAnimationFrame(() => $("#winPanel").scrollIntoView({ behavior: "smooth", block: "nearest" }));
    sfxGood();
    speak("Namaste! Wonderful job!", "fwin-" + g.id);
    burst(stage, r.width / 2, r.height / 2.4);
    $("#playAgainBtn").focus({ preventScroll: true });
    return;
  }
  if (g.tab === "xmas"){
    const ksId = g.keepsake;
    if (!state.xmas) state.xmas = [];
    const isNew = !!ksId && !state.xmas.includes(ksId);
    if (isNew) state.xmas.push(ksId);
    state.done[g.id] = true; save();
    const ks = keepsakeById(ksId);
    $("#winSticker").innerHTML = creature(ksId || g.art);
    $("#winTitle").textContent = isNew ? "Merry Christmas, explorer!" : "Festive job again!";
    $("#winText").textContent = ks
      ? (isNew ? `Christmas Sticker unlocked: ${ks.name}! ${ks.fact}` : `You already have the ${ks.name} Christmas sticker. Play another!`)
      : "Christmas Surprise level complete!";
    $("#winPanel").hidden = false;
    $("#nextBtn").textContent = g.level < list.length ? `Next: Level ${g.level + 1}` : "Replay Level 1";
    requestAnimationFrame(() => $("#winPanel").scrollIntoView({ behavior: "smooth", block: "nearest" }));
    sfxSleigh();
    speak("Ho ho ho! Merry Christmas!", "xwin-" + g.id);
    burst(stage, r.width / 2, r.height / 2.4);
    $("#playAgainBtn").focus({ preventScroll: true });
    return;
  }
  // First win awards the level's sea-friend sticker; replays celebrate it again.
  const awarded = g.sticker;
  const isNew = !!awarded && !state.stickers.includes(awarded);
  if (isNew) state.stickers.push(awarded);
  state.done[g.id] = true; save();
  const friend = friendById(awarded);
  $("#winSticker").innerHTML = creature(awarded || g.art);
  const celebration = BONUS_CELEBRATIONS[g.id];
  $("#winTitle").textContent = celebration ? celebration.title : isNew ? "Great job, explorer!" : "You did it again!";
  $("#winText").textContent = celebration
    ? (isNew && friend ? `${celebration.text} New sticker: ${friend.name}!` : celebration.text)
    : isNew
    ? `You earned a new sticker: ${friend.name}! ${friend.fact}`
    : `You already have the ${friend.name} sticker. Play another adventure!`;
  $("#winPanel").hidden = false;
  $("#nextBtn").textContent = g.level < list.length ? `Next: Level ${g.level + 1}` : "Replay Level 1";
  // bring the reward buttons into view on short screens (no hunting/scrolling needed)
  requestAnimationFrame(() => $("#winPanel").scrollIntoView({ behavior: "smooth", block: "nearest" }));
  sfxGood();
  if (friend) speak(`Great job! You earned the ${friend.name} sticker!`, "sticker-" + awarded);
  else if (celebration) speak(`${celebration.title} ${celebration.text}`, "win-" + g.id);
  else speak("Great job, explorer! Adventure complete!", "bonus-win");
  burst(stage, r.width / 2, r.height / 2.4);
  $("#playAgainBtn").focus({ preventScroll: true });
}

/* ============================================================
   MINI-GAMES — each starter(stage, {finish})
   ============================================================ */

/* ---- 1. Deep Dive Rescue (creature movement and drag controls) ---- */
function startDive(stage, { finish }){
  const starsNeeded = TUNING.diveStars[level()];
  const speed = TUNING.diveSpeed[level()];
  let collected = 0, raf = 0, last = performance.now(), alive = true;

  stage.innerHTML = `<div class="dive-stage" id="diveStage">
    <div class="dive-sub" id="diveSub">${subArt()}</div>
    <div class="dive-hint">Drag the Gup-A through the water!</div>
  </div>`;
  const field = $("#diveStage"), sub = $("#diveSub");
  setDots(0, starsNeeded);

  const place = (el, xPct, yPct) => { el.style.left = xPct + "%"; el.style.top = yPct + "%"; };

  // stars to collect
  const stars = [];
  for (let i = 0; i < starsNeeded; i++){
    const s = document.createElement("div");
    s.className = "dive-item";
    s.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,6 63,38 97,38 69,59 80,93 50,72 20,93 31,59 3,38 37,38" fill="#ffc93c" stroke="#b45309" stroke-width="5" stroke-linejoin="round"/></svg>`;
    place(s, rand(8, 82), rand(10, 74));
    field.appendChild(s); stars.push(s);
  }
  // friendly rocks (soft bump only — never punish)
  [[10, 70], [44, 76], [76, 71]].forEach(([x, y]) => {
    const rk = document.createElement("div");
    rk.className = "dive-rock"; rk.style.width = "92px"; rk.style.height = "64px";
    rk.innerHTML = creature("rock"); place(rk, x, y); field.appendChild(rk);
  });

  // sea creatures: Wander with hysteresis to avoid abrupt direction changes
  const wanderers = [];
  ["turtle", "fish", "jellyfish"].forEach((kind, idx) => {
    const el = document.createElement("div");
    el.className = "dive-creature"; el.innerHTML = creature(kind);
    place(el, 14 + idx * 28, 12 + idx * 12); field.appendChild(el);
    wanderers.push({
      el, x: 14 + idx * 28, y: 12 + idx * 12, tx: rand(8, 88), ty: rand(8, 76),
      nextAt: performance.now() + rand(2200, 3800), phase: rand(0, 6.28),
    });
  });

  let subX = 0, subY = 0, dragging = false, pointerId = null, subPlaced = false;
  const clampSub = () => {
    const r = field.getBoundingClientRect();
    if (!subPlaced){ subX = r.width * .38; subY = r.height * .42; subPlaced = true; }
    subX = Math.max(0, Math.min(r.width - 118, subX));
    subY = Math.max(0, Math.min(r.height - 92, subY));
    sub.style.transform = `translate(${subX}px, ${subY}px)`;
  };
  const fromEvent = e => {
    const r = field.getBoundingClientRect();
    subX = e.clientX - r.left - 59; subY = e.clientY - r.top - 46; clampSub(); checkCollect();
  };
  function checkCollect(){
    const r = field.getBoundingClientRect();
    const cx = subX + 59, cy = subY + 46;
    stars.forEach(s => {
      if (!s.isConnected) return;
      const sx = s.offsetLeft + 33, sy = s.offsetTop + 33;
      if (Math.hypot(cx - sx, cy - sy) < 74){
        s.remove(); collected++;
        sfxPop(collected - 1);
        burst(field, sx, sy);
        setDots(collected, starsNeeded);
        feedback(collected < starsNeeded ? `Star ${collected} of ${starsNeeded}!` : "All the stars!");
        if (collected >= starsNeeded){ alive = false; cancelAnimationFrame(raf); gameTimeout(finish, 650); }
      }
    });
    void r;
  }
  field.style.touchAction = "none";
  field.addEventListener("pointerdown", e => { dragging = true; pointerId = e.pointerId; try { field.setPointerCapture(e.pointerId); } catch (err) {} fromEvent(e); });
  field.addEventListener("pointermove", e => { if (dragging && e.pointerId === pointerId) fromEvent(e); });
  const endDrag = e => { if (e.pointerId === pointerId){ dragging = false; pointerId = null; } };
  field.addEventListener("pointerup", endDrag);
  field.addEventListener("pointercancel", endDrag);

  function tick(now){
    if (!alive) return;
    const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = now;
    const r = field.getBoundingClientRect();
    wanderers.forEach(w => {
      // decide: pick a new destination only when close or time elapsed (hysteresis)
      const dx = w.tx - (w.x / 100 * r.width), dy = w.ty - (w.y / 100 * r.height);
      if (Math.hypot(dx, dy) < 40 || now > w.nextAt){
        w.tx = rand(6, 88); w.ty = rand(8, 78); w.nextAt = now + rand(2600, 4400);
      }
      // steer: gentle velocity toward target + bob
      const dist = Math.max(1, Math.hypot(dx, dy));
      const vx = dx / dist * speed, vy = dy / dist * speed;
      w.x += vx * dt / Math.max(1, r.width) * 100;
      w.y += vy * dt / Math.max(1, r.height) * 100;
      w.phase += dt * 2.2;
      w.el.style.left = w.x + "%";
      w.el.style.top = `calc(${w.y}% + ${Math.sin(w.phase) * 5}px)`;
      w.el.style.transform = `scaleX(${vx >= 0 ? 1 : -1})`;
    });
    raf = requestAnimationFrame(tick);
  }
  clampSub();
  raf = requestAnimationFrame(tick);
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); });
}

/* ---- 2. Count the Cookies (puzzle: count-then-choose) ---- */
function startCount(stage, { finish }){
  const rounds = TUNING.countRounds[level()];
  const [lo, hi] = TUNING.countRange[level()];
  let round = 0, counted = 0, target = 0, busy = false, alive = true;
  setDots(0, rounds);

  function newRound(){
    if (!alive) return;
    busy = false; counted = 0;
    target = randInt(lo, hi);
    const items = Array.from({ length: target }, (_, i) => i)
      .map(() => `<button type="button" class="cookie-item" style="animation-delay:${randInt(0, 8) * 60}ms" aria-label="Fish cookie">${creature("fishcookie")}</button>`).join("");
    const optsSet = new Set([target,
      Math.max(1, target - pick([1, 2, 3])),
      Math.min(hi + 2, target + pick([1, 2, 3]))]);
    let nextExtra = target + 1;
    while (optsSet.size < 3) optsSet.add(nextExtra++);
    const opts = shuffle([...optsSet]);

    stage.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;gap:10px">
        <span class="count-badge" id="countBadge" aria-live="polite">Tap to count!</span>
        <div class="tray" id="cookieTray">${items}</div>
        <div class="choice-row" role="group" aria-label="How many cookies?">
          ${opts.map(n => `<button type="button" class="choice-btn number-btn" data-n="${n}" aria-label="${n}">${n}</button>`).join("")}
        </div>
      </div>`;
    feedback(round === 0 ? "Count slowly… tap each cookie!" : `Round ${round + 1} of ${rounds} — count them!`);

    $$("#cookieTray .cookie-item").forEach(btn => btn.addEventListener("click", () => {
      if (!alive || busy || btn.classList.contains("counted")) return;
      btn.classList.add("counted");
      counted++; sfxPop(counted - 1);
      $("#countBadge").textContent = counted;
      speak(String(counted), "num-" + counted);
      btn.animate?.([{ transform: "scale(1)" }, { transform: "scale(1.25) rotate(-6deg)" }, { transform: "scale(1.12)" }], { duration: 220 });
    }));

    $$(".choice-btn", stage).forEach(btn => btn.addEventListener("click", () => {
      if (!alive || busy) return;
      const n = Number(btn.dataset.n);
      if (n === target){
        busy = true; btn.classList.add("correct"); sfxGood();
        $$(".choice-btn", stage).forEach(b => b.disabled = true);
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height / 2);
        feedback(`Yes! There are ${target} cookies!`);
        speak(`Yes! ${target} fish cookies!`, "num-" + target);
        round++; setDots(round, rounds);
        gameTimeout(() => { if (!alive) return; if (round >= rounds) finish(); else newRound(); }, 1300);
      } else {
        btn.classList.remove("wrong"); void btn.offsetWidth; btn.classList.add("wrong");
        sfxGentle();
        feedback("Not yet — count each cookie slowly, then try again!");
      }
    }));
  }
  newRound();
  onCleanup(() => { alive = false; });
}

/* ---- 3. Who's Hiding? Silhouette matcher ---- */
function startSilhouette(stage, { finish }){
  const rounds = TUNING.silhouetteRounds[level()];
  const nChoices = TUNING.silhouetteChoices[level()];
  // only creatures whose outline alone is recognisable (distinctive silhouettes)
  const pool = SEA_FRIENDS.filter(f => ["whale", "crab", "jellyfish", "seahorse", "shark", "octopus", "narwhal", "dolphin", "manta"].includes(f.id));
  let round = 0, busy = false, alive = true;
  setDots(0, rounds);

  function newRound(){
    if (!alive) return;
    busy = false;
    const target = pick(pool);
    const choices = shuffle([target, ...shuffle(pool.filter(f => f.id !== target.id)).slice(0, nChoices - 1)]);
    stage.innerHTML = `
      <div class="silhouette-stage">
        <div class="silhouette-box" id="siloBox">${silhouette(target.id)}</div>
        <div class="choice-row" role="group" aria-label="Who is it?">
          ${choices.map(f => `<button type="button" class="choice-btn" data-id="${f.id}" aria-label="${f.name}">${creature(f.id)}</button>`).join("")}
        </div>
      </div>`;
    feedback("Who is hiding in the shadow?");
    const box = $("#siloBox"); box.setAttribute("aria-label", "A mystery sea friend in shadow");

    $$(".choice-btn", stage).forEach(btn => btn.addEventListener("click", () => {
      if (!alive || busy) return;
      if (btn.dataset.id === target.id){
        busy = true; btn.classList.add("correct"); sfxGood();
        box.innerHTML = creature(target.id);
        box.animate?.([{ transform: "scale(.92)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 400 });
        feedback(`${target.name}! ${target.fact}`);
        speak(`${target.name}! ${target.fact}`, "friend-" + target.id);
        round++; setDots(round, rounds);
        gameTimeout(() => { if (!alive) return; if (round >= rounds) finish(); else newRound(); }, 2100);
      } else {
        btn.classList.remove("wrong"); void btn.offsetWidth; btn.classList.add("wrong");
        sfxGentle(); feedback("Good try! Look at the shape again.");
      }
    }));
  }
  newRound();
  onCleanup(() => { alive = false; });
}

/* ---- 4. Find Irving! Hide & seek ---- */
function startHide(stage, { finish }){
  const rounds = TUNING.hideRounds[level()];
  const decoys = ["seaweed", "rock", "shell", "starfish", "turtle", "crab"];
  let round = 0, alive = true;
  setDots(0, rounds);

  function newRound(){
    if (!alive) return;
    const hiddenAt = randInt(0, 5);
    const spots = decoys.map((d, i) => i === hiddenAt ? null : d);
    stage.innerHTML = `<div class="hide-grid" role="group" aria-label="Hiding spots">
      ${spots.map((d, i) => `
        <button type="button" class="hide-spot" data-i="${i}" aria-label="Hiding spot ${i + 1}">
          ${d ? creature(d) : creature("seaweed")}
        </button>`).join("")}
    </div>`;
    feedback(`Irving is hiding somewhere! (${round + 1} of ${rounds})`);

    $$(".hide-spot", stage).forEach(btn => btn.addEventListener("click", () => {
      if (!alive || btn.disabled) return;
      const i = Number(btn.dataset.i);
      if (i === hiddenAt){
        btn.disabled = true; btn.classList.add("found");
        btn.innerHTML = creature("squid"); sfxGood();
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height / 3);
        feedback("Found you, Irving!");
        speak("Found you, Irving!", "found");
        round++; setDots(round, rounds);
        gameTimeout(() => { if (!alive) return; if (round >= rounds) finish(); else newRound(); }, 1500);
      } else {
        btn.disabled = true; btn.style.opacity = ".45";
        sfxBloop();
        btn.animate?.([{ transform: "rotate(-3deg)" }, { transform: "rotate(3deg)" }, { transform: "rotate(0)" }], { duration: 300 });
        feedback("Not here… keep looking, explorer!");
      }
    }));
  }
  newRound();
  onCleanup(() => { alive = false; });
}

/* ---- 5. Feed Irving (timing with a huge, forgiving window) ---- */
function startFeed(stage, { finish }){
  const needed = TUNING.feedNeeded[level()];
  let fed = 0, mouthOpen = false, flying = false, timer = null, alive = true;
  setDots(0, needed);

  stage.innerHTML = `
    <div class="feed-stage">
      <div class="irving-wrap" id="irvingWrap">
        ${creature("squidplain")}
        <div class="irving-mouth" id="irvingMouth" aria-hidden="true"></div>
      </div>
      <div class="feed-btns">
        <button type="button" class="cookie-toss-btn" id="tossBtn" aria-label="Toss a fish cookie">${creature("fishcookie")}</button>
        <span style="color:#fff;font-weight:900;font-size:1.1rem">Tap the cookie<br>when Irving opens wide!</span>
      </div>
    </div>`;
  const wrap = $("#irvingWrap"), mouth = $("#irvingMouth"), tossBtn = $("#tossBtn");

  function mouthCycle(){
    if (!alive) return;
    mouthOpen = true; mouth.classList.add("open"); sfxBloop();
    timer = setTimeout(() => {
      if (!alive) return;
      mouthOpen = false; mouth.classList.remove("open");
      timer = setTimeout(mouthCycle, level() === "big" ? rand(700, 1100) : rand(1000, 1500));
    }, level() === "big" ? rand(1500, 2000) : rand(1900, 2500));
  }
  timer = setTimeout(mouthCycle, 500);

  tossBtn.addEventListener("click", () => {
    if (flying || !alive) return;
    flying = true;
    const cookie = document.createElement("div");
    cookie.className = "flying-cookie"; cookie.innerHTML = creature("fishcookie");
    stage.appendChild(cookie);
    const sr = stage.getBoundingClientRect(), wr = wrap.getBoundingClientRect(), br = tossBtn.getBoundingClientRect();
    const sx = br.left - sr.left + br.width / 2 - 28, sy = br.top - sr.top - 10;
    const mx = wr.left - sr.left + wr.width / 2 - 28, my = wr.top - sr.top + wr.height * .65 - 28;
    cookie.style.left = sx + "px"; cookie.style.top = sy + "px";
    sfxPop(0);
    const anim = cookie.animate([
      { transform: "translate(0,0) rotate(0deg) scale(1)" },
      { transform: `translate(${(mx - sx) * .55}px, ${(my - sy) * .45 - 120}px) rotate(200deg) scale(.9)`, offset: .55 },
      { transform: `translate(${mx - sx}px, ${my - sy}px) rotate(360deg) scale(.55)` },
    ], { duration: 600, easing: "ease-in" });
    anim.onfinish = () => {
      cookie.remove(); flying = false;
      if (!alive) return;
      if (mouthOpen){
        fed++; sfxPop(fed); setDots(fed, needed);
        burst(stage, mx + 28, my + 28);
        feedback(fed < needed ? `Yum! ${fed} of ${needed} cookies.` : "Irving is full and happy!");
        if (fed >= needed){ alive = false; clearTimeout(timer); gameTimeout(finish, 700); }
      } else {
        sfxGentle();
        feedback("Oops — wait until Irving opens wide!");
      }
    };
  });
  onCleanup(() => { alive = false; clearTimeout(timer); });
}

/* ---- 6. Octo-Alert memory (puzzle: Simon with replay, never a fail) ---- */
function startMemory(stage, { finish }){
  const pads = [
    { id: "turtle",    name: "Turtle",    color: "#0e9f6e", freq: 523 },
    { id: "fish",      name: "Fish",      color: "#e86a17", freq: 659 },
    { id: "jellyfish", name: "Jellyfish", color: "#d6337a", freq: 784 },
    { id: "whale",     name: "Whale",     color: "#2563eb", freq: 1046 },
  ];
  const totalRounds = TUNING.memoryRounds[level()];
  let round = 0, seq = [], playerIdx = 0, accepting = false, timers = [];
  setDots(0, totalRounds);

  stage.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center">
      <div class="memory-grid" role="group" aria-label="Octo-Alert lights">
        ${pads.map((p, i) => `<button type="button" class="memory-btn" data-i="${i}" style="background:${p.color}" aria-label="${p.name} light">
          ${creature(p.id)}<span>${p.name}</span></button>`).join("")}
      </div>
      <button type="button" class="big-btn secondary memory-replay" id="replayBtn">
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 5v6h6M20 19v-6h-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M20 9A8 8 0 0 0 6.2 5.2L4 7M4 15a8 8 0 0 0 13.8 3.8L20 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>
        Watch again
      </button>
    </div>`;

  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  function light(pad, dur = 520){
    const btn = $(`.memory-btn[data-i="${pad}"]`, stage);
    btn.classList.add("lit"); tone(pads[pad].freq, .35, "triangle", .18);
    later(() => btn.classList.remove("lit"), dur);
  }
  function playSeq(){
    accepting = false; playerIdx = 0;
    feedback("Watch Dashi's pattern…");
    seq.forEach((pad, i) => later(() => light(pad), 600 + i * 780));
    later(() => { accepting = true; feedback("Your turn! Copy the pattern."); }, 600 + seq.length * 780);
  }
  function newRound(){
    const len = Math.min(TUNING.memoryMax[level()], TUNING.memoryStart[level()] + round);
    seq = Array.from({ length: len }, () => randInt(0, 3));
    playSeq();
  }
  $$(".memory-btn", stage).forEach(btn => btn.addEventListener("click", () => {
    const i = Number(btn.dataset.i);
    if (!accepting){ light(i, 300); return; }
    light(i, 380);
    if (i === seq[playerIdx]){
      playerIdx++; sfxPop(playerIdx);
      if (playerIdx >= seq.length){
        accepting = false; round++; setDots(round, totalRounds); sfxGood();
        feedback("Octo-Alert success!");
        later(() => { if (round >= totalRounds) finish(); else newRound(); }, 1200);
      }
    } else {
      accepting = false; sfxGentle();
      feedback("Hmm, that one was different. Watch again — no rush!");
      $("#replayBtn").focus({ preventScroll: true });
    }
  }));
  $("#replayBtn", stage).addEventListener("click", () => { timers.forEach(clearTimeout); timers = []; playSeq(); });

  newRound();
  onCleanup(() => { timers.forEach(clearTimeout); });
}

/* ---- 7. Wash the Gup-A! (scrub the ink off) ---- */
function startWash(stage, { finish }){
  const total = TUNING.washSpots[level()];
  let cleaned = 0, scrubbing = false, alive = true;
  const inkSvg = `<svg viewBox="0 0 80 70" aria-hidden="true"><path d="M40 6 Q66 12 70 34 Q76 58 56 64 Q40 70 22 62 Q4 56 10 32 Q14 10 40 6Z" fill="#2b2140"/><circle cx="28" cy="26" r="7" fill="#45336b"/><circle cx="54" cy="44" r="6" fill="#45336b"/></svg>`;
  const spongeSvg = `<svg viewBox="0 0 80 64" aria-hidden="true"><rect x="6" y="10" width="68" height="46" rx="14" fill="#fde68a" stroke="#b45309" stroke-width="5"/><circle cx="24" cy="26" r="6" fill="#f59e0b"/><circle cx="52" cy="38" r="8" fill="#f59e0b"/><circle cx="40" cy="20" r="4" fill="#f59e0b"/></svg>`;
  const spots = Array.from({ length: total }, (_, i) => {
    const t = total === 1 ? .5 : i / (total - 1);
    return { x: 21 + 60 * t + rand(-3, 3), y: 46 + 26 * Math.abs(Math.sin(t * 9)) + rand(-3, 3), hits: 0, last: 0, el: null };
  });
  stage.innerHTML = `<div class="wash-stage" id="washStage" style="position:relative;width:100%">
      <div class="wash-wrap" id="washWrap">${subArt()}
        ${spots.map((s, i) => `<div class="ink-spot" data-i="${i}" style="left:${s.x}%;top:${s.y}%">${inkSvg}</div>`).join("")}
      </div>
      <div class="sponge-cursor" id="sponge" hidden>${spongeSvg}</div>
      <p style="text-align:center;color:#bfe3f7;font-weight:900;margin:14px 0 0">Rub, rub, rub the ink away!</p>
    </div>`;
  const field = $("#washStage"), sponge = $("#sponge");
  spots.forEach(s => { s.el = $(`.ink-spot[data-i="${spots.indexOf(s)}"]`, field); });
  setDots(0, total);
  feedback(`Wash ${total} ink spots!`);

  function pointerPos(e){
    const r = field.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function scrubAt(e){
    const px = e.clientX, py = e.clientY;
    sponge.hidden = false;
    const pos = pointerPos(e);
    sponge.style.left = pos.x + "px"; sponge.style.top = pos.y + "px";
    const now = performance.now();
    spots.forEach(s => {
      if (!s.el || now - s.last < 70) return;
      const b = s.el.getBoundingClientRect();
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      if (Math.hypot(px - cx, py - cy) < 70){
        s.last = now; s.hits++;
        const scale = Math.max(.3, 1 - s.hits * .26);
        s.el.style.transform = `scale(${scale}) rotate(${s.hits * 6}deg)`;
        s.el.style.opacity = String(Math.max(.4, 1 - s.hits * .2));
        tone(300 + s.hits * 40, .07, "sine", .07);
        if (s.hits >= 3){
          const sr = stage.getBoundingClientRect();
          burst(stage, cx - sr.left, cy - sr.top);
          s.el.remove(); s.el = null;
          cleaned++; sfxPop(cleaned - 1); setDots(cleaned, total);
          feedback(cleaned < total ? `${cleaned} of ${total} spots washed!` : "The Gup-A is sparkling clean!");
          if (cleaned >= total && alive){ alive = false; gameTimeout(finish, 650); }
        }
      }
    });
  }
  field.style.touchAction = "none";
  field.addEventListener("pointerdown", e => { scrubbing = true; try { field.setPointerCapture(e.pointerId); } catch (err) {} scrubAt(e); });
  field.addEventListener("pointermove", e => { if (scrubbing) scrubAt(e); else if (e.pointerType === "mouse") { sponge.hidden = false; const pos = pointerPos(e); sponge.style.left = pos.x + "px"; sponge.style.top = pos.y + "px"; } });
  const endScrub = e => { scrubbing = false; if (e.pointerType !== "mouse") sponge.hidden = true; };
  field.addEventListener("pointerup", endScrub);
  field.addEventListener("pointercancel", endScrub);
  field.addEventListener("pointerleave", () => { if (!scrubbing) sponge.hidden = true; });
  onCleanup(() => { alive = false; });
}

/* ---- 8. Connect Tweak's Cables (plug -> matching socket) ---- */
function startCables(stage, { finish }){
  const pairsPerRound = TUNING.cablePairs[level()];
  const rounds = TUNING.cableRounds[level()];
  const total = pairsPerRound * rounds;
  let doneCount = 0, round = 0, selected = null, alive = true;
  setDots(0, total);
  const SHAPES = [
    { id: "circle",   color: "#ef4444" }, { id: "star", color: "#f59e0b" },
    { id: "triangle", color: "#22c55e" }, { id: "square", color: "#3b82f6" },
    { id: "heart",    color: "#ec4899" },
  ];
  const shapeSvg = (id, fill) => ({
    circle: `<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="20" fill="${fill}" stroke="#07304d" stroke-width="4"/></svg>`,
    star: `<svg viewBox="0 0 60 60" aria-hidden="true"><polygon points="30,6 37,23 55,24 41,35 46,53 30,43 14,53 19,35 5,24 23,23" fill="${fill}" stroke="#07304d" stroke-width="4" stroke-linejoin="round"/></svg>`,
    triangle: `<svg viewBox="0 0 60 60" aria-hidden="true"><polygon points="30,8 54,50 6,50" fill="${fill}" stroke="#07304d" stroke-width="4" stroke-linejoin="round"/></svg>`,
    square: `<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="10" y="10" width="40" height="40" rx="7" fill="${fill}" stroke="#07304d" stroke-width="4"/></svg>`,
    heart: `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 52 Q6 34 8 18 Q10 6 22 8 Q28 10 30 16 Q32 10 38 8 Q50 6 52 18 Q54 34 30 52Z" fill="${fill}" stroke="#07304d" stroke-width="4" stroke-linejoin="round"/></svg>`,
  })[id];

  function newRound(){
    if (!alive) return;
    selected = null;
    const chosen = shuffle([...SHAPES]).slice(0, pairsPerRound);
    const sockets = shuffle([...chosen]);
    stage.innerHTML = `<div class="cables-stage">
      <div class="cable-cols">
        <div class="cable-col"><span class="cable-col-label">Plugs</span>
          ${chosen.map(s => `<button type="button" class="plug-btn" data-shape="${s.id}" style="background:${s.color}" aria-label="${s.id} plug">${shapeSvg(s.id, "#ffffff")}</button>`).join("")}
        </div>
        <div class="cable-col"><span class="cable-col-label">Sockets</span>
          ${sockets.map(s => `<button type="button" class="socket-btn" data-shape="${s.id}" aria-label="${s.id} socket">${shapeSvg(s.id, s.color)}</button>`).join("")}
        </div>
      </div>
      <p style="color:#bfe3f7;font-weight:900;margin:0;text-align:center">Tap a plug, then tap its matching socket!</p>
    </div>`;
    feedback(round === 0 ? "Tap a colorful plug first!" : `Round ${round + 1} — keep matching!`);

    $$(".plug-btn", stage).forEach(btn => btn.addEventListener("click", () => {
      if (!alive || btn.classList.contains("connected")) return;
      selected = btn;
      $$(".plug-btn", stage).forEach(b => b.classList.toggle("selected", b === btn));
      sfxPop(randInt(0, 4));
      feedback("Now find the matching socket!");
    }));
    $$(".socket-btn", stage).forEach(btn => btn.addEventListener("click", () => {
      if (!alive || btn.classList.contains("connected")) return;
      if (!selected){ sfxGentle(); feedback("Tap a plug first, then its socket!"); return; }
      if (btn.dataset.shape === selected.dataset.shape){
        btn.classList.add("connected"); selected.classList.add("connected");
        selected.classList.remove("selected");
        const plug = selected; selected = null;
        doneCount++; setDots(doneCount, total); sfxPop(doneCount % 6);
        const r = btn.getBoundingClientRect(), sr = stage.getBoundingClientRect();
        burst(stage, r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2);
        feedback("Click! Connected!");
        void plug;
        if ($$(".socket-btn:not(.connected)", stage).length === 0){
          round++; sfxGood();
          gameTimeout(() => { if (!alive) return; if (round >= rounds) finish(); else newRound(); }, 1100);
        }
      } else {
        btn.classList.remove("wrong"); void btn.offsetWidth; btn.classList.add("wrong");
        sfxGentle();
        feedback("Not that one — match the color AND shape!");
      }
    }));
  }
  newRound();
  onCleanup(() => { alive = false; });
}

/* ---- 9. Turtle Bubble Rings (pop the star bubbles) ---- */
function startBubbles(stage, { finish }){
  const need = TUNING.bubbleNeed[level()];
  const speedBase = level() === "big" ? 85 : 55;
  let popped = 0, alive = true, raf = 0, last = performance.now(), spawnTimer = null;
  const bubbles = [];
  setDots(0, need);
  stage.innerHTML = `<div class="bubble-field" id="bubbleField">
      <div class="bubble-turtle">${creature("turtle")}</div>
    </div>`;
  const field = $("#bubbleField");
  feedback(`Pop ${need} bubbles with a starfish!`);

  function spawnBubble(){
    if (!alive || popped >= need || bubbles.length >= 7) return;
    const isTarget = Math.random() < .55;
    const el = document.createElement("button");
    el.type = "button";
    el.className = "rising-bubble";
    el.setAttribute("aria-label", isTarget ? "Star bubble — pop me" : "Jellyfish bubble");
    el.innerHTML = creature(isTarget ? "starfish" : "jellyfish");
    field.appendChild(el);
    const fw = field.clientWidth || 360;
    const b = { el, isTarget, x: rand(6, Math.max(20, fw - 100)), y: field.clientHeight + 10, speed: speedBase * rand(.8, 1.25), phase: rand(0, 6.28) };
    el.style.left = b.x + "px"; el.style.top = b.y + "px";
    el.addEventListener("click", () => {
      if (!alive) return;
      if (b.isTarget){
        const r = el.getBoundingClientRect(), sr = stage.getBoundingClientRect();
        burst(stage, r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2);
        removeBubble(b);
        popped++; sfxPop(popped - 1); setDots(popped, need);
        feedback(popped < need ? `${popped} of ${need} star bubbles!` : "Turtle is so happy!");
        if (popped >= need){ alive = false; cancelAnimationFrame(raf); clearInterval(spawnTimer); gameTimeout(finish, 700); }
      } else {
        el.animate?.([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 300 });
        sfxGentle();
        feedback("That one has a jellyfish! Pop the star bubbles.");
      }
    });
    bubbles.push(b);
  }
  function removeBubble(b){
    const i = bubbles.indexOf(b);
    if (i >= 0) bubbles.splice(i, 1);
    b.el.remove();
  }
  function tick(now){
    if (!alive) return;
    const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = now;
    for (let i = bubbles.length - 1; i >= 0; i--){
      const b = bubbles[i];
      b.y -= b.speed * dt; b.phase += dt * 2;
      b.el.style.top = b.y + "px";
      b.el.style.transform = `translateX(${Math.sin(b.phase) * 8}px)`;
      if (b.y < -95) removeBubble(b);
    }
    raf = requestAnimationFrame(tick);
  }
  spawnBubble(); spawnBubble(); spawnBubble();
  spawnTimer = setInterval(spawnBubble, level() === "big" ? 750 : 1050);
  raf = requestAnimationFrame(tick);
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); clearInterval(spawnTimer); });
}

/* ---- 10. Shark Smile Check (brush every dirty tooth) ---- */
function startTeeth(stage, { finish }){
  const total = TUNING.teethCount[level()];
  let cleaned = 0, alive = true;
  setDots(0, total);
  const teeth = Array.from({ length: total }, (_, i) => {
    const t = total === 1 ? .5 : i / (total - 1);
    return { left: 36 + 29 * t, top: 64 + 3 * Math.sin(t * Math.PI) };
  });
  stage.innerHTML = `<div style="width:100%">
      <p style="text-align:center;color:#bfe3f7;font-weight:900;margin:0 0 8px">Tap every dirty tooth until it sparkles!</p>
      <div class="shark-wrap" id="sharkWrap">${creature("shark")}
        ${teeth.map((t, i) => `<button type="button" class="tooth-btn" data-i="${i}" style="left:${t.left}%;top:${t.top}%" aria-label="Dirty tooth ${i + 1}"><span class="tooth-shape"></span></button>`).join("")}
      </div>
    </div>`;
  feedback(`Brush ${total} teeth!`);
  $$(".tooth-btn", stage).forEach(btn => btn.addEventListener("click", () => {
    if (!alive || btn.classList.contains("clean")) return;
    btn.classList.add("clean"); btn.disabled = true;
    cleaned++; sfxPop(cleaned - 1);
    const r = btn.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    burst(stage, r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2);
    setDots(cleaned, total);
    feedback(cleaned < total ? `${cleaned} sparkling teeth!` : "What a sparkly smile!");
    if (cleaned >= total && alive){ alive = false; gameTimeout(finish, 650); }
  }));
  onCleanup(() => { alive = false; });
}

/* ---- 11. Treasure Chest Sort (match color + gem to chest) ---- */
function startTreasure(stage, { finish }){
  const total = TUNING.treasureCount[level()];
  const chestCount = TUNING.treasureChests[level()];
  const CHEST_TYPES = [
    { id: "gold",   name: "Gold",   color: "#f59e0b", dark: "#b45309", icon: "star" },
    { id: "coral",  name: "Ruby",   color: "#ef4444", dark: "#b91c1c", icon: "heart" },
    { id: "teal",   name: "Emerald",color: "#10b981", dark: "#047857", icon: "shell" },
    { id: "purple", name: "Pearl",  color: "#8b5cf6", dark: "#6d28d9", icon: "pearl" },
  ].slice(0, chestCount);

  const treasureSvg = (icon, fill) => ({
    star: `<svg viewBox="0 0 80 80" aria-hidden="true"><polygon points="40,8 49,28 72,30 54,44 60,68 40,55 20,68 26,44 8,30 31,28" fill="${fill}" stroke="#07304d" stroke-width="4.5" stroke-linejoin="round"/></svg>`,
    heart: `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 68 Q10 46 12 24 Q14 10 28 12 Q36 14 40 22 Q44 14 52 12 Q66 10 68 24 Q70 46 40 68Z" fill="${fill}" stroke="#07304d" stroke-width="4.5" stroke-linejoin="round"/></svg>`,
    shell: `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 12 Q68 24 64 52 Q62 66 40 68 Q18 66 16 52 Q12 24 40 12Z" fill="${fill}" stroke="#07304d" stroke-width="4.5" stroke-linejoin="round"/><path d="M40 14 L40 65 M24 24 Q31 44 28 63 M56 24 Q49 44 52 63" fill="none" stroke="#07304d" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    pearl: `<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="24" fill="${fill}" stroke="#07304d" stroke-width="4.5"/><circle cx="32" cy="31" r="7" fill="#fff" opacity=".75"/></svg>`,
  })[icon];

  const chestSvg = (t) => `<svg viewBox="0 0 110 88" aria-hidden="true">
    <path d="M14 34 Q14 12 55 12 Q96 12 96 34Z" fill="${t.dark}" stroke="#07304d" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="12" y="34" width="86" height="44" rx="10" fill="${t.color}" stroke="#07304d" stroke-width="4.5"/>
    <rect x="12" y="34" width="86" height="12" fill="#fde047" stroke="#07304d" stroke-width="4"/>
    <rect x="47" y="38" width="16" height="16" rx="4" fill="#fff" stroke="#07304d" stroke-width="3.5"/>
  </svg>`;

  let sorted = 0, busy = false, alive = true, timers = [];
  let queue = Array.from({ length: total }, (_, i) => CHEST_TYPES[i % CHEST_TYPES.length]);
  queue = shuffle(queue);
  setDots(0, total);

  stage.innerHTML = `<div class="treasure-stage">
    <div class="treasure-pedestal">
      <div class="treasure-item" id="treasureItem"></div>
    </div>
    <div class="chest-row" role="group" aria-label="Treasure chests">
      ${CHEST_TYPES.map(t => `<button type="button" class="chest-btn" data-chest="${t.id}" style="--chest-c:${t.color}" aria-label="${t.name} chest">
        ${chestSvg(t)}
        <span class="chest-emblem">${treasureSvg(t.icon, "#fff")}</span>
      </button>`).join("")}
    </div>
  </div>`;

  const itemBox = $("#treasureItem");
  function showNext(){
    if (!alive) return;
    busy = false;
    const cur = queue[sorted];
    itemBox.innerHTML = treasureSvg(cur.icon, cur.color);
    itemBox.animate?.([{ transform: "scale(.5) translateY(-14px)", opacity: 0 }, { transform: "scale(1) translateY(0)", opacity: 1 }], { duration: 260, easing: "ease-out" });
  }
  showNext();
  feedback("Tap the chest that matches the treasure!");

  $$(".chest-btn", stage).forEach(btn => btn.addEventListener("click", () => {
    if (busy || !alive) return;
    const cur = queue[sorted];
    if (btn.dataset.chest === cur.id){
      busy = true;
      sorted++; setDots(sorted, total); sfxPop(sorted - 1);
      const r = btn.getBoundingClientRect(), sr = stage.getBoundingClientRect();
      burst(stage, r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2);
      btn.animate?.([{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }], { duration: 260 });
      feedback(sorted < total ? `Nice! ${sorted} of ${total} treasures sorted!` : "All the pirate treasure is safe!");
      if (sorted >= total){
        sfxGood();
        timers.push(setTimeout(() => { if (alive) finish(); }, 650));
      } else {
        timers.push(setTimeout(showNext, 340));
      }
    } else {
      btn.classList.remove("wrong"); void btn.offsetWidth; btn.classList.add("wrong");
      sfxGentle();
      feedback("Try again — match the color and shape!");
    }
  }));
  onCleanup(() => { alive = false; timers.forEach(clearTimeout); });
}

/* ---- 12. Line Them Up! (smallest to biggest) ---- */
function startSizes(stage, { finish }){
  const rounds = TUNING.sizeRounds[level()];
  const count = TUNING.sizeCount[level()];
  const pool = ["clownfish", "turtle", "penguin", "whale", "crab", "octopus", "narwhal"];
  const scales = count === 3 ? [44, 68, 96] : [32, 48, 66, 84];
  let round = 0, nextIdx = 0, busy = false, alive = true, timers = [];
  setDots(0, rounds);

  function newRound(){
    if (!alive) return;
    busy = false; nextIdx = 0;
    const kind = pick(pool);
    const items = shuffle(scales.map((px, sizeIdx) => ({ sizeIdx, px })));
    stage.innerHTML = `<div class="sizes-stage">
      <div class="size-slots" aria-label="Smallest to biggest line-up">
        ${scales.map((px, i) => `<div class="size-slot" data-slot="${i}">
          <span class="size-ghost" style="width:${px}px;height:${px}px">${creature(kind)}</span>
          <span class="size-num">${i + 1}</span>
        </div>`).join("")}
      </div>
      <div class="size-choices" role="group" aria-label="Tap from smallest to biggest">
        ${items.map(it => `<button type="button" class="size-btn" data-size="${it.sizeIdx}" aria-label="Size ${it.sizeIdx + 1}">
          <span class="size-wrap" style="width:${it.px}px;height:${it.px}px">${creature(kind)}</span>
        </button>`).join("")}
      </div>
    </div>`;
    feedback(round === 0 ? "Tap the smallest sea friend first!" : `Round ${round + 1} of ${rounds} — smallest to biggest!`);

    $$(".size-btn", stage).forEach(btn => btn.addEventListener("click", () => {
      if (busy || !alive || btn.disabled) return;
      const idx = Number(btn.dataset.size);
      if (idx === nextIdx){
        const slot = $(`.size-slot[data-slot="${nextIdx}"]`, stage);
        slot.classList.add("filled");
        slot.querySelector(".size-ghost").classList.add("solid");
        btn.disabled = true; btn.classList.add("used");
        sfxPop(nextIdx);
        const r = slot.getBoundingClientRect(), sr = stage.getBoundingClientRect();
        burst(stage, r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2);
        nextIdx++;
        if (nextIdx >= count){
          busy = true; round++; setDots(round, rounds); sfxGood();
          feedback("All lined up from smallest to biggest!");
          timers.push(setTimeout(() => { if (!alive) return; if (round >= rounds) finish(); else newRound(); }, 1100));
        } else {
          feedback("Great! Now find the next smallest friend!");
        }
      } else {
        btn.classList.remove("wrong"); void btn.offsetWidth; btn.classList.add("wrong");
        sfxGentle();
        feedback("Look closely — tap the smallest one left!");
      }
    }));
  }
  newRound();
  onCleanup(() => { alive = false; timers.forEach(clearTimeout); });
}

/* ---- 13. Snap the Sea Friend! (Dashi's camera timing) ---- */
function startPhoto(stage, { finish }){
  const need = TUNING.photoNeed[level()];
  const targets = shuffle(SEA_FRIENDS.filter(f => !f.gold)).slice(0, need);
  let taken = 0, alive = true, raf = 0, last = performance.now(), busy = false, timers = [];
  setDots(0, need);

  stage.innerHTML = `<div class="photo-stage">
    <div class="photo-target" id="photoTarget"></div>
    <div class="photo-view" id="photoView">
      <button type="button" class="photo-frame" id="photoFrame" aria-label="Camera viewfinder — tap to take photo">
        <span class="frame-corner tl"></span><span class="frame-corner tr"></span>
        <span class="frame-corner bl"></span><span class="frame-corner br"></span>
      </button>
      <div class="camera-flash" id="cameraFlash"></div>
    </div>
    <button type="button" class="big-btn primary snap-btn" id="snapBtn">
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 7h3l2-2h6l2 2h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="13" r="3.5" fill="currentColor"/></svg>
      Snap Photo!
    </button>
  </div>`;

  const view = $("#photoView"), targetEl = $("#photoTarget"), flash = $("#cameraFlash");
  const swimmers = [];

  function spawnSwimmers(){
    swimmers.forEach(s => s.el.remove());
    swimmers.length = 0;
    const cur = targets[taken];
    targetEl.innerHTML = `<span class="photo-prompt-label">Snap:</span><span class="photo-prompt-icon">${creature(cur.id)}</span><strong>${cur.name}</strong>`;
    const extras = level() === "big" ? 2 : 1;
    const decoys = shuffle(SEA_FRIENDS.filter(f => f.id !== cur.id && !f.gold)).slice(0, extras);
    const list = [cur, ...decoys];
    const vw = view.clientWidth || 360;
    list.forEach((f, idx) => {
      const el = document.createElement("div");
      el.className = "photo-swimmer";
      el.innerHTML = creature(f.id);
      view.appendChild(el);
      const dir = idx % 2 === 0 ? 1 : -1;
      const baseSpd = level() === "big" ? Math.max(120, vw * 0.22) : Math.max(85, vw * 0.16);
      const spd = baseSpd + idx * 18;
      const startX = idx === 0
        ? (dir === 1 ? 16 : vw - 104)
        : (dir === 1 ? -90 - idx * 110 : vw + 20 + idx * 110);
      const y = idx === 0 ? 64 : 26 + idx * 54;
      swimmers.push({ id: f.id, el, x: startX, y, dir, spd, phase: rand(0, 6.28) });
    });
    feedback(`Wait for the ${cur.name} inside the frame!`);
  }

  function trySnap(){
    if (!alive || busy) return;
    const cur = targets[taken];
    const targetSwimmer = swimmers.find(s => s.id === cur.id);
    if (!targetSwimmer) return;
    const vw = view.clientWidth || 360;
    const frameHalf = Math.min(96, vw * 0.23);
    const swimmerCenter = targetSwimmer.x + 44;
    if (Math.abs(swimmerCenter - vw / 2) <= frameHalf + 30){
      busy = true;
      flash.classList.remove("flash"); void flash.offsetWidth; flash.classList.add("flash");
      sfxGood();
      burst(view, vw / 2, (view.clientHeight || 200) / 2);
      taken++; setDots(taken, need);
      feedback(`Great shot of the ${cur.name}!`);
      timers.push(setTimeout(() => {
        if (!alive) return;
        busy = false;
        if (taken >= need) finish(); else spawnSwimmers();
      }, 750));
    } else {
      sfxGentle();
      feedback(`Almost! Wait until the ${cur.name} enters the frame!`);
    }
  }

  $("#snapBtn").addEventListener("click", trySnap);
  $("#photoFrame").addEventListener("click", trySnap);

  function tick(now){
    if (!alive) return;
    const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = now;
    const vw = view.clientWidth || 360;
    swimmers.forEach(s => {
      s.x += s.dir * s.spd * dt;
      s.phase += dt * 2.4;
      if (s.dir === 1 && s.x > vw + 24) s.x = -100;
      if (s.dir === -1 && s.x < -105) s.x = vw + 24;
      s.el.style.transform = `translate(${s.x}px, ${s.y + Math.sin(s.phase) * 8}px) scaleX(${s.dir === 1 ? -1 : 1})`;
    });
    raf = requestAnimationFrame(tick);
  }

  spawnSwimmers();
  raf = requestAnimationFrame(tick);
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); timers.forEach(clearTimeout); });
}

/* ---- 14. Spot the Different One! (visual discrimination) ---- */
function startOddOne(stage, { finish }){
  const rounds = TUNING.oddRounds[level()];
  const cards = TUNING.oddCards[level()];
  const pool = SEA_FRIENDS.filter(f => ["manta", "crab", "starfish", "seahorse", "octopus", "penguin", "narwhal", "dolphin", "turtle"].includes(f.id));
  let round = 0, busy = false, alive = true, timers = [];
  setDots(0, rounds);

  function newRound(){
    if (!alive) return;
    busy = false;
    const picked = shuffle([...pool]).slice(0, 2);
    const same = picked[0], odd = picked[1];
    const oddIdx = randInt(0, cards - 1);
    stage.innerHTML = `<div class="odd-grid ${cards === 6 ? "is-six" : ""}" role="group" aria-label="Find the different sea friend">
      ${Array.from({ length: cards }, (_, i) => {
        const f = i === oddIdx ? odd : same;
        return `<button type="button" class="choice-btn odd-card" data-odd="${i === oddIdx ? 1 : 0}" aria-label="${f.name}">
          ${creature(f.id)}
        </button>`;
      }).join("")}
    </div>`;
    feedback(round === 0 ? "Tap the sea friend that is different!" : `Round ${round + 1} of ${rounds} — spot the odd one!`);

    $$(".odd-card", stage).forEach(btn => btn.addEventListener("click", () => {
      if (busy || !alive) return;
      if (btn.dataset.odd === "1"){
        busy = true; btn.classList.add("correct"); sfxGood();
        const r = btn.getBoundingClientRect(), sr = stage.getBoundingClientRect();
        burst(stage, r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2);
        round++; setDots(round, rounds);
        feedback(`You spotted the ${odd.name}!`);
        timers.push(setTimeout(() => { if (!alive) return; if (round >= rounds) finish(); else newRound(); }, 1050));
      } else {
        btn.classList.remove("wrong"); void btn.offsetWidth; btn.classList.add("wrong");
        sfxGentle();
        feedback("That one matches the others — look closely!");
      }
    }));
  }
  newRound();
  onCleanup(() => { alive = false; timers.forEach(clearTimeout); });
}

/* ---- 15. Catch the Pearls! (drag basket horizontally) ---- */
function startCatch(stage, { finish }){
  const need = TUNING.catchNeed[level()];
  const fallSpeed = TUNING.catchSpeed[level()];
  let caught = 0, alive = true, raf = 0, last = performance.now(), spawnTimer = null, timers = [];
  const pearls = [];
  setDots(0, need);

  const basketSvg = `<svg viewBox="0 0 120 72" aria-hidden="true">
    <path d="M14 22 L106 22 L92 64 L28 64Z" fill="#ffc93c" stroke="#07304d" stroke-width="5" stroke-linejoin="round"/>
    <rect x="8" y="14" width="104" height="14" rx="7" fill="#fb923c" stroke="#07304d" stroke-width="5"/>
    <path d="M40 28 L44 62 M60 28 L60 62 M80 28 L76 62" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
  const pearlColors = ["#fef08a", "#fbcfe8", "#a5f3fc", "#ddd6fe"];
  const pearlSvg = (c) => `<svg viewBox="0 0 56 56" aria-hidden="true">
    <circle cx="28" cy="28" r="21" fill="${c}" stroke="#07304d" stroke-width="4"/>
    <circle cx="21" cy="20" r="6" fill="#fff" opacity=".85"/>
  </svg>`;

  stage.innerHTML = `<div class="catch-stage" id="catchStage">
    <div class="catch-basket" id="catchBasket">${basketSvg}</div>
    <div class="dive-hint">Drag the basket left &amp; right to catch pearls!</div>
  </div>`;
  const field = $("#catchStage"), basket = $("#catchBasket");
  field.style.touchAction = "none";

  let basketX = 140, placed = false, dragging = false, pointerId = null;
  function clampBasket(){
    const fw = field.clientWidth || 360;
    if (!placed){ basketX = fw / 2 - 58; placed = true; }
    basketX = Math.max(4, Math.min(fw - 120, basketX));
    basket.style.transform = `translateX(${basketX}px)`;
  }
  function moveFromEvent(e){
    const r = field.getBoundingClientRect();
    basketX = e.clientX - r.left - 58;
    clampBasket();
  }
  field.addEventListener("pointerdown", e => { dragging = true; pointerId = e.pointerId; try { field.setPointerCapture(e.pointerId); } catch (err) {} moveFromEvent(e); });
  field.addEventListener("pointermove", e => { if (dragging && e.pointerId === pointerId) moveFromEvent(e); });
  const endDrag = e => { if (e.pointerId === pointerId){ dragging = false; pointerId = null; } };
  field.addEventListener("pointerup", endDrag);
  field.addEventListener("pointercancel", endDrag);

  function onKey(e){
    if (!alive) return;
    if (e.key === "ArrowLeft"){ basketX -= 32; clampBasket(); }
    if (e.key === "ArrowRight"){ basketX += 32; clampBasket(); }
  }
  document.addEventListener("keydown", onKey);

  function spawnPearl(){
    if (!alive || caught >= need || pearls.length >= 5) return;
    const fw = field.clientWidth || 360;
    const el = document.createElement("div");
    el.className = "falling-pearl";
    el.innerHTML = pearlSvg(pick(pearlColors));
    field.appendChild(el);
    const p = { el, x: rand(16, Math.max(40, fw - 68)), y: -48, speed: fallSpeed * rand(.85, 1.2), phase: rand(0, 6.28) };
    el.style.left = p.x + "px"; el.style.top = p.y + "px";
    pearls.push(p);
  }

  function removePearl(p){
    const idx = pearls.indexOf(p);
    if (idx >= 0) pearls.splice(idx, 1);
    p.el.remove();
  }

  function tick(now){
    if (!alive) return;
    const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = now;
    const fh = field.clientHeight || 340;
    const catchY = fh - 94;
    const bCenter = basketX + 58;
    for (let i = pearls.length - 1; i >= 0; i--){
      const p = pearls[i];
      p.y += p.speed * dt;
      p.phase += dt * 3;
      const swayX = Math.sin(p.phase) * 8;
      p.el.style.top = p.y + "px";
      p.el.style.transform = `translateX(${swayX}px)`;
      const pCenter = p.x + 26 + swayX;
      if (p.y >= catchY - 26 && p.y <= catchY + 34 && Math.abs(pCenter - bCenter) < 68){
        burst(field, pCenter, catchY);
        removePearl(p);
        caught++; sfxPop(caught - 1); setDots(caught, need);
        feedback(caught < need ? `${caught} of ${need} pearls caught!` : "Basket full of shiny pearls!");
        if (caught >= need){
          alive = false; cancelAnimationFrame(raf); clearInterval(spawnTimer); sfxGood();
          timers.push(setTimeout(finish, 650));
          return;
        }
      } else if (p.y > fh + 10){
        removePearl(p);
      }
    }
    raf = requestAnimationFrame(tick);
  }

  clampBasket();
  feedback(`Catch ${need} falling pearls!`);
  spawnPearl();
  spawnTimer = setInterval(spawnPearl, level() === "big" ? 850 : 1150);
  raf = requestAnimationFrame(tick);
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); clearInterval(spawnTimer); timers.forEach(clearTimeout); document.removeEventListener("keydown", onKey); });
}

// The final ten adventures offer longer puzzles and multi-step challenges.
function startStarter(stage, { finish }){
  const id = currentGame.id;
  const total = level() === "little" ? 4 : 6;
  const friends = ["whale", "turtle", "crab", "octopus", "starfish", "dolphin", "penguin", "shark", "narwhal", "clownfish", "manta", "otter"];
  const colors = [{name:"green",hex:"#16a34a"},{name:"purple",hex:"#9333ea"},{name:"orange",hex:"#f97316"},{name:"blue",hex:"#2563eb"},{name:"pink",hex:"#ed75a2"},{name:"light blue",hex:"#9bdcf5"},{name:"teal",hex:"#0d9488"}];
  const mixes = [{prompt:"Blue + yellow = ?",answer:"green"},{prompt:"Red + blue = ?",answer:"purple"},{prompt:"Red + yellow = ?",answer:"orange"},{prompt:"Red + white = ?",answer:"pink"},{prompt:"Blue + white = ?",answer:"light blue"},{prompt:"Blue + green = ?",answer:"teal"}];
  const shapes = [{name:"circle",symbol:"●",clue:"has no straight sides"},{name:"star",symbol:"★",clue:"has five points"},{name:"triangle",symbol:"▲",clue:"has three sides"},{name:"square",symbol:"■",clue:"has four equal sides"},{name:"rectangle",symbol:"▬",clue:"has two long and two short sides"},{name:"hexagon",symbol:"⬢",clue:"has six sides"}];
  const bags = new Map();
  const draw = (key, values) => { if (!bags.has(key) || !bags.get(key).length) bags.set(key, shuffle([...values])); return bags.get(key).pop(); };
  const pairs = (as, bs) => as.flatMap(a => bs.map(b => [a,b]));
  let round = 0, busy = false, alive = true;
  const choice = (label, visual, answer = false) => ({ label, visual, answer });
  const bubbles = n => `<span class="starter-bubbles" aria-hidden="true">${"<i></i>".repeat(n)}</span>`;
  function render(){
    if (!alive) return;
    busy = false;
    const targetFriend = draw("friend", friends);
    const picked = [targetFriend, ...shuffle(friends.filter(f => f !== targetFriend)).slice(0, 3)];
    let prompt = "", clue = "", options = [], voiceKey = "";
    if (id === "hello" || id === "rescue" || id === "matching") {
      const target = friendById(picked[0]);
      prompt = id === "matching" ? "Find the matching friend!" : id === "rescue" ? "Whose shadow is this?" : target.fact;
      voiceKey = id === "hello" ? `bonus-fact-${target.id}` : `bonus-${id}`;
      if (id === "matching" || id === "rescue") clue = `<div class="starter-clue-art ${id === "rescue" ? "starter-shadow" : ""}">${creature(target.id)}</div>`;
      options = picked.map((f, i) => choice(friendById(f).name, creature(f), i === 0));
    } else if (id === "colors") {
      const mix = draw("mix", mixes);
      prompt = mix.prompt;
      voiceKey = `mix-${mix.answer.replace(/\s/g, "")}`;
      const selected = [colors.find(c => c.name === mix.answer), ...shuffle(colors.filter(c => c.name !== mix.answer)).slice(0, 3)];
      options = selected.map(c => choice(c.name, `<span class="starter-swatch" style="background:${c.hex}"></span><span>${c.name}</span>`, c.name === mix.answer));
    } else if (id === "shapes") {
      const target = draw("shape", shapes), selected = [target, ...shuffle(shapes.filter(s => s !== target)).slice(0, 3)];
      prompt = `Which shape ${target.clue}?`;
      voiceKey = `shape-${target.name}`;
      options = selected.map(s => choice(s.name, `<span class="starter-shape" aria-hidden="true">${s.symbol}</span><span>${s.name}</span>`, s === target));
    } else if (id === "bubblesort") {
      const [a,b] = draw("addition", pairs(level() === "little" ? [2,3,4] : [2,3,4,5], level() === "little" ? [1,2,3] : [1,2,3,4,5])), n = a + b;
      prompt = "How many bubbles altogether?"; clue = `<div class="starter-sum">${bubbles(a)} <strong>+</strong> ${bubbles(b)}</div>`;
      voiceKey = "bonus-add";
      const values = shuffle([n, n - 1, n + 1, n + 2]);
      options = values.map(v => choice(String(v), `<span class="starter-number">${v}</span>`, v === n));
    } else if (id === "bigsmall") {
      const target = round % 3;
      prompt = `Tap the ${["smallest", "middle-sized", "biggest"][target]} friend!`;
      voiceKey = ["bonus-small", "bonus-middle", "bonus-big"][target];
      options = [0,1,2].map((v) => choice(["Small", "Medium", "Big"][v], `<span class="starter-size size-${v}">${creature(picked[0])}</span>`, v === target));
    } else if (id === "patterns") {
      const patternOrders = shapes.flatMap(a => shapes.filter(b => b !== a).flatMap(b => shapes.filter(c => c !== a && c !== b).map(c => [a,b,c])));
      const selected = draw("pattern", patternOrders);
      prompt = "What comes next?";
      voiceKey = "bonus-pattern";
      clue = `<div class="starter-pattern" aria-label="${selected[0].name}, ${selected[1].name}, ${selected[2].name}, ${selected[0].name}, ${selected[1].name}, ${selected[2].name}, what comes next?">${selected[0].symbol} ${selected[1].symbol} ${selected[2].symbol} ${selected[0].symbol} ${selected[1].symbol} ${selected[2].symbol} ?</div>`;
      options = selected.map((s,i) => choice(s.name, `<span class="starter-shape" aria-hidden="true">${s.symbol}</span><span>${s.name}</span>`, i === 0));
    } else if (id === "moreless") {
      const [small, more] = draw("comparison", pairs([3,4,5,6], [true,false]));
      prompt = `Which group has ${more ? "more" : "fewer"} bubbles?`;
      voiceKey = more ? "bonus-more" : "bonus-fewer";
      const large = small + 1;
      options = [small,large].map(n => choice(`${n} bubbles`, bubbles(n), n === (more ? large : small)));
    } else if (id === "sequence") {
      const [n,step] = draw("sequence", pairs([1,2,3,4,5,6], level() === "little" ? [2] : [2,3]));
      prompt = "Which number comes next?"; clue = `<div class="starter-pattern">${n} &nbsp; ${n + step} &nbsp; ${n + step * 2} &nbsp; ?</div>`;
      voiceKey = "bonus-sequence";
      options = [n + step * 3, n + step * 3 - 1, n + step * 3 + 1, n + step * 3 + 2].map(v => choice(String(v), `<span class="starter-number">${v}</span>`, v === n + step * 3));
    }
    options = shuffle(options);
    stage.innerHTML = `<div class="starter-game"><h3 class="starter-prompt">${prompt}</h3>${clue}<div class="starter-options" role="group" aria-label="Choose an answer">${options.map((o,i) => `<button type="button" class="starter-choice" data-choice="${i}" aria-label="${o.label}">${o.visual}</button>`).join("")}</div></div>`;
    feedback(`Round ${round + 1} of ${total}`); setDots(round, total);
    speak(id === "patterns" ? "What comes next? Look at the repeating shapes." : prompt, voiceKey);
    $$(".starter-choice", stage).forEach(btn => btn.addEventListener("click", () => {
      if (!alive || busy) return;
      if (!options[Number(btn.dataset.choice)].answer) { sfxGentle(); feedback("Nice try! Have another look."); return; }
      busy = true; btn.classList.add("correct"); sfxGood(); round++; setDots(round, total); feedback("You found it! Great job!");
      $$(".starter-choice", stage).forEach(b => { b.disabled = true; });
      gameTimeout(() => { if (!alive) return; if (round >= total) finish(); else render(); }, 900);
    }));
  }
  render();
  onCleanup(() => { alive = false; });
}

/* ============================================================
   CHRISTMAS SURPRISE MINI-GAMES (10 festive adventures)
   ============================================================ */
function xOrnamentSvg(kind, fill){
  if (kind === "star") return svgWrap(`<polygon points="50,6 63,36 95,40 71,62 77,94 50,78 23,94 29,62 5,40 37,36" fill="#fde047" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`, "0 0 100 100");
  if (kind === "cane") return svgWrap(`<path d="M58 84 L58 34 Q58 14 40 14 Q24 14 24 30" fill="none" stroke="#ef4444" stroke-width="18" stroke-linecap="round"/><path d="M58 84 L58 34 Q58 14 40 14 Q24 14 24 30" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="9 9" stroke-linecap="round"/>`, "0 0 100 100");
  if (kind === "bow") return svgWrap(`<path d="M50 48 C28 18 8 28 18 52 C8 74 28 82 50 56 C72 82 92 74 82 52 C92 28 72 18 50 48Z" fill="${fill}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="50" cy="52" r="10" fill="#fde047" stroke="${INK}" stroke-width="4"/>`, "0 0 100 100");
  return svgWrap(`<rect x="42" y="10" width="16" height="14" rx="4" fill="#fde047" stroke="${INK}" stroke-width="4"/><circle cx="50" cy="58" r="32" fill="${fill}" stroke="${INK}" stroke-width="5"/><path d="M24 58 Q50 46 76 58" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/><circle cx="38" cy="44" r="6" fill="#fff" opacity=".6"/>`, "0 0 100 100");
}
function xToySvg(kind, accent){
  if (kind === "bear") return svgWrap(`<circle cx="28" cy="30" r="14" fill="#d97706" stroke="${INK}" stroke-width="5"/><circle cx="72" cy="30" r="14" fill="#d97706" stroke="${INK}" stroke-width="5"/><circle cx="50" cy="56" r="32" fill="#f59e0b" stroke="${INK}" stroke-width="5"/><ellipse cx="50" cy="64" rx="16" ry="12" fill="#fde68a"/><circle cx="38" cy="48" r="4.5" fill="${INK}"/><circle cx="62" cy="48" r="4.5" fill="${INK}"/><circle cx="50" cy="58" r="5" fill="${INK}"/><path d="M36 86 Q50 76 64 86" fill="none" stroke="${accent}" stroke-width="10" stroke-linecap="round"/>`, "0 0 100 100");
  if (kind === "train") return svgWrap(`<rect x="58" y="20" width="18" height="24" rx="4" fill="${accent}" stroke="${INK}" stroke-width="4.5"/><rect x="14" y="34" width="66" height="34" rx="8" fill="${accent}" stroke="${INK}" stroke-width="5"/><rect x="18" y="18" width="30" height="22" rx="5" fill="#fde047" stroke="${INK}" stroke-width="4.5"/><circle cx="32" cy="74" r="12" fill="#334155" stroke="${INK}" stroke-width="4"/><circle cx="66" cy="74" r="12" fill="#334155" stroke="${INK}" stroke-width="4"/>`, "0 0 100 100");
  if (kind === "drum") return svgWrap(`<rect x="16" y="32" width="68" height="44" rx="10" fill="${accent}" stroke="${INK}" stroke-width="5"/><ellipse cx="50" cy="32" rx="34" ry="11" fill="#fef3c7" stroke="${INK}" stroke-width="5"/><path d="M24 44 L40 72 L56 44 L72 72" fill="none" stroke="#fde047" stroke-width="5" stroke-linejoin="round"/>`, "0 0 100 100");
  return svgWrap(`<path d="M50 10 Q72 34 70 68 L30 68 Q28 34 50 10Z" fill="${accent}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><polygon points="30,54 14,76 30,68" fill="#fde047" stroke="${INK}" stroke-width="4"/><polygon points="70,54 86,76 70,68" fill="#fde047" stroke="${INK}" stroke-width="4"/><circle cx="50" cy="44" r="10" fill="#bae6fd" stroke="${INK}" stroke-width="4"/><polygon points="40,68 50,90 60,68" fill="#fb923c" stroke="${INK}" stroke-width="4"/>`, "0 0 100 100");
}
function xBoxSvg(color, dark, lidOpen){
  return svgWrap(`
    <rect x="20" y="38" width="60" height="48" rx="8" fill="${color}" stroke="${INK}" stroke-width="5"/>
    <rect x="44" y="38" width="12" height="48" fill="#fde047" stroke="${INK}" stroke-width="3.5"/>
    <g transform="${lidOpen ? "translate(-4,-16) rotate(-14 50 32)" : ""}">
      <rect x="15" y="24" width="70" height="16" rx="6" fill="${dark}" stroke="${INK}" stroke-width="5"/>
      <path d="M50 24 C34 8 18 14 28 26 Z" fill="#facc15" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M50 24 C66 8 82 14 72 26 Z" fill="#facc15" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="50" cy="24" r="6" fill="#fde047" stroke="${INK}" stroke-width="3.5"/>
    </g>`, "0 0 100 100");
}
function xCookieSvg(kind){
  if (kind === "star") return svgWrap(`<polygon points="50,8 62,36 92,38 69,58 76,88 50,72 24,88 31,58 8,38 38,36" fill="#f59e0b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="50" cy="52" r="12" fill="#fff"/>`, "0 0 100 100");
  if (kind === "tree") return svgWrap(`<polygon points="50,12 84,82 16,82" fill="#22c55e" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="44" cy="48" r="5" fill="#ef4444"/><circle cx="60" cy="64" r="5" fill="#fde047"/><circle cx="38" cy="68" r="5" fill="#fff"/>`, "0 0 100 100");
  return svgWrap(`<circle cx="50" cy="30" r="18" fill="#d97706" stroke="${INK}" stroke-width="5"/><path d="M22 52 Q50 40 78 52 Q72 64 62 60 L66 88 L54 88 L50 74 L46 88 L34 88 L38 60 Q28 64 22 52Z" fill="#d97706" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="43" cy="28" r="3" fill="#fff"/><circle cx="57" cy="28" r="3" fill="#fff"/><circle cx="50" cy="58" r="5" fill="#ef4444"/><circle cx="50" cy="70" r="5" fill="#22c55e"/>`, "0 0 100 100");
}

/* ---- Xmas 1: Decorate the Christmas Tree! ---- */
function startXtree(stage, { finish }){
  const big = level() === "big";
  const spotCoords = big
    ? [[50, 33], [39, 49], [61, 49], [31, 66], [50, 64], [69, 66], [41, 80], [60, 80]]
    : [[50, 36], [38, 54], [62, 54], [34, 74], [65, 74]];
  const palette = [
    { key: "red",   label: "Red Bauble",  kind: "ball", fill: "#ef4444" },
    { key: "gold",  label: "Gold Bauble", kind: "ball", fill: "#facc15" },
    { key: "blue",  label: "Blue Bauble", kind: "ball", fill: "#38bdf8" },
    { key: "cane",  label: "Candy Cane",  kind: "cane", fill: "#ef4444" },
    { key: "bow",   label: "Pink Bow",    kind: "bow",  fill: "#ec4899" },
  ];
  const spots = spotCoords.map(([x, y], i) => ({ x, y, need: palette[i % palette.length], filled: null }));
  const totalSteps = spots.length + 1;
  let placed = 0, alive = true, crowned = false;

  stage.innerHTML = `<div class="xmas-panel">
    <div class="xmas-tree-board" id="xtreeBoard">
      ${svgWrap(`
        <rect x="132" y="216" width="56" height="44" rx="8" fill="#92400e" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="160" cy="256" rx="108" ry="12" fill="#e0f2fe" opacity=".85"/>
        <polygon points="160,126 276,222 44,222" fill="#15803d" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="160,78 248,166 72,166" fill="#16a34a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="160,36 220,112 100,112" fill="#22c55e" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M110 100 Q160 116 210 100 M84 156 Q160 176 236 156 M58 212 Q160 232 262 212" fill="none" stroke="#fde047" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>`, "0 0 320 270")}
      <div id="xtreeSpots"></div>
    </div>
    <div id="xtreeTray" class="tree-tray" role="group" aria-label="Tree decorations"></div>
  </div>`;

  const spotsEl = $("#xtreeSpots", stage), trayEl = $("#xtreeTray", stage), board = $("#xtreeBoard", stage);
  setDots(0, totalSteps);
  feedback(big ? "Match the colored glow on the tree!" : "Tap an ornament to hang it on the tree!");

  function renderTree(){
    if (!alive) return;
    const allOrnsDone = placed >= spots.length;
    spotsEl.innerHTML = spots.map((s, idx) => {
      const isNext = !allOrnsDone && idx === placed;
      const styleColor = isNext && big ? `box-shadow:0 0 0 4px ${s.need.fill};` : "";
      return `<button type="button" class="tree-spot ${isNext ? "is-next" : ""} ${s.filled ? "filled" : ""}" data-idx="${idx}" data-need="${s.need.key}"
        style="left:${s.x}%;top:${s.y}%;${styleColor}" aria-label="${s.filled ? s.filled.label : "Tree spot " + (idx + 1)}">
        ${s.filled ? xOrnamentSvg(s.filled.kind, s.filled.fill) : ""}
      </button>`;
    }).join("") + `<button type="button" class="tree-spot is-star ${allOrnsDone && !crowned ? "is-next" : ""} ${crowned ? "filled" : ""}" data-star="1"
      style="left:50%;top:11%;" aria-label="Golden Star Topper">
      ${crowned ? xOrnamentSvg("star", "#fde047") : ""}
    </button>`;

    if (allOrnsDone && !crowned){
      trayEl.innerHTML = `<button type="button" class="big-btn primary" data-putstar="1" style="background:#eab308;color:#07293f;box-shadow:0 6px 0 #a16207;">
        ${xOrnamentSvg("star", "#fde047")}<span>Put the Golden Star on Top!</span>
      </button>`;
      trayEl.querySelector("svg").style.width = "38px";
      trayEl.querySelector("svg").style.height = "38px";
      feedback("Almost done! Crown the tree with the Golden Star!");
    } else if (!crowned) {
      const trayItems = big ? palette : [spots[placed].need, ...palette.filter(p => p.key !== spots[placed].need.key).slice(0, 2)];
      trayEl.innerHTML = (big ? trayItems : shuffle(trayItems)).map(item =>
        `<button type="button" class="tree-orn-btn" data-key="${item.key}" aria-label="${item.label}">
          ${xOrnamentSvg(item.kind, item.fill)}
        </button>`).join("");
    } else {
      trayEl.innerHTML = "";
    }

    $$(".tree-orn-btn", trayEl).forEach(btn => btn.addEventListener("click", () => {
      if (!alive || allOrnsDone) return;
      const chosen = palette.find(p => p.key === btn.dataset.key);
      const target = spots[placed];
      if (big && chosen.key !== target.need.key){
        btn.classList.remove("wrong"); void btn.offsetWidth; btn.classList.add("wrong");
        sfxGentle(); feedback(`Find the ${target.need.label} to match the glowing ring!`);
        return;
      }
      target.filled = chosen;
      placed++;
      sfxBell(560 + placed * 65);
      setDots(placed, totalSteps);
      const r = board.getBoundingClientRect();
      burst(board, r.width * (target.x / 100), r.height * (target.y / 100));
      feedback(placed < spots.length ? `Sparkly! ${spots.length - placed} more to hang!` : "Time for the Golden Star!");
      renderTree();
    }));

    $$(".tree-spot", spotsEl).forEach(sp => sp.addEventListener("click", () => {
      if (!alive || crowned) return;
      if (sp.dataset.star && allOrnsDone){ crownTree(); return; }
      const idx = Number(sp.dataset.idx);
      if (!allOrnsDone && idx === placed && !big){
        const target = spots[placed];
        target.filled = target.need;
        placed++;
        sfxBell(560 + placed * 65);
        setDots(placed, totalSteps);
        renderTree();
      }
    }));

    $("[data-putstar]", trayEl)?.addEventListener("click", crownTree);
  }

  function crownTree(){
    if (!alive || crowned) return;
    crowned = true;
    setDots(totalSteps, totalSteps);
    renderTree();
    sfxSleigh();
    const r = board.getBoundingClientRect();
    burst(board, r.width * .5, r.height * .12);
    feedback("Twinkle, twinkle! What a beautiful Christmas tree!");
    gameTimeout(() => { if (alive) finish(); }, 950);
  }
  renderTree();
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 2: Pack Santa's Gifts! (with Santa) ---- */
function startXgift(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.xgiftRounds[level()];
  const boxTypes = [
    { id: "red",   label: "Red Box",   color: "#ef4444", dark: "#b91c1c", size: "Small" },
    { id: "green", label: "Green Box", color: "#22c55e", dark: "#15803d", size: "Medium" },
    { id: "blue",  label: "Blue Box",  color: "#38bdf8", dark: "#0369a1", size: "Large" },
  ];
  const toys = [
    { kind: "bear",   name: "Teddy Bear" },
    { kind: "train",  name: "Toy Train" },
    { kind: "drum",   name: "Holiday Drum" },
    { kind: "rocket", name: "Space Rocket" },
  ];
  let round = 0, alive = true, packedCount = 0;
  setDots(0, rounds);

  stage.innerHTML = `<div class="xgift-bench" id="xgiftBench">
    <div class="xgift-shelf" id="xgiftShelf" aria-label="Packed presents shelf"></div>
    <div id="xgiftArea" class="xmas-panel"></div>
  </div>`;
  const shelf = $("#xgiftShelf", stage), area = $("#xgiftArea", stage);

  function nextRound(){
    if (!alive) return;
    const toy = toys[(round + randInt(0, 3)) % toys.length];
    const targetBox = pick(boxTypes);
    let step = "box";

    function drawStep(){
      if (!alive) return;
      if (step === "box"){
        area.innerHTML = `<div class="xgift-top">
          <div class="xgift-santa" aria-hidden="true">${crewArt("santa")}</div>
          <div class="xgift-toy-card">
            ${xToySvg(toy.kind, targetBox.color)}
            <strong>${toy.name}</strong>
            <span class="xgift-toy-tag" style="background:${targetBox.color};">${big ? `${targetBox.size} · ` : ""}${targetBox.label}</span>
          </div>
        </div>
        <div class="xgift-boxes" role="group" aria-label="Pick the matching box">
          ${shuffle([...boxTypes]).map(b => `<button type="button" class="xgift-box-btn" data-box="${b.id}" aria-label="${b.label}">
            ${xBoxSvg(b.color, b.dark, true)}
            <span>${big ? `${b.size} ` : ""}${b.label}</span>
          </button>`).join("")}
        </div>`;
        feedback(`Santa says: Pack the ${toy.name} into the matching box!`);
        $$(".xgift-box-btn", area).forEach(btn => btn.addEventListener("click", () => {
          if (!alive || step !== "box") return;
          if (btn.dataset.box !== targetBox.id){
            btn.classList.remove("wrong"); void btn.offsetWidth; btn.classList.add("wrong");
            sfxGentle(); feedback(`Check the color tag — find the ${targetBox.label}!`);
            return;
          }
          step = "bow"; sfxPop(1); drawStep();
        }));
      } else {
        area.innerHTML = `<div class="xgift-top">
          <div class="xgift-santa" aria-hidden="true">${crewArt("santa")}</div>
          <button type="button" id="xtieBowBtn" class="big-btn primary" style="min-height:112px;background:#fff;color:#07293f;border:4px solid #fde047;box-shadow:var(--shadow-sm);">
            ${xBoxSvg(targetBox.color, targetBox.dark, false)}
            <span>Tap to Tie the Golden Bow!</span>
          </button>
        </div>`;
        $("#xtieBowBtn svg", area).style.width = "76px";
        $("#xtieBowBtn svg", area).style.height = "76px";
        feedback("Great fit! Now tap to tie the shiny bow!");
        $("#xtieBowBtn", area).addEventListener("click", () => {
          if (!alive || step !== "bow") return;
          step = "done";
          packedCount++; round++;
          setDots(round, rounds);
          sfxBell(784 + round * 70);
          const ico = document.createElement("div");
          ico.className = "xgift-packed-ico";
          ico.innerHTML = xBoxSvg(targetBox.color, targetBox.dark, false);
          shelf.appendChild(ico);
          const r = area.getBoundingClientRect();
          burst(area, r.width / 2, r.height / 2);
          feedback(`Ho ho ho! Present ${packedCount} packed and bowed!`);
          gameTimeout(() => { if (!alive) return; if (round >= rounds) finish(); else nextRound(); }, 750);
        });
      }
    }
    drawStep();
  }
  nextRound();
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 3: Milk & Cookies for Santa! (with Santa) ---- */
function startXcookies(stage, { finish }){
  const rounds = TUNING.xcookieRounds[level()];
  const [lo, hi] = TUNING.xcookieRange[level()];
  const kinds = ["ginger", "star", "tree"];
  let round = 0, lastGoal = 0, alive = true;
  setDots(0, rounds);

  function nextRound(){
    if (!alive) return;
    let goal = randInt(lo, hi);
    if (goal === lastGoal) goal = lo + ((goal - lo + 1) % (hi - lo + 1));
    lastGoal = goal;
    let onPlate = 0, fed = false;
    const totalBaked = goal + 2;

    stage.innerHTML = `<div class="xmas-panel">
      <div class="xcookie-head">
        <div id="xsantaPlateBtn" class="xcookie-santa-box">${crewArt("santa")}</div>
        <div class="xcookie-goal-bubble">
          <span>Santa wants</span>
          <span class="xcookie-goal-num">${goal}</span>
          <span>cookie${goal === 1 ? "" : "s"}!</span>
        </div>
      </div>
      <div class="xcookie-plate" id="xcookiePlate" aria-label="Cookies on Santa's plate"></div>
      <div id="xfeedWrap"></div>
      <div class="xcookie-tray" id="xcookieTray" role="group" aria-label="Christmas cookies">
        ${Array.from({ length: totalBaked }, (_, i) =>
          `<button type="button" class="xcookie-btn" data-idx="${i}" data-kind="${kinds[i % kinds.length]}" aria-label="Christmas cookie">${xCookieSvg(kinds[i % kinds.length])}</button>`).join("")}
      </div>
    </div>`;

    const plate = $("#xcookiePlate", stage), santaBox = $("#xsantaPlateBtn", stage), feedWrap = $("#xfeedWrap", stage);
    feedback(`Tap cookies one by one to count ${goal} onto Santa's plate!`);

    $$(".xcookie-btn", stage).forEach(btn => btn.addEventListener("click", () => {
      if (!alive || onPlate >= goal || btn.classList.contains("picked")) return;
      btn.classList.add("picked");
      btn.disabled = true;
      onPlate++;
      const c = document.createElement("span");
      c.innerHTML = xCookieSvg(btn.dataset.kind);
      plate.appendChild(c.firstElementChild);
      sfxPop(onPlate % 5);
      speak(String(onPlate), "num-" + onPlate);
      if (onPlate === goal){
        santaBox.classList.add("open");
        feedWrap.innerHTML = `<button type="button" id="xfeedSantaBtn" class="big-btn primary" style="background:#dc2626;box-shadow:0 6px 0 #991b1b;">
          Ho ho! Give ${goal} Cookie${goal === 1 ? "" : "s"} to Santa!
        </button>`;
        feedback("Santa opened wide! Tap to give Santa the plate!");
        $("#xfeedSantaBtn", stage).addEventListener("click", eatNow);
      } else {
        feedback(`${onPlate} of ${goal} on Santa's plate!`);
      }
    }));

    function eatNow(){
      if (!alive || fed || onPlate < goal) return;
      fed = true;
      round++; setDots(round, rounds);
      santaBox.classList.remove("open");
      plate.innerHTML = "";
      sfxSleigh();
      const r = santaBox.getBoundingClientRect();
      burst(stage, stage.getBoundingClientRect().width / 2, r.height * .6);
      feedback("Nom nom! Ho ho ho! Thank you!");
      gameTimeout(() => { if (!alive) return; if (round >= rounds) finish(); else nextRound(); }, 850);
    }
    santaBox.addEventListener("click", eatNow);
  }
  nextRound();
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 4: Santa's Jingle Bells! ---- */
function startXbell(stage, { finish }){
  const bells = [
    { name: "Ruby Bell",    color: "#dc2626", dark: "#991b1b", freq: 523.25 },
    { name: "Emerald Bell", color: "#16a34a", dark: "#166534", freq: 659.25 },
    { name: "Gold Bell",    color: "#eab308", dark: "#a16207", freq: 783.99 },
    { name: "Frost Bell",   color: "#0284c7", dark: "#075985", freq: 1046.5 },
  ];
  const rounds = TUNING.xbellRounds[level()];
  const startLen = TUNING.xbellStart[level()];
  const maxLen = TUNING.xbellMax[level()];
  let round = 0, step = 0, seq = [], locking = true, alive = true;

  stage.innerHTML = `<div class="xmas-panel">
    <div class="xbell-grid" role="group" aria-label="Christmas Jingle Bells">
      ${bells.map((b, i) => `<button type="button" class="xbell-btn" data-i="${i}" style="background:${b.color};box-shadow:0 6px 0 ${b.dark}">
        ${creature("jinglebell")}<span>${b.name}</span>
      </button>`).join("")}
    </div>
    <button id="xbellReplayBtn" class="big-btn secondary memory-replay" type="button">Hear Bells Again</button>
  </div>`;
  const btns = $$(".xbell-btn", stage);
  setDots(0, rounds);

  function flash(i, dur = 430){
    const b = btns[i]; if (!b) return;
    b.classList.add("lit"); sfxBell(bells[i].freq);
    gameTimeout(() => b.classList.remove("lit"), dur);
  }
  function playSeq(){
    if (!alive) return;
    locking = true; step = 0;
    feedback("Listen to the jingle bells…");
    seq.forEach((bIdx, k) => gameTimeout(() => { if (alive) flash(bIdx, 420); }, 480 + k * 580));
    gameTimeout(() => { if (alive){ locking = false; feedback("Your turn! Ring the bells in order!"); } }, 540 + seq.length * 580);
  }
  function startRound(){
    const len = Math.min(maxLen, startLen + round);
    seq = Array.from({ length: len }, () => randInt(0, 3));
    if (round === 0 && startLen === 3) seq = [1, 2, 0];
    playSeq();
  }
  $("#xbellReplayBtn", stage).addEventListener("click", () => { if (!locking && alive) playSeq(); });
  btns.forEach(btn => btn.addEventListener("click", () => {
    if (locking || !alive) return;
    const i = Number(btn.dataset.i);
    flash(i, 300);
    if (i !== seq[step]){
      sfxGentle();
      feedback("Almost! Watch this glowing bell!");
      locking = true;
      gameTimeout(() => { if (alive) flash(seq[step], 520); }, 320);
      gameTimeout(() => { if (alive) locking = false; }, 900);
      return;
    }
    step++;
    if (step >= seq.length){
      round++; setDots(round, rounds); locking = true;
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height / 2);
      feedback("Ding dong merrily! What music!");
      gameTimeout(() => { if (!alive) return; if (round >= rounds) finish(); else startRound(); }, 950);
    }
  }));
  startRound();
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 5: Find Rudolph! (Winter Hide & Seek with Santa) ---- */
function startXreindeer(stage, { finish }){
  const totalSpots = TUNING.xreindeerSpots[level()];
  const targetNeed = TUNING.xreindeerFind[level()];
  const decoys = ["snowman", "gingerbread", "penguin", "xmastree", "stocking", "giftbox"];
  const props = ["xmastree", "giftbox", "stocking", "snowman", "giftbox", "xmastree", "stocking", "giftbox", "xmastree"];
  const reindeerSlots = new Set(shuffle(Array.from({ length: totalSpots }, (_, i) => i)).slice(0, targetNeed));
  let found = 0, alive = true;
  setDots(0, targetNeed);

  stage.innerHTML = `<div class="xmas-panel">
    <div class="xgift-top">
      <div class="xgift-santa" aria-hidden="true">${crewArt("santa")}</div>
      <div class="xcookie-goal-bubble"><span>Found:</span><span class="xcookie-goal-num" id="xreindeerNum">0</span><span>/ ${targetNeed} Reindeer!</span></div>
    </div>
    <div class="hide-grid" style="${totalSpots === 9 ? "max-width:660px;" : ""}">
      ${Array.from({ length: totalSpots }, (_, i) =>
        `<button type="button" class="hide-spot" data-i="${i}" data-prop="${props[i % props.length]}" aria-label="Snowy spot ${i + 1}">
          ${creature(props[i % props.length])}
        </button>`).join("")}
    </div>
  </div>`;

  const numEl = $("#xreindeerNum", stage);
  feedback("Tap the snowy trees and gifts to find Rudolph & friends!");
  $$(".hide-spot", stage).forEach(btn => btn.addEventListener("click", () => {
    if (!alive || btn.disabled) return;
    btn.disabled = true;
    const idx = Number(btn.dataset.i);
    if (reindeerSlots.has(idx)){
      found++;
      numEl.textContent = String(found);
      setDots(found, targetNeed);
      btn.classList.add("peek", "found");
      btn.innerHTML = creature("reindeer");
      sfxSleigh();
      const r = btn.getBoundingClientRect(), sr = stage.getBoundingClientRect();
      burst(stage, r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2);
      feedback(found < targetNeed ? `Yay! Found Rudolph! ${targetNeed - found} more hiding!` : "Ho ho ho! Every reindeer is back with Santa!");
      if (found >= targetNeed) gameTimeout(() => { if (alive) finish(); }, 900);
    } else {
      btn.classList.add("peek");
      const helper = decoys[idx % decoys.length];
      btn.innerHTML = creature(helper);
      sfxBloop();
      feedback("Not a reindeer yet — keep peeking!");
    }
  }));
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 6: Build a Snowman! ---- */
function startXsnowman(stage, { finish }){
  const rounds = TUNING.xsnowRounds[level()];
  let round = 0, alive = true;
  setDots(0, rounds);

  function renderSnowSVG(parts){
    return svgWrap(`
      ${parts.base ? `<circle cx="100" cy="140" r="34" fill="#fff" stroke="${INK}" stroke-width="5"/>` : `<circle cx="100" cy="140" r="34" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 6" opacity=".6"/>`}
      ${parts.mid ? `<circle cx="100" cy="94" r="24" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="100" cy="90" r="4" fill="${INK}"/><circle cx="100" cy="102" r="4" fill="${INK}"/>` : `<circle cx="100" cy="94" r="24" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 6" opacity=".6"/>`}
      ${parts.head ? `<circle cx="100" cy="56" r="18" fill="#fff" stroke="${INK}" stroke-width="5"/>` : `<circle cx="100" cy="56" r="18" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 6" opacity=".6"/>`}
      ${parts.scarf ? `<path d="M80 71 Q100 81 120 71" fill="none" stroke="#ef4444" stroke-width="9" stroke-linecap="round"/><path d="M112 74 L120 96" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>` : ""}
      ${parts.face ? `<circle cx="93" cy="52" r="3.5" fill="${INK}"/><circle cx="107" cy="52" r="3.5" fill="${INK}"/><path d="M92 64 Q100 70 108 64" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M74 92 L50 78 M126 92 L150 78" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>` : ""}
      ${parts.nose ? `<polygon points="100,56 122,60 100,64" fill="#f97316" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` : ""}
      ${parts.hat ? `<rect x="78" y="34" width="44" height="8" rx="4" fill="#1e293b" stroke="${INK}" stroke-width="3.5"/><rect x="86" y="14" width="28" height="22" rx="4" fill="#334155" stroke="${INK}" stroke-width="3.5"/><rect x="86" y="29" width="28" height="5" fill="#ef4444"/>` : ""}
    `, "0 0 200 185");
  }

  function nextSnowman(){
    if (!alive) return;
    const parts = { base: false, mid: false, head: false, scarf: false, face: false, nose: false, hat: false };
    let stackStep = 0;
    const sizes = [
      { key: "base", label: "Biggest", r: 24 },
      { key: "mid",  label: "Medium",  r: 18 },
      { key: "head", label: "Smallest",r: 13 },
    ];
    const items = [
      { key: "nose",  label: "Carrot Nose", icon: svgWrap(`<polygon points="20,44 82,50 20,56" fill="#f97316" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`, "0 0 100 100") },
      { key: "scarf", label: "Red Scarf",   icon: svgWrap(`<path d="M18 38 Q50 56 82 38" fill="none" stroke="#ef4444" stroke-width="18" stroke-linecap="round"/><path d="M62 42 L74 82" stroke="#ef4444" stroke-width="14" stroke-linecap="round"/>`, "0 0 100 100") },
      { key: "face",  label: "Smile & Arms",icon: svgWrap(`<circle cx="34" cy="38" r="7" fill="${INK}"/><circle cx="66" cy="38" r="7" fill="${INK}"/><path d="M32 62 Q50 76 68 62" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`, "0 0 100 100") },
      { key: "hat",   label: "Top Hat",     icon: svgWrap(`<rect x="16" y="64" width="68" height="14" rx="6" fill="#1e293b" stroke="${INK}" stroke-width="4.5"/><rect x="28" y="24" width="44" height="42" rx="6" fill="#334155" stroke="${INK}" stroke-width="4.5"/><rect x="28" y="54" width="44" height="9" fill="#ef4444"/>`, "0 0 100 100") },
    ];

    stage.innerHTML = `<div class="xsnow-yard">
      <div class="xsnow-build-box" id="xsnowBox"></div>
      <div class="choice-row" id="xsnowChoices" role="group" aria-label="Snowman parts"></div>
    </div>`;
    const box = $("#xsnowBox", stage), choices = $("#xsnowChoices", stage);
    const shuffledSizes = shuffle([...sizes]);

    function draw(){
      if (!alive) return;
      box.innerHTML = renderSnowSVG(parts);
      if (stackStep < 3){
        feedback(stackStep === 0 ? "Tap the BIGGEST snowball first!" : stackStep === 1 ? "Now tap the MEDIUM snowball!" : "Now tap the SMALLEST snowball for his head!");
        choices.innerHTML = shuffledSizes.map(s => `<button type="button" class="xsnow-btn ${parts[s.key] ? "used" : ""}" data-s="${s.key}" ${parts[s.key] ? "disabled" : ""}>
          ${svgWrap(`<circle cx="50" cy="50" r="${s.r * 1.45}" fill="#e0f2fe" stroke="${INK}" stroke-width="4.5"/>`, "0 0 100 100")}
          <span>${s.label}</span>
        </button>`).join("");
        $$("[data-s]", choices).forEach(btn => btn.addEventListener("click", () => {
          if (!alive || stackStep >= 3) return;
          const expected = sizes[stackStep].key;
          if (btn.dataset.s !== expected){
            btn.classList.remove("wrong"); void btn.offsetWidth; btn.classList.add("wrong");
            sfxGentle(); feedback(`Look closely — pick the ${sizes[stackStep].label.toLowerCase()} snowball next!`);
            return;
          }
          parts[expected] = true; stackStep++;
          sfxPop(stackStep); draw();
        }));
      } else {
        const doneItems = items.filter(it => parts[it.key]).length;
        feedback(doneItems === 0 ? "Snowballs stacked! Tap each piece to dress your snowman!" : `${4 - doneItems} more pieces to finish!`);
        choices.innerHTML = items.map(it => `<button type="button" class="xsnow-btn ${parts[it.key] ? "used" : ""}" data-it="${it.key}" ${parts[it.key] ? "disabled" : ""}>
          ${it.icon}<span>${it.label}</span>
        </button>`).join("");
        $$("[data-it]", choices).forEach(btn => btn.addEventListener("click", () => {
          if (!alive) return;
          parts[btn.dataset.it] = true;
          sfxBell(740 + items.filter(it => parts[it.key]).length * 60);
          draw();
          if (items.every(it => parts[it.key])){
            round++; setDots(round, rounds);
            const r = box.getBoundingClientRect();
            burst(stage, stage.getBoundingClientRect().width / 2, r.height * .6);
            sfxSleigh();
            feedback("Look how happy your snowman is!");
            gameTimeout(() => { if (!alive) return; if (round >= rounds) finish(); else nextSnowman(); }, 950);
          }
        }));
      }
    }
    draw();
  }
  nextSnowman();
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 7: Light the Village! (Connected Holiday Wires) ---- */
function startXlights(stage, { finish }){
  const totalRounds = 2, pairs = TUNING.xlightPairs[level()];
  const colors = [
    { id: "red",   label: "Red Star",      bg: "#ef4444", sym: "star" },
    { id: "gold",  label: "Gold Bell",     bg: "#eab308", sym: "bell" },
    { id: "green", label: "Green Pine",    bg: "#22c55e", sym: "pine" },
    { id: "blue",  label: "Blue Snowflake",bg: "#38bdf8", sym: "snow" },
  ];
  const symSvg = (sym, c = "#fff") => {
    if (sym === "star") return svgWrap(`<polygon points="50,12 62,38 90,42 69,62 74,90 50,76 26,90 31,62 10,42 38,38" fill="${c}" stroke="${INK}" stroke-width="5"/>`, "0 0 100 100");
    if (sym === "bell") return svgWrap(`<path d="M32 76 C32 42 40 28 50 28 C60 28 68 42 68 76 L78 86 L22 86 Z" fill="${c}" stroke="${INK}" stroke-width="5"/><circle cx="50" cy="88" r="8" fill="${c}" stroke="${INK}" stroke-width="4"/>`, "0 0 100 100");
    if (sym === "pine") return svgWrap(`<polygon points="50,12 82,84 18,84" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`, "0 0 100 100");
    return svgWrap(`<path d="M50 14 V86 M14 50 H86 M25 25 L75 75 M75 25 L25 75" stroke="${c}" stroke-width="11" stroke-linecap="round"/>`, "0 0 100 100");
  };
  let round = 0, alive = true;
  setDots(0, totalRounds);

  function startRound(){
    if (!alive) return;
    const active = shuffle([...colors]).slice(0, pairs);
    const leftList = shuffle([...active]), rightList = shuffle([...active]);
    let selected = null, connected = 0;

    stage.innerHTML = `<div class="xlights-board" id="xlightsBoard">
      <div class="xlights-roof" aria-label="Village lights">
        ${active.map(c => `<div class="xlight-bulb" data-bulb="${c.id}" style="color:${c.bg};opacity:.35;">
          ${symSvg(c.sym, c.bg)}
        </div>`).join("")}
      </div>
      <div class="xlights-cols" id="xlightsCols">
        <svg class="xlights-wires" id="xlightsWires" aria-hidden="true"></svg>
        <div class="cable-col"><span class="cable-col-label">Plugs</span>
          ${leftList.map(c => `<button type="button" class="plug-btn" data-id="${c.id}" style="background:${c.bg}" aria-label="${c.label} plug">${symSvg(c.sym)}</button>`).join("")}
        </div>
        <div class="cable-col"><span class="cable-col-label">Sockets</span>
          ${rightList.map(c => `<button type="button" class="socket-btn" data-id="${c.id}" style="border-color:${c.bg}" aria-label="${c.label} socket">${symSvg(c.sym, c.bg)}</button>`).join("")}
        </div>
      </div>
    </div>`;

    const cols = $("#xlightsCols", stage), wireSvg = $("#xlightsWires", stage);
    const plugs = $$(".plug-btn", stage), sockets = $$(".socket-btn", stage);
    feedback("Tap a colored plug, then tap its matching socket!");

    function drawWire(pBtn, sBtn, bg){
      const cr = cols.getBoundingClientRect(), pr = pBtn.getBoundingClientRect(), sr = sBtn.getBoundingClientRect();
      const x1 = pr.right - cr.left, y1 = pr.top - cr.top + pr.height / 2;
      const x2 = sr.left - cr.left, y2 = sr.top - cr.top + sr.height / 2;
      const mx = (x1 + x2) / 2;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", bg);
      path.setAttribute("stroke-width", "8");
      path.setAttribute("stroke-linecap", "round");
      wireSvg.appendChild(path);
    }

    plugs.forEach(p => p.addEventListener("click", () => {
      if (!alive || p.classList.contains("connected")) return;
      plugs.forEach(x => x.classList.remove("selected"));
      selected = p; p.classList.add("selected");
      sfxPop(1); feedback("Great! Now tap the matching socket!");
    }));
    sockets.forEach(s => s.addEventListener("click", () => {
      if (!alive || s.classList.contains("connected")) return;
      if (!selected){ sfxGentle(); feedback("Tap a colored plug on the left first!"); return; }
      if (selected.dataset.id === s.dataset.id){
        const col = active.find(c => c.id === s.dataset.id);
        drawWire(selected, s, col.bg);
        selected.classList.remove("selected"); selected.classList.add("connected"); s.classList.add("connected");
        const bulb = $(`.xlight-bulb[data-bulb="${col.id}"]`, stage);
        if (bulb){ bulb.classList.add("on"); bulb.style.opacity = "1"; }
        selected = null; connected++;
        sfxBell(660 + connected * 75);
        feedback("Bright & glowing! Keep lighting up the village!");
        if (connected >= pairs){
          round++; setDots(round, totalRounds);
          sfxSleigh();
          const r = stage.getBoundingClientRect();
          burst(stage, r.width / 2, r.height / 2.2);
          feedback("Wow! The whole Christmas roof is twinkling!");
          gameTimeout(() => { if (!alive) return; if (round >= totalRounds) finish(); else startRound(); }, 950);
        }
      } else {
        sfxGentle();
        s.animate?.([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 300 });
        feedback("Look at the color and shape — try another socket!");
      }
    }));
  }
  startRound();
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 8: Catch the Presents! ---- */
function startXstocking(stage, { finish }){
  const need = TUNING.xstockingNeed[level()];
  const fallSpeed = TUNING.xstockingSpeed[level()];
  let caught = 0, alive = true, raf = 0, last = performance.now(), bx = 50;

  stage.innerHTML = `<div class="catch-stage" id="xstockingStage" style="touch-action:none;">
    <div class="catch-basket" id="xstockingBasket" style="width:118px;height:86px;bottom:34px;">${creature("stocking")}</div>
    <div class="dive-hint">Slide the Christmas stocking left &amp; right!</div>
  </div>`;
  const field = $("#xstockingStage", stage), basket = $("#xstockingBasket", stage);
  setDots(0, need);

  const items = ["giftbox", "gingerbread", "jinglebell"];
  const activeDrops = [];
  function spawnDrop(){
    if (!alive) return;
    const el = document.createElement("div");
    el.className = "falling-pearl";
    el.innerHTML = Math.random() < .3 ? xOrnamentSvg("cane", "#ef4444") : creature(pick(items));
    field.appendChild(el);
    activeDrops.push({ el, x: rand(12, 88), y: -12, sp: fallSpeed * rand(.88, 1.15) });
  }
  spawnDrop();
  let spawnTimer = gameTimeout(function loopSpawn(){
    if (!alive) return;
    if (activeDrops.length < 3) spawnDrop();
    spawnTimer = gameTimeout(loopSpawn, randInt(820, 1250));
  }, 950);

  let dragging = false;
  const moveTo = cx => {
    const r = field.getBoundingClientRect();
    bx = Math.max(10, Math.min(90, ((cx - r.left) / r.width) * 100));
  };
  field.onpointerdown = e => { dragging = true; field.setPointerCapture?.(e.pointerId); moveTo(e.clientX); };
  field.onpointermove = e => { if (dragging || e.pointerType === "mouse") moveTo(e.clientX); };
  field.onpointerup = field.onpointercancel = () => { dragging = false; };

  function step(now){
    if (!alive) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const r = field.getBoundingClientRect();
    const bPxX = (bx / 100) * r.width - basket.offsetWidth / 2;
    const bTop = r.height - basket.offsetHeight - 30;
    basket.style.transform = `translate(${bPxX}px, 0)`;

    for (let i = activeDrops.length - 1; i >= 0; i--){
      const p = activeDrops[i];
      p.y += (p.sp / Math.max(240, r.height)) * 100 * dt;
      const px = (p.x / 100) * r.width - 26;
      const py = (p.y / 100) * r.height;
      p.el.style.transform = `translate(${px}px, ${py}px)`;
      if (py + 38 >= bTop && py <= bTop + 58 && Math.abs((px + 26) - (bPxX + basket.offsetWidth / 2)) < 68){
        p.el.remove(); activeDrops.splice(i, 1);
        caught++; setDots(caught, need);
        sfxBell(540 + caught * 55);
        burst(field, bPxX + basket.offsetWidth / 2, bTop + 14);
        feedback(caught < need ? `${caught} of ${need} holiday goodies caught!` : "Stuffed to the top! Ho ho ho!");
        if (caught >= need){ alive = false; gameTimeout(finish, 600); return; }
        continue;
      }
      if (py > r.height + 24){ p.el.remove(); activeDrops.splice(i, 1); }
    }
    raf = requestAnimationFrame(step);
  }
  raf = requestAnimationFrame(step);
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); clearTimeout(spawnTimer); });
}

/* ---- Xmas 9: Mummy's Surprise! (Pack Mummy's Sleigh with Santa) ---- */
function startXsleigh(stage, { finish }){
  const need = TUNING.xsleighNeed[level()];
  const sackCount = TUNING.xsleighSacks[level()];
  const defs = [
    { id: "red",   label: "Red Love Sack",   color: "#ef4444", kind: "bear",   giftName: "Mummy's Bear" },
    { id: "gold",  label: "Gold Star Sack",  color: "#eab308", kind: "drum",   giftName: "Mummy's Music" },
    { id: "blue",  label: "Blue Cozy Sack",  color: "#0284c7", kind: "train",  giftName: "Mummy's Express" },
    { id: "green", label: "Green Wish Sack", color: "#16a34a", kind: "rocket", giftName: "Mummy's Star" },
  ];
  const sacks = defs.slice(0, sackCount);
  let sorted = 0, alive = true, current = pick(sacks), hugged = false;

  stage.innerHTML = `<div class="xsleigh-stage">
    <div class="xsleigh-hero">
      <div class="xgift-santa" aria-hidden="true">${crewArt("santa")}</div>
      <div class="xsleigh-present" id="xsleighPresent"></div>
      <div class="xgift-santa" style="border-color:#f472b6;" aria-hidden="true">${creature("mummy")}</div>
    </div>
    <div class="xsleigh-sacks" id="xsleighSacks" role="group" aria-label="Santa's sleigh sacks for Mummy">
      ${sacks.map(s => `<button type="button" class="xsleigh-sack" data-sack="${s.id}" style="border-color:${s.color}">
        ${svgWrap(`<path d="M22 40 Q20 88 50 88 Q80 88 78 40 Q68 26 50 28 Q32 26 22 40Z" fill="${s.color}" stroke="${INK}" stroke-width="5"/><path d="M36 28 L30 14 L50 22 L70 14 L64 28Z" fill="${s.color}" stroke="${INK}" stroke-width="4.5"/><rect x="30" y="26" width="40" height="8" rx="4" fill="#fde047" stroke="${INK}" stroke-width="3.5"/>`, "0 0 100 100")}
        <span>${s.label}</span>
      </button>`).join("")}
    </div>
  </div>`;

  const card = $("#xsleighPresent", stage), sacksWrap = $("#xsleighSacks", stage);
  setDots(0, need + 1);
  function showGift(){
    current = pick(sacks);
    card.innerHTML = `${xToySvg(current.kind, current.color)}<span style="color:${current.color}">${current.giftName}</span>`;
    card.animate?.([{ transform: "scale(.82)" }, { transform: "scale(1)" }], { duration: 240 });
    feedback(`Pack ${current.giftName} into ${current.label}!`);
  }
  showGift();

  $$(".xsleigh-sack", stage).forEach(btn => btn.addEventListener("click", () => {
    if (!alive || sorted >= need) return;
    if (btn.dataset.sack !== current.id){
      btn.classList.remove("wrong"); void btn.offsetWidth; btn.classList.add("wrong");
      sfxGentle(); feedback(`Check the color! Try the ${current.label}!`);
      return;
    }
    sorted++; setDots(sorted, need + 1);
    sfxBell(600 + sorted * 55);
    btn.animate?.([{ transform: "scale(1)" }, { transform: "scale(1.1)" }, { transform: "scale(1)" }], { duration: 240 });
    const r = stage.getBoundingClientRect();
    burst(stage, r.width / 2, r.height * .32);
    if (sorted >= need){
      card.innerHTML = `${creature("mummy")}<span style="color:#db2777;">Ready for Mummy!</span>`;
      sacksWrap.innerHTML = `<button type="button" id="xmummyHugBtn" class="big-btn primary" style="background:#db2777;box-shadow:0 6px 0 #9d174d;min-height:84px;">
        Send Mummy's Christmas Surprise!
      </button>`;
      feedback("All gifts packed! Tap to send Mummy her Christmas surprise!");
      $("#xmummyHugBtn", stage).addEventListener("click", () => {
        if (!alive || hugged) return;
        hugged = true; alive = false;
        setDots(need + 1, need + 1);
        sfxSleigh();
        burst(stage, r.width / 2, r.height * .4);
        feedback("Ho ho ho! Merry Christmas, Mummy!");
        gameTimeout(finish, 750);
      });
    } else showGift();
  }));
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 10: Santa & Daddy's Flight! (Grand Finale with Santa, Daddy & Rudolph) ---- */
function startXchimney(stage, { finish }){
  const need = TUNING.xchimneyNeed[level()];
  let delivered = 0, alive = true, activeIdx = randInt(0, 2), lastDropAt = 0, raf = 0;
  let sx = 50, sy = 26, tx = 50, ty = 26;
  setDots(0, need);

  function houseSvg(roofColor, wallColor, isDaddy){
    return svgWrap(`
      <rect x="26" y="42" width="56" height="46" rx="5" fill="${wallColor}" stroke="${INK}" stroke-width="4.5"/>
      <rect x="64" y="14" width="16" height="28" rx="3" fill="#9a3412" stroke="${INK}" stroke-width="4"/>
      <polygon points="18,46 54,18 90,46" fill="${roofColor}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="44" y="58" width="18" height="22" rx="4" fill="#fef08a" stroke="${INK}" stroke-width="3.5"/>
      ${isDaddy ? `<polygon points="54,2 57,9 65,10 59,15 61,22 54,18 47,22 49,15 43,10 51,9" fill="#fde047" stroke="${INK}" stroke-width="2.5"/>` : ""}`, "0 0 108 100");
  }
  const flyingSleighSvg = () => svgWrap(`
    <path d="M12 68 L84 68 Q98 68 100 54" fill="none" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
    <path d="M18 32 Q26 60 54 60 L82 60 Q92 42 78 34 Q68 46 50 42 Z" fill="#dc2626" stroke="${INK}" stroke-width="4"/>
    <circle cx="38" cy="26" r="12" fill="#fed7aa" stroke="${INK}" stroke-width="4"/>
    <path d="M27 24 Q38 9 49 18" fill="#15803d" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="58" cy="25" r="13" fill="#fed7aa" stroke="${INK}" stroke-width="4"/>
    <path d="M46 23 Q58 7 70 17" fill="#dc2626" stroke="${INK}" stroke-width="3.5"/>
    <path d="M88 44 Q108 42 122 36" fill="none" stroke="#fde047" stroke-width="3.5" stroke-dasharray="5 5"/>
    <ellipse cx="134" cy="38" rx="18" ry="14" fill="#b45309" stroke="${INK}" stroke-width="4"/>
    <circle cx="152" cy="36" r="6" fill="#ef4444" stroke="${INK}" stroke-width="3"/>`, "0 0 165 82");

  const houseColors = [["#b91c1c", "#fef2f2", false], ["#eab308", "#fef9c3", true], ["#1d4ed8", "#f1f5f9", false]];
  stage.innerHTML = `<div class="xchimney-stage" id="xchimneyStage">
    <div class="xchimney-sleigh" id="xchimneySleigh">${flyingSleighSvg()}</div>
    <div style="position:absolute;top:10px;right:12px;width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.92);border:3px solid #fde047;padding:4px;z-index:4;" aria-hidden="true">${creature("daddy")}</div>
    <div class="xchimney-houses" id="xchimneyHouses">
      ${houseColors.map(([roof, wall, isDaddy], i) => `<button type="button" class="xchimney-house" data-house="${i}" aria-label="Deliver gift to ${isDaddy ? "Daddy's Star Home" : "house " + (i + 1)}">
        <span class="xchimney-target" hidden>${isDaddy ? "Daddy's Home!" : "Drop Gift!"}</span>
        ${houseSvg(roof, wall, isDaddy)}
      </button>`).join("")}
    </div>
    <div class="dive-hint" style="top:10px;bottom:auto;padding-right:66px;">Fly Santa &amp; Daddy's sleigh over the glowing chimney!</div>
  </div>`;

  const field = $("#xchimneyStage", stage), sleighEl = $("#xchimneySleigh", stage);
  const houseEls = $$(".xchimney-house", stage);

  for (let i = 0; i < 4; i++){
    const st = document.createElement("div");
    st.className = "xchimney-star";
    st.style.left = `${14 + i * 20}%`; st.style.top = `${16 + (i % 2) * 16}%`;
    st.innerHTML = xOrnamentSvg("star", "#fde047");
    field.appendChild(st);
  }

  function updateTargets(){
    houseEls.forEach((h, i) => { $(".xchimney-target", h).hidden = i !== activeIdx; });
  }
  updateTargets();
  feedback(`Fly with Santa & Daddy to deliver ${need} Christmas gifts!`);

  function deliverToHouse(idx){
    const now = performance.now();
    if (!alive || idx !== activeIdx || now - lastDropAt < 500) return;
    lastDropAt = now;
    delivered++;
    setDots(delivered, need);
    sfxSleigh();
    const hr = houseEls[idx].getBoundingClientRect(), fr = field.getBoundingClientRect();
    const cx = hr.left - fr.left + hr.width * .62, cy = hr.top - fr.top + 18;
    const drop = document.createElement("div");
    drop.className = "xchimney-drop";
    drop.style.left = `${cx - 22}px`; drop.style.top = `${Math.max(40, cy - 52)}px`;
    drop.innerHTML = xBoxSvg("#ef4444", "#b91c1c", false);
    field.appendChild(drop);
    if (drop.animate) drop.animate([{ transform: "translateY(0) scale(1)" }, { transform: "translateY(42px) scale(.55)", opacity: .2 }], { duration: 420, easing: "ease-in" }).onfinish = () => drop.remove();
    else drop.remove();
    burst(field, cx, cy);
    feedback(delivered < need ? `Ho ho! Gift ${delivered} of ${need} delivered!` : "Merry Christmas, Daddy! Every gift is home!");
    if (delivered >= need){
      alive = false;
      gameTimeout(finish, 850);
      return;
    }
    activeIdx = delivered === need - 1 ? 1 : (activeIdx + randInt(1, 2)) % 3;
    updateTargets();
  }

  houseEls.forEach(h => h.addEventListener("click", () => deliverToHouse(Number(h.dataset.house))));

  let dragging = false;
  const moveSleigh = (cx, cy) => {
    const r = field.getBoundingClientRect();
    tx = Math.max(8, Math.min(88, ((cx - r.left) / r.width) * 100));
    ty = Math.max(10, Math.min(72, ((cy - r.top) / r.height) * 100));
  };
  field.onpointerdown = e => {
    if (e.target.closest(".xchimney-house")) return;
    dragging = true; field.setPointerCapture?.(e.pointerId); moveSleigh(e.clientX, e.clientY);
  };
  field.onpointermove = e => { if (dragging) moveSleigh(e.clientX, e.clientY); };
  field.onpointerup = field.onpointercancel = () => { dragging = false; };

  function loop(){
    if (!alive) return;
    sx += (tx - sx) * .22; sy += (ty - sy) * .22;
    const r = field.getBoundingClientRect();
    const px = (sx / 100) * r.width - sleighEl.offsetWidth / 2;
    const py = (sy / 100) * r.height - sleighEl.offsetHeight / 2;
    sleighEl.style.transform = `translate(${px}px, ${py}px)`;

    const hr = houseEls[activeIdx].getBoundingClientRect();
    const hcx = hr.left - r.left + hr.width / 2;
    const htop = hr.top - r.top;
    if (Math.abs((px + sleighEl.offsetWidth / 2) - hcx) < 62 && py + sleighEl.offsetHeight > htop - 22){
      deliverToHouse(activeIdx);
    }
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); });
}

/* ============================================================
   CHRISTMAS SURPRISE LEVELS 11-25 (STEM + GUP A-Z / TERRA-GUP)
   ============================================================ */
function xWiggle(el){
  if (!el) return;
  el.classList.remove("wrong"); void el.offsetWidth; el.classList.add("wrong");
}
function xGearSvg(fill, teeth, label){
  return svgWrap(`
    <circle cx="50" cy="50" r="36" fill="${fill}" stroke="${INK}" stroke-width="10" stroke-dasharray="12 ${Math.max(6, Math.round(28 / (teeth / 12)))}"/>
    <circle cx="50" cy="50" r="31" fill="${fill}" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="50" cy="50" r="11" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
    ${label ? `<text x="50" y="25" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="13" fill="#fff">${label}</text>` : ""}`, "0 0 100 100");
}

/* ---- Xmas 11: Santa's Bot Lab (Coding & Grid Pathfinding) ---- */
function startXrobot(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.xrobotRounds[level()];
  const maps = big ? [
    { n: 5, walls: ["1,0","1,1","3,2","3,3","1,4"], cell: null, goal: [4,4] },
    { n: 5, walls: ["0,2","1,2","3,0","3,1","2,4"], cell: [1,3], goal: [4,4] },
  ] : [
    { n: 4, walls: ["1,0","1,1","2,3"], cell: null, goal: [3,3] },
    { n: 4, walls: ["0,2","2,1","2,2"], cell: [0,3], goal: [3,3] },
  ];
  let round = 0, alive = true, running = false, queue = [], bot = [0,0], hasCell = false;
  const dirs = { U: [0,-1,"Up"], D: [0,1,"Down"], L: [-1,0,"Left"], R: [1,0,"Right"] };

  function render(){
    if (!alive) return;
    const m = maps[round];
    const walls = new Set(m.walls);
    let cells = "";
    for (let y = 0; y < m.n; y++){
      for (let x = 0; x < m.n; x++){
        const k = `${x},${y}`;
        const isBot = bot[0] === x && bot[1] === y;
        const isGoal = m.goal[0] === x && m.goal[1] === y;
        const isCell = m.cell && !hasCell && m.cell[0] === x && m.cell[1] === y;
        const isWall = walls.has(k);
        const cls = isBot ? "is-bot" : isGoal ? "is-goal" : isWall ? "is-wall" : "";
        const inner = isBot ? creature("toyrobot") : isCell ? creature("battery") : isGoal ? creature("giftbox") : isWall ? `<svg viewBox="0 0 40 40"><rect x="4" y="4" width="32" height="32" rx="7" fill="#60a5fa" stroke="${INK}" stroke-width="3"/><path d="M10 10L30 30M30 10L10 30" stroke="#e0f2fe" stroke-width="3"/></svg>` : "";
        cells += `<div class="xstem-cell ${cls}" data-xy="${k}">${inner}</div>`;
      }
    }
    stage.innerHTML = `<div class="xstem-wrap">
      <div class="xstem-banner">Round ${round + 1} of ${rounds}: ${m.cell && !hasCell ? "Pick up the Battery first, then reach the Gift!" : "Steer Helper Bot around the ice blocks!"}</div>
      <div class="xstem-grid" style="grid-template-columns:repeat(${m.n},1fr);">${cells}</div>
      <div class="xstem-queue">${queue.length ? queue.map(d => `<span class="xstem-chip">${dirs[d][2]}</span>`).join("") : `<span class="xstem-chip" style="opacity:.7">Add arrow steps below!</span>`}</div>
      <div class="xstem-controls">
        ${["U","D","L","R"].map(k => `<button type="button" class="xstem-btn" data-dir="${k}" ${running ? "disabled" : ""}>${dirs[k][2]}</button>`).join("")}
      </div>
      <div class="xstem-controls">
        <button type="button" class="xstem-btn" data-undo="1" ${running ? "disabled" : ""}>Undo</button>
        <button type="button" class="xstem-btn" data-clear="1" ${running ? "disabled" : ""}>Clear</button>
        <button type="button" class="big-btn primary" data-run="1" style="min-height:56px;padding:10px 24px;font-size:1.05rem;" ${running || !queue.length ? "disabled" : ""}>Run Bot!</button>
      </div>
    </div>`;

    $$("[data-dir]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || running || queue.length >= 16) return;
      queue.push(b.dataset.dir); sfxPop(queue.length % 4); render();
    }));
    $("[data-undo]", stage)?.addEventListener("click", () => {
      if (!alive || running || !queue.length) return;
      queue.pop(); sfxGentle(); render();
    });
    $("[data-clear]", stage)?.addEventListener("click", () => {
      if (!alive || running) return;
      queue = []; bot = [0,0]; hasCell = false; sfxGentle(); render();
    });
    $("[data-run]", stage)?.addEventListener("click", runBot);
  }

  function runBot(){
    if (!alive || running || !queue.length) return;
    running = true; bot = [0,0]; hasCell = false;
    const m = maps[round], walls = new Set(m.walls);
    let stepIdx = 0;
    function tick(){
      if (!alive) return;
      if (stepIdx >= queue.length){
        running = false; bot = [0,0]; hasCell = false; sfxGentle();
        feedback("Bot stopped early! Add a few more arrows and tap Run Bot!");
        render(); return;
      }
      const [dx, dy] = dirs[queue[stepIdx]];
      const nx = bot[0] + dx, ny = bot[1] + dy;
      if (nx < 0 || ny < 0 || nx >= m.n || ny >= m.n || walls.has(`${nx},${ny}`)){
        running = false; bot = [0,0]; hasCell = false; sfxGentle();
        feedback(`Bumped ice at step ${stepIdx + 1}! Fix your arrows and try again.`);
        render(); return;
      }
      bot = [nx, ny]; stepIdx++; sfxPop(stepIdx % 5);
      if (m.cell && nx === m.cell[0] && ny === m.cell[1]){ hasCell = true; sfxBell(988); }
      render();
      if (nx === m.goal[0] && ny === m.goal[1]){
        if (m.cell && !hasCell){
          running = false; bot = [0,0]; hasCell = false; sfxGentle();
          feedback("Grab the Battery first before visiting the Gift!");
          render(); return;
        }
        running = false;
        round++; setDots(round, rounds);
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .4);
        sfxGood();
        if (round >= rounds){
          alive = false;
          feedback("Beep boop! Helper Bot delivered every programmed gift!");
          gameTimeout(finish, 800);
          return;
        }
        queue = []; bot = [0,0]; hasCell = false;
        feedback("Code verified! Next workshop maze!");
        gameTimeout(render, 850);
        return;
      }
      gameTimeout(tick, 180);
    }
    render();
    gameTimeout(tick, 160);
  }

  setDots(0, rounds);
  feedback("Tap arrows to code Helper Bot's route to the Gift!");
  render();
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 12: North Pole Express (Track Angle Rotation) ---- */
function startXtrain(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.xtrainRounds[level()];
  // dirs: 0=N, 1=E, 2=S, 3=W. S(0)=[1,3], S(1)=[0,2], C(0)=[0,1], C(1)=[1,2], C(2)=[2,3], C(3)=[3,0], T=Snowy Pine Obstacle
  // Start enters TOP (North=0) of (0,0); Exit leaves BOTTOM (South=2) of (n-1,n-1)
  const puzzles = [
    { n: 3, cells: [
      { k:"C", sol:0, fixed:true }, { k:"C", sol:2 }, { k:"T", sol:0 },
      { k:"T", sol:0 },              { k:"C", sol:0 }, { k:"C", sol:2 },
      { k:"T", sol:0 },              { k:"T", sol:0 }, { k:"S", sol:1 },
    ] },
    { n: 4, cells: [
      { k:"C", sol:0, fixed:true }, { k:"S", sol:0 }, { k:"C", sol:2 }, { k:"T", sol:0 },
      { k:"T", sol:0 },              { k:"T", sol:0 }, { k:"C", sol:0 }, { k:"C", sol:2 },
      { k:"T", sol:0 },              { k:"T", sol:0 }, { k:"T", sol:0 }, { k:"S", sol:1 },
      { k:"T", sol:0 },              { k:"T", sol:0 }, { k:"T", sol:0 }, { k:"S", sol:1 },
    ] },
  ];

  let round = 0, alive = true, tiles = [], n = 3;
  function tileOpenings(t){
    if (t.k === "T") return [];
    const r = t.rot % 4;
    if (t.k === "S") return (r % 2 === 0) ? [1, 3] : [0, 2];
    return [r, (r + 1) % 4];
  }
  function loadRound(){
    const p = puzzles[round % puzzles.length];
    n = p.n;
    tiles = p.cells.map((base, idx) => {
      const x = idx % n, y = Math.floor(idx / n);
      if (base.k === "T") return { x, y, k: "T", rot: 0, fixed: true, lit: false };
      if (base.fixed) return { x, y, k: base.k, rot: base.sol, fixed: true, lit: false };
      const offset = base.k === "S" ? 1 : randInt(1, 3);
      return { x, y, k: base.k, rot: (base.sol + offset) % 4, fixed: false, lit: false };
    });
  }

  function tracePath(){
    tiles.forEach(t => t.lit = false);
    const opp = [2, 3, 0, 1], dx = [0, 1, 0, -1], dy = [-1, 0, 1, 0];
    const start = tiles[0];
    if (!tileOpenings(start).includes(0)) return { solved: false };
    const vis = new Set(["0,0,0"]);
    const q = [{ x: 0, y: 0, enterDir: 0 }];
    let solved = false;
    while (q.length){
      const cur = q.shift();
      const tile = tiles[cur.y * n + cur.x];
      const opens = tileOpenings(tile);
      if (!opens.includes(cur.enterDir)) continue;
      tile.lit = true;
      for (const out of opens){
        if (cur.x === n - 1 && cur.y === n - 1 && out === 2) solved = true;
        const nx = cur.x + dx[out], ny = cur.y + dy[out];
        if (nx < 0 || ny < 0 || nx >= n || ny >= n) continue;
        const nEnter = opp[out];
        const key = `${nx},${ny},${nEnter}`;
        if (!vis.has(key) && tileOpenings(tiles[ny * n + nx]).includes(nEnter)){
          vis.add(key); q.push({ x: nx, y: ny, enterDir: nEnter });
        }
      }
    }
    return { solved };
  }

  function railSvg(t){
    if (t.k === "T"){
      return svgWrap(`<polygon points="50,14 78,56 64,56 82,82 18,82 36,56 22,56" fill="#22c55e" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="44" y="82" width="12" height="10" rx="2" fill="#92400e"/>`, "0 0 100 100");
    }
    const inner = t.k === "S"
      ? `<line x1="0" y1="50" x2="100" y2="50" stroke="${t.lit ? "#fde047" : "#cbd5e1"}" stroke-width="16" stroke-linecap="round"/>
         <line x1="16" y1="34" x2="16" y2="66" stroke="${INK}" stroke-width="5"/><line x1="50" y1="34" x2="50" y2="66" stroke="${INK}" stroke-width="5"/><line x1="84" y1="34" x2="84" y2="66" stroke="${INK}" stroke-width="5"/>`
      : `<path d="M50 0 Q50 50 100 50" fill="none" stroke="${t.lit ? "#fde047" : "#cbd5e1"}" stroke-width="16" stroke-linecap="round"/>
         <path d="M38 16 L62 16 M64 42 L56 62 M84 38 L84 62" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 100 100" style="transform:rotate(${t.rot * 90}deg)">${inner}</svg>`;
  }

  function render(){
    if (!alive) return;
    const { solved } = tracePath();
    stage.innerHTML = `<div class="xstem-wrap">
      <div class="xstem-banner">Rotate track pieces around the trees from Start down to Tunnel! (${round + 1}/${rounds})</div>
      <div class="xtrain-stack">
        <div class="xtrain-cap is-start"><span class="xstem-chip" style="background:#dc2626;color:#fff;">Depot Start &darr;</span></div>
        <div class="xstem-grid" style="grid-template-columns:repeat(${n},1fr);">
          ${tiles.map((t, i) => t.k === "T"
            ? `<div class="xrail-tile is-tree" aria-hidden="true">${railSvg(t)}</div>`
            : `<button type="button" class="xrail-tile ${t.lit ? "lit" : ""} ${t.fixed ? "fixed" : ""}" data-tile="${i}" aria-label="${t.fixed ? "Start rail" : "Rotate track " + (i + 1)}">${railSvg(t)}</button>`).join("")}
        </div>
        <div class="xtrain-cap is-end"><span class="xstem-chip" style="background:${solved ? "#22c55e" : "#0f172a"};color:#fff;">&darr; Tunnel Exit</span></div>
      </div>
      ${solved ? `<button type="button" class="big-btn primary" data-go="1" style="background:#22c55e;box-shadow:0 6px 0 #15803d;">All Aboard! Launch Train!</button>` : `<span class="xstem-chip">Follow the golden lit rail to Tunnel Exit!</span>`}
    </div>`;

    $$("[data-tile]", stage).forEach(btn => btn.addEventListener("click", () => {
      if (!alive) return;
      const t = tiles[Number(btn.dataset.tile)];
      if (t.fixed) return;
      t.rot = (t.rot + 1) % 4;
      sfxPop(2);
      render();
    }));
    $("[data-go]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      round++; setDots(round, rounds);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4);
      sfxSleigh();
      if (round >= rounds){
        alive = false;
        feedback("Choo choo! North Pole Express connected every snowy rail!");
        gameTimeout(finish, 800);
        return;
      }
      loadRound(); render(); feedback("Track complete! Next bigger mountain route!");
    });
  }

  setDots(0, rounds);
  loadRound();
  render();
  feedback(big ? "Rotate curved and straight rails to link all 4 rows!" : "Follow the golden rail from Start and rotate each curve to the Exit!");
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 13: Toy Rocket Launch (Fuel Equations + Ignition) ---- */
function startXrocket(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.xrocketRounds[level()];
  const targets = big ? [14, 23, 28] : [8, 13];
  const cells = big ? [1, 2, 5, 10] : [1, 2, 5];
  let round = 0, fuel = 0, parts = [], alive = true, launched = false;

  function render(){
    if (!alive) return;
    const target = targets[round], pct = Math.min(100, Math.round((fuel / target) * 100));
    const exact = fuel === target, over = fuel > target;
    stage.innerHTML = `<div class="xstem-wrap">
      <div class="xstem-banner">Launch ${round + 1}/${rounds} &mdash; Target Fuel: <strong>${target}</strong> (Now: <strong style="color:${exact ? "#86efac" : over ? "#fca5a5" : "#fde047"}">${fuel}</strong>)</div>
      <div style="width:110px;height:96px;transition:transform .5s ease;${launched ? "transform:translateY(-80px) scale(1.1);" : ""}">${creature("rocket")}</div>
      <div class="xgauge-track"><div class="xgauge-fill" style="width:${pct}%"></div></div>
      <div class="xstem-queue">${parts.length ? `<span class="xstem-chip">${parts.join(" + ")} = ${fuel}</span>` : `<span class="xstem-chip">Tap fuel pods to reach ${target}!</span>`}</div>
      <div class="xstem-controls">
        ${cells.map(v => `<button type="button" class="xstem-btn" data-add="${v}" ${launched ? "disabled" : ""}>+${v} Fuel</button>`).join("")}
        <button type="button" class="xstem-btn" data-vent="1" ${launched || !parts.length ? "disabled" : ""}>Undo</button>
      </div>
      ${exact && !launched ? `<button type="button" class="big-btn primary" data-ignite="1" style="background:#ef4444;box-shadow:0 6px 0 #991b1b;">3-2-1 IGNITE!</button>` : ""}
    </div>`;

    $$("[data-add]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || launched) return;
      const v = Number(b.dataset.add);
      fuel += v; parts.push(v);
      if (fuel > target){ sfxGentle(); feedback(`Too much fuel (${fuel} > ${target})! Tap Undo to vent excess.`); }
      else { sfxPop(parts.length % 4); feedback(fuel === target ? "Exact fuel lock! Hit 3-2-1 IGNITE!" : `${target - fuel} more fuel needed!`); }
      render();
    }));
    $("[data-vent]", stage)?.addEventListener("click", () => {
      if (!alive || launched || !parts.length) return;
      fuel -= parts.pop(); sfxBloop(); render();
    });
    $("[data-ignite]", stage)?.addEventListener("click", () => {
      if (!alive || launched || fuel !== target) return;
      launched = true; sfxSleigh();
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .35);
      render();
      round++; setDots(round, rounds);
      if (round >= rounds){
        feedback("BLAST OFF! All boosters reached Santa's sleigh!");
        gameTimeout(() => { if (alive) finish(); }, 850);
      } else {
        feedback("Liftoff! Fuel next rocket stage!");
        gameTimeout(() => { fuel = 0; parts = []; launched = false; render(); }, 900);
      }
    });
  }

  setDots(0, rounds);
  render();
  feedback("Add fuel cells to match the exact rocket fuel number!");
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 14: Workshop Gear Machine (Gear Fit + Spin Direction) ---- */
function startXgears(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.xgearsRounds[level()];
  const catalog = [
    { key: "S", label: "Small 16T", fill: "#38bdf8", teeth: 10 },
    { key: "M", label: "Medium 24T", fill: "#f59e0b", teeth: 14 },
    { key: "L", label: "Large 32T", fill: "#ef4444", teeth: 18 },
  ];
  const plans = big
    ? [["S","M","L"], ["M","L"], ["L","S","M"]]
    : [["S"], ["M","S"]];
  let round = 0, placed = [], phase = "fit", alive = true;

  function loadRound(){ placed = plans[round].map(() => null); phase = "fit"; }

  function render(){
    if (!alive) return;
    const slots = plans[round];
    const totalGears = slots.length + 2; // Red Drive + N placed + Green Output
    const expectDir = (totalGears % 2 === 1) ? "cw" : "ccw";
    const allFit = placed.every(Boolean);

    stage.innerHTML = `<div class="xstem-wrap">
      <div class="xstem-banner">${phase === "fit" ? `Machine ${round + 1}/${rounds}: Fit the matching gear sizes!` : `Gear Train (${totalGears} meshed gears): Green Drive spins CLOCKWISE &circlearrowright;. Which way does the YELLOW End Gear spin?`}</div>
      <div class="xstem-controls" style="background:rgba(255,255,255,.12);padding:12px;border-radius:20px;border:3px solid rgba(255,255,255,.35);">
        <div style="width:68px;height:68px;">${xGearSvg("#22c55e", 14, "IN")}</div>
        ${slots.map((needKey, idx) => {
          const g = placed[idx] ? catalog.find(c => c.key === placed[idx]) : null;
          const needObj = catalog.find(c => c.key === needKey);
          return `<button type="button" class="xstem-btn" data-slot="${idx}" style="width:74px;height:74px;padding:6px;border-radius:50%;${g ? "" : `border-style:dashed;background:rgba(255,255,255,.16);color:#fff;`}" aria-label="Gear slot ${idx + 1}: needs ${needObj.label}">
            ${g ? xGearSvg(g.fill, g.teeth, g.key) : `<span>${needObj.key}</span>`}
          </button>`;
        }).join("")}
        <div style="width:68px;height:68px;">${xGearSvg("#facc15", 14, "OUT")}</div>
      </div>
      ${phase === "fit" && !allFit ? `<div class="xstem-controls">
        ${catalog.map(c => `<button type="button" class="xstem-btn" data-gear="${c.key}">${xGearSvg(c.fill, c.teeth, c.key)}<span>${c.label}</span></button>`).join("")}
      </div>` : `<div class="xstem-controls">
        <button type="button" class="xstem-btn" data-dirans="cw">&circlearrowright; Clockwise</button>
        <button type="button" class="xstem-btn" data-dirans="ccw">&circlearrowleft; Counter-Clockwise</button>
      </div>`}
    </div>`;

    $$("[data-gear]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || phase !== "fit") return;
      const nextIdx = placed.findIndex(x => !x);
      if (nextIdx < 0) return;
      const key = b.dataset.gear, need = slots[nextIdx];
      if (key !== need){
        xWiggle(b); sfxGentle();
        feedback(`Check the dashed peg letter (${need})! Pick the ${catalog.find(c => c.key === need).label} gear.`);
        return;
      }
      placed[nextIdx] = key; sfxPop(nextIdx + 1);
      if (placed.every(Boolean)){ phase = "spin"; feedback("Every gear meshes! Neighboring gears reverse spin direction!"); }
      render();
    }));

    $$("[data-dirans]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || phase !== "spin") return;
      if (b.dataset.dirans !== expectDir){
        xWiggle(b); sfxGentle();
        feedback(`Count alternating turns: Gear 1 CW → Gear 2 CCW... (${totalGears} gears!)`);
        return;
      }
      round++; setDots(round, rounds);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4);
      sfxSleigh();
      if (round >= rounds){
        alive = false;
        feedback("Whirring and spinning! Master toy machine engineer!");
        gameTimeout(finish, 800);
        return;
      }
      loadRound(); render(); feedback("Gear train spinning smoothly! Next machine!");
    }));
  }

  setDots(0, rounds);
  loadRound();
  render();
  feedback("Fit each toothed gear onto its matching peg!");
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 15: Build the Snow Bridge (Mass Balance + Span Sum) ---- */
function startXbridge(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.xbridgeRounds[level()];
  const cases = big
    ? [{ left: 9, gap: 12, fixed: 5 }, { left: 14, gap: 15, fixed: 6 }, { left: 18, gap: 11, fixed: 4 }]
    : [{ left: 7, gap: 9, fixed: 4 }, { left: 11, gap: 10, fixed: 3 }];
  const weights = big ? [1, 2, 5, 10] : [1, 2, 5];
  let round = 0, rightKg = 0, stack = [], step = "balance", alive = true;

  function render(){
    if (!alive) return;
    const c = cases[round];
    const diff = rightKg - c.left;
    const tilt = Math.max(-16, Math.min(16, diff * 2.5));
    const balanced = diff === 0;
    const spanNeed = c.gap - c.fixed;
    const spanOpts = shuffle([spanNeed, spanNeed + 2, Math.max(1, spanNeed - 2)]);

    stage.innerHTML = `<div class="xstem-wrap">
      <div class="xstem-banner">${step === "balance" ? `Balance Scale (${round + 1}/${rounds}): Match Left (${c.left} kg) and Right (${rightKg} kg)!` : `Finish the ${c.gap}m Snow Bridge! Left span is ${c.fixed}m &mdash; pick the missing beam!`}</div>
      ${step === "balance" ? `
        <div class="xbeam-stage">
          <div class="xbeam-bar" style="transform:rotate(${tilt}deg);">
            <div class="xbeam-pan">${c.left} kg</div>
            <div class="xbeam-pan" style="background:${balanced ? "#bbf7d0" : "#fff"}">${rightKg} kg</div>
          </div>
          <div class="xbeam-base"></div>
        </div>
        <div class="xstem-controls">
          ${weights.map(w => `<button type="button" class="xstem-btn" data-wt="${w}">+${w} kg</button>`).join("")}
          <button type="button" class="xstem-btn" data-wtreset="1">Clear</button>
        </div>
      ` : `
        <div style="width:120px;height:90px;">${creature("snowtruck")}</div>
        <div class="xstem-banner" style="background:#0f172a;">[ ${c.fixed}m ] + [ ?m ] = ${c.gap}m</div>
        <div class="xstem-controls">
          ${spanOpts.map(m => `<button type="button" class="xstem-btn" data-span="${m}">${m}m Beam</button>`).join("")}
        </div>
      `}
    </div>`;

    $$("[data-wt]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || step !== "balance") return;
      const w = Number(b.dataset.wt);
      rightKg += w; stack.push(w);
      if (rightKg === c.left){
        sfxGood(); step = "span";
        feedback(`Scale balanced at ${rightKg} kg! Now fit the missing bridge beam!`);
      } else if (rightKg > c.left){
        sfxGentle(); feedback(`${rightKg} kg is too heavy for ${c.left} kg! Tap Clear to rebalance.`);
      } else {
        sfxPop(2);
      }
      render();
    }));
    $("[data-wtreset]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      rightKg = 0; stack = []; sfxBloop(); render();
    });
    $$("[data-span]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || step !== "span") return;
      const m = Number(b.dataset.span);
      if (m !== spanNeed){
        xWiggle(b); sfxGentle();
        feedback(`Not quite! ${c.fixed} + ${m} = ${c.fixed + m}m (need ${c.gap}m).`);
        return;
      }
      round++; setDots(round, rounds);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4);
      sfxSleigh();
      if (round >= rounds){
        alive = false;
        feedback("Vroom vroom! Every snowy bridge held strong for the Snow Plough Truck!");
        gameTimeout(finish, 800);
        return;
      }
      rightKg = 0; stack = []; step = "balance"; render();
      feedback("Truck crossed safely! Next mountain canyon!");
    }));
  }

  setDots(0, rounds);
  render();
  feedback("Add weight crates until the seesaw sits flat at 0°!");
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 16: Santa's Power Grid (Boolean Logic Switches) ---- */
function startXcircuit(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.xcircuitRounds[level()];
  const boards = big ? [
    { rule: "Lamp = A AND B (Keep Safe C OFF!)", check: s => s.A && s.B && !s.C, labels: ["Switch A","Switch B","Safety C"] },
    { rule: "Light A OR B, AND turn Switch C ON!", check: s => (s.A || s.B) && s.C && !(s.A && s.B), labels: ["Switch A","Switch B","Switch C"] },
    { rule: "Power Rule: A ON, B OFF, and C ON!", check: s => s.A && !s.B && s.C, labels: ["Switch A","Switch B","Switch C"] },
  ] : [
    { rule: "Series Grid: Turn Switch A AND Switch B ON (Keep C OFF)!", check: s => s.A && s.B && !s.C, labels: ["Switch A","Switch B","Overload C"] },
    { rule: "Beacon Grid: Switch B ON, Switch C ON, Switch A OFF!", check: s => !s.A && s.B && s.C, labels: ["Switch A","Switch B","Switch C"] },
  ];
  let round = 0, sw = { A: false, B: false, C: false }, alive = true;

  function render(){
    if (!alive) return;
    const b = boards[round];
    const lit = b.check(sw);
    stage.innerHTML = `<div class="xstem-wrap">
      <div class="xstem-banner">Board ${round + 1}/${rounds}: ${b.rule}</div>
      <div class="xcircuit-board">
        <div class="xcircuit-row">
          <div style="width:58px;height:52px;">${creature("battery")}</div>
          <div class="xcircuit-wire ${sw.A ? "on" : ""}"></div>
          <div class="xcircuit-wire ${sw.B ? "on" : ""}"></div>
          <div class="xcircuit-wire ${lit ? "on" : ""}"></div>
          <span class="xstem-chip" style="background:${lit ? "#22c55e" : "#334155"};color:#fff;font-size:1rem;">${lit ? "GRID LIVE!" : "LIGHTS OFF"}</span>
        </div>
        <div class="xstem-controls">
          ${[["A", b.labels[0]], ["B", b.labels[1]], ["C", b.labels[2]]].map(([k, lbl]) => `
            <button type="button" class="xstem-btn ${sw[k] ? "is-active" : ""}" data-sw="${k}">${lbl}: ${sw[k] ? "ON" : "OFF"}</button>
          `).join("")}
        </div>
      </div>
    </div>`;

    $$("[data-sw]", stage).forEach(btn => btn.addEventListener("click", () => {
      if (!alive) return;
      const k = btn.dataset.sw;
      sw[k] = !sw[k];
      sfxPop(sw[k] ? 3 : 0);
      if (boards[round].check(sw)){
        render();
        round++; setDots(round, rounds);
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .4);
        sfxSleigh();
        if (round >= rounds){
          alive = false;
          feedback("Circuit complete! Workshop beacons glowing across the North Pole!");
          gameTimeout(finish, 800);
          return;
        }
        sw = { A: false, B: false, C: false };
        feedback("Power online! Moving to next circuit board!");
        gameTimeout(render, 800);
        return;
      }
      render();
    }));
  }

  setDots(0, rounds);
  render();
  feedback("Flip circuit switches to match the electrical logic rule!");
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 17: Magnetic Crane Sort (Magnetism Physics) ---- */
function startXmagnet(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.xmagnetRounds[level()];
  const catalog = [
    { name: "Steel Gear", mag: true, icon: () => xGearSvg("#94a3b8", 12, "Fe") },
    { name: "Iron Bolt", mag: true, icon: () => svgWrap(`<rect x="22" y="20" width="56" height="18" rx="5" fill="#94a3b8" stroke="${INK}" stroke-width="4"/><rect x="38" y="38" width="24" height="44" rx="4" fill="#cbd5e1" stroke="${INK}" stroke-width="4"/>`, "0 0 100 100") },
    { name: "Metal Wrench", mag: true, icon: () => svgWrap(`<path d="M36 22 C24 30 24 44 36 52 L60 76 L74 62 L50 38 C56 26 48 16 36 22Z" fill="#64748b" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`, "0 0 100 100") },
    { name: "Tin Train", mag: true, icon: () => creature("train") },
    { name: "Wooden Duck", mag: false, icon: () => svgWrap(`<ellipse cx="52" cy="64" rx="28" ry="18" fill="#d97706" stroke="${INK}" stroke-width="4.5"/><circle cx="64" cy="36" r="14" fill="#f59e0b" stroke="${INK}" stroke-width="4.5"/><polygon points="78,34 92,38 78,44" fill="#ef4444" stroke="${INK}" stroke-width="3"/>`, "0 0 100 100") },
    { name: "Rubber Ball", mag: false, icon: () => svgWrap(`<circle cx="50" cy="50" r="30" fill="#ec4899" stroke="${INK}" stroke-width="5"/><path d="M24 44 Q50 58 76 44" fill="none" stroke="#fff" stroke-width="5"/>`, "0 0 100 100") },
    { name: "Glass Ornament", mag: false, icon: () => xOrnamentSvg("ball", "#38bdf8") },
    { name: "Copper Pipe", mag: false, icon: () => svgWrap(`<rect x="20" y="38" width="60" height="24" rx="8" fill="#ea580c" stroke="${INK}" stroke-width="4.5"/>`, "0 0 100 100") },
  ];
  let round = 0, items = [], picked = new Set(), cranePos = 50, alive = true;

  function loadRound(){
    picked = new Set();
    const mags = shuffle(catalog.filter(x => x.mag)).slice(0, big ? 4 : 3);
    const nonMags = shuffle(catalog.filter(x => !x.mag)).slice(0, big ? 4 : 3);
    items = shuffle([...mags, ...nonMags]).map((it, idx) => ({ ...it, idx }));
  }

  function render(){
    if (!alive) return;
    const totalMag = items.filter(x => x.mag).length;
    stage.innerHTML = `<div class="xstem-wrap">
      <div class="xstem-banner">Magnet Lab (${round + 1}/${rounds}): Pick up ONLY magnetic iron/steel parts (${picked.size}/${totalMag})!</div>
      <div style="position:relative;width:min(420px,100%);height:76px;border-bottom:4px dashed rgba(255,255,255,.45);">
        <div style="position:absolute;top:4px;left:${cranePos}%;transform:translateX(-50%);width:68px;height:68px;transition:left .25s ease;">${creature("magnet")}</div>
      </div>
      <div class="xstem-controls">
        ${items.map(it => `<button type="button" class="xstem-btn ${picked.has(it.idx) ? "is-done" : ""}" data-mag="${it.idx}" ${picked.has(it.idx) ? "disabled" : ""} style="flex-direction:column;min-width:94px;min-height:92px;">
          ${it.icon()}<span>${it.name}</span>
        </button>`).join("")}
      </div>
    </div>`;

    $$("[data-mag]", stage).forEach(btn => btn.addEventListener("click", () => {
      if (!alive) return;
      const idx = Number(btn.dataset.mag), it = items.find(x => x.idx === idx);
      cranePos = 15 + (items.indexOf(it) / Math.max(1, items.length - 1)) * 70;
      if (!it.mag){
        xWiggle(btn); sfxGentle();
        feedback(`${it.name} is NOT magnetic! Magnets attract iron & steel.`);
        return;
      }
      picked.add(idx); sfxPop(picked.size);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width * (cranePos / 100), r.height * .45);
      if (picked.size >= items.filter(x => x.mag).length){
        render();
        round++; setDots(round, rounds);
        sfxSleigh();
        if (round >= rounds){
          alive = false;
          feedback("Magnetic snap! Every steel tool lifted cleanly!");
          gameTimeout(finish, 800);
          return;
        }
        loadRound();
        feedback("Bin sorted! Next conveyor batch incoming!");
        gameTimeout(render, 850);
        return;
      }
      feedback(`Snapped! ${it.name} pulled up by the magnet!`);
      render();
    }));
  }

  setDots(0, rounds);
  loadRound();
  render();
  feedback("Aim the magnet! Tap only steel & iron parts!");
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 18: North Pole Weather Radar (Grid Coordinates & Vectors) ---- */
function startXradar(stage, { finish }){
  const big = level() === "big";
  const n = big ? 5 : 4;
  const cols = big ? ["A","B","C","D","E"] : ["A","B","C","D"];
  const rounds = TUNING.xradarRounds[level()];
  let round = 0, alive = true, targetCol = 0, targetRow = 0, clueText = "";

  function loadRound(){
    if (!big){
      targetCol = randInt(0, n - 1); targetRow = randInt(0, n - 1);
      clueText = `Ping Gift Pod at coordinate ${cols[targetCol]}${targetRow + 1}!`;
    } else {
      const sc = randInt(1, 2), sr = randInt(1, 2);
      const dc = pick([-1, 1, 2]), dr = pick([-1, 1, 2]);
      targetCol = sc + dc; targetRow = sr + dr;
      const hStr = dc > 0 ? `${dc} East (Right)` : `${Math.abs(dc)} West (Left)`;
      const vStr = dr > 0 ? `${dr} South (Down)` : `${Math.abs(dr)} North (Up)`;
      clueText = `Start from ${cols[sc]}${sr + 1} → go ${hStr} and ${vStr}!`;
    }
  }

  function render(){
    if (!alive) return;
    let html = `<div class="xradar-hdr"></div>` + cols.map(c => `<div class="xradar-hdr">${c}</div>`).join("");
    for (let r = 0; r < n; r++){
      html += `<div class="xradar-hdr">${r + 1}</div>`;
      for (let c = 0; c < n; c++){
        html += `<button type="button" class="xradar-cell" data-rc="${c},${r}">${cols[c]}${r + 1}</button>`;
      }
    }
    stage.innerHTML = `<div class="xstem-wrap">
      <div class="xstem-banner">Radar Ping ${round + 1}/${rounds}: <strong>${clueText}</strong></div>
      <div class="xradar-grid" style="grid-template-columns:repeat(${n + 1},1fr);">${html}</div>
    </div>`;

    $$("[data-rc]", stage).forEach(btn => btn.addEventListener("click", () => {
      if (!alive) return;
      const [c, rIdx] = btn.dataset.rc.split(",").map(Number);
      if (c !== targetCol || rIdx !== targetRow){
        xWiggle(btn); sfxGentle();
        feedback(`Radar miss at ${cols[c]}${rIdx + 1}! Check column ${cols[targetCol]} and row ${targetRow + 1}.`);
        return;
      }
      btn.classList.add("found");
      btn.innerHTML = creature("giftbox");
      round++; setDots(round, rounds);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .45);
      sfxSleigh();
      if (round >= rounds){
        alive = false;
        feedback("Radar lock complete! Every gift pod beamed aboard!");
        gameTimeout(finish, 800);
        return;
      }
      loadRound();
      feedback("Pod locked! Next radar coordinate incoming!");
      gameTimeout(render, 850);
    }));
  }

  setDots(0, rounds);
  loadRound();
  render();
  feedback("Find the matching column letter + row number on the green radar!");
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 19: Dino Fossil Excavator (Number Logic Chisel & Assembly) ---- */
function startXdino(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.xdinoRounds[level()];
  const quizzes = big ? [
    { prompt: "Crack all MULTIPLES OF 3 (3, 6, 9, 12)!", nums: [3, 4, 6, 8, 9, 11, 12, 14], check: v => v % 3 === 0 },
    { prompt: "Crack all ODD numbers bigger than 5!", nums: [2, 3, 7, 8, 9, 10, 11, 12], check: v => v % 2 === 1 && v > 5 },
    { prompt: "Crack numbers that equal 15 - 5 or 4 + 8!", nums: [5, 7, 10, 11, 12, 14, 15, 16], check: v => v === 10 || v === 12 },
  ] : [
    { prompt: "Crack all EVEN numbers (2, 4, 6, 8)!", nums: [2, 3, 4, 5, 6, 7], check: v => v % 2 === 0 },
    { prompt: "Crack all numbers BIGGER than 6!", nums: [3, 5, 7, 8, 9, 4], check: v => v > 6 },
  ];
  let round = 0, cracked = new Set(), building = false, alive = true;

  function render(){
    if (!alive) return;
    if (building){
      stage.innerHTML = `<div class="xstem-wrap">
        <div class="xstem-banner">All fossil bones rescued! Tap to assemble Turbo T-Rex!</div>
        <div style="width:170px;height:140px;">${creature("dino")}</div>
        <button type="button" class="big-btn primary" data-builddino="1" style="background:#16a34a;box-shadow:0 6px 0 #14532d;">ROAR! Assemble Turbo T-Rex!</button>
      </div>`;
      $("[data-builddino]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        alive = false; setDots(rounds + 1, rounds + 1);
        sfxSleigh();
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .4);
        feedback("ROAR! Turbo T-Rex stands tall for Christmas!");
        gameTimeout(finish, 800);
      });
      return;
    }
    const q = quizzes[round];
    const totalGood = q.nums.filter(q.check).length;
    stage.innerHTML = `<div class="xstem-wrap">
      <div class="xstem-banner">Excavation ${round + 1}/${rounds}: <strong>${q.prompt}</strong> (${cracked.size}/${totalGood})</div>
      <div class="xstem-controls">
        ${q.nums.map((v, i) => `<button type="button" class="xstem-btn ${cracked.has(i) ? "is-active" : ""}" data-ice="${i}" ${cracked.has(i) ? "disabled" : ""} style="min-width:74px;min-height:74px;font-size:1.35rem;background:${cracked.has(i) ? "#fde047" : "#e0f2fe"};">
          ${cracked.has(i) ? "🦴" : v}
        </button>`).join("")}
      </div>
    </div>`;

    $$("[data-ice]", stage).forEach(btn => btn.addEventListener("click", () => {
      if (!alive) return;
      const idx = Number(btn.dataset.ice), val = q.nums[idx];
      if (!q.check(val)){
        xWiggle(btn); sfxGentle();
        feedback(`Check ${val} against the clue: ${q.prompt}`);
        return;
      }
      cracked.add(idx); sfxPop(cracked.size);
      if (cracked.size >= totalGood){
        round++; setDots(round, rounds + 1);
        sfxGood();
        if (round >= rounds) building = true;
        cracked = new Set();
        gameTimeout(render, 700);
        return;
      }
      render();
    }));
  }

  setDots(0, rounds + 1);
  render();
  feedback("Use number logic to crack the right ice blocks for dino bones!");
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 20: Gup A-Z Hangar (Alphabet Sequencing & Specs Match) ---- */
function startXgupa(stage, { finish }){
  const big = level() === "big";
  const fleet = [
    { let: "A", gup: "Gup-A", art: "gupa", job: "Captain Barnacles' all-purpose Anglerfish Sub" },
    { let: "B", gup: "Gup-B", art: "gupb", job: "Kwazii's super-fast Tiger Shark speedster!" },
    { let: "C", gup: "Gup-C", art: "gups", job: "Heavy Whale Icebreaker tug with strong tow crane!" },
    { let: "D", gup: "Gup-D", art: "gupx", job: "Crab-claw drill excavator for digging rock tunnels!" },
    { let: "E", gup: "Gup-E", art: "gupa", job: "Peso's Guppy medic ambulance for injured friends!" },
    { let: "H", gup: "Gup-H", art: "gupb", job: "Dragonfly sky helicopter that flies over clouds!" },
    { let: "S", gup: "Gup-S", art: "gups", job: "Narwhal Polar Crawler with snow-skis and ice drill!" },
    { let: "X", gup: "Gup-X", art: "gupx", job: "Heavy Horseshoe Crab tank & rescue glider!" },
    { let: "Z", gup: "Gup-Z", art: "gupz", job: "5-Unit Combiner Mega Gup for extreme rescues!" },
  ];
  const launchSet = big ? fleet.slice(0, 8) : fleet.slice(0, 6);
  const specTasks = big
    ? [{ clue: "Break thick Arctic icebergs!", ans: "C" }, { clue: "Fly high above snowy treetops!", ans: "H" }, { clue: "Dig through an icy cave tunnel!", ans: "D" }, { clue: "Race fast like a Tiger Shark!", ans: "B" }]
    : [{ clue: "Race fast like a Tiger Shark!", ans: "B" }, { clue: "Rescue hurt penguins as Medic!", ans: "E" }, { clue: "Split into Polar Snow-Skis!", ans: "S" }];
  let phase = "alpha", alphaIdx = 0, specIdx = 0, scrambled = shuffle([...launchSet]), alive = true;
  const totalDots = launchSet.length + specTasks.length;

  function render(){
    if (!alive) return;
    if (phase === "alpha"){
      const nextNeed = launchSet[alphaIdx];
      stage.innerHTML = `<div class="xstem-wrap">
        <div class="xstem-banner">Part 1: Launch A–Z Gups in alphabetical order! Next up: <strong>${alphaIdx === 0 ? "First Letter!" : `After ${launchSet[alphaIdx - 1].gup}`}</strong> (${alphaIdx}/${launchSet.length})</div>
        <div class="xstem-controls">
          ${scrambled.map((g, i) => {
            const done = launchSet.findIndex(x => x.let === g.let) < alphaIdx;
            return `<button type="button" class="xstem-btn ${done ? "is-done" : ""}" data-alpha="${g.let}" ${done ? "disabled" : ""} style="min-width:106px;min-height:84px;flex-direction:column;">
              <span style="font-size:1.3rem;color:#dc2626;">${g.let}</span>
              <span>${g.gup}</span>
            </button>`;
          }).join("")}
        </div>
      </div>`;
      $$("[data-alpha]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        if (b.dataset.alpha !== nextNeed.let){
          xWiggle(b); sfxGentle();
          feedback(`Alphabet order A → Z! We need letter "${nextNeed.let}" (${nextNeed.gup}) next.`);
          return;
        }
        alphaIdx++; setDots(alphaIdx, totalDots);
        sfxPop(alphaIdx % 5);
        if (alphaIdx >= launchSet.length){
          phase = "spec"; sfxGood();
          feedback("A–Z Hangar launched! Now match each rescue mission to its Gup!");
        }
        render();
      }));
    } else {
      const task = specTasks[specIdx];
      const choices = shuffle([fleet.find(x => x.let === task.ans), ...shuffle(fleet.filter(x => x.let !== task.ans)).slice(0, 2)]);
      stage.innerHTML = `<div class="xstem-wrap">
        <div class="xstem-banner">Part 2 (${specIdx + 1}/${specTasks.length}): <strong>${task.clue}</strong></div>
        <div class="xstem-controls">
          ${choices.map(g => `<button type="button" class="xstem-btn" data-spec="${g.let}" style="min-width:136px;min-height:110px;flex-direction:column;padding:10px;">
            <div style="width:70px;height:56px;">${creature(g.art)}</div>
            <span>${g.gup}</span>
          </button>`).join("")}
        </div>
      </div>`;
      $$("[data-spec]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        if (b.dataset.spec !== task.ans){
          xWiggle(b); sfxGentle();
          feedback(`Think about Gup engineering! Look closely at which Gup fits: ${task.clue}`);
          return;
        }
        specIdx++; setDots(launchSet.length + specIdx, totalDots);
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .45);
        sfxSleigh();
        if (specIdx >= specTasks.length){
          alive = false;
          feedback("A to Z Fleet ready for action! Every Gup launched cleanly!");
          gameTimeout(finish, 800);
          return;
        }
        render();
      }));
    }
  }

  setDots(0, totalDots);
  render();
  feedback("Launch Gups in alphabetical order A to Z!");
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 21: Turbo Gup-B & Alpha Pod (3-Lane High-Speed Race) ---- */
function startXgupb(stage, { finish }){
  const big = level() === "big";
  const need = TUNING.xgupbNeed[level()];
  const speed = big ? 160 : 120;
  let lane = 1, caught = 0, alive = true, raf = 0, lastTs = 0, spawnMs = 0, objs = [];
  setDots(0, need);

  stage.innerHTML = `<div class="xstem-wrap">
    <div class="xstem-banner" id="xgupbHud">Grab <strong>${need} Alpha Energy Pods</strong> (&alpha;) &amp; dodge Ice Boulders!</div>
    <div class="xlane-field" id="xgupbField">
      <div class="xlane-track" data-lane="0"></div>
      <div class="xlane-track" data-lane="1"></div>
      <div class="xlane-track" data-lane="2"></div>
      <div class="xlane-player" id="xgupbHero">${creature("gupb")}</div>
    </div>
    <div class="xstem-controls">
      <button type="button" class="xstem-btn" data-steer="-1">&uarr; Lane Up</button>
      <button type="button" class="xstem-btn" data-steer="1">&darr; Lane Down</button>
    </div>
  </div>`;

  const field = $("#xgupbField", stage), hero = $("#xgupbHero", stage);
  function positionHero(){ hero.style.top = `${lane * 33.33 + 6}%`; }
  positionHero();

  $$("[data-lane]", field).forEach(el => el.addEventListener("click", () => {
    if (!alive) return;
    lane = Number(el.dataset.lane); positionHero(); sfxPop(lane);
  }));
  $$("[data-steer]", stage).forEach(b => b.addEventListener("click", () => {
    if (!alive) return;
    lane = Math.max(0, Math.min(2, lane + Number(b.dataset.steer)));
    positionHero(); sfxPop(lane);
  }));

  function spawnWave(){
    const podLane = randInt(0, 2);
    const rockLane = (podLane + randInt(1, 2)) % 3;
    const fw = field.clientWidth || 360;
    [{ lane: podLane, kind: "pod" }, { lane: rockLane, kind: "rock" }].forEach(spec => {
      const el = document.createElement("div");
      el.className = "xlane-item";
      el.innerHTML = spec.kind === "pod"
        ? svgWrap(`<circle cx="50" cy="50" r="34" fill="#fde047" stroke="${INK}" stroke-width="5"/><text x="50" y="61" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#0369a1">&alpha;</text>`, "0 0 100 100")
        : svgWrap(`<polygon points="50,12 86,44 74,88 26,88 14,44" fill="#38bdf8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`, "0 0 100 100");
      field.appendChild(el);
      objs.push({ el, x: fw + 30, lane: spec.lane, kind: spec.kind });
    });
  }
  spawnWave();

  function loop(ts){
    if (!alive) return;
    const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
    lastTs = ts;
    spawnMs += dt * 1000;
    if (spawnMs > (big ? 1250 : 1650)){ spawnMs = 0; spawnWave(); }
    const fh = field.clientHeight || 280;
    for (let i = objs.length - 1; i >= 0; i--){
      const o = objs[i];
      o.x -= speed * dt;
      o.el.style.left = `${o.x}px`;
      o.el.style.top = `${o.lane * (fh / 3) + fh / 6}px`;
      if (o.lane === lane && o.x > 20 && o.x < 118){
        o.el.remove(); objs.splice(i, 1);
        if (o.kind === "pod"){
          caught++; setDots(caught, need); sfxSleigh();
          burst(field, 72, lane * (fh / 3) + fh / 6);
          feedback(caught < need ? `Alpha Pod ${caught}/${need}! Keep boosting!` : "100% Alpha Charge! Turbo Gup-B wins!");
          if (caught >= need){ alive = false; gameTimeout(finish, 750); return; }
        } else {
          sfxGentle();
          feedback("Bumped ice crystal! Switch lanes to catch golden Alpha Pods!");
        }
      } else if (o.x < -40){
        o.el.remove(); objs.splice(i, 1);
      }
    }
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); });
}

/* ---- Xmas 22: Gup-S Arctic Split (Vehicle Modes + Thermal Calibrator) ---- */
function startXgups(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.xgupsRounds[level()];
  const scenarios = [
    { terrain: "Open Polar Ocean Water — Dive deep underwater!", needMode: "sub", targetTemp: 24, tol: big ? 1 : 2 },
    { terrain: "Deep Mountain Powder Snow — Glide across snow!", needMode: "ski", targetTemp: 28, tol: big ? 1 : 2 },
    { terrain: "Solid Thick Glacier Wall — Break & melt ice!", needMode: "drill", targetTemp: 36, tol: big ? 1 : 2 },
    { terrain: "Freezing Sea Under Icebergs — Cruise underwater!", needMode: "sub", targetTemp: 32, tol: big ? 1 : 2 },
  ];
  const modes = [
    { key: "sub", label: "Sub Shuttle" },
    { key: "ski", label: "Polar Sled Skis" },
    { key: "drill", label: "Ice Drill" },
  ];
  let round = 0, mode = "", temp = 10, alertMsg = "", alive = true;

  function render(){
    if (!alive) return;
    const sc = scenarios[round];
    const lo = sc.targetTemp - sc.tol, hi = sc.targetTemp + sc.tol;
    const inZone = temp >= lo && temp <= hi;
    const modeOk = mode === sc.needMode;
    stage.innerHTML = `<div class="xstem-wrap">
      <div class="xstem-banner">Stage ${round + 1}/${rounds}: <strong>${sc.terrain}</strong></div>
      <div style="width:82px;height:62px;">${creature("gups")}</div>
      <div class="xstem-controls">
        ${modes.map(m => `<button type="button" class="xstem-btn ${mode === m.key ? "is-active" : ""}" data-gmode="${m.key}">${m.label}</button>`).join("")}
      </div>
      <div class="xstem-banner" style="background:${inZone ? "#15803d" : "#1e293b"};">
        Thermal Dial: <strong>${temp}&deg;C</strong> (Green Zone: ${lo}&ndash;${hi}&deg;C)
      </div>
      <div class="xtemp-track">
        <div class="xtemp-zone" style="left:${(lo / 50) * 100}%;width:${((hi - lo) / 50) * 100}%;"></div>
        <div class="xtemp-marker" style="left:${(temp / 50) * 100}%;"></div>
      </div>
      <div class="xstem-controls">
        ${[-10, -5, -1, 1, 5, 10].map(d => `<button type="button" class="xstem-btn" data-dtemp="${d}">${d > 0 ? "+" + d : d}&deg;</button>`).join("")}
      </div>
      ${alertMsg ? `<div class="xstem-chip" style="background:#fef08a;color:#7f1d1d;">${alertMsg}</div>` : ""}
      <button type="button" class="big-btn primary" data-launch="1" style="background:${modeOk && inZone ? "#22c55e" : "#dc2626"};box-shadow:0 6px 0 ${modeOk && inZone ? "#15803d" : "#991b1b"};min-height:54px;">Launch Gup-S!</button>
    </div>`;

    $$("[data-gmode]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      mode = b.dataset.gmode; alertMsg = ""; sfxPop(1); render();
    }));
    $$("[data-dtemp]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      temp = Math.max(0, Math.min(50, temp + Number(b.dataset.dtemp)));
      alertMsg = ""; sfxPop(2); render();
    }));
    $("[data-launch]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      if (!modeOk){
        sfxGentle();
        const needLbl = modes.find(m => m.key === sc.needMode).label;
        alertMsg = `Pick "${needLbl}" for this terrain!`;
        feedback(alertMsg);
        render();
        return;
      }
      if (!inZone){
        sfxGentle();
        alertMsg = `Move Thermal Dial (${temp}°C) into the green ${lo}–${hi}°C zone!`;
        feedback(alertMsg);
        render();
        return;
      }
      alertMsg = "";
      round++; setDots(round, rounds);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4);
      sfxSleigh();
      if (round >= rounds){
        alive = false;
        feedback("Polar Gup-S conquered ocean, snow ridge, and ice wall!");
        gameTimeout(finish, 800);
        return;
      }
      mode = ""; temp = 12; render();
      feedback("Stage cleared! Match the next mode & green zone!");
    });
  }

  setDots(0, rounds);
  render();
  feedback("Pick the matching Gup-S split mode and warm the dial into the green zone!");
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 23: Terra-Gup Mountain Rescue (Dispatch + Jump Physics) ---- */
function startXterragup(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.xterragupRounds[level()];
  const missions = [
    { clue: "Heavy Fallen Pine Logs blocking Polar Road!", unit: "TG-1", angle: 45, boost: 2 },
    { clue: "Vertical 70° Ice Cliff Rescue!", unit: "TG-2", angle: 70, boost: 3 },
    { clue: "Wide Open Snowy Valley Jump!", unit: "TG-3", angle: 25, boost: 2 },
  ];
  const units = [
    { key: "TG-1", desc: "TG-1 Heavy Forest Crawler" },
    { key: "TG-2", desc: "TG-2 Cliff Grapple" },
    { key: "TG-3", desc: "TG-3 Rapid Snow Scout" },
  ];
  let round = 0, pickUnit = "TG-1", angle = 25, boost = 1, alive = true;

  function render(){
    if (!alive) return;
    const m = missions[round];
    const ready = pickUnit === m.unit && angle === m.angle && boost === m.boost;
    stage.innerHTML = `<div class="xstem-wrap">
      <div class="xstem-banner">Above &amp; Beyond (${round + 1}/${rounds}): <strong>${m.clue}</strong></div>
      <div style="width:128px;height:96px;">${creature("terragup")}</div>
      <div class="xstem-controls">
        ${units.map(u => `<button type="button" class="xstem-btn ${pickUnit === u.key ? "is-active" : ""}" data-tg="${u.key}">${u.desc}</button>`).join("")}
      </div>
      <div class="xstem-banner" style="background:rgba(15,23,42,.75);">Target Jump: <strong>${m.angle}&deg; Ramp</strong> &middot; <strong>${m.boost}x Boost</strong></div>
      <div class="xstem-controls">
        ${[25, 45, 70].map(a => `<button type="button" class="xstem-btn ${angle === a ? "is-active" : ""}" data-ang="${a}">${a}&deg;</button>`).join("")}
        ${[1, 2, 3].map(p => `<button type="button" class="xstem-btn ${boost === p ? "is-active" : ""}" data-bst="${p}">${p}x Boost</button>`).join("")}
      </div>
      <button type="button" class="big-btn primary" data-jump="1" style="background:${ready ? "#22c55e" : "#ea580c"};box-shadow:0 6px 0 #9a3412;min-height:56px;">LAUNCH TERRA-GUP!</button>
    </div>`;

    $$("[data-tg]", stage).forEach(b => b.addEventListener("click", () => { pickUnit = b.dataset.tg; sfxPop(1); render(); }));
    $$("[data-ang]", stage).forEach(b => b.addEventListener("click", () => { angle = Number(b.dataset.ang); sfxPop(2); render(); }));
    $$("[data-bst]", stage).forEach(b => b.addEventListener("click", () => { boost = Number(b.dataset.bst); sfxPop(3); render(); }));
    $("[data-jump]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      if (pickUnit !== m.unit){ sfxGentle(); feedback(`Choose ${m.unit} for: ${m.clue}`); return; }
      if (angle !== m.angle || boost !== m.boost){
        sfxGentle();
        feedback(`Match Target Trajectory: ${m.angle}° Ramp & ${m.boost}x Boost!`);
        return;
      }
      round++; setDots(round, rounds);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4);
      sfxSleigh();
      if (round >= rounds){
        alive = false;
        feedback("Above & Beyond success! Terra-Gups rescued Santa's mountain trail!");
        gameTimeout(finish, 800);
        return;
      }
      pickUnit = "TG-1"; angle = 25; boost = 1; render();
      feedback("Clean landing! Prepare next Terra-Gup dispatch!");
    });
  }

  setDots(0, rounds);
  render();
  feedback("Pick the right Terra-Gup unit and dial in the mountain jump angle!");
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 24: Alpha & Beta Bay Overdrive (Module Parity + Dual Sequence) ---- */
function startXgupx(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.xgupxRounds[level()];
  const modules = [
    { name: "Wing A-24", bay: "alpha", hint: "EVEN number 24 -> Alpha Bay (α)" },
    { name: "Tread B-17", bay: "beta", hint: "ODD number 17 -> Beta Bay (β)" },
    { name: "Ski A-42", bay: "alpha", hint: "EVEN number 42 -> Alpha Bay (α)" },
    { name: "Core B-35", bay: "beta", hint: "ODD number 35 -> Beta Bay (β)" },
    { name: "Sonar A-68", bay: "alpha", hint: "EVEN number 68 -> Alpha Bay (α)" },
    { name: "Armor B-91", bay: "beta", hint: "ODD number 91 -> Beta Bay (β)" },
  ];
  let round = 0, step = "bay", modIdx = 0, syncSeq = [], syncPos = 0, alive = true;
  const modsPerRound = big ? 4 : 3;

  function makeSync(){
    const len = big ? 5 : 4;
    const pool = ["α", "β", "γ"];
    syncSeq = Array.from({ length: len }, () => pick(pool));
    syncPos = 0;
  }

  function render(){
    if (!alive) return;
    if (step === "bay"){
      const cur = modules[(round * 2 + modIdx) % modules.length];
      stage.innerHTML = `<div class="xstem-wrap">
        <div class="xstem-banner">Bay ${round + 1}/${rounds}: Even Codes &rarr; <strong>Alpha (&alpha;)</strong> &middot; Odd Codes &rarr; <strong>Beta (&beta;)</strong></div>
        <div style="width:128px;height:96px;">${creature("gupx")}</div>
        <div class="xstem-banner" style="background:#fff;color:#07304d;font-size:1.25rem;width:auto;padding:12px 24px;">Module: <strong>${cur.name}</strong></div>
        <div class="xstem-controls">
          <button type="button" class="xstem-btn" data-bay="alpha" style="background:#dbeafe;">Alpha Bay (&alpha;)</button>
          <button type="button" class="xstem-btn" data-bay="beta" style="background:#fee2e2;">Beta Bay (&beta;)</button>
        </div>
      </div>`;
      $$("[data-bay]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        if (b.dataset.bay !== cur.bay){
          xWiggle(b); sfxGentle();
          feedback(`Check number parity! ${cur.hint}.`);
          return;
        }
        modIdx++; sfxPop(modIdx);
        if (modIdx >= modsPerRound){
          step = "sync"; modIdx = 0; makeSync();
          feedback("Modules docked! Now tap the Alpha/Beta/Gamma thruster launch code!");
        }
        render();
      }));
    } else {
      stage.innerHTML = `<div class="xstem-wrap">
        <div class="xstem-banner">Tap Dual-Bay Launch Code (${syncPos}/${syncSeq.length}):</div>
        <div class="xstem-queue">
          ${syncSeq.map((s, i) => `<span class="xstem-chip" style="background:${i < syncPos ? "#22c55e" : "#fff"};color:${i < syncPos ? "#fff" : "#07304d"};font-size:1.1rem;padding:6px 14px;">${s}</span>`).join("")}
        </div>
        <div class="xstem-controls">
          ${["α", "β", "γ"].map(sym => `<button type="button" class="xstem-btn" data-sync="${sym}" style="min-width:86px;min-height:80px;font-size:1.5rem;">${sym}</button>`).join("")}
        </div>
      </div>`;
      $$("[data-sync]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        if (b.dataset.sync !== syncSeq[syncPos]){
          xWiggle(b); sfxGentle();
          feedback(`Check step ${syncPos + 1} in the code: need ${syncSeq[syncPos]}!`);
          return;
        }
        syncPos++; sfxBell(620 + syncPos * 90);
        if (syncPos >= syncSeq.length){
          round++; setDots(round, rounds);
          const r = stage.getBoundingClientRect();
          burst(stage, r.width / 2, r.height * .4);
          sfxSleigh();
          if (round >= rounds){
            alive = false;
            feedback("Alpha & Beta Bays synced! Gup-X deployed at full overdrive!");
            gameTimeout(finish, 800);
            return;
          }
          step = "bay"; modIdx = 0;
          feedback("Overdrive round cleared! Load next bay modules!");
          gameTimeout(render, 750);
          return;
        }
        render();
      }));
    }
  }

  setDots(0, rounds);
  render();
  feedback("Sort Gup-X modules by even & odd codes, then fire the launch code!");
  onCleanup(() => { alive = false; });
}

/* ---- Xmas 25: Mega Gup-Z Christmas Finale (5-Part Combine + Meteor Shield) ---- */
function startXgupz(stage, { finish }){
  const big = level() === "big";
  const skyTarget = TUNING.xgupzTargets[level()];
  const parts = [
    { key: "Z1", name: "Z1 Optics Head", slot: "Top Cockpit Sensor" },
    { key: "Z2", name: "Z2 Left Thruster", slot: "Port Wing Jet" },
    { key: "Z3", name: "Z3 Right Wing", slot: "Starboard Stabilizer" },
    { key: "Z4", name: "Z4 Fusion Core", slot: "Center Chest Power" },
    { key: "Z5", name: "Z5 Heavy Treads", slot: "Ground Traction" },
  ];
  let phase = "combine", combined = [], skyScore = 0, hx = 50, alive = true, raf = 0, lastTs = 0, spawnMs = 0, drops = [];
  const totalDots = parts.length + skyTarget;
  setDots(0, totalDots);

  function renderCombine(){
    if (!alive) return;
    const nextPart = parts[combined.length];
    stage.innerHTML = `<div class="xstem-wrap">
      <div class="xstem-banner">Grand Finale Part 1: Snap <strong>${nextPart.slot}</strong> (${combined.length}/5)!</div>
      <div style="width:142px;height:108px;">${creature("gupz")}</div>
      <div class="xstem-controls">
        ${parts.map(p => {
          const used = combined.includes(p.key);
          return `<button type="button" class="xstem-btn ${used ? "is-done" : ""}" data-zpart="${p.key}" ${used ? "disabled" : ""}>${p.name}</button>`;
        }).join("")}
      </div>
    </div>`;
    $$("[data-zpart]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      if (b.dataset.zpart !== nextPart.key){
        xWiggle(b); sfxGentle();
        feedback(`Match "${nextPart.slot}" → pick ${nextPart.name}!`);
        return;
      }
      combined.push(nextPart.key); setDots(combined.length, totalDots);
      sfxBell(540 + combined.length * 80);
      if (combined.length >= parts.length){
        phase = "sky"; sfxSleigh();
        feedback("MEGA GUP-Z COMBINED! Catch Golden Stars or tap Ice Meteors to zap them!");
        startSkyBattle();
      } else renderCombine();
    }));
  }

  function startSkyBattle(){
    stage.innerHTML = `<div class="xstem-wrap">
      <div class="xstem-banner">Part 2: Catch Stars &amp; Tap Ice Meteors! (<strong>${skyScore}/${skyTarget}</strong>)</div>
      <div class="xsky-stage" id="xgupzSky">
        <div class="xsky-hero" id="xgupzHero" style="left:50%;">${creature("gupz")}</div>
      </div>
      <div class="xstem-controls">
        <button type="button" class="xstem-btn" data-zmove="-14">&larr; Left</button>
        <button type="button" class="xstem-btn" data-zmove="14">Right &rarr;</button>
      </div>
    </div>`;

    const sky = $("#xgupzSky", stage), heroEl = $("#xgupzHero", stage);
    function setHero(x){
      hx = Math.max(10, Math.min(90, x));
      heroEl.style.left = `${hx}%`;
    }
    $$("[data-zmove]", stage).forEach(b => b.addEventListener("click", () => { if (alive) setHero(hx + Number(b.dataset.zmove)); }));
    let dragging = false;
    sky.onpointerdown = e => {
      if (e.target.closest("[data-drop]")) return;
      dragging = true; sky.setPointerCapture?.(e.pointerId);
      const r = sky.getBoundingClientRect(); setHero(((e.clientX - r.left) / r.width) * 100);
    };
    sky.onpointermove = e => {
      if (!dragging) return;
      const r = sky.getBoundingClientRect(); setHero(((e.clientX - r.left) / r.width) * 100);
    };
    sky.onpointerup = sky.onpointercancel = () => { dragging = false; };

    function spawnDrop(kind){
      const el = document.createElement("button");
      el.type = "button"; el.className = "xsky-drop"; el.dataset.drop = kind;
      el.setAttribute("aria-label", kind === "star" ? "Catch Golden Star" : "Zap Ice Meteor");
      el.innerHTML = kind === "star"
        ? xOrnamentSvg("star", "#fde047")
        : svgWrap(`<polygon points="50,10 88,42 74,88 26,88 12,42" fill="#ef4444" stroke="${INK}" stroke-width="5"/>`, "0 0 100 100");
      const d = { el, x: rand(14, 86), y: 24, kind };
      el.addEventListener("click", () => scoreDrop(d));
      sky.appendChild(el);
      drops.push(d);
    }

    function scoreDrop(d){
      const idx = drops.indexOf(d);
      if (idx < 0 || !alive) return;
      drops.splice(idx, 1); d.el.remove();
      skyScore++; setDots(parts.length + skyScore, totalDots);
      sfxSleigh();
      const sr = sky.getBoundingClientRect();
      burst(sky, sr.width * (d.x / 100), Math.min(sr.height - 40, d.y));
      const ban = $(".xstem-banner", stage);
      if (ban) ban.innerHTML = `Part 2: Catch Stars &amp; Tap Ice Meteors! (<strong>${skyScore}/${skyTarget}</strong>)`;
      if (skyScore >= skyTarget){
        alive = false; cancelAnimationFrame(raf);
        feedback("HO HO HO! Mega Gup-Z & Santa saved Christmas!");
        gameTimeout(finish, 800);
      }
    }

    spawnDrop("star");
    spawnDrop("meteor");
    function loop(ts){
      if (!alive) return;
      const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
      lastTs = ts;
      spawnMs += dt * 1000;
      if (spawnMs > (big ? 950 : 1250)){ spawnMs = 0; spawnDrop(Math.random() < .5 ? "star" : "meteor"); }
      const h = sky.clientHeight || 320;
      for (let i = drops.length - 1; i >= 0; i--){
        const d = drops[i];
        d.y += (big ? 95 : 70) * dt;
        d.el.style.left = `${d.x}%`;
        d.el.style.top = `${d.y}px`;
        if (d.y > h - 68 && Math.abs(d.x - hx) < 16){ scoreDrop(d); continue; }
        if (d.y > h + 30){ d.el.remove(); drops.splice(i, 1); }
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
  }

  renderCombine();
  feedback("Snap all 5 Mini-Gup Units together to power up Mega Gup-Z!");
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); });
}

/* ============================================================
   AVYAN'S FAMILY LEVELS 1-10 (Habits, Routine, Relations, London & Culture)
   ============================================================ */

const FAM_VOICE_COPY = {
  "fam-morn-brush": "Morning time, Avyan! Rub or tap every yellow spot off your teeth until they sparkle!",
  "fam-morn-wash": "Sparkly teeth! Now pop every soap bubble to wash your hands clean!",
  "fam-morn-dress": "Pick your warm blue London school jumper, then eat three spoons of healthy porridge!",
  "fam-morn-tv": "Oops! Screens wait until our healthy morning habits are finished!",
  "fam-morn-bag": "Pack your water bottle and healthy tiffin inside your red school bag!",
  "fam-bus-look": "Red man at the zebra crossing! Tap Look Left and Right before stepping off the pavement!",
  "fam-bus-oyster": "Green walking man is glowing! Tap the yellow Oyster reader to board the big red London bus!",
  "fam-bus-drive1": "Off to Reception School with Daddy Abhi! Steer the red bus around orange cones!",
  "fam-bus-drive2": "Next stop, sunny Hyde Park swings! Keep steering safely in the green lane!",
  "fam-bus-drive3": "Final stop, Nani and Nana's cozy London home! Steer gently to arrive!",
  "fam-kit-soap": "Step up to Mummy Nancy's kitchen sink! Scrub away every germ with warm soap bubbles!",
  "fam-kit-pack": "Clean hands! Tap healthy homemade Indian foods to fill Avyan's shiny tiffin box!",
  "fam-kit-junk": "Too much sugar! Mummy Nancy packs healthy homemade food to help Avyan grow strong!",
  "fam-kit-round2": "Yummy tiffin one packed! Now fill one more healthy snack box with Mummy Nancy!",
  "ftree-q-avyan": "Tap Avyan, the cheerful five year old boy living in London!",
  "ftree-q-mama": "Which family member is Mummy Nancy's brother, Avyan's Mama?",
  "ftree-q-mami": "Which family member is Ishu Mama's kind wife, Avyan's Mami?",
  "ftree-q-nani": "Tap Mummy Nancy's sweet mum, Avyan's Nani!",
  "ftree-q-nana": "Tap Mummy Nancy's wise dad, Avyan's Nana!",
  "ftree-q-dada": "Tap Daddy Abhi's loving dad, Avyan's Dada!",
  "ftree-q-nancy": "Tap Avyan's loving Mummy in London!",
  "ftree-q-abhi": "Tap Avyan's caring Daddy in London!",
  "fnam-q-1": "Ding dong! Nani, Nana, and Dada arrive at your London home! How do we greet elders warmly?",
  "fnam-q-2": "Splash! Coming indoors with muddy London boots! Where should dirty shoes go?",
  "fnam-q-3": "Mmm! Mummy Nancy serves warm dal and soft roti! What kind words do we say?",
  "fnam-q-4": "A friend at Hyde Park asks for a turn with your cricket bat! What makes playtime joyful?",
  "fnam-q-5": "Alpu Mami brings homemade festival sweets! Who do we offer sweets to first with folded hands?",
  "fnam-bad": "Let's pause and choose the polite habit that shows respect and kindness!",
  "fam-tidy-room": "Time to help Dada tidy the bedroom! Tap a toy or mess item, then tap where it belongs!",
  "fam-tidy-rain": "Pitter patter! It is raining in London! Dress Avyan with his raincoat, wellies, and umbrella!",
  "fam-tidy-flipflop": "Brrr! Flip flops are for sunny beaches, not rainy London puddles!",
  "fam-mama-bowl": "Watch Ishu Mama bowl the red cricket ball! Tap Swing Bat in the green zone!",
  "fam-mama-six": "Sixer! What a huge shot with Ishu Mama!",
  "fam-mama-four": "Four runs! Super batting stroke!",
  "fam-mama-chai": "Awesome cricket match! Now pour warm spiced masala chai for Ishu Mama and Daddy Abhi!",
  "fam-rang-start": "Help Alpu Mami weave the festival Rangoli! Tap the matching color for the glowing mirror petal!",
  "fam-rang-center": "Lovely mirror symmetry! Tap the center marigold diya to make your Rangoli sparkle!",
  "fam-rang-hint": "Look across the dotted symmetry line at the matching corner color!",
  "fam-diw-safe": "Safety first on Diwali! Hold the spark stick gently together with Nana and Nani!",
  "fam-diw-order": "Now light each terracotta clay diya in number order to glow London's windows!",
  "fam-diw-skip": "Look closely! Count by twos to light up every glowing diya along the street!",
  "fam-fst-serve": "Sunday family feast! Look at who is smiling at the table and serve their favorite cultural dish!",
  "fam-fst-avyan": "Serve Avyan's cold Mango Lassi!",
  "fam-fst-nancy": "Serve Mummy Nancy's steaming Masala Chai!",
  "fam-fst-abhi": "Serve Daddy Abhi's crispy golden Samosa!",
  "fam-fst-nani": "Serve Nani's warm homemade Dal and Roti!",
  "fam-fst-dada": "Serve Dada's bowl of sweet creamy Kheer!",
  "fam-fst-nana": "Serve Nana's sweet sliced Alphonso Mango!",
  "fam-fst-ishumama": "Serve Ishu Mama's warm syrupy Gulab Jamun!",
  "fam-fst-alpumami": "Serve Alpu Mami's sweet spiral Jalebi!",
  "fam-fst-bed": "Yummy dinner! Now help Dada guide Avyan through calm bedtime habits!",
  "fam-fst-photo": "Everyone gather close! Tap the camera to snap Avyan's happy London family portrait!",
  "spr-lego-stud": "Snap the glowing brick parts together in order from bottom chassis up!",
  "spr-lego-coal": "Add coal fuel bricks until the gauge hits the exact target number!",
  "spr-lego-fire": "Set the water ladder aim Low, Middle, or High to match the burning floor and tap Spray!",
  "spr-lego-botrun": "Follow the glowing path dots! Tap Up, Down, Left, or Right arrows, then press Go!",
  "spr-lego-balance": "Wait for the crane hook over the glowing gap and tap Drop Brick to lock the bridge span!",
  "spr-lego-launch": "Count down three, two, one, blast off, then steer left or right past space rocks!",
  "spr-pep-jump": "Tap Jump right when each muddy puddle glides under the glowing target ring!",
  "spr-pep-ticket": "Add the passengers together, tap their ticket total, then flip the matching track switch!",
  "spr-pep-pick": "Tap only the ripe fruits Granny asked for to fill your orchard basket!",
  "spr-pep-blend": "Lid locked! Tap Blend three times to swirl a delicious rainbow smoothie!",
  "spr-pep-crank": "Tap Wind Pulley to hoist the picnic basket all the way up to the treehouse!",
  "spr-pep-slice": "Share fair fractions! Pick the matching equal slice share for the tea party!",
  "spr-pep-boat": "Tap on the water or islands to sail Grandpa's boat to the X treasure spot and tap Dig!",
  "spr-car-bolt": "Tap to bolt every car part onto the lift, then rev the engine into the green RPM zone!",
  "spr-car-psi": "Pump air until the tire pressure gauge lands safely inside the green PSI zone!",
  "spr-car-fuel": "Tap fuel nozzles to fill the tank to the exact target litres!",
  "spr-car-race": "Steer between highway lanes to grab lightning nitro bolts and reach the checkered flag!",
  "spr-car-foam": "Spread pink soap foam, spin the blue brushes, and spray clean water until gleaming!",
  "spr-car-wire": "Connect the battery and switch switches so both bright headlights shine through the tunnel!",
  "spr-car-ramp": "Tap Charge Turbo inside the green zone to launch your stunt truck through floating crates!",
  "spr-lego-zoo": "Pick matching head, body, and feet bricks to build each animal, then feed its favorite treat!",
  "spr-lego-catapult": "Aim the catapult target across the wall and tap Fling to knock down all castle blocks!",
  "spr-lego-heli": "Move the chopper left or right over the stranded brick friend and tap Drop Hook!",
  "spr-lego-coaster": "Snap the coaster track pieces together, then tap Bell Ring whenever your car hits a rainbow hill!",
  "spr-lego-monster": "Customize body, googly eyes, and hat, then hit Dance Party and tap falling musical stars!",
  "spr-pep-dino": "Tap behind sofa cushions, curtains, and flowerpots to find George's green Mr. Dinosaur!",
  "spr-pep-ice": "Tap scoops in the exact flavor order shown to stack Miss Rabbit's tall ice cream cone!",
  "spr-pep-camp": "Hammer tent pegs, shine your yellow flashlight over hiding bushes, then toast fluffy marshmallows!",
  "spr-pep-farm": "Peek under flowerpots for worms, tap corn bags to feed chickens, and collect golden eggs!",
  "spr-pep-party": "Pump balloons cleanly into the green size band, pop party stars, and whack the star pinata!",
  "spr-car-paint": "Pick spray paint colors for body, roof, and wing, add a flame decal, and beep three funny horns!",
  "spr-car-police": "Steer into the van's lane while flashing sirens until you close in to fire the Bubble Net!",
  "spr-car-tow": "Line up your Tow Crane hook inside the green bumper box, latch on, and tap Reel In!",
  "spr-car-pizza": "Drive to the glowing green bridge signal, stop when red, and tap Ring Bell at each house!",
  "spr-car-mud": "Tap Bounce over giant tires and Smash into wooden crates to tear across the mud arena!",
  "blp-dig-load": "Tap Dig Dirt Pile to scoop up clay with your excavator claw!",
  "blp-dig-dump": "Awesome scoop! Now tap Dump Into Truck to fill up the dump bed!",
  "blp-sink-ask": "Will this toy float on top or sink down to the bottom? Tap your guess to drop it in!",
  "blp-dino-brush": "Brush back and forth across each sandy rock slab until the shiny dinosaur bone appears!",
  "blp-dino-roar": "All bones uncovered! Tap Tickle T-Rex to hear a giant friendly dinosaur roar!",
  "blp-music-jam": "Tap any instrument pads to add silly sounds to your Blippi song, then tap Play Song!",
  "blp-phone-ring": "Ring ring! Tap the green Answer button to talk to Blippi!",
  "blp-phone-pit": "Tap colored balls to clear the rainbow ball pit and collect Blippi's hidden props!",
  "glow-charge": "Tap Charge UV Lamp until it reaches one hundred percent, then tap Lights Out!",
  "glow-sweep": "Drag or tap your UV flashlight beam across the dark attic to spot every glowing friend!",
  "glow-eyes": "Look closely at the eye shape and neon color on the clue card, then tap the matching blinking eyes!",
  "glow-lightsout": "Tap Turn Out Lights first so the neon ghost aura begins to shine in the dark!",
  "glow-ghostpeek": "Look for the glowing neon clue and tap where the friendly ghost is hiding!",
  "glow-web": "Tap the glowing dewdrops in counting order from one up to spin the rainbow cobweb!",
  "glow-pumpkin": "Pick silly glowing eyes, mouth, and neon color, drop in your candle, and flip Lights Out!",
  "glow-potion": "Count each glowing ingredient on the recipe scroll, drop them in the cauldron, and stir!",
  "glow-bones": "Watch and listen to Skelly's glowing bone xylophone, then tap the matching bones!",
  "glow-bat": "Steer your glowing star lantern to catch baby bats and fireflies across the starry rafters!",
  "glow-clock": "Match the glowing hour on the belfry clock and ring the midnight brass bell!",
  "glow-manor": "Flip each room light switch to Lights Out and tap all the glowing surprises inside!",
  "glow-mirror": "Tap a mirror tile to spin its angle until the glowing laser beam reaches the sparkling prism!",
  "glow-maze": "Build your arrow sequence to grab the Key first and then reach the Portal, then press Run Code!",
  "glow-scale": "Look at the heavy weight on the left and tap potion weights until both sides balance evenly at zero!",
  "glow-cipher": "Check each neon symbol in the UV Decoder key below and tap the matching letters to spell the secret word!",
  "glow-pipes": "Tap glowing pipe segments to rotate them until continuous green potion connects the tank to the bottle!",
  "glow-circuits": "Look closely at the repeating colors on the chandelier and tap the matching neon bulb to light it up!",
  "glow-vault": "Look at the glowing number clue and tap the missing number button to pop open the vault lock!",
  "glow-planets": "Watch each spinning ring star enter the glowing top zone and tap Lock Ring to snap it in place!",
  "glow-gears": "Check the size of the glowing circle and tap the neon gear that fits just right!",
  "glow-memory": "Peek while the neon runes glow bright, then remember where matching symbols hide to pair them all!",
  "glow-bridge": "Solve the glowing target number on the archway, then tap the floating expression stone with the exact match!",
  "glow-sorting": "Look at the glowing creature card and tap Has Wings or No Wings to sort it home!",
  "glow-organ": "Watch the four glowing organ pipes flash and tap the matching colors back in order!",
  "glow-laser": "Use the step arrows while the red vault lasers are off to grab every star and reach the exit diamond!",
  "glow-mansion": "Complete each enchanted mansion challenge step by step to crown the Spooky House in eclipse neon!",
  "car-warmup": "Look closely at the famous car badge and tap the matching brand name!",
  "car-match": "Tap a shiny car emblem, then tap the matching brand garage card!",
  "car-scratch": "Tap the muddy garage tiles to reveal the hidden emblem, then pick the matching brand!",
  "car-country": "Name each car brand emblem to unlock a cool fun fact about where it was made!",
  "car-parts": "Read the car brand name and clue, then pick the matching geometric logo badge!",
  "car-zoom": "Inspect the close-up badge inside the zoom lens, or tap Zoom Out to widen your view!",
  "car-spell": "Tap the chrome letter tiles in order to spell the car brand shown above!",
  "car-sort": "Check the emblem color! Red or Gold goes left, and Blue or Silver goes right!",
  "car-blitz": "Spot each car brand logo cleanly, or tap 50/50 Lifeline to remove two wrong options!",
  "car-champ": "Crack the Grand Prix shadow emblem, pick the matching car logo, and spell the championship brand!",
};

function famBanner(html, clipKey){
  return `<div class="fam-banner">
    <div class="fam-banner-text">${html}</div>
    ${clipKey ? `<button type="button" class="fam-speak-btn" data-fspeak="${clipKey}" aria-label="Listen aloud">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
      <span>Listen</span>
    </button>` : ""}
  </div>`;
}
function famBindSpeak(stage){
  $$("[data-fspeak]", stage).forEach(btn => btn.addEventListener("click", e => {
    e.stopPropagation();
    const key = btn.dataset.fspeak;
    speak(FAM_VOICE_COPY[key] || "", key);
  }));
}
function famSayStep(clipKey, isInitial = false){
  if (clipKey) speakPrompt(FAM_VOICE_COPY[clipKey] || "", clipKey, isInitial);
}

function famFoodSvg(id){
  const m = {
    roti: `<svg viewBox="0 0 64 64"><circle cx="32" cy="36" r="24" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/><circle cx="24" cy="34" r="10" fill="#d97706" stroke="#78350f" stroke-width="2"/><circle cx="22" cy="32" r="2" fill="#92400e"/><circle cx="27" cy="37" r="2" fill="#92400e"/><circle cx="40" cy="34" r="10" fill="#fde047" stroke="#b45309" stroke-width="2"/><path d="M35 33q5 3 10 0" stroke="#dc2626" stroke-width="2" fill="none"/></svg>`,
    mango: `<svg viewBox="0 0 64 64"><path d="M18 42c-4-14 6-26 20-26 10 0 14 8 10 18-4 10-18 20-30 8z" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/><path d="M22 40c2-10 10-16 20-16 4 0 4 4 2 8-4 8-14 14-22 8z" fill="#fde047"/><path d="M40 16q6-8 12-4-4 6-12 4z" fill="#22c55e" stroke="#15803d" stroke-width="2"/></svg>`,
    cuke: `<svg viewBox="0 0 64 64"><circle cx="24" cy="36" r="14" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/><circle cx="24" cy="36" r="9" fill="#bbf7d0"/><circle cx="42" cy="28" r="12" fill="#4ade80" stroke="#14532d" stroke-width="2.5"/><circle cx="42" cy="28" r="7" fill="#dcfce7"/></svg>`,
    paneer: `<svg viewBox="0 0 64 64"><path d="M10 34h44c0 12-10 18-22 18S10 46 10 34z" fill="#fff" stroke="#64748b" stroke-width="2.5"/><circle cx="32" cy="33" r="18" fill="#fef9c3"/><rect x="20" y="24" width="9" height="9" rx="2" fill="#fff" stroke="#f59e0b" stroke-width="2"/><rect x="33" y="21" width="10" height="9" rx="2" fill="#fff" stroke="#f59e0b" stroke-width="2"/><rect x="27" y="32" width="10" height="8" rx="2" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/></svg>`,
    cola: `<svg viewBox="0 0 64 64"><rect x="21" y="12" width="22" height="40" rx="5" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5"/><rect x="21" y="26" width="22" height="10" fill="#fff"/><path d="M25 18h14" stroke="#fca5a5" stroke-width="3" stroke-linecap="round"/><text x="32" y="34" text-anchor="middle" font-size="8" font-weight="900" fill="#dc2626">POP</text></svg>`,
    candy: `<svg viewBox="0 0 64 64"><rect x="18" y="22" width="28" height="20" rx="8" fill="#ec4899" stroke="#831843" stroke-width="2.5"/><polygon points="18,32 8,24 8,40" fill="#f472b6" stroke="#831843" stroke-width="2"/><polygon points="46,32 56,24 56,40" fill="#f472b6" stroke="#831843" stroke-width="2"/><path d="M24 22l8 20M34 22l8 20" stroke="#fde047" stroke-width="3"/></svg>`,
    lassi: `<svg viewBox="0 0 64 64"><polygon points="20,18 44,18 40,54 24,54" fill="#fbbf24" stroke="#78350f" stroke-width="2.5"/><path d="M22 20h20" stroke="#fff7ed" stroke-width="4" stroke-linecap="round"/><path d="M38 18l8-10" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="19" r="3" fill="#22c55e"/></svg>`,
    chai: `<svg viewBox="0 0 64 64"><path d="M16 28h28v16a12 12 0 0 1-12 12h-4a12 12 0 0 1-12-12V28z" fill="#fff" stroke="#78350f" stroke-width="2.5"/><path d="M44 31h5a5 5 0 0 1 0 10h-5" fill="none" stroke="#78350f" stroke-width="2.5"/><ellipse cx="30" cy="28" rx="14" ry="4" fill="#d97706"/><path d="M24 19q3-5 0-9M34 19q3-5 0-9" stroke="#fde68a" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
    samosa: `<svg viewBox="0 0 64 64"><polygon points="32,12 54,48 10,48" fill="#f59e0b" stroke="#92400e" stroke-width="2.8" stroke-linejoin="round"/><path d="M24 34c4 4 12 4 16 0" stroke="#b45309" stroke-width="2.5" fill="none"/><circle cx="28" cy="41" r="2" fill="#92400e"/><circle cx="36" cy="40" r="2" fill="#92400e"/></svg>`,
    kheer: `<svg viewBox="0 0 64 64"><path d="M12 30h40c0 14-8 22-20 22s-20-8-20-22z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5"/><ellipse cx="32" cy="30" rx="20" ry="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/><circle cx="26" cy="29" r="2.2" fill="#22c55e"/><circle cx="36" cy="30" r="2.5" fill="#92400e"/><circle cx="31" cy="26" r="2" fill="#f97316"/></svg>`,
    jamun: `<svg viewBox="0 0 64 64"><path d="M12 34h40c0 12-8 18-20 18S12 46 12 34z" fill="#fff" stroke="#64748b" stroke-width="2.5"/><circle cx="24" cy="31" r="9" fill="#92400e" stroke="#451a03" stroke-width="2"/><circle cx="40" cy="31" r="9" fill="#78350f" stroke="#451a03" stroke-width="2"/><circle cx="22" cy="28" r="2.5" fill="#d97706"/><circle cx="38" cy="28" r="2.5" fill="#d97706"/></svg>`,
    jalebi: `<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="20" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><path d="M32 34c3 0 5-2 5-5 0-4-4-7-8-7-6 0-10 5-10 11 0 8 6 13 14 13 9 0 15-6 15-15" fill="none" stroke="#f97316" stroke-width="5" stroke-linecap="round"/></svg>`,
  };
  return m[id] || m.mango;
}

function famPropSvg(id){
  const m = {
    brush: `<svg viewBox="0 0 64 64"><rect x="10" y="34" width="46" height="9" rx="4.5" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/><rect x="12" y="21" width="18" height="13" rx="3" fill="#fff" stroke="#0284c7" stroke-width="2"/><path d="M16 21v13M20 21v13M25 21v13" stroke="#bae6fd" stroke-width="2"/><path d="M15 20c3-4 9-4 13 0" fill="#22d3ee"/></svg>`,
    jumper: `<svg viewBox="0 0 64 64"><path d="M18 14l14 5 14-5 10 12-7 8-5-5v23H20V29l-5 5-7-8z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/><rect x="26" y="14" width="12" height="5" rx="2" fill="#facc15"/></svg>`,
    porridge: `<svg viewBox="0 0 64 64"><path d="M12 32h40c0 14-8 20-20 20S12 46 12 32z" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/><ellipse cx="32" cy="32" rx="20" ry="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><path d="M24 22c0-4 2-6 0-9M34 21c0-4 2-6 0-9" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M40 28l10-14" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    tv: `<svg viewBox="0 0 64 64"><rect x="10" y="18" width="44" height="30" rx="5" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/><rect x="15" y="22" width="34" height="22" rx="3" fill="#a855f7"/><path d="M24 10l8 8 8-8" stroke="#94a3b8" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
    bottle: `<svg viewBox="0 0 64 64"><rect x="22" y="18" width="20" height="36" rx="7" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/><rect x="26" y="10" width="12" height="8" rx="3" fill="#facc15" stroke="#ca8a04" stroke-width="2"/><path d="M26 32h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
    cape: `<svg viewBox="0 0 64 64"><path d="M22 14h20l10 38-20-6-20 6z" fill="#f43f5e" stroke="#9f1239" stroke-width="2.5" stroke-linejoin="round"/><polygon points="32,25 35,32 42,32 36,37 38,43 32,39 26,43 28,37 22,32 29,32" fill="#fde047"/></svg>`,
    book: `<svg viewBox="0 0 64 64"><rect x="14" y="12" width="36" height="42" rx="4" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/><rect x="19" y="16" width="26" height="16" rx="2" fill="#fef3c7"/><polygon points="32,19 34,24 39,24 35,27 36,31 32,28 28,31 29,27 25,24 30,24" fill="#f59e0b"/></svg>`,
    bus: `<svg viewBox="0 0 64 64"><rect x="12" y="16" width="40" height="28" rx="6" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5"/><rect x="17" y="21" width="12" height="9" rx="2" fill="#dbeafe"/><rect x="33" y="21" width="14" height="9" rx="2" fill="#dbeafe"/><circle cx="22" cy="46" r="5" fill="#1e293b"/><circle cx="42" cy="46" r="5" fill="#1e293b"/></svg>`,
    apple: `<svg viewBox="0 0 64 64"><path d="M24 20c-8 0-12 8-10 18 2 10 8 16 14 14 3-1 5-1 8 0 6 2 12-4 14-14 2-10-2-18-10-18-3 0-5 2-8 2s-5-2-8-2z" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/><path d="M32 20c0-6 4-10 8-10" stroke="#78350f" stroke-width="3" fill="none"/><path d="M34 14q8-6 12 2-6 4-12-2z" fill="#22c55e"/></svg>`,
    shelf: `<svg viewBox="0 0 64 64"><rect x="12" y="12" width="40" height="42" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2.5"/><rect x="16" y="16" width="32" height="14" fill="#92400e"/><rect x="16" y="34" width="32" height="14" fill="#92400e"/><rect x="20" y="18" width="5" height="12" fill="#ef4444"/><rect x="27" y="19" width="5" height="11" fill="#38bdf8"/></svg>`,
    toybox: `<svg viewBox="0 0 64 64"><rect x="12" y="24" width="40" height="28" rx="5" fill="#facc15" stroke="#b45309" stroke-width="2.5"/><path d="M10 24l6-10h32l6 10z" fill="#fb923c" stroke="#b45309" stroke-width="2.5"/><circle cx="32" cy="38" r="5" fill="#ef4444"/></svg>`,
    wardrobe: `<svg viewBox="0 0 64 64"><rect x="14" y="10" width="36" height="44" rx="4" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5"/><path d="M32 10v44" stroke="#1e3a8a" stroke-width="2.5"/><circle cx="28" cy="34" r="2.2" fill="#fde047"/><circle cx="36" cy="34" r="2.2" fill="#fde047"/></svg>`,
    compost: `<svg viewBox="0 0 64 64"><rect x="18" y="20" width="28" height="34" rx="5" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/><rect x="14" y="14" width="36" height="6" rx="3" fill="#22c55e" stroke="#14532d" stroke-width="2"/><path d="M32 30c-4 4-4 10 0 12 4-2 4-8 0-12z" fill="#bbf7d0"/></svg>`,
    coat: `<svg viewBox="0 0 64 64"><path d="M20 14h24l10 16-7 6-5-7v23H22V29l-5 7-7-6z" fill="#facc15" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 14v38" stroke="#a16207" stroke-width="2.5"/><circle cx="35" cy="28" r="2" fill="#a16207"/><circle cx="35" cy="38" r="2" fill="#a16207"/></svg>`,
    boots: `<svg viewBox="0 0 64 64"><path d="M16 18h12v22h8a4 4 0 0 1 4 6v4H14V18z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 20h12v20h8a4 4 0 0 1 4 6v4H32V20z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
    umb: `<svg viewBox="0 0 64 64"><path d="M10 34a22 22 0 0 1 44 0z" fill="#ec4899" stroke="#831843" stroke-width="2.5"/><path d="M21 34a11 22 0 0 1 22 0z" fill="#facc15" stroke="#831843" stroke-width="2"/><path d="M32 12v36a5 5 0 0 1-10 0" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/></svg>`,
    shades: `<svg viewBox="0 0 64 64"><ellipse cx="22" cy="30" rx="8" ry="18" fill="#06b6d4" stroke="#164e63" stroke-width="2.5"/><path d="M16 26l6-7 6 7" fill="none" stroke="#facc15" stroke-width="3"/><ellipse cx="42" cy="34" rx="8" ry="18" fill="#06b6d4" stroke="#164e63" stroke-width="2.5"/><path d="M36 30l6-7 6 7" fill="none" stroke="#facc15" stroke-width="3"/></svg>`,
    namaste: `<svg viewBox="0 0 64 64"><path d="M32 12l-10 26 10 12V12zM32 12l10 26-10 12V12z" fill="#fcd34d" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="9" r="3" fill="#f97316"/></svg>`,
    hide: `<svg viewBox="0 0 64 64"><rect x="10" y="28" width="44" height="22" rx="6" fill="#6366f1" stroke="#312e81" stroke-width="2.5"/><circle cx="24" cy="24" r="7" fill="#cbd5e1"/><path d="M10 38h44" stroke="#312e81" stroke-width="2"/></svg>`,
    shout: `<svg viewBox="0 0 64 64"><polygon points="14,28 38,16 38,48 14,36" fill="#f97316" stroke="#7c2d12" stroke-width="2.5"/><path d="M44 22l8-6M46 32h10M44 42l8 6" stroke="#fde047" stroke-width="3" stroke-linecap="round"/></svg>`,
    rack: `<svg viewBox="0 0 64 64"><rect x="12" y="20" width="40" height="6" rx="2" fill="#b45309"/><rect x="12" y="38" width="40" height="6" rx="2" fill="#b45309"/><rect x="18" y="26" width="11" height="10" rx="3" fill="#2563eb"/><rect x="34" y="26" width="11" height="10" rx="3" fill="#ef4444"/></svg>`,
    mudrug: `<svg viewBox="0 0 64 64"><rect x="10" y="22" width="44" height="24" rx="5" fill="#fed7aa" stroke="#ea580c" stroke-width="2.5"/><ellipse cx="26" cy="34" rx="7" ry="4" fill="#78350f"/><ellipse cx="42" cy="35" rx="6" ry="4" fill="#78350f"/></svg>`,
    throw: `<svg viewBox="0 0 64 64"><rect x="14" y="32" width="14" height="10" rx="3" fill="#ef4444" transform="rotate(-24 21 37)"/><rect x="38" y="22" width="14" height="10" rx="3" fill="#ef4444" transform="rotate(32 45 27)"/><path d="M28 24q6-8 14-2" stroke="#facc15" stroke-width="2.5" stroke-dasharray="3 3" fill="none"/></svg>`,
    thanks: `<svg viewBox="0 0 64 64"><path d="M32 52S12 39 12 25a11 11 0 0 1 20-6 11 11 0 0 1 20 6c0 14-20 27-20 27z" fill="#ec4899" stroke="#831843" stroke-width="2.5"/><path d="M24 26l5 5 11-11" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
    push: `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="36" rx="20" ry="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/><path d="M16 20l32 32M48 20L16 52" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/></svg>`,
    silent: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="18" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/><path d="M24 38h16" stroke="#475569" stroke-width="3" stroke-linecap="round"/><circle cx="26" cy="27" r="2" fill="#475569"/><circle cx="38" cy="27" r="2" fill="#475569"/></svg>`,
    share: `<svg viewBox="0 0 64 64"><circle cx="22" cy="24" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/><circle cx="42" cy="24" r="8" fill="#fb923c" stroke="#9a3412" stroke-width="2"/><rect x="28" y="30" width="8" height="22" rx="3" fill="#eab308" stroke="#78350f" stroke-width="2"/><path d="M22 40h20" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    run: `<svg viewBox="0 0 64 64"><circle cx="38" cy="18" r="6" fill="#94a3b8"/><path d="M36 25l-12 10 8 8-8 10M36 25l12 8" stroke="#475569" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`,
    refuse: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/><path d="M22 22l20 20M42 22L22 42" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    elders: `<svg viewBox="0 0 64 64"><circle cx="32" cy="40" rx="18" r="14" fill="#fde047" stroke="#b45309" stroke-width="2.5"/><circle cx="26" cy="36" r="4" fill="#f97316"/><circle cx="36" cy="36" r="4" fill="#ec4899"/><circle cx="31" cy="43" r="4" fill="#f59e0b"/><path d="M22 18l10 8 10-8" fill="none" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/></svg>`,
    greedy: `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="36" rx="18" ry="12" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/><path d="M18 32c6-12 22-12 28 0" fill="#ef4444"/><path d="M24 22l16 20M40 22L24 42" stroke="#7f1d1d" stroke-width="3"/></svg>`,
    trash: `<svg viewBox="0 0 64 64"><rect x="14" y="28" width="16" height="10" rx="2" fill="#ec4899" transform="rotate(15 22 33)"/><rect x="34" y="32" width="16" height="10" rx="2" fill="#a855f7" transform="rotate(-18 42 37)"/></svg>`,
    lamp: `<svg viewBox="0 0 64 64"><polygon points="18,32 46,32 40,16 24,16" fill="#facc15" stroke="#b45309" stroke-width="2.5"/><rect x="30" y="32" width="4" height="14" fill="#78350f"/><rect x="20" y="46" width="24" height="6" rx="3" fill="#b45309"/></svg>`,
    tablet: `<svg viewBox="0 0 64 64"><rect x="16" y="12" width="32" height="40" rx="5" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/><rect x="20" y="16" width="24" height="30" rx="2" fill="#334155"/><circle cx="32" cy="31" r="6" fill="#38bdf8"/></svg>`,
    camera: `<svg viewBox="0 0 64 64"><rect x="10" y="20" width="44" height="30" rx="7" fill="#334155" stroke="#fff" stroke-width="2.5"/><path d="M22 20l4-6h12l4 6z" fill="#475569"/><circle cx="32" cy="35" r="9" fill="#38bdf8" stroke="#fff" stroke-width="2.5"/><circle cx="46" cy="26" r="3" fill="#fde047"/></svg>`,
  };
  return m[id] || m.book;
}

function famAvyanScene(mode, opts = {}){
  if (mode === "teeth"){
    return `<svg viewBox="0 0 300 200" aria-hidden="true">
      <circle cx="150" cy="100" r="88" fill="#fdba74" stroke="#9a3412" stroke-width="4"/>
      <path d="M62 86c0-48 40-72 88-72s88 24 88 72c-16-24-48-34-88-34s-72 10-88 34z" fill="#1e293b"/>
      <circle cx="116" cy="76" r="8" fill="#1e293b"/><circle cx="184" cy="76" r="8" fill="#1e293b"/>
      <circle cx="113" cy="73" r="3" fill="#fff"/><circle cx="181" cy="73" r="3" fill="#fff"/>
      <circle cx="88" cy="102" r="11" fill="#fb7185" opacity=".45"/><circle cx="212" cy="102" r="11" fill="#fb7185" opacity=".45"/>
      <rect x="86" y="106" width="128" height="58" rx="26" fill="#881337" stroke="#7f1d1d" stroke-width="4"/>
      <path d="M92 110h116v22H92z" fill="#fff"/>
      <path d="M96 144h108v16H96z" fill="#f8fafc"/>
      <path d="M115 110v22M138 110v22M162 110v22M185 110v22" stroke="#cbd5e1" stroke-width="2"/>
    </svg>`;
  }
  if (mode === "hands"){
    return `<svg viewBox="0 0 300 180" aria-hidden="true">
      <rect x="20" y="16" width="260" height="148" rx="24" fill="#0ea5e9" opacity=".28"/>
      <path d="M132 10h36v26h-36z" fill="#94a3b8" stroke="#475569" stroke-width="3"/>
      <path d="M142 36v40M158 36v42M150 36v44" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/>
      <path d="M72 130c-10-18 8-34 24-28l18-30c5-8 16-4 14 6l-4 18 14-12c7-6 18 2 12 12l-16 26c-8 14-48 24-62 8z" fill="#fdba74" stroke="#9a3412" stroke-width="3"/>
      <path d="M228 130c10-18-8-34-24-28l-18-30c-5-8-16-4-14 6l4 18-14-12c-7-6-18 2-12 12l16 26c8 14 48 24 62 8z" fill="#fdba74" stroke="#9a3412" stroke-width="3"/>
    </svg>`;
  }
  const worn = opts.worn || [];
  const hasCoat = mode === "morning" ? !!opts.dressed : worn.includes("coat");
  const hasBoots = worn.includes("boots");
  const hasUmb = worn.includes("umb");
  const coatFill = mode === "morning" ? (hasCoat ? "#2563eb" : "#a5b4fc") : (hasCoat ? "#facc15" : "#2563eb");
  const coatStroke = mode === "morning" ? "#1e3a8a" : (hasCoat ? "#a16207" : "#1e3a8a");
  return `<svg viewBox="0 0 220 200" aria-hidden="true">
    ${hasUmb ? `<path d="M36 52a74 56 0 0 1 148 0z" fill="#ec4899" stroke="#831843" stroke-width="3.5"/><path d="M72 52a38 56 0 0 1 76 0z" fill="#facc15"/><path d="M110 8v94" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>` : ""}
    <circle cx="110" cy="64" r="28" fill="#fdba74" stroke="#9a3412" stroke-width="3"/>
    <path d="M84 56c4-18 16-26 26-26s22 8 26 26c-8-10-18-12-26-12s-18 2-26 12z" fill="#1e293b"/>
    <circle cx="100" cy="62" r="3.5" fill="#1e293b"/><circle cx="120" cy="62" r="3.5" fill="#1e293b"/>
    <path d="M101 74q9 7 18 0" fill="none" stroke="#9a3412" stroke-width="3" stroke-linecap="round"/>
    <path d="M80 94h60l10 38-14 6-8-22v44H92v-44l-8 22-14-6z" fill="${coatFill}" stroke="${coatStroke}" stroke-width="3" stroke-linejoin="round"/>
    ${!hasCoat && mode === "morning" ? `<text x="110" y="130" text-anchor="middle" font-size="14" font-weight="900" fill="#312e81">PJs</text>` : ""}
    <rect x="92" y="156" width="14" height="22" rx="4" fill="#1e293b"/><rect x="114" y="156" width="14" height="22" rx="4" fill="#1e293b"/>
    <rect x="86" y="172" width="22" height="14" rx="5" fill="${hasBoots ? "#ef4444" : "#f8fafc"}" stroke="#0f172a" stroke-width="2.5"/>
    <rect x="112" y="172" width="22" height="14" rx="5" fill="${hasBoots ? "#ef4444" : "#f8fafc"}" stroke="#0f172a" stroke-width="2.5"/>
  </svg>`;
}

function famLondonBusSvg(){
  return `<svg viewBox="0 0 110 72" aria-hidden="true">
    <rect x="6" y="8" width="96" height="50" rx="10" fill="#dc2626" stroke="#7f1d1d" stroke-width="3"/>
    <rect x="12" y="14" width="18" height="13" rx="3" fill="#dbeafe"/><rect x="34" y="14" width="18" height="13" rx="3" fill="#dbeafe"/>
    <rect x="56" y="14" width="18" height="13" rx="3" fill="#dbeafe"/><rect x="78" y="14" width="18" height="14" rx="3" fill="#fde047"/>
    <rect x="12" y="34" width="20" height="14" rx="3" fill="#dbeafe"/><rect x="36" y="34" width="20" height="14" rx="3" fill="#dbeafe"/>
    <rect x="60" y="34" width="22" height="14" rx="3" fill="#dbeafe"/>
    <text x="54" y="31" text-anchor="middle" font-size="7.5" font-weight="900" fill="#fde047">LONDON BUS</text>
    <circle cx="28" cy="60" r="9" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/><circle cx="80" cy="60" r="9" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/>
  </svg>`;
}
function famLandmarkSvg(id){
  if (id === "school") return `<svg viewBox="0 0 64 64"><rect x="10" y="24" width="44" height="30" rx="3" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/><polygon points="8,24 32,10 56,24" fill="#1e3a8a" stroke="#fff" stroke-width="2"/><circle cx="32" cy="24" r="5" fill="#fde047"/><rect x="27" y="38" width="10" height="16" fill="#fde047"/></svg>`;
  if (id === "park") return `<svg viewBox="0 0 64 64"><circle cx="24" cy="24" r="14" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/><rect x="22" y="36" width="5" height="18" fill="#78350f"/><path d="M36 22h20M40 22v26M52 22v26" stroke="#b45309" stroke-width="3"/><rect x="42" y="38" width="8" height="4" fill="#facc15"/></svg>`;
  return `<svg viewBox="0 0 64 64"><rect x="12" y="26" width="40" height="28" rx="4" fill="#f97316" stroke="#7c2d12" stroke-width="2.5"/><polygon points="8,26 32,10 56,26" fill="#dc2626" stroke="#7c2d12" stroke-width="2"/><rect x="26" y="36" width="12" height="18" fill="#fde047"/><circle cx="44" cy="36" r="4" fill="#fef08a"/></svg>`;
}

function famNamasteSceneSvg(scene, stamped){
  const bg = scene === "door" ? "#3b82f6" : scene === "boots" ? "#0284c7" : scene === "dinner" ? "#ea580c" : scene === "park" ? "#16a34a" : "#9333ea";
  return `<svg viewBox="0 0 320 96" style="width:min(340px,100%);height:auto;border-radius:18px;border:3px solid rgba(255,255,255,.55);background:${bg};" aria-hidden="true">
    <rect x="0" y="64" width="320" height="32" fill="rgba(15,23,42,.28)"/>
    ${scene === "door" ? `<rect x="24" y="14" width="46" height="72" rx="4" fill="#b45309" stroke="#fde047" stroke-width="2.5"/><circle cx="60" cy="52" r="4" fill="#fde047"/><text x="195" y="44" text-anchor="middle" font-size="16" font-weight="900" fill="#fef08a">WELCOME HOME!</text><text x="195" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Nani, Nana &amp; Dada arrive</text>`
    : scene === "boots" ? `<path d="M26 18l8 10M44 16l8 10M62 20l8 10" stroke="#bae6fd" stroke-width="3" stroke-linecap="round"/><text x="190" y="44" text-anchor="middle" font-size="16" font-weight="900" fill="#fef08a">RAINY LONDON DOOR</text><text x="190" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Muddy boots outside!</text>`
    : scene === "dinner" ? `<circle cx="52" cy="48" r="24" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/><circle cx="48" cy="45" r="10" fill="#d97706"/><text x="195" y="44" text-anchor="middle" font-size="16" font-weight="900" fill="#fef08a">WARM DAL &amp; ROTI</text><text x="195" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Mummy Nancy serves dinner</text>`
    : scene === "park" ? `<circle cx="52" cy="46" r="22" fill="#4ade80" stroke="#fff" stroke-width="2.5"/><rect x="48" y="34" width="7" height="24" rx="3" fill="#fde047"/><text x="195" y="44" text-anchor="middle" font-size="16" font-weight="900" fill="#fef08a">HYDE PARK PLAY</text><text x="195" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Taking turns makes smiles!</text>`
    : `<circle cx="52" cy="48" r="22" fill="#fde047" stroke="#f59e0b" stroke-width="3"/><circle cx="46" cy="44" r="5" fill="#f97316"/><circle cx="58" cy="46" r="5" fill="#ec4899"/><text x="195" y="44" text-anchor="middle" font-size="16" font-weight="900" fill="#fef08a">FESTIVAL SWEETS!</text><text x="195" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Alpu Mami brings mithai</text>`}
    ${stamped ? `<rect x="86" y="20" width="148" height="44" rx="22" fill="#fde047" stroke="#fff" stroke-width="3"/><text x="160" y="48" text-anchor="middle" font-size="18" font-weight="900" fill="#7c2d12">★ SO KIND! ★</text>` : ""}
  </svg>`;
}

function famDiwaliSkyline(litCount, totalCount){
  const houses = Array.from({ length: totalCount }, (_, i) => {
    const x = 18 + i * (460 / totalCount);
    const w = Math.min(68, (440 / totalCount) - 8);
    const lit = i < litCount;
    return `<g>
      <rect x="${x}" y="44" width="${w}" height="68" rx="4" fill="#9a3412" stroke="#431407" stroke-width="2"/>
      <polygon points="${x - 4},44 ${x + w / 2},24 ${x + w + 4},44" fill="#312e81" stroke="#fde047" stroke-width="1.5"/>
      <rect x="${x + 10}" y="54" width="${w - 20}" height="22" rx="3" fill="${lit ? "#fde047" : "#1e293b"}"/>
      <circle cx="${x + w / 2}" cy="96" r="6" fill="${lit ? "#fb923c" : "#334155"}"/>
    </g>`;
  }).join("");
  return `<div class="fam-skyline-box"><svg viewBox="0 0 500 116" aria-hidden="true">
    <rect width="500" height="116" fill="#1e1b4b"/>
    <circle cx="445" cy="24" r="14" fill="#fef08a"/><circle cx="451" cy="21" r="12" fill="#1e1b4b"/>
    <circle cx="80" cy="18" r="2.2" fill="#fde047"/><circle cx="210" cy="14" r="2.5" fill="#fde047"/><circle cx="330" cy="22" r="2" fill="#fde047"/>
    <rect x="462" y="28" width="18" height="84" fill="#334155"/><polygon points="462,28 471,10 480,28" fill="#475569"/><circle cx="471" cy="40" r="5" fill="#fde047"/>
    ${houses}
  </svg></div>`;
}

function famPitchScene(swinging){
  return `<svg viewBox="0 0 460 128" aria-hidden="true">
    <rect x="30" y="42" width="400" height="44" rx="14" fill="#fde68a" opacity=".82"/>
    <path d="M52 46v36M60 46v36M68 46v36" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="50" y="44" width="20" height="4" fill="#92400e"/>
    <circle cx="94" cy="42" r="11" fill="#fdba74" stroke="#78350f" stroke-width="2.5"/>
    <path d="M84 54h20l4 28H80z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
    <g transform="${swinging ? "translate(375,58) rotate(-42)" : "translate(375,58) rotate(12)"}">
      <rect x="-4" y="0" width="9" height="34" rx="3" fill="#d97706" stroke="#78350f" stroke-width="2"/>
    </g>
    <circle cx="404" cy="42" r="11" fill="#fdba74" stroke="#78350f" stroke-width="2.5"/>
    <path d="M394 54h20l4 28h-28z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>
    <path d="M424 46v36M432 46v36M440 46v36" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`;
}

/* ---- Family 1: Avyan's Sparkly Morning (Scrub Teeth, Soap Bubbles, Jumper, Porridge, Bag) ---- */
function startFmorning(stage, { finish }){
  const big = level() === "big";
  const phases = big ? ["brush", "wash", "dress", "eat", "bag"] : ["brush", "wash", "dress", "eat"];
  const spotsInit = big
    ? [[35, 59], [45, 59], [55, 59], [65, 59], [50, 75]]
    : [[36, 59], [46, 59], [56, 59], [65, 75]];
  let phaseIdx = 0, alive = true, spots = [...spotsInit], bubbles = big ? 5 : 4, spoons = 3, bagNeed = 2, scrubbing = false;
  setDots(0, phases.length);

  function advance(){
    phaseIdx++; setDots(phaseIdx, phases.length); sfxGood();
    const r = stage.getBoundingClientRect();
    burst(stage, r.width / 2, r.height * .4);
    if (phaseIdx >= phases.length){
      alive = false;
      feedback("Sparkling clean, dressed & fuelled up for London school, Avyan!");
      gameTimeout(finish, 800);
      return;
    }
    const next = phases[phaseIdx];
    const clip = next === "wash" ? "fam-morn-wash" : next === "bag" ? "fam-morn-bag" : "fam-morn-dress";
    famSayStep(clip);
    render();
  }

  function render(){
    if (!alive) return;
    const p = phases[phaseIdx];
    if (p === "brush"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Step 1/${phases.length}: Scrub all <strong>${spots.length}</strong> fuzzy spots off Avyan's teeth!`, "fam-morn-brush")}
        <div class="fam-scene-card">
          <div class="fam-scrub-area" data-brushzone="1">
            ${famAvyanScene("teeth")}
            ${spots.map(([x, y], i) => `<button type="button" class="fam-germ-spot" data-toothspot="${i}" style="left:${x}%;top:${y}%;">★</button>`).join("")}
            <div class="fam-brush-cursor" data-brushcur="1" style="left:22%;top:28%;">${famPropSvg("brush")}</div>
          </div>
          <div style="font-weight:900;color:#fde68a;font-size:.9rem;">Drag toothbrush or tap yellow spots (${spotsInit.length - spots.length}/${spotsInit.length} sparkling)</div>
        </div>
      </div>`;
      famBindSpeak(stage);
      const zone = $("[data-brushzone]", stage), curEl = $("[data-brushcur]", stage);
      const cleanIdx = idx => {
        if (!alive || idx < 0 || idx >= spots.length) return;
        spots.splice(idx, 1); sfxPop(spots.length);
        if (spots.length <= 0){ feedback("Sparkling bright teeth!"); advance(); }
        else render();
      };
      $$("[data-toothspot]", stage).forEach(b => b.addEventListener("click", () => cleanIdx(Number(b.dataset.toothspot))));
      zone.onpointerdown = e => { scrubbing = true; if (zone.setPointerCapture) try { zone.setPointerCapture(e.pointerId); } catch (err) {} };
      zone.onpointerup = zone.onpointercancel = () => { scrubbing = false; };
      zone.onpointermove = e => {
        if (!alive) return;
        const zr = zone.getBoundingClientRect();
        const px = ((e.clientX - zr.left) / zr.width) * 100, py = ((e.clientY - zr.top) / zr.height) * 100;
        if (curEl){ curEl.style.left = `${Math.max(10, Math.min(90, px))}%`; curEl.style.top = `${Math.max(12, Math.min(88, py))}%`; }
        if (!scrubbing) return;
        const hit = $$("[data-toothspot]", stage).findIndex(el => {
          const er = el.getBoundingClientRect();
          return Math.hypot(e.clientX - (er.left + er.width / 2), e.clientY - (er.top + er.height / 2)) < 34;
        });
        if (hit >= 0) cleanIdx(hit);
      };
      return;
    }

    if (p === "wash"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Step 2/${phases.length}: Pop all <strong>${bubbles}</strong> soap bubbles to wash hands clean!`, "fam-morn-wash")}
        <div class="fam-scene-card">
          <div style="width:170px;height:108px;">${famAvyanScene("hands")}</div>
          <div class="xstem-controls">
            ${Array.from({ length: bubbles }, (_, i) => `<button type="button" class="fam-soap-bubble" data-washbub="${i}">Soap!</button>`).join("")}
          </div>
        </div>
      </div>`;
      famBindSpeak(stage);
      $$("[data-washbub]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        bubbles--; sfxPop(bubbles);
        if (bubbles <= 0){ feedback("Soapy clean hands!"); advance(); }
        else render();
      }));
      return;
    }

    if (p === "dress"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Step 3/${phases.length}: Tap Avyan's warm <strong>Blue School Jumper</strong> to get dressed!`, "fam-morn-dress")}
        <div class="fam-scene-card" style="flex-direction:row;justify-content:center;flex-wrap:wrap;">
          <div style="width:130px;height:118px;">${famAvyanScene("morning", { dressed: false })}</div>
          <div class="xstem-controls">
            <button type="button" class="fam-card-btn" data-dress="jumper">${famPropSvg("jumper")}<span>School Jumper</span></button>
            ${big ? `<button type="button" class="fam-card-btn" data-dress="tv">${famPropSvg("tv")}<span>Cartoons First</span></button>` : ""}
          </div>
        </div>
      </div>`;
      famBindSpeak(stage);
      $$("[data-dress]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        if (b.dataset.dress === "tv"){
          xWiggle(b); sfxGentle();
          famSayStep("fam-morn-tv");
          feedback(FAM_VOICE_COPY["fam-morn-tv"]);
          return;
        }
        feedback("Smart blue London school jumper on!");
        advance();
      }));
      return;
    }

    if (p === "eat"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Step 4/${phases.length}: Eat <strong>${spoons}</strong> warm spoons of healthy porridge!`, "fam-morn-dress")}
        <div class="fam-scene-card">
          <div style="width:132px;height:120px;">${famAvyanScene("morning", { dressed: true })}</div>
          <button type="button" class="big-btn primary" data-spoon="1" style="background:#f59e0b;color:#1e1b4b;box-shadow:0 6px 0 #b45309;">Eat Warm Porridge (${spoons} left)</button>
        </div>
      </div>`;
      famBindSpeak(stage);
      $("[data-spoon]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        spoons--; sfxPop(3 - spoons);
        if (spoons <= 0){ feedback("Yummy warm breakfast done!"); advance(); }
        else render();
      });
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Step 5/${phases.length}: Pack <strong>${bagNeed}</strong> school items into Avyan's bag!`, "fam-morn-bag")}
      <div class="fam-choice-grid">
        <button type="button" class="fam-card-btn ${bagNeed < 2 ? "is-done" : ""}" data-pack="bottle" ${bagNeed < 2 ? "disabled" : ""}>${famPropSvg("bottle")}<span>Water Bottle</span></button>
        <button type="button" class="fam-card-btn" data-pack="tiffin">${famFoodSvg("roti")}<span>Lunch Tiffin</span></button>
        <button type="button" class="fam-card-btn" data-pack="cape">${famPropSvg("cape")}<span>Play Cape</span></button>
      </div>
    </div>`;
    famBindSpeak(stage);
    $$("[data-pack]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      if (b.dataset.pack === "cape"){
        xWiggle(b); sfxGentle();
        feedback("Leave toy capes at home — pack Water Bottle & Tiffin!");
        return;
      }
      b.disabled = true; b.classList.add("is-done");
      bagNeed--; sfxPop(bagNeed);
      if (bagNeed <= 0) advance();
    }));
  }

  render();
  famSayStep("fam-morn-brush", true);
  feedback("Scrub teeth, pop soap bubbles, wear school jumper & eat breakfast!");
  onCleanup(() => { alive = false; });
}

/* ---- Family 2: London Red Bus Ride (Interactive Zebra Crossing + Drive Red Double-Decker!) ---- */
function startFbus(stage, { finish }){
  const big = level() === "big";
  const trips = TUNING.fbusTrips[level()];
  const stops = [
    { id: "school", lbl: "Reception School", clip: "fam-bus-drive1", clue: "Avyan & Daddy Abhi are riding to morning Reception School!" },
    { id: "park",   lbl: "Hyde Park Swings", clip: "fam-bus-drive2", clue: "Time to steer the red bus to Hyde Park swings!" },
    { id: "nani",   lbl: "Nani & Nana's House", clip: "fam-bus-drive3", clue: "Final trip to Nani & Nana's house for warm dal!" },
  ];
  let trip = 0, sub = "cross", light = "red", alive = true, raf = 0, lastTs = 0, busLane = 0, dist = 0, obs = [], spawnT = 0, bumpLock = 0;
  setDots(0, trips * 2);

  function startDrive(){
    sub = "drive"; busLane = 0; dist = 0; obs = []; spawnT = 0.25; bumpLock = 0; lastTs = 0;
    const stop = stops[trip % stops.length];
    famSayStep(stop.clip);
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Drive to <strong>${stop.lbl}</strong>! Steer the Red Bus around cones!`, stop.clip)}
      <div class="xgauge-track"><div class="xgauge-fill" data-busbar="1" style="width:0%;background:linear-gradient(90deg,#ef4444,#22c55e);"></div></div>
      <div class="fam-bus-road" data-busroad="1">
        <div class="fam-bus-lane" data-lane="0"></div>
        <div class="fam-bus-lane" data-lane="1"></div>
        <div class="fam-bus-hero" data-bushero="1" style="top:12px;">${famLondonBusSvg()}</div>
        <div class="fam-bus-goal">${famLandmarkSvg(stop.id)}<span>${stop.lbl}</span></div>
        <div data-busobs="1"></div>
      </div>
      <div class="xstem-controls">
        <button type="button" class="xstem-btn" data-steer="0">⬆ Top Lane</button>
        <button type="button" class="xstem-btn" data-steer="1">⬇ Bottom Lane</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    const barEl = $("[data-busbar]", stage), heroEl = $("[data-bushero]", stage), obsWrap = $("[data-busobs]", stage);
    const setLane = ln => {
      if (!alive || sub !== "drive") return;
      busLane = ln; sfxPop(ln);
      if (heroEl) heroEl.style.top = busLane === 0 ? "12px" : "80px";
    };
    $$("[data-steer]", stage).forEach(b => b.addEventListener("click", () => setLane(Number(b.dataset.steer))));
    $$("[data-lane]", stage).forEach(l => l.addEventListener("click", () => setLane(Number(l.dataset.lane))));

    function loop(ts){
      if (!alive || sub !== "drive") return;
      const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
      lastTs = ts;
      if (bumpLock > 0) bumpLock = Math.max(0, bumpLock - dt);
      else dist = Math.min(100, dist + dt * 24);
      if (barEl) barEl.style.width = `${Math.round(dist)}%`;

      spawnT -= dt;
      if (spawnT <= 0 && dist < 85){
        spawnT = big ? 1.05 : 1.3;
        obs.push({ x: 84, lane: Math.random() < .5 ? 0 : 1, kind: Math.random() < .42 ? "star" : "cone" });
      }
      obs.forEach(o => { o.x -= dt * (big ? 58 : 44); });
      obs = obs.filter(o => {
        if (o.x >= 10 && o.x <= 28 && o.lane === busLane){
          if (o.kind === "star"){ dist = Math.min(100, dist + 14); sfxPop(2); }
          else { bumpLock = 0.28; dist = Math.max(0, dist - 6); sfxGentle(); feedback("Whoa! Switch lanes to steer around orange cones!"); }
          return false;
        }
        return o.x > -10;
      });
      if (obsWrap){
        obsWrap.innerHTML = obs.map(o => `<div class="fam-bus-obs" style="left:${o.x}%;top:${o.lane === 0 ? 25 : 75}%;">${
          o.kind === "star"
            ? `<svg viewBox="0 0 40 40"><polygon points="20,4 24,14 35,14 26,21 29,32 20,25 11,32 14,21 5,14 16,14" fill="#fde047" stroke="#b45309" stroke-width="2"/></svg>`
            : `<svg viewBox="0 0 40 40"><polygon points="20,4 32,34 8,34" fill="#f97316" stroke="#7c2d12" stroke-width="2.5"/><rect x="6" y="33" width="28" height="4" rx="2" fill="#fff"/></svg>`
        }</div>`).join("");
      }
      if (dist >= 100){
        cancelAnimationFrame(raf); trip++; setDots(trip * 2, trips * 2); sfxGood();
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .4);
        if (trip >= trips){
          alive = false;
          feedback("Ding ding! Safe London Red Bus trips completed with Daddy Abhi!");
          gameTimeout(finish, 800);
          return;
        }
        sub = "cross"; light = "red";
        gameTimeout(() => { render(); famSayStep("fam-bus-look"); }, 650);
        return;
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
  }

  function render(){
    if (!alive || sub !== "cross") return;
    const stop = stops[trip % stops.length];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Trip ${trip + 1}/${trips}: <strong>${stop.clue}</strong>`, light === "green" ? "fam-bus-oyster" : "fam-bus-look")}
      <div class="fam-cross-road">
        <div class="fam-zebra-stripes"></div>
        <div style="position:absolute;left:16px;top:8px;width:54px;height:54px;">${crewArt("abhi")}</div>
        <div style="position:absolute;right:14px;top:10px;padding:6px 12px;border-radius:14px;font-weight:900;font-size:.82rem;color:#fff;background:${light === "green" ? "#16a34a" : "#dc2626"};border:2px solid #fff;">
          ${light === "green" ? "GREEN MAN · GO!" : "RED MAN · WAIT"}
        </div>
        <div class="fam-pass-car" style="left:${light === "green" ? "12%" : "58%"};">${famLondonBusSvg()}</div>
      </div>
      <div class="xstem-controls">
        <button type="button" class="xstem-btn" data-look="1">1. Look Left &amp; Right</button>
        <button type="button" class="xstem-btn ${light === "green" ? "is-active" : ""}" data-oyster="1">2. Tap Oyster &amp; Drive Bus!</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    $("[data-look]", stage)?.addEventListener("click", () => {
      if (!alive || sub !== "cross") return;
      light = "green"; sfxBell(880);
      famSayStep("fam-bus-oyster");
      feedback("Cars stopped! Now tap Oyster Card to board & drive!");
      render();
    });
    $("[data-oyster]", stage)?.addEventListener("click", () => {
      if (!alive || sub !== "cross") return;
      if (light !== "green"){
        xWiggle($("[data-oyster]", stage)); sfxGentle();
        famSayStep("fam-bus-look");
        feedback("Look Left & Right first to wait for the Green Man!");
        return;
      }
      setDots(trip * 2 + 1, trips * 2); sfxPop(2);
      startDrive();
    });
  }

  render();
  famSayStep("fam-bus-look", true);
  feedback("Look Left & Right at the Zebra Crossing, tap Oyster, and drive the Red Bus!");
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); });
}

/* ---- Family 3: Mummy Nancy's Sink Scrub & Steel Tiffin Box ---- */
function startFkitchen(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.fkitchenRounds[level()];
  const foods = [
    { id: "roti",   lbl: "Roti & Dal", healthy: true },
    { id: "mango",  lbl: "Mango Slices", healthy: true },
    { id: "cuke",   lbl: "Crunchy Cucumber", healthy: true },
    { id: "paneer", lbl: "Paneer & Rice", healthy: true },
    { id: "cola",   lbl: "Fizzy Soda", healthy: false },
    { id: "candy",  lbl: "Sticky Candy", healthy: false },
  ];
  let round = 0, handsClean = false, germSpots = big ? [[36, 62], [48, 54], [60, 62], [44, 72], [58, 74]] : [[38, 60], [50, 56], [62, 62], [50, 74]];
  let packed = [], alive = true, scrubbing = false;
  const needFood = 3;
  setDots(0, rounds + 1);

  function render(){
    if (!alive) return;
    if (!handsClean){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Clean Hands First! Scrub all <strong>${germSpots.length}</strong> germs at Mummy Nancy's sink!`, "fam-kit-soap")}
        <div class="fam-scene-card">
          <div class="fam-scrub-area" data-ksink="1">
            ${famAvyanScene("hands")}
            ${germSpots.map(([x, y], i) => `<button type="button" class="fam-germ-spot" data-kspot="${i}" style="left:${x}%;top:${y}%;background:radial-gradient(circle,#c084fc,#9333ea);color:#fff;">🦠</button>`).join("")}
          </div>
          <div style="font-weight:900;color:#bae6fd;font-size:.88rem;">Swipe or tap every germ under the warm water!</div>
        </div>
      </div>`;
      famBindSpeak(stage);
      const sink = $("[data-ksink]", stage);
      const popGerm = idx => {
        if (!alive || idx < 0 || idx >= germSpots.length) return;
        germSpots.splice(idx, 1); sfxPop(germSpots.length);
        if (germSpots.length <= 0){
          handsClean = true; setDots(1, rounds + 1); sfxGood();
          famSayStep("fam-kit-pack");
          feedback("Clean hands! Now fill Avyan's steel tiffin box!");
        }
        render();
      };
      $$("[data-kspot]", stage).forEach(b => b.addEventListener("click", () => popGerm(Number(b.dataset.kspot))));
      sink.onpointerdown = e => { scrubbing = true; if (sink.setPointerCapture) try { sink.setPointerCapture(e.pointerId); } catch (err) {} };
      sink.onpointerup = sink.onpointercancel = () => { scrubbing = false; };
      sink.onpointermove = e => {
        if (!alive || !scrubbing || handsClean) return;
        const hit = $$("[data-kspot]", stage).findIndex(el => {
          const er = el.getBoundingClientRect();
          return Math.hypot(e.clientX - (er.left + er.width / 2), e.clientY - (er.top + er.height / 2)) < 34;
        });
        if (hit >= 0) popGerm(hit);
      };
      return;
    }

    const clip = round > 0 ? "fam-kit-round2" : "fam-kit-pack";
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Tiffin Box ${round + 1}/${rounds}: Pack <strong>${needFood}</strong> healthy Indian foods (${packed.length}/${needFood})!`, clip)}
      <div class="fam-tiffin-tray">
        ${[0, 1, 2].map(idx => {
          const fid = packed[idx];
          const f = fid && foods.find(x => x.id === fid);
          return `<div class="fam-tiffin-slot ${f ? "filled" : ""}">${f ? `${famFoodSvg(f.id)}<span>${f.lbl}</span>` : `<span>Slot ${idx + 1}</span>`}</div>`;
        }).join("")}
      </div>
      <div class="fam-choice-grid">
        ${shuffle([...foods]).map(f => {
          const used = packed.includes(f.id);
          return `<button type="button" class="fam-card-btn ${used ? "is-done" : ""}" data-food="${f.id}" ${used ? "disabled" : ""}>${famFoodSvg(f.id)}<span>${f.lbl}</span></button>`;
        }).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    $$("[data-food]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      const f = foods.find(x => x.id === b.dataset.food);
      if (!f.healthy){
        xWiggle(b); sfxGentle();
        famSayStep("fam-kit-junk");
        feedback("Too much sugar! Pick healthy homemade food with Mummy Nancy!");
        return;
      }
      packed.push(f.id); sfxPop(packed.length);
      if (packed.length >= needFood){
        round++; setDots(1 + round, rounds + 1);
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .4); sfxGood();
        if (round >= rounds){
          alive = false;
          feedback("Delicious Indian tiffin box packed with love by Mummy Nancy!");
          gameTimeout(finish, 800);
          return;
        }
        packed = [];
        famSayStep("fam-kit-round2");
        feedback("Tiffin 1 packed! Fill one more healthy lunch box!");
        gameTimeout(render, 650);
        return;
      }
      render();
    }));
  }

  render();
  famSayStep("fam-kit-soap", true);
  feedback("Wash away germs with warm soap before packing Mummy Nancy's tiffin!");
  onCleanup(() => { alive = false; });
}

/* ---- Family 4: Avyan's Visual Family Tree (3-Generation Tree + Mama/Mami/Nani/Nana/Dada + Audio) ---- */
function startFtree(stage, { finish }){
  const totalQ = TUNING.ftreeQuestions[level()];
  const questions = shuffle([
    { clip: "ftree-q-avyan", prompt: "Tap Avyan, the cheerful 5-year-old boy living in London!", ans: "avyan", note: "Avyan loves buses, cricket & visiting family!" },
    { clip: "ftree-q-mama",  prompt: "Who is Mummy Nancy's brother (Avyan's Mama)?", ans: "ishumama", note: "Yes! Ishu Mama is Mummy Nancy's brother!" },
    { clip: "ftree-q-mami",  prompt: "Who is Ishu Mama's kind wife (Avyan's Mami)?", ans: "alpumami", note: "Yes! Alpu Mami is Ishu Mama's wife!" },
    { clip: "ftree-q-nani",  prompt: "Tap Mummy Nancy's sweet mum (Avyan's Nani)!", ans: "nani", note: "Yes! Nani is Mummy's mum!" },
    { clip: "ftree-q-nana",  prompt: "Tap Mummy Nancy's wise dad (Avyan's Nana)!", ans: "nana", note: "Yes! Nana is Mummy's dad!" },
    { clip: "ftree-q-dada",  prompt: "Tap Daddy Abhi's loving dad (Avyan's Dada)!", ans: "dada", note: "Yes! Dada is Daddy Abhi's dad!" },
    { clip: "ftree-q-nancy", prompt: "Tap Avyan's loving Mummy in London!", ans: "nancy", note: "Yes! Mummy Nancy cares for Avyan in London!" },
    { clip: "ftree-q-abhi",  prompt: "Tap Avyan's caring Daddy in London!", ans: "abhi", note: "Yes! Daddy Abhi rides red buses with Avyan!" },
  ]).slice(0, totalQ);

  let qIdx = 0, alive = true, hitId = "";
  setDots(0, totalQ);

  const nodeBtn = (id, label, cls = "") => `<button type="button" class="ftree-node ${cls} ${hitId === id ? "is-hit" : ""}" data-fam="${id}">
    ${crewArt(id)}<span>${label}</span>
  </button>`;

  function render(isInitial = false){
    if (!alive) return;
    const q = questions[qIdx];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Puzzle ${qIdx + 1}/${totalQ}: <strong>${q.prompt}</strong>`, q.clip)}
      <div class="ftree-map">
        <div class="ftree-sides">
          <div class="ftree-side-pill is-mum">Mummy Nancy's Side (Nana · Nani · Mama · Mami)</div>
          <div class="ftree-side-pill is-dad">Daddy Abhi's Side</div>
        </div>
        <div class="ftree-tier">
          ${nodeBtn("nana", "Nana")}
          ${nodeBtn("nani", "Nani")}
          <div class="ftree-root-tag">Nana ♥ Nani<br>Parents</div>
          ${nodeBtn("dada", "Dada")}
        </div>
        <svg class="ftree-wires" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 0 V7 H150 V0" fill="none" stroke="#fbbf24" stroke-width="3"/>
          <path d="M100 7 V15 H250 V24" fill="none" stroke="#fbbf24" stroke-width="3"/>
          <path d="M150 15 V24" fill="none" stroke="#fbbf24" stroke-width="3"/>
          <path d="M50 24 H150" fill="none" stroke="#f472b6" stroke-width="3" stroke-dasharray="4 3"/>
          <path d="M350 0 V24" fill="none" stroke="#38bdf8" stroke-width="3"/>
        </svg>
        <div class="ftree-tier">
          ${nodeBtn("alpumami", "Alpu Mami")}
          ${nodeBtn("ishumama", "Ishu Mama")}
          ${nodeBtn("nancy", "Nancy")}
          ${nodeBtn("abhi", "Abhi")}
        </div>
        <svg class="ftree-wires" viewBox="0 0 400 22" preserveAspectRatio="none" aria-hidden="true">
          <path d="M250 0 V8 H350 V0" fill="none" stroke="#f472b6" stroke-width="3"/>
          <path d="M300 8 V22" fill="none" stroke="#fde047" stroke-width="3.5"/>
        </svg>
        <div class="ftree-tier">
          <div class="ftree-root-tag" style="grid-column:1 / 3;text-align:right;padding-right:8px;">Nancy ♥ Abhi<br>London Parents →</div>
          ${nodeBtn("avyan", "Avyan (Age 5 · London)", "is-avyan")}
        </div>
      </div>
    </div>`;
    famBindSpeak(stage);
    famSayStep(q.clip, isInitial);

    $$("[data-fam]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || hitId) return;
      if (b.dataset.fam !== q.ans){
        xWiggle(b); sfxGentle();
        famSayStep(q.clip);
        feedback(`Follow the tree lines! ${q.prompt}`);
        return;
      }
      hitId = q.ans; qIdx++; setDots(qIdx, totalQ);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4); sfxBell(660 + qIdx * 65);
      feedback(q.note);
      b.classList.add("is-hit");
      if (qIdx >= totalQ){
        alive = false;
        feedback("Amazing! You traced both Mummy Nancy's side and Daddy Abhi's side!");
        gameTimeout(finish, 850);
        return;
      }
      gameTimeout(() => { hitId = ""; render(false); }, 650);
    }));
  }

  render(true);
  feedback("Follow the gold and blue tree lines linking Nana, Nani, Mama, Mami, Nancy, Abhi, Dada & Avyan!");
  onCleanup(() => { alive = false; });
}

/* ---- Family 5: Namaste & Kind Manners (Illustrated Storybook Scenes + Spoken Prompts) ---- */
function startFnamaste(stage, { finish }){
  const totalR = TUNING.fnamasteRounds[level()];
  const cases = [
    { clip: "fnam-q-1", scene: "door", ask: "Nani, Nana & Dada arrive at our London door! How do we greet elders?",
      opts: [{ id: "namaste", lbl: "Say Namaste!", ok: true }, { id: "hide", lbl: "Hide Away", ok: false }, { id: "shout", lbl: "Shout Loudly", ok: false }] },
    { clip: "fnam-q-2", scene: "boots", ask: "Muddy wellies after rainy London puddles! Where do wet boots belong?",
      opts: [{ id: "rack", lbl: "Hallway Shoe Rack", ok: true }, { id: "mudrug", lbl: "Clean Rug", ok: false }, { id: "throw", lbl: "Toss Anywhere", ok: false }] },
    { clip: "fnam-q-3", scene: "dinner", ask: "Mummy Nancy serves warm dal & roti! What polite habit do we show?",
      opts: [{ id: "thanks", lbl: "Say Thank You!", ok: true }, { id: "push", lbl: "Push Plate", ok: false }, { id: "silent", lbl: "Stay Quiet", ok: false }] },
    { clip: "fnam-q-4", scene: "park", ask: "A friend in Hyde Park asks for a turn with our cricket bat!",
      opts: [{ id: "share", lbl: "Share & Take Turns", ok: true }, { id: "run", lbl: "Run Away", ok: false }, { id: "refuse", lbl: "Say No!", ok: false }] },
    { clip: "fnam-q-5", scene: "sweets", ask: "Alpu Mami brings homemade festival sweets! Who do we offer first?",
      opts: [{ id: "elders", lbl: "Elders First 🙏", ok: true }, { id: "greedy", lbl: "Eat All Alone", ok: false }, { id: "trash", lbl: "Drop Wrappers", ok: false }] },
  ].slice(0, totalR);
  let rIdx = 0, stamped = false, alive = true;
  setDots(0, totalR);

  function render(isInitial = false){
    if (!alive) return;
    const c = cases[rIdx];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Kindness ${rIdx + 1}/${totalR}: <strong>${c.ask}</strong>`, c.clip)}
      ${famNamasteSceneSvg(c.scene, stamped)}
      <div class="fam-choice-grid">
        ${shuffle([...c.opts]).map(opt => `<button type="button" class="fam-card-btn" data-man="${opt.ok ? "ok" : "no"}">
          ${famPropSvg(opt.id)}<span>${opt.lbl}</span>
        </button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (!stamped) famSayStep(c.clip, isInitial);

    $$("[data-man]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || stamped) return;
      if (b.dataset.man !== "ok"){
        xWiggle(b); sfxGentle();
        famSayStep("fnam-bad");
        feedback(FAM_VOICE_COPY["fnam-bad"]);
        return;
      }
      stamped = true;
      render(false);
      rIdx++; setDots(rIdx, totalR); sfxGood();
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4);
      if (rIdx >= totalR){
        alive = false;
        feedback("Namaste! What wonderful respect, sharing & kind manners!");
        gameTimeout(finish, 800);
        return;
      }
      gameTimeout(() => { stamped = false; render(false); }, 650);
    }));
  }

  render(true);
  feedback("Look at each storybook scene, listen, and choose the kind habit!");
  onCleanup(() => { alive = false; });
}

/* ---- Family 6: Interactive Room Tidy + Dress Avyan for London Rain ---- */
function startFtidy(stage, { finish }){
  const big = level() === "big";
  const chores = [
    { id: "book",   item: "Storybook",  need: "shelf" },
    { id: "bus",    item: "Red Bus Toy", need: "toybox" },
    { id: "jumper", item: "School Jumper", need: "wardrobe" },
    { id: "apple",  item: "Apple Core", need: "compost" },
  ].slice(0, big ? 4 : 3);
  const zones = [
    { id: "shelf", lbl: "Bookshelf" },
    { id: "toybox", lbl: "Toy Box" },
    { id: "wardrobe", lbl: "Wardrobe" },
    { id: "compost", lbl: "Compost Bin" },
  ];
  const rainItems = [
    { id: "coat", lbl: "Raincoat", need: true },
    { id: "boots", lbl: "Rain Wellies", need: true },
    { id: "umb", lbl: "Umbrella", need: true },
    { id: "shades", lbl: "Flip-Flops", need: false },
  ];
  let phase = "tidy", remaining = [...chores], activeId = chores[0].id, worn = [], doneDots = 0, alive = true;
  const totalDots = chores.length + 4;
  setDots(0, totalDots);

  function render(isInitial = false){
    if (!alive) return;
    if (phase === "tidy"){
      const cur = remaining.find(c => c.id === activeId) || remaining[0];
      activeId = cur.id;
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Tidy with Dada (${chores.length - remaining.length}/${chores.length}): Tap a room item, then its Home Bin!`, "fam-tidy-room")}
        <div class="fam-room-floor">
          ${remaining.map(c => `<button type="button" class="fam-card-btn ${c.id === activeId ? "is-active" : ""}" data-mess="${c.id}" style="min-width:96px;min-height:86px;flex:0 1 auto;">
            ${famPropSvg(c.id)}<span>${c.item}</span>
          </button>`).join("")}
        </div>
        <div class="fam-choice-grid" style="grid-template-columns:repeat(auto-fit,minmax(108px,1fr));">
          ${zones.map(z => `<button type="button" class="fam-card-btn" data-zone="${z.id}">${famPropSvg(z.id)}<span>${z.lbl}</span></button>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInitial) famSayStep("fam-tidy-room", true);

      $$("[data-mess]", stage).forEach(b => b.addEventListener("click", () => {
        activeId = b.dataset.mess; sfxPop(1); render(false);
      }));
      $$("[data-zone]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        const item = remaining.find(x => x.id === activeId);
        if (b.dataset.zone !== item.need){
          xWiggle(b); sfxGentle();
          feedback(`Where does ${item.item} live? Try ${zones.find(z => z.id === item.need).lbl}!`);
          return;
        }
        remaining = remaining.filter(x => x.id !== item.id);
        doneDots++; setDots(doneDots, totalDots); sfxPop(doneDots);
        if (remaining.length <= 0){
          phase = "rain"; sfxGood();
          famSayStep("fam-tidy-rain");
          feedback("Bedroom spotless! Now dress Avyan for rainy London weather!");
          render(false);
          return;
        }
        activeId = remaining[0].id;
        render(false);
      }));
      return;
    }

    const readyRain = worn.length >= 3;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(readyRain ? "Avyan is snug & dry! Tap the puddle to splash happily to school!" : `Rainy London Walk! Dress Avyan (${worn.length}/3):`, "fam-tidy-rain")}
      <div class="fam-scene-card" style="background:linear-gradient(180deg,rgba(56,189,248,.22),rgba(30,58,138,.45));">
        <div style="width:146px;height:132px;">${famAvyanScene("rain", { worn })}</div>
        ${readyRain ? `<button type="button" class="big-btn primary" data-puddle="1" style="background:#0284c7;box-shadow:0 6px 0 #075985;">Splash Across Puddles!</button>` : `
          <div class="fam-choice-grid" style="grid-template-columns:repeat(2,minmax(112px,1fr));">
            ${rainItems.map(it => {
              const done = worn.includes(it.id);
              return `<button type="button" class="fam-card-btn ${done ? "is-done" : ""}" data-rain="${it.id}" ${done ? "disabled" : ""}>${famPropSvg(it.id)}<span>${it.lbl}</span></button>`;
            }).join("")}
          </div>
        `}
      </div>
    </div>`;
    famBindSpeak(stage);
    $("[data-puddle]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      alive = false; setDots(totalDots, totalDots); sfxGood();
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4);
      feedback("Splash splash! Warm, dry & polite with Dada!");
      gameTimeout(finish, 800);
    });
    $$("[data-rain]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      const it = rainItems.find(x => x.id === b.dataset.rain);
      if (!it.need){
        xWiggle(b); sfxGentle();
        famSayStep("fam-tidy-flipflop");
        feedback(FAM_VOICE_COPY["fam-tidy-flipflop"]);
        return;
      }
      worn.push(it.id); doneDots++; setDots(doneDots, totalDots); sfxPop(worn.length);
      render(false);
    }));
  }

  render(true);
  feedback("Put away every room item with Dada, then dress Avyan for London rain!");
  onCleanup(() => { alive = false; });
}

/* ---- Family 7: Ishu Mama's Pitch Cricket & Brass Kettle Masala Chai ---- */
function startFmama(stage, { finish }){
  const big = level() === "big";
  const needRuns = TUNING.fmamaRuns[level()];
  let runs = 0, phase = "cricket", ballX = 12, dir = 1, alive = true, raf = 0, lastTs = 0, chaiPct = 0, shotBanner = "";
  setDots(0, needRuns + 3);

  function render(){
    if (!alive) return;
    if (phase === "chai"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Match won! Pour warm Masala Chai for Ishu Mama & Daddy Abhi (${Math.round(chaiPct)}%)!`, "fam-mama-chai")}
        <div class="fam-chai-bar">
          <div class="fam-chai-cup"><div class="fam-mug-fill-box"><div class="fam-mug-tea" style="height:${chaiPct}%;"></div></div><span>Ishu Mama</span></div>
          <div style="width:76px;height:76px;">${crewArt("ishumama")}</div>
          <div class="fam-chai-cup"><div class="fam-mug-fill-box"><div class="fam-mug-tea" style="height:${chaiPct}%;"></div></div><span>Daddy Abhi</span></div>
        </div>
        <button type="button" class="big-btn primary" data-chai="1" style="background:#d97706;box-shadow:0 6px 0 #92400e;">Pour Masala Chai!</button>
      </div>`;
      famBindSpeak(stage);
      $("[data-chai]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        chaiPct = Math.min(100, chaiPct + 34);
        sfxPop(Math.round(chaiPct / 30));
        const pours = Math.round(chaiPct / 34);
        setDots(needRuns + pours, needRuns + 3);
        if (chaiPct >= 100){
          alive = false; setDots(needRuns + 3, needRuns + 3); sfxGood();
          const r = stage.getBoundingClientRect();
          burst(stage, r.width / 2, r.height * .4);
          feedback("Cheers! Warm cardamom chai & big boundaries with Ishu Mama!");
          gameTimeout(finish, 800);
          return;
        }
        render();
      });
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Score: <strong>${runs}/${needRuns} Runs</strong>! Swing when the ball enters the Green Zone!`, "fam-mama-bowl")}
      <div class="fam-pitch">
        <div data-pitchsvg="1" style="width:100%;height:100%;">${famPitchScene(false)}</div>
        <div class="fam-pitch-ball" data-pitchball="1" style="left:${ballX}%;"></div>
        ${shotBanner ? `<div class="fam-shot-pop">${shotBanner}</div>` : ""}
      </div>
      <div class="xtemp-track" style="height:30px;">
        <div class="xtemp-zone" style="left:${big ? 42 : 35}%;width:${big ? 26 : 36}%;"></div>
        <div class="xtemp-marker" data-barball="1" style="left:${ballX}%;width:16px;height:16px;border-radius:50%;top:4px;background:#ef4444;"></div>
      </div>
      <button type="button" class="big-btn primary" data-swing="1" style="background:#16a34a;box-shadow:0 6px 0 #14532d;">SWING BAT!</button>
    </div>`;
    famBindSpeak(stage);
    const pBall = $("[data-pitchball]", stage), bBall = $("[data-barball]", stage), pSvg = $("[data-pitchsvg]", stage);
    const lo = big ? 42 : 35, hi = big ? 68 : 71;
    $("[data-swing]", stage).addEventListener("click", () => {
      if (!alive || phase !== "cricket") return;
      if (pSvg) pSvg.innerHTML = famPitchScene(true);
      gameTimeout(() => { if (alive && pSvg && phase === "cricket") pSvg.innerHTML = famPitchScene(false); }, 220);
      if (ballX >= lo && ballX <= hi){
        const hit = (ballX >= lo + 6 && ballX <= hi - 6) ? 6 : 4;
        runs = Math.min(needRuns, runs + hit);
        setDots(runs, needRuns + 3);
        sfxSleigh();
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .42);
        famSayStep(hit === 6 ? "fam-mama-six" : "fam-mama-four");
        shotBanner = hit === 6 ? "SIX!! +6" : "FOUR! +4";
        feedback(hit === 6 ? "SIX!! Huge boundary with Ishu Mama!" : "FOUR runs! Crisp shot!");
        if (runs >= needRuns){
          phase = "chai"; cancelAnimationFrame(raf);
          gameTimeout(() => { famSayStep("fam-mama-chai"); render(); }, 700);
          return;
        }
        render();
      } else {
        sfxGentle();
        feedback("Watch Ishu Mama's ball hit the green zone before swinging!");
      }
    });

    function loop(ts){
      if (!alive || phase !== "cricket") return;
      const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
      lastTs = ts;
      ballX += dir * (big ? 90 : 64) * dt;
      if (ballX >= 92){ ballX = 92; dir = -1; }
      if (ballX <= 8){ ballX = 8; dir = 1; }
      if (pBall) pBall.style.left = `${ballX}%`;
      if (bBall) bBall.style.left = `${ballX}%`;
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
  }

  render();
  famSayStep("fam-mama-bowl", true);
  feedback("Swing when Ishu Mama's ball lands in the green zone, then pour chai!");
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); });
}

/* ---- Family 8: Alpu Mami's Floral Rangoli Symmetry ---- */
function startFrangoli(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.frangoliRounds[level()];
  const colors = [
    { key: "gold", lbl: "Marigold", hex: "#f59e0b" },
    { key: "pink", lbl: "Lotus Pink", hex: "#ec4899" },
    { key: "teal", lbl: "Peacock Teal", hex: "#0d9488" },
  ];
  const designs = [
    ["gold", "pink", "gold", "pink", "teal", "pink", "gold", "pink", "gold"],
    ["pink", "teal", "pink", "teal", "gold", "teal", "pink", "teal", "pink"],
    ["teal", "gold", "teal", "gold", "pink", "gold", "teal", "gold", "teal"],
  ];
  let round = 0, holes = [], filled = new Map(), centerSpark = false, alive = true;
  setDots(0, rounds);

  function loadRound(){
    holes = big ? [2, 5, 7, 8] : [2, 6, 8];
    filled = new Map();
    centerSpark = false;
  }

  const lotusSvg = (hex, sparkle) => `<svg viewBox="0 0 44 44" aria-hidden="true">
    <path d="M22 6l5 12 12-5-7 11 10 8-13 2-7 8-7-8-13-2 10-8-7-11 12 5z" fill="${hex}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="22" cy="24" r="5" fill="${sparkle ? "#fde047" : "#fff"}" opacity=".9"/>
  </svg>`;

  function render(isInitial = false){
    if (!alive) return;
    const grid = designs[round % designs.length];
    const nextHole = holes.find(h => !filled.has(h));
    const readyCenter = nextHole === undefined && !centerSpark;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(readyCenter ? "Now tap the center petal with Alpu Mami to make the Rangoli sparkle!" : `Rangoli ${round + 1}/${rounds} with Alpu Mami: Match the mirror petal!`, readyCenter ? "fam-rang-center" : "fam-rang-start")}
      <div style="position:relative;display:inline-block;">
        <div class="xstem-grid" style="grid-template-columns:repeat(3,1fr);">
          ${grid.map((cKey, idx) => {
            const shown = !holes.includes(idx) || filled.has(idx);
            const hex = colors.find(c => c.key === cKey).hex;
            const isNext = idx === nextHole;
            const isMid = idx === 4 && readyCenter;
            if (isMid) return `<button type="button" class="xstem-cell" data-rcenter="1" style="background:${hex};border-color:#fde047;border-width:4px;">${lotusSvg(hex, true)}</button>`;
            return `<div class="xstem-cell" style="background:${shown ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.08)"};${isNext ? "border-color:#fde047;border-width:4px;" : ""}">
              ${shown ? lotusSvg(hex, idx === 4 && centerSpark) : "?"}
            </div>`;
          }).join("")}
        </div>
      </div>
      ${!readyCenter ? `<div class="xstem-controls">
        ${colors.map(c => `<button type="button" class="xstem-btn" data-rcol="${c.key}" style="background:${c.hex};color:#fff;">${c.lbl}</button>`).join("")}
      </div>` : ""}
    </div>`;
    famBindSpeak(stage);
    if (isInitial) famSayStep("fam-rang-start", true);

    $("[data-rcenter]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      centerSpark = true; round++; setDots(round, rounds);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4); sfxSleigh();
      if (round >= rounds){
        alive = false;
        feedback("Magnificent Diwali Rangoli symmetry with Alpu Mami!");
        gameTimeout(finish, 800);
        return;
      }
      loadRound();
      feedback("Rangoli shining! Next festive mandala!");
      gameTimeout(() => render(false), 650);
    });

    $$("[data-rcol]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || nextHole === undefined) return;
      const want = grid[nextHole];
      if (b.dataset.rcol !== want){
        xWiggle(b); sfxGentle();
        famSayStep("fam-rang-hint");
        feedback(`Look across the mirror corner — needs ${colors.find(c => c.key === want).lbl}!`);
        return;
      }
      filled.set(nextHole, want); sfxBell(620 + filled.size * 80);
      if (filled.size >= holes.length) famSayStep("fam-rang-center");
      render(false);
    }));
  }

  loadRound();
  render(true);
  feedback("Complete the symmetrical lotus colors, then tap the middle to sparkle!");
  onCleanup(() => { alive = false; });
}

/* ---- Family 9: Light Up London's Diwali Street (Skyline Glow + Safe Number Order) ---- */
function startFdiwali(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.fdiwaliRounds[level()];
  let round = 0, nums = [], expectedIdx = 0, safeLit = !big, alive = true;
  setDots(0, rounds);

  function loadRound(){
    const step = (big && round > 0) ? 2 : 1;
    const count = big ? 6 : 5;
    nums = Array.from({ length: count }, (_, i) => (i + 1) * step);
    expectedIdx = 0;
    safeLit = !big;
  }

  function render(isInitial = false){
    if (!alive) return;
    const isSkip = big && round > 0;
    const clip = !safeLit ? "fam-diw-safe" : isSkip ? "fam-diw-skip" : "fam-diw-order";
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Diwali Street ${round + 1}/${rounds}: ${!safeLit ? "Safety First: Hold Spark Stick with Nana & Nani!" : `Light Diya <strong>#${nums[expectedIdx]}</strong> next!`}`, clip)}
      ${famDiwaliSkyline(expectedIdx, nums.length)}
      ${!safeLit ? `
        <div class="fam-scene-card" style="flex-direction:row;justify-content:center;gap:14px;">
          <div style="width:78px;height:78px;">${crewArt("nana")}</div>
          <button type="button" class="big-btn primary" data-safe="1" style="background:#f59e0b;color:#1e1b4b;box-shadow:0 6px 0 #b45309;">Hold Spark Stick Together!</button>
        </div>
      ` : `
        <div class="xstem-controls">
          ${shuffle([...nums]).map(v => {
            const lit = nums.indexOf(v) < expectedIdx;
            return `<button type="button" class="fam-card-btn ${lit ? "is-active" : ""}" data-diya="${v}" ${lit ? "disabled" : ""} style="min-width:80px;min-height:86px;flex:0 1 auto;">
              <div style="width:44px;height:38px;">${creature("diyalamp")}</div><span>${lit ? "Lit ✨" : `#${v}`}</span>
            </button>`;
          }).join("")}
        </div>
      `}
    </div>`;
    famBindSpeak(stage);
    if (isInitial) famSayStep(clip, true);

    $("[data-safe]", stage)?.addEventListener("click", () => {
      safeLit = true; sfxPop(2);
      famSayStep(isSkip ? "fam-diw-skip" : "fam-diw-order");
      feedback(`Safe & bright! Now light Diya ${nums[0]} to ${nums[nums.length - 1]}!`);
      render(false);
    });
    $$("[data-diya]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || !safeLit) return;
      const v = Number(b.dataset.diya);
      if (v !== nums[expectedIdx]){
        xWiggle(b); sfxGentle();
        feedback(`Next clay diya in number order is #${nums[expectedIdx]}!`);
        return;
      }
      expectedIdx++; sfxBell(580 + expectedIdx * 75);
      if (expectedIdx >= nums.length){
        round++; setDots(round, rounds);
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .4); sfxSleigh();
        if (round >= rounds){
          alive = false;
          feedback("Shubh Diwali! Every London townhouse window shines gold!");
          gameTimeout(finish, 800);
          return;
        }
        loadRound();
        feedback("Glowing bright! Light up the next Diwali street!");
        gameTimeout(() => { const nClip = !safeLit ? "fam-diw-safe" : "fam-diw-skip"; famSayStep(nClip); render(false); }, 700);
        return;
      }
      render(false);
    }));
  }

  loadRound();
  render(true);
  feedback("Light every terracotta diya in number order so London glows bright!");
  onCleanup(() => { alive = false; });
}

/* ---- Family 10: Sunday Feast, Calm Bedtime & Family Polaroid Portrait ---- */
function startFfeast(stage, { finish }){
  const big = level() === "big";
  const orders = [
    { who: "avyan",    name: "Avyan",     food: "lassi",  treat: "Mango Lassi" },
    { who: "nancy",    name: "Nancy",     food: "chai",   treat: "Masala Chai" },
    { who: "abhi",     name: "Abhi",      food: "samosa", treat: "Crispy Samosa" },
    { who: "nani",     name: "Nani",      food: "roti",   treat: "Warm Dal & Roti" },
    { who: "dada",     name: "Dada",      food: "kheer",  treat: "Sweet Kheer" },
    { who: "nana",     name: "Nana",      food: "mango",  treat: "Alphonso Mango" },
    { who: "ishumama", name: "Ishu Mama", food: "jamun",  treat: "Gulab Jamun" },
    { who: "alpumami", name: "Alpu Mami", food: "jalebi", treat: "Sweet Jalebi" },
  ].slice(0, big ? 8 : 5);
  const bedSteps = [
    { id: "brush", lbl: "Night Brush Teeth" },
    { id: "tablet", lbl: "Screens Off Before Bed" },
    { id: "book", lbl: "Cozy Dada Story" },
  ];
  const allFam = ["avyan", "nancy", "abhi", "ishumama", "alpumami", "nani", "nana", "dada"];
  let phase = "serve", oIdx = 0, bIdx = 0, alive = true;
  const totalDots = orders.length + bedSteps.length + 1;
  setDots(0, totalDots);

  function render(isInitial = false){
    if (!alive) return;
    if (phase === "serve"){
      const cur = orders[oIdx];
      const clip = `fam-fst-${cur.who}`;
      const decoys = shuffle(orders.filter(x => x.who !== cur.who)).slice(0, 2);
      const opts = shuffle([cur, ...decoys]);
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Sunday Table (${oIdx + 1}/${orders.length}): Serve <strong>${cur.name}</strong>'s favorite dish (<strong>${cur.treat}</strong>)!`, clip)}
        <div class="fam-scene-card" style="flex-direction:row;justify-content:center;gap:14px;padding:10px 14px;">
          <div style="width:74px;height:74px;">${crewArt(cur.who)}</div>
          <div style="background:#fff;border-radius:18px;padding:8px 14px;color:var(--ink);font-weight:900;font-size:.9rem;border:3px solid #fde047;">
            ${cur.name} would love:<br><span style="color:#b45309;">${cur.treat}</span>
          </div>
        </div>
        <div class="fam-choice-grid">
          ${opts.map(item => `<button type="button" class="fam-card-btn" data-treat="${item.who}">${famFoodSvg(item.food)}<span>${item.treat}</span></button>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      famSayStep(clip, isInitial);

      $$("[data-treat]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        if (b.dataset.treat !== cur.who){
          xWiggle(b); sfxGentle();
          famSayStep(clip);
          feedback(`${cur.name} is smiling for ${cur.treat}!`);
          return;
        }
        oIdx++; setDots(oIdx, totalDots); sfxPop(oIdx % 5);
        if (oIdx >= orders.length){
          phase = "bed"; sfxGood();
          famSayStep("fam-fst-bed");
          feedback("Delicious dinner! Now finish Avyan's calm bedtime habits!");
          render(false);
          return;
        }
        render(false);
      }));
      return;
    }

    if (phase === "bed"){
      const needBed = bedSteps[bIdx];
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Calm Bedtime (${bIdx + 1}/${bedSteps.length}): Tap <strong>${needBed.lbl}</strong>!`, "fam-fst-bed")}
        <div class="fam-scene-card" style="background:linear-gradient(180deg,rgba(15,23,42,.55),rgba(49,46,129,.75));">
          <div style="display:flex;align-items:center;gap:10px;color:#fef08a;font-weight:900;">
            <div style="width:66px;height:66px;">${crewArt("dada")}</div>
            <span>🌙 Stars out · Rest time with Dada</span>
          </div>
          <div class="fam-choice-grid">
            ${bedSteps.map((step, i) => {
              const done = i < bIdx;
              return `<button type="button" class="fam-card-btn ${done ? "is-done" : ""}" data-bed="${step.id}" ${done ? "disabled" : ""}>${famPropSvg(step.id)}<span>${done ? "✓ Done" : step.lbl}</span></button>`;
            }).join("")}
          </div>
        </div>
      </div>`;
      famBindSpeak(stage);
      $$("[data-bed]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        if (b.dataset.bed !== needBed.id){
          xWiggle(b); sfxGentle();
          feedback(`Next calm bedtime habit: ${needBed.lbl}!`);
          return;
        }
        bIdx++; setDots(orders.length + bIdx, totalDots); sfxBell(540 + bIdx * 70);
        if (bIdx >= bedSteps.length){
          phase = "photo";
          famSayStep("fam-fst-photo");
        }
        render(false);
      }));
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner("Say Namaste &amp; Cheese! Snap Avyan's London Family Portrait!", "fam-fst-photo")}
      <div class="fam-polaroid">
        <div class="fam-polaroid-grid">
          ${allFam.map(id => `<div class="fam-polaroid-item">${crewArt(id)}<span>${id === "ishumama" ? "Mama" : id === "alpumami" ? "Mami" : id.charAt(0).toUpperCase() + id.slice(1)}</span></div>`).join("")}
        </div>
        <div style="font-weight:900;font-size:.88rem;color:#78350f;margin-top:8px;">Avyan's Family · London ♥ India</div>
      </div>
      <button type="button" class="big-btn primary" data-snapfam="1" style="background:#d97706;box-shadow:0 6px 0 #92400e;">
        <span style="width:28px;height:28px;display:inline-grid;">${famPropSvg("camera")}</span>Snap Family Photo!
      </button>
    </div>`;
    famBindSpeak(stage);
    $("[data-snapfam]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      alive = false; setDots(totalDots, totalDots);
      sfxGood();
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4);
      feedback("Click! Warm hugs & sweet dreams! Best London family ever!");
      gameTimeout(finish, 800);
    });
  }

  render(true);
  feedback("Celebrate Sunday together with cultural dishes, bedtime calm & a family photo!");
  onCleanup(() => { alive = false; });
}

/* ============================================================
   SURPRISE WORLD (LEGO Bricks 1-5, Peppa Pig World 1-5, Car Garage & Race 1-5)
   ============================================================ */

function sprBrickSvg(wStuds, fill, studHex = "#fef08a"){
  const w = Math.max(44, wStuds * 20), studs = Array.from({ length: wStuds }, (_, i) =>
    `<rect x="${12 + i * 20}" y="8" width="12" height="7" rx="2" fill="${fill}" stroke="#07304d" stroke-width="2"/>`).join("");
  return `<svg viewBox="0 0 ${w + 16} 46" aria-hidden="true">${studs}<rect x="8" y="15" width="${w}" height="24" rx="4" fill="${fill}" stroke="#07304d" stroke-width="3"/><circle cx="${8 + w / 2}" cy="27" r="4" fill="${studHex}" opacity=".75"/></svg>`;
}

function sprPieSvg(slicesTotal, slicesShaded, fill = "#ec4899"){
  const parts = Array.from({ length: slicesTotal }, (_, i) => {
    const a0 = (i / slicesTotal) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 1) / slicesTotal) * Math.PI * 2 - Math.PI / 2;
    const x0 = 50 + 40 * Math.cos(a0), y0 = 50 + 40 * Math.sin(a0);
    const x1 = 50 + 40 * Math.cos(a1), y1 = 50 + 40 * Math.sin(a1);
    const large = (a1 - a0) > Math.PI ? 1 : 0;
    return `<path d="M50,50 L${x0.toFixed(1)},${y0.toFixed(1)} A40,40 0 ${large},1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${i < slicesShaded ? fill : "#fef3c7"}" stroke="#78350f" stroke-width="2.5"/>`;
  }).join("");
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43" fill="#fde68a" stroke="#92400e" stroke-width="3"/>${parts}</svg>`;
}

function sprPeppaFullSvg(who = "peppa", dress = "#ef4444"){
  const isGeorge = who === "george";
  const outfit = isGeorge ? "#2563eb" : dress;
  const outStroke = isGeorge ? "#1e40af" : "#b91c1c";
  const scale = isGeorge ? 0.88 : 1;
  return `<svg viewBox="0 0 124 124" aria-hidden="true"><g transform="translate(${(1 - scale) * 62} ${(1 - scale) * 100}) scale(${scale})">
    <ellipse cx="42" cy="24" rx="7.5" ry="15" transform="rotate(-10 42 24)" fill="#f9a8d4" stroke="#db2777" stroke-width="3.8"/>
    <ellipse cx="64" cy="22" rx="7.5" ry="15" transform="rotate(8 64 22)" fill="#f9a8d4" stroke="#db2777" stroke-width="3.8"/>
    <path d="M22 92c-10-4-11-15-4-16 6-1 8 6 2 8" fill="none" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
    <path d="M32 82l10 28h46l8-28z" fill="${outfit}" stroke="${outStroke}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M34 86l-14-10M92 86l14-10" stroke="#f9a8d4" stroke-width="5.5" stroke-linecap="round"/>
    <rect x="46" y="109" width="12" height="9" rx="4" fill="#facc15" stroke="#854d0e" stroke-width="2.5"/>
    <rect x="70" y="109" width="12" height="9" rx="4" fill="#facc15" stroke="#854d0e" stroke-width="2.5"/>
    <path d="M28 56c0-18 14-31 32-31 12 0 21 5 27 12l24-3c8-1 11 16 1 18l-20 4c-5 15-17 24-32 24-18 0-32-11-32-24z" fill="#fbcfe8" stroke="#db2777" stroke-width="4.2" stroke-linejoin="round"/>
    <ellipse cx="105" cy="44" rx="7" ry="10" transform="rotate(-8 105 44)" fill="#f472b6" stroke="#db2777" stroke-width="3.2"/>
    <circle cx="102" cy="42" r="2" fill="#9d174d"/><circle cx="108" cy="45" r="2" fill="#9d174d"/>
    <circle cx="48" cy="44" r="7" fill="#fff" stroke="#db2777" stroke-width="2.8"/><circle cx="67" cy="42" r="7" fill="#fff" stroke="#db2777" stroke-width="2.8"/>
    <circle cx="50" cy="44" r="3.2" fill="#07304d"/><circle cx="69" cy="42" r="3.2" fill="#07304d"/>
    <circle cx="44" cy="60" r="8" fill="#fb7185" opacity=".75"/>
    <path d="M56 64q10 9 20 1" fill="none" stroke="#be185d" stroke-width="3.8" stroke-linecap="round"/>
  </g></svg>`;
}

function sprRunLaneArcade(stage, {
  bannerHtml, bannerClip, laneCount = 3, heroHtml, roadStyle = "",
  targetGoal, progressLabel, speedBase = 48, spawnRate = 0.95,
  makeDrop, onHit, goalBg = "linear-gradient(90deg,#22c55e,#facc15)",
  onWin, setAliveCheck,
}){
  let lane = 1, score = 0, dist = 0, obs = [], spawnT = 0.2, lastTs = 0, raf = 0;
  stage.innerHTML = `<div class="xstem-wrap">
    ${famBanner(`<span data-spr-hud="1">${bannerHtml(0, targetGoal)}</span>`, bannerClip)}
    <div class="xgauge-track"><div class="xgauge-fill" data-spr-bar="1" style="width:0%;background:${goalBg};"></div></div>
    <div class="spr-race-road" style="height:${laneCount * 64}px;${roadStyle}" data-spr-road="1">
      ${Array.from({ length: laneCount }, (_, i) => `<div class="spr-race-lane" data-spr-lane="${i}" style="top:${(i * 100 / laneCount).toFixed(2)}%;height:${(100 / laneCount).toFixed(2)}%;${i === laneCount - 1 ? "border-bottom:0;" : ""}"></div>`).join("")}
      <div class="spr-race-hero" data-spr-hero="1" style="top:${1 * 64 + 6}px;">${heroHtml}</div>
      <div data-spr-drops="1"></div>
    </div>
    <div class="xstem-controls">
      <button type="button" class="xstem-btn" data-spr-up="1">⬆ Steer Up</button>
      <button type="button" class="xstem-btn" data-spr-dn="1">⬇ Steer Down</button>
    </div>
  </div>`;
  famBindSpeak(stage);
  const heroEl = $("[data-spr-hero]", stage), barEl = $("[data-spr-bar]", stage);
  const dropsWrap = $("[data-spr-drops]", stage), hudEl = $("[data-spr-hud]", stage);
  const moveLane = nl => {
    if (!setAliveCheck()) return;
    lane = Math.max(0, Math.min(laneCount - 1, nl));
    sfxPop(lane);
    if (heroEl) heroEl.style.top = `${lane * 64 + 6}px`;
  };
  $("[data-spr-up]", stage)?.addEventListener("click", () => moveLane(lane - 1));
  $("[data-spr-dn]", stage)?.addEventListener("click", () => moveLane(lane + 1));
  $$("[data-spr-lane]", stage).forEach(l => l.addEventListener("click", () => moveLane(Number(l.dataset.sprLane))));

  function loop(ts){
    if (!setAliveCheck()) return;
    const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
    lastTs = ts;
    spawnT -= dt;
    if (spawnT <= 0){
      spawnT = spawnRate;
      obs.push(makeDrop(laneCount));
    }
    obs.forEach(o => { o.x -= dt * speedBase; });
    obs = obs.filter(o => {
      if (o.x >= 8 && o.x <= 27 && o.lane === lane){
        const res = onHit(o);
        if (res.deltaScore) score = Math.max(0, score + res.deltaScore);
        if (res.deltaDist) dist = Math.max(0, Math.min(100, dist + res.deltaDist));
        if (hudEl) hudEl.innerHTML = bannerHtml(score, targetGoal);
        const prog = progressLabel ? dist : (score / targetGoal) * 100;
        if (barEl) barEl.style.width = `${Math.min(100, Math.round(prog))}%`;
        return false;
      }
      return o.x > -12;
    });
    if (progressLabel){
      dist = Math.min(100, dist + dt * 11.5);
      if (barEl) barEl.style.width = `${Math.round(dist)}%`;
    }
    if (dropsWrap){
      dropsWrap.innerHTML = obs.map(o => `<div class="spr-race-obs" style="left:${o.x}%;top:${((o.lane + 0.5) * 100 / laneCount).toFixed(1)}%;">${o.html}</div>`).join("");
    }
    if (progressLabel ? (dist >= 100) : (score >= targetGoal)){
      cancelAnimationFrame(raf);
      onWin();
      return;
    }
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  return () => cancelAnimationFrame(raf);
}

/* ---- LEGO 1: Steam Train Build & Fuel Math ---- */
function startSlegotrain(stage, { finish }){
  const big = level() === "big";
  const parts = [
    { id: "chassis", lbl: "2x4 Red Wheels", bricks: 4, col: "#dc2626" },
    { id: "boiler",  lbl: "2x2 Blue Boiler", bricks: 2, col: "#2563eb" },
    { id: "stack",   lbl: "1x2 Smokestack", bricks: 1, col: "#facc15" },
    { id: "plow",    lbl: "Front Catcher", bricks: 2, col: "#16a34a" },
  ];
  const coalTargets = big ? [7, 9, 11] : [5, 7];
  let phase = "build", built = [], round = 0, coal = 0, alive = true;
  setDots(0, 1 + coalTargets.length);

  function render(isInit = false){
    if (!alive) return;
    if (phase === "build"){
      const next = parts[built.length];
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Part 1 · Snap Brick <strong>${built.length + 1}/4</strong>: <strong>${next.lbl}</strong>!`, "spr-lego-stud")}
        <div class="spr-blueprint">
          ${parts.map((p, i) => {
            const done = built.includes(p.id);
            return `<div class="spr-stud-slot ${done ? "filled" : ""}">${done ? sprBrickSvg(p.bricks, p.col) : `Slot ${i + 1}`}<span>${p.lbl}</span></div>`;
          }).join("")}
        </div>
        <div class="xstem-controls">
          ${shuffle([...parts]).map(p => {
            const used = built.includes(p.id);
            return `<button type="button" class="fam-card-btn ${used ? "is-done" : ""}" data-lpart="${p.id}" ${used ? "disabled" : ""} style="min-width:104px;min-height:84px;">
              ${sprBrickSvg(p.bricks, p.col)}<span>${p.lbl}</span>
            </button>`;
          }).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-lego-stud", true);
      $$("[data-lpart]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        if (b.dataset.lpart !== next.id){ xWiggle(b); sfxGentle(); feedback(`Snap Slot ${built.length + 1}: ${next.lbl}!`); return; }
        built.push(next.id); sfxPop(built.length);
        if (built.length >= parts.length){
          phase = "coal"; coal = 0; setDots(1, 1 + coalTargets.length); sfxGood();
          famSayStep("spr-lego-coal");
        }
        render(false);
      }));
      return;
    }

    const goal = coalTargets[round];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Station ${round + 1}/${coalTargets.length}: Load exact <strong>${goal} Fuel Bricks</strong> (Now: <strong>${coal}</strong>)!`, "spr-lego-coal")}
      <div class="fam-scene-card" style="flex-direction:row;justify-content:center;gap:14px;">
        <div style="width:94px;height:74px;">${creature("bricktrain")}</div>
        <div style="background:#fff;border-radius:16px;padding:8px 14px;color:var(--ink);font-weight:900;border:3px solid #facc15;">
          Steam Gauge: <span style="color:${coal === goal ? "#16a34a" : "#dc2626"};font-size:1.3rem;">${coal} / ${goal}</span>
        </div>
      </div>
      <div class="xstem-controls">
        <button type="button" class="xstem-btn" data-addcoal="1">+1 Coal</button>
        <button type="button" class="xstem-btn" data-addcoal="2">+2 Coal</button>
        <button type="button" class="xstem-btn" data-addcoal="3">+3 Coal</button>
        <button type="button" class="xstem-btn" data-resetcoal="1" style="background:#fee2e2;">Empty (-${coal})</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    $("[data-resetcoal]", stage)?.addEventListener("click", () => { coal = 0; sfxGentle(); render(false); });
    $$("[data-addcoal]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      const nxt = coal + Number(b.dataset.addcoal);
      if (nxt > goal){ xWiggle(b); sfxGentle(); feedback(`Too full (${nxt} > ${goal})! Tap Empty and count carefully!`); return; }
      coal = nxt; sfxPop(coal % 5);
      if (coal === goal){
        round++; setDots(1 + round, 1 + coalTargets.length);
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .4); sfxGood();
        if (round >= coalTargets.length){
          alive = false; feedback("Choo choo! Brick Steam Train chugged right to the station!");
          gameTimeout(finish, 800); return;
        }
        coal = 0; feedback("Full steam ahead! Load fuel for the next Brick crossing!");
        gameTimeout(() => render(false), 650); return;
      }
      render(false);
    }));
  }
  render(true);
  feedback("Snap LEGO train parts in order, then add exact coal bricks!");
  onCleanup(() => { alive = false; });
}

/* ---- LEGO 2: Fire Truck Build & Aimed Tower Water Cannon ---- */
function startSlegofire(stage, { finish }){
  const big = level() === "big";
  const needFires = big ? 4 : 3;
  const floors = [
    { f: 3, lbl: "Floor 3 · Top Roof", ang: "High 90°" },
    { f: 2, lbl: "Floor 2 · Middle Window", ang: "Mid 60°" },
    { f: 1, lbl: "Floor 1 · Lobby Door", ang: "Low 30°" },
  ];
  let phase = "build", built = [], cleared = 0, fireFloor = 2, aimFloor = 1, alive = true;
  setDots(0, needFires + 1);

  function render(isInit = false){
    if (!alive) return;
    if (phase === "build"){
      const bSteps = [{ id: "base", lbl: "Red Engine" }, { id: "tank", lbl: "Blue Tank" }, { id: "ladder", lbl: "Yellow Ladder" }];
      const next = bSteps[built.length];
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Build Fire Truck (${built.length + 1}/3): Snap <strong>${next.lbl}</strong>!`, "spr-lego-stud")}
        <div style="width:104px;height:82px;">${creature("brickfire")}</div>
        <div class="xstem-controls">
          ${bSteps.map(s => `<button type="button" class="xstem-btn ${built.includes(s.id) ? "is-done" : ""}" data-fb="${s.id}" ${built.includes(s.id) ? "disabled" : ""}>${s.lbl}</button>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-lego-stud", true);
      $$("[data-fb]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        if (b.dataset.fb !== next.id){ xWiggle(b); sfxGentle(); feedback(`Mount ${next.lbl} next!`); return; }
        built.push(next.id); sfxPop(built.length);
        if (built.length >= bSteps.length){
          phase = "spray"; fireFloor = pick([1, 2, 3]); setDots(1, needFires + 1); sfxGood();
          famSayStep("spr-lego-fire");
        }
        render(false);
      }));
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Rescue (${cleared}/${needFires}): Aim Ladder to <strong>Floor ${fireFloor}</strong> &amp; Tap Spray!`, "spr-lego-fire")}
      <div class="spr-fire-tower">
        ${floors.map(fl => `<div class="spr-floor ${aimFloor === fl.f ? "is-aimed" : ""}">
          <span>${fl.lbl}</span>
          <span>${fl.f === fireFloor ? "🔥🔥 BLAZE!" : (aimFloor === fl.f ? "💧 Aimed!" : "✓ Safe")}</span>
        </div>`).join("")}
      </div>
      <div class="xstem-controls">
        <button type="button" class="xstem-btn ${aimFloor === 1 ? "is-active" : ""}" data-aim="1">Low 30°</button>
        <button type="button" class="xstem-btn ${aimFloor === 2 ? "is-active" : ""}" data-aim="2">Mid 60°</button>
        <button type="button" class="xstem-btn ${aimFloor === 3 ? "is-active" : ""}" data-aim="3">High 90°</button>
        <button type="button" class="big-btn primary" data-spray="1" style="min-height:54px;padding:10px 20px;background:#0284c7;box-shadow:0 5px 0 #075985;">💦 SPRAY!</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    $$("[data-aim]", stage).forEach(b => b.addEventListener("click", () => { aimFloor = Number(b.dataset.aim); sfxPop(aimFloor); render(false); }));
    $("[data-spray]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      if (aimFloor !== fireFloor){
        xWiggle($("[data-spray]", stage)); sfxGentle();
        feedback(`Ladder is on Floor ${aimFloor}! Set aim to Floor ${fireFloor}!`);
        return;
      }
      cleared++; setDots(1 + cleared, needFires + 1);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4); sfxGood();
      if (cleared >= needFires){
        alive = false; feedback("Splash! All tower fires out! Heroic LEGO rescue!");
        gameTimeout(finish, 800); return;
      }
      const nextOpts = [1, 2, 3].filter(f => f !== fireFloor);
      fireFloor = pick(nextOpts);
      feedback(`Fire out! Next flare-up on Floor ${fireFloor}!`);
      render(false);
    });
  }
  render(true);
  feedback("Assemble the Brick Fire Truck and aim water jets to save the tower!");
  onCleanup(() => { alive = false; });
}

/* ---- LEGO 3: Assemble Sensor & Intuitive D-Pad Brick Bot Maze ---- */
function startSlegobot(stage, { finish }){
  const boards = [
    { cols: 4, rows: 3, start: [0, 2], goal: [3, 0], walls: [[1, 2], [1, 1], [3, 2]], dots: [[0, 1], [0, 0], [1, 0], [2, 0]] },
    { cols: 5, rows: 3, start: [0, 2], goal: [4, 0], walls: [[0, 0], [2, 2], [2, 1], [4, 2]], dots: [[1, 2], [1, 1], [1, 0], [2, 0], [3, 0]] },
  ];
  const vecs = { U: [0, -1, "⬆"], D: [0, 1, "⬇"], L: [-1, 0, "⬅"], R: [1, 0, "➡"] };
  let phase = "wire", wired = 0, bIdx = 0, cmds = [], bot = [0, 2], running = false, alive = true;
  setDots(0, 3);

  function loadMaze(){
    const b = boards[bIdx];
    bot = [...b.start];
    cmds = [];
    running = false;
  }

  function traceCmds(bd){
    const seen = [];
    let [cx, cy] = bd.start;
    for (const c of cmds){
      const [dx, dy] = vecs[c];
      cx += dx; cy += dy;
      seen.push(`${cx},${cy}`);
    }
    return { path: seen, end: [cx, cy] };
  }

  function render(isInit = false){
    if (!alive) return;
    if (phase === "wire"){
      const mods = [{ id: "bat", lbl: "Power Battery" }, { id: "ax", lbl: "Motor Axle" }, { id: "eye", lbl: "Laser Eye" }];
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Step 1 (${wired}/3): Tap <strong>${mods[wired].lbl}</strong> to wake Brick Bot!`, "spr-lego-stud")}
        <div style="width:94px;height:94px;">${creature("brickbot")}</div>
        <div class="xstem-controls">
          ${mods.map((m, i) => `<button type="button" class="xstem-btn ${i < wired ? "is-done" : ""}" data-wiremod="${i}" ${i < wired ? "disabled" : ""}>${m.lbl}</button>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-lego-stud", true);
      $$("[data-wiremod]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        if (Number(b.dataset.wiremod) !== wired){ xWiggle(b); sfxGentle(); feedback(`Tap ${mods[wired].lbl} first!`); return; }
        wired++; sfxPop(wired);
        if (wired >= 3){
          phase = "code"; setDots(1, 3); loadMaze(); sfxGood();
          famSayStep("spr-lego-botrun");
        }
        render(false);
      }));
      return;
    }

    const bd = boards[bIdx];
    const isWall = (x, y) => bd.walls.some(w => w[0] === x && w[1] === y);
    const traced = running ? { path: [], end: bot } : traceCmds(bd);
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Maze ${bIdx + 1}/2: Follow yellow dots with <strong>Up / Down / Left / Right</strong> arrows, then tap <strong>GO!</strong>`, "spr-lego-botrun")}
      <div class="xstem-grid" style="grid-template-columns:repeat(${bd.cols},1fr);">
        ${Array.from({ length: bd.rows * bd.cols }, (_, idx) => {
          const x = idx % bd.cols, y = Math.floor(idx / bd.cols);
          const atBot = (running ? bot[0] === x && bot[1] === y : bd.start[0] === x && bd.start[1] === y);
          const atPreview = !running && cmds.length > 0 && traced.end[0] === x && traced.end[1] === y;
          const atGoal = bd.goal[0] === x && bd.goal[1] === y, wall = isWall(x, y);
          const onHint = bd.dots.some(d => d[0] === x && d[1] === y);
          const onPath = traced.path.includes(`${x},${y}`);
          return `<div class="xstem-cell ${wall ? "is-wall" : atGoal ? "is-goal" : (atBot || atPreview) ? "is-bot" : ""}">
            ${atBot ? "🤖" : atPreview ? "👣" : atGoal ? "💎" : wall ? "🧱" : onPath ? "🌟" : onHint ? "✨" : "·"}
          </div>`;
        }).join("")}
      </div>
      <div class="xstem-queue">${cmds.length ? cmds.map(c => `<span class="xstem-chip">${vecs[c][2]}</span>`).join("") : `<span class="xstem-chip" style="opacity:.75;">Tap arrows toward the Gem 💎!</span>`}</div>
      <div class="spr-dpad">
        <div></div><button type="button" class="spr-dpad-btn" data-bdir="U" aria-label="Move Up">⬆</button><div></div>
        <button type="button" class="spr-dpad-btn" data-bdir="L" aria-label="Move Left">⬅</button>
        <button type="button" class="spr-dpad-btn" data-bdir="D" aria-label="Move Down">⬇</button>
        <button type="button" class="spr-dpad-btn" data-bdir="R" aria-label="Move Right">➡</button>
      </div>
      <div class="xstem-controls">
        <button type="button" class="xstem-btn" data-bback="1">⌫ Undo</button>
        <button type="button" class="xstem-btn" data-bundo="1">Clear</button>
        <button type="button" class="big-btn primary" data-brun="1" style="min-height:52px;padding:10px 22px;background:#16a34a;box-shadow:0 5px 0 #14532d;">▶ GO!</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    $$("[data-bdir]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || running || cmds.length >= 10) return;
      const d = b.dataset.bdir, [dx, dy] = vecs[d], cur = traceCmds(bd).end;
      const nx = cur[0] + dx, ny = cur[1] + dy;
      if (nx < 0 || ny < 0 || nx >= bd.cols || ny >= bd.rows || isWall(nx, ny)){
        xWiggle(b); sfxGentle(); feedback("Oof, brick wall there! Try a yellow sparkle ✨ path!");
        return;
      }
      cmds.push(d); sfxPop(1); render(false);
    }));
    $("[data-bback]", stage)?.addEventListener("click", () => {
      if (!alive || running || !cmds.length) return;
      cmds.pop(); sfxGentle(); render(false);
    });
    $("[data-bundo]", stage)?.addEventListener("click", () => {
      if (!alive || running) return;
      loadMaze(); sfxGentle(); render(false);
    });
    $("[data-brun]", stage)?.addEventListener("click", () => {
      if (!alive || running || !cmds.length) return;
      running = true;
      const seq = [...cmds];
      bot = [...bd.start];
      let stepI = 0;
      function tick(){
        if (!alive) return;
        if (stepI >= seq.length){
          running = false; sfxGentle(); feedback("Almost there! Add one more arrow step toward the Gem 💎!");
          render(false); return;
        }
        const [dx, dy] = vecs[seq[stepI++]];
        const nx = bot[0] + dx, ny = bot[1] + dy;
        if (nx < 0 || ny < 0 || nx >= bd.cols || ny >= bd.rows || isWall(nx, ny)){
          running = false; sfxGentle(); feedback("Bump! Check the brick walls and tap Undo!");
          bot = [...bd.start]; render(false); return;
        }
        bot = [nx, ny];
        sfxPop(stepI % 4);
        render(false);
        if (bot[0] === bd.goal[0] && bot[1] === bd.goal[1]){
          running = false; bIdx++; setDots(1 + bIdx, 3);
          const r = stage.getBoundingClientRect();
          burst(stage, r.width / 2, r.height * .4); sfxGood();
          if (bIdx >= boards.length){
            alive = false; feedback("Gem unlocked! Super easy Brick Bot coding!");
            gameTimeout(finish, 800); return;
          }
          feedback("Gem reached! Ready for Maze 2!");
          gameTimeout(() => { loadMaze(); render(false); }, 650);
          return;
        }
        gameTimeout(tick, 220);
      }
      tick();
    });
  }
  render(true);
  feedback("Wake Brick Bot, then tap Up, Down, Left, or Right arrows along the dots!");
  onCleanup(() => { alive = false; });
}

/* ---- LEGO 4: Swinging Crane Hook Bridge Pillars & Dump Truck Crossing ---- */
function startSlegobridge(stage, { finish }){
  const big = level() === "big";
  const gaps = big
    ? [{ x: 24, col: "#ef4444" }, { x: 46, col: "#facc15" }, { x: 68, col: "#22c55e" }, { x: 86, col: "#3b82f6" }]
    : [{ x: 26, col: "#ef4444" }, { x: 52, col: "#facc15" }, { x: 78, col: "#22c55e" }];
  let dropped = 0, craneX = 16, dir = 1, readyToDrive = false, raf = 0, lastTs = 0, alive = true;
  setDots(0, gaps.length + 1);

  function renderAll(isInit = false){
    if (!alive) return;
    const cur = gaps[dropped] || gaps[gaps.length - 1];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(readyToDrive ? "Bridge Built! Tap <strong>DRIVE TRUCK!</strong> to cross!" : `Bridge Pillar (${dropped}/${gaps.length}): Drop brick over the <strong>Glowing Target</strong>!`, "spr-lego-balance")}
      <div class="spr-crane-bay">
        <div style="position:absolute;top:12px;left:0;right:0;height:4px;background:#07304d;"></div>
        <div class="spr-crane-hook" data-hook="1" style="left:${craneX}%;">
          <svg viewBox="0 0 64 66" style="width:100%;height:100%;"><rect x="22" y="0" width="20" height="12" rx="4" fill="#facc15" stroke="#07304d" stroke-width="2.5"/><line x1="32" y1="12" x2="32" y2="30" stroke="#334155" stroke-width="3.5"/><rect x="12" y="30" width="40" height="22" rx="4" fill="${readyToDrive ? "#cbd5e1" : cur.col}" stroke="#07304d" stroke-width="3"/></svg>
        </div>
        ${gaps.map((g, i) => `
          <div style="position:absolute;bottom:0;left:${g.x}%;width:44px;height:58px;margin-left:-22px;border-radius:8px 8px 0 0;background:${i < dropped ? g.col : (i === dropped ? "rgba(250,204,21,.45)" : "rgba(255,255,255,.2)")};border:${i === dropped ? "3px dashed #fff" : "3px solid #07304d"};display:grid;place-items:center;font-weight:900;color:#fff;">
            ${i < dropped ? "🧱" : (i === dropped ? "⬇" : "")}
          </div>`).join("")}
        ${readyToDrive ? `<div data-btruck="1" style="position:absolute;bottom:56px;left:6%;width:72px;height:48px;transition:left .75s ease;">${creature("bricktruck")}</div>` : ""}
      </div>
      ${readyToDrive
        ? `<button type="button" class="big-btn primary" data-bcross="1" style="background:#16a34a;box-shadow:0 6px 0 #14532d;">🚚 DRIVE TRUCK ACROSS!</button>`
        : `<button type="button" class="big-btn primary" data-cdrop="1" style="background:#ef4444;box-shadow:0 6px 0 #991b1b;">🏗 DROP BRIDGE BRICK!</button>`}
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("spr-lego-balance", true);

    $("[data-cdrop]", stage)?.addEventListener("click", () => {
      if (!alive || readyToDrive) return;
      const g = gaps[dropped], tol = big ? 13 : 17;
      if (Math.abs(craneX - g.x) <= tol){
        dropped++; setDots(dropped, gaps.length + 1); sfxPop(dropped);
        const r = stage.getBoundingClientRect();
        burst(stage, r.width * (g.x / 100), r.height * .55);
        if (dropped >= gaps.length){
          readyToDrive = true; cancelAnimationFrame(raf); sfxGood();
          feedback("Awesome crane aim! Now drive the Dump Truck across!");
        }
        renderAll(false);
      } else {
        sfxGentle(); feedback("Wait for the swinging hook right above the glowing arrow ⬇!");
      }
    });

    $("[data-bcross]", stage)?.addEventListener("click", () => {
      if (!alive || !readyToDrive) return;
      const tr = $("[data-btruck]", stage);
      if (tr) tr.style.left = "78%";
      alive = false; setDots(gaps.length + 1, gaps.length + 1); sfxGood();
      const r = stage.getBoundingClientRect();
      burst(stage, r.width * .65, r.height * .45);
      feedback("Vroom! Brick Dump Truck zoomed cleanly across your crane bridge!");
      gameTimeout(finish, 820);
    });
  }

  function loop(ts){
    if (!alive || readyToDrive) return;
    const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
    lastTs = ts;
    craneX += dir * (big ? 58 : 44) * dt;
    if (craneX >= 88){ craneX = 88; dir = -1; }
    if (craneX <= 12){ craneX = 12; dir = 1; }
    const hk = $("[data-hook]", stage);
    if (hk) hk.style.left = `${craneX}%`;
    raf = requestAnimationFrame(loop);
  }
  renderAll(true);
  raf = requestAnimationFrame(loop);
  feedback("Swing the LEGO crane hook and drop sturdy brick pillars across the river!");
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); });
}

/* ---- LEGO 5: Stack Rocket Stages, Countdown & Asteroid Dodge ---- */
function startSlegorocket(stage, { finish }){
  const big = level() === "big";
  const needStars = big ? 8 : 5;
  const parts = ["Thrusters", "Fuel Pod", "Crew Cabin", "Nose Cone"];
  let phase = "build", stacked = [], countVal = 3, alive = true, cancelLoop = () => {};
  setDots(0, needStars + 2);

  function renderBuild(){
    if (!alive) return;
    const next = parts[stacked.length];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Stack Rocket (${stacked.length + 1}/4): Snap <strong>${next}</strong>!`, "spr-lego-stud")}
      <div style="width:94px;height:94px;">${creature("brickrocket")}</div>
      <div class="xstem-controls">
        ${parts.map(p => `<button type="button" class="xstem-btn ${stacked.includes(p) ? "is-done" : ""}" data-rp="${p}" ${stacked.includes(p) ? "disabled" : ""}>${p}</button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    famSayStep("spr-lego-stud", stacked.length === 0);
    $$("[data-rp]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      if (b.dataset.rp !== next){ xWiggle(b); sfxGentle(); feedback(`Stack ${next} next from bottom up!`); return; }
      stacked.push(next); sfxPop(stacked.length);
      if (stacked.length >= parts.length){
        phase = "count"; setDots(1, needStars + 2); famSayStep("spr-lego-launch"); renderCount(); return;
      }
      renderBuild();
    }));
  }

  function renderCount(){
    if (!alive) return;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Rocket Built! Tap Countdown: <strong>${countVal > 0 ? countVal : "BLAST OFF!"}</strong>`, "spr-lego-launch")}
      <div style="width:104px;height:104px;">${creature("brickrocket")}</div>
      <button type="button" class="big-btn primary" data-cdown="1" style="background:#ef4444;box-shadow:0 6px 0 #991b1b;font-size:1.5rem;">
        ${countVal > 0 ? `Tap ${countVal}…` : "🚀 BLAST OFF!"}
      </button>
    </div>`;
    famBindSpeak(stage);
    $("[data-cdown]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      sfxBell(440 + (4 - countVal) * 140);
      if (countVal > 0){ countVal--; renderCount(); return; }
      setDots(2, needStars + 2);
      cancelLoop = sprRunLaneArcade(stage, {
        bannerHtml: (sc, goal) => `Space Flight! Collect Gold Bricks (<strong>${sc}/${goal}</strong>) &amp; Dodge Rocks!`,
        bannerClip: "spr-lego-launch",
        heroHtml: `<div style="width:68px;height:46px;transform:rotate(90deg);">${creature("brickrocket")}</div>`,
        roadStyle: "background:linear-gradient(180deg,#0f172a,#312e81);",
        targetGoal: needStars,
        speedBase: big ? 62 : 48,
        spawnRate: big ? 0.78 : 0.95,
        makeDrop: lc => ({
          x: 94, lane: randInt(0, lc - 1),
          kind: Math.random() < .68 ? "star" : "rock",
          html: Math.random() < .68 ? "⭐" : "🪨",
        }),
        onHit: o => {
          if (o.kind === "rock"){ sfxGentle(); feedback("Whoa! Steer around space boulders!"); return { deltaScore: 0 }; }
          sfxPop(2); setDots(Math.min(needStars + 2, 3), needStars + 2);
          return { deltaScore: 1 };
        },
        setAliveCheck: () => alive,
        onWin: () => {
          alive = false; setDots(needStars + 2, needStars + 2); sfxGood();
          const r = stage.getBoundingClientRect();
          burst(stage, r.width / 2, r.height * .4);
          feedback("Orbit reached! Amazing LEGO space mission!");
          gameTimeout(finish, 800);
        },
      });
    });
  }
  renderBuild();
  feedback("Build the Brick Rocket bottom to top, count down & steer to orbit!");
  onCleanup(() => { alive = false; cancelLoop(); });
}

/* ---- PEPPA 1: Muddy Puddles Splash Rhythm & Count ---- */
function startSpeppapuddle(stage, { finish }){
  const big = level() === "big";
  const needSplashes = big ? 6 : 4;
  let splashes = 0, puddles = [], jumpMs = 0, spawnT = 0.2, lastTs = 0, raf = 0, alive = true;
  setDots(0, needSplashes);

  stage.innerHTML = `<div class="xstem-wrap">
    ${famBanner(`<span data-phud="1">Muddy Splashes: <strong>0/${needSplashes}</strong>! Tap JUMP when puddle hits the Yellow Ring!</span>`, "spr-pep-jump")}
    <div class="spr-puddle-field">
      <div class="spr-target-ring"></div>
      <div class="spr-pip-hero" data-piphero="1">${crewArt("peppapal")}</div>
      <div data-puddles="1"></div>
    </div>
    <button type="button" class="big-btn primary" data-pjump="1" style="background:#ec4899;box-shadow:0 6px 0 #9d174d;">🥾 JUMP INTO PUDDLE!</button>
  </div>`;
  famBindSpeak(stage);
  famSayStep("spr-pep-jump", true);
  const hud = $("[data-phud]", stage), hero = $("[data-piphero]", stage), pWrap = $("[data-puddles]", stage);

  $("[data-pjump]", stage)?.addEventListener("click", () => {
    if (!alive) return;
    jumpMs = 360;
    if (hero) hero.style.bottom = "74px";
    const hitIdx = puddles.findIndex(p => p.px >= 34 && p.px <= 118);
    if (hitIdx >= 0){
      const hit = puddles.splice(hitIdx, 1)[0];
      if (hit.kind === "stone"){
        sfxGentle(); feedback("Watch out for hard stones! Jump on brown muddy puddles!");
        return;
      }
      splashes++; setDots(splashes, needSplashes);
      sfxPop(splashes % 5);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width * .3, r.height * .48);
      if (hud) hud.innerHTML = `Muddy Splashes: <strong>${splashes}/${needSplashes}</strong>! Keep jumping cleanly!`;
      if (splashes >= needSplashes){
        alive = false; cancelAnimationFrame(raf); sfxGood();
        feedback("Splash splash! Best muddy puddles day ever!");
        gameTimeout(finish, 800);
      }
    } else {
      sfxPop(0);
      feedback("Wait for a brown muddy puddle inside the yellow ring!");
    }
  });

  function loop(ts){
    if (!alive) return;
    const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
    lastTs = ts;
    if (jumpMs > 0){
      jumpMs = Math.max(0, jumpMs - dt * 1000);
      if (jumpMs <= 0 && hero) hero.style.bottom = "30px";
    }
    spawnT -= dt;
    if (spawnT <= 0){
      spawnT = big ? 1.15 : 1.35;
      puddles.push({ px: 420, kind: big && Math.random() < .28 ? "stone" : "mud" });
    }
    puddles.forEach(p => { p.px -= dt * (big ? 175 : 135); });
    puddles = puddles.filter(p => p.px > -80);
    if (pWrap){
      pWrap.innerHTML = puddles.map(p => `<div class="spr-puddle-item" style="left:${p.px}px;">${
        p.kind === "stone"
          ? `<svg viewBox="0 0 60 36"><ellipse cx="30" cy="20" rx="22" ry="12" fill="#94a3b8" stroke="#334155" stroke-width="3"/></svg>`
          : `<svg viewBox="0 0 60 36"><ellipse cx="30" cy="18" rx="27" ry="14" fill="#92400e" stroke="#451a03" stroke-width="3"/></svg>`
      }</div>`).join("");
    }
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  feedback("Wear golden boots and time your jumps into brown muddy puddles!");
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); });
}

/* ---- PEPPA 2: Grandpa's Train Ticket Math & Colored Track Switch ---- */
function startSpeppatrain(stage, { finish }){
  const big = level() === "big";
  const cases = big
    ? [
        { a: 4, b: 3, op: "+", col: "red",   lbl: "Red Pond Station" },
        { a: 9, b: 3, op: "-", col: "green", lbl: "Green Hill Station" },
        { a: 5, b: 4, op: "+", col: "blue",  lbl: "Blue Castle Station" },
      ]
    : [
        { a: 2, b: 3, op: "+", col: "red",   lbl: "Red Pond Station" },
        { a: 3, b: 4, op: "+", col: "green", lbl: "Green Hill Station" },
      ];
  let idx = 0, phase = "ticket", alive = true;
  setDots(0, cases.length * 2);

  function render(isInit = false){
    if (!alive) return;
    const c = cases[idx];
    const ans = c.op === "+" ? c.a + c.b : c.a - c.b;
    if (phase === "ticket"){
      const opts = shuffle([ans, ans + 1, Math.max(1, ans - 1)]);
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Train ${idx + 1}/${cases.length}: How many tickets for <strong>${c.a} ${c.op} ${c.b}</strong> friends?`, "spr-pep-ticket")}
        <div style="width:94px;height:78px;">${creature("parktrain")}</div>
        <div class="xstem-controls">
          ${opts.map(n => `<button type="button" class="xstem-btn number-btn" data-tk="${n}" style="min-height:74px;min-width:86px;font-size:1.7rem;">${n}</button>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-pep-ticket", true);
      $$("[data-tk]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        if (Number(b.dataset.tk) !== ans){ xWiggle(b); sfxGentle(); feedback(`Count ${c.a} ${c.op} ${c.b} cleanly!`); return; }
        phase = "switch"; setDots(idx * 2 + 1, cases.length * 2); sfxPop(2); render(false);
      }));
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Tickets sold (${ans})! Flip Track Lever to <strong>${c.lbl}</strong>!`, "spr-pep-ticket")}
      <div class="fam-scene-card" style="background:linear-gradient(180deg,rgba(22,163,74,.25),rgba(15,23,42,.6));">
        <div style="width:94px;height:76px;">${creature("parktrain")}</div>
        <div style="font-weight:900;color:#fef08a;">Gertrude Express approaching track fork!</div>
      </div>
      <div class="xstem-controls">
        <button type="button" class="xstem-btn" data-swtrack="red" style="background:#ef4444;color:#fff;">Red Track</button>
        <button type="button" class="xstem-btn" data-swtrack="green" style="background:#16a34a;color:#fff;">Green Track</button>
        <button type="button" class="xstem-btn" data-swtrack="blue" style="background:#2563eb;color:#fff;">Blue Track</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    $$("[data-swtrack]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      if (b.dataset.swtrack !== c.col){ xWiggle(b); sfxGentle(); feedback(`Look at the station name: flip the ${c.col.toUpperCase()} lever!`); return; }
      idx++; setDots(idx * 2, cases.length * 2);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4); sfxGood();
      if (idx >= cases.length){
        alive = false; feedback("Choo choo! All passengers arrived safely with Grandpa's train!");
        gameTimeout(finish, 800); return;
      }
      phase = "ticket"; render(false);
    }));
  }
  render(true);
  feedback("Solve the passenger ticket math, then flip the right track switch!");
  onCleanup(() => { alive = false; });
}

/* ---- PEPPA 3: Orchard Harvest Basket & Fruit Smoothie Blender ---- */
function startSpeppagarden(stage, { finish }){
  const big = level() === "big";
  const needA = big ? 3 : 2, needS = big ? 3 : 2;
  let pickedA = 0, pickedS = 0, blendPct = 0, phase = "pick", alive = true;
  setDots(0, needA + needS + 3);

  function render(isInit = false){
    if (!alive) return;
    if (phase === "pick"){
      const treeItems = shuffle([
        ...Array.from({ length: Math.max(0, needA - pickedA) }, () => ({ k: "apple", lbl: "Red Apple", icon: "apple" })),
        ...Array.from({ length: Math.max(0, needS - pickedS) }, () => ({ k: "berry", lbl: "Sweet Berry", icon: "mango" })),
        { k: "bug", lbl: "Green Leaf", icon: "compost" },
        { k: "leaf", lbl: "Muddy Twig", icon: "throw" },
      ]);
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Orchard Basket: Pick <strong>${needA - pickedA} Apples</strong> &amp; <strong>${needS - pickedS} Berries</strong>!`, "spr-pep-pick")}
        <div class="fam-choice-grid" style="grid-template-columns:repeat(auto-fit,minmax(100px,1fr));">
          ${treeItems.map(it => `<button type="button" class="fam-card-btn" data-gitem="${it.k}">
            ${it.k === "apple" ? famPropSvg("apple") : it.k === "berry" ? famFoodSvg("mango") : famPropSvg(it.icon)}<span>${it.lbl}</span>
          </button>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-pep-pick", true);
      $$("[data-gitem]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        const k = b.dataset.gitem;
        if (k === "apple" && pickedA < needA) pickedA++;
        else if (k === "berry" && pickedS < needS) pickedS++;
        else { xWiggle(b); sfxGentle(); feedback("Only tap ripe Red Apples and Sweet Berries!"); return; }
        setDots(pickedA + pickedS, needA + needS + 3); sfxPop(pickedA + pickedS);
        if (pickedA >= needA && pickedS >= needS){
          phase = "blend"; sfxGood(); famSayStep("spr-pep-blend");
        }
        render(false);
      }));
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Blender Locked! Tap <strong>BLEND!</strong> to mix Smoothie (${blendPct}%)!`, "spr-pep-blend")}
      <div class="fam-scene-card">
        <div class="fam-mug-fill-box" style="width:94px;height:110px;border-radius:12px 12px 24px 24px;border-width:4px;">
          <div class="fam-mug-tea" style="height:${blendPct}%;background:linear-gradient(180deg,#f472b6,#db2777);"></div>
        </div>
        <button type="button" class="big-btn primary" data-blend="1" style="background:#ec4899;box-shadow:0 6px 0 #9d174d;">🌀 BLEND SMOOTHIE!</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    $("[data-blend]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      blendPct = Math.min(100, blendPct + 34);
      setDots(needA + needS + Math.round(blendPct / 34), needA + needS + 3);
      sfxBell(520 + blendPct * 4);
      if (blendPct >= 100){
        alive = false; setDots(needA + needS + 3, needA + needS + 3); sfxGood();
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .4);
        feedback("Mmm! Healthy fresh fruit smoothie ready for Peppa & George!");
        gameTimeout(finish, 800); return;
      }
      render(false);
    });
  }
  render(true);
  feedback("Harvest only the ripe fruit requested, then spin the smoothie blender!");
  onCleanup(() => { alive = false; });
}

/* ---- PEPPA 4: Treehouse Pulley Winch & Visual Fractions ---- */
function startSpeppatree(stage, { finish }){
  const big = level() === "big";
  const cranksNeed = big ? 6 : 4;
  const fracQs = [
    { ask: "2 friends share equally! Tap ONE HALF (1/2)!", total: 2, want: 1, opts: [[2, 1, "1/2 Half"], [4, 1, "1/4 Quarter"], [3, 1, "1/3 Third"]] },
    { ask: "4 friends share equally! Tap ONE QUARTER (1/4)!", total: 4, want: 1, opts: [[4, 1, "1/4 Quarter"], [2, 1, "1/2 Half"], [4, 3, "3/4 Three-Quarters"]] },
  ];
  let phase = "crank", cranks = 0, qIdx = 0, alive = true;
  setDots(0, cranksNeed + fracQs.length);

  function render(isInit = false){
    if (!alive) return;
    if (phase === "crank"){
      const pct = Math.round((cranks / cranksNeed) * 100);
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Pulley Winch (${cranks}/${cranksNeed}): Wind rope up to the Treehouse!`, "spr-pep-crank")}
        <div class="fam-scene-card">
          <div style="width:94px;height:82px;">${creature("treecrown")}</div>
          <div class="xgauge-track"><div class="xgauge-fill" style="width:${pct}%;background:linear-gradient(90deg,#f59e0b,#22c55e);"></div></div>
          <button type="button" class="big-btn primary" data-crank="1" style="background:#d97706;box-shadow:0 6px 0 #92400e;">⚙ WIND PULLEY!</button>
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-pep-crank", true);
      $("[data-crank]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        cranks++; setDots(cranks, cranksNeed + fracQs.length); sfxPop(cranks % 5);
        if (cranks >= cranksNeed){
          phase = "frac"; sfxGood(); famSayStep("spr-pep-slice");
        }
        render(false);
      });
      return;
    }

    const fq = fracQs[qIdx];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Tea Party (${qIdx + 1}/2): <strong>${fq.ask}</strong>`, "spr-pep-slice")}
      <div class="spr-pie-plate">${sprPieSvg(fq.total, fq.want, "#f43f5e")}</div>
      <div class="fam-choice-grid">
        ${shuffle([...fq.opts]).map(([t, s, lbl]) => `<button type="button" class="fam-card-btn" data-frac="${t === fq.total && s === fq.want ? "ok" : "no"}">
          <div style="width:58px;height:58px;">${sprPieSvg(t, s)}</div><span>${lbl}</span>
        </button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    $$("[data-frac]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      if (b.dataset.frac !== "ok"){ xWiggle(b); sfxGentle(); feedback("Count the equal slices in the circle!"); return; }
      qIdx++; setDots(cranksNeed + qIdx, cranksNeed + fracQs.length);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4); sfxGood();
      if (qIdx >= fracQs.length){
        alive = false; feedback("Equal slices for everyone at Peppa's treehouse!");
        gameTimeout(finish, 800); return;
      }
      render(false);
    }));
  }
  render(true);
  feedback("Hoist the picnic basket up the pulley and share equal fractions!");
  onCleanup(() => { alive = false; });
}

/* ---- PEPPA 5: Grandpa's Open-Water Treasure Island Map Adventure ---- */
function startSpeppaboat(stage, { finish }){
  const big = level() === "big";
  const islands = big
    ? [{ id: 0, name: "Crab Cove", x: 24, y: 26, ic: "🦀" }, { id: 1, name: "Palm Bay", x: 76, y: 24, ic: "🌴" }, { id: 2, name: "Shell Reef", x: 26, y: 74, ic: "🐚" }, { id: 3, name: "Gold Island", x: 78, y: 72, ic: "👑" }]
    : [{ id: 0, name: "Palm Bay", x: 76, y: 24, ic: "🌴" }, { id: 1, name: "Shell Reef", x: 26, y: 72, ic: "🐚" }, { id: 2, name: "Gold Island", x: 78, y: 74, ic: "👑" }];
  const order = shuffle(islands.map(i => i.id));
  let step = 0, dug = [], bx = 50, by = 50, alive = true;
  setDots(0, order.length);

  function render(isInit = false){
    if (!alive) return;
    const goalId = order[step];
    const goal = islands[goalId];
    const dist = Math.hypot(bx - goal.x, by - goal.y);
    const docked = dist < 16;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Treasure Map (${step + 1}/${order.length}): Tap the sea to sail to <strong>❌ ${goal.name}</strong>!`, "spr-pep-boat")}
      <div class="spr-open-sea" data-sea="1">
        ${islands.map(is => {
          const isDug = dug.includes(is.id), isTarget = is.id === goalId;
          return `<div class="spr-island ${isDug ? "is-dug" : ""}" style="left:${is.x}%;top:${is.y}%;${isTarget ? "box-shadow:0 0 0 5px #fde047;" : ""}">
            <span style="font-size:1.35rem;">${isDug ? "💎" : (isTarget ? "❌" : is.ic)}</span>
            <span>${is.name}</span>
          </div>`;
        }).join("")}
        <div class="spr-sail-boat" data-pboat="1" style="left:${bx}%;top:${by}%;">${creature("pirateboat")}</div>
      </div>
      <div class="xstem-controls">
        ${islands.map(is => `<button type="button" class="xstem-btn ${is.id === goalId ? "is-active" : ""}" data-sailto="${is.id}">${is.id === goalId ? "❌ " : ""}${is.name}</button>`).join("")}
        ${docked ? `<button type="button" class="big-btn primary" data-digx="1" style="background:#f59e0b;box-shadow:0 5px 0 #b45309;color:#07304d;">⛏️ DIG TREASURE!</button>` : ""}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("spr-pep-boat", true);

    function sailTo(nx, ny){
      if (!alive) return;
      bx = Math.max(8, Math.min(92, nx));
      by = Math.max(12, Math.min(88, ny));
      sfxPop(1);
      render(false);
    }
    const sea = $("[data-sea]", stage);
    sea?.addEventListener("pointerdown", e => {
      const rect = sea.getBoundingClientRect();
      sailTo(((e.clientX - rect.left) / rect.width) * 100, ((e.clientY - rect.top) / rect.height) * 100);
    });
    $$("[data-sailto]", stage).forEach(b => b.addEventListener("click", () => {
      const isl = islands[Number(b.dataset.sailto)];
      sailTo(isl.x, isl.y);
    }));
    $("[data-digx]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      dug.push(goalId); step++; setDots(step, order.length);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width * (goal.x / 100), r.height * .45); sfxSleigh();
      if (step >= order.length){
        alive = false; feedback("Ahoy! Every sparkling treasure chest unearthed with Grandpa Pig!");
        gameTimeout(finish, 800); return;
      }
      render(false);
    });
  }
  render(true);
  feedback("Tap anywhere on the blue sea or island buttons to sail to ❌ and dig!");
  onCleanup(() => { alive = false; });
}

/* ---- CARS 1: Pit Garage Hydraulic Lift Assembly & Dyno Test ---- */
function startScarbuild(stage, { finish }){
  const big = level() === "big";
  const carParts = [
    { id: "engine", lbl: "Turbo V8 Engine", taps: 2 },
    { id: "wheels", lbl: "Alloy Wheels", taps: 2 },
    { id: "wing",   lbl: "Racing Spoiler", taps: 2 },
  ];
  let idx = 0, partTaps = 0, phase = "bolt", rpm = 15, rpmHits = 0, dir = 1, raf = 0, lastTs = 0, alive = true;
  const needDyno = big ? 2 : 1;
  setDots(0, carParts.length + needDyno);

  function render(isInit = false){
    if (!alive) return;
    if (phase === "bolt"){
      const cur = carParts[idx];
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Garage Lift (${idx + 1}/${carParts.length}): Torque <strong>${cur.lbl}</strong> (${partTaps}/${cur.taps} bolts)!`, "spr-car-bolt")}
        <div class="spr-car-bay">
          <div style="width:128px;height:96px;">${creature("turbocar")}</div>
          <button type="button" class="big-btn primary" data-bolt="1" style="background:#ef4444;box-shadow:0 6px 0 #991b1b;">🔩 TIGHTEN BOLT!</button>
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-car-bolt", true);
      $("[data-bolt]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        partTaps++; sfxPop(partTaps);
        if (partTaps >= cur.taps){
          idx++; partTaps = 0; setDots(idx, carParts.length + needDyno); sfxGood();
          if (idx >= carParts.length){
            phase = "dyno"; startDyno(); return;
          }
        }
        render(false);
      });
      return;
    }
  }

  function startDyno(){
    if (!alive) return;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Dyno Check (${rpmHits}/${needDyno}): Tap <strong>REV GAS!</strong> inside the Green RPM Band!`, "spr-car-bolt")}
      <div style="width:110px;height:82px;">${creature("turbocar")}</div>
      <div class="xtemp-track" style="height:32px;">
        <div class="xtemp-zone" style="left:${big ? 44 : 36}%;width:${big ? 24 : 34}%;"></div>
        <div class="xtemp-marker" data-rpmmark="1" style="left:${rpm}%;width:14px;background:#fde047;"></div>
      </div>
      <button type="button" class="big-btn primary" data-rev="1" style="background:#16a34a;box-shadow:0 6px 0 #14532d;">🔥 REV ENGINE!</button>
    </div>`;
    famBindSpeak(stage);
    const mark = $("[data-rpmmark]", stage), lo = big ? 44 : 36, hi = big ? 68 : 70;
    $("[data-rev]", stage)?.addEventListener("click", () => {
      if (!alive || phase !== "dyno") return;
      if (rpm >= lo && rpm <= hi){
        rpmHits++; setDots(carParts.length + rpmHits, carParts.length + needDyno);
        sfxSleigh();
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .4);
        if (rpmHits >= needDyno){
          alive = false; cancelAnimationFrame(raf);
          feedback("VROOOOM!! Race engine purring smoothly!");
          gameTimeout(finish, 800); return;
        }
        startDyno();
      } else {
        sfxGentle(); feedback("Wait for the yellow RPM needle inside the green zone!");
      }
    });
    function loop(ts){
      if (!alive || phase !== "dyno") return;
      const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
      lastTs = ts;
      rpm += dir * (big ? 92 : 66) * dt;
      if (rpm >= 92){ rpm = 92; dir = -1; }
      if (rpm <= 8){ rpm = 8; dir = 1; }
      if (mark) mark.style.left = `${rpm}%`;
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
  }
  render(true);
  feedback("Bolt engine, wheels & spoiler onto the garage lift, then test RPM!");
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); });
}

/* ---- CARS 2: Pit Stop Tire PSI, Mud Scrub & Exact Fuel Math ---- */
function startScarfuel(stage, { finish }){
  const big = level() === "big";
  const fuelNeed = big ? 13 : 8;
  let phase = "psi", psi = 12, mudLeft = big ? 4 : 3, litres = 2, alive = true;
  setDots(0, 3);

  function render(isInit = false){
    if (!alive) return;
    if (phase === "psi"){
      const okPsi = psi >= 30 && psi <= 36;
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Pit Step 1/3: Pump Tire to <strong>30–36 PSI</strong> (Now: <strong>${psi} PSI</strong>)!`, "spr-car-psi")}
        <div class="xgauge-track"><div class="xgauge-fill" style="width:${Math.min(100, Math.round(psi * 2.2))}%;background:${okPsi ? "#22c55e" : "#f59e0b"};"></div></div>
        <div class="xstem-controls">
          <button type="button" class="xstem-btn" data-psi="5">+5 PSI</button>
          <button type="button" class="xstem-btn" data-psi="10">+10 PSI</button>
          <button type="button" class="xstem-btn" data-psi="-2">-2 PSI</button>
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-car-psi", true);
      $$("[data-psi]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        psi = Math.max(8, Math.min(48, psi + Number(b.dataset.psi)));
        sfxPop(2);
        if (psi >= 30 && psi <= 36){
          phase = "mud"; setDots(1, 3); sfxGood(); feedback("Perfect 30–36 PSI! Wipe headlights clean!");
        }
        render(false);
      }));
      return;
    }
    if (phase === "mud"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Pit Step 2/3: Scrub all <strong>${mudLeft}</strong> mud spots off the lights!`, "spr-car-foam")}
        <div class="xstem-controls">
          ${Array.from({ length: mudLeft }, (_, i) => `<button type="button" class="fam-card-btn" data-cmud="${i}" style="min-width:84px;min-height:80px;background:#fef3c7;">💧 Mud!</button>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      $$("[data-cmud]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        mudLeft--; sfxPop(mudLeft);
        if (mudLeft <= 0){ phase = "fuel"; setDots(2, 3); sfxGood(); famSayStep("spr-car-fuel"); }
        render(false);
      }));
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Pit Step 3/3: Pour exact <strong>${fuelNeed} Litres</strong> of Fuel (Tank: <strong>${litres}L</strong>)!`, "spr-car-fuel")}
      <div class="fam-scene-card" style="flex-direction:row;justify-content:center;gap:14px;">
        <div style="width:94px;height:74px;">${creature("pithelmet")}</div>
        <div style="background:#fff;border-radius:16px;padding:8px 14px;color:var(--ink);font-weight:900;border:3px solid #f59e0b;">
          Fuel Gauge: <span style="font-size:1.35rem;color:${litres === fuelNeed ? "#16a34a" : "#dc2626"};">${litres} / ${fuelNeed}L</span>
        </div>
      </div>
      <div class="xstem-controls">
        <button type="button" class="xstem-btn" data-lit="1">+1 Litre</button>
        <button type="button" class="xstem-btn" data-lit="2">+2 Litres</button>
        <button type="button" class="xstem-btn" data-lit="5">+5 Litres</button>
        <button type="button" class="xstem-btn" data-lit="-1" style="background:#fee2e2;">-1 Litre</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    $$("[data-lit]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      litres = Math.max(0, litres + Number(b.dataset.lit));
      sfxPop(litres % 5);
      if (litres > fuelNeed){ sfxGentle(); feedback(`Overflow (${litres}L > ${fuelNeed}L)! Tap -1 Litre!`); }
      if (litres === fuelNeed){
        alive = false; setDots(3, 3); sfxGood();
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .4);
        feedback("GREEN FLAG!! Tires pumped, lights spotless & exact fuel filled!");
        gameTimeout(finish, 800); return;
      }
      render(false);
    }));
  }
  render(true);
  feedback("Complete the 3-step Pit Stop: PSI gauge, mud scrub & exact fuel math!");
  onCleanup(() => { alive = false; });
}

/* ---- CARS 3: Turbo Highway 3-Lane Grand Prix ---- */
function startScarrace(stage, { finish }){
  const big = level() === "big";
  let alive = true, nitros = 0;
  const cancelLoop = sprRunLaneArcade(stage, {
    bannerHtml: (sc) => `Grand Prix! Grab ⚡ Nitro Bolts (<strong>${sc}</strong>) &amp; Dodge Rivals to the Flag!`,
    bannerClip: "spr-car-race",
    heroHtml: `<div style="width:88px;height:52px;">${creature("turbocar")}</div>`,
    targetGoal: 100,
    progressLabel: true,
    speedBase: big ? 68 : 52,
    spawnRate: big ? 0.72 : 0.9,
    makeDrop: lc => {
      const r = Math.random();
      const kind = r < .42 ? "nitro" : r < .7 ? "coin" : "cone";
      return {
        x: 94, lane: randInt(0, lc - 1), kind,
        html: kind === "nitro" ? "⚡" : kind === "coin" ? "🪙" : "🚧",
      };
    },
    onHit: o => {
      if (o.kind === "cone"){ sfxGentle(); feedback("Whoa! Swerve past traffic barriers!"); return { deltaDist: -5 }; }
      if (o.kind === "nitro"){ nitros++; sfxSleigh(); setDots(Math.min(4, nitros), 5); return { deltaScore: 1, deltaDist: 14 }; }
      sfxPop(2); return { deltaScore: 1, deltaDist: 8 };
    },
    setAliveCheck: () => alive,
    onWin: () => {
      alive = false; setDots(5, 5); sfxGood();
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4);
      feedback("FIRST PLACE!! Checkered flag won with turbo driving!");
      gameTimeout(finish, 800);
    },
  });
  setDots(0, 5);
  famSayStep("spr-car-race", true);
  feedback("Swerve across 3 highway lanes, grab ⚡ Nitro & beat the Grand Prix!");
  onCleanup(() => { alive = false; cancelLoop(); });
}

/* ---- CARS 4: Bubble Foam Wash & Night Headlight Circuit ---- */
function startScarwash(stage, { finish }){
  const big = level() === "big";
  let phase = "wash", step = 0, swBat = false, swMain = false, wireL = false, wireR = false, alive = true;
  const washLabels = ["1. Spray Pink Soap Foam", "2. Spin Blue Wash Rollers", "3. Pressure Water Rinse!"];
  setDots(0, 2);

  function render(isInit = false){
    if (!alive) return;
    if (phase === "wash"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Monster Wash (${step}/3): Tap <strong>${washLabels[step]}</strong>!`, "spr-car-foam")}
        <div class="spr-car-bay" style="background:${step >= 3 ? "#0284c7" : step >= 1 ? "#ec4899" : "#334155"};">
          <div style="width:128px;height:96px;">${creature("monstertruck")}</div>
          <button type="button" class="big-btn primary" data-wstep="1" style="background:#06b6d4;box-shadow:0 6px 0 #155e75;">${washLabels[step]}</button>
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-car-foam", true);
      $("[data-wstep]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        step++; sfxPop(step);
        if (step >= washLabels.length){
          phase = "wire"; setDots(1, 2); sfxGood(); famSayStep("spr-car-wire");
        }
        render(false);
      });
      return;
    }

    const needAll = big ? (swBat && swMain && wireL && wireR) : (swBat && wireL && wireR);
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner("Night Tunnel Ahead! Connect <strong>Battery + Both Headlights</strong>!", "spr-car-wire")}
      <div class="xcircuit-board">
        <div class="xcircuit-row">
          <button type="button" class="xstem-btn ${swBat ? "is-active" : ""}" data-cb="bat">${swBat ? "Battery ON 🔋" : "Battery OFF"}</button>
          <div class="xcircuit-wire ${swBat ? "on" : ""}"></div>
          ${big ? `<button type="button" class="xstem-btn ${swMain ? "is-active" : ""}" data-cb="main">${swMain ? "Switch ON ✓" : "High Switch"}</button>` : ""}
        </div>
        <div class="xcircuit-row">
          <button type="button" class="xstem-btn ${wireL ? "is-active" : ""}" data-cb="l">${wireL ? "Left Beam 💡" : "Connect Left"}</button>
          <button type="button" class="xstem-btn ${wireR ? "is-active" : ""}" data-cb="r">${wireR ? "Right Beam 💡" : "Connect Right"}</button>
        </div>
      </div>
      <button type="button" class="big-btn primary" data-lightsgo="1" style="background:${needAll ? "#22c55e" : "#64748b"};box-shadow:0 5px 0 #1e293b;">🚗 DRIVE THROUGH TUNNEL!</button>
    </div>`;
    famBindSpeak(stage);
    $$("[data-cb]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      const k = b.dataset.cb;
      if (k === "bat") swBat = !swBat;
      if (k === "main") swMain = !swMain;
      if (k === "l") wireL = !wireL;
      if (k === "r") wireR = !wireR;
      sfxPop(2); render(false);
    }));
    $("[data-lightsgo]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      if (!needAll){ xWiggle($("[data-lightsgo]", stage)); sfxGentle(); feedback("Turn ON Battery & connect both Headlights first!"); return; }
      alive = false; setDots(2, 2); sfxGood();
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4);
      feedback("Sparkling clean truck with bright headlights through the tunnel!");
      gameTimeout(finish, 800);
    });
  }
  render(true);
  feedback("Foam & rinse the Monster Truck, then wire both night headlights!");
  onCleanup(() => { alive = false; });
}

/* ---- CARS 5: Tap Charge Turbo into Green Zone & Smash Stunt Crates! ---- */
function startScarramp(stage, { finish }){
  const big = level() === "big";
  const needJumps = big ? 3 : 2;
  let jIdx = 0, power = 12, dir = 1, flying = false, truckPct = 0, smashed = false, raf = 0, lastTs = 0, alive = true;
  setDots(0, needJumps);

  function render(isInit = false){
    if (!alive) return;
    const lo = big ? 44 : 34, hi = big ? 76 : 78;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Stunt ${jIdx + 1}/${needJumps}: Tap <strong>⚡ CHARGE TURBO</strong> inside the Green Zone to smash crates!`, "spr-car-ramp")}
      <div class="spr-ramp-stage">
        <svg viewBox="0 0 420 148" style="width:100%;height:100%;display:block;" aria-hidden="true">
          <polygon points="16,124 142,124 142,74" fill="#f59e0b" stroke="#fff" stroke-width="2.5"/>
          <rect x="298" y="42" width="54" height="44" rx="8" fill="${smashed ? "transparent" : "#d97706"}" stroke="${smashed ? "transparent" : "#fef08a"}" stroke-width="3"/>
          ${smashed ? `<text x="325" y="72" text-anchor="middle" font-size="28">💥</text>` : `<text x="325" y="70" text-anchor="middle" font-size="22">📦</text>`}
          <rect x="336" y="108" width="70" height="22" rx="6" fill="#22c55e" stroke="#fff" stroke-width="2"/>
        </svg>
        <div data-rtruck="1" style="position:absolute;left:${6 + truckPct * 0.76}%;bottom:${22 + Math.sin((truckPct / 100) * Math.PI) * 76}px;width:74px;height:52px;pointer-events:none;">
          ${creature("monstertruck")}
        </div>
      </div>
      <div class="xtemp-track" style="height:30px;">
        <div class="xtemp-zone" style="left:${lo}%;width:${hi - lo}%;"></div>
        <div class="xtemp-marker" data-tpow="1" style="left:${power}%;width:14px;background:#fde047;"></div>
      </div>
      <button type="button" class="big-btn primary" data-launchjump="1" style="background:#ef4444;box-shadow:0 6px 0 #991b1b;">⚡ CHARGE TURBO &amp; JUMP!</button>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("spr-car-ramp", true);

    $("[data-launchjump]", stage)?.addEventListener("click", () => {
      if (!alive || flying) return;
      if (power < lo || power > hi){
        xWiggle($("[data-launchjump]", stage)); sfxGentle();
        feedback("Tap right when the yellow turbo needle enters the GREEN band!");
        return;
      }
      flying = true; truckPct = 0; smashed = false; sfxSleigh();
      let prev = 0;
      function fly(ts){
        if (!alive) return;
        const dt = Math.min(0.05, prev ? (ts - prev) / 1000 : 0.016);
        prev = ts;
        truckPct = Math.min(100, truckPct + dt * 135);
        if (!smashed && truckPct >= 62){ smashed = true; sfxGood(); burst(stage, stage.getBoundingClientRect().width * .72, stage.getBoundingClientRect().height * .36); }
        const truckEl = $("[data-rtruck]", stage);
        if (truckEl){
          truckEl.style.left = `${6 + truckPct * 0.76}%`;
          truckEl.style.bottom = `${22 + Math.sin((truckPct / 100) * Math.PI) * 76}px`;
        }
        if (truckPct >= 100){
          flying = false; jIdx++; setDots(jIdx, needJumps);
          if (jIdx >= needJumps){
            alive = false; feedback("KABOOM! Stunt crate champion!");
            gameTimeout(finish, 800); return;
          }
          truckPct = 0; smashed = false; render(false); return;
        }
        raf = requestAnimationFrame(fly);
      }
      raf = requestAnimationFrame(fly);
    });
  }

  function sweep(ts){
    if (!alive) return;
    if (!flying){
      const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
      lastTs = ts;
      power += dir * (big ? 92 : 66) * dt;
      if (power >= 92){ power = 92; dir = -1; }
      if (power <= 8){ power = 8; dir = 1; }
      const mark = $("[data-tpow]", stage);
      if (mark) mark.style.left = `${power}%`;
    } else lastTs = ts;
    raf = requestAnimationFrame(sweep);
  }
  render(true);
  raf = requestAnimationFrame(sweep);
  feedback("Time your turbo boost into the green zone to smash the flying crates!");
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); });
}

/* ---- LEGO 6: Crazy Animal Zoo Mix & Snack Feed ---- */
function startSlegotower(stage, { finish }){
  const big = level() === "big";
  const zoo = big
    ? [
        { id: "giraffe", name: "Giraffe", head: "🦒 Head", body: "🟨 Tall Neck", feet: "🥾 Hooves", food: "🌿 Tree Leaves", art: "brickgiraffe" },
        { id: "elephant", name: "Elephant", head: "🐘 Trunk Head", body: "🩶 Big Body", feet: "🦶 Stompers", food: "🥜 Crunchy Peanuts", art: "penguin" },
        { id: "croc", name: "Crocodile", head: "🐊 Snappy Head", body: "🟩 Scaly Back", feet: "🐾 Claws", food: "🍉 Sweet Melon", art: "turtle" },
        { id: "dino", name: "Brick Dino", head: "🦖 T-Rex Head", body: "🟩 Dino Tail", feet: "🦵 Big Feet", food: "🍎 Red Apple", art: "mrdinosaur" },
      ]
    : [
        { id: "giraffe", name: "Giraffe", head: "🦒 Head", body: "🟨 Tall Neck", feet: "🥾 Hooves", food: "🌿 Tree Leaves", art: "brickgiraffe" },
        { id: "elephant", name: "Elephant", head: "🐘 Trunk Head", body: "🩶 Big Body", feet: "🦶 Stompers", food: "🥜 Crunchy Peanuts", art: "penguin" },
        { id: "croc", name: "Crocodile", head: "🐊 Snappy Head", body: "🟩 Scaly Back", feet: "🐾 Claws", food: "🍉 Sweet Melon", art: "turtle" },
      ];
  let idx = 0, pickH = 0, pickB = 1, pickF = 2 % zoo.length, phase = "build", alive = true;
  setDots(0, zoo.length);

  function render(isInit = false){
    if (!alive) return;
    const goal = zoo[idx];
    const matched = pickH === idx && pickB === idx && pickF === idx;
    if (phase === "build"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Zoo ${idx + 1}/${zoo.length}: Mix Bricks to build <strong>${goal.name}</strong>!`, "spr-lego-zoo")}
        <div style="display:grid;gap:6px;width:min(360px,100%);background:#fff;border-radius:20px;padding:10px;border:3px solid #facc15;">
          <button type="button" class="xstem-btn" data-cycle="H">Head: <strong>${zoo[pickH].head}</strong> ↻</button>
          <button type="button" class="xstem-btn" data-cycle="B">Body: <strong>${zoo[pickB].body}</strong> ↻</button>
          <button type="button" class="xstem-btn" data-cycle="F">Feet: <strong>${zoo[pickF].feet}</strong> ↻</button>
        </div>
        <button type="button" class="big-btn primary" data-snapzoo="1" style="background:${matched ? "#16a34a" : "#64748b"};box-shadow:0 6px 0 #1e293b;">🧱 SNAP ${goal.name.toUpperCase()}!</button>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-lego-zoo", true);
      $$("[data-cycle]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        const c = b.dataset.cycle;
        if (c === "H") pickH = (pickH + 1) % zoo.length;
        else if (c === "B") pickB = (pickB + 1) % zoo.length;
        else pickF = (pickF + 1) % zoo.length;
        sfxPop(1); render(false);
      }));
      $("[data-snapzoo]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        if (!matched){
          xWiggle($("[data-snapzoo]", stage)); sfxGentle();
          feedback(`Match Head, Body & Feet all to ${goal.name}!`);
          return;
        }
        phase = "feed"; sfxGood(); render(false);
      });
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Yay! Tap <strong>${goal.food}</strong> to feed your ${goal.name}!`, "spr-lego-zoo")}
      <div style="width:110px;height:94px;">${creature(goal.art)}</div>
      <div class="fam-choice-grid">
        ${shuffle([...zoo]).map(z => `<button type="button" class="fam-card-btn" data-zfood="${z.id === goal.id ? "ok" : "no"}">${z.food}</button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    $$("[data-zfood]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      if (b.dataset.zfood !== "ok"){ xWiggle(b); sfxGentle(); feedback(`${goal.name} loves ${goal.food}!`); return; }
      idx++; setDots(idx, zoo.length);
      burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .4); sfxGood();
      if (idx >= zoo.length){
        alive = false; feedback("Roar! Full happy LEGO zoo buddies!");
        gameTimeout(finish, 800); return;
      }
      phase = "build"; pickH = (idx + 1) % zoo.length; pickB = idx; pickF = (idx + 2) % zoo.length;
      render(false);
    }));
  }
  render(true);
  feedback("Tap Head, Body, and Feet bricks to mix or match each zoo buddy!");
  onCleanup(() => { alive = false; });
}

/* ---- LEGO 7: Knock-Down Castle Catapult ---- */
function startSlegocastle(stage, { finish }){
  const big = level() === "big";
  const towers = big
    ? [{ id: 0, lbl: "Left Gate", x: 18, hit: false }, { id: 1, lbl: "Center Keep", x: 42, hit: false }, { id: 2, lbl: "Bell Spire", x: 64, hit: false }, { id: 3, lbl: "Right Tower", x: 86, hit: false }]
    : [{ id: 0, lbl: "Left Tower", x: 20, hit: false }, { id: 1, lbl: "Center Keep", x: 50, hit: false }, { id: 2, lbl: "Right Tower", x: 80, hit: false }];
  let aim = 0, loaded = false, alive = true;
  setDots(0, towers.length);

  function render(isInit = false){
    if (!alive) return;
    const remain = towers.filter(t => !t.hit).length;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Castle Smash (${towers.length - remain}/${towers.length}): Load Ball, Aim a standing Tower &amp; <strong>FLING!</strong>`, "spr-lego-catapult")}
      <div class="spr-crane-bay" style="background:linear-gradient(180deg,#bae6fd,#fde68a 74%,#86efac 74%);">
        ${towers.map((t, i) => `
          <div style="position:absolute;bottom:24px;left:${t.x}%;width:52px;height:${t.hit ? 20 : 88}px;margin-left:-26px;border-radius:8px;background:${t.hit ? "#94a3b8" : "#facc15"};border:${aim === i ? "4px solid #ef4444" : "3px solid #07304d"};display:grid;place-items:center;font-size:1.4rem;">
            ${t.hit ? "💥" : "🏰"}
          </div>`).join("")}
        <div style="position:absolute;bottom:6px;left:${towers[aim].x}%;width:40px;height:24px;margin-left:-20px;text-align:center;font-size:1.3rem;">${loaded ? "🟡" : "🎯"}</div>
      </div>
      <div class="xstem-controls">
        ${towers.map((t, i) => `<button type="button" class="xstem-btn ${aim === i ? "is-active" : ""}" data-caim="${i}" ${t.hit ? "disabled" : ""}>Aim ${t.lbl}</button>`).join("")}
      </div>
      <div class="xstem-controls">
        <button type="button" class="big-btn primary" data-cload="1" style="background:${loaded ? "#16a34a" : "#f59e0b"};box-shadow:0 5px 0 #78350f;color:#07304d;">${loaded ? "✔ Loaded!" : "1. Load Soft Ball"}</button>
        <button type="button" class="big-btn primary" data-cfling="1" style="background:#ef4444;box-shadow:0 5px 0 #991b1b;">2. 💥 FLING!</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("spr-lego-catapult", true);

    $$("[data-caim]", stage).forEach(b => b.addEventListener("click", () => { aim = Number(b.dataset.caim); sfxPop(1); render(false); }));
    $("[data-cload]", stage)?.addEventListener("click", () => { loaded = true; sfxPop(2); render(false); });
    $("[data-cfling]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      if (!loaded){ xWiggle($("[data-cload]", stage)); sfxGentle(); feedback("Tap Load Soft Ball first!"); return; }
      const target = towers[aim];
      if (target.hit){ sfxGentle(); feedback("Choose a standing brick tower to tumble!"); return; }
      target.hit = true; loaded = false;
      const done = towers.filter(t => t.hit).length;
      setDots(done, towers.length);
      burst(stage, stage.getBoundingClientRect().width * (target.x / 100), stage.getBoundingClientRect().height * .4);
      sfxSleigh();
      const next = towers.find(t => !t.hit);
      if (next) aim = next.id;
      if (done >= towers.length){
        alive = false; feedback("KABOOM! All castle blocks tumbled down! Wake up friendly dragon!");
        gameTimeout(finish, 800); return;
      }
      render(false);
    });
  }
  render(true);
  feedback("Load the brick catapult, aim at each standing tower, and fling!");
  onCleanup(() => { alive = false; });
}

/* ---- LEGO 8: Jungle Chopper Crane Rescue ---- */
function startSlegoheli(stage, { finish }){
  const big = level() === "big";
  const goals = big
    ? [{ lbl: "Monkey 🐒", x: 20 }, { lbl: "Crate 📦", x: 46 }, { lbl: "Hippo 🦛", x: 74 }, { lbl: "Safari Jeep 🚙", x: 86 }]
    : [{ lbl: "Monkey 🐒", x: 24 }, { lbl: "Crate 📦", x: 54 }, { lbl: "Hippo 🦛", x: 82 }];
  let rescued = 0, heliX = 50, alive = true;
  setDots(0, goals.length);

  function render(isInit = false){
    if (!alive) return;
    const cur = goals[rescued];
    const inRange = Math.abs(heliX - cur.x) <= (big ? 11 : 15);
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Rescue (${rescued}/${goals.length}): Fly Chopper above <strong>${cur.lbl}</strong> &amp; tap Drop Hook!`, "spr-lego-heli")}
      <div class="spr-crane-bay" data-sky="1" style="background:linear-gradient(180deg,#bae6fd,#dcfce7 66%,#0284c7 66%);">
        <div class="spr-crane-hook" style="left:${heliX}%;top:10px;width:84px;height:66px;margin-left:-42px;">${creature("junglechopper")}</div>
        <div style="position:absolute;bottom:14px;left:${cur.x}%;width:72px;margin-left:-36px;text-align:center;font-weight:900;font-size:1.1rem;background:#fef08a;border-radius:14px;padding:4px 6px;border:3px solid #07304d;">${cur.lbl}</div>
      </div>
      <div class="xstem-controls">
        <button type="button" class="xstem-btn" data-hdir="-12">⬅ Fly Left</button>
        <button type="button" class="big-btn primary" data-hhook="1" style="min-height:54px;padding:10px 20px;background:${inRange ? "#16a34a" : "#64748b"};box-shadow:0 5px 0 #1e293b;">🪝 DROP HOOK!</button>
        <button type="button" class="xstem-btn" data-hdir="12">Fly Right ➡</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("spr-lego-heli", true);

    const sky = $("[data-sky]", stage);
    sky?.addEventListener("pointerdown", e => {
      if (!alive) return;
      const r = sky.getBoundingClientRect();
      heliX = Math.max(12, Math.min(88, ((e.clientX - r.left) / r.width) * 100));
      sfxPop(1); render(false);
    });
    $$("[data-hdir]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      heliX = Math.max(12, Math.min(88, heliX + Number(b.dataset.hdir)));
      sfxPop(1); render(false);
    }));
    $("[data-hhook]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      if (!inRange){ xWiggle($("[data-hhook]", stage)); sfxGentle(); feedback(`Fly ${heliX < cur.x ? "Right ➡" : "Left ⬅"} closer over ${cur.lbl}!`); return; }
      rescued++; setDots(rescued, goals.length);
      burst(stage, stage.getBoundingClientRect().width * (cur.x / 100), stage.getBoundingClientRect().height * .55);
      sfxGood();
      if (rescued >= goals.length){
        alive = false; feedback("Air lift complete! All safari toys rescued!");
        gameTimeout(finish, 800); return;
      }
      render(false);
    });
  }
  render(true);
  feedback("Steer the jungle chopper left or right above each toy and drop the hook!");
  onCleanup(() => { alive = false; });
}

/* ---- LEGO 9: Rainbow Roller Coaster Snap & Bell Ride ---- */
function startSlegopark(stage, { finish }){
  const big = level() === "big";
  const tracks = ["Start Hill", "Rainbow Loop", "Finish Dip"];
  const bells = big ? [28, 52, 74, 90] : [30, 62, 86];
  let phase = "snap", snapped = 0, cartPct = 0, rung = 0, raf = 0, lastTs = 0, alive = true;
  setDots(0, 1 + bells.length);

  function renderBuild(isInit = false){
    if (!alive) return;
    const next = tracks[snapped];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Coaster Build (${snapped + 1}/3): Snap <strong>${next}</strong> Track!`, "spr-lego-coaster")}
      <div style="width:128px;height:94px;">${creature("brickcoaster")}</div>
      <div class="xstem-controls">
        ${tracks.map((t, i) => `<button type="button" class="xstem-btn ${i < snapped ? "is-done" : ""}" data-trsnap="${i}" ${i < snapped ? "disabled" : ""}>${t}</button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("spr-lego-coaster", true);
    $$("[data-trsnap]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      if (Number(b.dataset.trsnap) !== snapped){ xWiggle(b); sfxGentle(); feedback(`Snap ${next} next!`); return; }
      snapped++; sfxPop(snapped);
      if (snapped >= tracks.length){
        phase = "ride"; setDots(1, 1 + bells.length); sfxGood();
        startRide(); return;
      }
      renderBuild(false);
    }));
  }

  function startRide(){
    if (!alive) return;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Coaster Ride! Bells (${rung}/${bells.length}): Tap <strong>🔔 RING BELL!</strong> over each Golden Star!`, "spr-lego-coaster")}
      <div class="spr-ramp-stage" style="background:linear-gradient(180deg,#1e1b4b,#4338ca);">
        <svg viewBox="0 0 420 148" style="width:100%;height:100%;display:block;" aria-hidden="true">
          <path d="M12 110 Q110 22 210 92 T408 42" fill="none" stroke="#facc15" stroke-width="10" stroke-linecap="round"/>
        </svg>
        ${bells.map((bx, i) => `<div style="position:absolute;left:${bx}%;top:42%;transform:translate(-50%,-50%);font-size:1.5rem;opacity:${i < rung ? .3 : 1};">${i < rung ? "✨" : "🔔"}</div>`).join("")}
        <div data-cart="1" style="position:absolute;left:5%;top:46%;width:64px;height:44px;transform:translate(-50%,-50%);">${creature("brickcoaster")}</div>
      </div>
      <button type="button" class="big-btn primary" data-ringbell="1" style="background:#f59e0b;box-shadow:0 6px 0 #b45309;color:#07304d;">🔔 RING BELL! WHEEE!</button>
    </div>`;
    famBindSpeak(stage);
    $("[data-ringbell]", stage)?.addEventListener("click", () => {
      if (!alive || phase !== "ride") return;
      const hitBell = bells.findIndex((bx, i) => i === rung && Math.abs(cartPct - bx) <= (big ? 16 : 22));
      if (hitBell >= 0){
        rung++; setDots(1 + rung, 1 + bells.length);
        sfxBell(660 + rung * 110);
        burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .4);
        if (rung >= bells.length){
          alive = false; cancelAnimationFrame(raf);
          feedback("WHEEE! Best rainbow roller coaster ride ever!");
          gameTimeout(finish, 800); return;
        }
        startRide();
      } else {
        sfxPop(1); feedback("Tap Bell Ring right as your coaster zooms through a 🔔 Star!");
      }
    });
    function loop(ts){
      if (!alive || phase !== "ride") return;
      const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
      lastTs = ts;
      cartPct = (cartPct + dt * (big ? 38 : 29)) % 102;
      const cart = $("[data-cart]", stage);
      if (cart){
        cart.style.left = `${4 + cartPct * 0.9}%`;
        cart.style.top = `${60 - Math.sin((cartPct / 100) * Math.PI * 2) * 24}%`;
      }
      raf = requestAnimationFrame(loop);
    }
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }
  renderBuild(true);
  feedback("Build the rainbow roller coaster and ring bells at thrilling drops!");
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); });
}

/* ---- LEGO 10: Silly Rainbow Monster Creator & Disco Party ---- */
function startSlegomonster(stage, { finish }){
  const big = level() === "big";
  const cols = [{ lbl: "Purple", h: "#a855f7" }, { lbl: "Lime", h: "#22c55e" }, { lbl: "Coral", h: "#f43f5e" }, { lbl: "Sky", h: "#0ea5e9" }];
  const eyes = [1, 2, 3];
  const hats = [{ id: "crown", lbl: "👑 Crown" }, { id: "horns", lbl: "😈 Horns" }, { id: "prop", lbl: "🧢 Cap" }];
  let bodyCol = 0, eyeCnt = 2, hatIdx = 0, phase = "build", popped = 0, stars = [], needStars = big ? 6 : 4, alive = true;
  setDots(0, 1 + needStars);

  function monsterSvg(bounce = 0){
    const hex = cols[bodyCol].h;
    const eyeXs = eyeCnt === 1 ? [100] : eyeCnt === 2 ? [82, 118] : [74, 100, 126];
    const topArt = hatIdx === 0
      ? `<polygon points="74,34 82,12 96,26 100,10 104,26 118,12 126,34" fill="#facc15" stroke="#07304d" stroke-width="3.5" stroke-linejoin="round"/>`
      : hatIdx === 1
      ? `<polygon points="62,38 50,14 78,30" fill="#fde047" stroke="#07304d" stroke-width="3.5"/><polygon points="138,38 150,14 122,30" fill="#fde047" stroke="#07304d" stroke-width="3.5"/>`
      : `<path d="M68 34c8-20 56-20 64 0z" fill="#ef4444" stroke="#07304d" stroke-width="3.5"/><rect x="86" y="12" width="28" height="6" rx="3" fill="#facc15" stroke="#07304d" stroke-width="2"/>`;
    return `<svg viewBox="0 0 200 132" style="width:170px;height:112px;transform:translateY(${bounce}px);transition:transform .2s;">${topArt}
      <rect x="52" y="34" width="96" height="78" rx="24" fill="${hex}" stroke="#07304d" stroke-width="5"/>
      ${eyeXs.map(x => `<circle cx="${x}" cy="60" r="12" fill="#fff" stroke="#07304d" stroke-width="3.5"/><circle cx="${x}" cy="60" r="5" fill="#07304d"/>`).join("")}
      <path d="M74 88q26 16 52 0" fill="none" stroke="#07304d" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="66" y="112" width="20" height="14" rx="5" fill="#07304d"/><rect x="114" y="112" width="20" height="14" rx="5" fill="#07304d"/>
    </svg>`;
  }

  function render(isInit = false){
    if (!alive) return;
    if (phase === "build"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner("Monster Lab: Pick Color, Googly Eyes &amp; Hat, then start the <strong>DANCE PARTY!</strong>", "spr-lego-monster")}
        ${monsterSvg()}
        <div class="xstem-controls">
          ${cols.map((c, i) => `<button type="button" class="xstem-btn ${bodyCol === i ? "is-active" : ""}" data-mcol="${i}" style="background:${c.h};color:#fff;">${c.lbl}</button>`).join("")}
        </div>
        <div class="xstem-controls">
          ${eyes.map(n => `<button type="button" class="xstem-btn ${eyeCnt === n ? "is-active" : ""}" data-meye="${n}">${n} Eye${n > 1 ? "s" : ""}</button>`).join("")}
          ${hats.map((h, i) => `<button type="button" class="xstem-btn ${hatIdx === i ? "is-active" : ""}" data-mhat="${i}">${h.lbl}</button>`).join("")}
        </div>
        <button type="button" class="big-btn primary" data-mparty="1" style="background:#a855f7;box-shadow:0 6px 0 #581c87;">🕺 START DANCE PARTY!</button>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-lego-monster", true);
      $$("[data-mcol]", stage).forEach(b => b.addEventListener("click", () => { bodyCol = Number(b.dataset.mcol); sfxPop(1); render(false); }));
      $$("[data-meye]", stage).forEach(b => b.addEventListener("click", () => { eyeCnt = Number(b.dataset.meye); sfxPop(2); render(false); }));
      $$("[data-mhat]", stage).forEach(b => b.addEventListener("click", () => { hatIdx = Number(b.dataset.mhat); sfxPop(3); render(false); }));
      $("[data-mparty]", stage)?.addEventListener("click", () => {
        phase = "dance"; setDots(1, 1 + needStars); sfxSleigh();
        stars = Array.from({ length: needStars }, (_, i) => ({ id: i, x: 14 + (i * 15) % 76, y: 20 + ((i * 23) % 52), popped: false }));
        render(false);
      });
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Monster Disco! Pop <strong>${popped}/${needStars} Musical Stars!</strong>`, "spr-lego-monster")}
      <div class="spr-crane-bay" style="background:radial-gradient(circle at 50% 40%,#7e22ce,#1e1b4b);height:210px;">
        <div style="position:absolute;left:50%;bottom:8px;transform:translateX(-50%);">${monsterSvg(popped % 2 === 0 ? 0 : -10)}</div>
        ${stars.filter(s => !s.popped).map(s => `<button type="button" data-dstar="${s.id}" style="position:absolute;left:${s.x}%;top:${s.y}%;width:52px;height:52px;border-radius:50%;border:3px solid #fff;background:#facc15;font-size:1.5rem;cursor:pointer;">🎵</button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    $$("[data-dstar]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      const st = stars.find(s => s.id === Number(b.dataset.dstar));
      if (!st || st.popped) return;
      st.popped = true; popped++; setDots(1 + popped, 1 + needStars);
      sfxBell(520 + popped * 90);
      if (popped >= needStars){
        alive = false; burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .4);
        sfxGood(); feedback("GROOVY! Best LEGO monster dance party!");
        gameTimeout(finish, 800); return;
      }
      render(false);
    }));
  }
  render(true);
  feedback("Invent your silly LEGO monster and tap falling disco stars!");
  onCleanup(() => { alive = false; });
}

/* ---- PEPPA 6: Find George's Lost Mr. Dinosaur ---- */
function startSpeppadino(stage, { finish }){
  const big = level() === "big";
  const rooms = big
    ? [
        { name: "Living Room", spots: ["🛋 Red Sofa", "🪟 Blue Curtains", "📰 Newspaper", "🧸 Toy Box"], dinoAt: 2, deco: ["👓 Daddy's Glasses", "⚽ Bouncy Ball", "🦖 DINE-SAW!!", "🦆 Rubber Duck"] },
        { name: "Muddy Garden", spots: ["🪴 Flowerpot", "🌳 Green Bush", "🏡 Playhouse", "🧺 Picnic Basket"], dinoAt: 1, deco: ["🐸 Hop Frog!", "🦖 DINE-SAW!!", "🦋 Butterfly", "🍓 Berry Bowl"] },
        { name: "Bedtime Tent", spots: ["🛏 Blue Pillow", "🚀 Moon Rug", "🎒 School Bag", "🎸 Toy Guitar"], dinoAt: 0, deco: ["🦖 DINE-SAW!!", "⭐ Star Lamp", "📘 Storybook", "🧦 Fuzzy Sock"] },
      ]
    : [
        { name: "Living Room", spots: ["🛋 Red Sofa", "🪟 Blue Curtains", "📰 Newspaper", "🧸 Toy Box"], dinoAt: 1, deco: ["👓 Glasses", "🦖 DINE-SAW!!", "🦆 Duck", "⚽ Ball"] },
        { name: "Muddy Garden", spots: ["🪴 Flowerpot", "🌳 Green Bush", "🏡 Playhouse", "🧺 Picnic Basket"], dinoAt: 2, deco: ["🐸 Ribbit!", "🦋 Flutter!", "🦖 DINE-SAW!!", "🍓 Berries"] },
      ];
  let rIdx = 0, opened = [], found = false, alive = true;
  setDots(0, rooms.length);

  function render(isInit = false){
    if (!alive) return;
    const rm = rooms[rIdx];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`${rm.name} (${rIdx + 1}/${rooms.length}): Tap hiding spots to find <strong>Mr. Dinosaur 🦖</strong>!`, "spr-pep-dino")}
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="width:76px;height:76px;">${sprPeppaFullSvg("george")}</div>
        <div style="font-weight:900;color:#fff;font-size:1.05rem;">${found ? "DINE-SAW!! Giant George hug!" : "Waah! Where is Mr. Dinosaur?"}</div>
      </div>
      <div class="fam-choice-grid">
        ${rm.spots.map((s, i) => {
          const isOpen = opened.includes(i), isDino = i === rm.dinoAt;
          return `<button type="button" class="fam-card-btn ${isOpen && isDino ? "is-correct" : ""}" data-peek="${i}" style="min-height:86px;${isOpen && !isDino ? "opacity:.7;" : ""}">
            ${isOpen ? `<span style="font-size:1.45rem;">${rm.deco[i]}</span>` : `<span>${s}</span>`}
          </button>`;
        }).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("spr-pep-dino", true);

    $$("[data-peek]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || found) return;
      const i = Number(b.dataset.peek);
      if (opened.includes(i)) return;
      opened.push(i);
      if (i === rm.dinoAt){
        found = true; setDots(rIdx + 1, rooms.length);
        burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .45);
        sfxGood();
        render(false);
        gameTimeout(() => {
          if (!alive) return;
          rIdx++;
          if (rIdx >= rooms.length){
            alive = false; feedback("Dine-saw! George hugged Mr. Dinosaur tight!");
            gameTimeout(finish, 400);
          } else {
            opened = []; found = false; render(false);
          }
        }, 700);
      } else {
        sfxPop(1); feedback(`Haha, found ${rm.deco[i]}! Keep peeking!`); render(false);
      }
    }));
  }
  render(true);
  feedback("Help George lift cushions, curtains, and bushes to spot green Mr. Dinosaur!");
  onCleanup(() => { alive = false; });
}

/* ---- PEPPA 7: Miss Rabbit's Seaside Ice Cream Van ---- */
function startSpeppaice(stage, { finish }){
  const big = level() === "big";
  const flavors = [
    { id: "pink", lbl: "🍓 Strawberry", col: "#f472b6" },
    { id: "mint", lbl: "🍏 Mint Choc", col: "#4ade80" },
    { id: "choc", lbl: "🍫 Chocolate", col: "#92400e" },
    { id: "blue", lbl: "🫐 Blueberry", col: "#38bdf8" },
  ];
  const orders = big
    ? [
        { who: "George", seq: ["pink", "mint"] },
        { who: "Suzy", seq: ["mint", "blue", "pink"] },
        { who: "Peppa", seq: ["pink", "choc", "mint", "blue"] },
      ]
    : [
        { who: "George", seq: ["pink", "mint"] },
        { who: "Peppa", seq: ["pink", "blue", "mint"] },
      ];
  let idx = 0, stack = [], alive = true;
  setDots(0, orders.length);

  function render(isInit = false){
    if (!alive) return;
    const ord = orders[idx];
    const coneSvg = `<svg viewBox="0 0 100 130" style="width:94px;height:120px;">
      <polygon points="32,76 68,76 50,124" fill="#f59e0b" stroke="#07304d" stroke-width="3.5" stroke-linejoin="round"/>
      ${stack.map((sid, i) => `<circle cx="50" cy="${66 - i * 19}" r="18" fill="${flavors.find(f => f.id === sid).col}" stroke="#07304d" stroke-width="3"/>`).join("")}
    </svg>`;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Order ${idx + 1}/${orders.length} for <strong>${ord.who}</strong>: Stack Bottom to Top!`, "spr-pep-ice")}
      <div style="display:flex;align-items:center;gap:14px;background:#fff;border-radius:20px;padding:10px 14px;border:3px solid #f472b6;">
        ${coneSvg}
        <div style="text-align:left;">
          <div style="font-weight:900;color:#07304d;margin-bottom:6px;">Order Card:</div>
          ${[...ord.seq].reverse().map(sid => {
            const fl = flavors.find(f => f.id === sid);
            return `<div style="font-weight:800;font-size:.9rem;padding:2px 8px;border-radius:10px;background:${fl.col};color:#fff;margin-bottom:4px;">${fl.lbl}</div>`;
          }).join("")}
        </div>
      </div>
      <div class="xstem-controls">
        ${flavors.map(f => `<button type="button" class="xstem-btn" data-scoop="${f.id}" style="background:${f.col};color:#fff;">+ ${f.lbl}</button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("spr-pep-ice", true);

    $$("[data-scoop]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      const want = ord.seq[stack.length];
      if (b.dataset.scoop !== want){
        const w = flavors.find(f => f.id === want);
        xWiggle(b); sfxGentle(); feedback(`Next scoop is ${w.lbl}!`); return;
      }
      stack.push(want); sfxPop(stack.length);
      if (stack.length >= ord.seq.length){
        idx++; setDots(idx, orders.length);
        burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .4);
        sfxGood();
        if (idx >= orders.length){
          alive = false; feedback("Yummy! Tallest seaside ice cream cones served!");
          gameTimeout(finish, 800); return;
        }
        stack = [];
      }
      render(false);
    }));
  }
  render(true);
  feedback("Stack colorful ice cream scoops from bottom up for Peppa's friends!");
  onCleanup(() => { alive = false; });
}

/* ---- PEPPA 8: Woods Campfire, Torchlight Owls & Mallows ---- */
function startSpeppacamp(stage, { finish }){
  const big = level() === "big";
  const critters = big
    ? [{ id: 0, x: 18, y: 30, ic: "🦉", lbl: "Owl" }, { id: 1, x: 78, y: 28, ic: "🦔", lbl: "Hedgehog" }, { id: 2, x: 32, y: 74, ic: "✨", lbl: "Fireflies" }, { id: 3, x: 72, y: 72, ic: "🦊", lbl: "Fox" }]
    : [{ id: 0, x: 22, y: 32, ic: "🦉", lbl: "Owl" }, { id: 1, x: 78, y: 34, ic: "🦔", lbl: "Hedgehog" }, { id: 2, x: 48, y: 74, ic: "✨", lbl: "Fireflies" }];
  let phase = "pegs", pegs = 0, bx = 50, by = 50, spotted = [], toasts = 0, alive = true;
  setDots(0, 2 + critters.length);

  function render(isInit = false){
    if (!alive) return;
    if (phase === "pegs"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Pitch Tent (${pegs}/3): Hammer wooden tent pegs cleanly!`, "spr-pep-camp")}
        <div style="width:116px;height:96px;">${creature("campfiretent")}</div>
        <button type="button" class="big-btn primary" data-hpeg="1" style="background:#0284c7;box-shadow:0 6px 0 #075985;">🔨 TAP TENT PEG (${pegs}/3)!</button>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-pep-camp", true);
      $("[data-hpeg]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        pegs++; setDots(pegs >= 3 ? 1 : 0, 2 + critters.length); sfxPop(pegs);
        if (pegs >= 3){ phase = "torch"; sfxGood(); }
        render(false);
      });
      return;
    }

    if (phase === "torch"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Night Woods (${spotted.length}/${critters.length}): Drag Torchlight &amp; Tap Shy Buddies!`, "spr-pep-camp")}
        <div class="spr-woods-box" data-woods="1">
          <div class="spr-beam-circle" data-beam="1" style="left:${bx}%;top:${by}%;"></div>
          ${critters.map(c => {
            const done = spotted.includes(c.id);
            const lit = done || Math.hypot(bx - c.x, by - c.y) < 28;
            return `<button type="button" class="spr-critter-spot ${done ? "is-done" : ""}" data-cspot="${c.id}" ${done ? "disabled" : ""} style="left:${c.x}%;top:${c.y}%;opacity:${lit ? 1 : .25};">${lit ? c.ic : "?"}</button>`;
          }).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      const woods = $("[data-woods]", stage);
      const moveBeam = e => {
        const r = woods.getBoundingClientRect();
        bx = Math.max(8, Math.min(92, ((e.clientX - r.left) / r.width) * 100));
        by = Math.max(12, Math.min(88, ((e.clientY - r.top) / r.height) * 100));
        const bm = $("[data-beam]", stage);
        if (bm){ bm.style.left = `${bx}%`; bm.style.top = `${by}%`; }
        $$("[data-cspot]", stage).forEach(btn => {
          const c = critters[Number(btn.dataset.cspot)];
          const lit = spotted.includes(c.id) || Math.hypot(bx - c.x, by - c.y) < 28;
          btn.style.opacity = lit ? "1" : ".25";
          btn.textContent = lit ? c.ic : "?";
        });
      };
      woods?.addEventListener("pointermove", moveBeam);
      woods?.addEventListener("pointerdown", moveBeam);
      $$("[data-cspot]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        const c = critters[Number(b.dataset.cspot)];
        if (spotted.includes(c.id)) return;
        spotted.push(c.id); setDots(1 + spotted.length, 2 + critters.length); sfxBell(680);
        if (spotted.length >= critters.length){ phase = "mallow"; sfxGood(); }
        render(false);
      }));
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Cozy Fire (${toasts}/3): Toast fluffy marshmallows with Peppa &amp; George!`, "spr-pep-camp")}
      <div style="font-size:3rem;">${toasts === 0 ? "🔥⬜" : toasts === 1 ? "🔥🍡" : "🔥✨🍡✨"}</div>
      <button type="button" class="big-btn primary" data-toast="1" style="background:#f97316;box-shadow:0 6px 0 #9a3412;">🍡 TOAST MARSHMALLOW!</button>
    </div>`;
    famBindSpeak(stage);
    $("[data-toast]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      toasts++; sfxPop(toasts);
      if (toasts >= 3){
        alive = false; setDots(2 + critters.length, 2 + critters.length);
        burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .4);
        sfxGood(); feedback("Yum! Golden campfire marshmallows & twinkly owls!");
        gameTimeout(finish, 800); return;
      }
      render(false);
    });
  }
  render(true);
  feedback("Hammer tent pegs, shine the flashlight to spot owls & toast mallows!");
  onCleanup(() => { alive = false; });
}

/* ---- PEPPA 9: Granny Pig's Clucking Chickens ---- */
function startSpeppafarm(stage, { finish }){
  const big = level() === "big";
  const needEggs = big ? 4 : 3;
  let phase = "worms", worms = 0, corns = 0, eggs = 0, alive = true;
  setDots(0, 2 + needEggs);

  function render(isInit = false){
    if (!alive) return;
    if (phase === "worms"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Farm 1 · Peek Pots (${worms}/3): Find wiggly worms for Granny's hens!`, "spr-pep-farm")}
        <div class="fam-choice-grid">
          ${[0, 1, 2].map(i => `<button type="button" class="fam-card-btn ${i < worms ? "is-done" : ""}" data-pot="${i}" ${i < worms ? "disabled" : ""}>
            <span style="font-size:1.8rem;">${i < worms ? "🪱 Found!" : "🪴 Flowerpot"}</span>
          </button>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-pep-farm", true);
      $$("[data-pot]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        worms++; setDots(worms >= 3 ? 1 : 0, 2 + needEggs); sfxPop(worms);
        if (worms >= 3){ phase = "corn"; sfxGood(); }
        render(false);
      }));
      return;
    }
    if (phase === "corn"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Farm 2 · Scatter Corn (${corns}/3): Feed Sarah &amp; Jemima Hens!`, "spr-pep-farm")}
        <div style="width:116px;height:96px;">${creature("grannychick")}</div>
        <button type="button" class="big-btn primary" data-corn="1" style="background:#eab308;box-shadow:0 6px 0 #854d0e;color:#07304d;">🌽 SCATTER CORN (${corns}/3)!</button>
      </div>`;
      famBindSpeak(stage);
      $("[data-corn]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        corns++; setDots(corns >= 3 ? 2 : 1, 2 + needEggs); sfxPop(corns);
        if (corns >= 3){ phase = "eggs"; sfxGood(); }
        render(false);
      });
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Farm 3 · Nest Eggs (${eggs}/${needEggs}): Gather Golden Eggs!`, "spr-pep-farm")}
      <div class="fam-choice-grid">
        ${Array.from({ length: needEggs }, (_, i) => `<button type="button" class="fam-card-btn ${i < eggs ? "is-done" : ""}" data-egg="${i}" ${i < eggs ? "disabled" : ""}>
          <span style="font-size:1.8rem;">${i < eggs ? "🧺 Safe!" : "🥚 Golden Egg"}</span>
        </button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    $$("[data-egg]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      eggs++; setDots(2 + eggs, 2 + needEggs); sfxBell(620 + eggs * 80);
      if (eggs >= needEggs){
        alive = false; burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .4);
        sfxGood(); feedback("Bawk bawk! Warm eggs & very happy hens at Granny Pig's farm!");
        gameTimeout(finish, 800); return;
      }
      render(false);
    }));
  }
  render(true);
  feedback("Dig for worms, scatter golden corn, and collect cozy nest eggs!");
  onCleanup(() => { alive = false; });
}

/* ---- PEPPA 10: Birthday Disco Balloons, Confetti & Star Pinata ---- */
function startSpeppaparty(stage, { finish }){
  const big = level() === "big";
  const needBalloons = big ? 3 : 2;
  let phase = "balloon", bDone = 0, bSize = 32, starsLeft = big ? 5 : 4, whacks = 0, alive = true;
  setDots(0, needBalloons + 2);

  function render(isInit = false){
    if (!alive) return;
    if (phase === "balloon"){
      const inBand = bSize >= 62 && bSize <= 88;
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Balloons (${bDone + 1}/${needBalloons}): Pump into the <strong>Green Ring (Now ${bSize}%)</strong> &amp; Tie!`, "spr-pep-party")}
        <div style="width:140px;height:140px;display:grid;place-items:center;border-radius:50%;border:5px dashed ${inBand ? "#4ade80" : "#facc15"};background:rgba(255,255,255,.1);">
          <div style="width:${bSize}px;height:${bSize}px;border-radius:50%;background:${["#f472b6", "#38bdf8", "#facc15"][bDone % 3]};border:3px solid #fff;transition:width .14s,height .14s;"></div>
        </div>
        <div class="xstem-controls">
          <button type="button" class="big-btn primary" data-bpump="1" style="background:#ec4899;box-shadow:0 5px 0 #9d174d;">🎈 PUMP AIR</button>
          <button type="button" class="big-btn primary" data-btie="1" style="background:${inBand ? "#16a34a" : "#64748b"};box-shadow:0 5px 0 #1e293b;">🎀 TIE KNOT!</button>
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-pep-party", true);
      $("[data-bpump]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        bSize += 16; sfxPop(1);
        if (bSize > 98){ bSize = 32; sfxGentle(); feedback("Whoops! POP! Pump gently into the green band!"); }
        render(false);
      });
      $("[data-btie]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        if (!inBand){ xWiggle($("[data-btie]", stage)); sfxGentle(); feedback("Pump a little bigger into the green 62-88% ring first!"); return; }
        bDone++; setDots(bDone, needBalloons + 2); sfxGood(); bSize = 32;
        if (bDone >= needBalloons) phase = "stars";
        render(false);
      });
      return;
    }

    if (phase === "stars"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Confetti Pop! Tap <strong>${starsLeft} Party Stars!</strong>`, "spr-pep-party")}
        <div class="xstem-controls">
          ${Array.from({ length: starsLeft }, () => `<button type="button" class="big-btn primary" data-pstar="1" style="background:#facc15;color:#07304d;box-shadow:0 5px 0 #b45309;font-size:1.8rem;">🎉</button>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      $$("[data-pstar]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        starsLeft--; sfxPop(starsLeft + 1);
        if (starsLeft <= 0){ phase = "pinata"; setDots(needBalloons + 1, needBalloons + 2); sfxGood(); }
        render(false);
      }));
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Star Pinata (${whacks}/3): Swing bat to open party treats!`, "spr-pep-party")}
      <div style="width:120px;height:106px;">${creature("partypinata")}</div>
      <button type="button" class="big-btn primary" data-whack="1" style="background:#a855f7;box-shadow:0 6px 0 #581c87;">🪅 SWING BAT (${whacks}/3)!</button>
    </div>`;
    famBindSpeak(stage);
    $("[data-whack]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      whacks++; sfxSleigh();
      burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .4);
      if (whacks >= 3){
        alive = false; setDots(needBalloons + 2, needBalloons + 2);
        feedback("HAPPY BIRTHDAY PEPPA!! Pinata burst with sweet surprises!");
        gameTimeout(finish, 800); return;
      }
      render(false);
    });
  }
  render(true);
  feedback("Pump party balloons, pop stars, and crack the giant star pinata!");
  onCleanup(() => { alive = false; });
}

/* ---- CARS 6: Neon Spray Paint, Decals & Funny Horn Studio ---- */
function startScarpaint(stage, { finish }){
  const big = level() === "big";
  const paints = ["#ef4444", "#22c55e", "#2563eb", "#a855f7", "#f59e0b"];
  const decals = [{ id: "flame", lbl: "🔥 Flame" }, { id: "bolt", lbl: "⚡ Bolt" }, { id: "shark", lbl: "🦈 Shark" }];
  const horns = [{ lbl: "📯 AWOOGA!", f: 310 }, { lbl: "🦆 QUACK!", f: 460 }, { lbl: "🚨 TURBO!", f: 740 }];
  let bodyC = "#ef4444", roofC = "#facc15", decal = "", honked = new Set(), bodyPainted = false, roofPainted = false, alive = true;
  const needHorns = big ? 3 : 2;
  setDots(0, 3 + needHorns);

  function render(isInit = false){
    if (!alive) return;
    const ready = bodyPainted && roofPainted && !!decal && honked.size >= needHorns;
    const doneDots = (bodyPainted ? 1 : 0) + (roofPainted ? 1 : 0) + (decal ? 1 : 0) + Math.min(needHorns, honked.size);
    setDots(doneDots, 3 + needHorns);
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner("Paint Shop: Spray <strong>Body &amp; Wing</strong>, pick <strong>Decal</strong> &amp; Beep Horns!", "spr-car-paint")}
      <div class="spr-paint-car">
        <svg viewBox="0 0 260 110" style="width:210px;height:88px;display:block;margin:0 auto;">
          <path d="M26 70c0-14 14-24 44-26l32-24h68l26 24h26c14 0 18 10 18 26v12H26z" fill="${bodyC}" stroke="#07304d" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="88,42 108,24 156,24 176,42" fill="${roofC}" stroke="#07304d" stroke-width="3.5" stroke-linejoin="round"/>
          <circle cx="72" cy="82" r="18" fill="#1e293b" stroke="#07304d" stroke-width="4"/><circle cx="72" cy="82" r="8" fill="#facc15"/>
          <circle cx="192" cy="82" r="18" fill="#1e293b" stroke="#07304d" stroke-width="4"/><circle cx="192" cy="82" r="8" fill="#facc15"/>
          <text x="132" y="68" text-anchor="middle" font-size="22">${decal === "flame" ? "🔥" : decal === "bolt" ? "⚡" : decal === "shark" ? "🦈" : ""}</text>
        </svg>
      </div>
      <div class="xstem-controls">
        <span style="color:#fff;font-weight:900;">Body:</span>
        ${paints.map(c => `<button type="button" class="xstem-btn" data-pbody="${c}" style="background:${c};min-width:44px;color:#fff;">🎨</button>`).join("")}
      </div>
      <div class="xstem-controls">
        <span style="color:#fff;font-weight:900;">Roof:</span>
        ${paints.map(c => `<button type="button" class="xstem-btn" data-proof="${c}" style="background:${c};min-width:44px;color:#fff;">🖌</button>`).join("")}
      </div>
      <div class="xstem-controls">
        ${decals.map(d => `<button type="button" class="xstem-btn ${decal === d.id ? "is-active" : ""}" data-pdecal="${d.id}">${d.lbl}</button>`).join("")}
        ${horns.slice(0, needHorns).map((h, i) => `<button type="button" class="xstem-btn ${honked.has(i) ? "is-done" : ""}" data-phorn="${i}">${h.lbl}</button>`).join("")}
      </div>
      <button type="button" class="big-btn primary" data-pfinish="1" style="background:${ready ? "#16a34a" : "#64748b"};box-shadow:0 6px 0 #1e293b;">✨ ROLL OUT SUPERCAR!</button>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("spr-car-paint", true);

    $$("[data-pbody]", stage).forEach(b => b.addEventListener("click", () => { bodyC = b.dataset.pbody; bodyPainted = true; sfxPop(1); render(false); }));
    $$("[data-proof]", stage).forEach(b => b.addEventListener("click", () => { roofC = b.dataset.proof; roofPainted = true; sfxPop(2); render(false); }));
    $$("[data-pdecal]", stage).forEach(b => b.addEventListener("click", () => { decal = b.dataset.pdecal; sfxPop(3); render(false); }));
    $$("[data-phorn]", stage).forEach(b => b.addEventListener("click", () => {
      const i = Number(b.dataset.phorn);
      honked.add(i); sfxBell(horns[i].f); render(false);
    }));
    $("[data-pfinish]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      if (!ready){ xWiggle($("[data-pfinish]", stage)); sfxGentle(); feedback("Paint Body & Roof, pick a Decal, and beep every funny Horn!"); return; }
      alive = false; burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .4);
      sfxGood(); feedback("Flashy custom supercar & hilarious horns!");
      gameTimeout(finish, 800);
    });
  }
  render(true);
  feedback("Customize your supercar colors, stickers, and silly horns!");
  onCleanup(() => { alive = false; });
}

/* ---- CARS 7: Police Interceptor Chase & Bubble Net ---- */
function startScarpolice(stage, { finish }){
  const big = level() === "big";
  let sirenOn = false, alive = true, caught = 0, cancelLoop = () => {};
  const needBolts = big ? 6 : 4;
  setDots(0, needBolts + 2);

  function renderSiren(){
    if (!alive) return;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner("Switch on <strong>🚨 RED &amp; BLUE SIRENS</strong> to chase the Bandit Van!", "spr-car-police")}
      <div style="width:128px;height:96px;">${creature("policecar")}</div>
      <button type="button" class="big-btn primary" data-sirenon="1" style="background:#1d4ed8;box-shadow:0 6px 0 #1e3a8a;">🚨 FLASH SIRENS &amp; CHASE!</button>
    </div>`;
    famBindSpeak(stage);
    famSayStep("spr-car-police", true);
    $("[data-sirenon]", stage)?.addEventListener("click", () => {
      if (!alive || sirenOn) return;
      sirenOn = true; setDots(1, needBolts + 2); sfxSleigh();
      cancelLoop = sprRunLaneArcade(stage, {
        bannerHtml: (sc, goal) => `🚨 Chase (${sc}/${goal}): Collect <strong>⚡ Boosts</strong> &amp; dodge Cones to catch Bandit Van!`,
        bannerClip: "spr-car-police",
        heroHtml: `<div style="width:74px;height:52px;">${creature("policecar")}</div>`,
        roadStyle: "background:linear-gradient(180deg,#1e293b,#0f172a);",
        targetGoal: needBolts,
        speedBase: big ? 60 : 46,
        spawnRate: big ? 0.78 : 0.96,
        makeDrop: lc => {
          const isBoost = Math.random() < .68;
          return { x: 94, lane: randInt(0, lc - 1), kind: isBoost ? "bolt" : "cone", html: isBoost ? "⚡" : "🚧" };
        },
        onHit: o => {
          if (o.kind === "cone"){ sfxGentle(); feedback("Steer around orange road cones!"); return { deltaScore: 0 }; }
          caught++; setDots(1 + Math.min(needBolts, caught), needBolts + 2); sfxBell(720);
          return { deltaScore: 1 };
        },
        setAliveCheck: () => alive,
        onWin: () => {
          alive = false; setDots(needBolts + 2, needBolts + 2);
          burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .4);
          sfxGood(); feedback("🕸 BUBBLE NET FIRED!! Bandit Van caught cleanly!");
          gameTimeout(finish, 800);
        },
      });
    });
  }
  renderSiren();
  feedback("Turn on flashing police sirens, dodge traffic cones & fire the Bubble Net!");
  onCleanup(() => { alive = false; cancelLoop(); });
}

/* ---- CARS 8: Heavy Tow Truck Hook Align & Reel Rescue ---- */
function startScartow(stage, { finish }){
  const big = level() === "big";
  const rigs = big
    ? ["Muddy City Bus 🚌", "Sand Buggy 🏜", "Ice Cream Van 🍦", "Farm Tractor 🚜"]
    : ["Muddy City Bus 🚌", "Ice Cream Van 🍦", "Farm Tractor 🚜"];
  let idx = 0, phase = "hook", hookPos = 15, dir = 1, pulls = 0, raf = 0, lastTs = 0, alive = true;
  setDots(0, rigs.length);

  function render(isInit = false){
    if (!alive) return;
    const lo = big ? 42 : 34, hi = big ? 68 : 74;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(phase === "hook" ? `Rescue ${idx + 1}/${rigs.length}: Latch <strong>${rigs[idx]}</strong> inside Green Target!` : `Latched! Tap <strong>REEL IN (${pulls}/3)!</strong>`, "spr-car-tow")}
      <div style="display:flex;align-items:center;gap:14px;">
        <div style="width:94px;height:74px;">${creature("towhook")}</div>
        <div style="font-size:1.35rem;font-weight:900;color:#fff;">${rigs[idx]}</div>
      </div>
      ${phase === "hook" ? `
        <div class="xtemp-track" style="height:30px;">
          <div class="xtemp-zone" style="left:${lo}%;width:${hi - lo}%;"></div>
          <div class="xtemp-marker" data-hk="1" style="left:${hookPos}%;width:14px;background:#fde047;"></div>
        </div>
        <button type="button" class="big-btn primary" data-latch="1" style="background:#f97316;box-shadow:0 6px 0 #9a3412;">🪝 LATCH TOW HOOK!</button>
      ` : `<button type="button" class="big-btn primary" data-reel="1" style="background:#16a34a;box-shadow:0 6px 0 #14532d;">⚙ REEL WINCH (${pulls}/3)!</button>`}
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("spr-car-tow", true);

    $("[data-latch]", stage)?.addEventListener("click", () => {
      if (!alive || phase !== "hook") return;
      if (hookPos < lo || hookPos > hi){ sfxGentle(); feedback("Wait until the yellow hook enters the Green bumper target!"); return; }
      phase = "reel"; pulls = 0; sfxGood(); render(false);
    });
    $("[data-reel]", stage)?.addEventListener("click", () => {
      if (!alive || phase !== "reel") return;
      pulls++; sfxPop(pulls);
      if (pulls >= 3){
        idx++; setDots(idx, rigs.length);
        burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .4);
        sfxGood();
        if (idx >= rigs.length){
          alive = false; cancelAnimationFrame(raf);
          feedback("Every muddy rig towed safely back onto the road!");
          gameTimeout(finish, 800); return;
        }
        phase = "hook"; hookPos = 15;
      }
      render(false);
    });
  }

  function sweep(ts){
    if (!alive) return;
    if (phase === "hook"){
      const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
      lastTs = ts;
      hookPos += dir * (big ? 86 : 62) * dt;
      if (hookPos >= 92){ hookPos = 92; dir = -1; }
      if (hookPos <= 8){ hookPos = 8; dir = 1; }
      const el = $("[data-hk]", stage);
      if (el) el.style.left = `${hookPos}%`;
    } else lastTs = ts;
    raf = requestAnimationFrame(sweep);
  }
  render(true);
  raf = requestAnimationFrame(sweep);
  feedback("Align your heavy Tow Crane hook in the green target and reel rescued rigs out!");
  onCleanup(() => { alive = false; cancelAnimationFrame(raf); });
}

/* ---- CARS 9: Hot Pizza Oven, Green Light Dash & Doorbell ---- */
function startScarpizza(stage, { finish }){
  const big = level() === "big";
  const needStops = big ? 3 : 2;
  let idx = 0, phase = "oven", lightGreen = true, stepDist = 0, timer = null, alive = true;
  setDots(0, needStops);

  function scheduleLight(){
    clearTimeout(timer);
    if (!alive || phase !== "drive") return;
    timer = gameTimeout(() => {
      lightGreen = !lightGreen;
      const ind = $("[data-sig]", stage);
      if (ind){
        ind.textContent = lightGreen ? "🟢 GREEN — GO!" : "🔴 RED — STOP!";
        ind.style.background = lightGreen ? "#16a34a" : "#dc2626";
      }
      scheduleLight();
    }, lightGreen ? (big ? 1600 : 2100) : 1300);
  }

  function render(isInit = false){
    if (!alive) return;
    if (phase === "oven"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Order ${idx + 1}/${needStops}: Grab hot pepperoni pizza from Luigi's oven!`, "spr-car-pizza")}
        <div style="width:116px;height:94px;">${creature("pizzabox")}</div>
        <button type="button" class="big-btn primary" data-grabpz="1" style="background:#ef4444;box-shadow:0 6px 0 #991b1b;">🍕 GRAB HOT PIZZA!</button>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("spr-car-pizza", true);
      $("[data-grabpz]", stage)?.addEventListener("click", () => {
        phase = "drive"; lightGreen = true; stepDist = 0; sfxPop(1); render(false); scheduleLight();
      });
      return;
    }

    if (phase === "drive"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Drive (${stepDist}/3): Tap <strong>🚗 ZOOM</strong> ONLY on Green Light!`, "spr-car-pizza")}
        <div data-sig="1" style="padding:10px 24px;border-radius:18px;font-weight:900;color:#fff;font-size:1.25rem;border:3px solid #fff;background:${lightGreen ? "#16a34a" : "#dc2626"};">${lightGreen ? "🟢 GREEN — GO!" : "🔴 RED — STOP!"}</div>
        <div class="xgauge-track"><div class="xgauge-fill" style="width:${(stepDist / 3) * 100}%;background:#facc15;"></div></div>
        <button type="button" class="big-btn primary" data-pdrive="1" style="background:#2563eb;box-shadow:0 6px 0 #1e40af;">🚗 ZOOM FORWARD!</button>
      </div>`;
      famBindSpeak(stage);
      $("[data-pdrive]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        if (!lightGreen){ xWiggle($("[data-pdrive]", stage)); sfxGentle(); feedback("Whoa! Red Light means STOP safely!"); return; }
        stepDist++; sfxPop(stepDist);
        if (stepDist >= 3){ clearTimeout(timer); phase = "bell"; sfxGood(); }
        render(false);
      });
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner("House Reached! Tap <strong>🔔 RING DOORBELL!</strong>", "spr-car-pizza")}
      <div style="font-size:3rem;">🏡🍕</div>
      <button type="button" class="big-btn primary" data-dbell="1" style="background:#16a34a;box-shadow:0 6px 0 #14532d;">🔔 DING DONG!</button>
    </div>`;
    famBindSpeak(stage);
    $("[data-dbell]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      idx++; setDots(idx, needStops); sfxBell(784);
      burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .4);
      if (idx >= needStops){
        alive = false; feedback("Ding dong! Steaming hot pizza delivered!");
        gameTimeout(finish, 800); return;
      }
      phase = "oven"; render(false);
    });
  }
  render(true);
  feedback("Grab fresh oven pizzas, pause on red lights & ring doorbells!");
  onCleanup(() => { alive = false; clearTimeout(timer); });
}

/* ---- CARS 10: Monster Truck Mud-Trench & Crate Smash Arena ---- */
function startScarmud(stage, { finish }){
  const big = level() === "big";
  const seq = big
    ? [{ kind: "tire", ic: "🛞 Tall Tires" }, { kind: "crate", ic: "📦 Wood Crate" }, { kind: "tire", ic: "🛞 Mud Tires" }, { kind: "crate", ic: "📦 Brick Crate" }, { kind: "crate", ic: "📦 Final Stack" }, { kind: "tire", ic: "🛞 Giant Jump" }]
    : [{ kind: "tire", ic: "🛞 Tall Tires" }, { kind: "crate", ic: "📦 Wood Crate" }, { kind: "tire", ic: "🛞 Mud Tires" }, { kind: "crate", ic: "📦 Brick Crate" }];
  let idx = 0, heroY = 0, alive = true;
  setDots(0, seq.length);

  function render(isInit = false){
    if (!alive) return;
    const cur = seq[idx];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Monster Arena (${idx + 1}/${seq.length}): ${cur.kind === "tire" ? "🦘 <strong>BOUNCE</strong> over Tires!" : "💥 <strong>SMASH</strong> into Crates!"}`, "spr-car-mud")}
      <div class="spr-mud-track">
        <div style="position:absolute;bottom:${26 + heroY}px;left:8%;width:86px;height:62px;transition:bottom .2s;">${creature("monstertruck")}</div>
        <div style="position:absolute;bottom:24px;right:10%;background:#fef08a;padding:6px 10px;border-radius:14px;border:3px solid #07304d;font-weight:900;color:#07304d;">${cur.ic}</div>
      </div>
      <div class="xstem-controls">
        <button type="button" class="big-btn primary" data-mbounce="1" style="background:#0284c7;box-shadow:0 6px 0 #075985;">🦘 BOUNCE OVER TIRES</button>
        <button type="button" class="big-btn primary" data-msmash="1" style="background:#ef4444;box-shadow:0 6px 0 #991b1b;">💥 SMASH CRATES</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("spr-car-mud", true);

    const handleAct = act => {
      if (!alive) return;
      if (act !== cur.kind){
        xWiggle($(act === "tire" ? "[data-mbounce]" : "[data-msmash]", stage));
        sfxGentle(); feedback(cur.kind === "tire" ? "Use BOUNCE to leap over Giant Tires!" : "Use SMASH to crash right through Crates!");
        return;
      }
      heroY = act === "tire" ? 42 : 12;
      idx++; setDots(idx, seq.length); sfxSleigh();
      burst(stage, stage.getBoundingClientRect().width * .72, stage.getBoundingClientRect().height * .5);
      if (idx >= seq.length){
        alive = false; feedback("SPLASH!! Monster Mud Smash Grand Champion!");
        gameTimeout(finish, 800); return;
      }
      gameTimeout(() => { heroY = 0; render(false); }, 220);
    };
    $("[data-mbounce]", stage)?.addEventListener("click", () => handleAct("tire"));
    $("[data-msmash]", stage)?.addEventListener("click", () => handleAct("crate"));
  }
  render(true);
  feedback("Bounce cleanly over giant tires and wheelie-smash wooden crates!");
  onCleanup(() => { alive = false; });
}

/* ============================================================
   BLIPPI FUN LEVELS 1-5 (Curiosity Club Sandboxes & Play)
   ============================================================ */

/* ---- BLIPPI 1: Articulated Excavator Dirt Sandbox & Dump Truck ---- */
function startBexcavator(stage, { finish }){
  const big = level() === "big";
  const needLoads = big ? 4 : 3;
  const swatches = ["#f97316", "#2563eb", "#22c55e", "#eab308"];
  let cabCol = "#f97316", loads = 0, bucketFull = false, boomSide = "left", truckGone = false, alive = true;
  setDots(0, needLoads + 1);

  function render(isInit = false){
    if (!alive) return;
    const armPath = boomSide === "left"
      ? (bucketFull ? "M138 92 L92 50 L62 86" : "M138 92 L82 64 L54 108")
      : "M154 92 L196 46 L236 74";
    const scoopX = boomSide === "left" ? (bucketFull ? 58 : 50) : 238;
    const scoopY = boomSide === "left" ? (bucketFull ? 88 : 112) : 76;
    const stepClip = truckGone ? "blp-dig-dump" : bucketFull ? "blp-dig-dump" : "blp-dig-load";
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(loads >= needLoads ? "Dump Truck Full! Tap <strong>🚨 HONK &amp; ROLL!</strong>" : bucketFull ? `Dirt Scooped! Swing over &amp; tap <strong>DUMP INTO TRUCK (${loads}/${needLoads})!</strong>` : `Pit (${loads}/${needLoads}): Tap <strong>⬇ DIG DIRT PILE!</strong>`, stepClip)}
      <div class="blp-sandbox">
        <svg viewBox="0 0 320 156" style="width:100%;height:100%;display:block;" aria-hidden="true">
          <ellipse cx="48" cy="126" rx="44" ry="24" fill="#92400e" stroke="#451a03" stroke-width="3"/>
          <circle cx="38" cy="116" r="6" fill="#fde047"/><circle cx="58" cy="124" r="5" fill="#d97706"/>
          <g style="transition:transform .55s ease;transform:translateX(${truckGone ? "140px" : "0"});">
            <rect x="210" y="78" width="76" height="34" rx="6" fill="#facc15" stroke="#07304d" stroke-width="3"/>
            <rect x="214" y="${78 + Math.max(0, 3 - loads) * 8}" width="68" height="${Math.min(28, loads * 8)}" fill="#92400e"/>
            <rect x="284" y="88" width="24" height="24" rx="5" fill="#2563eb" stroke="#07304d" stroke-width="3"/>
            <circle cx="228" cy="118" r="10" fill="#1e293b" stroke="#07304d" stroke-width="3"/><circle cx="282" cy="118" r="10" fill="#1e293b" stroke="#07304d" stroke-width="3"/>
          </g>
          <path d="${armPath}" fill="none" stroke="${cabCol}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="${armPath}" fill="none" stroke="#07304d" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="${scoopX}" cy="${scoopY}" r="13" fill="${bucketFull ? "#92400e" : "#38bdf8"}" stroke="#07304d" stroke-width="3"/>
          <rect x="116" y="86" width="52" height="30" rx="8" fill="${cabCol}" stroke="#07304d" stroke-width="3.5"/>
          <rect x="122" y="66" width="32" height="22" rx="6" fill="#2563eb" stroke="#07304d" stroke-width="3"/>
          <rect x="128" y="71" width="18" height="11" rx="2" fill="#bae6fd"/>
          <rect x="110" y="114" width="64" height="14" rx="7" fill="#1e293b" stroke="#07304d" stroke-width="3"/>
        </svg>
      </div>
      <div class="xstem-controls">
        ${swatches.map(c => `<button type="button" class="xstem-btn" data-epaint="${c}" style="background:${c};min-width:44px;color:#fff;" aria-label="Paint excavator">🎨</button>`).join("")}
        ${loads < needLoads
          ? `<button type="button" class="big-btn primary" data-digpit="1" style="background:${bucketFull ? "#64748b" : "#ea580c"};box-shadow:0 5px 0 #9a3412;">⬇ DIG DIRT PILE!</button>
             <button type="button" class="big-btn primary" data-dumpit="1" style="background:${bucketFull ? "#16a34a" : "#64748b"};box-shadow:0 5px 0 #14532d;">➡ DUMP INTO TRUCK!</button>`
          : `<button type="button" class="big-btn primary" data-rolltruck="1" style="background:#f59e0b;box-shadow:0 6px 0 #b45309;color:#07304d;">🚨 HONK HORN &amp; ROLL!</button>`}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("blp-dig-load", true);

    $$("[data-epaint]", stage).forEach(b => b.addEventListener("click", () => { cabCol = b.dataset.epaint; sfxPop(1); render(false); }));
    $("[data-digpit]", stage)?.addEventListener("click", () => {
      if (!alive || bucketFull){ xWiggle($("[data-digpit]", stage)); sfxGentle(); feedback("Bucket already full! Tap Dump Into Truck!"); return; }
      boomSide = "left"; bucketFull = true; sfxPop(2);
      if (loads === 0) famSayStep("blp-dig-dump");
      render(false);
    });
    $("[data-dumpit]", stage)?.addEventListener("click", () => {
      if (!alive || !bucketFull){ xWiggle($("[data-dumpit]", stage)); sfxGentle(); feedback("Scoop dirt from the pit first!"); return; }
      boomSide = "right"; bucketFull = false; loads++; setDots(loads, needLoads + 1); sfxPop(3);
      burst(stage, stage.getBoundingClientRect().width * .72, stage.getBoundingClientRect().height * .42);
      render(false);
    });
    $("[data-rolltruck]", stage)?.addEventListener("click", () => {
      if (!alive || truckGone) return;
      truckGone = true; setDots(needLoads + 1, needLoads + 1);
      tone(220, .2, "sawtooth", .14, 0); tone(277, .28, "sawtooth", .14, .18);
      render(false);
      alive = false;
      feedback("Hey dirt, see ya later!! Dump truck rolled out full!");
      gameTimeout(finish, 820);
    });
  }
  render(true);
  feedback("Dig heavy dirt, paint your excavator any color, fill the truck & honk!");
  onCleanup(() => { alive = false; });
}

/* ---- BLIPPI 2: Curiosity Club Sink or Float Water Physics Lab ---- */
function startBsinkfloat(stage, { finish }){
  const big = level() === "big";
  const toys = big
    ? [
        { ic: "🦆", name: "Yellow Duck", sinks: false },
        { ic: "🔧", name: "Steel Wrench", sinks: true },
        { ic: "🍉", name: "Watermelon", sinks: false },
        { ic: "⚓", name: "Heavy Anchor", sinks: true },
        { ic: "🏖️", name: "Beach Ball", sinks: false },
      ]
    : [
        { ic: "🦆", name: "Yellow Duck", sinks: false },
        { ic: "🔧", name: "Steel Wrench", sinks: true },
        { ic: "🏖️", name: "Beach Ball", sinks: false },
        { ic: "⚓", name: "Heavy Anchor", sinks: true },
      ];
  let idx = 0, dropped = false, resText = "", log = [], alive = true;
  setDots(0, toys.length);

  function render(isInit = false){
    if (!alive) return;
    const t = toys[idx];
    const dropTop = !dropped ? 16 : (t.sinks ? 76 : 33);
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(dropped ? resText : `Experiment ${idx + 1}/${toys.length}: Will <strong>${t.ic} ${t.name}</strong> Float or Sink?`, "blp-sink-ask")}
      <div class="blp-tank">
        <div class="blp-water-line"></div>
        <div class="blp-toy-drop" style="top:${dropTop}%;">${t.ic}</div>
        ${dropped ? `<div style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);background:rgba(255,255,255,.92);color:#07304d;padding:3px 12px;border-radius:999px;font-weight:900;font-size:.82rem;">${t.sinks ? "🪨 Sank to Bottom!" : "🎈 Floating on Top!"}</div>` : ""}
      </div>
      ${log.length ? `<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">${log.map(l => `<span style="background:#fff7ed;color:#9a3412;padding:3px 9px;border-radius:999px;font-weight:900;font-size:.78rem;border:2px solid #f97316;">${l}</span>`).join("")}</div>` : ""}
      <div class="xstem-controls">
        ${!dropped
          ? `<button type="button" class="big-btn primary" data-guess="float" style="background:#0ea5e9;box-shadow:0 6px 0 #0369a1;">🎈 IT FLOATS!</button>
             <button type="button" class="big-btn primary" data-guess="sink" style="background:#f97316;box-shadow:0 6px 0 #9a3412;">🪨 IT SINKS!</button>`
          : `<button type="button" class="big-btn primary" data-nexttoy="1" style="background:#16a34a;box-shadow:0 6px 0 #14532d;">${idx + 1 >= toys.length ? "📓 FINISH NOTEBOOK!" : "➡ NEXT TOY!"}</button>`}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("blp-sink-ask", true);

    $$("[data-guess]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || dropped) return;
      dropped = true;
      const right = (b.dataset.guess === "sink") === t.sinks;
      resText = right
        ? (t.sinks ? `SPLASH! Great guess — ${t.name} sinks right down!` : `WOHOO! ${t.name} floats happily on top!`)
        : (t.sinks ? `Surprise splash! ${t.name} is heavy so it sinks!` : `Look! ${t.name} floats right up on the water!`);
      log.push(`${t.ic}${t.sinks ? "Sink" : "Float"}`);
      setDots(idx + 1, toys.length);
      sfxBell(t.sinks ? 340 : 780);
      burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .45);
      render(false);
    }));
    $("[data-nexttoy]", stage)?.addEventListener("click", () => {
      if (!alive || !dropped) return;
      idx++;
      if (idx >= toys.length){
        alive = false; sfxGood();
        feedback("Curiosity Notebook complete! Awesome Sink or Float science!");
        gameTimeout(finish, 750); return;
      }
      dropped = false; resText = ""; render(false);
    });
  }
  render(true);
  feedback("Guess Float or Sink, splash toys into the tank & fill your orange notebook!");
  onCleanup(() => { alive = false; });
}

/* ---- BLIPPI 3: Dino Park Sand-Brush Fossil Dig & T-Rex Roar ---- */
function startBdinopark(stage, { finish }){
  const big = level() === "big";
  const slabs = big
    ? [{ id: 0, lbl: "Dino Skull 🦖", sand: 100 }, { id: 1, lbl: "Rib Bones 🦴", sand: 100 }, { id: 2, lbl: "Long Tail 🦕", sand: 100 }, { id: 3, lbl: "Giant Claw 🐾", sand: 100 }]
    : [{ id: 0, lbl: "Dino Skull 🦖", sand: 100 }, { id: 1, lbl: "Rib Bones 🦴", sand: 100 }, { id: 2, lbl: "Long Tail 🦕", sand: 100 }];
  let phase = "brush", roars = 0, alive = true;
  setDots(0, slabs.length + 1);

  function render(isInit = false){
    if (!alive) return;
    if (phase === "brush"){
      const done = slabs.filter(s => s.sand <= 0).length;
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Fossil Dig (${done}/${slabs.length}): Swipe or tap sandy rocks to brush clean!`, "blp-dino-brush")}
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(136px,1fr));gap:10px;width:min(460px,100%);place-items:center;">
          ${slabs.map(s => `<div class="blp-dino-slab" data-slab="${s.id}" role="button" tabindex="0" aria-label="Brush ${s.lbl}">
            <span style="font-size:1.7rem;">${s.sand <= 0 ? "✅" : "🦴"}</span>
            <strong style="color:#07304d;">${s.lbl}</strong>
            <div class="blp-sand-veil" data-veil="${s.id}" style="opacity:${(s.sand / 100).toFixed(2)};">🧹 Brush Sand</div>
          </div>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("blp-dino-brush", true);

      const brushSlab = (id, amt) => {
        const sl = slabs[id];
        if (!alive || !sl || sl.sand <= 0) return;
        sl.sand = Math.max(0, sl.sand - amt);
        const veil = $(`[data-veil="${id}"]`, stage);
        if (veil) veil.style.opacity = (sl.sand / 100).toFixed(2);
        sfxPop(1);
        if (sl.sand <= 0){
          const finished = slabs.filter(x => x.sand <= 0).length;
          setDots(finished, slabs.length + 1); sfxGood();
          burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .45);
          if (finished >= slabs.length){
            phase = "roar"; famSayStep("blp-dino-roar");
          }
          render(false);
        }
      };
      $$("[data-slab]", stage).forEach(el => {
        const id = Number(el.dataset.slab);
        el.addEventListener("pointerdown", () => brushSlab(id, 38));
        el.addEventListener("pointermove", e => { if (e.buttons) brushSlab(id, 14); });
        el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") brushSlab(id, 50); });
      });
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Dino Park (${roars}/2): Tap <strong>🦖 TICKLE T-REX!</strong> to hear him ROAR!`, "blp-dino-roar")}
      <div style="width:146px;height:112px;transform:scale(${roars > 0 ? 1.08 : 1});transition:transform .2s;">${creature("blippidino")}</div>
      <button type="button" class="big-btn primary" data-roarbtn="1" style="background:#16a34a;box-shadow:0 6px 0 #14532d;">🦖 TICKLE &amp; ROAR (${roars}/2)!</button>
    </div>`;
    famBindSpeak(stage);
    $("[data-roarbtn]", stage)?.addEventListener("click", () => {
      if (!alive) return;
      roars++; setDots(slabs.length + (roars >= 2 ? 1 : 0), slabs.length + 1);
      tone(135, .36, "sawtooth", .18, 0); tone(98, .28, "triangle", .16, .12);
      burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .4);
      if (roars >= 2){
        alive = false; sfxGood();
        feedback("ROOOAAAR!! Happy Dino Park fossil friend!");
        gameTimeout(finish, 800); return;
      }
      render(false);
    });
  }
  render(true);
  feedback("Rub or tap away warm sand to reveal hidden fossils, then wake T-Rex!");
  onCleanup(() => { alive = false; });
}

/* ---- BLIPPI 4: Blippi's Silly Music Mixer & Groove Studio ---- */
function startBmusicstudio(stage, { finish }){
  const big = level() === "big";
  const needNotes = big ? 6 : 4;
  const pads = [
    { id: "drum", lbl: "🥁 Boom Drum", bg: "#ef4444", play: () => { tone(120, .18, "sine", .24); tone(380, .09, "triangle", .12, .05); } },
    { id: "piano",lbl: "🎹 Silly Piano", bg: "#2563eb", play: () => [523, 659, 784].forEach((f, i) => sfxBell(f, i * .05)) },
    { id: "horn", lbl: "📯 Honk Horn", bg: "#f97316", play: () => { tone(310, .15, "sawtooth", .14); tone(420, .18, "sawtooth", .14, .11); } },
    { id: "guit", lbl: "🎸 Boing Guitar", bg: "#16a34a", play: () => { tone(260, .2, "triangle", .18); tone(330, .2, "triangle", .16, .08); } },
  ];
  let song = [], danceTick = 0, playing = false, alive = true;
  setDots(0, needNotes + 1);

  function render(isInit = false){
    if (!alive) return;
    const ready = song.length >= needNotes;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(ready ? "Song Ready! Tap <strong>🎧 PLAY MY BLIPPI SONG!</strong>" : `Music Studio (${song.length}/${needNotes}): Tap any instruments to build a silly song!`, "blp-music-jam")}
      <div style="width:94px;height:94px;transform:rotate(${danceTick % 2 === 0 ? -6 : 6}deg) scale(${playing ? 1.08 : 1});transition:transform .16s;">${crewArt("blippi")}</div>
      <div class="xstem-queue">${song.length ? song.map((p, i) => `<span class="xstem-chip" style="${playing && danceTick === i + 1 ? "background:#fde047;" : ""}">${p.lbl.split(" ")[0]}</span>`).join("") : `<span class="xstem-chip" style="opacity:.75;">Tap pads below to mix sounds!</span>`}</div>
      <div class="blp-pad-grid">
        ${pads.map(p => `<button type="button" class="blp-pad-btn" data-mpad="${p.id}" style="background:${p.bg};box-shadow:0 5px 0 #07304d;">${p.lbl}</button>`).join("")}
      </div>
      ${ready ? `<button type="button" class="big-btn primary" data-mplay="1" style="background:#a855f7;box-shadow:0 6px 0 #581c87;">🎧 PLAY MY BLIPPI SONG!</button>` : ""}
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("blp-music-jam", true);

    $$("[data-mpad]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || playing) return;
      const pad = pads.find(p => p.id === b.dataset.mpad);
      pad.play();
      if (song.length < needNotes){
        song.push(pad); danceTick++;
        setDots(song.length, needNotes + 1);
      }
      render(false);
    }));
    $("[data-mplay]", stage)?.addEventListener("click", () => {
      if (!alive || playing || !ready) return;
      playing = true; danceTick = 0;
      function stepPlay(){
        if (!alive) return;
        if (danceTick >= song.length){
          playing = false; setDots(needNotes + 1, needNotes + 1); sfxGood();
          burst(stage, stage.getBoundingClientRect().width / 2, stage.getBoundingClientRect().height * .4);
          alive = false; feedback("Superstar DJ Blippi song remix complete!");
          gameTimeout(finish, 750); return;
        }
        song[danceTick].play();
        danceTick++; render(false);
        gameTimeout(stepPlay, 240);
      }
      stepPlay();
    });
  }
  render(true);
  feedback("Mix your favorite silly sounds together, then dance to your Blippi remix!");
  onCleanup(() => { alive = false; });
}

/* ---- BLIPPI 5: Ringing Blippi Call, Rainbow Ball Pit & Playground Slide ---- */
function startBphoneplay(stage, { finish }){
  const big = level() === "big";
  const treasures = big
    ? [{ id: 0, lbl: "👓 Glasses", x: 22, y: 34 }, { id: 1, lbl: "🧢 Blue Cap", x: 76, y: 36 }, { id: 2, lbl: "🎀 Bowtie", x: 26, y: 74 }, { id: 3, lbl: "🚜 Toy Truck", x: 76, y: 72 }]
    : [{ id: 0, lbl: "👓 Glasses", x: 24, y: 36 }, { id: 1, lbl: "🧢 Blue Cap", x: 76, y: 38 }, { id: 2, lbl: "🎀 Bowtie", x: 50, y: 74 }];
  const ballCols = ["#ef4444", "#facc15", "#2563eb", "#22c55e", "#a855f7", "#f97316"];
  const balls = [];
  treasures.forEach((tr, ti) => {
    for (let k = 0; k < 3; k++){
      balls.push({ id: `${ti}-${k}`, ox: tr.x + (k - 1) * 9, oy: tr.y + ((k % 2) * 8 - 4), col: ballCols[(ti + k) % ballCols.length], tid: tr.id, cleared: false });
    }
  });
  let phase = "ring", found = [], slid = false, alive = true;
  setDots(0, treasures.length + 2);

  function render(isInit = false){
    if (!alive) return;
    if (phase === "ring"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner("RING RING!! <strong>Blippi is calling!</strong> Tap Answer!", "blp-phone-ring")}
        <div class="blp-phone-card">
          <div style="width:92px;height:92px;">${crewArt("blippi")}</div>
          <div style="font-weight:900;color:#9a3412;font-size:1.1rem;">📱 Blippi Calling...</div>
          <button type="button" class="big-btn primary" data-answer="1" style="background:#16a34a;box-shadow:0 6px 0 #14532d;">📞 ANSWER BLIPPI!</button>
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("blp-phone-ring", true);
      $("[data-answer]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        sfxBell(659, 0); sfxBell(880, .14);
        phase = "pit"; setDots(1, treasures.length + 2); famSayStep("blp-phone-pit"); render(false);
      });
      return;
    }

    if (phase === "pit"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Ball Pit (${found.length}/${treasures.length}): Pop Rainbow Balls to grab Blippi's Props!`, "blp-phone-pit")}
        <div class="blp-ballpit">
          ${treasures.map(tr => {
            const covered = balls.some(b => b.tid === tr.id && !b.cleared);
            const got = found.includes(tr.id);
            return `<button type="button" class="blp-treasure-chip" data-grab="${tr.id}" ${got || covered ? "disabled" : ""} style="left:${tr.x}%;top:${tr.y}%;opacity:${got ? .3 : covered ? .2 : 1};">${got ? "✅" : tr.lbl}</button>`;
          }).join("")}
          ${balls.filter(b => !b.cleared).map(b => `<button type="button" class="blp-pit-ball" data-pball="${b.id}" style="left:${b.ox}%;top:${b.oy}%;background:${b.col};" aria-label="Pop pit ball"></button>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      $$("[data-pball]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        const ball = balls.find(x => x.id === b.dataset.pball);
        if (ball) ball.cleared = true;
        sfxPop(2); render(false);
      }));
      $$("[data-grab]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        const tid = Number(b.dataset.grab);
        if (found.includes(tid)) return;
        found.push(tid); setDots(1 + found.length, treasures.length + 2); sfxGood();
        if (found.length >= treasures.length) phase = "slide";
        render(false);
      }));
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner("Playground Finale! Zoom down the <strong>Rainbow Slide!</strong>", "blp-phone-pit")}
      <div class="spr-ramp-stage" style="background:linear-gradient(180deg,#bae6fd,#dcfce7 75%,#22c55e 75%);">
        <svg viewBox="0 0 420 148" style="width:100%;height:100%;display:block;" aria-hidden="true">
          <path d="M36 26 Q180 120 380 122" fill="none" stroke="#f97316" stroke-width="18" stroke-linecap="round"/>
          <path d="M36 26 Q180 120 380 122" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round"/>
        </svg>
        <div style="position:absolute;left:${slid ? 78 : 8}%;top:${slid ? 54 : 8}%;width:66px;height:66px;transition:left .6s ease,top .6s ease;">${crewArt("blippi")}</div>
      </div>
      <button type="button" class="big-btn primary" data-bslide="1" style="background:#f97316;box-shadow:0 6px 0 #9a3412;">🛝 WHEEE! SLIDE DOWN!</button>
    </div>`;
    famBindSpeak(stage);
    $("[data-bslide]", stage)?.addEventListener("click", () => {
      if (!alive || slid) return;
      slid = true; setDots(treasures.length + 2, treasures.length + 2); sfxSleigh(); render(false);
      alive = false;
      burst(stage, stage.getBoundingClientRect().width * .75, stage.getBoundingClientRect().height * .48);
      feedback("WHEEEE!! What an awesome Blippi curiosity day!");
      gameTimeout(finish, 820);
    });
  }
  render(true);
  feedback("Answer Blippi's call, toss ball-pit balls aside & slide to celebrate!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 1: UV Flashlight Attic (Charge + Lights-Out Beam Sweep) ---- */
function startGflashlight(stage, { finish }){
  const need = TUNING.glowFindTargets[level()];
  const friends = [
    { id: 0, x: 20, y: 30, ico: "👻", lbl: "Glowy",   col: "#a3e635" },
    { id: 1, x: 78, y: 28, ico: "🦉", lbl: "Hoots",   col: "#22d3ee" },
    { id: 2, x: 48, y: 66, ico: "🦇", lbl: "Bat",     col: "#c084fc" },
    { id: 3, x: 22, y: 74, ico: "🕷️", lbl: "Sammy",   col: "#fde047" },
    { id: 4, x: 80, y: 72, ico: "🐱", lbl: "Kitty",   col: "#f472b6" },
  ].slice(0, need);
  let phase = "charge", charge = 0, found = [], bx = 50, by = 50, alive = true;
  setDots(0, need + 1);

  function render(isInit = false){
    if (!alive) return;
    if (phase === "charge"){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Step 1: Charge your UV Glow Lamp (${charge}% / 100%), then flip Lights Out!`, "glow-charge")}
        <div class="glow-room is-lit" style="min-height:176px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:14px;">
          <div style="width:96px;height:78px;">${creature("glowlamp")}</div>
          <div class="glow-meter"><div class="glow-meter-fill" style="width:${charge}%;"></div></div>
          <div style="font-weight:900;color:#1e1b4b;font-size:.95rem;">UV Charge: ${charge}%</div>
        </div>
        <div class="xstem-controls">
          <button type="button" class="big-btn primary" data-chargeuv="1" style="background:#7e22ce;box-shadow:0 6px 0 #4c1d95;">⚡ CHARGE UV LAMP</button>
          <button type="button" class="big-btn primary" data-lightsout="1" ${charge < 100 ? "disabled" : ""} style="background:#0891b2;box-shadow:0 6px 0 #164e63;">🌙 FLIP LIGHTS OUT!</button>
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("glow-charge", true);
      $("[data-chargeuv]", stage)?.addEventListener("click", () => {
        if (!alive) return;
        charge = Math.min(100, charge + 34);
        sfxPop(Math.floor(charge / 28));
        render(false);
      });
      $("[data-lightsout]", stage)?.addEventListener("click", () => {
        if (!alive || charge < 100) return;
        phase = "search"; setDots(1, need + 1); sfxBell(784); famSayStep("glow-sweep"); render(false);
      });
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Attic Dark! Sweep your UV beam & tap all <strong>${need}</strong> glowing friends (${found.length}/${need})`, "glow-sweep")}
      <div class="glow-room" data-atticroom="1" style="touch-action:none;">
        <div class="glow-uv-beam" data-beam="1" style="left:${bx}%;top:${by}%;"></div>
        ${friends.map(fr => {
          const hit = found.includes(fr.id);
          const lit = hit || Math.hypot(fr.x - bx, fr.y - by) < 26;
          return `<button type="button" class="glow-spot-btn ${hit ? "is-found" : lit ? "is-glowing" : ""}" data-attic="${fr.id}" ${hit ? "disabled" : ""}
            style="left:${fr.x}%;top:${fr.y}%;color:${lit ? fr.col : "rgba(255,255,255,.35)"};">${hit ? "✅" : lit ? fr.ico : "❓"}</button>`;
        }).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    const room = $("[data-atticroom]", stage), beamEl = $("[data-beam]", stage);
    const updateBeam = (cx, cy) => {
      if (!room || !beamEl) return;
      const r = room.getBoundingClientRect();
      bx = Math.max(5, Math.min(95, ((cx - r.left) / Math.max(1, r.width)) * 100));
      by = Math.max(8, Math.min(92, ((cy - r.top) / Math.max(1, r.height)) * 100));
      beamEl.style.left = bx + "%";
      beamEl.style.top = by + "%";
      friends.forEach(fr => {
        const b = $(`[data-attic="${fr.id}"]`, stage);
        if (!b || found.includes(fr.id)) return;
        const lit = Math.hypot(fr.x - bx, fr.y - by) < 28;
        b.classList.toggle("is-glowing", lit);
        b.style.color = lit ? fr.col : "rgba(255,255,255,.35)";
        b.textContent = lit ? fr.ico : "❓";
      });
    };
    if (room){
      room.addEventListener("pointermove", e => updateBeam(e.clientX, e.clientY));
      room.addEventListener("pointerdown", e => updateBeam(e.clientX, e.clientY));
    }
    $$("[data-attic]", stage).forEach(b => b.addEventListener("click", e => {
      e.stopPropagation();
      if (!alive) return;
      const fid = Number(b.dataset.attic);
      const fr = friends.find(x => x.id === fid);
      if (!fr || found.includes(fid)) return;
      bx = fr.x; by = fr.y;
      found.push(fid);
      setDots(1 + found.length, need + 1);
      sfxBell(620 + found.length * 90);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width * (fr.x / 100), r.height * .55);
      feedback(`Found ${fr.lbl}!`);
      render(false);
      if (found.length >= need){
        alive = false; sfxGood();
        feedback("Flash-tastic! Your UV beam found every glowing friend in the attic!");
        gameTimeout(finish, 760);
      }
    }));
  }
  render(true);
  feedback("Tap Charge UV Lamp to 100%, flip Lights Out, and sweep your beam!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 2: Glowing Eyes in the Closet ---- */
function startGeyes(stage, { finish }){
  const total = TUNING.glowEyeRounds[level()];
  const eyeDefs = [
    { id: "star",    label: "Star Eyes · Lime Glow",    col: "#a3e635", pet: "🦉 Hoots Owl",   shape: "star" },
    { id: "moon",    label: "Moon Eyes · Cyan Glow",    col: "#22d3ee", pet: "🐱 Night Kitty", shape: "moon" },
    { id: "heart",   label: "Heart Eyes · Violet Glow", col: "#c084fc", pet: "🦇 Batty",       shape: "heart" },
    { id: "diamond", label: "Diamond Eyes · Gold Glow", col: "#fde047", pet: "👻 Glowy",       shape: "diamond" },
    { id: "cat",     label: "Cat Eyes · Pink Glow",     col: "#f472b6", pet: "🦊 Moon Fox",    shape: "cat" },
  ];
  const eyeSvg = (def, w = 86, h = 40) => {
    const pair = cx => def.shape === "star"
      ? `<polygon points="${cx},6 ${cx + 4},16 ${cx + 14},17 ${cx + 6},24 ${cx + 9},34 ${cx},28 ${cx - 9},34 ${cx - 6},24 ${cx - 14},17 ${cx - 4},16" fill="${def.col}"/>`
      : def.shape === "moon"
      ? `<circle cx="${cx}" cy="20" r="12" fill="${def.col}"/><circle cx="${cx + 5}" cy="17" r="10" fill="#090418"/>`
      : def.shape === "heart"
      ? `<path d="M${cx} 32S${cx - 13} 23 ${cx - 13} 15a7 7 0 0 1 13-3 7 7 0 0 1 13 3c0 8-13 17-13 17z" fill="${def.col}"/>`
      : def.shape === "diamond"
      ? `<polygon points="${cx},5 ${cx + 12},20 ${cx},35 ${cx - 12},20" fill="${def.col}"/>`
      : `<ellipse cx="${cx}" cy="20" rx="12" ry="8" fill="${def.col}"/><ellipse cx="${cx}" cy="20" rx="3.5" ry="7" fill="#090418"/>`;
    return `<svg viewBox="0 0 96 40" width="${w}" height="${h}" aria-hidden="true">${pair(26)}${pair(70)}</svg>`;
  };
  const targets = shuffle([...eyeDefs]).slice(0, total);
  let rIdx = 0, locked = false, alive = true;
  setDots(0, total);

  function render(isInit = false){
    if (!alive) return;
    const t = targets[rIdx];
    const pool = shuffle([t, ...shuffle(eyeDefs.filter(d => d.id !== t.id)).slice(0, 3)]);
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Closet ${rIdx + 1}/${total}: Find <strong>${t.label}</strong> peeking in the dark!`, "glow-eyes")}
      <div style="background:#090418;border:3px solid ${t.col};border-radius:18px;padding:8px 18px;display:flex;align-items:center;gap:12px;box-shadow:0 0 18px ${t.col};">
        ${eyeSvg(t, 82, 36)}
        <span style="font-weight:900;color:#ecfeff;font-size:.95rem;">Target Clue!</span>
      </div>
      <div class="glow-eyes-grid">
        ${pool.map(d => `<button type="button" class="glow-closet-btn" data-eye="${d.id}" aria-label="Door with ${d.label}">
          ${eyeSvg(d)}
          <span style="color:${d.col};">${d.shape.toUpperCase()} EYES</span>
        </button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-eyes", true);

    $$("[data-eye]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      if (b.dataset.eye !== t.id){
        xWiggle(b); sfxGentle();
        feedback(`Not quite! Look closely for ${t.label}!`);
        return;
      }
      locked = true;
      b.classList.add("is-matched");
      b.innerHTML = `<span style="font-size:1.5rem;">✨</span><span>${t.pet}</span>`;
      rIdx++; setDots(rIdx, total);
      sfxBell(740 + rIdx * 60);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .5);
      if (rIdx >= total){
        alive = false; sfxGood();
        feedback("Eagle eyes in the dark! Every closet friend matched!");
        gameTimeout(finish, 820);
        return;
      }
      gameTimeout(() => { locked = false; render(false); }, 680);
    }));
  }
  render(true);
  feedback("Match the glowing clue eyes peeking out from the dark closets!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 3: Friendly Ghost Hide & Peek ---- */
function startGghost(stage, { finish }){
  const total = TUNING.glowGhostRounds[level()];
  const spots = [
    { id: 0, name: "Velvet Curtain", x: 18, y: 34, ic: "🪟" },
    { id: 1, name: "Creaky Chest",   x: 80, y: 34, ic: "🧳" },
    { id: 2, name: "Bookcase",       x: 22, y: 74, ic: "📚" },
    { id: 3, name: "Comfy Sofa",     x: 78, y: 74, ic: "🛋️" },
    ...(level() === "big" ? [{ id: 4, name: "Grand Clock", x: 50, y: 48, ic: "🕰️" }] : []),
  ];
  let rIdx = 0, lightsOn = true, ghostAt = randInt(0, spots.length - 1), popped = false, alive = true;
  setDots(0, total);

  function render(isInit = false){
    if (!alive) return;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(lightsOn
        ? `Hide & Peek ${rIdx + 1}/${total}: Tap <strong>Turn Out Lights!</strong> to see neon footprints!`
        : `Lights Out!! Follow the green glow footprints and tap Glowy!`, lightsOn ? "glow-lightsout" : "glow-ghostpeek")}
      <div class="glow-room ${lightsOn ? "is-lit" : ""}" style="min-height:208px;">
        ${spots.map(s => {
          const isTarget = !lightsOn && s.id === ghostAt;
          const isHit = popped && s.id === ghostAt;
          return `<button type="button" class="glow-spot-btn ${isHit ? "is-found" : isTarget ? "is-glowing" : ""}" data-gspot="${s.id}"
            style="left:${s.x}%;top:${s.y}%;width:82px;height:72px;margin:-36px 0 0 -41px;border-radius:20px;font-size:1.35rem;">
            <span>${isHit ? "👻 Boo!" : isTarget ? `${s.ic}👣` : s.ic}</span>
            <span style="font-size:.66rem;font-weight:900;">${s.name.split(" ")[1] || s.name}</span>
          </button>`;
        }).join("")}
      </div>
      <button type="button" class="big-btn primary" data-lightswitch="1" style="background:${lightsOn ? "#7e22ce" : "#f59e0b"};box-shadow:0 6px 0 ${lightsOn ? "#4c1d95" : "#b45309"};">
        ${lightsOn ? "🌙 TURN OUT LIGHTS!" : "💡 LIGHTS BACK ON"}
      </button>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-lightsout", true);

    $("[data-lightswitch]", stage)?.addEventListener("click", () => {
      if (!alive || popped) return;
      lightsOn = !lightsOn;
      sfxPop(lightsOn ? 1 : 3);
      if (!lightsOn) famSayStep("glow-ghostpeek");
      render(false);
    });
    $$("[data-gspot]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || popped) return;
      if (lightsOn){
        xWiggle($("[data-lightswitch]", stage)); sfxGentle();
        feedback("Tap Turn Out Lights first so the neon footprints glow!");
        return;
      }
      const sid = Number(b.dataset.gspot);
      if (sid !== ghostAt){
        xWiggle(b); sfxGentle();
        feedback("Peek for the glowing green footprints 👣!");
        return;
      }
      popped = true;
      rIdx++; setDots(rIdx, total);
      sfxBell(880);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .48);
      feedback("BOO-HOO-HOO! Friendly Glowy popped out smiling!");
      render(false);
      if (rIdx >= total){
        alive = false; sfxGood();
        gameTimeout(finish, 820);
        return;
      }
      gameTimeout(() => {
        popped = false; lightsOn = true;
        ghostAt = (ghostAt + randInt(1, spots.length - 1)) % spots.length;
        render(false);
      }, 760);
    }));
  }
  render(true);
  feedback("Turn out the parlor lights, spot green neon footprints & find Glowy!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 4: Neon Spiderweb Counting Connect ---- */
function startGspider(stage, { finish }){
  const totalDots = TUNING.glowWebCount[level()];
  const nodes = Array.from({ length: totalDots }, (_, i) => {
    const ang = -Math.PI / 2 + (i / totalDots) * Math.PI * 2;
    const rad = i % 2 === 0 ? 94 : 66;
    return { n: i + 1, x: Math.round(150 + Math.cos(ang) * rad), y: Math.round(120 + Math.sin(ang) * (rad * .85)) };
  });
  const cols = ["#22d3ee", "#a3e635", "#c084fc", "#fde047", "#f472b6"];
  let connected = 0, alive = true;
  setDots(0, totalDots);

  function render(isInit = false){
    if (!alive) return;
    const lines = [];
    for (let i = 1; i < connected; i++){
      lines.push(`<line x1="${nodes[i - 1].x}" y1="${nodes[i - 1].y}" x2="${nodes[i].x}" y2="${nodes[i].y}" stroke="${cols[(i - 1) % cols.length]}" stroke-width="5" stroke-linecap="round"/>`);
    }
    if (connected >= totalDots){
      lines.push(`<line x1="${nodes[totalDots - 1].x}" y1="${nodes[totalDots - 1].y}" x2="${nodes[0].x}" y2="${nodes[0].y}" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>`);
    }
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(connected >= totalDots
        ? "Rainbow Neon Web COMPLETE! Sammy Spider sparkles!"
        : `Tap dewdrop <strong>#${connected + 1}</strong> of ${totalDots} in counting order!`, "glow-web")}
      <div class="glow-web-board">
        <svg viewBox="0 0 300 240" aria-hidden="true">
          ${nodes.map(nd => `<line x1="150" y1="120" x2="${nd.x}" y2="${nd.y}" stroke="rgba(192,132,252,.25)" stroke-width="2" stroke-dasharray="4 4"/>`).join("")}
          ${lines.join("")}
          <circle cx="150" cy="120" r="18" fill="${connected >= totalDots ? "#a3e635" : "#4c1d95"}" stroke="#22d3ee" stroke-width="3"/>
          <text x="150" y="126" text-anchor="middle" font-size="20">🕷️</text>
        </svg>
        ${nodes.map(nd => `<button type="button" class="glow-dew-btn ${nd.n <= connected ? "is-done" : ""}" data-dew="${nd.n}" ${nd.n <= connected ? "disabled" : ""}
          style="left:${(nd.x / 300) * 100}%;top:${(nd.y / 240) * 100}%;">${nd.n}</button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-web", true);

    $$("[data-dew]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      const n = Number(b.dataset.dew);
      if (n !== connected + 1){
        xWiggle(b); sfxGentle();
        feedback(`Count next! Tap glowing dewdrop #${connected + 1}!`);
        return;
      }
      connected = n;
      setDots(connected, totalDots);
      speak(String(n), "num-" + n);
      sfxBell(480 + n * 48);
      render(false);
      if (connected >= totalDots){
        alive = false; sfxGood();
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .48);
        feedback("Spin-tacular! Sammy's rainbow neon cobweb glows bright!");
        gameTimeout(finish, 820);
      }
    }));
  }
  render(true);
  feedback("Tap neon dewdrops 1, 2, 3 in counting order to spin Sammy's web!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 5: Glow Jack-o'-Lantern Studio ---- */
function startGpumpkin(stage, { finish }){
  const totalLanterns = level() === "big" ? 2 : 1;
  const cols = [
    { id: "#a3e635", lbl: "Neon Lime" },
    { id: "#22d3ee", lbl: "Electric Cyan" },
    { id: "#c084fc", lbl: "UV Violet" },
    { id: "#fde047", lbl: "Solar Gold" },
  ];
  const eyeStyles = [{ id: "star", lbl: "⭐ Star" }, { id: "wink", lbl: "😉 Wink" }, { id: "tri", lbl: "🔺 Classic" }];
  const mouthStyles = [{ id: "grin", lbl: "😄 Grin" }, { id: "zig", lbl: "🎃 Zigzag" }, { id: "cat", lbl: "😺 Smile" }];
  let doneCnt = 0, eyes = "tri", mouth = "grin", glowCol = "#a3e635", candle = false, dark = false, alive = true;
  setDots(0, totalLanterns * 2);

  function pumpkinSvg(){
    const cFill = dark ? glowCol : "#334155";
    const eyeEl = eyes === "star"
      ? `<polygon points="74,64 78,74 88,75 80,82 82,91 74,86 66,91 68,82 60,75 70,74" fill="${cFill}"/><polygon points="126,64 130,74 140,75 132,82 134,91 126,86 118,91 120,82 112,75 122,74" fill="${cFill}"/>`
      : eyes === "wink"
      ? `<circle cx="74" cy="76" r="11" fill="${cFill}"/><path d="M114 78q12-10 24 0" fill="none" stroke="${cFill}" stroke-width="6" stroke-linecap="round"/>`
      : `<polygon points="74,64 62,86 86,86" fill="${cFill}"/><polygon points="126,64 114,86 138,86" fill="${cFill}"/>`;
    const mouthEl = mouth === "zig"
      ? `<path d="M68 106l12 12 12-10 16 10 12-12 12 10" fill="none" stroke="${cFill}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`
      : mouth === "cat"
      ? `<path d="M72 106q14 14 28 2q14 12 28-2" fill="none" stroke="${cFill}" stroke-width="7" stroke-linecap="round"/>`
      : `<path d="M68 104q32 24 64 0l-10 16h-44z" fill="${cFill}"/>`;
    return `<svg viewBox="0 0 200 156" width="185" height="144" aria-hidden="true">
      <path d="M95 24c0-10 8-16 14-14" stroke="#22c55e" stroke-width="8" stroke-linecap="round" fill="none"/>
      <ellipse cx="100" cy="88" rx="64" ry="50" fill="${dark ? "#1e1b4b" : "#ea580c"}" stroke="${dark ? glowCol : INK}" stroke-width="5"/>
      <ellipse cx="100" cy="88" rx="30" ry="50" fill="${dark ? "#311042" : "#f97316"}" stroke="${dark ? glowCol : INK}" stroke-width="3"/>
      ${eyeEl}${mouthEl}
      ${candle ? `<circle cx="100" cy="126" r="7" fill="#fde047"/>` : ""}
    </svg>`;
  }

  function render(isInit = false){
    if (!alive) return;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Jack-o'-Lantern ${doneCnt + 1}/${totalLanterns}: Carve eyes & mouth, add candle & flip Lights Out!`, "glow-pumpkin")}
      <div class="glow-pumpkin-stage ${dark ? "is-dark" : ""}">${pumpkinSvg()}</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">
        ${eyeStyles.map(e => `<button type="button" class="chip-btn ${eyes === e.id ? "is-selected" : ""}" data-peye="${e.id}" style="min-height:40px;padding:4px 10px;font-size:.82rem;${eyes === e.id ? "background:#a3e635;" : ""}">${e.lbl}</button>`).join("")}
        ${mouthStyles.map(m => `<button type="button" class="chip-btn" data-pmouth="${m.id}" style="min-height:40px;padding:4px 10px;font-size:.82rem;${mouth === m.id ? "background:#22d3ee;" : ""}">${m.lbl}</button>`).join("")}
        ${cols.map(c => `<button type="button" class="chip-btn" data-pcol="${c.id}" style="min-height:40px;padding:4px 10px;font-size:.82rem;background:${c.id};border:${glowCol === c.id ? "3px solid #090418" : "2px solid #fff"};">${c.lbl.split(" ")[1]}</button>`).join("")}
      </div>
      <div class="xstem-controls">
        <button type="button" class="big-btn primary" data-candle="1" ${candle ? "disabled" : ""} style="background:#f59e0b;box-shadow:0 6px 0 #b45309;">🕯️ ${candle ? "CANDLE INSIDE!" : "DROP GLOW CANDLE"}</button>
        <button type="button" class="big-btn primary" data-pdark="1" ${dark ? "disabled" : ""} style="background:#7e22ce;box-shadow:0 6px 0 #4c1d95;">🌙 FLIP PORCH DARK!</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-pumpkin", true);

    $$("[data-peye]", stage).forEach(b => b.addEventListener("click", () => { if (!alive || dark) return; eyes = b.dataset.peye; sfxPop(1); render(false); }));
    $$("[data-pmouth]", stage).forEach(b => b.addEventListener("click", () => { if (!alive || dark) return; mouth = b.dataset.pmouth; sfxPop(2); render(false); }));
    $$("[data-pcol]", stage).forEach(b => b.addEventListener("click", () => { if (!alive || dark) return; glowCol = b.dataset.pcol; sfxPop(3); render(false); }));
    $("[data-candle]", stage)?.addEventListener("click", () => {
      if (!alive || candle) return;
      candle = true; setDots(doneCnt * 2 + 1, totalLanterns * 2); sfxBell(784); render(false);
    });
    $("[data-pdark]", stage)?.addEventListener("click", () => {
      if (!alive || dark) return;
      if (!candle){ xWiggle($("[data-candle]", stage)); sfxGentle(); feedback("Drop the glowing candle inside first!"); return; }
      dark = true; doneCnt++; setDots(doneCnt * 2, totalLanterns * 2);
      sfxBell(988);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4);
      render(false);
      if (doneCnt >= totalLanterns){
        alive = false; sfxGood();
        feedback("Spook-tacular glowing lantern! It lights up the dark porch!");
        gameTimeout(finish, 880);
        return;
      }
      gameTimeout(() => { candle = false; dark = false; render(false); }, 820);
    });
  }
  render(true);
  feedback("Pick glowing eyes, mouth & color, drop your candle, and flip the porch dark!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 6: Glowing Witch's Cauldron Lab ---- */
function startGpotions(stage, { finish }){
  const rounds = TUNING.glowPotionRounds[level()];
  const jars = [
    { id: "cyan",   name: "Moon Drop",     ic: "💧", col: "#22d3ee" },
    { id: "lime",   name: "Star Berry",    ic: "🍏", col: "#a3e635" },
    { id: "violet", name: "Spark Crystal", ic: "🔮", col: "#c084fc" },
  ];
  const recipes = level() === "big"
    ? [{ cyan: 2, lime: 2, violet: 1 }, { cyan: 1, lime: 3, violet: 2 }, { cyan: 2, lime: 2, violet: 2 }]
    : [{ cyan: 2, lime: 1, violet: 0 }, { cyan: 1, lime: 2, violet: 1 }, { cyan: 2, lime: 2, violet: 0 }];
  let rIdx = 0, added = { cyan: 0, lime: 0, violet: 0 }, stirred = false, alive = true;
  setDots(0, rounds);

  function render(isInit = false){
    const rec = recipes[Math.min(rIdx, recipes.length - 1)];
    if (!rec) return;
    const ready = jars.every(j => added[j.id] === rec[j.id]);
    const mixColor = ready ? "#a3e635" : "#22d3ee";
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(rIdx >= rounds
        ? `Potion ${rounds}/${rounds}: Sparkling Glow Magic Complete!`
        : `Potion ${rIdx + 1}/${rounds}: Match the Glowing Recipe! ${jars.filter(j => rec[j.id] > 0).map(j => `${rec[j.id]}× ${j.ic} ${j.name}`).join(" + ")}`, "glow-potion")}
      <div style="display:flex;align-items:center;gap:14px;justify-content:center;flex-wrap:wrap;">
        <svg viewBox="0 0 180 120" width="166" height="110" aria-hidden="true">
          ${ready ? `<circle cx="72" cy="24" r="10" fill="#a3e635"/><circle cx="108" cy="18" r="12" fill="#22d3ee"/><circle cx="92" cy="34" r="8" fill="#c084fc"/>` : ""}
          <path d="M40 50h100c4 40-16 62-50 62s-54-22-50-62z" fill="#1e293b" stroke="${stirred ? "#fde047" : "#c084fc"}" stroke-width="4.5"/>
          <rect x="34" y="42" width="112" height="12" rx="6" fill="#334155"/>
          <path d="M56 50c14-10 54-10 68 0" fill="${mixColor}"/>
        </svg>
        <div style="display:flex;flex-direction:column;gap:5px;">
          ${jars.filter(j => rec[j.id] > 0).map(j => {
            const ok = added[j.id] === rec[j.id];
            return `<div style="background:${ok ? "#052e16" : "#1e1b4b"};border:2.5px solid ${ok ? "#a3e635" : j.col};border-radius:12px;padding:4px 12px;font-weight:900;font-size:.86rem;color:#ecfeff;">
              ${j.ic} ${j.name}: ${added[j.id]} / ${rec[j.id]} ${ok ? "✅" : ""}
            </div>`;
          }).join("")}
        </div>
      </div>
      <div class="glow-potion-grid">
        ${jars.map(j => `<button type="button" class="glow-jar-btn" data-jar="${j.id}" style="border-color:${j.col};">
          <span style="font-size:1.5rem;">${j.ic}</span>
          <span>+ ${j.name}</span>
        </button>`).join("")}
      </div>
      <button type="button" class="big-btn primary" data-stir="1" ${!ready || stirred || rIdx >= rounds ? "disabled" : ""} style="background:#a3e635;color:#090418;box-shadow:0 6px 0 #4d7c0f;">🪄 STIR GLOW WAND!</button>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-potion", true);

    $$("[data-jar]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || stirred || rIdx >= rounds) return;
      const id = b.dataset.jar;
      if (added[id] >= rec[id]){
        xWiggle(b); sfxGentle();
        feedback(rec[id] === 0 ? `No ${jars.find(j => j.id === id).name} needed in this potion!` : "That ingredient is already full!");
        return;
      }
      added[id]++; sfxPop(added[id]); render(false);
    }));
    $("[data-stir]", stage)?.addEventListener("click", () => {
      if (!alive || stirred || !ready || rIdx >= rounds) return;
      stirred = true; rIdx++; setDots(rIdx, rounds);
      sfxBell(880);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4);
      render(false);
      if (rIdx >= rounds){
        alive = false; sfxGood();
        feedback("Bubble-licious glow magic! Cauldron complete!");
        gameTimeout(finish, 820);
        return;
      }
      gameTimeout(() => { if (!alive) return; stirred = false; added = { cyan: 0, lime: 0, violet: 0 }; render(false); }, 750);
    });
  }
  render(true);
  feedback("Add the exact glow drops from the recipe, then stir the cauldron!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 7: Skeleton Neon Bone Xylophone ---- */
function startGskelly(stage, { finish }){
  const keys = [
    { id: 0, note: "C", col: "#22d3ee", freq: 523.25 },
    { id: 1, note: "D", col: "#a3e635", freq: 587.33 },
    { id: 2, note: "E", col: "#fde047", freq: 659.25 },
    { id: 3, note: "G", col: "#c084fc", freq: 783.99 },
    { id: 4, note: "A", col: "#f472b6", freq: 880.00 },
  ];
  const seqLens = level() === "big" ? [3, 4, 5] : [2, 3, 4];
  let round = 0, seq = [], userIdx = 0, playing = true, litKey = -1, dancing = false, alive = true;
  setDots(0, seqLens.length);

  function buildSeq(){
    seq = Array.from({ length: seqLens[round] }, () => randInt(0, keys.length - 1));
    userIdx = 0;
  }
  function updateUI(){
    $$("[data-bone]", stage).forEach(b => {
      b.classList.toggle("is-lit", Number(b.dataset.bone) === litKey);
    });
    const sk = $("[data-skelly]", stage);
    if (sk) sk.style.transform = dancing ? "rotate(-8deg) scale(1.06)" : litKey >= 0 ? "rotate(6deg)" : "none";
  }
  function playPattern(){
    if (!alive) return;
    playing = true; userIdx = 0; litKey = -1; updateUI();
    feedback(`Listen closely (${seq.length} glowing bones)...`);
    seq.forEach((ki, idx) => {
      gameTimeout(() => {
        if (!alive) return;
        litKey = ki; updateUI(); sfxBell(keys[ki].freq);
        gameTimeout(() => { if (!alive) return; litKey = -1; updateUI(); }, 280);
      }, 360 + idx * 520);
    });
    gameTimeout(() => {
      if (!alive) return;
      playing = false;
      feedback(`Your turn! Tap ${seq.length} glowing bones in order!`);
    }, 360 + seq.length * 520);
  }
  function render(isInit = false){
    if (!alive) return;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Tune ${round + 1}/${seqLens.length}: Listen to Skelly's glowing bone melody (${seq.length} notes)!`, "glow-bones")}
      <div data-skelly="1" style="width:110px;height:94px;transition:transform .16s ease;">${creature("glowskelly")}</div>
      <div class="glow-bones-row">
        ${keys.map(k => `<button type="button" class="glow-bone-key" data-bone="${k.id}" style="background:${k.col};">
          <span>🦴</span><span>${k.note}</span>
        </button>`).join("")}
      </div>
      <button type="button" class="chip-btn" data-replay="1" style="min-height:44px;font-size:.9rem;">🔊 Replay Melody</button>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-bones", true);
    $("[data-replay]", stage)?.addEventListener("click", () => { if (!playing) playPattern(); });
    $$("[data-bone]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || playing || dancing) return;
      const ki = Number(b.dataset.bone);
      litKey = ki; updateUI(); sfxBell(keys[ki].freq);
      gameTimeout(() => { if (alive){ litKey = -1; updateUI(); } }, 220);
      if (ki !== seq[userIdx]){
        xWiggle(b); sfxGentle();
        feedback("Oops, listen once more and tap the matching bones!");
        playPattern();
        return;
      }
      userIdx++;
      if (userIdx >= seq.length){
        dancing = true; updateUI(); round++; setDots(round, seqLens.length);
        const r = stage.getBoundingClientRect();
        burst(stage, r.width / 2, r.height * .45);
        if (round >= seqLens.length){
          alive = false; sfxGood();
          feedback("Clickety-clack! Skelly rocked the Halloween dance floor!");
          gameTimeout(finish, 820);
          return;
        }
        feedback("Awesome tune! Get ready for the next glowing melody!");
        gameTimeout(() => { dancing = false; buildSeq(); render(false); playPattern(); }, 760);
      }
    }));
  }
  buildSeq();
  render(true);
  gameTimeout(playPattern, 320);
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 8: Moonbeam Bat Glide ---- */
function startGbatfly(stage, { finish }){
  const need = TUNING.glowBatTargets[level()];
  const laneY = [20, 50, 80];
  let lane = 1, caught = 0, spawnIn = 0.05, alive = true;
  const items = [];
  setDots(0, need);

  stage.innerHTML = `<div class="xstem-wrap">
    ${famBanner(`Catch <strong>${need}</strong> glowing baby bats & fireflies (${caught}/${need})!`, "glow-bat")}
    <div class="glow-room" data-rafters="1" style="height:208px;touch-action:none;">
      <div data-lantern="1" style="position:absolute;left:12%;top:50%;transform:translate(-50%,-50%);font-size:2.3rem;filter:drop-shadow(0 0 12px #fde047);transition:top .12s ease;z-index:4;">🏮</div>
      <div data-batlayer="1" style="position:absolute;inset:0;pointer-events:none;"></div>
    </div>
    <div class="xstem-controls">
      <button type="button" class="big-btn secondary" data-batup="1">▲ FLY UP</button>
      <button type="button" class="big-btn primary" data-batdown="1" style="background:#7e22ce;box-shadow:0 6px 0 #4c1d95;">▼ FLY DOWN</button>
    </div>
  </div>`;
  famBindSpeak(stage);
  famSayStep("glow-bat", true);

  const rafters = $("[data-rafters]", stage), lanternEl = $("[data-lantern]", stage), layerEl = $("[data-batlayer]", stage);
  const setLane = next => {
    lane = Math.max(0, Math.min(2, next));
    if (lanternEl) lanternEl.style.top = laneY[lane] + "%";
  };
  $("[data-batup]", stage)?.addEventListener("click", () => { sfxPop(2); setLane(lane - 1); });
  $("[data-batdown]", stage)?.addEventListener("click", () => { sfxPop(1); setLane(lane + 1); });
  if (rafters){
    const pickLane = e => {
      const r = rafters.getBoundingClientRect();
      const rel = (e.clientY - r.top) / Math.max(1, r.height);
      setLane(rel < 0.36 ? 0 : rel < 0.68 ? 1 : 2);
    };
    rafters.addEventListener("pointerdown", pickLane);
    rafters.addEventListener("pointermove", e => { if (e.buttons) pickLane(e); });
  }

  const dt = 0.033;
  const iv = setInterval(() => {
    if (!alive) return;
    spawnIn -= dt;
    if (spawnIn <= 0){
      spawnIn = level() === "big" ? 0.68 : 0.78;
      const isWeb = items.filter(x => x.web).length === 0 && items.length > 0 && Math.random() < 0.2;
      const ln = randInt(0, 2);
      const el = document.createElement("div");
      el.style.cssText = `position:absolute;left:98%;top:${laneY[ln]}%;transform:translate(-50%,-50%);font-size:1.85rem;filter:drop-shadow(0 0 8px ${isWeb ? "#c084fc" : "#a3e635"});`;
      el.textContent = isWeb ? "🕸️" : (Math.random() < 0.55 ? "🦇" : "✨");
      layerEl?.appendChild(el);
      items.push({ x: 98, lane: ln, web: isWeb, el, hit: false });
    }
    const speed = level() === "big" ? 42 : 34;
    for (let i = items.length - 1; i >= 0; i--){
      const it = items[i];
      it.x -= speed * dt;
      it.el.style.left = it.x + "%";
      if (!it.hit && it.x <= 20 && it.x >= 5 && it.lane === lane){
        it.hit = true; it.el.remove(); items.splice(i, 1);
        if (it.web){
          sfxGentle();
          feedback("Oops, sticky web! Keep gliding for baby bats & fireflies!");
        } else {
          caught++; setDots(caught, need); sfxBell(680 + caught * 55);
          const bTxt = $(".fam-banner-text", stage);
          if (bTxt) bTxt.innerHTML = `Catch <strong>${need}</strong> glowing baby bats & fireflies (${caught}/${need})!`;
          const r = stage.getBoundingClientRect();
          burst(stage, r.width * .16, r.height * .45);
          if (caught >= need){
            alive = false; clearInterval(iv); sfxGood();
            feedback("Flap, glide, sparkle! Every baby bat is safe in the rafters!");
            gameTimeout(finish, 760);
            return;
          }
        }
      } else if (it.x < -8){
        it.el.remove(); items.splice(i, 1);
      }
    }
  }, 33);
  onCleanup(() => { alive = false; clearInterval(iv); });
}

/* ---- GLOW 9: Midnight Chime Clock ---- */
function startGclock(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.glowClockRounds[level()];
  const hours = shuffle([3, 6, 9, 12, 2, 4, 8, 10]).slice(0, rounds);
  let rIdx = 0, curHour = 12, chimesLeft = 0, phase = "set", alive = true;
  setDots(0, rounds);

  function clockSvg(hr){
    const ang = (hr % 12) * 30;
    return `<svg viewBox="0 0 160 160" width="142" height="142" aria-hidden="true">
      <circle cx="80" cy="80" r="68" fill="#090418" stroke="#22d3ee" stroke-width="5"/>
      <circle cx="80" cy="80" r="56" fill="none" stroke="#c084fc" stroke-width="2" stroke-dasharray="4 7"/>
      <text x="80" y="31" text-anchor="middle" font-size="14" font-weight="900" fill="#fde047">12</text>
      <text x="128" y="85" text-anchor="middle" font-size="14" font-weight="900" fill="#fde047">3</text>
      <text x="80" y="140" text-anchor="middle" font-size="14" font-weight="900" fill="#fde047">6</text>
      <text x="32" y="85" text-anchor="middle" font-size="14" font-weight="900" fill="#fde047">9</text>
      <line x1="80" y1="80" x2="80" y2="34" stroke="#a3e635" stroke-width="4" stroke-linecap="round"/>
      <line x1="80" y1="80" x2="80" y2="46" stroke="#22d3ee" stroke-width="6.5" stroke-linecap="round" transform="rotate(${ang} 80 80)"/>
      <circle cx="80" cy="80" r="6" fill="#fde047"/>
    </svg>`;
  }

  function startRound(){
    const tgt = hours[rIdx];
    curHour = ((tgt + 3) % 12) || 12;
    chimesLeft = big ? Math.min(3, (tgt % 3) + 1) : 1;
    phase = "set";
  }
  startRound();

  function render(isInit = false){
    if (!alive) return;
    const tgt = hours[rIdx];
    const choices = shuffle([tgt, ...shuffle([1, 2, 3, 4, 6, 8, 9, 10, 12].filter(h => h !== tgt)).slice(0, 3)]);
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(phase === "set"
        ? `Clock ${rIdx + 1}/${rounds}: Set Hoots' glowing clock to <strong>${tgt}:00</strong>!`
        : `Great! Clock says <strong>${tgt}:00</strong> — tap Ring Bell (${chimesLeft} left)!`, "glow-clock")}
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center;">
        ${clockSvg(phase === "bell" ? tgt : curHour)}
        <div style="background:#1e1b4b;border:3px solid #fde047;border-radius:18px;padding:10px 16px;color:#ecfeff;font-weight:900;text-align:center;">
          <div style="font-size:.78rem;color:#a3e635;">NOW SHOWING</div>
          <div style="font-size:1.75rem;">${phase === "bell" ? tgt : curHour}:00</div>
        </div>
      </div>
      ${phase === "set"
        ? (big
            ? `<div class="xstem-controls">
                 <button type="button" class="big-btn secondary" data-turn="1">+1 HOUR</button>
                 <button type="button" class="big-btn primary" data-turn="3" style="background:#7e22ce;box-shadow:0 6px 0 #4c1d95;">+3 HOURS</button>
               </div>`
            : `<div class="xstem-controls">
                 ${choices.map(h => `<button type="button" class="chip-btn" data-pickhr="${h}" style="min-height:58px;min-width:84px;font-size:1.1rem;">${h}:00</button>`).join("")}
               </div>`)
        : `<button type="button" class="big-btn primary" data-bell="1" style="background:#f59e0b;color:#090418;box-shadow:0 6px 0 #b45309;">🔔 RING BRASS BELL (${chimesLeft})</button>`}
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-clock", true);

    $$("[data-pickhr]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || phase !== "set") return;
      const h = Number(b.dataset.pickhr);
      if (h !== tgt){ xWiggle(b); sfxGentle(); feedback(`Look for ${tgt}:00!`); return; }
      curHour = tgt; phase = "bell"; sfxBell(880); render(false);
    }));
    $$("[data-turn]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || phase !== "set") return;
      curHour = ((curHour + Number(b.dataset.turn) - 1) % 12) + 1;
      sfxPop(2);
      if (curHour === tgt){ phase = "bell"; sfxBell(880); }
      render(false);
    }));
    $("[data-bell]", stage)?.addEventListener("click", () => {
      if (!alive || phase !== "bell") return;
      chimesLeft--; sfxBell(660 + chimesLeft * 90);
      if (chimesLeft > 0){ render(false); return; }
      rIdx++; setDots(rIdx, rounds);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .4);
      if (rIdx >= rounds){
        alive = false; sfxGood();
        feedback("Dong, dong! Every belfry midnight chime sparkled brightly!");
        gameTimeout(finish, 820);
        return;
      }
      startRound(); render(false);
    });
  }
  render(true);
  feedback("Set Hoots' neon clock hour, then ring the midnight brass bell!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 10: Haunted Manor Lights-Out Finale ---- */
function startGmanor(stage, { finish }){
  const big = level() === "big";
  const allRooms = [
    { id: 0, name: "Bell Tower",  items: ["🦉", "⭐", "🔔"] },
    { id: 1, name: "Glow Attic",  items: ["👻", "🔦", "🕷️"] },
    { id: 2, name: "Parlor",      items: ["🦇", "🕯️", "🐱"] },
    { id: 3, name: "Cauldron",    items: ["🧪", "🔮", "✨"] },
    { id: 4, name: "Front Porch", items: ["🎃", "🌙", "🦊"] },
    ...(big ? [{ id: 5, name: "Cellar", items: ["🦴", "🎶", "👻"] }] : []),
  ].map(r => ({
    ...r,
    dark: false,
    items: r.items.slice(0, big ? 3 : 2).map((ic, idx) => ({ id: `${r.id}-${idx}`, ic, found: false })),
  }));
  const totalItems = allRooms.reduce((sum, r) => sum + r.items.length, 0);
  let alive = true;
  setDots(0, allRooms.length);

  function render(isInit = false){
    if (!alive) return;
    const foundItems = allRooms.reduce((sum, r) => sum + r.items.filter(x => x.found).length, 0);
    const doneRooms = allRooms.filter(r => r.items.every(x => x.found)).length;
    const pct = Math.round((foundItems / totalItems) * 100);
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Manor Glow: <strong>${pct}%</strong> (${foundItems}/${totalItems}) — Flip each room dark &amp; tap glowing friends!`, "glow-manor")}
      <div class="glow-meter"><div class="glow-meter-fill" style="width:${pct}%;"></div></div>
      <div class="glow-manor-grid">
        ${allRooms.map(rm => {
          const allHit = rm.items.every(x => x.found);
          return `<div class="glow-manor-room ${rm.dark ? "is-dark" : ""}">
            <div style="font-weight:900;font-size:.86rem;">${rm.name} ${allHit ? "🌟" : ""}</div>
            ${!rm.dark
              ? `<button type="button" class="chip-btn" data-roomoff="${rm.id}" style="min-height:48px;background:#7e22ce;color:#fff;font-size:.82rem;">🌙 Lights Out!</button>`
              : `<div class="glow-room-items">${rm.items.map(it =>
                  `<button type="button" class="glow-mini-item ${it.found ? "is-done" : ""}" data-mitem="${it.id}" ${it.found ? "disabled" : ""}>${it.found ? "✅" : it.ic}</button>`
                ).join("")}</div>`}
          </div>`;
        }).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-manor", true);

    $$("[data-roomoff]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      const rm = allRooms.find(r => r.id === Number(b.dataset.roomoff));
      if (rm){ rm.dark = true; sfxPop(3); render(false); }
    }));
    $$("[data-mitem]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      const key = b.dataset.mitem;
      let hit = null;
      allRooms.forEach(r => r.items.forEach(x => { if (x.id === key && !x.found){ x.found = true; hit = x; } }));
      if (!hit) return;
      const nextDone = allRooms.filter(r => r.items.every(x => x.found)).length;
      setDots(nextDone, allRooms.length);
      sfxBell(660 + nextDone * 65);
      const r = stage.getBoundingClientRect();
      burst(stage, r.width / 2, r.height * .45);
      render(false);
      if (allRooms.every(r => r.items.every(x => x.found))){
        alive = false; sfxGood();
        feedback("GLOW-TASTIC!! Every room in the Spooky House shines neon bright!");
        gameTimeout(finish, 860);
      }
    }));
  }
  render(true);
  feedback("Flip every room switch to Lights Out and tap all glowing friends inside!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 11: UV Mirror Laser (Rotational Optics) ---- */
function startGmirror(stage, { finish }){
  const rounds = TUNING.glowMirrorRounds[level()];
  // rot: 0 = none/pass, 1 = "/", 2 = "\"
  const boards = [
    { start: [0, 0], dir: [0, 1], target: [2, 3], blocks: [[1, 3], [2, 0]],
      mirrors: [{ r: 0, c: 2, rot: 0 }, { r: 2, c: 2, rot: 1 }, { r: 2, c: 1, rot: 2 }] },
    { start: [0, 0], dir: [0, 1], target: [1, 1], blocks: [[1, 2], [2, 2]],
      mirrors: [{ r: 0, c: 3, rot: 1 }, { r: 3, c: 3, rot: 2 }, { r: 3, c: 1, rot: 0 }] },
    { start: [3, 0], dir: [-1, 0], target: [0, 3], blocks: [[2, 1], [0, 1]],
      mirrors: [{ r: 1, c: 0, rot: 2 }, { r: 1, c: 2, rot: 1 }, { r: 2, c: 2, rot: 0 }, { r: 2, c: 3, rot: 2 }] },
  ].slice(0, rounds);
  let rIdx = 0, locked = false, alive = true;
  setDots(0, rounds);

  function traceLaser(b){
    const pts = [];
    const litSet = new Set();
    let r = b.start[0], c = b.start[1], dr = b.dir[0], dc = b.dir[1];
    pts.push([c * 64 + 32, r * 64 + 32]);
    let hitTarget = false;
    for (let step = 0; step < 24; step++){
      litSet.add(`${r},${c}`);
      const mir = b.mirrors.find(m => m.r === r && m.c === c);
      if (mir && mir.rot > 0){
        if (mir.rot === 1){ const ndr = -dc, ndc = -dr; dr = ndr; dc = ndc; } // "/"
        else { const ndr = dc, ndc = dr; dr = ndr; dc = ndc; } // "\"
      }
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= 4 || nc < 0 || nc >= 4 || b.blocks.some(([br, bc]) => br === nr && bc === nc)){
        pts.push([c * 64 + 32 + dc * 28, r * 64 + 32 + dr * 28]);
        break;
      }
      r = nr; c = nc;
      pts.push([c * 64 + 32, r * 64 + 32]);
      litSet.add(`${r},${c}`);
      if (r === b.target[0] && c === b.target[1]){ hitTarget = true; break; }
    }
    return { pts, litSet, hitTarget };
  }

  function render(isInit = false){
    if (!alive) return;
    const b = boards[rIdx];
    const { pts, litSet, hitTarget } = traceLaser(b);
    const ptStr = pts.map(p => p.join(",")).join(" ");
    const sym = rot => rot === 1 ? "／" : rot === 2 ? "＼" : "—";
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Laser Lab ${rIdx + 1}/${rounds}: Rotate crystal mirrors to hit the Neon Prism 💎!`, "glow-mirror")}
      <div style="position:relative;display:inline-block;">
        <div class="glow-grid-board" style="grid-template-columns:repeat(4,1fr);">
          ${Array.from({ length: 16 }, (_, idx) => {
            const rr = Math.floor(idx / 4), cc = idx % 4;
            const isStart = rr === b.start[0] && cc === b.start[1];
            const isTgt = rr === b.target[0] && cc === b.target[1];
            const isBlk = b.blocks.some(([br, bc]) => br === rr && bc === cc);
            const mir = b.mirrors.find(m => m.r === rr && m.c === cc);
            const lit = litSet.has(`${rr},${cc}`);
            if (mir){
              return `<button type="button" class="glow-mirror-cell ${lit ? "is-lit" : ""}" data-mir="${rr}-${cc}" aria-label="Rotate mirror row ${rr + 1} col ${cc + 1}">${sym(mir.rot)}</button>`;
            }
            return `<div class="glow-mirror-cell ${isStart || isTgt ? "is-fixed" : ""} ${lit ? "is-lit" : ""}" style="${isBlk ? "background:#020617;border-color:#4c1d95;" : ""}">
              ${isStart ? (b.dir[1] > 0 ? "🔦→" : "🔦↑") : isTgt ? (hitTarget ? "✨💎" : "💎") : isBlk ? "🪨" : ""}
            </div>`;
          }).join("")}
        </div>
        <svg viewBox="0 0 256 256" style="position:absolute;inset:10px;width:calc(100% - 20px);height:calc(100% - 20px);pointer-events:none;z-index:2;" aria-hidden="true">
          <polyline points="${ptStr}" fill="none" stroke="${hitTarget ? "#a3e635" : "#22d3ee"}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="glow-anim-dash"/>
        </svg>
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-mirror", true);

    $$("[data-mir]", stage).forEach(btn => btn.addEventListener("click", () => {
      if (!alive || locked) return;
      const [rr, cc] = btn.dataset.mir.split("-").map(Number);
      const mir = b.mirrors.find(m => m.r === rr && m.c === cc);
      if (!mir) return;
      mir.rot = (mir.rot + 1) % 3;
      sfxPop(mir.rot + 1);
      const res = traceLaser(b);
      if (res.hitTarget){
        locked = true; setDots(rIdx + 1, rounds);
        sfxBell(920);
        const rect = stage.getBoundingClientRect();
        burst(stage, rect.width / 2, rect.height * .45);
        render(false);
        rIdx++;
        if (rIdx >= rounds){
          alive = false; sfxGood();
          feedback("Laser sharp genius! UV beam bounced cleanly into every prism!");
          gameTimeout(finish, 820);
          return;
        }
        gameTimeout(() => { locked = false; render(false); }, 820);
      } else render(false);
    }));
  }
  render(true);
  feedback("Tap glowing mirror tiles to bounce the cyan UV laser into the diamond prism!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 12: Phantom D-Pad Maze (Program Sequence to Key & Portal) ---- */
function startGmaze(stage, { finish }){
  const rounds = TUNING.glowMazeRounds[level()];
  const mazes = [
    { start: [4, 0], key: [0, 1], portal: [4, 4], walls: [[1, 1], [2, 1], [3, 2], [1, 3]] },
    { start: [2, 0], key: [4, 0], portal: [0, 4], walls: [[0, 2], [1, 2], [3, 1], [3, 2], [3, 3]] },
    { start: [0, 0], key: [2, 2], portal: [4, 4], walls: [[1, 0], [1, 1], [1, 3], [3, 1], [3, 3]] },
  ].slice(0, rounds);
  const dirs = { U: [-1, 0, "↑"], D: [1, 0, "↓"], L: [0, -1, "←"], R: [0, 1, "→"] };
  let rIdx = 0, code = [], pos = [...mazes[0].start], hasKey = false, running = false, alive = true;
  setDots(0, rounds);

  function render(isInit = false){
    if (!alive) return;
    const m = mazes[rIdx];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Phantom Maze ${rIdx + 1}/${rounds}: Code a path to Grab 🗝️ FIRST, then 🌀 Portal!`, "glow-maze")}
      <div class="glow-maze-grid">
        ${Array.from({ length: 25 }, (_, i) => {
          const r = Math.floor(i / 5), c = i % 5;
          const isH = pos[0] === r && pos[1] === c;
          const isW = m.walls.some(([wr, wc]) => wr === r && wc === c);
          const isK = !hasKey && m.key[0] === r && m.key[1] === c;
          const isP = m.portal[0] === r && m.portal[1] === c;
          return `<div class="glow-maze-tile ${isW ? "is-wall" : ""} ${isH ? "is-hero" : ""} ${isP ? "is-portal" : ""}">
            ${isH ? "👻" : isW ? "🕸️" : isK ? "🗝️" : isP ? (hasKey ? "🌀" : "🔒") : ""}
          </div>`;
        }).join("")}
      </div>
      <div class="glow-code-bar">
        ${code.length ? code.map(d => `<span class="glow-step-pill">${dirs[d][2]}</span>`).join("") : `<span style="color:#a5f3fc;font-size:.82rem;font-weight:800;">Tap arrows to queue steps (max 16)</span>`}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">
        ${["L", "U", "D", "R"].map(k => `<button type="button" class="chip-btn" data-madd="${k}" ${running ? "disabled" : ""} style="min-height:48px;min-width:54px;font-size:1.25rem;">${dirs[k][2]}</button>`).join("")}
        <button type="button" class="chip-btn" data-mundo="1" ${running ? "disabled" : ""} style="min-height:48px;font-size:.86rem;">⌫ Undo</button>
        <button type="button" class="chip-btn" data-mclr="1" ${running ? "disabled" : ""} style="min-height:48px;font-size:.86rem;">Clear</button>
      </div>
      <button type="button" class="big-btn primary" data-mrun="1" ${running || !code.length ? "disabled" : ""} style="background:#a3e635;color:#090418;box-shadow:0 6px 0 #4d7c0f;">▶ RUN CODE</button>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-maze", true);

    $$("[data-madd]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || running || code.length >= 16) return;
      code.push(b.dataset.madd); sfxPop(1); render(false);
    }));
    $("[data-mundo]", stage)?.addEventListener("click", () => { if (!alive || running) return; code.pop(); sfxPop(0); render(false); });
    $("[data-mclr]", stage)?.addEventListener("click", () => { if (!alive || running) return; code = []; pos = [...m.start]; hasKey = false; sfxPop(0); render(false); });
    $("[data-mrun]", stage)?.addEventListener("click", () => {
      if (!alive || running || !code.length) return;
      running = true; pos = [...m.start]; hasKey = false; render(false);
      let step = 0;
      const runStep = () => {
        if (!alive) return;
        if (step >= code.length){
          if (pos[0] === m.portal[0] && pos[1] === m.portal[1] && hasKey){
            rIdx++; setDots(rIdx, rounds); sfxBell(900);
            const rect = stage.getBoundingClientRect();
            burst(stage, rect.width / 2, rect.height * .4);
            if (rIdx >= rounds){
              alive = false; sfxGood();
              feedback("Master navigator! Every Phantom Maze solved cleanly!");
              gameTimeout(finish, 820);
              return;
            }
            gameTimeout(() => { running = false; code = []; pos = [...mazes[rIdx].start]; hasKey = false; render(false); }, 700);
            return;
          }
          sfxGentle();
          feedback(hasKey ? "Almost! Adjust your arrows to reach the glowing 🌀 Portal!" : "Remember to visit the 🗝️ Key BEFORE the Portal!");
          running = false; pos = [...m.start]; hasKey = false; render(false);
          return;
        }
        const [dr, dc] = dirs[code[step]];
        const nr = pos[0] + dr, nc = pos[1] + dc;
        if (nr < 0 || nr >= 5 || nc < 0 || nc >= 5 || m.walls.some(([wr, wc]) => wr === nr && wc === nc)){
          sfxGentle();
          feedback("Bumped a glowing cobweb wall! Tweak your arrow sequence.");
          running = false; pos = [...m.start]; hasKey = false; render(false);
          return;
        }
        pos = [nr, nc]; sfxPop(2);
        if (!hasKey && nr === m.key[0] && nc === m.key[1]){ hasKey = true; sfxBell(780); }
        render(false);
        step++;
        if (pos[0] === m.portal[0] && pos[1] === m.portal[1] && hasKey) step = code.length;
        gameTimeout(runStep, 190);
      };
      gameTimeout(runStep, 120);
    });
  }
  render(true);
  feedback("Queue Up/Down/Left/Right arrows to collect Key first, then reach Portal!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 13: Ghost Balance Scale (Multi-Weight Arithmetic) ---- */
function startGscale(stage, { finish }){
  const rounds = TUNING.glowScaleRounds[level()];
  const puzzles = level() === "big"
    ? [{ target: 17, jars: [4, 6, 8, 9, 11] }, { target: 23, jars: [5, 6, 8, 9, 12] }, { target: 29, jars: [6, 8, 9, 12, 14] }]
    : [{ target: 12, jars: [3, 4, 5, 7, 9] }, { target: 16, jars: [4, 5, 7, 9, 11] }];
  let rIdx = 0, pan = [], locked = false, alive = true;
  setDots(0, rounds);

  function render(isInit = false){
    if (!alive) return;
    const p = puzzles[rIdx];
    const sum = pan.reduce((s, idx) => s + p.jars[idx], 0);
    const diff = sum - p.target;
    const tilt = Math.max(-16, Math.min(16, diff * 2.2));
    const bal = diff === 0;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Scale ${rIdx + 1}/${rounds}: Balance <strong>${p.target}g</strong>! Current Right Pan: <strong>${sum}g</strong> (${diff === 0 ? "0g BALANCED!" : diff < 0 ? `${diff}g light` : `+${diff}g heavy`})`, "glow-scale")}
      <svg viewBox="0 0 300 130" width="290" height="126" aria-hidden="true">
        <rect x="142" y="54" width="16" height="68" rx="6" fill="#c084fc" stroke="#090418" stroke-width="3"/>
        <rect x="96" y="114" width="108" height="12" rx="6" fill="#7e22ce"/>
        <g class="glow-scale-beam" style="transform:rotate(${tilt}deg);">
          <rect x="34" y="48" width="232" height="10" rx="5" fill="${bal ? "#a3e635" : "#22d3ee"}"/>
          <line x1="56" y1="54" x2="56" y2="86" stroke="#fde047" stroke-width="3"/>
          <circle cx="56" cy="92" r="26" fill="#312e81" stroke="#fde047" stroke-width="3.5"/>
          <text x="56" y="97" text-anchor="middle" font-size="14" font-weight="900" fill="#fde047">${p.target}g</text>
          <line x1="244" y1="54" x2="244" y2="86" stroke="#a3e635" stroke-width="3"/>
          <circle cx="244" cy="92" r="26" fill="${bal ? "#052e16" : "#1e1b4b"}" stroke="${bal ? "#a3e635" : "#22d3ee"}" stroke-width="3.5"/>
          <text x="244" y="97" text-anchor="middle" font-size="14" font-weight="900" fill="#ecfeff">${sum}g</text>
        </g>
        <circle cx="150" cy="54" r="9" fill="#fde047"/>
      </svg>
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
        ${p.jars.map((wt, i) => {
          const onPan = pan.includes(i);
          return `<button type="button" class="chip-btn" data-sjar="${i}" style="min-height:58px;min-width:66px;border:3px solid ${onPan ? "#a3e635" : "#c084fc"};background:${onPan ? "#a3e635" : "#fff"};color:#090418;">
            ${onPan ? `✓ ${wt}g` : `+ ${wt}g`}
          </button>`;
        }).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-scale", true);

    $$("[data-sjar]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      const idx = Number(b.dataset.sjar);
      if (pan.includes(idx)) pan = pan.filter(x => x !== idx);
      else pan.push(idx);
      const nextSum = pan.reduce((s, k) => s + p.jars[k], 0);
      sfxPop(pan.length);
      if (nextSum === p.target){
        locked = true; setDots(rIdx + 1, rounds); sfxBell(920);
        const rect = stage.getBoundingClientRect();
        burst(stage, rect.width / 2, rect.height * .4);
        render(false);
        rIdx++;
        if (rIdx >= rounds){
          alive = false; sfxGood();
          feedback("Perfectly balanced down to zero grams!");
          gameTimeout(finish, 820);
          return;
        }
        gameTimeout(() => { locked = false; pan = []; render(false); }, 760);
      } else {
        if (nextSum > p.target) feedback("A bit too heavy! Tap a green jar to take weight off!");
        render(false);
      }
    }));
  }
  render(true);
  feedback("Tap neon potion jars to match the left weight cleanly at 0g!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 14: UV Secret Decoder (Symbol Cryptography) ---- */
function startGcipher(stage, { finish }){
  const rounds = TUNING.glowCipherRounds[level()];
  const symPool = ["🌙", "⭐", "🦇", "🕷️", "🕯️", "👻", "🔮", "🦉"];
  const words = level() === "big" ? ["BATS", "HOWL", "DARK"] : ["GLOW", "MOON"];
  let rIdx = 0, typed = "", locked = false, alive = true;
  setDots(0, rounds);

  const wordKeys = words.map((w, wi) => {
    const uniq = [...new Set([...w.split(""), ...(wi % 2 ? ["X", "P"] : ["Z", "K"])])].slice(0, 6);
    const shuffledSyms = shuffle([...symPool]).slice(0, uniq.length);
    const map = Object.fromEntries(uniq.map((ch, idx) => [ch, shuffledSyms[idx]]));
    return { word: w, letters: shuffle([...uniq]), map };
  });

  function render(isInit = false){
    if (!alive) return;
    const wk = wordKeys[rIdx];
    const encoded = wk.word.split("").map(ch => wk.map[ch]);
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Cipher ${rIdx + 1}/${rounds}: Decode the glowing runes in order (${typed.length}/${wk.word.length})!`, "glow-cipher")}
      <div style="display:flex;gap:10px;justify-content:center;">
        ${encoded.map((s, idx) => `<div style="width:58px;height:66px;border-radius:16px;border:3px solid ${idx < typed.length ? "#a3e635" : "#22d3ee"};background:#090418;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#ecfeff;font-weight:900;box-shadow:0 0 14px rgba(34,211,238,.4);">
          <span style="font-size:1.45rem;">${s}</span>
          <span style="font-size:.9rem;color:#a3e635;">${typed[idx] || "?"}</span>
        </div>`).join("")}
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:min(360px,100%);background:rgba(15,23,42,.85);border:2px solid #c084fc;border-radius:16px;padding:8px;">
        ${wk.letters.map(ch => `<div style="text-align:center;font-weight:900;color:#ecfeff;font-size:.95rem;">${wk.map[ch]} = <span style="color:#fde047;">${ch}</span></div>`).join("")}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
        ${wk.letters.map(ch => `<button type="button" class="chip-btn" data-cchar="${ch}" style="min-height:56px;min-width:56px;font-size:1.25rem;justify-content:center;">${ch}</button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-cipher", true);

    $$("[data-cchar]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      const ch = b.dataset.cchar;
      const need = wk.word[typed.length];
      if (ch !== need){
        xWiggle(b); sfxGentle();
        feedback(`Check symbol ${wk.map[need]} in the UV Decoder Key!`);
        return;
      }
      typed += ch; sfxPop(typed.length);
      if (typed === wk.word){
        locked = true; setDots(rIdx + 1, rounds); sfxBell(900);
        const rect = stage.getBoundingClientRect();
        burst(stage, rect.width / 2, rect.height * .45);
        render(false);
        rIdx++;
        if (rIdx >= rounds){
          alive = false; sfxGood();
          feedback("Super codebreaker! You decoded every ultraviolet secret!");
          gameTimeout(finish, 820);
          return;
        }
        gameTimeout(() => { locked = false; typed = ""; render(false); }, 760);
      } else render(false);
    }));
  }
  render(true);
  feedback("Use the UV Symbol Key to decode the glowing 4-letter password!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 15: Neon Potion Pipes (3x3 Rotatable Spatial Flow) ---- */
function startGpipes(stage, { finish }){
  const rounds = TUNING.glowPipeRounds[level()];
  // dirs bitmask: N=0, E=1, S=2, W=3. types: "I" ([N,S] at rot 0), "L" ([N,E] at rot 0), "T" ([N,E,W] at rot 0)
  const boards = [
    [
      { type: "I", rot: 1 }, { type: "L", rot: 1 }, { type: "L", rot: 2 },
      { type: "L", rot: 1 }, { type: "L", rot: 3 }, { type: "I", rot: 0 },
      { type: "I", rot: 1 }, { type: "L", rot: 0 }, { type: "L", rot: 0 },
    ],
    [
      { type: "L", rot: 2 }, { type: "T", rot: 0 }, { type: "L", rot: 1 },
      { type: "L", rot: 0 }, { type: "L", rot: 1 }, { type: "I", rot: 1 },
      { type: "L", rot: 0 }, { type: "T", rot: 1 }, { type: "L", rot: 1 },
    ],
    [
      { type: "I", rot: 1 }, { type: "L", rot: 0 }, { type: "L", rot: 3 },
      { type: "L", rot: 0 }, { type: "T", rot: 2 }, { type: "L", rot: 2 },
      { type: "I", rot: 1 }, { type: "L", rot: 1 }, { type: "L", rot: 0 },
    ],
  ].slice(0, rounds).map(grid => grid.map(t => ({ ...t })));
  const opp = [2, 3, 0, 1];
  const delta = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  function openings(t){
    const base = t.type === "I" ? [0, 2] : t.type === "L" ? [0, 1] : [0, 1, 3];
    return base.map(d => (d + t.rot) % 4);
  }
  function traceFlow(grid){
    const lit = new Set();
    if (!openings(grid[0]).includes(0)) return { lit, solved: false };
    const q = [0]; lit.add(0);
    while (q.length){
      const cur = q.shift();
      const r = Math.floor(cur / 3), c = cur % 3;
      openings(grid[cur]).forEach(d => {
        const nr = r + delta[d][0], nc = c + delta[d][1];
        if (nr < 0 || nr >= 3 || nc < 0 || nc >= 3) return;
        const ni = nr * 3 + nc;
        if (!lit.has(ni) && openings(grid[ni]).includes(opp[d])){ lit.add(ni); q.push(ni); }
      });
    }
    const solved = lit.has(8) && openings(grid[8]).includes(2);
    return { lit, solved };
  }
  function pipeSvg(t, isLit){
    const ops = openings(t);
    const col = isLit ? "#a3e635" : "#22d3ee";
    const lines = ops.map(d => {
      const [dr, dc] = delta[d];
      return `<line x1="32" y1="32" x2="${32 + dc * 32}" y2="${32 + dr * 32}" stroke="${col}" stroke-width="14" stroke-linecap="round"/>`;
    }).join("");
    return `<svg viewBox="0 0 64 64" aria-hidden="true">${lines}<circle cx="32" cy="32" r="8" fill="${isLit ? "#fde047" : "#7e22ce"}"/></svg>`;
  }

  let rIdx = 0, locked = false, alive = true;
  setDots(0, rounds);

  function render(isInit = false){
    if (!alive) return;
    const grid = boards[rIdx];
    const { lit, solved } = traceFlow(grid);
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Potion Pipes ${rIdx + 1}/${rounds}: Rotate pipes so green potion flows Top-Left 🧪 → Bottom-Right ⚗️!`, "glow-pipes")}
      <div class="glow-pipe-wrap">
        <div class="glow-pipe-io" aria-hidden="true">
          <div class="glow-pipe-tag" style="grid-column:1;color:#a3e635;"><span>🧪 INLET</span><span class="glow-pipe-arrow">↓</span></div>
        </div>
        <div class="glow-grid-board glow-pipe-board">
          ${grid.map((t, idx) => `<button type="button" class="glow-pipe-cell ${lit.has(idx) ? "is-lit" : ""}" data-pipe="${idx}" aria-label="Rotate pipe ${idx + 1}">${pipeSvg(t, lit.has(idx))}</button>`).join("")}
        </div>
        <div class="glow-pipe-io" aria-hidden="true">
          <div class="glow-pipe-tag" style="grid-column:3;color:${solved ? "#a3e635" : "#22d3ee"};"><span class="glow-pipe-arrow">↓</span><span>⚗️ ${solved ? "FULL!" : "FLASK"}</span></div>
        </div>
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-pipes", true);

    $$("[data-pipe]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      const idx = Number(b.dataset.pipe);
      grid[idx].rot = (grid[idx].rot + 1) % 4;
      sfxPop(grid[idx].rot);
      const { solved: ok } = traceFlow(grid);
      if (ok){
        locked = true; setDots(rIdx + 1, rounds); sfxBell(880);
        const rect = stage.getBoundingClientRect();
        burst(stage, rect.width / 2, rect.height * .45);
        render(false);
        rIdx++;
        if (rIdx >= rounds){
          alive = false; sfxGood();
          feedback("Smooth glowing alchemy! Every pipe circuit connected cleanly!");
          gameTimeout(finish, 820);
          return;
        }
        gameTimeout(() => { locked = false; render(false); }, 760);
      } else render(false);
    }));
  }
  render(true);
  feedback("Tap glowing pipes to connect Top-Left Tank down to Bottom-Right Flask!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 16: Cellar Glow Bulbs (Neon Chandelier Pattern Challenge) ---- */
function startGcircuits(stage, { finish }){
  const rounds = TUNING.glowGateRounds[level()];
  const bulbMeta = {
    gold:   { name: "Gold",   hex: "#fde047" },
    cyan:   { name: "Cyan",   hex: "#22d3ee" },
    lime:   { name: "Lime",   hex: "#a3e635" },
    pink:   { name: "Pink",   hex: "#f472b6" },
    purple: { name: "Purple", hex: "#c084fc" },
  };
  const patterns = (level() === "big"
    ? [
        { seq: ["gold", "cyan", "gold"], ans: "cyan", opts: ["gold", "cyan", "pink"] },
        { seq: ["lime", "lime", "pink", "lime", "lime"], ans: "pink", opts: ["lime", "pink", "cyan"] },
        { seq: ["cyan", "purple", "gold", "cyan", "purple"], ans: "gold", opts: ["gold", "cyan", "purple"] },
      ]
    : [
        { seq: ["gold", "cyan", "gold"], ans: "cyan", opts: ["gold", "cyan", "pink"] },
        { seq: ["lime", "lime", "gold", "lime", "lime"], ans: "gold", opts: ["lime", "gold", "cyan"] },
      ]
  ).slice(0, rounds);
  const bulbSvg = (col, isEmpty = false, sz = 44) => isEmpty
    ? `<svg viewBox="0 0 48 56" width="${sz}" height="${Math.round(sz * 1.15)}" style="width:${sz}px;height:${Math.round(sz * 1.15)}px;flex:0 0 auto;" aria-hidden="true">
        <rect x="18" y="2" width="12" height="8" rx="3" fill="#64748b"/>
        <circle cx="24" cy="30" r="16" fill="#0f172a" stroke="#fde047" stroke-width="3" stroke-dasharray="5 4"/>
        <text x="24" y="36" text-anchor="middle" font-size="18" font-weight="900" fill="#fde047">?</text>
      </svg>`
    : `<svg viewBox="0 0 48 56" width="${sz}" height="${Math.round(sz * 1.15)}" aria-hidden="true" style="width:${sz}px;height:${Math.round(sz * 1.15)}px;flex:0 0 auto;filter:drop-shadow(0 0 8px ${col});">
        <rect x="18" y="2" width="12" height="8" rx="3" fill="#94a3b8"/>
        <circle cx="24" cy="30" r="16" fill="${col}" stroke="#fff" stroke-width="2.5"/>
        <circle cx="19" cy="24" r="4.5" fill="#fff" opacity=".65"/>
      </svg>`;

  let rIdx = 0, locked = false, alive = true;
  setDots(0, rounds);

  function render(isInit = false){
    if (!alive) return;
    const pt = patterns[rIdx];
    const chain = locked ? [...pt.seq, pt.ans] : [...pt.seq, null];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Glow Bulbs ${rIdx + 1}/${rounds}: Which glowing color finishes the chandelier pattern?`, "glow-circuits")}
      <div class="glow-room ${locked ? "glow-pulse" : ""}" style="min-height:132px;display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;padding:12px;">
        ${chain.map(k => k ? bulbSvg(bulbMeta[k].hex, false, 44) : bulbSvg("", true, 44)).join("")}
      </div>
      <div class="xstem-controls">
        ${pt.opts.map(k => `<button type="button" class="chip-btn" data-gbulb="${k}" style="min-height:66px;min-width:96px;display:flex;align-items:center;justify-content:center;gap:8px;border:3px solid ${bulbMeta[k].hex};">
          ${bulbSvg(bulbMeta[k].hex, false, 28)}<span>${bulbMeta[k].name}</span>
        </button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-circuits", true);

    $$("[data-gbulb]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      const picked = b.dataset.gbulb;
      if (picked !== pt.ans){
        xWiggle(b); sfxGentle();
        feedback(`Not ${bulbMeta[picked].name}! Say the colors out loud from left to right!`);
        return;
      }
      locked = true; setDots(rIdx + 1, rounds); sfxBell(920);
      const rect = stage.getBoundingClientRect();
      burst(stage, rect.width / 2, rect.height * .4);
      render(false);
      rIdx++;
      if (rIdx >= rounds){
        alive = false; sfxGood();
        feedback("Sparkly pattern pro! The whole cellar chandelier glows bright!");
        gameTimeout(finish, 820);
        return;
      }
      gameTimeout(() => { locked = false; render(false); }, 760);
    }));
  }
  render(true);
  feedback("Look at the repeating glow colors and tap the bulb that belongs in the ? spot!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 17: Haunted Lock Cracker (1-Tap Counting Sequence) ---- */
function startGvault(stage, { finish }){
  const rounds = TUNING.glowVaultRounds[level()];
  const safes = level() === "big"
    ? [
        { clue: "2, 4, 6, 8, ?", ans: 10, opts: [8, 9, 10, 12] },
        { clue: "5, 10, 15, 20, ?", ans: 25, opts: [22, 24, 25, 30] },
        { clue: "10, 20, 30, 40, ?", ans: 50, opts: [45, 50, 55, 60] },
      ]
    : [
        { clue: "1, 2, 3, 4, ?", ans: 5, opts: [4, 5, 6, 7] },
        { clue: "2, 4, 6, 8, ?", ans: 10, opts: [8, 9, 10, 12] },
      ];
  let rIdx = 0, locked = false, alive = true;
  setDots(0, rounds);

  function render(isInit = false){
    if (!alive) return;
    const sf = safes[rIdx];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Safe ${rIdx + 1}/${rounds}: Tap the missing number in <strong>${sf.clue}</strong>!`, "glow-vault")}
      <div style="background:#090418;border:4px solid #fde047;border-radius:22px;padding:14px 24px;text-align:center;box-shadow:0 0 22px rgba(253,224,71,.35);">
        <div style="font-weight:900;color:#22d3ee;font-size:.82rem;">HAUNTED SAFE CODE</div>
        <div style="font-size:1.75rem;font-weight:900;color:${locked ? "#a3e635" : "#fde047"};letter-spacing:.04em;">
          ${locked ? sf.clue.replace("?", String(sf.ans)) : sf.clue}
        </div>
      </div>
      <div class="xstem-controls">
        ${sf.opts.map(n => `<button type="button" class="chip-btn" data-vnum="${n}" style="min-height:60px;min-width:74px;font-size:1.25rem;border:3px solid #22d3ee;">🔑 ${n}</button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-vault", true);

    $$("[data-vnum]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      const pickN = Number(b.dataset.vnum);
      if (pickN !== sf.ans){
        xWiggle(b); sfxGentle();
        feedback(`Not ${pickN}! Count along carefully: ${sf.clue}`);
        return;
      }
      locked = true; setDots(rIdx + 1, rounds); sfxBell(940);
      const rect = stage.getBoundingClientRect();
      burst(stage, rect.width / 2, rect.height * .4);
      render(false);
      rIdx++;
      if (rIdx >= rounds){
        alive = false; sfxGood();
        feedback("Vault popped right open! Skeleton Key unlocked!");
        gameTimeout(finish, 800);
        return;
      }
      gameTimeout(() => { locked = false; render(false); }, 720);
    }));
  }
  render(true);
  feedback("Count the glowing number trail and tap the matching key!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 18: Attic Planetarium (Concentric Ring Orbit Timing) ---- */
function startGplanets(stage, { finish }){
  const big = level() === "big";
  const rings = [
    { name: "Outer Ring",  r: 82, deg: 140, spd: big ? 34 : 26, col: "#22d3ee", locked: false },
    { name: "Middle Ring", r: 58, deg: 250, spd: big ? -42 : -32, col: "#a3e635", locked: false },
    { name: "Inner Ring",  r: 34, deg: 70,  spd: big ? 48 : 36, col: "#c084fc", locked: false },
  ];
  let alive = true;
  setDots(0, rings.length);
  const inZone = deg => { const d = ((deg % 360) + 360) % 360; return d <= 48 || d >= 312; };

  stage.innerHTML = `<div class="xstem-wrap">
    ${famBanner("Observatory: Tap a ring button right when its star shines yellow inside the golden Top Gate!", "glow-planets")}
    <svg viewBox="0 0 220 206" width="210" height="198" aria-hidden="true">
      <rect x="70" y="4" width="80" height="26" rx="11" fill="rgba(253,224,71,.24)" stroke="#fde047" stroke-width="2.5"/>
      <circle cx="110" cy="108" r="16" fill="#fde047"/>
      ${rings.map((rg, i) => `<circle cx="110" cy="108" r="${rg.r}" fill="none" stroke="${rg.col}" stroke-width="2.5" stroke-dasharray="6 5" opacity=".6"/>
        <circle data-orb="${i}" cx="110" cy="${108 - rg.r}" r="11" fill="${rg.col}" stroke="#fff" stroke-width="2.5"/>`).join("")}
    </svg>
    <div class="xstem-controls">
      ${rings.map((rg, i) => `<button type="button" class="chip-btn" data-lockring="${i}" style="min-height:54px;border:3px solid ${rg.col};">${rg.name}</button>`).join("")}
    </div>
  </div>`;
  famBindSpeak(stage);
  famSayStep("glow-planets", true);

  const iv = setInterval(() => {
    if (!alive) return;
    rings.forEach((rg, i) => {
      if (!rg.locked) rg.deg = (rg.deg + rg.spd * 0.033 + 360) % 360;
      const hit = rg.locked || inZone(rg.deg);
      const orb = $(`[data-orb="${i}"]`, stage);
      if (orb){
        const rad = ((rg.deg - 90) * Math.PI) / 180;
        orb.setAttribute("cx", (110 + Math.cos(rad) * rg.r).toFixed(1));
        orb.setAttribute("cy", (108 + Math.sin(rad) * rg.r).toFixed(1));
        orb.setAttribute("fill", hit ? "#fde047" : rg.col);
      }
      const btn = $(`[data-lockring="${i}"]`, stage);
      if (btn && !rg.locked){
        btn.style.boxShadow = hit ? "0 0 16px #fde047" : "";
        btn.style.borderColor = hit ? "#fde047" : rg.col;
      }
    });
  }, 33);

  $$("[data-lockring]", stage).forEach(b => b.addEventListener("click", () => {
    if (!alive) return;
    const i = Number(b.dataset.lockring), rg = rings[i];
    if (rg.locked) return;
    if (!inZone(rg.deg)){
      xWiggle(b); sfxGentle();
      feedback(`Wait until ${rg.name}'s star glows yellow inside the golden Top Gate!`);
      return;
    }
    rg.locked = true; rg.deg = 0;
    b.disabled = true; b.textContent = `${rg.name} ✓`; b.style.background = "#a3e635"; b.style.boxShadow = "";
    const done = rings.filter(r => r.locked).length;
    setDots(done, rings.length); sfxBell(720 + done * 90);
    const rect = stage.getBoundingClientRect();
    burst(stage, rect.width / 2, rect.height * .35);
    if (done >= rings.length){
      alive = false; clearInterval(iv); sfxGood();
      feedback("Cosmic eclipse alignment! All 3 neon constellation rings locked!");
      gameTimeout(finish, 820);
    }
  }));
  onCleanup(() => { alive = false; clearInterval(iv); });
}

/* ---- GLOW 19: Belfry Clockwork (Small / Medium / Big Gear Size Match) ---- */
function startGgears(stage, { finish }){
  const rounds = TUNING.glowGearRounds[level()];
  const defs = {
    small:  { label: "Small",  px: 54, iconPx: 22, col: "#fde047" },
    medium: { label: "Medium", px: 76, iconPx: 34, col: "#a3e635" },
    large:  { label: "Big",    px: 98, iconPx: 48, col: "#c084fc" },
  };
  const gearSvg = (sz, col, spin = false) => `<svg viewBox="0 0 80 80" width="${sz}" height="${sz}" style="width:${sz}px;height:${sz}px;flex:0 0 auto;" class="${spin ? "glow-spin" : ""}" aria-hidden="true">
    <circle cx="40" cy="40" r="26" fill="${col}" stroke="#090418" stroke-width="4"/>
    <circle cx="40" cy="11" r="6" fill="${col}"/><circle cx="40" cy="69" r="6" fill="${col}"/>
    <circle cx="11" cy="40" r="6" fill="${col}"/><circle cx="69" cy="40" r="6" fill="${col}"/>
    <circle cx="40" cy="40" r="10" fill="#090418"/>
  </svg>`;
  const cases = (level() === "big" ? ["small", "medium", "large"] : ["small", "large"]).slice(0, rounds);
  let rIdx = 0, locked = false, alive = true;
  setDots(0, rounds);

  function render(isInit = false){
    if (!alive) return;
    const ans = cases[rIdx];
    const d = defs[ans];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Clockwork ${rIdx + 1}/${rounds}: Tap the <strong>${d.label.toUpperCase()}</strong> gear that fits the dashed ring!`, "glow-gears")}
      <div style="display:flex;align-items:center;gap:16px;justify-content:center;min-height:106px;">
        ${gearSvg(76, "#22d3ee", true)}
        <div style="width:${d.px}px;height:${d.px}px;border-radius:50%;border:4px dashed ${d.col};display:grid;place-items:center;color:${d.col};font-weight:900;font-size:.74rem;">
          ${locked ? gearSvg(d.px - 8, d.col, true) : d.label}
        </div>
      </div>
      <div class="xstem-controls">
        ${["small", "medium", "large"].map(k => `<button type="button" class="chip-btn" data-gear="${k}" style="min-height:78px;min-width:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:3px solid ${defs[k].col};">
          ${gearSvg(defs[k].iconPx, defs[k].col, false)}
          <span style="font-size:.86rem;">${defs[k].label}</span>
        </button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-gears", true);

    $$("[data-gear]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      const picked = b.dataset.gear;
      if (picked !== ans){
        xWiggle(b); sfxGentle();
        feedback(`Look at the dashed ring size — we need the ${d.label} gear!`);
        return;
      }
      locked = true; setDots(rIdx + 1, rounds); sfxBell(880);
      const rect = stage.getBoundingClientRect();
      burst(stage, rect.width / 2, rect.height * .45);
      render(false);
      rIdx++;
      if (rIdx >= rounds){
        alive = false; sfxGood();
        feedback("Belfry clockwork spinning in perfect neon harmony!");
        gameTimeout(finish, 820);
        return;
      }
      gameTimeout(() => { locked = false; render(false); }, 760);
    }));
  }
  render(true);
  feedback("Match each dashed circle size with the right Small, Medium, or Big gear!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 20: Neon Rune Pairs (Friendly Flash Memory) ---- */
function startGmemory(stage, { finish }){
  const big = level() === "big";
  const pairsCount = big ? 4 : 3;
  const icons = ["👻", "🦉", "🎃", "⭐"].slice(0, pairsCount);
  const deck = shuffle([...icons, ...icons]).map((ic, id) => ({ id, ic, matched: false }));
  let preview = true, openIds = [], locked = false, alive = true;
  setDots(0, pairsCount);

  function render(isInit = false){
    if (!alive) return;
    const matchedCnt = deck.filter(c => c.matched).length / 2;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(preview ? "Peek at the glowing pairs before dark covers fall!" : `Memory Pairs (${matchedCnt}/${pairsCount}): Flip matching runes!`, "glow-memory")}
      <div class="glow-card-grid" style="grid-template-columns:repeat(${big ? 4 : 3},minmax(0,1fr));width:min(${big ? 420 : 320}px,100%);">
        ${deck.map(cd => {
          const shown = preview || cd.matched || openIds.includes(cd.id);
          return `<button type="button" class="glow-flip-card ${cd.matched ? "is-matched" : shown ? "is-open" : ""}" data-mcard="${cd.id}" ${cd.matched ? "disabled" : ""}>
            ${shown ? cd.ic : "✦"}
          </button>`;
        }).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-memory", true);

    $$("[data-mcard]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || preview || locked) return;
      const id = Number(b.dataset.mcard);
      if (openIds.includes(id)) return;
      openIds.push(id); sfxPop(openIds.length); render(false);
      if (openIds.length === 2){
        locked = true;
        const [a, bCard] = openIds.map(x => deck.find(c => c.id === x));
        if (a.ic === bCard.ic){
          a.matched = bCard.matched = true; openIds = []; locked = false;
          const mNow = deck.filter(c => c.matched).length / 2;
          setDots(mNow, pairsCount); sfxBell(720 + mNow * 70);
          const rect = stage.getBoundingClientRect();
          burst(stage, rect.width / 2, rect.height * .48);
          render(false);
          if (mNow >= pairsCount){
            alive = false; sfxGood();
            feedback("Photographic night vision! Every neon rune pair matched!");
            gameTimeout(finish, 820);
          }
        } else {
          sfxGentle();
          gameTimeout(() => { if (!alive) return; openIds = []; locked = false; render(false); }, 750);
        }
      }
    }));
  }
  render(true);
  gameTimeout(() => { if (!alive) return; preview = false; sfxPop(1); render(false); }, big ? 4500 : 3500);
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 21: Phantom Chasm Bridge (Easy Sums Within 10) ---- */
function startGbridge(stage, { finish }){
  const rounds = TUNING.glowBridgeRounds[level()];
  const spans = (level() === "big"
    ? [
        { tgt: 6, ok: "4 + 2", bad: ["3 + 2", "5 + 2", "4 + 3"] },
        { tgt: 9, ok: "5 + 4", bad: ["4 + 4", "6 + 4", "5 + 2"] },
        { tgt: 5, ok: "8 - 3", bad: ["8 - 2", "7 - 3", "6 - 2"] },
      ]
    : [
        { tgt: 5, ok: "3 + 2", bad: ["2 + 2", "4 + 2", "1 + 3"] },
        { tgt: 7, ok: "4 + 3", bad: ["3 + 3", "5 + 3", "6 + 2"] },
      ]
  ).slice(0, rounds);
  let rIdx = 0, locked = false, alive = true;
  setDots(0, rounds);

  function render(isInit = false){
    if (!alive) return;
    const sp = spans[rIdx];
    const stones = shuffle([sp.ok, ...sp.bad]);
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Bridge Span ${rIdx + 1}/${rounds}: Step on the floating equation matching <strong>${sp.tgt}</strong>!`, "glow-bridge")}
      <div class="glow-chasm-box">
        <div style="background:#090418;border:3px solid #fde047;border-radius:16px;padding:6px 20px;color:#fde047;font-weight:900;font-size:1.35rem;">TARGET: ${sp.tgt}</div>
        <div class="glow-stone-row">
          ${stones.map(expr => `<button type="button" class="glow-stone-btn" data-bstone="${expr === sp.ok ? "1" : "0"}">${expr}</button>`).join("")}
        </div>
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-bridge", true);

    $$("[data-bstone]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      if (b.dataset.bstone !== "1"){
        xWiggle(b); sfxGentle();
        feedback(`Oops! Solve ${b.textContent} carefully — we need ${sp.tgt}!`);
        return;
      }
      locked = true; rIdx++; setDots(rIdx, rounds); sfxBell(860);
      const rect = stage.getBoundingClientRect();
      burst(stage, rect.width / 2, rect.height * .45);
      if (rIdx >= rounds){
        alive = false; sfxGood();
        feedback("Brave bridge calculator! You crossed the glowing Phantom Chasm!");
        gameTimeout(finish, 800);
        return;
      }
      gameTimeout(() => { locked = false; render(false); }, 700);
    }));
  }
  render(true);
  feedback("Solve the floating math expressions and tap the stone matching the bridge number!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 22: Glow Lab Classifier (Has Wings vs No Wings) ---- */
function startGsorting(stage, { finish }){
  const total = TUNING.glowSortCount[level()];
  const deck = shuffle([
    { ic: "🦇", name: "Violet Bat",    col: "Purple Glow", wings: true,  left: true },
    { ic: "🦉", name: "Cosmic Owl",    col: "Purple Glow", wings: true,  left: true },
    { ic: "🕷️", name: "Violet Spider", col: "Purple Glow", wings: false, left: false },
    { ic: "🐸", name: "Neon Frog",     col: "Green Glow",  wings: false, left: false },
  ]).slice(0, total);
  let idx = 0, locked = false, alive = true;
  setDots(0, total);

  function render(isInit = false){
    if (!alive) return;
    const item = deck[idx];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Lab ${idx + 1}/${total}: Does <strong>${item.name}</strong> have wings or no wings?`, "glow-sorting")}
      <div class="glow-room glow-pulse" style="min-height:132px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:12px;">
        <div class="glow-float" style="font-size:2.8rem;">${item.ic}</div>
        <div style="font-weight:900;color:#ecfeff;font-size:1.1rem;">${item.name}</div>
        <div style="padding:4px 12px;border-radius:999px;background:${item.wings ? "rgba(192,132,252,.18)" : "rgba(34,211,238,.16)"};color:${item.wings ? "#c084fc" : "#22d3ee"};font-weight:800;font-size:.86rem;">
          ${item.wings ? "🪽 Flies with Wings" : "🐾 Walks / Hops (No Wings)"}
        </div>
      </div>
      <div class="xstem-controls">
        <button type="button" class="big-btn primary" data-sortside="left" style="background:#7e22ce;box-shadow:0 6px 0 #4c1d95;">🪽 HAS WINGS</button>
        <button type="button" class="big-btn primary" data-sortside="right" style="background:#0891b2;box-shadow:0 6px 0 #164e63;">🐾 NO WINGS</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-sorting", true);

    $$("[data-sortside]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      const chosenLeft = b.dataset.sortside === "left";
      if (chosenLeft !== item.left){
        xWiggle(b); sfxGentle();
        feedback(`Look closely at ${item.name} — ${item.wings ? "it has wings to fly!" : "it has no wings!"}`);
        return;
      }
      locked = true; idx++; setDots(idx, total); sfxBell(840 + idx * 45);
      const rect = stage.getBoundingClientRect();
      burst(stage, rect.width / 2, rect.height * .45);
      if (idx >= total){
        alive = false; sfxGood();
        feedback("Sharp night scientist! Every specimen sorted into its chamber!");
        gameTimeout(finish, 800);
        return;
      }
      gameTimeout(() => { locked = false; render(false); }, 580);
    }));
  }
  render(true);
  feedback("Look at each glowing night creature and pick Has Wings or No Wings!");
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 23: Haunted Pipe Organ (4-Key Friendly Echo Challenge) ---- */
function startGorgan(stage, { finish }){
  const pipes = [
    { id: 0, note: "Cyan",   col: "#22d3ee", freq: 261.63 },
    { id: 1, note: "Gold",   col: "#fde047", freq: 329.63 },
    { id: 2, note: "Purple", col: "#c084fc", freq: 392.00 },
    { id: 3, note: "Pink",   col: "#f472b6", freq: 523.25 },
  ];
  const lens = level() === "big" ? [2, 3, 3] : [2, 3];
  let rIdx = 0, seq = [], uIdx = 0, playing = true, lit = -1, alive = true;
  setDots(0, lens.length);

  function genSeq(){ seq = Array.from({ length: lens[rIdx] }, () => randInt(0, 3)); uIdx = 0; }
  function updateLit(){ $$("[data-opipe]", stage).forEach(p => p.classList.toggle("is-lit", Number(p.dataset.opipe) === lit)); }
  function playEcho(){
    if (!alive) return;
    playing = true; uIdx = 0; lit = -1; updateLit();
    feedback(`Listen carefully (${seq.length} organ notes)...`);
    seq.forEach((pi, k) => {
      gameTimeout(() => {
        if (!alive) return;
        lit = pi; updateLit(); sfxBell(pipes[pi].freq);
        gameTimeout(() => { if (alive){ lit = -1; updateLit(); } }, 300);
      }, 360 + k * 560);
    });
    gameTimeout(() => {
      if (!alive) return;
      playing = false;
      feedback(`Your turn! Echo all ${seq.length} glowing organ notes!`);
    }, 360 + seq.length * 560);
  }

  function render(isInit = false){
    if (!alive) return;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Haunted Organ ${rIdx + 1}/${lens.length}: Echo the ${seq.length}-note glow melody!`, "glow-organ")}
      <div class="glow-organ-keys">
        ${pipes.map(p => `<button type="button" class="glow-organ-pipe" data-opipe="${p.id}" style="background:${p.col};">
          <span>🎶</span><span>${p.note}</span>
        </button>`).join("")}
      </div>
      <button type="button" class="chip-btn" data-oreplay="1" style="min-height:44px;font-size:.9rem;">🔊 Replay Organ Tune</button>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-organ", true);

    $("[data-oreplay]", stage)?.addEventListener("click", () => { if (!playing) playEcho(); });
    $$("[data-opipe]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || playing) return;
      const pi = Number(b.dataset.opipe);
      lit = pi; updateLit(); sfxBell(pipes[pi].freq);
      gameTimeout(() => { if (alive){ lit = -1; updateLit(); } }, 200);
      if (pi !== seq[uIdx]){
        xWiggle(b); sfxGentle();
        feedback("Oops, let's listen to the tune again!");
        playEcho();
        return;
      }
      uIdx++;
      if (uIdx >= seq.length){
        playing = true; rIdx++; setDots(rIdx, lens.length);
        const rect = stage.getBoundingClientRect();
        burst(stage, rect.width / 2, rect.height * .45);
        if (rIdx >= lens.length){
          alive = false; sfxGood();
          feedback("Maestro of midnight! Haunted Pipe Organ unlocked!");
          gameTimeout(finish, 820);
          return;
        }
        feedback("Bravo! Next glow melody coming up!");
        gameTimeout(() => { genSeq(); render(false); playEcho(); }, 740);
      }
    }));
  }
  genSeq();
  render(true);
  gameTimeout(playEcho, 300);
  onCleanup(() => { alive = false; });
}

/* ---- GLOW 24: Attic Laser Vault (Friendly Timed Grid Stealth) ---- */
function startGlaser(stage, { finish }){
  const big = level() === "big";
  const shards = big ? [[2, 1], [0, 1], [2, 3]] : [[2, 1], [0, 1]];
  const exit = [0, 3];
  let hero = [3, 0], got = [], phase = 0, alive = true;
  setDots(0, shards.length + 1);

  function isLaserTile(r, c){
    // Middle vault barriers alternate slowly so every star & corner stays safe
    if (phase === 0) return r === 1 && (c === 1 || c === 2);
    return c === 2 && (r === 1 || r === 2);
  }

  function render(isInit = false){
    if (!alive) return;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Laser Vault: Grab ${shards.length} ⭐ Stars (${got.length}/${shards.length}) &amp; reach 💎!`, "glow-laser")}
      <div style="font-weight:800;font-size:.84rem;color:${phase === 0 ? "#a3e635" : "#fde047"};background:rgba(15,23,42,.8);border:1.5px solid rgba(34,211,238,.5);border-radius:999px;padding:4px 12px;">
        ${phase === 0 ? "🟢 Bottom & Sides Open — Middle Row Lasers ON" : "🟢 Top & Bottom Open — Center Column Lasers ON"}
      </div>
      <div class="glow-grid-board" style="grid-template-columns:repeat(4,1fr);">
        ${Array.from({ length: 16 }, (_, idx) => {
          const r = Math.floor(idx / 4), c = idx % 4;
          const isH = hero[0] === r && hero[1] === c;
          const isEx = exit[0] === r && exit[1] === c;
          const shIdx = shards.findIndex(([sr, sc]) => sr === r && sc === c);
          const hasSh = shIdx >= 0 && !got.includes(shIdx);
          const isLas = isLaserTile(r, c);
          return `<button type="button" class="glow-laser-tile ${isLas ? "is-laser-on" : ""} ${isH ? "is-hero" : ""}" data-ltile="${r}-${c}">
            ${isH ? "👻" : hasSh ? "⭐" : isEx ? (got.length >= shards.length ? "💎" : "🔒") : isLas ? "⚡" : ""}
          </button>`;
        }).join("")}
      </div>
      <div style="display:flex;gap:8px;justify-content:center;">
        <button type="button" class="chip-btn" data-lstep="-1,0" style="min-height:48px;">↑</button>
        <button type="button" class="chip-btn" data-lstep="1,0" style="min-height:48px;">↓</button>
        <button type="button" class="chip-btn" data-lstep="0,-1" style="min-height:48px;">←</button>
        <button type="button" class="chip-btn" data-lstep="0,1" style="min-height:48px;">→</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("glow-laser", true);

    const tryMove = (nr, nc) => {
      if (!alive || nr < 0 || nr >= 4 || nc < 0 || nc >= 4) return;
      if (Math.abs(nr - hero[0]) + Math.abs(nc - hero[1]) !== 1) return;
      if (isLaserTile(nr, nc)){
        sfxGentle(); feedback("Zap! Walk around the laser or wait a moment until it blinks off!");
        return;
      }
      hero = [nr, nc]; sfxPop(2);
      const sHit = shards.findIndex(([sr, sc], i) => sr === nr && sc === nc && !got.includes(i));
      if (sHit >= 0){ got.push(sHit); setDots(got.length, shards.length + 1); sfxBell(840); }
      if (nr === exit[0] && nc === exit[1] && got.length >= shards.length){
        alive = false; clearInterval(iv); setDots(shards.length + 1, shards.length + 1);
        const rect = stage.getBoundingClientRect();
        burst(stage, rect.width / 2, rect.height * .4);
        sfxGood(); feedback("Stealth ninja! You grabbed every Star Shard & Midnight Diamond!");
        gameTimeout(finish, 780);
        return;
      }
      render(false);
    };

    $$("[data-ltile]", stage).forEach(b => b.addEventListener("click", () => {
      const [nr, nc] = b.dataset.ltile.split("-").map(Number);
      tryMove(nr, nc);
    }));
    $$("[data-lstep]", stage).forEach(b => b.addEventListener("click", () => {
      const [dr, dc] = b.dataset.lstep.split(",").map(Number);
      tryMove(hero[0] + dr, hero[1] + dc);
    }));
  }

  const iv = setInterval(() => {
    if (!alive) return;
    phase = 1 - phase;
    render(false);
  }, 3400);
  render(true);
  feedback("Tap a tile next to Glowy or the arrows to collect stars and reach the gem!");
  onCleanup(() => { alive = false; clearInterval(iv); });
}

/* ---- GLOW 25: Grand Eclipse Showdown! (4-Wing Boss Finale) ---- */
function startGmansion(stage, { finish }){
  const big = level() === "big";
  let wing = 0, gemsLit = 0, sparks = big ? 5 : 4, mirRot = [0, 0], alive = true;
  setDots(0, 4);

  function render(isInit = false){
    if (!alive) return;
    if (wing === 0){
      const ans = big ? 10 : 7;
      const clue = big ? "6 + 4 = ?" : "3 + 4 = ?";
      const opts = big ? [8, 9, 10, 11] : [5, 6, 7, 8];
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Wing 1/4 — Gate Lock: Solve <strong>${clue}</strong>`, "glow-mansion")}
        <div class="glow-room" style="min-height:130px;display:grid;place-items:center;padding:12px;">
          <div style="font-size:1.95rem;font-weight:900;color:#fde047;">🔐 ${clue}</div>
        </div>
        <div class="xstem-controls">
          ${opts.map(n => `<button type="button" class="chip-btn" data-w1="${n}" style="min-height:56px;min-width:64px;">${n}</button>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("glow-mansion", true);
      $$("[data-w1]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        if (Number(b.dataset.w1) !== ans){ xWiggle(b); sfxGentle(); feedback(`Count them together: ${clue}`); return; }
        wing = 1; setDots(1, 4); sfxBell(840); render(false);
      }));
      return;
    }

    if (wing === 1){
      // Easy 2-state mirror toggle: tap each mirror once to tilt into "\" and bounce E -> S -> E
      const sym = r => r === 1 ? "＼" : "—";
      const ok = mirRot[0] === 1 && mirRot[1] === 1;
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner("Wing 2/4 — Mirror Hall: Tap both mirrors to turn them to <strong>＼</strong>!", "glow-mansion")}
        <div class="glow-grid-board" style="grid-template-columns:repeat(3,1fr);">
          <div class="glow-mirror-cell is-fixed is-lit">🔦→</div>
          <button type="button" class="glow-mirror-cell ${mirRot[0] === 1 ? "is-lit" : ""}" data-w2="0">${sym(mirRot[0])}</button>
          <div class="glow-mirror-cell">🪨</div>
          <div class="glow-mirror-cell"></div>
          <button type="button" class="glow-mirror-cell ${mirRot[1] === 1 ? "is-lit" : ""}" data-w2="1">${sym(mirRot[1])}</button>
          <div class="glow-mirror-cell is-fixed ${ok ? "is-lit" : ""}">💎</div>
        </div>
      </div>`;
      famBindSpeak(stage);
      $$("[data-w2]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        const i = Number(b.dataset.w2);
        mirRot[i] = 1 - mirRot[i]; sfxPop(mirRot[i] + 1);
        if (mirRot[0] === 1 && mirRot[1] === 1){
          wing = 2; setDots(2, 4); sfxBell(900);
          const rect = stage.getBoundingClientRect();
          burst(stage, rect.width / 2, rect.height * .45);
        }
        render(false);
      }));
      return;
    }

    if (wing === 2){
      const gems = [
        { id: 0, label: "1. Cyan", ic: "💎", col: "#22d3ee" },
        { id: 1, label: "2. Lime", ic: "💚", col: "#a3e635" },
        { id: 2, label: "3. Gold", ic: "⭐", col: "#fde047" },
      ];
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner("Wing 3/4 — Eclipse Gems: Tap the 3 neon gems in order 1 → 2 → 3!", "glow-mansion")}
        <div class="xstem-controls">
          ${gems.map(gm => {
            const lit = gemsLit > gm.id;
            return `<button type="button" class="chip-btn" data-w3gem="${gm.id}" ${lit ? "disabled" : ""}
              style="min-height:68px;min-width:104px;background:${lit ? gm.col : "#1e1b4b"};color:${lit ? "#090418" : "#ecfeff"};border:3px solid ${gm.col};">
              ${gm.ic} ${gm.label} ${lit ? "✓" : ""}
            </button>`;
          }).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      $$("[data-w3gem]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive) return;
        const gid = Number(b.dataset.w3gem);
        if (gid !== gemsLit){
          xWiggle(b); sfxGentle();
          feedback(`Tap Gem #${gemsLit + 1} (${gems[gemsLit].label}) next!`);
          return;
        }
        gemsLit++; sfxBell(780 + gemsLit * 75);
        if (gemsLit >= gems.length){
          wing = 3; setDots(3, 4); sfxBell(960);
          const rect = stage.getBoundingClientRect();
          burst(stage, rect.width / 2, rect.height * .45);
        }
        render(false);
      }));
      return;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Wing 4/4 — Crown Sky: Tap all <strong>${sparks}</strong> remaining Eclipse Sparks!`, "glow-mansion")}
      <div class="glow-room" style="min-height:190px;">
        ${Array.from({ length: sparks }, (_, i) => {
          const x = 16 + ((i * 23) % 72), y = 24 + ((i * 31) % 58);
          return `<button type="button" class="glow-spot-btn is-glowing glow-float" data-w4="${i}" style="left:${x}%;top:${y}%;width:58px;height:58px;margin:-29px 0 0 -29px;">✨</button>`;
        }).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    $$("[data-w4]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive) return;
      sparks--; sfxBell(720 + (6 - sparks) * 50);
      const rect = stage.getBoundingClientRect();
      burst(stage, rect.width / 2, rect.height * .45);
      if (sparks <= 0){
        alive = false; setDots(4, 4); sfxGood();
        feedback("SUPREME GLOW LEGEND!! Neon Eclipse Crown unlocked across all 25 levels!");
        gameTimeout(finish, 820);
        return;
      }
      render(false);
    }));
  }
  render(true);
  feedback("Play all 4 friendly Spooky Mansion wings to unlock the Eclipse Crown!");
  onCleanup(() => { alive = false; });
}

/* ============================================================
   CAR LOGOS TAB (10 World Car Brand Logo Quiz Levels)
   ============================================================ */
function carChoiceDeck(ansId, count = 4){
  const others = shuffle(Object.keys(CAR_BRANDS).filter(k => k !== ansId)).slice(0, count - 1);
  return shuffle([ansId, ...others]);
}

function mountCarSpellUI(container, brandId, { onSolved, msg = "" }){
  const br = CAR_BRANDS[brandId];
  const word = br.word;
  const needDecoys = level() === "big" ? 3 : 2;
  const decoys = shuffle("ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").filter(ch => !word.includes(ch))).slice(0, needDecoys);
  const tray = shuffle([...word.split(""), ...decoys]);
  let picked = [], done = false;

  function draw(){
    const typed = picked.map(i => tray[i]);
    container.innerHTML = `<div class="car-logo-card">${carLogoSvg(brandId)}</div>
      <div class="car-slots-row" role="group" aria-label="Brand spelling slots">
        ${word.split("").map((_, i) => `<div class="car-letter-slot ${typed[i] ? "is-filled" : ""}">${typed[i] || ""}</div>`).join("")}
      </div>
      <div class="car-tile-tray">
        ${tray.map((ch, idx) => `<button type="button" class="car-tile-btn" data-cspell="${idx}" ${picked.includes(idx) || done ? "disabled" : ""}>${ch}</button>`).join("")}
      </div>
      <div class="xstem-controls">
        <button type="button" class="chip-btn" data-csundo="1" style="min-height:46px;">⌫ Undo</button>
        <button type="button" class="chip-btn" data-cshint="1" style="min-height:46px;">💡 Hint Letter</button>
      </div>`;
    $$("[data-cspell]", container).forEach(b => b.addEventListener("click", () => {
      if (done || picked.length >= word.length) return;
      const idx = Number(b.dataset.cspell);
      if (picked.includes(idx)) return;
      picked.push(idx); sfxPop(1);
      const guess = picked.map(i => tray[i]).join("");
      if (guess === word){ done = true; draw(); onSolved(); return; }
      if (picked.length >= word.length){
        sfxGentle(); feedback(`${msg || "Almost!"} "${guess}" doesn't match — tap Undo!`);
      }
      draw();
    }));
    $("[data-csundo]", container)?.addEventListener("click", () => {
      if (done || !picked.length) return;
      picked.pop(); sfxPop(0); draw();
    });
    $("[data-cshint]", container)?.addEventListener("click", () => {
      if (done) return;
      while (picked.length && tray[picked[picked.length - 1]] !== word[picked.length - 1]) picked.pop();
      const targetCh = word[picked.length];
      const nextIdx = tray.findIndex((ch, idx) => ch === targetCh && !picked.includes(idx));
      if (nextIdx >= 0){
        picked.push(nextIdx); sfxPop(2);
        if (picked.map(i => tray[i]).join("") === word){ done = true; draw(); onSolved(); return; }
        draw();
      }
    });
  }
  draw();
}

function runCarLogoQuiz(stage, finish, { pool, rounds, clipKey, mode = "classic", titlePrefix = "Car Logo" }){
  const big = level() === "big";
  const choiceCount = big ? 4 : 3;
  const qs = shuffle([...pool]).slice(0, rounds).map(ansId => ({
    ansId,
    opts: carChoiceDeck(ansId, choiceCount),
    dimmed: new Set(),
    wiped: new Set(),
    clueOn: false,
    zoomOut: false,
    fiftyUsed: false,
  }));
  let rIdx = 0, locked = false, alive = true;
  setDots(0, rounds);

  function render(isInit = false){
    if (!alive) return;
    const q = qs[rIdx];
    const br = CAR_BRANDS[q.ansId];
    let topHtml = `<div class="car-logo-card">${carLogoSvg(q.ansId)}</div>`;
    let helpHtml = `<button type="button" class="chip-btn" data-cclue="1" style="min-height:44px;font-size:.92rem;">💡 ${q.clueOn ? br.clue : "Show Hint"}</button>`;
    if (mode === "scratch"){
      const tileTotal = big ? 6 : 4;
      topHtml = `<div class="car-scratch-wrap">
        <div class="car-scratch-bg">${carLogoSvg(q.ansId)}</div>
        <div class="car-scratch-tiles ${tileTotal === 4 ? "is-four" : ""}">${Array.from({ length: tileTotal }, (_, ti) => `<button type="button" class="car-scratch-tile ${q.wiped.has(ti) ? "is-cleared" : ""}" data-cwipe="${ti}" aria-label="Wipe mud tile ${ti + 1}">💨</button>`).join("")}</div>
      </div>`;
      helpHtml = `<button type="button" class="chip-btn" data-cwipeall="1" style="min-height:44px;font-size:.92rem;">✨ Wipe All Mud (${q.wiped.size}/${tileTotal})</button>`;
    } else if (mode === "zoom"){
      topHtml = `<div class="car-zoom-lens">${carLogoSvg(q.ansId, { zoom: !q.zoomOut })}</div>`;
      helpHtml = `<button type="button" class="chip-btn" data-czoomout="1" style="min-height:44px;font-size:.92rem;">🔍 ${q.zoomOut ? "Close-Up Lens" : "Zoom Out"}</button>`;
    } else if (mode === "blitz"){
      helpHtml = `<button type="button" class="chip-btn" data-cfifty="1" ${q.fiftyUsed ? "disabled" : ""} style="min-height:44px;font-size:.92rem;">⚡ 50/50 Lifeline</button>`;
    }

    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`${titlePrefix} ${rIdx + 1}/${rounds}: Which car brand uses this emblem?`, clipKey)}
      ${topHtml}
      <div class="xstem-controls">${helpHtml}</div>
      <div class="car-choice-grid">
        ${q.opts.map(id => {
          const dim = q.dimmed.has(id);
          return `<button type="button" class="car-choice-btn ${dim ? "is-dim" : ""}" data-cbrand="${id}" ${dim ? "disabled" : ""}>${CAR_BRANDS[id].name}</button>`;
        }).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep(clipKey, true);

    $$("[data-cwipe]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      q.wiped.add(Number(b.dataset.cwipe)); sfxPop(1); render(false);
    }));
    $("[data-cwipeall]", stage)?.addEventListener("click", () => {
      if (!alive || locked) return;
      for (let i = 0; i < 6; i++) q.wiped.add(i);
      sfxPop(2); render(false);
    });
    $("[data-cclue]", stage)?.addEventListener("click", () => {
      if (!alive || locked) return;
      q.clueOn = true; sfxPop(2); feedback(`Clue: ${br.clue}`); render(false);
    });
    $("[data-czoomout]", stage)?.addEventListener("click", () => {
      if (!alive || locked) return;
      q.zoomOut = !q.zoomOut; sfxPop(2); render(false);
    });
    $("[data-cfifty]", stage)?.addEventListener("click", () => {
      if (!alive || locked || q.fiftyUsed) return;
      q.fiftyUsed = true;
      const rmCount = big ? 2 : 1;
      shuffle(q.opts.filter(id => id !== q.ansId)).slice(0, rmCount).forEach(id => q.dimmed.add(id));
      sfxPop(3); feedback("50/50 Lifeline removed wrong brands!"); render(false);
    });
    $$("[data-cbrand]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      const id = b.dataset.cbrand;
      if (id !== q.ansId){
        xWiggle(b); sfxGentle();
        feedback(`Not ${CAR_BRANDS[id].name}! Hint: ${br.clue}`);
        return;
      }
      locked = true; b.classList.add("is-right"); sfxBell(860);
      if (mode === "scratch") for (let i = 0; i < 6; i++) q.wiped.add(i);
      if (mode === "zoom") q.zoomOut = true;
      setDots(rIdx + 1, rounds);
      const rect = stage.getBoundingClientRect();
      burst(stage, rect.width / 2, rect.height * .45);
      feedback(`Spot on! That is ${br.name} (${br.flag} ${br.country})!`);
      rIdx++;
      if (rIdx >= rounds){ alive = false; sfxGood(); gameTimeout(finish, 820); return; }
      gameTimeout(() => { locked = false; render(false); }, 780);
    }));
  }
  render(true);
  feedback("Look closely at the car brand badge and pick the right name!");
  onCleanup(() => { alive = false; });
}

/* ---- CAR 1: Emblem Spotlight Quiz ---- */
function startClwarmup(stage, { finish }){
  runCarLogoQuiz(stage, finish, {
    pool: ["audi", "mercedes", "bmw", "toyota", "tesla", "vw"],
    rounds: TUNING.carQuizRounds[level()],
    clipKey: "car-warmup",
    mode: "classic",
    titlePrefix: "Spotlight",
  });
}

/* ---- CAR 2: Garage Badge Match ---- */
function startClmatch(stage, { finish }){
  const pairCount = TUNING.carMatchPairs[level()];
  const rounds = 2;
  const deckAll = shuffle(["ferrari", "lambo", "porsche", "chevy", "honda", "subaru", "bentley", "jaguar"]);
  const roundSets = [deckAll.slice(0, pairCount), deckAll.slice(pairCount, pairCount * 2)];
  let rIdx = 0, pickLogo = null, matched = [], locked = false, alive = true;
  let logos = [], names = [];
  function loadRound(){
    logos = shuffle([...roundSets[rIdx]]);
    names = shuffle([...roundSets[rIdx]]);
    pickLogo = null; matched = [];
  }
  loadRound();
  setDots(0, rounds);

  function render(isInit = false){
    if (!alive) return;
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Match Round ${rIdx + 1}/${rounds}: Tap a Car Logo, then tap its Brand Name!`, "car-match")}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:min(440px,100%);">
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${logos.map(id => {
            const done = matched.includes(id), sel = pickLogo === id;
            return `<button type="button" class="car-emblem-pick ${done ? "is-hit" : ""}" data-mlogo="${id}" ${done ? "disabled" : ""}
              style="min-height:84px;${sel ? "border-color:#facc15;box-shadow:0 0 14px rgba(250,204,21,.6);" : ""}">${carLogoSvg(id)}</button>`;
          }).join("")}
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;justify-content:center;">
          ${names.map(id => {
            const done = matched.includes(id);
            return `<button type="button" class="car-choice-btn ${done ? "is-right" : ""}" data-mname="${id}" ${done ? "disabled" : ""} style="min-height:84px;">${CAR_BRANDS[id].name}</button>`;
          }).join("")}
        </div>
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("car-match", true);

    $$("[data-mlogo]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      pickLogo = b.dataset.mlogo; sfxPop(1); render(false);
    }));
    $$("[data-mname]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked || !pickLogo){ feedback("Tap a car logo badge on the left first!"); return; }
      const target = b.dataset.mname;
      if (target !== pickLogo){
        xWiggle(b); sfxGentle(); feedback("Not that brand — look closely at the selected emblem!");
        return;
      }
      matched.push(target); pickLogo = null; sfxBell(760 + matched.length * 60);
      if (matched.length >= pairCount){
        locked = true; rIdx++; setDots(rIdx, rounds);
        const rect = stage.getBoundingClientRect();
        burst(stage, rect.width / 2, rect.height * .45);
        if (rIdx >= rounds){
          alive = false; sfxGood(); feedback("Garage champion! Every car badge paired!"); gameTimeout(finish, 800); return;
        }
        render(false);
        gameTimeout(() => { locked = false; loadRound(); render(false); }, 720);
        return;
      }
      render(false);
    }));
  }
  render(true);
  feedback("Pair each car emblem on the left with its matching brand card!");
  onCleanup(() => { alive = false; });
}

/* ---- CAR 3: Garage Scratch & Wipe Mud ---- */
function startClscratch(stage, { finish }){
  runCarLogoQuiz(stage, finish, {
    pool: ["subaru", "mitsubishi", "renault", "honda", "vw", "hyundai"],
    rounds: TUNING.carScratchRounds[level()],
    clipKey: "car-scratch",
    mode: "scratch",
    titlePrefix: "Mud Reveal",
  });
}

/* ---- CAR 4: Showroom Fact Spotlight (Country shown as info reward!) ---- */
function startClcountry(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.carCountryRounds[level()];
  const roundIds = shuffle(["ferrari", "toyota", "bmw", "tesla", "hyundai", "jaguar", "suzuki", "renault"]).slice(0, rounds);
  const roundOpts = roundIds.map(id => carChoiceDeck(id, big ? 4 : 3));
  let rIdx = 0, locked = false, factInfo = "", alive = true;
  setDots(0, rounds);

  function render(isInit = false){
    if (!alive) return;
    const id = roundIds[rIdx], br = CAR_BRANDS[id];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Showroom ${rIdx + 1}/${rounds}: Which famous car brand is this?`, "car-country")}
      <div class="car-logo-card">${carLogoSvg(id)}</div>
      ${factInfo ? `<div class="car-info-pill">${factInfo}</div>` : ""}
      <div class="car-choice-grid">
        ${roundOpts[rIdx].map(bId => `<button type="button" class="car-choice-btn ${locked && bId === id ? "is-right" : ""}" data-c4brand="${bId}" ${locked ? "disabled" : ""}>${CAR_BRANDS[bId].name}</button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("car-country", true);

    $$("[data-c4brand]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      if (b.dataset.c4brand !== id){ xWiggle(b); sfxGentle(); feedback(`Try again! ${br.clue}`); return; }
      locked = true;
      factInfo = `🌟 ${br.name} comes from ${br.flag} ${br.country}! (${br.clue})`;
      const done = rIdx + 1;
      setDots(done, rounds); sfxBell(900);
      const rect = stage.getBoundingClientRect();
      burst(stage, rect.width / 2, rect.height * .45);
      feedback(`Yes! ${br.name} is from ${br.flag} ${br.country}!`);
      render(false);
      if (done >= rounds){ alive = false; sfxGood(); gameTimeout(finish, 980); return; }
      gameTimeout(() => { rIdx = done; locked = false; factInfo = ""; render(false); }, 1150);
    }));
  }
  render(true);
  feedback("Tap the matching car brand name to discover its home country!");
  onCleanup(() => { alive = false; });
}

/* ---- CAR 5: Badge Shape Builder ---- */
function startClparts(stage, { finish }){
  const rounds = TUNING.carQuizRounds[level()];
  const ansList = shuffle(["audi", "mitsubishi", "chevy", "mercedes", "bentley", "subaru"]).slice(0, rounds);
  const optLists = ansList.map(id => carChoiceDeck(id, 4));
  let rIdx = 0, locked = false, alive = true;
  setDots(0, rounds);

  function render(isInit = false){
    if (!alive) return;
    const ansId = ansList[rIdx], br = CAR_BRANDS[ansId];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Badge Builder ${rIdx + 1}/${rounds}: Tap the <strong>${br.name}</strong> badge to mount it!`, "car-parts")}
      <div style="background:#0f172a;border:3px dashed ${locked ? "#4ade80" : "#facc15"};border-radius:20px;padding:10px 18px;text-align:center;width:min(320px,88vw);">
        <div style="color:#fde047;font-weight:900;font-size:1.15rem;">${br.name} · Clue: ${br.clue}</div>
      </div>
      <div class="car-choice-grid">
        ${optLists[rIdx].map(id => `<button type="button" class="car-emblem-pick ${locked && id === ansId ? "is-hit" : ""}" data-cpart="${id}">${carLogoSvg(id)}</button>`).join("")}
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("car-parts", true);

    $$("[data-cpart]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      if (b.dataset.cpart !== ansId){ xWiggle(b); sfxGentle(); feedback(`Oops! Look for: ${br.clue}`); return; }
      locked = true; render(false); rIdx++; setDots(rIdx, rounds); sfxBell(900);
      const rect = stage.getBoundingClientRect();
      burst(stage, rect.width / 2, rect.height * .45);
      if (rIdx >= rounds){ alive = false; sfxGood(); feedback(`Custom badge builder pro! Mounted ${br.name} cleanly!`); gameTimeout(finish, 820); return; }
      gameTimeout(() => { locked = false; render(false); }, 780);
    }));
  }
  render(true);
  feedback("Read the brand name and clue, then pick the matching emblem shape!");
  onCleanup(() => { alive = false; });
}

/* ---- CAR 6: Macro Lens Close-Up ---- */
function startClzoom(stage, { finish }){
  runCarLogoQuiz(stage, finish, {
    pool: ["subaru", "ferrari", "bmw", "porsche", "bentley", "lambo", "mitsubishi", "audi"],
    rounds: TUNING.carQuizRounds[level()],
    clipKey: "car-zoom",
    mode: "zoom",
    titlePrefix: "Zoom Lens",
  });
}

/* ---- CAR 7: Chrome Trunk Letter Tiles ---- */
function startClspell(stage, { finish }){
  const big = level() === "big";
  const rounds = TUNING.carSpellRounds[level()];
  const words = shuffle(big ? ["audi", "tesla", "honda", "mazda", "chevy"] : ["audi", "honda", "tesla", "mazda"]).slice(0, rounds);
  let rIdx = 0, alive = true;
  setDots(0, rounds);

  function render(isInit = false){
    if (!alive) return;
    const id = words[rIdx], br = CAR_BRANDS[id];
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Trunk Spelling ${rIdx + 1}/${rounds}: Spell this ${br.word.length}-letter car brand!`, "car-spell")}
      <div class="xstem-wrap" data-spellmount="1"></div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("car-spell", true);
    mountCarSpellUI($("[data-spellmount]", stage), id, {
      onSolved: () => {
        if (!alive) return;
        rIdx++; setDots(rIdx, rounds); sfxBell(920);
        const rect = stage.getBoundingClientRect();
        burst(stage, rect.width / 2, rect.height * .45);
        feedback(`Spelled ${br.word}! Clean badge mastery!`);
        if (rIdx >= rounds){ alive = false; sfxGood(); gameTimeout(finish, 820); return; }
        gameTimeout(() => render(false), 780);
      },
    });
  }
  render(true);
  feedback("Tap the chrome letters to spell the car brand shown above!");
  onCleanup(() => { alive = false; });
}

/* ---- CAR 8: Pit Lane Color Sort ---- */
function startClsort(stage, { finish }){
  const total = TUNING.carSortCount[level()];
  const half = Math.floor(total / 2);
  const deck = shuffle([
    ...shuffle(["ferrari", "lambo", "porsche", "tesla", "chevy", "mitsubishi", "suzuki", "peugeot"]).slice(0, half),
    ...shuffle(["audi", "bmw", "mercedes", "toyota", "honda", "hyundai", "subaru", "renault", "vw", "mazda", "bentley", "jaguar"]).slice(0, total - half),
  ]);
  let idx = 0, locked = false, alive = true;
  setDots(0, total);

  function render(isInit = false){
    if (!alive) return;
    const id = deck[idx], br = CAR_BRANDS[id];
    const isWarm = br.tone === "warm";
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner(`Color Pit ${idx + 1}/${total}: Which pit bay fits this <strong>${br.name}</strong> badge?`, "car-sort")}
      <div class="car-logo-card">${carLogoSvg(id)}</div>
      <div class="xstem-controls">
        <button type="button" class="big-btn primary" data-csort="warm" style="background:#dc2626;box-shadow:0 6px 0 #991b1b;">🔴🟡 RED / GOLD</button>
        <button type="button" class="big-btn primary" data-csort="cool" style="background:#0284c7;box-shadow:0 6px 0 #075985;">🔵⚪ BLUE / SILVER</button>
      </div>
    </div>`;
    famBindSpeak(stage);
    if (isInit) famSayStep("car-sort", true);

    $$("[data-csort]", stage).forEach(b => b.addEventListener("click", () => {
      if (!alive || locked) return;
      const pickWarm = b.dataset.csort === "warm";
      if (pickWarm !== isWarm){
        xWiggle(b); sfxGentle();
        feedback(`Look at the main colors on ${br.name}'s emblem!`);
        return;
      }
      locked = true; idx++; setDots(idx, total); sfxBell(860);
      const rect = stage.getBoundingClientRect();
      burst(stage, rect.width / 2, rect.height * .45);
      if (idx >= total){ alive = false; sfxGood(); feedback(`Pit-lane ace! ${br.name} (${br.flag} ${br.country}) parked!`); gameTimeout(finish, 800); return; }
      gameTimeout(() => { locked = false; render(false); }, 620);
    }));
  }
  render(true);
  feedback("Sort Red/Gold car badges left and Blue/Silver car badges right!");
  onCleanup(() => { alive = false; });
}

/* ---- CAR 9: Pit-Stop 50/50 Logo Blitz ---- */
function startClblitz(stage, { finish }){
  runCarLogoQuiz(stage, finish, {
    pool: ["mercedes", "toyota", "ferrari", "honda", "chevy", "peugeot", "jaguar", "suzuki"],
    rounds: TUNING.carBlitzRounds[level()],
    clipKey: "car-blitz",
    mode: "blitz",
    titlePrefix: "Blitz",
  });
}

/* ---- CAR 10: Grand Prix Badge Boss! ---- */
function startClchamp(stage, { finish }){
  const big = level() === "big";
  const stage1Ans = big ? "bentley" : "chevy";
  const stage1Opts = shuffle([stage1Ans, ...shuffle(Object.keys(CAR_BRANDS).filter(k => k !== stage1Ans && k !== "mazda" && k !== "bentley")).slice(0, big ? 3 : 2)]);
  const stage2Ans = big ? "ferrari" : "audi";
  const stage2Opts = carChoiceDeck(stage2Ans, 4);
  const stage3Ans = big ? "tesla" : "audi";
  let part = 0, locked = false, alive = true;
  setDots(0, 3);

  function render(isInit = false){
    if (!alive) return;
    if (part === 0){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner("Stage 1/3 — Shadow Garage: Guess this dark car logo silhouette!", "car-champ")}
        <div class="car-logo-card car-silhouette">${carLogoSvg(stage1Ans, { silhouette: true })}</div>
        <div class="car-choice-grid">
          ${stage1Opts.map(id => `<button type="button" class="car-choice-btn" data-c10a="${id}">${CAR_BRANDS[id].name}</button>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      if (isInit) famSayStep("car-champ", true);
      $$("[data-c10a]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive || locked) return;
        if (b.dataset.c10a !== stage1Ans){ xWiggle(b); sfxGentle(); feedback(`Shadow hint: ${CAR_BRANDS[stage1Ans].clue}`); return; }
        part = 1; setDots(1, 3); sfxBell(860); render(false);
      }));
      return;
    }
    if (part === 1){
      stage.innerHTML = `<div class="xstem-wrap">
        ${famBanner(`Stage 2/3 — Emblem Pick: Tap the real <strong>${CAR_BRANDS[stage2Ans].name}</strong> logo!`, "car-champ")}
        <div class="car-choice-grid">
          ${stage2Opts.map(id => `<button type="button" class="car-emblem-pick" data-c10b="${id}">${carLogoSvg(id)}</button>`).join("")}
        </div>
      </div>`;
      famBindSpeak(stage);
      $$("[data-c10b]", stage).forEach(b => b.addEventListener("click", () => {
        if (!alive || locked) return;
        if (b.dataset.c10b !== stage2Ans){
          xWiggle(b); sfxGentle();
          feedback(`Hint for ${CAR_BRANDS[stage2Ans].name}: ${CAR_BRANDS[stage2Ans].clue}`);
          return;
        }
        part = 2; setDots(2, 3); sfxBell(920); render(false);
      }));
      return;
    }
    stage.innerHTML = `<div class="xstem-wrap">
      ${famBanner("Stage 3/3 — Victory Trunk: Spell this final championship car brand!", "car-champ")}
      <div class="xstem-wrap" data-c10spell="1"></div>
    </div>`;
    famBindSpeak(stage);
    mountCarSpellUI($("[data-c10spell]", stage), stage3Ans, {
      onSolved: () => {
        if (!alive) return;
        alive = false; setDots(3, 3); sfxGood();
        const rect = stage.getBoundingClientRect();
        burst(stage, rect.width / 2, rect.height * .45);
        feedback("GRAND PRIX CAR LOGO LEGEND!! 🏆🏁");
        gameTimeout(finish, 840);
      },
    });
  }
  render(true);
  feedback("Conquer all 3 Grand Prix logo stages — shadow, emblem pick & trunk spelling!");
  onCleanup(() => { alive = false; });
}

const GAME_STARTERS = {
  hello: startStarter, colors: startStarter, bubblesort: startStarter, shapes: startStarter, matching: startStarter,
  bigsmall: startStarter, patterns: startStarter, rescue: startStarter, moreless: startStarter, sequence: startStarter,
  dive: startDive, count: startCount, silhouette: startSilhouette,
  hide: startHide, feed: startFeed, memory: startMemory,
  wash: startWash, cables: startCables, bubbles: startBubbles, teeth: startTeeth,
  treasure: startTreasure, sizes: startSizes, photo: startPhoto, oddone: startOddOne, catch: startCatch,
  xtree: startXtree, xgift: startXgift, xcookies: startXcookies, xbell: startXbell, xreindeer: startXreindeer,
  xsnowman: startXsnowman, xlights: startXlights, xstocking: startXstocking, xsleigh: startXsleigh, xchimney: startXchimney,
  xrobot: startXrobot, xtrain: startXtrain, xrocket: startXrocket, xgears: startXgears, xbridge: startXbridge,
  xcircuit: startXcircuit, xmagnet: startXmagnet, xradar: startXradar, xdino: startXdino,
  xgupa: startXgupa, xgupb: startXgupb, xgups: startXgups, xterragup: startXterragup, xgupx: startXgupx, xgupz: startXgupz,
  fmorning: startFmorning, fbus: startFbus, fkitchen: startFkitchen, ftree: startFtree, fnamaste: startFnamaste,
  ftidy: startFtidy, fmama: startFmama, frangoli: startFrangoli, fdiwali: startFdiwali, ffeast: startFfeast,
  slegotrain: startSlegotrain, slegofire: startSlegofire, slegobot: startSlegobot, slegobridge: startSlegobridge, slegorocket: startSlegorocket,
  slegotower: startSlegotower, slegocastle: startSlegocastle, slegoheli: startSlegoheli, slegopark: startSlegopark, slegomonster: startSlegomonster,
  speppapuddle: startSpeppapuddle, speppatrain: startSpeppatrain, speppagarden: startSpeppagarden, speppatree: startSpeppatree, speppaboat: startSpeppaboat,
  speppadino: startSpeppadino, speppaice: startSpeppaice, speppacamp: startSpeppacamp, speppafarm: startSpeppafarm, speppaparty: startSpeppaparty,
  scarbuild: startScarbuild, scarfuel: startScarfuel, scarrace: startScarrace, scarwash: startScarwash, scarramp: startScarramp,
  scarpaint: startScarpaint, scarpolice: startScarpolice, scartow: startScartow, scarpizza: startScarpizza, scarmud: startScarmud,
  bexcavator: startBexcavator, bsinkfloat: startBsinkfloat, bdinopark: startBdinopark, bmusicstudio: startBmusicstudio, bphoneplay: startBphoneplay,
  gflashlight: startGflashlight, geyes: startGeyes, gghost: startGghost, gspider: startGspider, gpumpkin: startGpumpkin,
  gpotions: startGpotions, gskelly: startGskelly, gbatfly: startGbatfly, gclock: startGclock, gmanor: startGmanor,
  gmirror: startGmirror, gmaze: startGmaze, gscale: startGscale, gcipher: startGcipher, gpipes: startGpipes,
  gcircuits: startGcircuits, gvault: startGvault, gplanets: startGplanets, ggears: startGgears, gmemory: startGmemory,
  gbridge: startGbridge, gsorting: startGsorting, gorgan: startGorgan, glaser: startGlaser, gmansion: startGmansion,
  clwarmup: startClwarmup, clmatch: startClmatch, clscratch: startClscratch, clcountry: startClcountry, clparts: startClparts,
  clzoom: startClzoom, clspell: startClspell, clsort: startClsort, clblitz: startClblitz, clchamp: startClchamp,
};

/* ============================================================
   WIRING
   ============================================================ */
$("#backBtn").addEventListener("click", () => { sfxBloop(); closeGame(); });
$("#speakBtn").addEventListener("click", () => { if (currentGame) speak(currentGame.say, "inst-" + currentGame.id); sfxPop(1); });
$("#playAgainBtn").addEventListener("click", () => {
  if (!currentGame) return;
  cleanupGame(); stopSpeaking(); $("#winPanel").hidden = true; feedback("");
  setInstruction(currentGame);
  GAME_STARTERS[currentGame.id]($("#gameStage"), { finish: finishGame });
  $("#backBtn").focus({ preventScroll: true });
});
$("#nextBtn").addEventListener("click", () => {
  if (!currentGame) return;
  const list = gamesForTab(currentGame.tab, currentGame.sub);
  const idx = list.findIndex(g => g.id === currentGame.id);
  const next = list[(idx + 1) % list.length];
  cleanupGame(); currentGame = null;
  openGame(next.id, lastCardBtn);
});
$("#missionNextBtn")?.addEventListener("click", () => {
  const next = nextUnplayedGame(state.tab, state.surpriseSub);
  sfxBloop();
  openGame(next.id, $(`#gameGrid .game-card[data-game="${next.id}"]`));
});
$$(".mode-btn").forEach(b => b.addEventListener("click", () => {
  const nextTab = normalizeTab(b.dataset.tab);
  if (state.tab === nextTab) return;
  state.tab = nextTab; state.albumTab = nextTab; save(); renderHub();
  if (nextTab === "xmas"){
    sfxSleigh();
    if (bgMusicWanted && !state.muted) startHolidayMusic({ withHoHo: true });
    toast("Christmas Surprise! 25 holiday, STEM & Gup games!");
  } else if (nextTab === "family"){
    stopHolidayMusic();
    sfxBell(784);
    toast("Namaste! Welcome to Avyan's Family & London Life!");
  } else if (nextTab === "blippi"){
    stopHolidayMusic();
    sfxGood();
    toast("Blippi Fun! Dig, float, brush dinos & make music!");
  } else if (nextTab === "carlogos"){
    stopHolidayMusic();
    sfxBell(920);
    toast("Car Logos! Recognize 10 world car brand badges & collect all stickers!");
  } else if (nextTab === "glow"){
    stopHolidayMusic();
    sfxBell(880);
    toast("Glow House! Explore 25 spooky glow rooms & 7–8yo puzzles!");
  } else if (nextTab === "surprise"){
    stopHolidayMusic();
    sfxGood();
    toast("Surprise World! Play LEGO, Peppa Pig World & Car Garage!");
  } else {
    stopHolidayMusic();
    sfxPop(2);
    toast("Ocean Adventures! Levels 1–25");
  }
}));
$$(".sub-tab").forEach(b => b.addEventListener("click", () => {
  const nextSub = normalizeSub(b.dataset.sub);
  if (state.surpriseSub === nextSub && state.tab === "surprise") return;
  state.tab = "surprise";
  state.surpriseSub = nextSub;
  save(); renderHub(); sfxPop(2);
  const names = { lego: "LEGO Bricks (10 missions)", peppa: "Peppa Pig World (10 missions)", cars: "Car Garage & Race (10 missions)" };
  toast(names[nextSub]);
}));
$("#musicBtn")?.addEventListener("click", () => {
  if (bgMusicPlaying && !state.muted){
    bgMusicWanted = false;
    stopHolidayMusic();
    toast("Holiday song paused");
  } else {
    if (state.muted){ state.muted = false; save(); renderSoundBtn(); }
    bgMusicWanted = true;
    greetedXmas = false;
    startHolidayMusic({ withHoHo: true });
    toast("Jingle Bells! Ha ha ha, ho ho ho!");
  }
});
$("#missionArt")?.addEventListener("click", () => {
  if (state.tab !== "xmas") return;
  sfxSleigh();
  speak("Ha ha ha, ho ho ho! Merry Christmas!", "xmas-hoho");
});
$$(".album-tab").forEach(b => b.addEventListener("click", () => {
  state.albumTab = normalizeTab(b.dataset.album);
  renderHub();
  sfxPop(state.albumTab === "xmas" ? 3 : state.albumTab === "family" ? 2 : state.albumTab === "carlogos" ? 7 : state.albumTab === "glow" ? 6 : state.albumTab === "blippi" ? 5 : state.albumTab === "surprise" ? 4 : 1);
}));
$("#seqBtn")?.addEventListener("click", () => {
  state.sequential = !state.sequential; save(); renderHub();
  const total = gamesForTab(state.tab, state.surpriseSub).length;
  toast(state.sequential ? `Levels unlock in order (1 → ${total})` : `All ${total} levels open to play anytime!`);
  sfxPop(2);
});
$("#soundBtn").addEventListener("click", () => {
  state.muted = !state.muted; save(); renderSoundBtn();
  if (state.muted){ stopSpeaking(); stopHolidayMusic(); }
  toast(state.muted ? "Sound off" : "Sound on");
  if (!state.muted){
    sfxPop(2);
    if (bgMusicWanted && state.tab === "xmas" && !currentGame) startHolidayMusic();
  }
});
$("#stickerCountBtn").addEventListener("click", () => {
  $("#albumSection").scrollIntoView({ behavior: "smooth", block: "start" });
  sfxPop(1);
});
$$(".age-btn").forEach(b => b.addEventListener("click", () => {
  state.level = b.dataset.level; save(); renderHub();
  toast(state.level === "little" ? "Little Explorers (4–5)" : "Big Explorers (6–8)");
  sfxPop(2);
}));

function bindTwoTapReset({ btn, defaultLabel, armedLabel, armToast, onConfirmed }){
  let armed = false;
  const disarm = () => { armed = false; btn.textContent = defaultLabel; };
  btn.addEventListener("click", () => {
    if (!armed){
      armed = true; btn.textContent = armedLabel;
      toast(armToast);
      return;
    }
    disarm();
    state.stickers = []; state.xmas = []; state.family = []; state.surprise = []; state.blippi = []; state.glow = []; state.done = {}; save();
    renderHub(); sfxGentle();
    onConfirmed();
  });
  return disarm;
}

// parent sheet
const sheet = $("#parentSheet"), backdrop = $("#sheetBackdrop");
const disarmSheetReset = bindTwoTapReset({
  btn: $("#resetBtn"),
  defaultLabel: "Reset current profile",
  armedLabel: "Tap again to erase all stickers",
  armToast: "Tap again to erase this profile's stickers.",
  onConfirmed: () => { closeSheet(); toast("Progress reset. Fresh adventure awaits!"); },
});
function openSheet(){
  disarmSheetReset();
  backdrop.hidden = false; sheet.hidden = false; $("#closeSheetBtn").focus();
}
function closeSheet(){
  disarmSheetReset();
  backdrop.hidden = true; sheet.hidden = true; $("#howBtn").focus();
}
$("#howBtn").addEventListener("click", openSheet);
$("#closeSheetBtn").addEventListener("click", closeSheet);
backdrop.addEventListener("click", () => {
  if (buddySheet && !buddySheet.hidden) closeBuddy();
  else if (!profileSheet.hidden) closeProfile();
  else closeSheet();
});

// ask the crew (AI buddy + offline fallback)
const buddySheet = $("#buddySheet");
const buddyState = {
  crewId: "inkling",
  creatureId: "whale",
  loading: false,
  lastText: "",
  lastClipKey: null,
  lastAudioUri: null,
  aiReady: null,
  opener: null,
};

function availableBuddyFriends(){
  const owned = SEA_FRIENDS.filter(f => state.stickers.includes(f.id));
  return owned.length ? owned : SEA_FRIENDS.slice(0, 5);
}

function offlineCrewReply({ mode, crewId, creatureId }){
  const crew = CREW.find(c => c.id === crewId) || CREW[0];
  const friend = friendById(creatureId) || SEA_FRIENDS[0];
  if (mode === "riddle"){
    const distractors = shuffle(SEA_FRIENDS.filter(f => f.id !== friend.id)).slice(0, 2).map(f => f.id);
    const clue = friend.fact.replace(new RegExp(friend.name, "gi"), "this sea friend");
    return {
      ok: true,
      source: "offline",
      mode: "riddle",
      title: `${crew.name}'s Ocean Riddle`,
      text: `Can you guess who? ${clue}`,
      riddle: {
        clue: `Can you guess who? ${clue}`,
        answerId: friend.id,
        choices: shuffle([friend.id, ...distractors]),
        revealText: `Yes! It is ${friend.name}! ${friend.fact}`,
      },
      clipKey: null,
      audioUri: null,
    };
  }
  if (mode === "story"){
    const text = level() === "big"
      ? `${crew.name} spotted ${friend.name} gliding past the Octopod! Together they explored a glowing coral cave and cheered for every sea friend.`
      : `${crew.name} swam with ${friend.name} today! They played in the bubbles and waved hello to you!`;
    return {
      ok: true,
      source: "offline",
      mode: "story",
      title: `${crew.name} & ${friend.name}`,
      text,
      clipKey: null,
      audioUri: null,
    };
  }
  return {
    ok: true,
    source: "offline",
    mode: "fact",
    title: friend.name,
    text: `${friend.name}! ${friend.fact}`,
    clipKey: "friend-" + friend.id,
    audioUri: null,
  };
}

function renderBuddySheet(){
  if (!buddySheet) return;
  const friends = availableBuddyFriends();
  if (!friends.some(f => f.id === buddyState.creatureId)) buddyState.creatureId = friends[0].id;
  const oceanCrew = CREW.filter(c => !c.xmas && !c.family && !c.surprise && !c.blippi && !c.glow && !c.carlogos);
  if (!oceanCrew.some(c => c.id === buddyState.crewId)) buddyState.crewId = "inkling";
  const crew = oceanCrew.find(c => c.id === buddyState.crewId) || oceanCrew[0];
  $("#buddyCrewAvatar").innerHTML = crewArt(crew.id);
  $("#buddyTitle").textContent = `Ask ${crew.name}!`;
  const badge = $("#buddyBadge");
  if (buddyState.aiReady === true){
    badge.textContent = "Ocean AI";
    badge.classList.add("is-ai");
  } else if (buddyState.aiReady === false){
    badge.textContent = "Offline Mode";
    badge.classList.remove("is-ai");
  } else {
    badge.textContent = "Ready";
    badge.classList.remove("is-ai");
  }

  $("#buddyCrewPills").innerHTML = CREW.filter(c => !c.xmas && !c.family && !c.surprise && !c.blippi && !c.glow && !c.carlogos).map(c =>
    `<button type="button" class="buddy-pill ${c.id === buddyState.crewId ? "is-active" : ""}" data-crew="${c.id}">
       ${crewArt(c.id)}<span>${c.name.split(" ").pop()}</span>
     </button>`).join("");
  $$("#buddyCrewPills .buddy-pill").forEach(b => b.addEventListener("click", () => {
    buddyState.crewId = b.dataset.crew;
    activeCrewId = b.dataset.crew;
    sfxPop(1);
    renderBuddySheet();
  }));

  $("#buddyFriendPills").innerHTML = friends.map(f =>
    `<button type="button" class="buddy-pill ${f.id === buddyState.creatureId ? "is-active" : ""}" data-friend="${f.id}">
       ${creature(f.id)}<span>${f.name}</span>
     </button>`).join("");
  $$("#buddyFriendPills .buddy-pill").forEach(b => b.addEventListener("click", () => {
    buddyState.creatureId = b.dataset.friend;
    sfxPop(2);
    renderBuddySheet();
  }));
  requestAnimationFrame(() => {
    $$("#buddySheet .buddy-pill.is-active").forEach(p => p.scrollIntoView?.({ inline: "center", block: "nearest" }));
  });
}

function showBuddyReply(res){
  const card = $("#buddyCard");
  card.hidden = false;
  $("#buddyOutTitle").textContent = res.title;
  $("#buddyOutText").textContent = res.text;
  buddyState.lastText = res.text;
  buddyState.lastClipKey = res.clipKey || null;
  buddyState.lastAudioUri = res.audioUri || null;

  const rWrap = $("#buddyRiddleWrap");
  const rFeedback = $("#buddyRiddleFeedback");
  if (res.mode === "riddle" && res.riddle){
    rWrap.hidden = false;
    rFeedback.textContent = "Tap the matching sea friend!";
    let solved = false;
    $("#buddyRiddleChoices").innerHTML = res.riddle.choices.map(id => {
      const f = friendById(id);
      return `<button type="button" class="choice-btn" data-id="${id}" aria-label="${f ? f.name : id}">${creature(id)}</button>`;
    }).join("");
    $$("#buddyRiddleChoices .choice-btn").forEach(btn => btn.addEventListener("click", () => {
      if (solved) return;
      if (btn.dataset.id === res.riddle.answerId){
        solved = true;
        btn.classList.add("correct");
        sfxGood();
        const r = card.getBoundingClientRect();
        burst(card, r.width / 2, r.height / 2);
        rFeedback.textContent = res.riddle.revealText;
        speak(res.riddle.revealText, "friend-" + res.riddle.answerId);
      } else {
        btn.classList.remove("wrong"); void btn.offsetWidth; btn.classList.add("wrong");
        sfxGentle();
        rFeedback.textContent = "Good try! Listen to the clue again!";
      }
    }));
  } else {
    rWrap.hidden = true;
    $("#buddyRiddleChoices").innerHTML = "";
    rFeedback.textContent = "";
  }
  speak(res.text, res.clipKey, res.audioUri);
}

async function askCrewBuddy(mode){
  if (buddyState.loading) return;
  buddyState.loading = true;
  $$(".buddy-mode-btn", buddySheet).forEach(b => b.disabled = true);
  $("#buddyCard").hidden = false;
  $("#buddyRiddleWrap").hidden = true;
  $("#buddyOutTitle").textContent = "Thinking…";
  $("#buddyOutText").textContent = "Radioing the Octopod…";

  let reply = null;
  if (location.protocol !== "file:"){
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const tid = ctrl ? setTimeout(() => ctrl.abort(), 12000) : null;
    try {
      const resp = await fetch("/api/crew-buddy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl ? ctrl.signal : undefined,
        body: JSON.stringify({
          mode,
          crewId: buddyState.crewId,
          creatureId: buddyState.creatureId,
          level: state.level,
          stickers: state.stickers.slice(0, 5),
          wantAudio: !state.muted,
        }),
      });
      if (resp.ok){
        const data = await resp.json();
        if (data && data.ok){
          buddyState.aiReady = true;
          reply = {
            ...data,
            clipKey: null,
            audioUri: data.audioBase64
              ? `data:${data.audioMimeType || "audio/mpeg"};base64,${data.audioBase64}`
              : null,
          };
        }
      } else if (resp.status === 404 || resp.status === 503){
        buddyState.aiReady = false;
      }
    } catch (e) {
      buddyState.aiReady = false;
    } finally {
      if (tid) clearTimeout(tid);
    }
  } else {
    buddyState.aiReady = false;
  }

  if (!reply){
    buddyState.aiReady = false;
    reply = offlineCrewReply({
      mode,
      crewId: buddyState.crewId,
      creatureId: buddyState.creatureId,
    });
  }

  buddyState.loading = false;
  $$(".buddy-mode-btn", buddySheet).forEach(b => b.disabled = false);
  renderBuddySheet();
  showBuddyReply(reply);
}

function openBuddy(opts = {}){
  if (!buddySheet) return;
  const activeObj = CREW.find(c => c.id === activeCrewId);
  const usableActive = activeObj && !activeObj.xmas && !activeObj.family && !activeObj.surprise && !activeObj.blippi && !activeObj.glow ? activeObj.id : "inkling";
  if (opts.crewId && opts.crewId !== "santa") buddyState.crewId = opts.crewId;
  else buddyState.crewId = usableActive;
  if (opts.creatureId) buddyState.creatureId = opts.creatureId;
  buddyState.opener = opts.opener || null;
  backdrop.hidden = false;
  buddySheet.hidden = false;
  renderBuddySheet();
  $("#buddyCard").hidden = true;
  if (opts.creatureId) askCrewBuddy("fact");
  else $("#closeBuddyBtn").focus({ preventScroll: true });
}
function closeBuddy(){
  if (!buddySheet) return;
  stopSpeaking();
  buddySheet.hidden = true;
  if (sheet.hidden && profileSheet.hidden) backdrop.hidden = true;
  if (buddyState.opener) buddyState.opener.focus({ preventScroll: true });
}

$("#openBuddyBtn")?.addEventListener("click", () => { sfxBloop(); openBuddy({ opener: $("#openBuddyBtn") }); });
$("#crewBuddyBtn")?.addEventListener("click", () => { sfxBloop(); openBuddy({ crewId: activeCrewId, opener: $("#crewBuddyBtn") }); });
$("#closeBuddyBtn")?.addEventListener("click", closeBuddy);
$("#buddySpeakBtn")?.addEventListener("click", () => {
  if (buddyState.lastText) speak(buddyState.lastText, buddyState.lastClipKey, buddyState.lastAudioUri);
});
$$(".buddy-mode-btn").forEach(btn => btn.addEventListener("click", () => {
  sfxPop(1);
  askCrewBuddy(btn.dataset.mode);
}));

// profile sheet (?profile=<name> login, forever link, reset)
const profileSheet = $("#profileSheet");
const disarmProfileReset = bindTwoTapReset({
  btn: $("#resetProfileBtn"),
  defaultLabel: "Reset my stickers",
  armedLabel: "Tap again to erase all my stickers",
  armToast: "Tap reset again to erase this profile's stickers.",
  onConfirmed: () => { renderProfileSheet(); toast("Fresh start! Stickers reset — play again!"); },
});
function renderProfileSheet(){
  const disp = displayName(currentProfile);
  $("#profileSheetName").textContent = disp;
  $("#profileSheetAvatar").textContent = disp.charAt(0) || "E";
  $("#profileSheetCount").textContent = `${state.stickers.length}/${SEA_FRIENDS.length} General · ${(state.xmas || []).length}/${XMAS_KEEPSAKES.length} Christmas · ${(state.family || []).length}/${FAMILY_KEEPSAKES.length} Family · ${(state.surprise || []).length}/${SURPRISE_KEEPSAKES.length} Surprise · ${(state.blippi || []).length}/${BLIPPI_KEEPSAKES.length} Blippi · ${(state.glow || []).length}/${GLOW_KEEPSAKES.length} Glow`;
  $("#profileInput").value = "";
  const list = $("#profileList");
  list.innerHTML = Object.keys(profiles).sort().map(n =>
    `<button type="button" class="profile-pill ${n === currentProfile ? "is-current" : ""}" data-profile="${n}">
       <span class="profile-avatar small" aria-hidden="true">${displayName(n).charAt(0)}</span>${displayName(n)} · ${profiles[n].stickers.length} sticker${profiles[n].stickers.length === 1 ? "" : "s"}
     </button>`).join("") || '<p class="profile-hint">No saved profiles yet.</p>';
  $$(".profile-pill", list).forEach(b => b.addEventListener("click", () => switchProfile(b.dataset.profile)));
  disarmProfileReset();
}
function openProfile(){
  backdrop.hidden = false; profileSheet.hidden = false;
  renderProfileSheet();
  $("#profileInput").focus({ preventScroll: true });
}
function closeProfile(){
  profileSheet.hidden = true;
  if (sheet.hidden) backdrop.hidden = true;
  $("#profileBtn").focus({ preventScroll: true });
}
function switchProfile(name){
  const clean = sanitizeProfileName(name);
  if (!clean){ toast("Type a profile name first!"); $("#profileInput").focus(); return; }
  applyProfile(clean, null);
  try {
    const u = new URL(location.href);
    u.searchParams.set("profile", clean); u.searchParams.delete("s");
    history.replaceState(null, "", u.toString());
  } catch (e) {}
  renderHub(); renderProfileSheet(); sfxPop(2);
  toast(`Now playing as ${displayName(clean)}!`);
}
$("#profileBtn").addEventListener("click", () => { sfxBloop(); openProfile(); });
$("#closeProfileBtn").addEventListener("click", closeProfile);
$("#switchProfileBtn").addEventListener("click", () => switchProfile($("#profileInput").value));
$("#profileInput").addEventListener("keydown", e => { if (e.key === "Enter") switchProfile(e.target.value); });
$("#copyLinkBtn").addEventListener("click", async () => {
  const url = profileShareUrl();
  try {
    await navigator.clipboard.writeText(url);
    toast("Profile link copied! Open it on any device to load your stickers.");
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = url; ta.readOnly = true; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, url.length);
    try { document.execCommand("copy"); toast("Profile link copied! Open it on any device to load your stickers."); }
    catch (e2) { toast(url); }
    ta.remove();
  }
  sfxPop(2);
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape"){
    if (buddySheet && !buddySheet.hidden) closeBuddy();
    else if (!profileSheet.hidden) closeProfile();
    else if (!sheet.hidden) closeSheet();
    else if (currentGame && !$("#gameScreen").hidden) closeGame();
  }
});

// unlock audio + resume after iOS Safari backgrounding/interruption + start Christmas jingle on first tap
document.addEventListener("pointerdown", e => {
  audioCtx();
  if (state.tab === "xmas" && bgMusicWanted && !bgMusicPlaying && !currentGame && !state.muted
      && !e.target?.closest?.("#musicBtn, #soundBtn, .mode-btn")){
    startHolidayMusic();
  }
}, { passive: true });

renderHub();
if (state.tab === "xmas" && bgMusicWanted && !state.muted) startHolidayMusic();

// Cache the game for home-screen and offline use on secure origins.
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => console.warn("Offline setup unavailable:", error));
  });
}
