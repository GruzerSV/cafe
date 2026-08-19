import { useEffect, useState } from "react";
import { COURIER_PRICE, FREE_DELIVERY_FROM, formatPrice } from "../data/products";
import type { CartEntry } from "./CartDrawer";
import { IconArrowRight, IconClose, IconSpinner, IconTruck } from "./icons";

type Step = "form" | "review" | "done";
type Delivery = "pickup" | "courier";
type Payment = "card" | "sbp" | "cash";

interface CheckoutModalProps {
  open: boolean;
  entries: CartEntry[];
  subtotal: number;
  onClose: () => void;
  onDone: () => void; // clears cart + closes
}

const PAYMENTS: { id: Payment; label: string; hint: string }[] = [
  { id: "card", label: "Карта онлайн", hint: "Visa · Mastercard · МИР" },
  { id: "sbp", label: "СБП", hint: "по QR-коду из приложения банка" },
  { id: "cash", label: "При получении", hint: "наличные или карта курьеру" },
];

function plural(n: number): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return "позиция";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "позиции";
  return "позиций";
}

const inputCls =
  "w-full rounded-md border border-bean-600 bg-bean-900 px-4 py-3 text-sm text-cream-100 placeholder:text-cream-600 transition-all duration-300 focus:border-honey-500 focus:outline-none focus:ring-2 focus:ring-honey-500/20";

export default function CheckoutModal({ open, entries, subtotal, onClose, onDone }: CheckoutModalProps) {
  const [step, setStep] = useState<Step>("form");
  const [processing, setProcessing] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [delivery, setDelivery] = useState<Delivery>("courier");
  const [payment, setPayment] = useState<Payment>("card");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderNum, setOrderNum] = useState("");
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (open) {
      setStep("form");
      setProcessing(false);
      setErrors({});
      setShown(false);
      const raf = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(raf);
    }
  }, [open]);

  if (!open) return null;

  const deliveryCost = delivery === "pickup" || subtotal >= FREE_DELIVERY_FROM ? 0 : COURIER_PRICE;
  const total = subtotal + deliveryCost;

  const validate = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = "Укажите имя";
    if (phone.replace(/\D/g, "").length < 10) e.phone = "Телефон в формате +7 900 000-00-00";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) e.email = "Похоже, в адресе опечатка";
    if (delivery === "courier" && address.trim().length < 5) e.address = "Куда везти кофе?";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submitOrder = () => {
    setProcessing(true);
    window.setTimeout(() => {
      setProcessing(false);
      setOrderNum(`ЭМ-${Math.floor(1000 + Math.random() * 9000)}`);
      setStep("done");
    }, 1700);
  };

  const field = (
    label: string,
    key: string,
    value: string,
    onChange: (v: string) => void,
    placeholder: string,
    type = "text"
  ) => (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-cream-500">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${inputCls} ${errors[key] ? "border-brick-500 focus:border-brick-400 focus:ring-brick-500/20" : ""}`}
      />
      {errors[key] && <span className="mt-1.5 block text-xs text-brick-400">{errors[key]}</span>}
    </label>
  );

  return (
    <div
      className={`fixed inset-0 z-[70] flex items-end justify-center transition-opacity duration-300 sm:items-center sm:p-6 ${
        shown ? "opacity-100" : "opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Оформление заказа"
    >
      <div className="absolute inset-0 bg-bean-950/88 backdrop-blur-sm" onClick={processing ? undefined : onClose} />

      <div
        className={`relative flex max-h-[94vh] w-full max-w-lg flex-col overflow-hidden rounded-t-xl border border-bean-600 bg-bean-850 shadow-[0_40px_120px_rgba(0,0,0,0.65)] transition-all duration-500 sm:rounded-lg ${
          shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        {/* header */}
        <div className="flex items-center justify-between border-b border-bean-700 px-6 py-4">
          <div>
            <h2 className="font-display text-base font-bold text-cream-100">Оформление заказа</h2>
            {step !== "done" && (
              <p className="mt-0.5 text-xs text-cream-500">
                Шаг {step === "form" ? "1" : "2"} из 2 · {entries.length}{" "}
                {plural(entries.length)}
              </p>
            )}
          </div>
          {step !== "done" && !processing && (
            <button
              onClick={onClose}
              aria-label="Закрыть"
              className="grid size-10 place-items-center rounded-md border border-bean-600 text-cream-300 transition-all duration-300 hover:rotate-90 hover:border-honey-500 hover:text-honey-400"
            >
              <IconClose width={17} height={17} />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {/* ---------- STEP 1: form ---------- */}
          {step === "form" && (
            <div className="space-y-5">
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream-500">
                  Доставка
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      ["courier", "Курьером", deliveryCost === 0 ? "бесплатно" : formatPrice(COURIER_PRICE)],
                      ["pickup", "Самовывоз", "бесплатно · цех на Кожевнической"],
                    ] as [Delivery, string, string][]
                  ).map(([id, label, hint]) => (
                    <button
                      key={id}
                      onClick={() => setDelivery(id)}
                      className={`rounded-md border px-4 py-3 text-left transition-all duration-300 ${
                        delivery === id
                          ? "border-honey-500 bg-honey-500/12"
                          : "border-bean-600 hover:border-cream-500"
                      }`}
                    >
                      <span className={`block text-sm font-semibold ${delivery === id ? "text-honey-300" : "text-cream-200"}`}>
                        {label}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-cream-500">{hint}</span>
                    </button>
                  ))}
                </div>
                {delivery === "courier" && subtotal < FREE_DELIVERY_FROM && (
                  <p className="mt-2 flex items-center gap-2 text-[11px] text-cream-500">
                    <IconTruck width={14} height={14} className="text-honey-500" />
                    Бесплатно при заказе от {formatPrice(FREE_DELIVERY_FROM)}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {field("Имя", "name", name, setName, "Анна")}
                {field("Телефон", "phone", phone, setPhone, "+7 900 000-00-00", "tel")}
              </div>
              {field("Email", "email", email, setEmail, "anna@example.ru", "email")}
              {delivery === "courier" &&
                field("Адрес доставки", "address", address, setAddress, "Город, улица, дом, квартира")}

              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream-500">
                  Оплата
                </p>
                <div className="space-y-2">
                  {PAYMENTS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPayment(p.id)}
                      className={`flex w-full items-center justify-between rounded-md border px-4 py-3 text-left transition-all duration-300 ${
                        payment === p.id
                          ? "border-honey-500 bg-honey-500/12"
                          : "border-bean-600 hover:border-cream-500"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`grid size-4.5 place-items-center rounded-full border-2 ${
                            payment === p.id ? "border-honey-500" : "border-bean-500"
                          }`}
                        >
                          {payment === p.id && <span className="size-2 rounded-full bg-honey-500" />}
                        </span>
                        <span className={`text-sm font-semibold ${payment === p.id ? "text-honey-300" : "text-cream-200"}`}>
                          {p.label}
                        </span>
                      </span>
                      <span className="text-[11px] text-cream-500">{p.hint}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ---------- STEP 2: review ---------- */}
          {step === "review" && (
            <div className="space-y-5">
              <ul className="divide-y divide-bean-700 rounded-md border border-bean-700 bg-bean-900/50">
                {entries.map((e) => (
                  <li key={e.key} className="flex items-center gap-3.5 px-4 py-3">
                    <img src={e.product.image} alt="" className="size-12 rounded-md border border-bean-700 object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-cream-100">{e.product.name}</p>
                      <p className="text-xs text-cream-500">
                        {e.option} × {e.qty}
                      </p>
                    </div>
                    <span className="font-display text-sm text-honey-400">
                      {formatPrice(e.product.price * e.qty)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2 rounded-md border border-bean-700 bg-bean-900/50 px-4 py-3.5 text-sm">
                <p className="flex justify-between text-cream-400">
                  <span>Получатель</span>
                  <span className="text-cream-200">{name.trim()}</span>
                </p>
                <p className="flex justify-between gap-4 text-cream-400">
                  <span className="shrink-0">Доставка</span>
                  <span className="text-right text-cream-200">
                    {delivery === "pickup"
                      ? "Самовывоз · Кожевническая, 7"
                      : address.trim()}
                  </span>
                </p>
                <p className="flex justify-between text-cream-400">
                  <span>Оплата</span>
                  <span className="text-cream-200">{PAYMENTS.find((p) => p.id === payment)?.label}</span>
                </p>
                <p className="flex justify-between border-t border-bean-700 pt-2 text-cream-400">
                  <span>Кофе</span>
                  <span className="text-cream-200">{formatPrice(subtotal)}</span>
                </p>
                <p className="flex justify-between text-cream-400">
                  <span>Доставка</span>
                  <span className={deliveryCost === 0 ? "font-medium text-olive-400" : "text-cream-200"}>
                    {deliveryCost === 0 ? "бесплатно" : formatPrice(deliveryCost)}
                  </span>
                </p>
                <p className="flex justify-between pt-1 font-display text-base font-bold text-cream-100">
                  <span>Итого</span>
                  <span className="text-honey-400">{formatPrice(total)}</span>
                </p>
              </div>
            </div>
          )}

          {/* ---------- STEP 3: success ---------- */}
          {step === "done" && (
            <div className="flex flex-col items-center py-6 text-center">
              <svg viewBox="0 0 120 120" className="size-28">
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="var(--color-olive-400)"
                  strokeWidth="3"
                  className="draw-ring"
                  transform="rotate(-90 60 60)"
                />
                <path
                  d="M40 62 54 76l27-30"
                  fill="none"
                  stroke="var(--color-olive-400)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="draw-check"
                />
              </svg>
              <h3 className="mt-5 font-display text-xl font-bold text-cream-100">
                Заказ {orderNum} принят!
              </h3>
              <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-cream-400">
                Мы уже прогреваем ростер. Письмо с деталями отправили на{" "}
                <span className="text-cream-200">{email.trim()}</span>.{" "}
                {delivery === "pickup"
                  ? "Забирайте завтра с 10:00 — заодно угостим эспрессо."
                  : "Курьер привезёт заказ в течение 1–2 дней."}
              </p>
              <button
                onClick={onDone}
                className="mt-7 rounded-md bg-honey-500 px-7 py-3.5 font-display text-[13px] font-semibold tracking-wide text-bean-950 transition-all duration-300 hover:bg-honey-400 hover:shadow-[0_8px_30px_rgba(227,155,59,0.35)] active:scale-[0.97]"
              >
                Вернуться к покупкам
              </button>
            </div>
          )}
        </div>

        {/* footer actions */}
        {step !== "done" && (
          <div className="flex items-center gap-3 border-t border-bean-700 px-6 py-4">
            {step === "review" && (
              <button
                onClick={() => setStep("form")}
                disabled={processing}
                className="rounded-md border border-bean-600 px-5 py-3.5 text-sm text-cream-300 transition-colors duration-300 hover:border-honey-600 hover:text-honey-400 disabled:opacity-40"
              >
                Назад
              </button>
            )}
            <button
              onClick={() => (step === "form" ? (validate() && setStep("review")) : submitOrder())}
              disabled={processing}
              className="group flex flex-1 items-center justify-center gap-3 rounded-md bg-honey-500 py-3.5 font-display text-[13px] font-semibold tracking-wide text-bean-950 transition-all duration-300 hover:bg-honey-400 active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
            >
              {processing ? (
                <>
                  <IconSpinner width={17} height={17} />
                  Проводим оплату…
                </>
              ) : step === "form" ? (
                <>
                  К подтверждению
                  <IconArrowRight width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </>
              ) : (
                <>Оплатить {formatPrice(total)}</>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
