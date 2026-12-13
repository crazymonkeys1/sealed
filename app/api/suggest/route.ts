import { NextResponse } from "next/server";
import { suggestGifts } from "@/lib/grok";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const about = String(body.about || "");
    const budget = Number(body.budget || 50);
    const picks = await suggestGifts(about, budget);
    return NextResponse.json(picks);
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "suggest failed" },
      { status: 500 },
    );
  }
}
