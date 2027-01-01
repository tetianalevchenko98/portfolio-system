import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import coverEcoMealFarm from '@/assets/cover-ecomealfarm.png';
import coverRedesign from '@/assets/cover-sokrates-redesign.png';
import coverSokrates from '@/assets/cover-sokrates.png';
import { WorkCard } from './WorkCard';

const description = `
Картка роботи в списку кейсів: обкладинка, мітка, назва, теги, короткий опис і стрілка. Уся картка є посиланням на сторінку роботи.

### Параметри

- \`href\`: адреса сторінки роботи, обовʼязковий.
- \`target\`: \`_blank\` відкриває роботу в новій вкладці, за замовчуванням не задано.
- \`rel\`: для \`_blank\` сам стає \`noopener noreferrer\`, вказувати не треба.
- \`cover\`: імпортована картинка або \`{ src, width, height }\` зі справжніми розмірами. Вписується в рамку \`aspect-cover\` цілком, без обрізання. Без неї картка без картинки.
- \`coverAlt\`: опис обкладинки, за замовчуванням порожній (картинка декоративна).
- \`category\`: мітка над назвою (категорія або «роль · рік»), обовʼязковий.
- \`tags\`: список коротких тем, необовʼязковий.
- \`title\`: назва роботи, обовʼязковий.
- \`description\`: одне-два речення, обовʼязковий.

### Варіанти і стани

Варіант один. Картка займає всю ширину й висоту свого місця в сітці.

- **default**: фон \`surface\`, рамка \`line\`.
- **hover**: рамка й назва \`accent\`, стрілка зсувається праворуч (якщо в системі зменшено рух, лишається на місці).
- **focus**: контур \`accent\` з відступом, видно лише з клавіатури (10,6:1 на \`canvas\`). Зʼявляється одразу, без переходу.
- **active** (натискання): фон \`canvas\`, рамка \`accent\`, картка трохи меншає (99%).
- Переходи тривають 200 мс; якщо в системі зменшено рух, їх і зменшення немає.

Стану \`disabled\` немає: якщо сторінки роботи ще немає, картку не показуй.

### Токени

- Кольори: \`surface\`, \`line\`, \`accent\`, \`ink\`, \`ink-muted\`, \`canvas\` (підкладка обкладинки, поки картинка вантажиться).
- Текст: \`text-caption\`, \`text-title\` (\`font-heading\`), \`text-body\` (\`font-body\`).
- Радіуси: \`rounded-card\`, \`rounded-control\` (теги). Пропорція: \`aspect-cover\`.
- Відступи: кроки 2, 3, 4, 6.

### Коли використовувати

- У списку робіт або кейсів, коли картка веде на окрему сторінку.
- Не використовуй для дій (для цього є \`Button\`) і для блоків без переходу.
- Не клади всередину інші посилання чи кнопки: уся картка вже посилання.
- Для зовнішньої сторінки (наприклад Behance) додай \`target="_blank"\`.
- Назва має рівень \`h3\`, тому став картки під заголовком секції \`h2\`.

### Як брати в код

\`\`\`tsx
import { WorkCard } from "@/components/WorkCard";
import cover from "@/assets/cover-sokrates.png";

<WorkCard
  href="/work/sokrates"
  cover={cover}
  category="Мобільний застосунок"
  title="Sokrates"
  description="Застосунок для підготовки польських випускників до матури."
/>

// Зовнішня робота в новій вкладці
<WorkCard
  href="https://www.behance.net/gallery/241516621/Education-App"
  target="_blank"
  cover={cover}
  category="Мобільний застосунок"
  title="Sokrates"
  description="Застосунок для підготовки польських випускників до матури."
/>
\`\`\`
`;

const covers = {
  Sokrates: coverSokrates,
  'Sokrates Redesign': coverRedesign,
  EcoMealFarm: coverEcoMealFarm,
};

const meta = {
  title: 'Components/WorkCard',
  component: WorkCard,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    cover: { control: 'select', options: Object.keys(covers), mapping: covers },
    coverAlt: { control: 'text' },
    category: { control: 'text' },
    title: { control: 'text' },
    tags: { control: 'object' },
    description: { control: 'text' },
    href: { control: 'text' },
    target: {
      control: 'inline-radio',
      options: ['та сама вкладка', '_blank'],
      mapping: { 'та сама вкладка': undefined, _blank: '_blank' },
    },
    rel: { control: false },
  },
  args: {
    href: '#',
    cover: 'Sokrates' as unknown as typeof coverSokrates, // ключ із mapping
    coverAlt: '',
    category: 'Мобільний застосунок',
    title: 'Sokrates',
    tags: ['Mobile', 'EdTech'],
    description:
      'Застосунок для підготовки польських випускників до матури: дослідження, user flow, wireframes і UI.',
  },
  // Ширина як у картки в макеті (три в ряд).
  decorators: [
    (Story) => (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
