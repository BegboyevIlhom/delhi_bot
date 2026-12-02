export interface OrderItem {
  slug: string;
  name: string;
  qty: number;
  price: number;
}

export interface OrderPayload {
  items: OrderItem[];
  itemsTotal: number;
  deliveryFee: number;
  total: number;
  customer: { name: string; phone: string; address: string; note: string };
  /** Telegram initData — serverda HMAC bilan tekshiriladi */
  initData: string;
}

export interface OrderResponse {
  ok: true;
  orderNo: string;
}

/** Buyurtmani serverga yuboradi; server uni Telegram'da adminga jo'natadi */
export async function submitOrder(payload: OrderPayload): Promise<OrderResponse> {
  let res: Response;
  try {
    res = await fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("Internetga ulanib bo'lmadi. Qayta urinib ko'ring.");
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    let msg = "Buyurtma yuborilmadi. Qayta urinib ko'ring.";
    try {
      const j = JSON.parse(text) as { error?: string };
      if (j.error) msg = j.error;
    } catch {
      /* JSON emas — standart xabar qoladi */
    }
    throw new Error(msg);
  }

  return (await res.json()) as OrderResponse;
}
