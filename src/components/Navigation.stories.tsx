import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Navigation } from './Navigation';

const description = `
Головна навігація сайту з шапки: імʼя-посилання (\`/\`), «Роботи» (\`/work\`), «Про мене» (\`/about\`), «Контакти» (\`/contact\`) і кнопка «Написати», що відкриває Telegram у новій вкладці. Внутрішні переходи йдуть через \`Link\`.

### Параметри

- \`children\`: перемикач мови. Стоїть після кнопки «Написати», а нижче \`lg\` перед кнопкою «Меню».
- \`defaultOpen\`: меню відкрите при першому показі. Лише для Storybook.

Активний пункт компонент визначає сам за адресою сторінки (\`usePathname\`): на \`/\` це імʼя, на \`/work\` і сторінках кейсів «Роботи», на \`/about\` «Про мене», на \`/contact\` «Контакти».

### Варіанти і стани

- **default**: текст \`ink\`, без підкреслення.
- **hover**: текст \`accent\` і підкреслення (імʼя: лише \`accent\`).
- **focus**: контур \`accent\`, видно лише з клавіатури.
- **активний**: текст \`accent\`, постійне підкреслення й \`aria-current="page"\` (на сторінці кейсу пункт «Роботи» має \`aria-current="true"\`).
- **disabled**: не потрібен. Пункти є посиланнями, а кнопку «Меню» ніколи не вимикають.

### Вузький екран (нижче \`lg\`, 1024 px)

Замість пунктів стоїть кнопка з іконкою та доступною назвою «Меню» (патерн disclosure: \`aria-expanded\`, \`aria-controls\`). Відкрите меню лежить поверх вмісту, після пунктів у ньому кнопка «Написати». Enter і пробіл відкривають і закривають, Tab і Shift+Tab ходять по пунктах. Меню закривається клавішею Escape (фокус повертається на кнопку), повторним натисканням, натисканням будь-якого пункту, зміною адреси або переходом Tab за межі меню. Поле натискання кнопки й пунктів не менше 44×44 px.

### Токени

- Кольори: \`ink\`, \`ink-muted\`, \`accent\`, \`surface\`, \`line\`.
- Текст: \`text-label\`, \`text-title\`, \`font-heading\`, \`font-body\`.
- Радіуси: \`rounded-control\`, \`rounded-card\` (відкрите меню).
- Відступи: кроки 2, 3, 4.

### Коли використовувати

- У шапці сайту, один раз на сторінці.
- Не використовуй для дій (для цього є Button) і для посилань усередині тексту.

### Як брати в код

\`\`\`tsx
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Navigation } from "@/components/Navigation";

<Navigation>
  <LanguageSwitcher />
</Navigation>
\`\`\`
`;

const at = (pathname: string) => ({ nextjs: { appDirectory: true, navigation: { pathname } } });

const meta = {
  title: 'Components/Navigation',
  component: Navigation,
  tags: ['autodocs'],
  parameters: {
    ...at('/'),
    docs: { description: { component: description } },
  },
  argTypes: {
    children: { control: false },
    defaultOpen: { control: false },
  },
  args: { children: <LanguageSwitcher /> },
  // Текст під меню показує, що відкрите меню лягає поверх вмісту.
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-4">
        <Story />
        <p>Вміст сторінки під шапкою. На вузькому екрані відкрите меню лежить поверх цього тексту й не зсуває його.</p>
        <p>Щоб перевірити, відкрийте меню, а потім натисніть Escape.</p>
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

// Кнопка «Меню» видна лише нижче lg, тому історії меню показуємо на вузькому екрані.
const narrow = { viewport: { value: 'mobile2', isRotated: false } };

export const Home: Story = { name: 'Активний пункт: /' };

export const Work: Story = { name: 'Активний пункт: /work', parameters: at('/work') };

export const WorkCase: Story = { name: 'Активний пункт: сторінка кейсу', parameters: at('/work/sokrates') };

export const About: Story = { name: 'Активний пункт: /about', parameters: at('/about') };

export const Contact: Story = { name: 'Активний пункт: /contact', parameters: at('/contact') };

export const MenuClosed: Story = { name: 'Меню закрите', globals: narrow };

export const MenuOpen: Story = { name: 'Меню відкрите', args: { defaultOpen: true }, globals: narrow };
