import { useEffect, useState } from "react";
import { IconBasket, IconFlame } from "./icons";

interface HeaderProps {
  cartCount: number;
  bumpKey: number;
  onCartOpen: () => void;
}

export default function Header({ cartCount, bumpKey, onCartOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-bean-700/80 bg-bean-900/92 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:h-[72px]">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-md bg-honey-500 text-bean-950 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            <IconFlame width={20} height={20} />
          </span>
          <span className="font-display text-sm font-bold tracking-[0.22em] text-cream-100">
            ЭМБЕР
          </span>
          <span className="mt-0.5 hidden text-[10px] uppercase tracking-[0.2em] text-cream-500 lg:block">
            обжарочный цех
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-cream-300 md:flex">
          <a href="#catalog" className="link-hover">
            Каталог
          </a>
          <a href="#process" className="link-hover">
            Как мы обжариваем
          </a>
          <a href="#voices" className="link-hover">
            Отзывы
          </a>
          <a href="#contacts" className="link-hover">
            Контакты
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#catalog"
            className="hidden rounded-md border border-bean-600 px-4 py-2 text-sm text-cream-200 transition-colors duration-300 hover:border-honey-500 hover:text-honey-400 sm:block"
          >
            Свежие лоты
          </a>
          <button
            onClick={onCartOpen}
            aria-label="Открыть корзину"
            className="relative grid size-11 place-items-center rounded-md border border-bean-600 bg-bean-800/60 text-cream-100 transition-all duration-300 hover:border-honey-500 hover:bg-bean-750 hover:text-honey-400 active:scale-95"
          >
            <IconBasket width={21} height={21} />
            {cartCount > 0 && (
              <span
                key={bumpKey}
                className="absolute -right-2 -top-2 grid min-w-5 animate-bump place-items-center rounded-full bg-honey-500 px-1 text-[11px] font-bold text-bean-950"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
