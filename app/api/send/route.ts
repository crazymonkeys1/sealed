import { NextResponse } from "next/server";
import { getGiftMeta, shareGift } from "@/lib/op";
import { giftUrl } from "@/lib/payload";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const itemId = String(body.itemId || "");
    const email = String(body.email || "").trim();
    const name = String(body.name || "").trim();
    const message = String(body.message || "").trim();
    const from = String(body.from || "Jordan");
    if (!itemId || !email) {
      return NextResponse.json({ error: "Need item and email" }, { status: 400 });
    }
    const meta = await getGiftMeta(itemId);
    const shared = await shareGift(itemId, email, name || email);
    const url = giftUrl(
      {
        from,
        to: name || email,
        message,
        brand: shared.brand,
        amount: shared.amount,
        redeem: shared.redeem || meta.redeem,
      },
      shared.shareLink,
    );
    return NextResponse.json({ giftUrl: url });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "send failed" },
      { status: 500 },
    );
  }
}
