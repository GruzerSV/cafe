export type Category = "beans" | "drip" | "coldbrew";
export type Tone = "honey" | "olive" | "brick";

export interface Product {
  id: string;
  name: string;
  origin: string;
  region: string;
  category: Category;
  price: number;
  oldPrice?: number;
  weight: string;
  roast: 1 | 2 | 3 | 4 | 5;
  process: string;
  altitude: string;
  varietal: string;
  notes: string[];
  description: string;
  acidity: number; // 0..5
  sweetness: number;
  body: number;
  badge?: string;
  badgeTone?: Tone;
  options: string[];
  defaultOption: number;
  rating: number;
  reviews: number;
  image: string;
}

export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "beans", label: "Зерно" },
  { id: "drip", label: "Дрипы" },
  { id: "coldbrew", label: "Колд-брю" },
];

export const CATEGORY_LABEL: Record<Category, string> = {
  beans: "Зерновой кофе",
  drip: "Дрип-пакеты",
  coldbrew: "Колд-брю",
};

export const ROAST_LABEL: Record<number, string> = {
  1: "очень светлая",
  2: "светлая",
  3: "средняя",
  4: "тёмная",
  5: "очень тёмная",
};

export const FREE_DELIVERY_FROM = 3000;
export const COURIER_PRICE = 350;

export const PRODUCTS: Product[] = [
  {
    id: "ethiopia-yirgacheffe",
    name: "Эфиопия Иргачефф",
    origin: "Эфиопия",
    region: "Гедео, Иргачефф",
    category: "beans",
    price: 1390,
    weight: "250 г",
    roast: 2,
    process: "мытая",
    altitude: "1900–2100 м",
    varietal: "эирлум (heirloom)",
    notes: ["бергамот", "жасмин", "лимонная цедра"],
    description:
      "Классика спешелти из садов Гедео. Деликатная цветочная чашка с яркой цитрусовой кислотностью и долгим чайным послевкусием. Идеальна для воронки, кемекса и аэропресса.",
    acidity: 5,
    sweetness: 3,
    body: 2,
    badge: "Свежий лот",
    badgeTone: "olive",
    options: ["В зёрнах", "Помол под фильтр", "Помол под эспрессо"],
    defaultOption: 0,
    rating: 4.9,
    reviews: 127,
    image:
      "https://image.qwenlm.ai/generated-images/c5f763ed-7754-4662-b7b5-7fba9f78c9e2/_result.png",
  },
  {
    id: "colombia-huila",
    name: "Колумбия Уила",
    origin: "Колумбия",
    region: "Уила, Сан-Агустин",
    category: "beans",
    price: 1290,
    weight: "250 г",
    roast: 3,
    process: "мытая",
    altitude: "1650–1800 м",
    varietal: "катурра, кастильо",
    notes: ["карамель", "красное яблоко", "миндаль"],
    description:
      "Сбалансированный и понятный лот, который раскрывается в любом методе: от эспрессо до френч-пресса. Плотная сладость, мягкая кислотность и ореховое послевкусие.",
    acidity: 3,
    sweetness: 4,
    body: 4,
    badge: "Хит",
    badgeTone: "honey",
    options: ["В зёрнах", "Помол под эспрессо", "Помол под фильтр"],
    defaultOption: 0,
    rating: 4.8,
    reviews: 203,
    image:
      "https://image.qwenlm.ai/generated-images/3f2a0b29-fc4d-43a4-8d50-46c21be99fb9/_result.png",
  },
  {
    id: "kenya-nyeri",
    name: "Кения Ньери AA",
    origin: "Кения",
    region: "Ньери, кооператив Гатина",
    category: "beans",
    price: 1590,
    weight: "250 г",
    roast: 2,
    process: "мытая, двойная ферментация",
    altitude: "1750–1900 м",
    varietal: "SL28, SL34",
    notes: ["чёрная смородина", "грейпфрут", "тростниковый сахар"],
    description:
      "Микролот с аукциона Ньери. Сочная ягодная кислотность, сиропное тело и взрывная ароматика чёрной смородины. Кофе для тех, кто ищет в чашке характер.",
    acidity: 5,
    sweetness: 4,
    body: 3,
    badge: "Микролот",
    badgeTone: "brick",
    options: ["В зёрнах", "Помол под фильтр"],
    defaultOption: 0,
    rating: 4.9,
    reviews: 84,
    image:
      "https://image.qwenlm.ai/generated-images/307be72e-a0b7-41a2-affd-ffb0079b94c8/_result.png",
  },
  {
    id: "brazil-cerrado",
    name: "Бразилия Серрадо",
    origin: "Бразилия",
    region: "Серрадо, Минас-Жерайс",
    category: "beans",
    price: 1090,
    weight: "250 г",
    roast: 4,
    process: "натуральная",
    altitude: "950–1150 м",
    varietal: "мундо ново",
    notes: ["тёмный шоколад", "фундук", "пряности"],
    description:
      "Плотный и шоколадный — фундамент для эспрессо и капучино. Минимум кислотности, максимум тела. Уверенно пробивается через молоко и держит сладость.",
    acidity: 1,
    sweetness: 3,
    body: 5,
    options: ["В зёрнах", "Помол под эспрессо", "Помол под гейзер"],
    defaultOption: 0,
    rating: 4.7,
    reviews: 312,
    image:
      "https://image.qwenlm.ai/generated-images/2b309ea8-d83d-4bd3-abb1-f7428c57f5a9/_result.png",
  },
  {
    id: "drip-assortment",
    name: "Дрип-пакеты «Ассорти»",
    origin: "3 происхождения",
    region: "Эфиопия · Колумбия · Бразилия",
    category: "drip",
    price: 1490,
    weight: "10 × 12 г",
    roast: 3,
    process: "смешанные",
    altitude: "950–2100 м",
    varietal: "микс лотов недели",
    notes: ["шоколад", "цитрус", "карамель"],
    description:
      "Десять дрип-пакетов с кофе текущей обжарки: от цветочной Эфиопии до шоколадной Бразилии. Просто залейте 200 мл воды 92 °C — офисная чашка уровня кофейни.",
    acidity: 3,
    sweetness: 3,
    body: 3,
    badge: "Для офиса",
    badgeTone: "olive",
    options: ["Ассорти недели", "Только фильтр-лоты"],
    defaultOption: 0,
    rating: 4.8,
    reviews: 156,
    image:
      "https://image.qwenlm.ai/generated-images/4abbb534-f0ec-4887-83b1-feb3fc74a099/_result.png",
  },
  {
    id: "coldbrew-concentrate",
    name: "Колд-брю концентрат",
    origin: "Эфиопия",
    region: "на базе лота Иргачефф",
    category: "coldbrew",
    price: 990,
    oldPrice: 1190,
    weight: "500 мл · ~8 чашек",
    roast: 3,
    process: "натуральная",
    altitude: "1900–2100 м",
    varietal: "эирлум (heirloom)",
    notes: ["черника", "какао-бобы", "чернослив"],
    description:
      "20 часов холодной экстракции малого помола. Разбавьте водой 1:2 или молоком 1:1, добавьте лёд — готов плотный освежающий напиток без грамма горечи.",
    acidity: 2,
    sweetness: 4,
    body: 4,
    badge: "Сезон",
    badgeTone: "brick",
    options: ["Бутыль 500 мл"],
    defaultOption: 0,
    rating: 4.6,
    reviews: 98,
    image:
      "https://image.qwenlm.ai/generated-images/f3636182-dbd9-4d9a-9acc-c071766baf7c/_result.png",
  },
];

export const HERO_IMAGE =
  "https://image.qwenlm.ai/generated-images/ee3a0dee-93c5-489a-857f-31fced2b7d83/_result.png";

export function formatPrice(value: number): string {
  return `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;
}

/** Дата ближайшего прошлого понедельника — «день обжарки» */
export function lastRoastDate(): string {
  const d = new Date();
  const day = d.getDay(); // 0 = вс
  const diff = day === 0 ? 6 : day - 1;
  d.setDate(d.getDate() - diff);
  return new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long" }).format(d);
}
