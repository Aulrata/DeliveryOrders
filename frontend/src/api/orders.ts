import type { CreateOrderPayload, OrderResponse } from "../types/order";

async function readJson(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) {
    return null;
  }
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return { raw: text };
  }
}

export async function fetchOrders(): Promise<OrderResponse[]> {
  const res = await fetch("/api/orders");
  if (!res.ok) {
    throw new Error(`Не удалось загрузить заказы (HTTP ${res.status}).`);
  }
  return res.json() as Promise<OrderResponse[]>;
}

export async function fetchOrder(id: number): Promise<OrderResponse | null> {
  const res = await fetch(`/api/orders/${id}`);
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`Не удалось загрузить заказ (HTTP ${res.status}).`);
  }
  return res.json() as Promise<OrderResponse>;
}

export type CreateOrderResult =
  | { ok: true; order: OrderResponse }
  | { ok: false; errors: Record<string, string[]> };

export async function createOrder(
  payload: CreateOrderPayload,
): Promise<CreateOrderResult> {
  const res = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (res.status === 201) {
    const order = (await readJson(res)) as OrderResponse;
    return { ok: true, order };
  }

  if (res.status === 400) {
    const body = (await readJson(res)) as {
      errors?: Record<string, string[]>;
    };
    return { ok: false, errors: body.errors ?? {} };
  }

  const body = await readJson(res);
  const message =
    typeof body === "object" && body !== null && "title" in body
      ? String((body as { title?: string }).title)
      : `HTTP ${res.status}`;
  return { ok: false, errors: { _: [message] } };
}
