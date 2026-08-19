import { useEffect, useState } from "react";
import { formatPrice, ROAST_LABEL, type Product } from "../data/products";
import { IconBasket, IconCheck, IconClose, IconMinus, IconPlus, IconStar } from "./icons";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAdd: (p: Product, qty: number, option: string) => void;
}

const BARS: { key: "acidity" | "sweetness" | "body"; label: string }[] = [
  { key: "acidity", label: "Кислотность" },
  { key: "sweetness", label: "Сладость" },
  { key: "body", label: "Плотность" },
];

export default function ProductModal({ product, onClose, onAdd }: ProductModalProps) {
  const [qty, setQty] = useState(1);
  const [optionIdx, setOptionIdx] = useState(0);
  const [barsOn, setBarsOn] = useState(false);
  const [added, setAdded] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (product) {
      setQty(1);
      setOptionIdx(product.defaultOption);
      setAdded(false);
      setBarsOn(false);
      setShown(false);
      const raf = requestAnimationFrame(() => setShown(true));
      const bars = window.setTimeout(() => setBarsOn(true), 120);
      return () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(bars);
      };
    }
  }, [product]);

  if (!product) return null;

  const handleAdd = () => {
    onAdd(product, qty, product.options[optionIdx]);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-end justify-center p-0 transition-opacity duration-300 sm:items-center sm:p-6 ${
        shown ? "opacity-100" : "opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="absolute inset-0 bg-bean-950/85 backdrop-blur-sm" onClick={onClose} />

      <div
        className={`relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-t-xl border border-bean-600 bg-bean-850 shadow-[0_40px_120px_rgba(0,0,0,0.6)] transition-all duration-500 sm:rounded-lg md:grid-cols-[0.9fr_1.1fr] md:overflow-hidden ${
          shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        <button
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-md border border-bean-600 bg-bean-950/80 text-cream-300 backdrop-blur-sm transition-all duration-300 hover:rotate-90 hover:border-honey-500 hover:text-honey-400"
        >
          <IconClose width={18} height={18} />
        </button>

        {/* image */}
        <div className="relative h-56 sm:h-72 md:h-full">
          <img src={product.image} alt={product.name} className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-bean-950/50 to-transparent md:bg-gradient-to-r" />
        </div>

        {/* content */}
        <div className="flex flex-col gap-5 p-6 sm:p-8 md:max-h-[92vh] md:overflow-y-auto">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-honey-400">
                {product.origin} · {product.region}
              </p>
              {product.badge && (
                <span className="rounded-sm border border-bean-600 bg-bean-800 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-cream-400">
                  {product.badge}
                </span>
              )}
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-cream-100 sm:text-3xl">
              {product.name}
            </h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-cream-400">
              <IconStar width={14} height={14} className="text-honey-500" />
              {product.rating.toFixed(1)} · {product.reviews} оценок
              <span className="text-cream-600">·</span> {product.weight}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-cream-300">{product.description}</p>

          <div className="flex flex-wrap gap-1.5">
            {product.notes.map((n) => (
              <span key={n} className="rounded-sm border border-bean-600 bg-bean-800 px-2.5 py-1 text-xs text-cream-300">
                {n}
              </span>
            ))}
          </div>

          {/* cup profile bars */}
          <div className="rounded-md border border-bean-700 bg-bean-900/60 p-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-cream-500">
              Профиль чашки
            </p>
            <div className="space-y-3">
              {BARS.map(({ key, label }) => (
                <div key={key} className="flex items-center gap-3">
                  <span className="w-28 shrink-0 text-xs text-cream-400">{label}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-bean-700">
                    <div
                      className="bar-fill h-full rounded-full bg-gradient-to-r from-honey-700 to-honey-400"
                      style={{ width: barsOn ? `${product[key] * 20}%` : "0%" }}
                    />
                  </div>
                  <span className="w-6 text-right font-display text-xs text-honey-400">{product[key]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* meta */}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {[
              ["Обработка", product.process],
              ["Высота", product.altitude],
              ["Разновидность", product.varietal],
              ["Обжарка", `${ROAST_LABEL[product.roast]}`],
            ].map(([k, v]) => (
              <div key={k} className="border-l-2 border-bean-600 pl-3">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-cream-600">{k}</dt>
                <dd className="mt-0.5 capitalize text-cream-200">{v}</dd>
              </div>
            ))}
          </dl>

          {/* options */}
          {product.options.length > 1 && (
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-cream-500">
                {product.category === "drip" ? "Состав" : "Помол"}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.options.map((opt, i) => (
                  <button
                    key={opt}
                    onClick={() => setOptionIdx(i)}
                    className={`rounded-md border px-3.5 py-2 text-xs transition-all duration-300 ${
                      i === optionIdx
                        ? "border-honey-500 bg-honey-500/15 text-honey-300"
                        : "border-bean-600 text-cream-400 hover:border-cream-500 hover:text-cream-200"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* buy row */}
          <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-bean-700 pt-5">
            <div className="flex items-center rounded-md border border-bean-600">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty <= 1}
                aria-label="Уменьшить количество"
                className="grid size-11 place-items-center text-cream-300 transition-colors hover:text-honey-400 disabled:opacity-30"
              >
                <IconMinus width={16} height={16} />
              </button>
              <span className="w-10 text-center font-display text-sm font-semibold text-cream-100">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(12, q + 1))}
                aria-label="Увеличить количество"
                className="grid size-11 place-items-center text-cream-300 transition-colors hover:text-honey-400"
              >
                <IconPlus width={16} height={16} />
              </button>
            </div>

            <button
              onClick={handleAdd}
              className={`flex flex-1 items-center justify-center gap-2.5 rounded-md px-5 py-3.5 font-display text-[13px] font-semibold tracking-wide transition-all duration-300 active:scale-[0.97] ${
                added
                  ? "bg-olive-500 text-bean-950"
                  : "bg-honey-500 text-bean-950 hover:bg-honey-400 hover:shadow-[0_8px_30px_rgba(227,155,59,0.3)]"
              }`}
            >
              {added ? (
                <>
                  <IconCheck width={17} height={17} /> Добавлено
                </>
              ) : (
                <>
                  <IconBasket width={17} height={17} />В корзину · {formatPrice(product.price * qty)}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
