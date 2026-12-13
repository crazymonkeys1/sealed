export type BrandKey =
  | "PlayStation"
  | "Amazon"
  | "Xbox"
  | "Roblox"
  | "Steam"
  | "Apple"
  | "Spotify";

export const BRAND_COLORS: Record<
  string,
  { bg: string; text: string }
> = {
  PlayStation: { bg: "#2B2BE0", text: "#FFFFFF" },
  Amazon: { bg: "#FF5B2E", text: "#12141A" },
  Xbox: { bg: "#5CE1E6", text: "#12141A" },
  Roblox: { bg: "#E64BD8", text: "#12141A" },
  Steam: { bg: "#B79CFF", text: "#12141A" },
  Apple: { bg: "#FFC93C", text: "#12141A" },
  Spotify: { bg: "#F07CB5", text: "#12141A" },
};

export const CATALOG_BRANDS = [
  "Amazon",
  "Xbox",
  "PlayStation",
  "Roblox",
  "Steam",
  "Apple",
  "Spotify",
] as const;

export function brandStyle(brand: string) {
  return BRAND_COLORS[brand] ?? { bg: "#12141A", text: "#FFFFFF" };
}

export function parseTitle(title: string): { brand: string; amount: string } {
  const match = title.match(/^(.*?)\s+\$(\d+(?:\.\d+)?)$/);
  if (!match) return { brand: title, amount: "" };
  return { brand: match[1], amount: match[2] };
}
