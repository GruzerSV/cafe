import { HERO_IMAGE, lastRoastDate } from "../data/products";
import { IconArrowRight, IconBean } from "./icons";

export default function Hero() {
  const roastDate = lastRoastDate();

  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* ------- left: word ------- */}
        <div>
          <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-honey-400">
            <span className="h-px w-10 bg-honey-600/70" />
            Обжарочный цех · Москва · с 2019 года
          </p>

          <h1 className="font-display text-[clamp(2rem,6.2vw,4.3rem)] font-bold leading-[1.06] text-cream-100">
            <span className="mask-line">
              <span style={{ animationDelay: "0.05s" }}>Кофе, который</span>
            </span>
            <span className="mask-line">
              <span style={{ animationDelay: "0.18s" }}>
                помнит <em className="not-italic text-honey-400">свои горы</em>
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-cream-400">
            Мы обжариваем спешелти-зерно малыми партиями на Probat 1968 года и
            отправляем его в течение суток. Шесть лотов этой недели — от
            цветочного Иргачеффа до шоколадного Серрадо.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#catalog"
              className="group inline-flex items-center gap-3 rounded-md bg-honey-500 px-6 py-3.5 font-display text-[13px] font-semibold tracking-wide text-bean-950 transition-all duration-300 hover:bg-honey-400 hover:shadow-[0_8px_30px_rgba(227,155,59,0.35)] active:scale-[0.97]"
            >
              Смотреть каталог
              <IconArrowRight
                width={17}
                height={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#process"
              className="inline-flex items-center gap-3 rounded-md border border-bean-600 px-6 py-3.5 text-sm text-cream-200 transition-colors duration-300 hover:border-honey-600 hover:text-honey-400"
            >
              Как мы обжариваем
            </a>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-bean-700 pt-6">
            {[
              ["6", "лотов в каталоге"],
              ["2×", "обжарка в неделю"],
              ["24 ч", "отправка после обжарки"],
            ].map(([num, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-2xl font-bold text-honey-400">{num}</dd>
                <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-cream-500">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ------- right: image ------- */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative overflow-hidden rounded-lg border border-bean-600 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
            <img
              src={HERO_IMAGE}
              alt="Свежеобжаренные зёрна спешелти-кофе"
              className="aspect-[4/5] w-full animate-kenburns object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bean-950/55 via-transparent to-bean-950/15" />

            {/* roast chip */}
            <div className="absolute right-4 top-4 flex items-center gap-2.5 rounded-md border border-bean-600/80 bg-bean-950/80 px-3.5 py-2 backdrop-blur-sm">
              <span className="size-2 animate-pulse-dot rounded-full bg-olive-400" />
              <span className="text-xs font-medium text-cream-200">
                Обжарено: <span className="text-honey-400">{roastDate}</span>
              </span>
            </div>
          </div>

          {/* steam wisps */}
          <span
            aria-hidden
            className="absolute -top-6 left-[22%] h-28 w-8 animate-steam rounded-full bg-cream-100/15 blur-xl"
          />
          <span
            aria-hidden
            className="absolute -top-4 left-[46%] h-24 w-6 animate-steam rounded-full bg-cream-100/10 blur-xl"
            style={{ animationDelay: "1.8s" }}
          />

          {/* rotating stamp */}
          <div className="absolute -bottom-8 -left-5 size-32 md:-left-10 md:size-40">
            <svg viewBox="0 0 120 120" className="size-full animate-spin-slower text-honey-400">
              <defs>
                <path id="stamp-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <circle cx="60" cy="60" r="58" fill="var(--color-bean-950)" stroke="var(--color-bean-600)" />
              <text fontSize="10.5" letterSpacing="2.6" fill="currentColor" fontFamily="Golos Text, sans-serif">
                <textPath href="#stamp-circle">
                  СВЕЖАЯ ОБЖАРКА • МАЛЫЕ ПАРТИИ • СПЕШЕЛТИ •
                </textPath>
              </text>
            </svg>
            <IconBean
              width={30}
              height={30}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-honey-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
