import crypto from "node:crypto";

export const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";
/** Buyurtmalar tushadigan chat (admin yoki guruh) */
export const ADMIN_CHAT_ID = process.env.TELEGRAM_ADMIN_CHAT_ID || "";
/** Mini App ochiladigan manzil, masalan https://delhishop.uz/miniapp */
export const WEBAPP_URL = process.env.WEBAPP_URL || "";
/** setWebhook'da o'rnatiladigan maxfiy token — soxta so'rovlarni to'sadi */
export const WEBHOOK_SECRET = process.env.TELEGRAM_WEBHOOK_SECRET || "";

const API = (method) => `https://api.telegram.org/bot${BOT_TOKEN}/${method}`;

export async function callTelegram(method, payload) {
  if (!BOT_TOKEN) throw new Error("TELEGRAM_BOT_TOKEN o'rnatilmagan");

  const res = await fetch(API(method), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.ok === false) {
    throw new Error(`Telegram ${method}: ${data.description || res.status}`);
  }
  return data.result;
}

export function sendMessage(chatId, text, extra = {}) {
  return callTelegram("sendMessage", {
    chat_id: chatId,
    text,
    parse_mode: "HTML",
    disable_web_page_preview: true,
    ...extra,
  });
}

/** HTML parse_mode uchun matnni xavfsizlantirish */
export function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Telegram initData'ni HMAC bilan tekshiradi.
 * https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
 * @returns {{ok: true, user: object|null} | {ok: false, reason: string}}
 */
export function verifyInitData(initData, maxAgeSeconds = 86400) {
  if (!BOT_TOKEN) return { ok: false, reason: "token yo'q" };
  if (!initData) return { ok: false, reason: "initData bo'sh" };

  let params;
  try {
    params = new URLSearchParams(initData);
  } catch {
    return { ok: false, reason: "initData formati noto'g'ri" };
  }

  const hash = params.get("hash");
  if (!hash) return { ok: false, reason: "hash yo'q" };
  params.delete("hash");

  const dataCheckString = [...params.entries()]
    .map(([k, v]) => `${k}=${v}`)
    .sort()
    .join("\n");

  const secretKey = crypto
    .createHmac("sha256", "WebAppData")
    .update(BOT_TOKEN)
    .digest();
  const computed = crypto
    .createHmac("sha256", secretKey)
    .update(dataCheckString)
    .digest("hex");

  // Vaqt bo'yicha barqaror taqqoslash
  const a = Buffer.from(computed, "hex");
  const b = Buffer.from(hash, "hex");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { ok: false, reason: "hash mos kelmadi" };
  }

  const authDate = Number(params.get("auth_date") || 0);
  const age = Math.floor(Date.now() / 1000) - authDate;
  if (!authDate || age > maxAgeSeconds) {
    return { ok: false, reason: "initData eskirgan" };
  }

  let user = null;
  try {
    const raw = params.get("user");
    if (raw) user = JSON.parse(raw);
  } catch {
    /* user bo'lmasligi mumkin */
  }

  return { ok: true, user };
}

export function formatPriceUZS(value) {
  return `${Number(value).toLocaleString("ru-RU").replace(/ /g, " ")} so'm`;
}
