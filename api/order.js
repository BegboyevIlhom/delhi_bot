import {
  ADMIN_CHAT_ID,
  esc,
  formatPriceUZS,
  sendMessage,
  verifyInitData,
} from "./_lib/telegram.js";

/** Buyurtma raqami: DS-YYMMDD-XXXX */
function makeOrderNo() {
  const d = new Date();
  const ymd =
    String(d.getUTCFullYear()).slice(2) +
    String(d.getUTCMonth() + 1).padStart(2, "0") +
    String(d.getUTCDate()).padStart(2, "0");
  const rnd = Math.floor(Math.random() * 9000 + 1000);
  return `DS-${ymd}-${rnd}`;
}

function badRequest(res, message) {
  res.status(400).json({ error: message });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Faqat POST" });
  }

  if (!ADMIN_CHAT_ID) {
    console.error("TELEGRAM_ADMIN_CHAT_ID o'rnatilmagan");
    return res.status(500).json({ error: "Server sozlanmagan" });
  }

  const body = typeof req.body === "string" ? safeParse(req.body) : req.body;
  if (!body) return badRequest(res, "So'rov formati noto'g'ri");

  const { items, itemsTotal, deliveryFee, total, customer, initData } = body;

  /* ---- Validatsiya ---- */
  if (!Array.isArray(items) || items.length === 0) {
    return badRequest(res, "Savat bo'sh");
  }
  if (items.length > 100) return badRequest(res, "Juda ko'p mahsulot");
  if (!customer || typeof customer !== "object") {
    return badRequest(res, "Mijoz ma'lumotlari yo'q");
  }

  const name = String(customer.name ?? "").trim().slice(0, 100);
  const phone = String(customer.phone ?? "").trim().slice(0, 40);
  const address = String(customer.address ?? "").trim().slice(0, 300);
  const note = String(customer.note ?? "").trim().slice(0, 500);

  if (name.length < 2) return badRequest(res, "Ismni kiriting");
  if (phone.replace(/\D/g, "").length < 7) {
    return badRequest(res, "Telefon raqamini to'g'ri kiriting");
  }

  /* ---- Telegram initData tekshiruvi ----
     Telegram ichidan kelgan bo'lsa — majburiy tekshiriladi.
     Brauzerdan (demo) kelsa — qabul qilinadi, lekin belgilab qo'yiladi. */
  let tgUser = null;
  let verified = false;
  if (initData) {
    const check = verifyInitData(initData);
    if (!check.ok) {
      console.warn("initData tekshiruvdan o'tmadi:", check.reason);
      return res.status(401).json({ error: "Tekshiruvdan o'tmadi. Mini App'ni qayta oching." });
    }
    verified = true;
    tgUser = check.user;
  }

  /* ---- Xabarni yig'ish ---- */
  const orderNo = makeOrderNo();
  const lines = items.slice(0, 100).map((it) => {
    const n = esc(String(it.name ?? "").slice(0, 120));
    const q = Math.max(1, Math.min(99, Number(it.qty) || 1));
    const p = Number(it.price) || 0;
    return `• ${n} × ${q} — ${formatPriceUZS(p * q)}`;
  });

  const who = tgUser
    ? `<a href="tg://user?id=${tgUser.id}">${esc(
        [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" "),
      )}</a>${tgUser.username ? ` (@${esc(tgUser.username)})` : ""}`
    : "—";

  const text = [
    `🛒 <b>Yangi buyurtma</b> ${esc(orderNo)}`,
    verified ? "" : "⚠️ <i>Telegram tashqarisidan — tekshirilmagan</i>",
    "",
    ...lines,
    "",
    `Mahsulotlar: <b>${formatPriceUZS(Number(itemsTotal) || 0)}</b>`,
    `Yetkazib berish: ${Number(deliveryFee) ? formatPriceUZS(deliveryFee) : "bepul"}`,
    `Jami: <b>${formatPriceUZS(Number(total) || 0)}</b>`,
    "",
    `👤 Ism: ${esc(name)}`,
    `📞 Telefon: ${esc(phone)}`,
    address ? `📍 Manzil: ${esc(address)}` : "",
    note ? `📝 Izoh: ${esc(note)}` : "",
    `💬 Telegram: ${who}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await sendMessage(ADMIN_CHAT_ID, text);
  } catch (e) {
    console.error("Adminga yuborilmadi:", e);
    return res.status(502).json({ error: "Buyurtma yuborilmadi. Telefon orqali bog'laning." });
  }

  /* Mijozga tasdiq — yuborilmasa ham buyurtma qabul qilingan hisoblanadi */
  if (tgUser?.id) {
    try {
      await sendMessage(
        tgUser.id,
        [
          `✅ <b>Buyurtmangiz qabul qilindi</b>`,
          `Raqami: <b>${esc(orderNo)}</b>`,
          "",
          `Jami: <b>${formatPriceUZS(Number(total) || 0)}</b>`,
          "",
          "Operator tez orada siz bilan bog'lanadi.",
        ].join("\n"),
      );
    } catch (e) {
      console.warn("Mijozga tasdiq yuborilmadi:", e.message);
    }
  }

  return res.status(200).json({ ok: true, orderNo });
}

function safeParse(s) {
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}
