import { FREE_DELIVERY_FROM, formatPrice, type Product } from "../data/products";
import { IconArrowRight, IconBasket, IconClose, IconMinus, IconPlus, IconTruck } from "./icons";

export interface CartEntry {
  key: string; // productId + option
  product: Product;
  option: string;
  qty: number;
}

interface CartDrawerProps {
  open: boolean;
  entries: CartEntry[];
  subtotal: number;
  onClose: () => void;
  onUpdateQty: (key: string, qty: number) => void;
  onRemove: (key: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  open,
  entries,
  subtotal,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  const count = entries.reduce((s, e) => s + e.qty, 0);
  const toFree = Math.max(0, FREE_DELIVERY_FROM - subtotal);
  const progress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_FROM) * 100));

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-bean-950/80 backdrop-blur-sm transition-opacity duration-400 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-label="Корзина"
        className={`fixed right-0 top-0 z-[65] flex h-full w-full max-w-md flex-col border-l border-bean-700 bg-bean-900 shadow-[-30px_0_80px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* header */}
        <div className="flex items-center justify-between border-b border-bean-700 px-6 py-5">
          <h2 className="font-display text-lg font-bold text-cream-100">
            Корзина
            {count > 0 && (
              <span className="ml-2.5 rounded-sm bg-honey-500/15 px-2 py-0.5 text-xs font-semibold text-honey-400">
                {count} шт.
              </span>
            )}
          </h2>
          <button
            onClick={onClose}
            aria-label="Закрыть корзину"
            className="grid size-10 place-items-center rounded-md border border-bean-600 text-cream-300 transition-all duration-300 hover:rotate-90 hover:border-honey-500 hover:text-honey-400"
          >
            <IconClose width={17} height={17} />
          </button>
        </div>

        {entries.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid size-20 place-items-center rounded-full border border-dashed border-bean-600 text-cream-600">
              <IconBasket width={32} height={32} />
            </span>
            <div>
              <p className="font-display text-base font-semibold text-cream-200">Пока пусто</p>
              <p className="mt-1.5 text-sm leading-relaxed text-cream-500">
                Загляните на витрину — там шесть лотов свежей обжарки этой недели.
              </p>
            </div>
            <a
              href="#catalog"
              onClick={onClose}
              className="mt-2 rounded-md bg-honey-500 px-6 py-3 font-display text-xs font-semibold tracking-wide text-bean-950 transition-all duration-300 hover:bg-honey-400 active:scale-95"
            >
              К каталогу
            </a>
          </div>
        ) : (
          <>
            {/* items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <ul className="space-y-5">
                {entries.map((e) => (
                  <li key={e.key} className="flex gap-4">
                    <img
                      src={e.product.image}
                      alt={e.product.name}
                      className="size-20 shrink-0 rounded-md border border-bean-700 object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-cream-100">
                            {e.product.name}
                          </p>
                          <p className="mt-0.5 text-xs text-cream-500">
                            {e.option} · {e.product.weight}
                          </p>
                        </div>
                        <button
                          onClick={() => onRemove(e.key)}
                          aria-label={`Убрать «${e.product.name}» из корзины`}
                          className="text-cream-600 transition-colors hover:text-brick-400"
                        >
                          <IconClose width={15} height={15} />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center rounded-md border border-bean-600">
                          <button
                            onClick={() => onUpdateQty(e.key, e.qty - 1)}
                            disabled={e.qty <= 1}
                            aria-label="Меньше"
                            className="grid size-8 place-items-center text-cream-300 transition-colors hover:text-honey-400 disabled:opacity-30"
                          >
                            <IconMinus width={13} height={13} />
                          </button>
                          <span className="w-8 text-center font-display text-xs font-semibold text-cream-100">
                            {e.qty}
                          </span>
                          <button
                            onClick={() => onUpdateQty(e.key, e.qty + 1)}
                            disabled={e.qty >= 12}
                            aria-label="Больше"
                            className="grid size-8 place-items-center text-cream-300 transition-colors hover:text-honey-400 disabled:opacity-30"
                          >
                            <IconPlus width={13} height={13} />
                          </button>
                        </div>
                        <p className="font-display text-sm font-bold text-honey-400">
                          {formatPrice(e.product.price * e.qty)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* footer */}
            <div className="border-t border-bean-700 px-6 py-5">
              <div className="mb-4">
                {toFree > 0 ? (
                  <p className="flex items-center gap-2 text-xs text-cream-400">
                    <IconTruck width={16} height={16} className="text-honey-500" />
                    До бесплатной доставки —{" "}
                    <span className="font-semibold text-honey-400">{formatPrice(toFree)}</span>
                  </p>
                ) : (
                  <p className="flex items-center gap-2 text-xs font-medium text-olive-400">
                    <IconTruck width={16} height={16} />
                    Курьерская доставка — бесплатно
                  </p>
                )}
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bean-700">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${
                      toFree === 0 ? "bg-olive-400" : "bg-gradient-to-r from-honey-700 to-honey-400"
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-sm text-cream-400">Подытог</span>
                <span className="font-display text-xl font-bold text-cream-100">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <button
                onClick={onCheckout}
                className="group flex w-full items-center justify-center gap-3 rounded-md bg-honey-500 py-4 font-display text-[13px] font-semibold tracking-wide text-bean-950 transition-all duration-300 hover:bg-honey-400 hover:shadow-[0_8px_30px_rgba(227,155,59,0.35)] active:scale-[0.98]"
              >
                Оформить заказ
                <IconArrowRight
                  width={16}
                  height={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
