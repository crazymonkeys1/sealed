import { NextResponse } from "next/server";
import { usCatalog } from "@/lib/reloadly";
import { CATALOG_BRANDS } from "@/lib/brands";

export const runtime = "nodejs";

const FALLBACK = CATALOG_BRANDS.map((brand, i) => ({
  productId: 1000 + i,
  brand,
  min: 10,
  max: 100,
  fixed: [25, 50, 100],
  redeem: "Redeem on the brand’s site with the code.",
}));

export async function GET() {
  try {
    const products = await usCatalog();
    if (!products.length) return NextResponse.json(FALLBACK);
    return NextResponse.json(products);
  } catch {
    return NextResponse.json(FALLBACK);
  }
}
