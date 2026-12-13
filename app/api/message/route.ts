import { NextResponse } from "next/server";
import { writeCard } from "@/lib/grok";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = await writeCard({
      name: String(body.name || "them"),
      about: String(body.about || ""),
      brand: String(body.brand || "Gift"),
      amount: String(body.amount || "50"),
      tone: String(body.tone || "warm"),
    });
    return NextResponse.json({ message });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "message failed" },
      { status: 500 },
    );
  }
}
