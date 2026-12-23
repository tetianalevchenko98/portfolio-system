@AGENTS.md

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Робота з Git

- Уся робота в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Токени

Значення живуть лише в `@theme` у `src/app/globals.css`, шрифти підключені в `src/app/fonts.ts`. Стандартні кольори, розміри тексту й радіуси Tailwind скинуті.

- Кольори: `canvas`, `surface`, `line`, `accent`, `ink`, `ink-muted`, `danger`, `success`.
- Шрифти: `font-heading` (заголовки), `font-body` (решта).
- Розміри тексту: `text-caption` (разом з `uppercase`), `text-body`, `text-lead`, `text-button`, `text-label`, `text-title`, `text-heading`, `text-display`.
- Радіуси: `rounded-control` (кнопки, поля), `rounded-card` (картки).
- Пропорції: `aspect-cover`, `aspect-portrait`.
- Лише для сторінок, не для компонентів: `max-w-page`, відступ `section` (наприклад, `gap-section`).
- Відступи: тільки кроки 2, 3, 4, 6, 8 (8, 12, 16, 24, 32 px).
- Фото з аркою й контуром — одна прозора картинка з Figma, без радіусів у коді.

## Компоненти

Лежать у `src/components/`, історія поруч. Повний опис — на сторінці docs у Storybook.

- **Button** (`@/components/Button`): кнопка для дій і помітних переходів. `variant`: `primary` (за замовчуванням) або `secondary`; `size`: `md` (за замовчуванням) або `lg`. З `href` рендериться як посилання `<a>` з тим самим виглядом (`target`, `rel`, `download` передаються далі), `disabled` тоді немає. Без `href`: `disabled` разом з `disabledHint` (пояснення під кнопкою). `icon`: одноколірний SVG з `src/assets`, стоїть після тексту й бере його колір.
- **TextLink** (`@/components/TextLink`): другорядне текстове посилання. `href` обовʼязковий, решта атрибутів `a` передаються далі; для нової вкладки `target="_blank"` і `rel="noopener noreferrer"`. Для головного заклику бери `Button` з `href`.
- **LanguageSwitcher** (`@/components/LanguageSwitcher`): перемикач мови в шапці, один раз на сторінці, стоїть після кнопки «Написати». Відкриває список UA / PL / EN, закривається Escape. PL і EN поки вимкнені з поясненням «Переклад незабаром». `defaultOpen` потрібен лише для Storybook.
- **FormField** (`@/components/FormField`): однорядкове текстове поле з підписом над ним. `label` обовʼязковий; `error` разом з `errorText` (текст під полем); `disabled` (помилка тоді не показується). Решта атрибутів `input` передаються далі.
- **WorkCard** (`@/components/WorkCard`): картка роботи, уся є посиланням на її сторінку. Обовʼязкові `href`, `cover` (імпортована картинка з `src/assets`), `category`, `title`, `description`; `coverAlt` за замовчуванням порожній. Назва має рівень `h3`, тому картки стоять під заголовком `h2`. Інших посилань і кнопок усередину не клади.
- **Navigation** (`@/components/Navigation`): головне меню в шапці («Кейси», «Про мене», «Контакти»), один раз на сторінці. `active`: `cases`, `about` або `contacts`, за замовчуванням не заданий. Пункти ведуть на `/#cases`, `/#about`, `/#contacts`, тому секції головної мають такі `id`. На вузькому екрані згортається в кнопку «Меню»; притискається до правого краю свого місця.

## Правила

_Заповнимо далі._

## Посилання

- План сайту: `docs/Чернетка плану сайту-портфоліо.html`
