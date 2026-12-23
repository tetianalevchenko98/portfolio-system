import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from './Button';

const description = `
Кнопка для дій: написати, надіслати форму, відкрити щось на тій самій сторінці.

### Параметри

- \`children\`: текст кнопки, обовʼязковий за змістом.
- \`variant\`: \`primary\` (за замовчуванням) або \`secondary\`.
- \`size\`: \`md\` звичайний (за замовчуванням) або \`lg\` великий.
- \`disabled\`: \`false\` за замовчуванням.
- \`disabledHint\`: пояснення під вимкненою кнопкою. Передавай його щоразу, коли кнопка може бути вимкненою.
- \`type\`: \`button\` за замовчуванням, для форми \`submit\`.
- Решта атрибутів \`button\` (\`onClick\`, \`aria-label\` тощо) передаються далі. \`className\` і \`style\` не приймаються.

### Варіанти і стани

- \`primary\`: заливка \`accent\`, текст \`surface\` (контраст 11,9:1).
- \`secondary\`: без заливки, межа \`ink-muted\` (6,5:1 на \`canvas\`), текст \`ink\`.
- **hover**: \`primary\` темніє до \`ink\`; \`secondary\` отримує фон \`surface\`, межу й текст \`accent\`.
- **focus**: контур \`accent\` з відступом від кнопки, видно лише з клавіатури (10,6:1 на \`canvas\`).
- **disabled**: \`aria-disabled\`, а не атрибут \`disabled\`. Кнопка лишається у фокусі, натискання нічого не робить, пояснення звʼязане через \`aria-describedby\`.

### Токени

- Кольори: \`accent\`, \`surface\`, \`ink\`, \`ink-muted\`, \`line\`.
- Текст: \`text-button\`, \`font-body\`; пояснення: \`text-body\`.
- Радіус: \`rounded-control\`.
- Відступи: кроки 2, 4, 6, 8.

### Коли використовувати

- \`primary\`: одна головна дія в блоці.
- \`secondary\`: дія поруч із головною або менш важлива.
- Не використовуй для переходу на іншу сторінку: для цього є посилання.

### Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button";

<Button size="lg" onClick={openForm}>Написати мені</Button>

<Button type="submit" disabled={!isReady} disabledHint="Заповніть усі поля, щоб надіслати.">
  Надіслати
</Button>
\`\`\`
`;

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary'] },
    size: { control: 'select', options: ['md', 'lg'] },
    disabled: { control: 'boolean' },
    disabledHint: { control: 'text' },
    children: { control: 'text' },
  },
  args: {
    children: 'Написати мені',
    variant: 'primary',
    size: 'md',
    disabled: false,
    disabledHint: 'Форма тимчасово недоступна.',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
