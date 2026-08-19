import { IconBean } from "./icons";

const ITEMS = [
  "Свежая обжарка — понедельник и четверг",
  "Бесплатная доставка от 3 000 ₽",
  "Спешелти-зерно 84+ баллов по шкале SCA",
  "Прямые контракты с 12 фермами",
  "Отправка в течение 24 часов после обжарки",
  "Дегустации в цехе — каждую субботу",
];

export default function Ticker() {
  const row = (ariaHidden: boolean) => (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {ITEMS.map((item) => (
        <span
          key={item + (ariaHidden ? "-b" : "-a")}
          className="flex items-center gap-8 whitespace-nowrap text-[13px] uppercase tracking-[0.18em] text-cream-300"
        >
          {item}
          <IconBean width={14} height={14} className="text-honey-600" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee overflow-hidden border-y border-bean-700 bg-bean-850/80 py-3.5">
      <div className="marquee-track flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
