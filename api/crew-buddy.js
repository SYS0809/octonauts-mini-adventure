import { GoogleGenAI } from "@google/genai";

export const TEXT_MODEL = "gemini-4-hydrogen";
export const TTS_MODEL = "gemini-3.8-flash-lite-tts";

export const CREW_META = {
  barnacles: {
    name: "Captain Barnacles",
    persona: "brave, warm polar bear captain who leads ocean rescues and loves teamwork",
    voice: "Orus",
    style: "warm, steady, encouraging storyteller for young children",
  },
  kwazii: {
    name: "Kwazii",
    persona: "playful pirate cat who loves exciting ocean adventures and treasure",
    voice: "Puck",
    style: "upbeat, playful, adventurous pirate storyteller for kids",
  },
  peso: {
    name: "Peso",
    persona: "kind, gentle penguin medic who cares deeply for every sea creature",
    voice: "Achird",
    style: "gentle, caring, reassuring friend speaking to young children",
  },
  inkling: {
    name: "Professor Inkling",
    persona: "curious, wise octopus scientist who adores sharing amazing sea facts",
    voice: "Charon",
    style: "curious, enthusiastic, gentle teacher for young children",
  },
  tweak: {
    name: "Tweak",
    persona: "clever rabbit engineer who builds and fixes submarines and ocean gadgets",
    voice: "Zephyr",
    style: "bright, energetic, friendly builder talking to kids",
  },
  dashi: {
    name: "Dashi",
    persona: "cheerful dog photographer who takes underwater pictures and spots sea life",
    voice: "Sulafat",
    style: "warm, cheerful, friendly narrator for kids",
  },
};

export const SEA_FRIEND_META = {
  whale: "Blue Whale",
  starfish: "Starfish",
  seahorse: "Seahorse",
  squid: "Irving the Giant Squid",
  octopus: "Octopus",
  jellyfish: "Jellyfish",
  penguin: "Penguin",
  crab: "Crab",
  turtle: "Sea Turtle",
  shark: "Friendly Shark",
  narwhal: "Narwhal",
  clownfish: "Clownfish",
  dolphin: "Dolphin",
  manta: "Manta Ray",
  otter: "Sea Otter",
};

const VALID_MODES = new Set(["fact", "story", "riddle"]);
const ALL_CREATURE_IDS = Object.keys(SEA_FRIEND_META);

export function validatePayload(raw = {}) {
  const mode = VALID_MODES.has(raw.mode) ? raw.mode : "fact";
  const crewId = CREW_META[raw.crewId] ? raw.crewId : "inkling";
  const creatureId = SEA_FRIEND_META[raw.creatureId] ? raw.creatureId : "whale";
  const level = raw.level === "big" ? "big" : "little";
  const stickers = Array.isArray(raw.stickers)
    ? [...new Set(raw.stickers.filter((id) => Boolean(SEA_FRIEND_META[id])))].slice(0, 5)
    : [];
  const wantAudio = raw.wantAudio !== false;
  return { mode, crewId, creatureId, level, stickers, wantAudio };
}

export function buildPrompt({ mode, crewId, creatureId, level, stickers }) {
  const crew = CREW_META[crewId];
  const creatureName = SEA_FRIEND_META[creatureId];
  const ageGuide =
    level === "big"
      ? "Audience is ages 6-8: use lively, curious vocabulary and 2-3 short sentences."
      : "Audience is ages 4-5: use very simple, concrete words and 1-2 short cheerful sentences.";

  const systemInstruction = [
    `You are ${crew.name}, a ${crew.persona}, speaking in a gentle kids ocean game.`,
    ageGuide,
    "Keep everything completely safe, upbeat, and non-scary. No markdown, no emojis, plain spoken sentences only.",
  ].join(" ");

  if (mode === "riddle") {
    return {
      systemInstruction,
      input: `Create a friendly ocean animal riddle whose answer is "${creatureName}" (id: "${creatureId}"). Never mention the animal's name inside the clue. Pick 2 different plausible sea-friend distractor IDs from [${ALL_CREATURE_IDS.join(", ")}].`,
      schema: {
        type: "object",
        properties: {
          clue: { type: "string", description: "1-2 short spoken clue sentences without naming the animal." },
          answerId: { type: "string", enum: ALL_CREATURE_IDS },
          distractors: {
            type: "array",
            items: { type: "string", enum: ALL_CREATURE_IDS },
            minItems: 2,
            maxItems: 3,
          },
          revealText: { type: "string", description: "Celebratory 1-sentence reveal with a fun fact." },
        },
        required: ["clue", "answerId", "distractors", "revealText"],
      },
    };
  }

  if (mode === "story") {
    const friendsList = stickers.length
      ? stickers.map((id) => SEA_FRIEND_META[id]).join(", ")
      : creatureName;
    return {
      systemInstruction,
      input: `Tell a tiny, happy underwater rescue or discovery mini-story starring ${crew.name} and ${creatureName} (you can also include: ${friendsList}). End on a warm, proud note for the young explorer.`,
      schema: {
        type: "object",
        properties: {
          title: { type: "string", description: "Short 3-6 word adventure title." },
          text: { type: "string", description: "2-3 short spoken story sentences." },
        },
        required: ["title", "text"],
      },
    };
  }

  return {
    systemInstruction,
    input: `Share one surprising, kid-friendly real ocean fact about ${creatureName} in ${crew.name}'s voice.`,
    schema: {
      type: "object",
      properties: {
        title: { type: "string", description: "Short 2-5 word heading." },
        text: { type: "string", description: "1-2 short spoken sentences sharing the ocean fact." },
      },
      required: ["title", "text"],
    },
  };
}

export function normalizeRiddle(raw, fallbackAnswerId) {
  const answerId = SEA_FRIEND_META[raw?.answerId] ? raw.answerId : fallbackAnswerId;
  const pool = ALL_CREATURE_IDS.filter((id) => id !== answerId);
  const distractors = [];
  for (const id of raw?.distractors || []) {
    if (SEA_FRIEND_META[id] && id !== answerId && !distractors.includes(id)) {
      distractors.push(id);
    }
    if (distractors.length === 2) break;
  }
  while (distractors.length < 2) {
    const next = pool.find((id) => !distractors.includes(id));
    if (!next) break;
    distractors.push(next);
  }
  const choices = [answerId, ...distractors].sort(() => Math.random() - 0.5);
  return {
    clue: String(raw?.clue || `Who swims in the ocean and loves to explore?`).trim(),
    answerId,
    choices,
    revealText: String(raw?.revealText || `Yes! It is ${SEA_FRIEND_META[answerId]}!`).trim(),
  };
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  let raw = "";
  for await (const chunk of req) raw += chunk;
  return raw ? JSON.parse(raw) : {};
}

export function createCrewBuddyHandler(deps = {}) {
  return async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");
    const apiKey = deps.apiKey ?? process.env.GEMINI_API_KEY;

    if (req.method === "GET") {
      return res.status(200).json({
        ok: true,
        configured: Boolean(apiKey),
        model: TEXT_MODEL,
        ttsModel: TTS_MODEL,
      });
    }

    if (req.method !== "POST") {
      res.setHeader("Allow", "GET, POST");
      return res.status(405).json({ ok: false, error: "Method not allowed" });
    }

    if (!apiKey) {
      return res.status(503).json({
        ok: false,
        configured: false,
        error: "GEMINI_API_KEY is not configured on the server.",
      });
    }

    let body;
    try {
      body = await readBody(req);
    } catch {
      return res.status(400).json({ ok: false, error: "Invalid JSON body" });
    }

    const params = validatePayload(body);
    const crew = CREW_META[params.crewId];
    const prompt = buildPrompt(params);

    const textClient = deps.textClient ?? new GoogleGenAI({ apiKey });
    const ttsClient = deps.ttsClient ?? new GoogleGenAI({ apiKey, httpOptions: { apiVersion: "v1beta" } });

    try {
      const interaction = await textClient.interactions.create({
        model: TEXT_MODEL,
        input: prompt.input,
        system_instruction: prompt.systemInstruction,
        store: false,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: prompt.schema,
        },
      });

      const rawText = String(interaction.output_text || "{}")
        .replace(/^```(?:json)?\s*|\s*```$/g, "")
        .trim();
      const parsed = JSON.parse(rawText);
      let payload;
      let spokenText = "";

      if (params.mode === "riddle") {
        const riddle = normalizeRiddle(parsed, params.creatureId);
        spokenText = riddle.clue;
        payload = {
          ok: true,
          configured: true,
          source: "gemini",
          mode: "riddle",
          crewId: params.crewId,
          title: `${crew.name}'s Ocean Riddle`,
          text: riddle.clue,
          riddle,
        };
      } else {
        const title = String(parsed.title || `${crew.name} says`).trim();
        const text = String(parsed.text || "").trim();
        if (!text) throw new Error("Empty text from model");
        spokenText = text;
        payload = {
          ok: true,
          configured: true,
          source: "gemini",
          mode: params.mode,
          crewId: params.crewId,
          creatureId: params.creatureId,
          title,
          text,
        };
      }

      let audioBase64 = null;
      let audioMimeType = null;
      if (params.wantAudio && spokenText) {
        try {
          const ttsResp = await ttsClient.interactions.create({
            model: TTS_MODEL,
            input: [
              {
                type: "user_input",
                content: [
                  {
                    type: "text",
                    text: spokenText,
                    annotations: [{ type: "speech_metadata", style: crew.style }],
                  },
                ],
              },
            ],
            response_format: { type: "audio" },
            generation_config: {
              speech_config: [{ voice: crew.voice }],
            },
            store: false,
          });
          if (ttsResp.output_audio?.data) {
            audioBase64 = ttsResp.output_audio.data;
            audioMimeType = ttsResp.output_audio.mime_type || "audio/wav";
          }
        } catch {
          // Graceful text-only fallback if TTS fails or hits quota
        }
      }

      return res.status(200).json({
        ...payload,
        audioBase64,
        audioMimeType,
      });
    } catch (err) {
      return res.status(502).json({
        ok: false,
        configured: true,
        error: err?.message || "Gemini request failed",
      });
    }
  };
}

export default createCrewBuddyHandler();
