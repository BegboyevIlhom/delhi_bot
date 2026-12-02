import {
  ADMIN_CHAT_ID,
  WEBAPP_URL,
  WEBHOOK_SECRET,
  callTelegram,
  esc,
  sendMessage,
} from "./_lib/telegram.js";

/**
 * Telegram webhook.
 * Webhook'ni o'rnatish:  node scripts/set-webhook.mjs
 */

const HELP = [
  "Buyruqlar:",
  "/start — do'konni ochish",
  "/katalog — Mini App'ni ochish",
  "/aloqa — biz bilan bog'lanish",
].join("\n");

function webAppKeyboard() {
  if (!WEBAPP_URL) return undefined;
  return {
    inline_keyboard: [[{ text: "🛍 Do'konni ochish", web_app: { url: WEBAPP_URL } }]],
  };
}

async function onStart(chatId, firstName) {
  const greeting = firstName ? `Assalomu alaykum, ${esc(firstName)}!` : "Assalomu alaykum!";
  const kb = webAppKeyboard();

  await sendMessage(
    chatId,
    [
      `${greeting}`,
      "",
      "<b>Delhi Shop</b> — Hindistondan asl mahsulotlar.",
      "Kiyim · Kosmetika · Ayurveda · Choy · Tutatqilar",
      "",
      kb
        ? "Katalogni ko'rish va buyurtma berish uchun quyidagi tugmani bosing."
        : "⚠️ Mini App manzili sozlanmagan (WEBAPP_URL).",
    ].join("\n"),
    kb ? { reply_markup: kb } : {},
  );
}

async function onContact(chatId) {
  await sendMessage(
    chatId,
    [
      "<b>Aloqa</b>",
      "",
      "Savollaringiz bo'lsa, shu yerga yozing — operator javob beradi.",
      "Yoki buyurtma uchun do'konni oching.",
    ].join("\n"),
    webAppKeyboard() ? { reply_markup: webAppKeyboard() } : {},
  );
}

/** Mini App sendData() orqali yuborgan ma'lumot (zaxira yo'l) */
async function onWebAppData(chatId, raw) {
  if (!ADMIN_CHAT_ID) return;
  await sendMessage(
    ADMIN_CHAT_ID,
    `📩 <b>Mini App'dan xabar</b>\nChat: <code>${esc(chatId)}</code>\n\n<pre>${esc(
      String(raw).slice(0, 3000),
    )}</pre>`,
  );
  await sendMessage(chatId, "✅ Qabul qilindi. Operator siz bilan bog'lanadi.");
}

/** Oddiy matnni operatorga uzatish */
async function forwardToAdmin(chatId, from, text) {
  if (!ADMIN_CHAT_ID || String(chatId) === String(ADMIN_CHAT_ID)) return;
  const who = `<a href="tg://user?id=${from.id}">${esc(
    [from.first_name, from.last_name].filter(Boolean).join(" "),
  )}</a>${from.username ? ` (@${esc(from.username)})` : ""}`;
  await sendMessage(
    ADMIN_CHAT_ID,
    `💬 <b>Mijozdan xabar</b>\n${who}\nID: <code>${from.id}</code>\n\n${esc(text.slice(0, 2000))}`,
  );
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Faqat POST" });
  }

  /* Soxta so'rovlarni to'sish — setWebhook'dagi secret_token bilan */
  if (WEBHOOK_SECRET) {
    const got = req.headers["x-telegram-bot-api-secret-token"];
    if (got !== WEBHOOK_SECRET) {
      console.warn("Webhook secret mos kelmadi");
      return res.status(401).json({ error: "unauthorized" });
    }
  }

  const update = typeof req.body === "string" ? safeParse(req.body) : req.body;
  if (!update) return res.status(200).json({ ok: true }); // Telegram qayta yubormasin

  try {
    const msg = update.message ?? update.edited_message;

    if (msg?.web_app_data?.data) {
      await onWebAppData(msg.chat.id, msg.web_app_data.data);
    } else if (msg?.text) {
      const chatId = msg.chat.id;
      const text = msg.text.trim();
      const cmd = text.split(/\s+/)[0].replace(/@.*$/, "").toLowerCase();

      if (cmd === "/start") await onStart(chatId, msg.from?.first_name);
      else if (cmd === "/katalog" || cmd === "/shop") await onStart(chatId, null);
      else if (cmd === "/aloqa" || cmd === "/contact") await onContact(chatId);
      else if (cmd === "/help") await sendMessage(chatId, HELP);
      else if (cmd.startsWith("/")) await sendMessage(chatId, HELP);
      else {
        await forwardToAdmin(chatId, msg.from ?? {}, text);
        await sendMessage(chatId, "Xabaringiz qabul qilindi — operator tez orada javob beradi.");
      }
    } else if (update.callback_query) {
      await callTelegram("answerCallbackQuery", {
        callback_query_id: update.callback_query.id,
      });
    }
  } catch (e) {
    // Telegram'ga 200 qaytaramiz, aks holda u update'ni qayta-qayta yuboraveradi
    console.error("Webhook xatosi:", e);
  }

  return res.status(200).json({ ok: true });
}

function safeParse(s) {
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}
