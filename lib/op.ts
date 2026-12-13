import sdk, { type Client, type Item } from "@1password/sdk";

let clientPromise: Promise<Client> | null = null;

function vaultId() {
  const id = process.env.OP_VAULT_ID;
  if (!id) throw new Error("OP_VAULT_ID is missing");
  return id;
}

export async function opClient() {
  const token = process.env.OP_SERVICE_ACCOUNT_TOKEN;
  if (!token) throw new Error("OP_SERVICE_ACCOUNT_TOKEN is missing");
  if (!clientPromise) {
    clientPromise = sdk.createClient({
      auth: token,
      integrationName: process.env.APP_NAME || "Sealed",
      integrationVersion: "v0.1.0",
    });
  }
  return clientPromise;
}

export type GiftMeta = {
  itemId: string;
  brand: string;
  amount: string;
  status: "ready" | "sent";
  to?: string;
  title: string;
};

function parseTags(tags: string[]) {
  const status = tags.includes("status:sent") ? "sent" : "ready";
  const toTag = tags.find((t) => t.startsWith("to:"));
  return {
    status: status as "ready" | "sent",
    to: toTag ? toTag.slice(3) : undefined,
  };
}

export async function createGiftItem(input: {
  brand: string;
  amount: string;
  code: string;
  pin?: string;
  redeem?: string;
  source: "reloadly" | "manual";
}) {
  const client = await opClient();
  const item = await client.items.create({
    title: `${input.brand} $${input.amount}`,
    category: sdk.ItemCategory.Rewards,
    vaultId: vaultId(),
    tags: ["sealed", "status:ready"],
    fields: [
      {
        id: "brand",
        title: "brand",
        fieldType: sdk.ItemFieldType.Text,
        value: input.brand,
      },
      {
        id: "amount",
        title: "amount",
        fieldType: sdk.ItemFieldType.Text,
        value: String(input.amount),
      },
      {
        id: "code",
        title: "code",
        fieldType: sdk.ItemFieldType.Concealed,
        value: input.code,
      },
      {
        id: "pin",
        title: "pin",
        fieldType: sdk.ItemFieldType.Concealed,
        value: input.pin || "",
      },
      {
        id: "redeem",
        title: "redeem",
        fieldType: sdk.ItemFieldType.Text,
        value: input.redeem || "",
      },
      {
        id: "source",
        title: "source",
        fieldType: sdk.ItemFieldType.Text,
        value: input.source,
      },
    ],
  });
  return { itemId: item.id, brand: input.brand, amount: String(input.amount) };
}

export async function listGifts(): Promise<GiftMeta[]> {
  const client = await opClient();
  const items = await client.items.list(vaultId());
  return items
    .filter((item) => item.tags.includes("sealed"))
    .map((item) => {
      const { status, to } = parseTags(item.tags);
      const titleParts = item.title.match(/^(.*?)\s+\$(\d+(?:\.\d+)?)$/);
      return {
        itemId: item.id,
        title: item.title,
        brand: titleParts?.[1] || item.title,
        amount: titleParts?.[2] || "",
        status,
        to,
      };
    });
}

function field(item: Item, id: string) {
  return item.fields.find((f) => f.id === id || f.title === id)?.value || "";
}

export async function getGiftMeta(itemId: string) {
  const client = await opClient();
  const item = await client.items.get(vaultId(), itemId);
  return {
    itemId: item.id,
    brand: field(item, "brand") || item.title,
    amount: field(item, "amount"),
    redeem: field(item, "redeem"),
    tags: item.tags,
  };
}

export async function shareGift(itemId: string, email: string, toName?: string) {
  const client = await opClient();
  const vid = vaultId();
  const item = await client.items.get(vid, itemId);
  const policy = await client.items.shares.getAccountPolicy(vid, itemId);
  const recipients = await client.items.shares.validateRecipients(policy, [
    email,
  ]);
  const shareLink = await client.items.shares.create(item, policy, {
    recipients,
    expireAfter: sdk.ItemShareDuration.SevenDays,
    oneTimeOnly: true,
  });

  const nextTags = item.tags
    .filter((t) => t !== "status:ready" && !t.startsWith("to:"))
    .concat(["status:sent", `to:${toName || email}`]);
  await client.items.put({ ...item, tags: nextTags });

  return {
    shareLink,
    brand: field(item, "brand") || item.title,
    amount: field(item, "amount"),
    redeem: field(item, "redeem"),
  };
}
