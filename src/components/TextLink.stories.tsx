import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TextLink } from './TextLink';

const description = `
Текстове посилання: перехід на іншу сторінку, секцію чи зовнішній сайт, коли кнопка була б занадто помітною.

### Параметри

- \`href\`: адреса, обовʼязкова. Внутрішня (починається з \`/\`) відкривається через \`Link\` з Next.js, решта (\`#id\`, \`mailto:\`, зовнішні) — звичайним \`a\`.
- \`children\`: текст посилання, обовʼязковий за змістом.
- \`target\`, \`rel\`: не задані за замовчуванням. Для нової вкладки передай \`target="_blank"\` і \`rel="noopener noreferrer"\`.
- Решта атрибутів \`a\` передаються далі. \`className\` і \`style\` не приймаються.

### Варіанти і стани

Варіант один.

- **default**: текст \`ink\`, підкреслений.
- **hover**: текст \`accent\`, лінія товстіша.
- **focus**: контур \`accent\` з відступом, видно лише з клавіатури (10,6:1 на \`canvas\`).

### Токени

- Кольори: \`ink\`, \`accent\`.
- Текст: \`text-label\`, \`font-body\`.

### Коли використовувати

- Другорядний перехід: поруч із заголовком секції, у тексті, у футері.
- Не використовуй для головного заклику: для цього є \`Button\` з \`href\`.
- Не використовуй для дій без переходу: для цього є \`Button\`.

### Як брати в код

\`\`\`tsx
import { TextLink } from "@/components/TextLink";

<TextLink href="https://www.behance.net/tetianalevchenko" target="_blank" rel="noopener noreferrer">
  Усі роботи на Behance →
</TextLink>
\`\`\`
`;

const meta = {
  title: 'Components/TextLink',
  component: TextLink,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    children: { control: 'text' },
    href: { control: 'text' },
    target: { control: 'select', options: ['_self', '_blank'] },
  },
  args: {
    children: 'Усі роботи на Behance →',
    href: '#cases',
    target: '_self',
  },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
