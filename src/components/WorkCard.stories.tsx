import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import coverEcoMealFarm from '@/assets/cover-ecomealfarm.png';
import coverRedesign from '@/assets/cover-sokrates-redesign.png';
import coverSokrates from '@/assets/cover-sokrates.png';
import { WorkCard } from './WorkCard';

const description = `
Картка роботи в списку кейсів: обкладинка, мітка категорії, назва, короткий опис і стрілка. Уся картка є посиланням на сторінку роботи.

### Параметри

- \`href\`: адреса сторінки роботи, обовʼязковий.
- \`cover\`: імпортована картинка з \`src/assets\`, пропорція \`aspect-cover\`, обовʼязковий.
- \`coverAlt\`: опис обкладинки, за замовчуванням порожній (картинка декоративна).
- \`category\`: мітка категорії, обовʼязковий.
- \`title\`: назва роботи, обовʼязковий.
- \`description\`: одне-два речення, обовʼязковий.

### Варіанти і стани

Варіант один. Картка займає всю ширину й висоту свого місця в сітці.

- **default**: фон \`surface\`, рамка \`line\`.
- **hover**: рамка й назва \`accent\`, стрілка зсувається праворуч (без анімації, якщо в системі зменшено рух).
- **focus**: контур \`accent\` з відступом, видно лише з клавіатури (10,6:1 на \`canvas\`).

Стану \`disabled\` немає: якщо сторінки роботи ще немає, картку не показуй.

### Токени

- Кольори: \`surface\`, \`line\`, \`accent\`, \`ink\`, \`ink-muted\`, \`canvas\` (підкладка обкладинки, поки картинка вантажиться).
- Текст: \`text-caption\`, \`text-title\` (\`font-heading\`), \`text-body\` (\`font-body\`).
- Радіус: \`rounded-card\`. Пропорція: \`aspect-cover\`.
- Відступи: кроки 2, 4, 6.

### Коли використовувати

- У списку робіт або кейсів, коли картка веде на окрему сторінку.
- Не використовуй для дій (для цього є \`Button\`) і для блоків без переходу.
- Не клади всередину інші посилання чи кнопки: уся картка вже посилання.
- Назва має рівень \`h3\`, тому став картки під заголовком секції \`h2\`.

### Як брати в код

\`\`\`tsx
import { WorkCard } from "@/components/WorkCard";
import cover from "@/assets/cover-sokrates.png";

<WorkCard
  href="/cases/sokrates"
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
    description: { control: 'text' },
    href: { control: 'text' },
  },
  args: {
    href: '#',
    cover: 'Sokrates' as unknown as typeof coverSokrates, // ключ із mapping
    coverAlt: '',
    category: 'Мобільний застосунок',
    title: 'Sokrates',
    description:
      'Застосунок для підготовки польських випускників до матури: дослідження, user flow, wireframes і UI.',
  },
  // Ширина як у картки в макеті (три в ряд).
  decorators: [
    (Story) => (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
