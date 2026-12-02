/**
 * Telegram webhook'ni o'rnatadi va bot buyruqlar menyusini sozlaydi.
 *
 * Ishlatish:
 *   TELEGRAM_BOT_TOKEN=... \
 *   PUBLIC_URL=https://delhishop.uz \
 *   TELEGRAM_WEBHOOK_SECRET=... \
 *   node scripts/set-webhook.mjs
 *
 * O'chirish uchun:  node scripts/set-webhook.mjs --delete
 */
const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const PUBLIC_URL = (process.env.PUBLIC_URL || "").replace(/\/$/, "");
const SECRET = process.env.TELEGRAM_WEBHOOK_SECRET || "";

if (!TOKEN) {
  console.error("❌ TELEGRAM_BOT_TOKEN kerak");
  process.exit(1);
}

const api = (m) => `https://api.telegram.org/bot${TOKEN}/${m}`;

async function call(method, payload) {
  const res = await fetch(api(method), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload ?? {}),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(`${method}: ${data.description}`);
  return data.result;
}

if (process.argv.includes("--delete")) {
  await call("deleteWebhook", { drop_pending_updates: true });
  console.log("✅ Webhook o'chirildi");
  process.exit(0);
}

if (!PUBLIC_URL) {
  console.error("❌ PUBLIC_URL kerak (masalan https://delhishop.uz)");
  process.exit(1);
}

const url = `${PUBLIC_URL}/api/telegram`;

await call("setWebhook", {
  url,
  secret_token: SECRET || undefined,
  allowed_updates: ["message", "edited_message", "callback_query"],
  drop_pending_updates: true,
});
console.log(`✅ Webhook o'rnatildi: ${url}`);
if (!SECRET) console.warn("⚠️  TELEGRAM_WEBHOOK_SECRET berilmadi — webhook himoyasiz");

await call("setMyCommands", {
  commands: [
    { command: "start", description: "Do'konni ochish" },
    { command: "katalog", description: "Mahsulotlar katalogi" },
    { command: "aloqa", description: "Biz bilan bog'lanish" },
  ],
});
console.log("✅ Buyruqlar menyusi sozlandi");

// Chap pastdagi doimiy "Menu" tugmasi — Mini App'ni ochadi
await call("setChatMenuButton", {
  menu_button: {
    type: "web_app",
    text: "Do'kon",
    web_app: { url: `${PUBLIC_URL}/miniapp` },
  },
});
console.log(`✅ Menu tugmasi Mini App'ga ulandi: ${PUBLIC_URL}/miniapp`);

const info = await call("getWebhookInfo");
console.log("\nWebhook holati:", JSON.stringify(info, null, 2));
