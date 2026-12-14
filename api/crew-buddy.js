export const TEXT_MODEL = "openai/gpt-oss-20b";
export const MODEL_CANDIDATES = [
  "openai/gpt-oss-20b",
  "meta-llama/llama-4-scout-17b-16e-instruct",
  "llama-3.3-70b-versatile",
  "openai/gpt-oss-120b",
  "llama-3.1-8b-instant",
];
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODELS_URL = "https://api.groq.com/openai/v1/models";

export const CREW_META = {
  barnacles: {
    name: "Captain Barnacles",
    persona: "brave, warm polar bear captain who leads ocean rescues and loves teamwork",
  },
  kwazii: {
    name: "Kwazii",
    persona: "playful pirate cat who loves exciting ocean adventures and treasure",
  },
  peso: {
    name: "Peso",
    persona: "kind, gentle penguin medic who cares deeply for every sea creature",
  },
  inkling: {
    name: "Professor Inkling",
    persona: "curious, wise octopus scientist who adores sharing amazing sea facts",
  },
  tweak: {
    name: "Tweak",
    persona: "clever rabbit engineer who builds and fixes submarines and ocean gadgets",
  },
  dashi: {
    name: "Dashi",
    persona: "cheerful dog photographer who takes underwater pictures and spots sea life",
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
  seal: "Harbor Seal",
  beluga: "Beluga Whale",
  orca: "Orca Whale",
  puffer: "Pufferfish",
  lobster: "Spiny Lobster",
  walrus: "Arctic Walrus",
  angelfish: "Rainbow Angelfish",
  stingray: "Spotted Ray",
  manatee: "Gentle Manatee",
  hermit: "Hermit Crab",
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
  return { mode, crewId, creatureId, level, stickers };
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
    "Always reply with a valid JSON object.",
  ].join(" ");

  if (mode === "riddle") {
    return {
      systemInstruction,
      input: [
        `Create a friendly ocean animal riddle whose answer is "${creatureName}" (id: "${creatureId}").`,
        "Never mention the animal's name inside the clue.",
        `Pick 2 different sea-friend distractor IDs from [${ALL_CREATURE_IDS.join(", ")}].`,
        'Return JSON with keys: {"clue": string, "answerId": string, "distractors": [string, string], "revealText": string}.',
      ].join(" "),
    };
  }

  if (mode === "story") {
    const friendsList = stickers.length
      ? stickers.map((id) => SEA_FRIEND_META[id]).join(", ")
      : creatureName;
    return {
      systemInstruction,
      input: [
        `Tell a tiny, happy underwater rescue or discovery mini-story starring ${crew.name} and ${creatureName} (you can also include: ${friendsList}).`,
        "End on a warm, proud note for the young explorer.",
        'Return JSON with keys: {"title": string, "text": string}.',
      ].join(" "),
    };
  }

  return {
    systemInstruction,
    input: [
      `Share one surprising, kid-friendly real ocean fact about ${creatureName} in ${crew.name}'s voice.`,
      'Return JSON with keys: {"title": string, "text": string}.',
    ].join(" "),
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
    clue: String(raw?.clue || "Who swims in the ocean and loves to explore?").trim(),
    answerId,
    choices,
    revealText: String(raw?.revealText || `Yes! It is ${SEA_FRIEND_META[answerId]}!`).trim(),
  };
}

export function parseJsonContent(rawText) {
  if (rawText && typeof rawText === "object") return rawText;
  const cleaned = String(rawText || "{}")
    .replace(/^```(?:json)?\s*|\s*```$/g, "")
    .trim();
  return JSON.parse(cleaned);
}

async function callGroq(fetchFn, apiKey, model, prompt) {
  const payload = {
    model,
    messages: [
      { role: "system", content: prompt.systemInstruction },
      { role: "user", content: prompt.input },
    ],
    response_format: { type: "json_object" },
    temperature: 0.7,
    max_completion_tokens: 1024,
  };
  if (model.includes("gpt-oss") || model.includes("qwen")) {
    payload.reasoning_effort = "low";
  }
  const resp = await fetchFn(GROQ_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const json = await resp.json().catch(() => null);
  return { ok: resp.ok, status: resp.status, json };
}

async function discoverGroqModels(fetchFn, apiKey) {
  try {
    const resp = await fetchFn(GROQ_MODELS_URL, {
      method: "GET",
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    if (!resp.ok) return [];
    const data = await resp.json().catch(() => null);
    const ids = (data?.data || [])
      .map((m) => m?.id)
      .filter(
        (id) =>
          typeof id === "string" &&
          !/whisper|guard|tts|orpheus|safeguard/i.test(id)
      );
    return ids;
  } catch {
    return [];
  }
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
    const apiKey = deps.apiKey ?? process.env.GROQ_API_KEY;
    const configured = Boolean(apiKey);
    const fetchFn = deps.fetch ?? globalThis.fetch;

    if (req.method === "GET") {
      return res.status(200).json({
        ok: true,
        configured,
        provider: "groq",
        model: TEXT_MODEL,
      });
    }

    if (req.method !== "POST") {
      res.setHeader("Allow", "GET, POST");
      return res.status(405).json({ ok: false, error: "Method not allowed" });
    }

    if (!configured) {
      return res.status(503).json({
        ok: false,
        configured: false,
        error: "GROQ_API_KEY is not configured on the server.",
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

    try {
      const tried = new Set();
      let modelUsed = TEXT_MODEL;
      let resObj = null;

      for (const candidate of MODEL_CANDIDATES) {
        tried.add(candidate);
        modelUsed = candidate;
        resObj = await callGroq(fetchFn, apiKey, candidate, prompt);
        if (resObj.ok) break;
        if (![400, 404, 429].includes(resObj.status)) break;
      }

      if (!resObj?.ok && [400, 404, 429].includes(resObj?.status)) {
        const discovered = await discoverGroqModels(fetchFn, apiKey);
        for (const id of discovered) {
          if (tried.has(id)) continue;
          tried.add(id);
          modelUsed = id;
          resObj = await callGroq(fetchFn, apiKey, id, prompt);
          if (resObj.ok) break;
          if (![400, 404, 429].includes(resObj.status)) break;
        }
      }

      if (!resObj?.ok) {
        const msg = resObj?.json?.error?.message || `Groq API error (${resObj?.status})`;
        throw new Error(msg);
      }

      const content = resObj.json?.choices?.[0]?.message?.content;
      const parsed = parseJsonContent(content);

      if (params.mode === "riddle") {
        const riddle = normalizeRiddle(parsed, params.creatureId);
        return res.status(200).json({
          ok: true,
          configured: true,
          source: "groq",
          model: modelUsed,
          mode: "riddle",
          crewId: params.crewId,
          title: `${crew.name}'s Ocean Riddle`,
          text: riddle.clue,
          riddle,
          audioBase64: null,
          audioMimeType: null,
        });
      }

      const title = String(parsed.title || `${crew.name} says`).trim();
      const text = String(parsed.text || "").trim();
      if (!text) throw new Error("Empty text from model");

      return res.status(200).json({
        ok: true,
        configured: true,
        source: "groq",
        model: modelUsed,
        mode: params.mode,
        crewId: params.crewId,
        creatureId: params.creatureId,
        title,
        text,
        audioBase64: null,
        audioMimeType: null,
      });
    } catch (err) {
      return res.status(502).json({
        ok: false,
        configured: true,
        error: err?.message || "Groq request failed",
      });
    }
  };
}

export default createCrewBuddyHandler();
