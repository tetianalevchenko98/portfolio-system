import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { LanguageSwitcher } from './LanguageSwitcher';

const description = `
Перемикач мови сайту: кнопка з поточною мовою «UA», яка відкриває список UA / PL / EN поверх контенту.

### Параметри

- \`defaultOpen\`: \`false\` за замовчуванням. Відкриває список при першому показі, потрібен для перегляду стану.

### Варіанти і стани

Варіант один.

- **default**: текст \`ink\`, стрілка вниз.
- **hover**: фон \`surface\`, текст \`accent\`.
- **focus**: контур \`accent\` з відступом, видно лише з клавіатури (10,6:1 на \`canvas\`).
- **відкритий**: фон кнопки \`surface\`, текст \`accent\`, стрілка вгору. Поточна мова позначена фоном \`canvas\` і \`aria-current\`.
- **вимкнений пункт** (PL, EN): \`aria-disabled\`, текст \`ink-muted\`, під списком «Переклад незабаром», звʼязане через \`aria-describedby\`. Пункт лишається у фокусі, натискання нічого не робить.

Список закривають Escape (фокус повертається на кнопку), клік поза ним, вибір UA і перехід Tab далі по сторінці.

### Токени

- Кольори: \`ink\`, \`ink-muted\`, \`accent\`, \`surface\`, \`canvas\`, \`line\`.
- Текст: \`text-label\`, \`font-body\`; пояснення: \`text-body\`.
- Радіуси: \`rounded-control\` (кнопка й пункти), \`rounded-card\` (панель списку).
- Відступи: кроки 2, 3, 4.

### Коли використовувати

- Один раз на сторінці, у шапці.
- Не використовуй для вибору чогось, крім мови.

### Як брати в код

\`\`\`tsx
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

<LanguageSwitcher />
\`\`\`
`;

const meta = {
  title: 'Components/LanguageSwitcher',
  component: LanguageSwitcher,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: description } },
  },
  // Список відкривається вниз і вліво, тому кнопці потрібне місце. key перемальовує компонент при зміні Controls.
  render: (args) => (
    <div className="flex aspect-cover items-start justify-end">
      <LanguageSwitcher key={String(args.defaultOpen)} {...args} />
    </div>
  ),
  argTypes: {
    defaultOpen: { control: 'boolean' },
  },
  args: {
    defaultOpen: false,
  },
} satisfies Meta<typeof LanguageSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
