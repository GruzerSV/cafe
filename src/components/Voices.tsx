import Reveal from "./Reveal";
import { IconQuote, IconStar } from "./icons";

const VOICES = [
  {
    text: "Иргачефф от «Эмбера» — первый кофе, после которого я перестала добавлять сахар. Жасмин в аромате — это не маркетинг, он реально там живёт.",
    name: "Марина К.",
    role: "бариста, Санкт-Петербург",
    stars: 5,
  },
  {
    text: "Беру Серрадо под эспрессо уже полгода. Стабильность партии от партии — редкое качество для обжарщиков. Дата обжарки на пачке всегда свежая.",
    name: "Дмитрий Л.",
    role: "владелец кофейни, Казань",
    stars: 5,
  },
];

export default function Voices() {
  return (
    <section id="voices" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-honey-400">
            <span className="h-px w-10 bg-honey-600/70" />
            Голоса
          </p>
          <h2 className="font-display text-[clamp(1.6rem,4vw,2.6rem)] font-bold leading-tight text-cream-100">
            Что говорят о нашем кофе
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-5">
          {VOICES.map((v, i) => (
            <Reveal
              key={v.name}
              delay={i * 120}
              className={i === 0 ? "md:col-span-3" : "md:col-span-2 md:mt-12"}
            >
              <figure className="group relative h-full overflow-hidden rounded-lg border border-bean-700 bg-bean-850 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-honey-600/50 hover:shadow-[0_24px_60px_rgba(0,0,0,0.4)] sm:p-9">
                <IconQuote
                  width={44}
                  height={44}
                  className="absolute -right-2 -top-2 text-bean-700 transition-colors duration-500 group-hover:text-honey-700/40"
                />
                <div className="flex gap-1 text-honey-500">
                  {Array.from({ length: v.stars }).map((_, k) => (
                    <IconStar key={k} width={14} height={14} />
                  ))}
                </div>
                <blockquote className="mt-4 text-[15px] leading-relaxed text-cream-200">
                  {v.text}
                </blockquote>
                <figcaption className="mt-6 border-t border-bean-700 pt-4">
                  <p className="font-display text-sm font-semibold text-cream-100">{v.name}</p>
                  <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-cream-500">{v.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
