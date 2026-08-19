import { useState, type FormEvent } from "react";
import {
  IconArrowRight,
  IconCheck,
  IconClock,
  IconFlame,
  IconMail,
  IconPhone,
  IconPin,
  IconTelegram,
} from "./icons";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState(false);

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(true);
      return;
    }
    setError(false);
    setSubscribed(true);
  };

  return (
    <footer id="contacts" className="scroll-mt-24 border-t border-bean-700 bg-bean-950">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.8fr_1fr_1.2fr]">
          {/* brand */}
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-md bg-honey-500 text-bean-950">
                <IconFlame width={20} height={20} />
              </span>
              <span className="font-display text-sm font-bold tracking-[0.22em] text-cream-100">ЭМБЕР</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-500">
              Обжарочный цех спешелти-кофе. Работаем с 2019 года, обжариваем дважды в неделю и
              верим, что хороший кофе начинается с хороших отношений с фермером.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href="#top"
                aria-label="Телеграм-канал обжарочного цеха"
                className="grid size-10 place-items-center rounded-md border border-bean-600 text-cream-400 transition-all duration-300 hover:border-honey-500 hover:text-honey-400"
              >
                <IconTelegram width={17} height={17} />
              </a>
              <a
                href="mailto:hello@ember.coffee"
                aria-label="Написать на почту"
                className="grid size-10 place-items-center rounded-md border border-bean-600 text-cream-400 transition-all duration-300 hover:border-honey-500 hover:text-honey-400"
              >
                <IconMail width={17} height={17} />
              </a>
            </div>
          </div>

          {/* nav */}
          <nav>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream-600">Разделы</p>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-400">
              {[
                ["#catalog", "Каталог"],
                ["#process", "Как мы обжариваем"],
                ["#voices", "Отзывы"],
                ["#top", "Наверх"],
              ].map(([href, label]) => (
                <li key={href + label}>
                  <a href={href} className="link-hover">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* contacts */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream-600">Цех и кофейня</p>
            <ul className="mt-4 space-y-3 text-sm text-cream-400">
              <li className="flex items-start gap-2.5">
                <IconPin width={16} height={16} className="mt-0.5 shrink-0 text-honey-600" />
                Москва, Кожевническая ул., 7, стр. 2
              </li>
              <li className="flex items-center gap-2.5">
                <IconPhone width={16} height={16} className="shrink-0 text-honey-600" />
                +7 (495) 120-38-64
              </li>
              <li className="flex items-center gap-2.5">
                <IconClock width={16} height={16} className="shrink-0 text-honey-600" />
                Пн–Вс · 08:00–21:00
              </li>
            </ul>
          </div>

          {/* newsletter */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream-600">
              Письмо обжарщика
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cream-500">
              Раз в неделю: новые лоты, рецепты заваривания и скидка 10% на первый заказ.
            </p>
            {subscribed ? (
              <p className="mt-4 flex items-center gap-2.5 rounded-md border border-olive-500/50 bg-olive-500/10 px-4 py-3 text-sm text-olive-400">
                <IconCheck width={17} height={17} />
                Готово! Первое письмо придёт в понедельник.
              </p>
            ) : (
              <form onSubmit={subscribe} className="mt-4">
                <div className="flex overflow-hidden rounded-md border border-bean-600 transition-colors focus-within:border-honey-500">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ваша@почта.ру"
                    aria-label="Email для рассылки"
                    className={`w-full bg-bean-900 px-4 py-3 text-sm text-cream-100 placeholder:text-cream-600 focus:outline-none ${
                      error ? "text-brick-400" : ""
                    }`}
                  />
                  <button
                    type="submit"
                    aria-label="Подписаться"
                    className="group grid w-12 shrink-0 place-items-center bg-honey-500 text-bean-950 transition-colors hover:bg-honey-400"
                  >
                    <IconArrowRight width={17} height={17} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  </button>
                </div>
                {error && <p className="mt-2 text-xs text-brick-400">Проверьте адрес — в нём опечатка.</p>}
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-bean-800 pt-6 text-xs text-cream-600 sm:flex-row sm:items-center">
          <p>© 2026 Обжарочный цех «Эмбер». Сделано с теплом и кофеином.</p>
          <div className="flex gap-2">
            {["МИР", "Visa", "Mastercard", "СБП"].map((p) => (
              <span key={p} className="rounded-sm border border-bean-700 px-2.5 py-1 font-medium text-cream-500">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
