import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  Calculator,
  Check,
  FileCheck2,
  GraduationCap,
  MapPin,
  MonitorPlay,
  Play,
  Quote,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { EnrollDialog } from "@/components/landing/EnrollDialog";
import { EXPERT, FORMATS, formatTenge, savings, type FormatId } from "@/lib/course";
import { cn } from "@/lib/utils";

const TITLE = "Кадровое делопроизводство с Мирой Касимовой — курс в Казахстане";
const DESCRIPTION =
  "Трудовое законодательство меняется. Курс по кадровому делопроизводству от практика с опытом 20+ лет: самостоятельно, онлайн с экспертом или офлайн в Актобе.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#changes", label: "Что меняется" },
  { href: "#audience", label: "Кому подойдёт" },
  { href: "#expert", label: "Эксперт" },
  { href: "#pricing", label: "Форматы и цены" },
  { href: "#reviews", label: "Отзывы" },
];

const PAINS = [
  "Не понимаете, какие именно нормы изменились и касается ли это вашей компании",
  "Работаете по старым шаблонам договоров и приказов — «как всегда делали»",
  "Боитесь проверки: не уверены, что документы в порядке",
  "Каждый спорный случай с сотрудником превращается в стресс и поиски в интернете",
];

const AUDIENCE = [
  {
    icon: GraduationCap,
    title: "Хотите новую профессию",
    text: "Кадровик нужен в каждой компании. Зайдёте в профессию с нуля — с понятной системой, а не обрывками из интернета, и сможете уверенно пройти собеседование.",
    result: "Результат: востребованная профессия и первые документы в портфолио",
  },
  {
    icon: Calculator,
    title: "Кадровик или бухгалтер, на которого «повесили» персонал",
    text: "Перестанете сомневаться в каждом приказе. Закроете пробелы, сверите свои документы с действующими требованиями и будете спокойно спать перед любой проверкой.",
    result: "Результат: порядок в документах и уверенность в своих решениях",
  },
  {
    icon: Briefcase,
    title: "Руководитель или фаундер",
    text: "Поймёте, где компания рискует деньгами и репутацией, какие документы обязаны быть и как проверить работу своего кадровика — без погружения в рутину.",
    result: "Результат: защита бизнеса от штрафов и трудовых споров",
  },
];

const OUTCOMES = [
  {
    icon: ScrollText,
    title: "Ясность по изменениям",
    text: "Разложим по полочкам, что изменилось в трудовом законодательстве РК и что именно нужно поправить в ваших документах.",
  },
  {
    icon: FileCheck2,
    title: "Документы без ошибок",
    text: "Приём, перевод, отпуск, увольнение — оформляете каждый шаг правильно и знаете, почему именно так.",
  },
  {
    icon: ShieldCheck,
    title: "Спокойствие при проверке",
    text: "Знаете, что должно быть в компании, где лежит и как выглядит. Проверка перестаёт быть катастрофой.",
  },
  {
    icon: Sparkles,
    title: "Система вместо хаоса",
    text: "Выстраиваете кадровый учёт так, чтобы он работал сам, а не держался на памяти одного человека.",
  },
];

// Example reviews: placeholders until the owner sends real ones.
const TEXT_REVIEWS = [
  {
    name: "Айгерим",
    role: "бухгалтер, ведёт кадры в ТОО",
    text: "Кадры мне добавили «в нагрузку», и я каждый приказ оформляла с дрожью. После курса у меня наконец-то система: понимаю, что делаю и почему.",
  },
  {
    name: "Данияр",
    role: "руководитель компании",
    text: "Шёл, чтобы понять, за что нас могут оштрафовать. Получил чёткий список того, что нужно привести в порядок, — и привели за месяц.",
  },
  {
    name: "Салтанат",
    role: "сменила профессию",
    text: "Пришла с нуля, боялась, что будет сухо и непонятно. Мира объясняет на живых примерах — на собеседовании отвечала уверенно.",
  },
  {
    name: "Гульнара",
    role: "специалист по кадрам",
    text: "Работаю в кадрах давно, но изменения в законах отслеживать не успевала. Здесь всё собрано в одном месте и объяснено человеческим языком.",
  },
];

const FAQ = [
  {
    q: "Я никогда не работал(а) в кадрах. Мне подойдёт?",
    a: "Да. Курс выстроен от простого к сложному: начинаем с основ и шаг за шагом доходим до уверенной самостоятельной работы.",
  },
  {
    q: "Чем отличаются три формата?",
    a: "Содержание курса одинаковое во всех форматах. Отличается способ обучения: самостоятельно по записям, вживую онлайн с экспертом в Zoom / Google Meet или очно в небольшой группе в Актобе.",
  },
  {
    q: "Я живу не в Актобе. Как учиться с экспертом?",
    a: "Выбирайте формат «Онлайн с экспертом» — занятия проходят в Zoom или Google Meet, подключиться можно из любого города.",
  },
  {
    q: "Учитываются ли последние изменения в законодательстве?",
    a: "Да, это главный фокус курса: разбираем, что изменилось и дополнилось в трудовом законодательстве РК и как это отразить в документах.",
  },
];

function Logo() {
  return (
    <a href="#top" className="flex min-w-0 items-center gap-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand shadow-glow">
        <FileCheck2 className="size-5 text-primary-foreground" aria-hidden />
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-display text-sm font-semibold">Кадры</span>
        <span className="block truncate text-xs text-muted-foreground">с Мирой Касимовой</span>
      </span>
    </a>
  );
}

function VideoSlot({ title, note, className }: { title: string; note: string; className?: string }) {
  return (
    <div
      className={cn(
        "relative grid aspect-video place-items-center overflow-hidden rounded-3xl bg-brand shadow-soft",
        className,
      )}
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,color-mix(in_oklab,var(--card)_45%,transparent),transparent_55%)]"
        aria-hidden
      />
      <div className="absolute inset-0 bg-foreground/20" aria-hidden />
      <div className="relative flex flex-col items-center gap-3 px-6 text-center text-primary-foreground">
        <span className="grid size-16 place-items-center rounded-full glass">
          <Play className="size-7 translate-x-0.5 fill-primary text-primary" aria-hidden />
        </span>
        <p className="font-display text-sm font-semibold sm:text-base">{title}</p>
        <p className="rounded-full bg-foreground/35 px-3 py-1 text-xs font-medium">{note}</p>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 className="mt-3 font-display text-2xl font-semibold leading-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-lg text-muted-foreground text-pretty">{text}</p>}
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [formatId, setFormatId] = useState<FormatId>("online");

  function enroll(id: FormatId) {
    setFormatId(id);
    setOpen(true);
  }

  return (
    <div id="top" className="relative overflow-x-clip">
      <header className="sticky top-0 z-40 glass">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 lg:flex lg:justify-between">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm font-semibold lg:flex" aria-label="Разделы">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-primary">
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => enroll("online")}
            className="shrink-0 rounded-full bg-strong px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
          >
            Записаться
          </button>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative bg-soft">
          <div
            className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-pink/50 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-24 bottom-0 size-96 rounded-full bg-sky/70 blur-3xl"
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-semibold text-accent-foreground">
                <AlertTriangle className="size-4 shrink-0" aria-hidden />
                Трудовое законодательство РК меняется
              </p>
              <h1 className="mt-6 font-display text-3xl font-semibold leading-[1.15] text-balance sm:text-5xl">
                Законы изменились. <span className="text-gradient">Ваши кадровые документы</span> —
                уже тоже?
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground text-pretty">
                Курс по кадровому делопроизводству от практика с опытом {EXPERT.years}+ лет.
                Разберётесь, что изменилось, что с этим делать и как оформлять документы так, чтобы
                к ним не было вопросов.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-2 rounded-full bg-strong px-7 py-4 text-base font-bold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
                >
                  Выбрать формат обучения
                  <ArrowRight className="size-5" aria-hidden />
                </a>
                <a
                  href="#expert"
                  className="inline-flex items-center gap-2 rounded-full glass px-7 py-4 text-base font-bold transition-colors hover:text-primary"
                >
                  <Play className="size-4 fill-current" aria-hidden />
                  Смотреть видео
                </a>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-3 gap-3">
                {[
                  { v: `${EXPERT.years}+ лет`, l: "практики эксперта" },
                  { v: "3 формата", l: "под ваш ритм жизни" },
                  { v: `от ${formatTenge(FORMATS[0]?.price ?? 0)}`, l: "стоимость курса" },
                ].map((s) => (
                  <div key={s.l} className="rounded-2xl glass p-4">
                    <dt className="font-display text-sm font-semibold sm:text-lg">{s.v}</dt>
                    <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.l}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative">
              <VideoSlot
                title={`${EXPERT.name}: о себе и о курсе`}
                note="Видео 5–8 минут · скоро здесь"
              />
              <div className="absolute -bottom-6 left-4 max-w-[16rem] rounded-2xl glass p-4 shadow-soft sm:-left-6">
                <p className="text-sm font-semibold">«Объясняю сложное кадровое право простым языком»</p>
                <p className="mt-1 text-xs text-muted-foreground">{EXPERT.name}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trigger */}
        <section id="changes" className="mx-auto max-w-6xl px-4 py-20">
          <SectionHeading
            eyebrow="Что происходит"
            title="В законы вносят изменения и дополнения — а работать по-старому уже нельзя"
            text="Большинство узнаёт об изменениях, когда уже случилась ошибка: спор с сотрудником, замечание при проверке, штраф. Узнаёте себя?"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
            <ul className="grid gap-3">
              {PAINS.map((pain) => (
                <li
                  key={pain}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-2xl border bg-card p-5"
                >
                  <AlertTriangle className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                  <span className="font-medium">{pain}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col justify-between rounded-3xl bg-strong p-8 text-primary-foreground shadow-soft">
              <div>
                <p className="font-display text-xl font-semibold leading-snug sm:text-2xl">
                  Ошибка в кадровых документах стоит дороже, чем обучение
                </p>
                <p className="mt-4 text-primary-foreground/90">
                  Штрафы, восстановление сотрудника через суд, выплаты за вынужденный прогул —
                  всего этого можно избежать, если один раз разобраться и выстроить систему.
                </p>
              </div>
              <a
                href="#pricing"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-card px-6 py-3.5 font-bold text-foreground transition-transform hover:-translate-y-0.5"
              >
                Хочу разобраться
                <ArrowRight className="size-5" aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* Audience */}
        <section id="audience" className="bg-soft">
          <div className="mx-auto max-w-6xl px-4 py-20">
            <SectionHeading eyebrow="Кому подойдёт" title="Этот курс — для вас, если вы…" />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {AUDIENCE.map((a) => (
                <article key={a.title} className="flex flex-col rounded-3xl glass p-7 shadow-soft">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand">
                    <a.icon className="size-6 text-primary-foreground" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug">{a.title}</h3>
                  <p className="mt-3 grow text-muted-foreground">{a.text}</p>
                  <p className="mt-5 border-t pt-4 text-sm font-semibold text-accent-foreground">
                    {a.result}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Expert */}
        <section id="expert" className="mx-auto max-w-6xl px-4 py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <VideoSlot
              title="Видеопрезентация эксперта и курса"
              note="Видео 5–8 минут · скоро здесь"
            />
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-primary">Ваш эксперт</p>
              <h2 className="mt-3 font-display text-2xl font-semibold leading-tight sm:text-4xl">
                {EXPERT.name}
              </h2>
              <p className="mt-2 text-lg font-semibold text-muted-foreground">{EXPERT.role}</p>
              <p className="mt-5 text-lg text-pretty">
                Более {EXPERT.years} лет в кадровом делопроизводстве. Не теоретик, а практик:
                знает, как документы выглядят в реальной компании, где чаще всего ошибаются и о чём
                спрашивают при проверках.
              </p>
              <ul className="mt-6 grid gap-3">
                {[
                  `${EXPERT.years}+ лет ежедневной практики в кадрах`,
                  "Объясняет на живых примерах, без канцелярита",
                  "Следит за каждым изменением в трудовом законодательстве РК",
                  `Ведёт онлайн-занятия и очные группы в городе ${EXPERT.city}`,
                ].map((item) => (
                  <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent">
                      <Check className="size-4 text-primary" aria-hidden />
                    </span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Outcomes */}
        <section id="program" className="bg-soft">
          <div className="mx-auto max-w-6xl px-4 py-20">
            <SectionHeading
              eyebrow="Что вы заберёте"
              title="После курса кадровые документы перестанут быть «тёмным лесом»"
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {OUTCOMES.map((o) => (
                <article key={o.title} className="rounded-3xl glass p-6">
                  <o.icon className="size-8 text-primary" aria-hidden />
                  <h3 className="mt-4 font-display text-base font-semibold">{o.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{o.text}</p>
                </article>
              ))}
            </div>
            <p className="mx-auto mt-8 max-w-2xl rounded-2xl border border-dashed border-primary/40 bg-card/60 p-4 text-center text-sm text-muted-foreground">
              Подробная программа курса по модулям появится здесь в ближайшее время.
            </p>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mx-auto max-w-6xl px-4 py-20">
          <SectionHeading
            eyebrow="Форматы и цены"
            title="Одна программа — три способа пройти"
            text="Содержание курса одинаковое. Выберите формат, в котором вам комфортнее учиться."
          />
          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
            {FORMATS.map((f) => {
              const featured = f.id === "online";
              const Icon = f.id === "self" ? MonitorPlay : f.id === "online" ? Video : MapPin;
              return (
                <article
                  key={f.id}
                  data-testid={`plan-${f.id}`}
                  className={cn(
                    "relative flex flex-col rounded-3xl border bg-card p-7",
                    featured && "border-transparent shadow-soft ring-3 ring-primary/60 lg:-translate-y-3",
                  )}
                >
                  {f.badge && (
                    <span className="absolute -top-3.5 left-7 rounded-full bg-strong px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-glow">
                      {f.badge}
                    </span>
                  )}
                  <span className="grid size-12 place-items-center rounded-2xl bg-soft">
                    <Icon className="size-6 text-primary" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold">{f.name}</h3>
                  <p className="mt-1 text-muted-foreground">{f.tagline}</p>

                  <div className="mt-6">
                    <p className="flex flex-wrap items-center gap-2">
                      <s className="text-lg text-muted-foreground">{formatTenge(f.oldPrice)}</s>
                      <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">
                        выгода {formatTenge(savings(f))}
                      </span>
                    </p>
                    <p className="mt-1 font-display text-3xl font-semibold text-gradient sm:text-4xl">
                      {formatTenge(f.price)}
                    </p>
                  </div>

                  <ul className="mt-6 grid grow content-start gap-3">
                    {f.features.map((feature) => (
                      <li
                        key={feature}
                        className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 text-sm"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => enroll(f.id)}
                    className={cn(
                      "mt-8 rounded-full px-6 py-3.5 text-base font-bold transition-transform hover:-translate-y-0.5",
                      featured
                        ? "bg-strong text-primary-foreground shadow-glow"
                        : "bg-secondary text-secondary-foreground",
                    )}
                  >
                    Записаться: {f.name}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="bg-soft">
          <div className="mx-auto max-w-6xl px-4 py-20">
            <SectionHeading
              eyebrow="Отзывы"
              title="Что говорят те, кто уже прошёл курс"
              text="Видео- и текстовые отзывы учеников."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <VideoSlot
                  key={n}
                  title={`Видеоотзыв ${n}`}
                  note="Скоро здесь"
                  className="aspect-[4/5] md:aspect-[4/5]"
                />
              ))}
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {TEXT_REVIEWS.map((r) => (
                <figure key={r.name} className="rounded-3xl glass p-7">
                  <Quote className="size-7 text-pink" aria-hidden />
                  <blockquote className="mt-3 text-lg text-pretty">{r.text}</blockquote>
                  <figcaption className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-brand font-display text-sm font-semibold text-primary-foreground">
                      {r.name.slice(0, 1)}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold">{r.name}</span>
                      <span className="block text-sm text-muted-foreground">{r.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Сейчас здесь примеры оформления — на их месте появятся настоящие отзывы учеников.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-4 py-20">
          <SectionHeading eyebrow="Вопросы" title="Отвечаем на частые вопросы" />
          <Accordion type="single" collapsible className="mt-10">
            {FAQ.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="text-base font-bold">{item.q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Final CTA */}
        <section className="px-4 pb-20">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-strong px-6 py-16 text-center text-primary-foreground shadow-soft sm:px-12">
            <div
              className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full bg-sky/50 blur-3xl"
              aria-hidden
            />
            <Users className="relative mx-auto size-10" aria-hidden />
            <h2 className="relative mx-auto mt-5 max-w-3xl font-display text-2xl font-semibold leading-tight text-balance sm:text-4xl">
              Законы уже изменились. Разберитесь сейчас — пока это не стало проблемой
            </h2>
            <p className="relative mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
              Выберите удобный формат и учитесь у практика с опытом {EXPERT.years}+ лет.
            </p>
            <button
              type="button"
              onClick={() => enroll("online")}
              className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-card px-8 py-4 text-base font-bold text-foreground transition-transform hover:-translate-y-0.5"
            >
              Записаться на курс
              <ArrowRight className="size-5" aria-hidden />
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row">
          <Logo />
          <p>© {EXPERT.name}. Курс по кадровому делопроизводству, Казахстан.</p>
        </div>
      </footer>

      <EnrollDialog
        open={open}
        formatId={formatId}
        onOpenChange={setOpen}
        onFormatChange={setFormatId}
      />
    </div>
  );
}
