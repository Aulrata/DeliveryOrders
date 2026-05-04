import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createOrder } from "../api/orders";

const empty = {
  senderCity: "",
  senderAddress: "",
  recipientCity: "",
  recipientAddress: "",
  weight: "",
  pickupDate: "",
};

export default function OrderCreatePage() {
  const navigate = useNavigate();
  const [values, setValues] = useState(empty);
  const [serverErrors, setServerErrors] = useState<Record<string, string[]>>(
    {},
  );
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setServerErrors({});
    setSubmitError(null);
    setPending(true);
    const weight = Number(values.weight.replace(",", "."));
    const result = await createOrder({
      senderCity: values.senderCity.trim(),
      senderAddress: values.senderAddress.trim(),
      recipientCity: values.recipientCity.trim(),
      recipientAddress: values.recipientAddress.trim(),
      weight: Number.isFinite(weight) ? weight : NaN,
      pickupDate: values.pickupDate,
    });
    setPending(false);

    if (result.ok) {
      navigate(`/orders/${result.order.id}`);
      return;
    }
    if (Object.keys(result.errors).length > 0) {
      setServerErrors(result.errors);
    } else {
      setSubmitError("Не удалось сохранить заказ.");
    }
  }

  function fieldError(name: string): string | undefined {
    const list = serverErrors[name];
    return list?.[0];
  }

  return (
    <section className="panel">
      <h2>Новый заказ</h2>
      <p className="muted">Все поля обязательны.</p>
      <form className="form" onSubmit={(e) => void onSubmit(e)}>
        <label className="field">
          <span>Город отправителя</span>
          <input
            required
            value={values.senderCity}
            onChange={(e) =>
              setValues((v) => ({ ...v, senderCity: e.target.value }))
            }
          />
          {fieldError("senderCity") ? (
            <span className="field-error">{fieldError("senderCity")}</span>
          ) : null}
        </label>
        <label className="field">
          <span>Адрес отправителя</span>
          <input
            required
            value={values.senderAddress}
            onChange={(e) =>
              setValues((v) => ({ ...v, senderAddress: e.target.value }))
            }
          />
          {fieldError("senderAddress") ? (
            <span className="field-error">{fieldError("senderAddress")}</span>
          ) : null}
        </label>
        <label className="field">
          <span>Город получателя</span>
          <input
            required
            value={values.recipientCity}
            onChange={(e) =>
              setValues((v) => ({ ...v, recipientCity: e.target.value }))
            }
          />
          {fieldError("recipientCity") ? (
            <span className="field-error">{fieldError("recipientCity")}</span>
          ) : null}
        </label>
        <label className="field">
          <span>Адрес получателя</span>
          <input
            required
            value={values.recipientAddress}
            onChange={(e) =>
              setValues((v) => ({ ...v, recipientAddress: e.target.value }))
            }
          />
          {fieldError("recipientAddress") ? (
            <span className="field-error">
              {fieldError("recipientAddress")}
            </span>
          ) : null}
        </label>
        <label className="field">
          <span>Вес груза (кг)</span>
          <input
            required
            type="number"
            inputMode="decimal"
            step="any"
            min="0"
            value={values.weight}
            onChange={(e) =>
              setValues((v) => ({ ...v, weight: e.target.value }))
            }
          />
          {fieldError("weight") ? (
            <span className="field-error">{fieldError("weight")}</span>
          ) : null}
        </label>
        <label className="field">
          <span>Дата забора груза</span>
          <input
            required
            type="date"
            value={values.pickupDate}
            onChange={(e) =>
              setValues((v) => ({ ...v, pickupDate: e.target.value }))
            }
          />
        </label>
        {submitError ? (
          <p className="error" role="alert">
            {submitError}
          </p>
        ) : null}
        <button className="btn primary" type="submit" disabled={pending}>
          {pending ? "Сохранение…" : "Создать заказ"}
        </button>
      </form>
    </section>
  );
}
