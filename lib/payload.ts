export type GiftPayload = {
  from: string;
  to: string;
  message: string;
  brand: string;
  amount: string;
  redeem: string;
};

export function encodePayload(data: GiftPayload) {
  return Buffer.from(JSON.stringify(data), "utf8").toString("base64url");
}

export function decodePayload(raw: string): GiftPayload | null {
  try {
    const json = Buffer.from(raw, "base64url").toString("utf8");
    const data = JSON.parse(json) as GiftPayload;
    if (!data.brand || !data.to) return null;
    return data;
  } catch {
    return null;
  }
}

export function giftUrl(payload: GiftPayload, shareLink: string) {
  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  return `${base}/g/${encodePayload(payload)}#${shareLink}`;
}
