import { CATALOG_BRANDS } from "./brands";

const ACCEPT = "application/com.reloadly.giftcards-v1+json";

type Token = { token: string; exp: number };
let cached: Token | null = null;

async function token() {
  if (cached && Date.now() < cached.exp) return cached.token;
  const id = process.env.RELOADLY_CLIENT_ID;
  const secret = process.env.RELOADLY_CLIENT_SECRET;
  if (!id || !secret) throw new Error("Reloadly credentials missing");
  const audience =
    process.env.RELOADLY_BASE || "https://giftcards-sandbox.reloadly.com";
  const res = await fetch("https://auth.reloadly.com/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: id,
      client_secret: secret,
      grant_type: "client_credentials",
      audience,
    }),
  });
  if (!res.ok) throw new Error(`Reloadly auth ${res.status}`);
  const data = (await res.json()) as {
    access_token: string;
    expires_in?: number;
  };
  cached = {
    token: data.access_token,
    exp: Date.now() + ((data.expires_in || 86400) - 60) * 1000,
  };
  return cached.token;
}

function base() {
  return (
    process.env.RELOADLY_BASE || "https://giftcards-sandbox.reloadly.com"
  ).replace(/\/$/, "");
}

async function gc(path: string, init?: RequestInit) {
  const t = await token();
  const res = await fetch(`${base()}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${t}`,
      Accept: ACCEPT,
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Reloadly ${res.status}: ${text.slice(0, 240)}`);
  }
  return res.json();
}

export type CatalogProduct = {
  productId: number;
  brand: string;
  min: number;
  max: number;
  fixed: number[];
  redeem: string;
};

let catalogCache: { at: number; products: CatalogProduct[] } | null = null;

function matchBrand(name: string) {
  const n = name.toLowerCase();
  return CATALOG_BRANDS.find((b) => n.includes(b.toLowerCase()));
}

export async function usCatalog(): Promise<CatalogProduct[]> {
  if (catalogCache && Date.now() - catalogCache.at < 30 * 60 * 1000) {
    return catalogCache.products;
  }
  const data = await gc("/countries/US/products");
  const list = Array.isArray(data) ? data : data.content || data.products || [];
  const products: CatalogProduct[] = [];
  for (const p of list) {
    const brand = matchBrand(
      String(p.brand?.brandName || p.productName || p.brandName || ""),
    );
    if (!brand) continue;
    const fixed = Array.isArray(p.fixedRecipientDenominations)
      ? p.fixedRecipientDenominations.map(Number)
      : [];
    products.push({
      productId: Number(p.productId),
      brand,
      min: Number(p.minRecipientDenomination || fixed[0] || 10),
      max: Number(
        p.maxRecipientDenomination || fixed[fixed.length - 1] || 100,
      ),
      fixed,
      redeem: String(p.redeemInstruction?.concise || ""),
    });
  }
  catalogCache = { at: Date.now(), products };
  return products;
}

export async function buyCard(productId: number, amount: number) {
  const order = await gc("/orders", {
    method: "POST",
    body: JSON.stringify({
      productId,
      countryCode: "US",
      quantity: 1,
      unitPrice: amount,
      senderName: process.env.APP_NAME || "Sealed",
    }),
  });
  const transactionId = order.transactionId ?? order.transaction_id;
  const cards = await gc(`/orders/transactions/${transactionId}/cards`);
  const card = Array.isArray(cards) ? cards[0] : cards;
  return {
    transactionId,
    code: String(card.cardNumber ?? card.card_number ?? "SANDBOX-CODE"),
    pin: String(card.pinCode ?? card.pin_code ?? ""),
    redeemUrl: String(card.redemptionUrl ?? ""),
  };
}
