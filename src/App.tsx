import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import CartDrawer, { type CartEntry } from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Process from "./components/Process";
import ProductModal from "./components/ProductModal";
import Shop, { type SortId } from "./components/Shop";
import Ticker from "./components/Ticker";
import Voices from "./components/Voices";
import { IconCheck } from "./components/icons";
import { PRODUCTS, type Category, type Product } from "./data/products";

interface CartItem {
  productId: string;
  option: string;
  qty: number;
}

interface Toast {
  id: number;
  text: string;
}

const CART_KEY = "ember-cart-v1";

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return parsed.filter((i) => PRODUCTS.some((p) => p.id === i.productId) && i.qty > 0);
  } catch {
    return [];
  }
}

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [sort, setSort] = useState<SortId>("popular");

  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [bumpKey, setBumpKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const toastId = useRef(0);

  /* ---------- persistence ---------- */
  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* приватный режим — просто не сохраняем */
    }
  }, [cart]);

  /* ---------- toasts ---------- */
  const pushToast = useCallback((text: string) => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-2), { id, text }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  }, []);

  /* ---------- cart ops ---------- */
  const addToCart = useCallback(
    (product: Product, qty: number, option: string) => {
      setCart((prev) => {
        const key = `${product.id}__${option}`;
        const existing = prev.find((i) => `${i.productId}__${i.option}` === key);
        if (existing) {
          return prev.map((i) =>
            i === existing ? { ...i, qty: Math.min(12, i.qty + qty) } : i
          );
        }
        return [...prev, { productId: product.id, option, qty: Math.min(12, qty) }];
      });
      setBumpKey((k) => k + 1);
      pushToast(`${product.name} — в корзине`);
    },
    [pushToast]
  );

  const updateQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      prev.map((i) => (`${i.productId}__${i.option}` === key ? { ...i, qty: Math.max(1, Math.min(12, qty)) } : i))
    );
  }, []);

  const removeItem = useCallback(
    (key: string) => {
      setCart((prev) => prev.filter((i) => `${i.productId}__${i.option}` !== key));
      pushToast("Позиция убрана из корзины");
    },
    [pushToast]
  );

  const entries: CartEntry[] = useMemo(
    () =>
      cart
        .map((i) => {
          const product = PRODUCTS.find((p) => p.id === i.productId);
          return product ? { key: `${i.productId}__${i.option}`, product, option: i.option, qty: i.qty } : null;
        })
        .filter((e): e is CartEntry => e !== null),
    [cart]
  );

  const subtotal = useMemo(() => entries.reduce((s, e) => s + e.product.price * e.qty, 0), [entries]);
  const cartCount = entries.reduce((s, e) => s + e.qty, 0);

  /* ---------- overlays: scroll lock + escape ---------- */
  const overlayOpen = cartOpen || checkoutOpen || activeProduct !== null;
  useEffect(() => {
    document.body.style.overflow = overlayOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [overlayOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (checkoutOpen) setCheckoutOpen(false);
      else if (activeProduct) setActiveProduct(null);
      else if (cartOpen) setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [checkoutOpen, activeProduct, cartOpen]);

  const copyPromo = async () => {
    try {
      await navigator.clipboard.writeText("EMBER10");
    } catch {
      /* буфер обмена недоступен — показываем код как есть */
    }
    setCopied(true);
    pushToast("Промокод EMBER10 скопирован");
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen">
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(900px 620px at 85% -5%, rgba(227,155,59,0.13), transparent 60%)," +
              "radial-gradient(720px 560px at -10% 38%, rgba(194,94,66,0.07), transparent 60%)," +
              "radial-gradient(800px 500px at 55% 110%, rgba(227,155,59,0.06), transparent 60%)",
          }}
        />
      </div>
      <div aria-hidden className="noise-layer" />

      <div className="relative z-10">
        <Header cartCount={cartCount} bumpKey={bumpKey} onCartOpen={() => setCartOpen(true)} />

        <main>
          <Hero />
          <div className="mt-16 md:mt-24">
            <Ticker />
          </div>
          <Shop
            search={search}
            onSearch={setSearch}
            category={category}
            onCategory={setCategory}
            sort={sort}
            onSort={setSort}
            onOpen={setActiveProduct}
            onAdd={addToCart}
          />
          <Process />
          <Voices />

          {/* promo band */}
          <section className="border-y border-bean-700 bg-bean-850/60">
            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-honey-400">
                  Первый заказ?
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-cream-100 sm:text-2xl">
                  Дарим 10% на любую пачку
                </h3>
                <p className="mt-2 max-w-md text-sm text-cream-500">
                  Введите код при подтверждении заказа в поле комментария — скидка применится
                  вручную нашим обжарщиком.
                </p>
              </div>
              <button
                onClick={copyPromo}
                className={`group flex items-center gap-3.5 rounded-md border-2 border-dashed px-6 py-4 transition-all duration-300 active:scale-95 ${
                  copied
                    ? "border-olive-400 bg-olive-500/10 text-olive-400"
                    : "border-honey-600/70 bg-bean-900/60 text-honey-400 hover:border-honey-400 hover:shadow-[0_8px_30px_rgba(227,155,59,0.2)]"
                }`}
              >
                <span className="font-display text-lg font-bold tracking-[0.18em]">
                  {copied ? "СКОПИРОВАНО" : "EMBER10"}
                </span>
                {copied ? <IconCheck width={19} height={19} /> : <span className="text-xs uppercase tracking-[0.14em] opacity-70 transition-opacity group-hover:opacity-100">нажмите, чтобы скопировать</span>}
              </button>
            </div>
          </section>
        </main>

        <Footer />
      </div>

      {/* overlays */}
      <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} onAdd={addToCart} />

      <CartDrawer
        open={cartOpen}
        entries={entries}
        subtotal={subtotal}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        entries={entries}
        subtotal={subtotal}
        onClose={() => setCheckoutOpen(false)}
        onDone={() => {
          setCart([]);
          setCheckoutOpen(false);
          pushToast("Спасибо! Заказ передан в обжарку");
        }}
      />

      {/* toasts */}
      <div className="pointer-events-none fixed bottom-5 left-5 z-[100] flex flex-col gap-2.5">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="flex animate-toast-in items-center gap-3 rounded-md border border-bean-600 bg-bean-800/95 py-3 pl-3.5 pr-5 shadow-[0_16px_40px_rgba(0,0,0,0.5)] backdrop-blur-sm"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-honey-500/15 text-honey-400">
              <IconCheck width={15} height={15} />
            </span>
            <p className="text-sm text-cream-100">{t.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
