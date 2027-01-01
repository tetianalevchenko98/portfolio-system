@AGENTS.md

## Проєкт і стек

Сайт-портфоліо UI/UX-дизайнерки Тетяни Левченко з власною дизайн-системою. Мова інтерфейсу — українська (`lang="uk"`).

- Next.js 16 (App Router, `cacheComponents`), React 19, TypeScript.
- Tailwind CSS 4: токени в `@theme` у `src/app/globals.css`, `tailwind.config` немає.
- Storybook 11 (`@storybook/nextjs-vite`, аддони docs і a11y).
- Анімації: GSAP (`gsap`, `@gsap/react`), див. розділ «Анімації».
- CMS Keystatic: на живому сайті GitHub-режим (репозиторій `tetianalevchenko98/portfolio-system`, збереження в `main`), локально — файли на диску; GitHub-режим локально: `NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev`.
- Команди: `npm run dev`, `npm run build`, `npm run lint`, `npm run storybook`.

## Keystatic і кейси

- Адмінка: http://localhost:3000/keystatic (`npm run dev`), інтерфейс і підписи полів — англійською, простою мовою.
- Конфіг: `keystatic.config.ts` у корені, колекція `work`.
- Кейси: `src/content/work/<slug>/index.mdoc` (поля у frontmatter, нижче текст кейсу в Markdoc).
- Картинки кейсів: `public/images/work/<slug>/` (обкладинка, OG і картинки з тексту). Теку з slug Keystatic додає сам, у шляхах конфігу `{slug}` не пиши.
- «Порядок» не має повторюватися: про повтор попереджає `scripts/check-work-order.mts` на початку `npm run build`, збірка при цьому не зупиняється (сама адмінка повтору не помітить).
- Превʼю чернеток: кнопка «Preview» в адмінці → `/api/preview?slug=…` вмикає Draft Mode. У ньому кейси для сайту (`getWork`, `getWorkCase`) читаються з GitHub (локальний режим — з диска) токеном з cookie Keystatic; `getPublishedWork` чернеток не віддає ніколи.
- Маршрути: сайт — `src/app/(site)/`, адмінка — `src/app/(keystatic)/`, API — `src/app/api/keystatic/`. Кореневих layout два, тому 404 для невідомих адрес — `src/app/global-not-found.tsx`.

## Робота з Git

- Уся робота в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Кольори

Стандартну палітру Tailwind скинуто. Значення живуть лише в `@theme`.

| Токен | Для чого | Приклад |
| --- | --- | --- |
| `canvas` | фон сторінки, підкладка обкладинки, поточна мова в списку | `bg-canvas` |
| `surface` | картки, поля, випадні меню, текст на головній кнопці | `bg-surface`, `text-surface` |
| `line` | розділювачі, рамки карток і меню, фон вимкнених поля та головної кнопки | `border-line`, `bg-line` |
| `accent` | головна кнопка, hover, контур фокусу, активний пункт меню | `bg-accent`, `text-accent` |
| `ink` | основний текст, hover головної кнопки й поля | `text-ink`, `bg-ink` |
| `ink-muted` | приглушений і вимкнений текст, межі другорядних кнопок і полів | `text-ink-muted`, `border-ink-muted` |
| `danger` | помилка поля | `border-danger`, `text-danger` |
| `success` | індикатор статусу «Відкрита до роботи» | `bg-success` |

Межі полів і кнопок без заливки — `ink-muted`, не `line` (контраст).

## Типографіка

Шрифти підключені в `src/app/fonts.ts`: `font-heading` (Playfair Display, заголовки й логотип), `font-body` (Manrope, решта).

Висота рядка, жирність і трекінг уже входять у токен розміру.

| Клас | Розмір | Для чого |
| --- | --- | --- |
| `text-display` | 58px | головний заголовок на ширині від `lg` |
| `text-heading` | 36px | заголовки секцій, головний заголовок нижче `lg` |
| `text-title` | 24px | назви карток, логотип |
| `text-lead` | 17px | підзаголовок, значення в полі |
| `text-button` | 17px | кнопки |
| `text-label` | 15px | меню, перемикач мови, посилання, підписи полів |
| `text-body` | 15px | основний текст, пояснення й помилки |
| `text-caption` | 12px | мітки, завжди з `uppercase` |

Приклад: `font-heading text-heading lg:text-display`.

## Відступи, радіуси й пропорції

- Відступи: `2` = 8px, `3` = 12px, `4` = 16px, `6` = 24px, `8` = 32px (`p-6`, `gap-2`, `mt-2`).
- Радіуси: `rounded-control` (кнопки, однорядкові поля, пункти меню), `rounded-card` (картки, випадні меню, багаторядкове поле).
- Пропорції: `aspect-cover` (8/3, обкладинка картки), `aspect-portrait` (9/11, фото з аркою).
- Розкладка сторінки: `max-w-page` (1280px), `section` (48px, наприклад `gap-section`, `pt-section`).
- Фото з аркою й контуром — одна прозора картинка з Figma, без радіусів у коді.

## Компоненти

Лежать у `src/components/`, історія поруч (`Button.stories.tsx`). Імпорт: `@/components/<Назва>`. Повний опис — на сторінці docs у Storybook. `className` і `style` компоненти не приймають.

| Компонент | Варіанти й параметри | Стани |
| --- | --- | --- |
| `Button` — дії та помітні переходи | `variant`: `primary` (типово), `secondary`; `size`: `md` (типово), `lg`; `icon` (напр. `<IconDownload />`); з `href` стає посиланням (`/...` через `Link`, решта `<a>`) | default, hover, focus, active; `disabled` + `disabledHint` (лише без `href`), `fullWidth` |
| `TextLink` — другорядне посилання | `href` обовʼязковий | default, hover, focus |
| `FormField` — поле форми | `label` обовʼязковий; `multiline` (багаторядкове, для повідомлення; `rows`, типово 5); `error` + `errorText` (префікс «Помилка:» для скринрідерів додається сам); `hint` (підказка під полем, поки немає помилки); `id` (для посилань зі зведення помилок); `autoComplete` | default, hover, focus, active, disabled, помилка (у вимкненому не показується) |
| `WorkCard` — картка-посилання на роботу | `href`, `category`, `title`, `description` обовʼязкові; `cover` (вписується без обрізання), `coverAlt`, `tags`; `target="_blank"` (`rel` додається сам) | default, hover, focus, active |
| `Navigation` — ім'я, головне меню й «Написати» | `children` (перемикач мови); `defaultOpen` (лише для Storybook); активний пункт визначає сам через `usePathname` | default, hover, focus, активний (`aria-current="page"`); нижче `lg` — кнопка-іконка «Меню» (disclosure), «Написати» всередині меню |
| `LanguageSwitcher` — мова UA / PL / EN | `defaultOpen` (лише для Storybook) | default, hover, focus, відкритий; PL і EN вимкнені («Переклад незабаром») |

- `Navigation` і `LanguageSwitcher` — по одному на сторінку, у шапці: `<Navigation><LanguageSwitcher /></Navigation>`; перемикач стоїть після кнопки «Написати», а нижче `lg` — перед кнопкою «Меню».
- Меню веде: ім'я → `/`, «Роботи» → `/work` (активний і на сторінках кейсів), «Про мене» → `/about`, «Контакти» → `/contact`; «Написати» → Telegram у новій вкладці.
- `WorkCard` має `h3`, тому стоїть під `h2`; інших посилань і кнопок усередину не клади.
- Для нової вкладки: `target="_blank"` і `rel="noopener noreferrer"`.

## Анімації

- Перед будь-якою роботою з рухом, переходами чи станами прочитай скіл `animations` (`.claude/skills/animations/SKILL.md`).
- Після переходу на іншу сторінку й повернення всі блоки мають бути видно: анімація не лишає їх прозорими.
- Для анімацій використовуємо лише GSAP. `framer-motion` і `motion` не встановлюємо.
- Плагіни реєструються в одному файлі — `src/lib/gsap.ts`. `gsap`, `ScrollTrigger` і `useGSAP` імпортуй з `@/lib/gsap`, не з пакетів; новий плагін додавай туди ж.
- Код анімацій живе в клієнтських компонентах (`"use client"`) і пишеться через `useGSAP` зі `scope` (ref на контейнер), щоб анімації прибиралися самі.
- Поважай `prefers-reduced-motion`: зі зменшеним рухом сайт не рухається. Жодних зсувів і масштабування (`motion-safe:` у Tailwind, `gsap.matchMedia()` у GSAP), розкриття фото, малювання ліній і паралакса — такі елементи лише проявляються або видно одразу. Плавне проявлення (`opacity`) і crossfade між сторінками лишаються.
- Рух сторінок робить одна обгортка `src/components/motion/Motion.tsx`: серверна розмітка лише ставить атрибути `data-hero` (перший екран), `data-reveal` / `data-reveal-children` (поява при скролі), `data-parallax` (фото). Заголовки ділить на слова `Words`. Нові блоки на сторінках позначай тими самими атрибутами. Це не компоненти системи, історій вони не потребують.
- Next ховає попередню сторінку, а не видаляє її, тому перший екран (`data-hero`) виходить при кожному відкритті, а показаний при скролі елемент отримує `data-revealed` і вдруге не анімується.
- Перехід між сторінками — crossfade через `<ViewTransition>` з React (`src/components/motion/PageTransition.tsx`, стилі в `globals.css`), без налаштувань у `next.config`. Шапка в перетіканні участі не бере.
- Анімуй `transform` і `opacity` (`x`, `y`, `scale`, `autoAlpha`), а не розміри й відступи.
- Скіли GSAP лежать у `.agents/skills/` (посилання в `.claude/skills/`).

Переходи станів (кнопки, картки, поля) — лише класами Tailwind, 150–300 мс, без GSAP; контур фокуса зʼявляється одразу.

## Форма заявки

- Компонент `src/components/sections/ContactForm.tsx` (на головній у секції `id="contacts"`, на `/contact` у `id="contact-form"`) викликає Server Action `sendApplication` з `src/app/actions.ts`: перевірка полів, пастка для ботів, надсилання листа.
- Лист надсилається через Resend (`resend.emails.send()`), клієнт створюється всередині серверної функції.
- Ключ — у змінній `RESEND_API_KEY`: локально в `.env.local`, на сайті в налаштуваннях Vercel. У код ключ не записуємо.
- Файли `.env*` не читаємо.

## Правила

- Кольори, розміри тексту, радіуси й пропорції — тільки з токенів.
- Класи кольорів, розмірів тексту й радіусів, яких немає в `@theme` (`text-white`, `bg-black`, `text-sm`, `rounded-lg`), не використовуй.
- Відступи в компонентах — тільки кроки 2, 3, 4, 6, 8 (8, 12, 16, 24, 32px).
- `max-w-page` і `section` — тільки на сторінках і в layout.
- Довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`, `text-[#...]`) заборонені.
- Нових кольорів не додавай.
- Готові компоненти використовуй замість нових.
- Шапка і футер — лише в `src/app/(site)/layout.tsx`, сторінки їх не повторюють.
- Ширини курсу в класах Tailwind: 375 — без префікса, 768 — `md:`, 1024 — `lg:`, 1440 — `xl:` (діє від 1280). `sm:` і `2xl:` не використовуй.
- Секції сторінок лежать у `src/components/sections/`. Це не компоненти системи, історій у Storybook вони не потребують.
- Кожен інтерактивний елемент має стани default, hover, focus, disabled, а поле форми ще й помилку. Виняток: disabled не потрібен посиланням (недоступне посилання не показують) і кнопкам-перемикачам, бо їх ніколи не вимикають: «Меню» в `Navigation`, кнопка мови в `LanguageSwitcher`.
- Вимкнена кнопка — через `aria-disabled` (не `disabled`), з поясненням, звʼязаним через `aria-describedby`.
- Картинки інтерфейсу лежать в `src/assets/` (картинки кейсів з Keystatic — у `public/images/work/`) і імпортуються: `import cover from "@/assets/cover-sokrates.png"`.
- Іконки — вбудовані SVG з `fill`/`stroke="currentColor"` у `src/components/icons.tsx`, не маски й не файли.
- Після змін у компоненті онови його історію й документацію в Storybook. Після змін у `@theme` — сторінку `src/foundations/Tokens.mdx`.

## Посилання

- План сайту: [docs/Чернетка плану сайту-портфоліо.html](docs/Чернетка%20плану%20сайту-портфоліо.html)
- Опис головної сторінки (секції, тексти, поведінка на 375–1440): [docs/homepage.md](docs/homepage.md)
- Спільне для всіх сторінок (навігація і футер): [docs/layout.md](docs/layout.md).
- Опис сторінки «Контакти» (`/contact`): [docs/contact.md](docs/contact.md).
- Опис сторінок «Роботи» (`/work`) і кейсу (`/work/[slug]`): [docs/work.md](docs/work.md).
- Опис сторінки «Про мене» (`/about`): [docs/about.md](docs/about.md). Має перевагу над планом сайту.
- Storybook: https://portfolio-system-psi-three.vercel.app/storybook/, локально http://localhost:6006 (`npm run storybook`).
