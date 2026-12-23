import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type { StaticImageData } from 'next/image';
import type { ComponentType } from 'react';
import iconDownload from '../assets/icon-download.svg';
import { Button } from './Button';

const description = `
Кнопка дизайн-системи. Без \`href\` це кнопка для дій (надіслати форму, відкрити щось). З \`href\` це посилання \`<a>\` з тим самим виглядом.

### Параметри

- \`children\`: текст кнопки, обовʼязковий за змістом.
- \`variant\`: \`primary\` (за замовчуванням) або \`secondary\`.
- \`size\`: \`md\` звичайний (за замовчуванням) або \`lg\` великий.
- \`href\`: не заданий за замовчуванням. Якщо заданий, компонент рендериться як \`<a>\`; атрибути посилання (\`target\`, \`rel\`, \`download\`) передаються далі.
- \`icon\`: не задана за замовчуванням. Одноколірний SVG з \`src/assets\`, стоїть після тексту й бере його колір.
- \`disabled\`: \`false\` за замовчуванням. Лише для кнопки: разом з \`href\` не передається.
- \`disabledHint\`: пояснення під вимкненою кнопкою. Передавай його щоразу, коли кнопка може бути вимкненою.
- \`type\`: \`button\` за замовчуванням, для форми \`submit\`.
- Решта атрибутів \`button\` або \`a\` (\`onClick\`, \`aria-label\` тощо) передаються далі. \`className\` і \`style\` не приймаються.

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
- Іконка: \`size-4\`, відстань від тексту \`gap-2\`.
- Відступи: кроки 2, 4, 6, 8.

### Коли використовувати

- \`primary\`: одна головна дія в блоці.
- \`secondary\`: дія поруч із головною або менш важлива.
- З \`href\`: помітний заклик кудись перейти або завантажити файл.
- Для посилання всередині тексту чи поруч із заголовком бери \`TextLink\`.
- Посилання не вимикають: якщо перехід недоступний, не показуй його.

### Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button";
import iconDownload from "@/assets/icon-download.svg";

<Button size="lg" onClick={openForm}>Написати мені</Button>

<Button href="#contacts" variant="secondary" icon={iconDownload}>Завантажити CV</Button>

<Button type="submit" disabled={!isReady} disabledHint="Заповніть усі поля, щоб надіслати.">
  Надіслати
</Button>
\`\`\`
`;

type StoryArgs = {
  children: string;
  variant: 'primary' | 'secondary';
  size: 'md' | 'lg';
  href: string;
  icon?: StaticImageData;
  disabled: boolean;
  disabledHint: string;
};

const meta: Meta<StoryArgs> = {
  title: 'Components/Button',
  component: Button as unknown as ComponentType<StoryArgs>,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: description } },
  },
  // Порожній href означає кнопку, заповнений: посилання (без disabled).
  render: ({ href, disabled, disabledHint, ...args }) =>
    href ? <Button {...args} href={href} /> : <Button {...args} disabled={disabled} disabledHint={disabledHint} />,
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary'] },
    size: { control: 'select', options: ['md', 'lg'] },
    href: { control: 'text' },
    icon: { control: 'select', options: ['none', 'download'], mapping: { none: undefined, download: iconDownload } },
    disabled: { control: 'boolean' },
    disabledHint: { control: 'text' },
    children: { control: 'text' },
  },
  args: {
    children: 'Написати мені',
    variant: 'primary',
    size: 'md',
    href: '',
    disabled: false,
    disabledHint: 'Форма тимчасово недоступна.',
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

export const Playground: Story = {};
