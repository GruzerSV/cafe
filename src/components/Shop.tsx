import { CATEGORIES, PRODUCTS, type Category, type Product } from "../data/products";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import { IconBean, IconClose, IconSearch } from "./icons";

export type SortId = "popular" | "cheap" | "expensive" | "rating";

const SORTS: { id: SortId; label: string }[] = [
  { id: "popular", label: "По популярности" },
  { id: "rating", label: "По рейтингу" },
  { id: "cheap", label: "Сначала дешевле" },
  { id: "expensive", label: "Сначала дороже" },
];

interface ShopProps {
  search: string;
  onSearch: (v: string) => void;
  category: Category | "all";
  onCategory: (c: Category | "all") => void;
  sort: SortId;
  onSort: (s: SortId) => void;
  onOpen: (p: Product) => void;
  onAdd: (p: Product, qty: number, option: string) => void;
}

export function filterProducts(search: string, category: Category | "all", sort: SortId): Product[] {
  const q = search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const byCategory = category === "all" || p.category === category;
    if (!byCategory) return false;
    if (!q) return true;
    const hay = [p.name, p.origin, p.region, p.process, p.varietal, ...p.notes]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
  list = [...list];
  switch (sort) {
    case "cheap":
      list.sort((a, b) => a.price - b.price);
      break;
    case "expensive":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    default:
      list.sort((a, b) => b.reviews - a.reviews);
  }
  return list;
}

export default function Shop({
  search,
  onSearch,
  category,
  onCategory,
  sort,
  onSort,
  onOpen,
  onAdd,
}: ShopProps) {
  const items = filterProducts(search, category, sort);

  return (
    <section id="catalog" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-honey-400">
                <span className="h-px w-10 bg-honey-600/70" />
                Витрина недели
              </p>
              <h2 className="font-display text-[clamp(1.6rem,4vw,2.6rem)] font-bold leading-tight text-cream-100">
                Свежеобжаренные лоты
              </h2>
            </div>
            <p className="text-sm text-cream-500">
              Показано <span className="font-display text-honey-400">{items.length}</span> из{" "}
              {PRODUCTS.length}
            </p>
          </div>
        </Reveal>

        {/* toolbar */}
        <Reveal delay={80}>
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* search */}
            <label className="group relative block w-full max-w-md">
              <IconSearch
                width={17}
                height={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cream-500 transition-colors group-focus-within:text-honey-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Найти лот, регион или ноту — например, «смородина»"
                className="w-full rounded-md border border-bean-600 bg-bean-850 py-3 pl-11 pr-10 text-sm text-cream-100 placeholder:text-cream-600 transition-all duration-300 focus:border-honey-500 focus:outline-none focus:ring-2 focus:ring-honey-500/20"
              />
              {search && (
                <button
                  onClick={() => onSearch("")}
                  aria-label="Очистить поиск"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-cream-500 transition-colors hover:text-brick-400"
                >
                  <IconClose width={15} height={15} />
                </button>
              )}
            </label>

            <div className="flex flex-wrap items-center gap-3">
              {/* category chips */}
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => {
                  const count =
                    c.id === "all"
                      ? PRODUCTS.length
                      : PRODUCTS.filter((p) => p.category === c.id).length;
                  const active = category === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => onCategory(c.id)}
                      className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 active:scale-95 ${
                        active
                          ? "border-honey-500 bg-honey-500 text-bean-950 shadow-[0_4px_18px_rgba(227,155,59,0.3)]"
                          : "border-bean-600 text-cream-300 hover:border-honey-600 hover:text-honey-400"
                      }`}
                    >
                      {c.label}
                      <span className={`ml-1.5 ${active ? "opacity-70" : "text-cream-600"}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* sort */}
              <label className="relative">
                <select
                  value={sort}
                  onChange={(e) => onSort(e.target.value as SortId)}
                  className="appearance-none rounded-full border border-bean-600 bg-bean-850 py-2 pl-4 pr-9 text-xs text-cream-300 transition-colors duration-300 hover:border-honey-600 focus:border-honey-500 focus:outline-none"
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id} className="bg-bean-850">
                      {s.label}
                    </option>
                  ))}
                </select>
                <svg
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-cream-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </label>
            </div>
          </div>
        </Reveal>

        {/* grid / empty state */}
        {items.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 90}>
                <ProductCard product={p} onOpen={onOpen} onAdd={onAdd} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-16 flex flex-col items-center rounded-lg border border-dashed border-bean-600 px-6 py-16 text-center">
            <span className="grid size-16 place-items-center rounded-full border border-bean-600 text-cream-500">
              <IconBean width={28} height={28} />
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold text-cream-200">
              Ничего не нашлось
            </h3>
            <p className="mt-2 max-w-sm text-sm text-cream-500">
              По запросу «{search}» в категории нет лотов. Попробуйте изменить запрос — например,
              «шоколад» или «Кения».
            </p>
            <button
              onClick={() => {
                onSearch("");
                onCategory("all");
              }}
              className="mt-6 rounded-md border border-honey-600 px-5 py-2.5 text-sm text-honey-400 transition-all duration-300 hover:bg-honey-500 hover:text-bean-950 active:scale-95"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
