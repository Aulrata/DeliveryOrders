import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchOrder } from "../api/orders";
import type { OrderResponse } from "../types/order";

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const numericId = id ? Number.parseInt(id, 10) : NaN;
  const [order, setOrder] = useState<OrderResponse | null | undefined>(
    undefined,
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!Number.isFinite(numericId) || numericId < 1) {
      setOrder(null);
      setError(null);
      return;
    }
    setOrder(undefined);
    setError(null);
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchOrder(numericId);
        if (!cancelled) {
          setOrder(data);
        }
      } catch (e) {
        if (!cancelled) {
          setOrder(undefined);
          setError(e instanceof Error ? e.message : "Ошибка загрузки.");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [numericId]);

  if (!Number.isFinite(numericId) || numericId < 1) {
    return (
      <section className="panel">
        <p className="error">Некорректный номер заказа в адресе.</p>
        <Link to="/">К списку</Link>
      </section>
    );
  }

  if (error) {
    return (
      <section className="panel">
        <p className="error" role="alert">
          {error}
        </p>
        <Link to="/">К списку</Link>
      </section>
    );
  }

  if (order === undefined) {
    return (
      <section className="panel">
        <p>Загрузка…</p>
      </section>
    );
  }

  if (order === null) {
    return (
      <section className="panel">
        <p>Заказ не найден.</p>
        <Link to="/">К списку</Link>
      </section>
    );
  }

  return (
    <section className="panel">
      <h2>Заказ {order.orderNumber}</h2>
      <p className="muted">Просмотр (только чтение)</p>
      <dl className="read-only">
        <dt>Город отправителя</dt>
        <dd>{order.senderCity}</dd>
        <dt>Адрес отправителя</dt>
        <dd>{order.senderAddress}</dd>
        <dt>Город получателя</dt>
        <dd>{order.recipientCity}</dd>
        <dt>Адрес получателя</dt>
        <dd>{order.recipientAddress}</dd>
        <dt>Вес груза</dt>
        <dd>{order.weight}</dd>
        <dt>Дата забора груза</dt>
        <dd>{order.pickupDate}</dd>
      </dl>
      <Link className="btn" to="/">
        К списку заказов
      </Link>
    </section>
  );
}
