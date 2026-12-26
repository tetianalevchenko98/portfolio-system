import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Navigation } from './Navigation';

const description = `
Головне меню сайту з шапки: «Кейси», «Про мене», «Контакти». Пункти ведуть до секцій головної сторінки. На вузькому екрані в меню є ще кнопка «Написати».

### Параметри

- \`active\`: \`cases\`, \`about\` або \`contacts\`. За замовчуванням не заданий: жоден пункт не виділений.

Пункти та їхні адреси (\`/#cases\`, \`/#about\`, \`/#contacts\`) задані в компоненті. На головній секції повинні мати такі самі \`id\`.

### Варіанти і стани

- **default**: текст \`ink\`, без підкреслення.
- **hover**: текст \`accent\` і підкреслення.
- **focus**: контур \`accent\` навколо пункту, видно лише з клавіатури (10,6:1 на \`canvas\`).
- **активний**: текст \`accent\`, постійне підкреслення й \`aria-current="location"\`.
- **вузький екран** (вужче за точку \`lg\`, 1024 px): замість пунктів кнопка «Меню». У меню після пунктів стоїть кнопка «Написати» (\`Button\`, \`secondary\`), веде на \`/#contacts\`; від \`lg\` її в меню немає, бо вона стоїть у шапці. Відкрите меню лежить поверх вмісту і не зсуває сторінку. Закривається клавішею Escape (фокус повертається на кнопку), повторним натисканням на кнопку, вибором пункту або переходом клавішею Tab за межі меню.

### Токени

- Кольори: \`ink\`, \`ink-muted\`, \`accent\`, \`surface\`, \`line\`.
- Текст: \`text-label\`, \`font-body\`.
- Радіуси: \`rounded-control\` (пункти, кнопка), \`rounded-card\` (відкрите меню).
- Відступи: кроки 2, 3, 4.

### Коли використовувати

- У шапці сайту, один раз на сторінці.
- Не використовуй для дій (для цього є Button) і для посилань усередині тексту.

### Як брати в код

Компонент притискається до правого краю свого місця: відкрите меню розгортається вліво від кнопки.

\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation />

<Navigation active="cases" />
\`\`\`
`;

const meta = {
  title: 'Components/Navigation',
  component: Navigation,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    active: {
      control: 'select',
      options: ['none', 'cases', 'about', 'contacts'],
      mapping: { none: undefined },
    },
  },
  args: { active: 'cases' },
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

export const Playground: Story = {};
