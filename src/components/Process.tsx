import Reveal from "./Reveal";
import { IconCup, IconLeaf, IconRoaster, IconTruck } from "./icons";

const STEPS = [
  {
    num: "01",
    icon: IconLeaf,
    title: "Закупаем зелёное зерно",
    text: "Прямые контракты с 12 фермами в Эфиопии, Колумбии, Кении и Бразилии. Каждый лот — от 84 баллов по шкале SCA, с полной прослеживаемостью до станции обработки.",
  },
  {
    num: "02",
    icon: IconRoaster,
    title: "Обжариваем малыми партиями",
    text: "По 12 кг за цикл на немецком ростере Probat. Под каждый лот — свой профиль: кривые температуры и развития записываются в паспорт обжарки и повторяются от партии к партии.",
  },
  {
    num: "03",
    icon: IconCup,
    title: "Каппим каждую партию",
    text: "Через 24 часа после обжарки команда вслепую оценивает чашку: аромат, кислотность, тело, послевкусие. Партия не выходит в продажу, пока не подтвердит профиль.",
  },
  {
    num: "04",
    icon: IconTruck,
    title: "Отправляем свежим",
    text: "Фасуем в пакеты с дегазирующим клапаном и дату обжарки печатаем на этикетке. Отправка в течение суток — кофе доезжает до вас на пике вкуса.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative scroll-mt-24 border-t border-bean-700 bg-bean-850/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-honey-400">
                <span className="h-px w-10 bg-honey-600/70" />
                Наш процесс
              </p>
              <h2 className="max-w-xl font-display text-[clamp(1.6rem,4vw,2.6rem)] font-bold leading-tight text-cream-100">
                От зелёного зерна до вашей чашки — 4 шага
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-cream-500">
              Мы не храним обжарку на складе. Каждая пачка в каталоге roasted-to-order — под ваш
              заказ.
            </p>
          </div>
        </Reveal>

        <div className="mt-12">
          {STEPS.map((s, i) => (
            <Reveal key={s.num} delay={i * 90}>
              <div
                className={`group grid grid-cols-[auto_1fr] items-start gap-5 border-t border-bean-700 py-7 transition-all duration-500 last:border-b hover:bg-bean-800/40 hover:pl-3 md:grid-cols-[110px_44px_260px_1fr] md:items-center md:gap-8 ${
                  i % 2 === 1 ? "md:pl-10" : ""
                }`}
              >
                <span className="font-display text-3xl font-bold text-bean-600 transition-colors duration-500 group-hover:text-honey-600 md:text-5xl">
                  {s.num}
                </span>
                <span className="hidden text-honey-500 md:block">
                  <s.icon width={30} height={30} strokeWidth={1.4} />
                </span>
                <h3 className="col-span-2 font-display text-lg font-semibold text-cream-100 transition-transform duration-500 group-hover:translate-x-1 md:col-span-1">
                  {s.title}
                </h3>
                <p className="col-span-2 -mt-2 max-w-2xl text-sm leading-relaxed text-cream-400 md:col-span-1 md:mt-0">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
