import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchOrders } from "../api/orders";
import type { OrderResponse } from "../types/order";

export default function OrderListPage() {
  const [orders, setOrders] = useState<OrderResponse[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      setOrders(await fetchOrders());
    } catch (e) {
      setOrders(null);
      setError(e instanceof Error ? e.message : "Ошибка загрузки.");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <section className="panel">
      <h2>Список заказов</h2>
      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : orders === null ? (
        <p>Загрузка…</p>
      ) : orders.length === 0 ? (
        <p>Заказов пока нет. Создайте первый на странице «Новый заказ».</p>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Номер</th>
                <th>Откуда</th>
                <th>Куда</th>
                <th>Вес</th>
                <th>Забор</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <Link className="table-link" to={`/orders/${o.id}`}>
                      {o.orderNumber}
                    </Link>
                  </td>
                  <td>
                    {o.senderCity}, {o.senderAddress}
                  </td>
                  <td>
                    {o.recipientCity}, {o.recipientAddress}
                  </td>
                  <td>{o.weight}</td>
                  <td>{o.pickupDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
