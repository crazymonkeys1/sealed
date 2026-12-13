import { NextResponse } from "next/server";
import { listGifts } from "@/lib/op";

export const runtime = "nodejs";

export async function GET() {
  try {
    const items = await listGifts();
    return NextResponse.json({
      ready: items.filter((i) => i.status === "ready"),
      sent: items.filter((i) => i.status === "sent"),
    });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "wallet failed", ready: [], sent: [] },
      { status: 500 },
    );
  }
}
