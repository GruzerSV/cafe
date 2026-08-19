import { useState } from "react";
import { formatPrice, ROAST_LABEL, type Product, type Tone } from "../data/products";
import { IconBasket, IconCheck, IconStar } from "./icons";

const TONE_CLASSES: Record<Tone, string> = {
  honey: "bg-honey-500/15 text-honey-400 border-honey-600/50",
  olive: "bg-olive-500/15 text-olive-400 border-olive-500/50",
  brick: "bg-brick-500/15 text-brick-400 border-brick-500/50",
};

interface ProductCardProps {
  product: Product;
  onOpen: (p: Product) => void;
  onAdd: (p: Product, qty: number, option: string) => void;
}

export default function ProductCard({ product, onOpen, onAdd }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const quickAdd = () => {
    onAdd(product, 1, product.options[product.defaultOption]);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article
      onClick={() => onOpen(product)}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-lg border border-bean-700 bg-bean-850 transition-all duration-500 hover:-translate-y-1.5 hover:border-honey-600/60 hover:shadow-[0_24px_60px_rgba(0,0,0,0.45),0_0_0_1px_rgba(227,155,59,0.08)]"
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bean-950/45 via-transparent to-transparent opacity-70" />

        {product.badge && (
          <span
            className={`absolute left-3.5 top-3.5 rounded-sm border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${TONE_CLASSES[product.badgeTone ?? "honey"]}`}
          >
            {product.badge}
          </span>
        )}

        <span className="absolute bottom-3.5 left-1/2 -translate-x-1/2 translate-y-2 whitespace-nowrap rounded-md border border-bean-600 bg-bean-950/85 px-4 py-2 text-xs text-cream-200 opacity-0 backdrop-blur-sm transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
          Подробнее о лоте
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-honey-500">
          {product.origin}
        </p>
        <h3 className="mt-1.5 font-display text-[17px] font-semibold leading-snug text-cream-100">
          {product.name}
        </h3>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.notes.map((note) => (
            <span
              key={note}
              className="rounded-sm border border-bean-600 bg-bean-800/70 px-2 py-0.5 text-[11px] text-cream-400"
            >
              {note}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-cream-500">
          <span className="flex items-center gap-2">
            <span className="flex items-center gap-1" title={`Обжарка: ${ROAST_LABEL[product.roast]}`}>
              {[1, 2, 3, 4, 5].map((i) => (
                <span
                  key={i}
                  className={`size-1.5 rounded-full ${
                    i <= product.roast ? "bg-honey-500" : "bg-bean-600"
                  }`}
                />
              ))}
            </span>
            {ROAST_LABEL[product.roast]}
          </span>
          <span className="flex items-center gap-1.5 text-cream-400">
            <IconStar width={13} height={13} className="text-honey-500" />
            {product.rating.toFixed(1)}
            <span className="text-cream-600">· {product.reviews}</span>
          </span>
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-bean-700 pt-4">
          <div>
            <p className="font-display text-lg font-bold text-honey-400">
              {formatPrice(product.price)}
              {product.oldPrice && (
                <span className="ml-2 text-sm font-medium text-cream-600 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </p>
            <p className="mt-0.5 text-xs text-cream-500">{product.weight}</p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              quickAdd();
            }}
            aria-label={`Добавить «${product.name}» в корзину`}
            className={`grid size-11 place-items-center rounded-md border transition-all duration-300 active:scale-90 ${
              added
                ? "border-olive-500 bg-olive-500/20 text-olive-400"
                : "border-bean-600 bg-bean-800 text-honey-400 hover:border-honey-500 hover:bg-honey-500 hover:text-bean-950"
            }`}
          >
            {added ? <IconCheck width={20} height={20} /> : <IconBasket width={20} height={20} />}
          </button>
        </div>
      </div>
    </article>
  );
}
