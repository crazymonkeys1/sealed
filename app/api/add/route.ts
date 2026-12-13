import { NextResponse } from "next/server";
import { createGiftItem } from "@/lib/op";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const brand = String(body.brand || "").trim();
    const amount = String(body.amount || "").replace(/[^0-9.]/g, "");
    const code = String(body.code || "").trim();
    const pin = String(body.pin || "").trim();
    if (!brand || !amount || !code) {
      return NextResponse.json({ error: "Need brand, amount, and code" }, { status: 400 });
    }
    const item = await createGiftItem({
      brand,
      amount,
      code,
      pin,
      redeem: String(body.redeem || ""),
      source: "manual",
    });
    return NextResponse.json(item);
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "add failed" },
      { status: 500 },
    );
  }
}
