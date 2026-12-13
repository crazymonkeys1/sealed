import { NextResponse } from "next/server";
import { getGiftMeta, shareGift } from "@/lib/op";
import { giftUrl } from "@/lib/payload";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const itemId = String(body.itemId || "");
    const email = String(body.email || "").trim();
    if (!itemId || !email) {
      return NextResponse.json({ error: "Need item and email" }, { status: 400 });
    }
    const meta = await getGiftMeta(itemId);
    const shared = await shareGift(itemId, email, meta.tags.find((t) => t.startsWith("to:"))?.slice(3));
    const url = giftUrl(
      {
        from: "Sealed",
        to: email,
        message: "A new one-time link.",
        brand: shared.brand,
        amount: shared.amount,
        redeem: shared.redeem,
      },
      shared.shareLink,
    );
    return NextResponse.json({ giftUrl: url });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "relink failed" },
      { status: 500 },
    );
  }
}
