// Single source of truth for the course formats and their prices (KZT).

export type FormatId = "self" | "online" | "offline";

export interface CourseFormat {
  id: FormatId;
  name: string;
  tagline: string;
  /** Crossed-out price shown above the real one. */
  oldPrice: number;
  /** Price the customer actually pays. */
  price: number;
  badge?: string;
  features: string[];
}

export const EXPERT = {
  name: "Мира Касимова",
  role: "Эксперт по кадровому делопроизводству",
  years: 15,
  city: "Актобе",
};

export const FORMATS: CourseFormat[] = [
  {
    id: "self",
    name: "Самостоятельно",
    tagline: "Учитесь в своём темпе, когда удобно",
    oldPrice: 70_000,
    price: 49_000,
    features: [
      "Полная программа курса в записи",
      "Проходите уроки в любое время и с любого устройства",
      "Образцы кадровых документов, которые можно сразу брать в работу",
      "Разбор свежих изменений в трудовом законодательстве РК",
    ],
  },
  {
    id: "online",
    name: "Онлайн с экспертом",
    tagline: "Живые занятия с Мирой в Zoom и Google Meet",
    oldPrice: 190_000,
    price: 149_000,
    badge: "Выбирают чаще всего",
    features: [
      "Та же полная программа — но вживую, с экспертом",
      "Занятия в Zoom или Google Meet из любого города",
      "Разбираем именно ваши ситуации и документы",
      "Ответы на вопросы от практика с опытом более 15 лет",
    ],
  },
  {
    id: "offline",
    name: "Офлайн в Актобе",
    tagline: "Небольшая группа и максимум внимания",
    oldPrice: 220_000,
    price: 179_000,
    badge: "Мало мест",
    features: [
      "Та же полная программа — очно, в Актобе",
      "Небольшая группа: эксперт успевает поработать с каждым",
      "Практика на документах прямо на занятии",
      "Личное общение с Мирой и коллегами по профессии",
    ],
  },
];

export function formatTenge(amount: number): string {
  return `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0")}\u00A0₸`;
}

export function savings(format: CourseFormat): number {
  return format.oldPrice - format.price;
}

export function getFormat(id: FormatId): CourseFormat | undefined {
  return FORMATS.find((f) => f.id === id);
}
