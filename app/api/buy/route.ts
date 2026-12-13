import { NextResponse } from "next/server";
import { buyCard, usCatalog } from "@/lib/reloadly";
import { createGiftItem } from "@/lib/op";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const productId = Number(body.productId);
    const amount = Number(body.amount);
    if (!productId || !amount) {
      return NextResponse.json({ error: "Need product and amount" }, { status: 400 });
    }
    const catalog = await usCatalog().catch(() => []);
    const product = catalog.find((p) => p.productId === productId);
    const purchased = await buyCard(productId, amount);
    const item = await createGiftItem({
      brand: product?.brand || "Gift",
      amount: String(amount),
      code: purchased.code,
      pin: purchased.pin,
      redeem: product?.redeem || purchased.redeemUrl,
      source: "reloadly",
    });
    return NextResponse.json(item);
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "buy failed" },
      { status: 500 },
    );
  }
}
