import { CATALOG_BRANDS } from "./brands";

const SYSTEM =
  "You are the elf of a last-minute gift app. Dry, warm, a bit sarcastic. Never mention money anxiety. Output JSON only.";

function model() {
  return process.env.XAI_MODEL || "grok-4-1-fast-non-reasoning";
}

async function chat(user: string) {
  const key = process.env.XAI_API_KEY;
  if (!key) throw new Error("XAI_API_KEY is missing");
  const res = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: model(),
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: user },
      ],
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Grok ${res.status}: ${text.slice(0, 200)}`);
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content || "{}";
  return JSON.parse(content);
}

export async function suggestGifts(about: string, budget: number) {
  if (!process.env.XAI_API_KEY) {
    return [
      { brand: "PlayStation", amount: Math.min(budget, 50), reason: "Elf pick. Looks planned." },
      { brand: "Amazon", amount: Math.min(budget, 25), reason: "Nobody questions Amazon." },
      { brand: "Spotify", amount: Math.min(budget, 15), reason: "Small, fast, still a gift." },
    ];
  }
  const json = await chat(
    `Pick 3 gifts. Allowed brands only: ${CATALOG_BRANDS.join(", ")}. Person: ${about}. Budget USD: ${budget}. Return {"picks":[{"brand":"","amount":0,"reason":""}]}. Amounts are whole dollars, at or below budget.`,
  );
  const picks = Array.isArray(json.picks) ? json.picks : [];
  return picks
    .filter((p: { brand?: string }) =>
      CATALOG_BRANDS.includes(p.brand as (typeof CATALOG_BRANDS)[number]),
    )
    .slice(0, 3)
    .map((p: { brand: string; amount: number; reason: string }) => ({
      brand: p.brand,
      amount: Number(p.amount) || budget,
      reason: String(p.reason || "Looks planned."),
    }));
}

export async function writeCard(input: {
  name: string;
  about?: string;
  brand: string;
  amount: string;
  tone: string;
}) {
  if (!process.env.XAI_API_KEY) {
    return `${input.name}, this ${input.brand} $${input.amount} was totally planned.`;
  }
  const json = await chat(
    `Write a 1-2 sentence gift card message. Tone: ${input.tone}. Recipient: ${input.name}. About them: ${input.about || "unknown"}. Gift: ${input.brand} $${input.amount}. Return {"message":""}. Do not mention gift cards, codes, or 1Password.`,
  );
  return String(json.message || `For ${input.name}. Looks planned.`);
}
