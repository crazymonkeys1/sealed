# Sealed

Last-minute digital gift cards. Codes live in a 1Password vault. Grok writes the card. The recipient opens a one-time 1Password share.

## Run

```bash
cp .env.example .env.local
# fill OP_SERVICE_ACCOUNT_TOKEN, OP_VAULT_ID, XAI_API_KEY
npm run dev
```

Create a vault named `Gifts`, a service account with Read + Write + Share on that vault, then paste the token and vault ID.

Demo path without Reloadly: Home → I already have a gift card → Wallet → Seal and send → open `/g/...` on a phone.
