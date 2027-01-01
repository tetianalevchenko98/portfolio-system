import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type { ComponentType, ReactNode } from 'react';
import { Button } from './Button';
import { IconDownload } from './icons';

const description = `
Кнопка дизайн-системи. Без \`href\` це кнопка для дій (надіслати форму, відкрити щось). З \`href\` це посилання з тим самим виглядом: внутрішні адреси (\`/...\`) переходять через \`Link\` з Next.js без перезавантаження, а якорі, пошта й зовнішні сайти відкриваються звичайним \`<a>\`.

### Параметри

- \`children\`: текст кнопки, обовʼязковий за змістом.
- \`variant\`: \`primary\` (за замовчуванням) або \`secondary\`.
- \`size\`: \`md\` звичайний (за замовчуванням) або \`lg\` великий.
- \`href\`: не заданий за замовчуванням. Якщо заданий, компонент рендериться як посилання; атрибути посилання (\`target\`, \`rel\`, \`download\`) передаються далі.
- \`icon\`: не задана за замовчуванням. Вбудований SVG з \`@/components/icons\`, стоїть після тексту й бере його колір.
- \`disabled\`: \`false\` за замовчуванням. Лише для кнопки: разом з \`href\` не передається.
- \`disabledHint\`: пояснення під вимкненою кнопкою. Передавай його щоразу, коли кнопка може бути вимкненою.
- \`fullWidth\`: \`false\` за замовчуванням. З \`true\` кнопка без \`href\` розтягується, якщо батьківський блок розтягує вміст (колонка \`flex\`), а в ряду лишається за шириною тексту; з \`href\` посилання займає всю ширину батьківського блоку. Щоб від \`md\` кнопка була за шириною тексту, звузь обгортку на сторінці.
- \`type\`: \`button\` за замовчуванням, для форми \`submit\`.
- Решта атрибутів \`button\` або \`a\` (\`onClick\`, \`aria-label\` тощо) передаються далі. \`className\` і \`style\` не приймаються.

### Варіанти і стани

- \`primary\`: заливка \`accent\`, текст \`surface\` (контраст 11,9:1).
- \`secondary\`: без заливки, межа \`ink-muted\` (6,5:1 на \`canvas\`), текст \`ink\`.
- **hover**: \`primary\` темніє до \`ink\`; \`secondary\` отримує фон \`surface\`, межу й текст \`accent\`.
- **focus**: контур \`accent\` з відступом від кнопки, видно лише з клавіатури (10,6:1 на \`canvas\`). Зʼявляється одразу, без переходу.
- **active** (натискання): кнопка трохи меншає (97%); \`primary\` темніє до \`ink\`, \`secondary\` отримує фон \`line\`. Так натискання видно і на дотиковому екрані.
- **disabled**: \`aria-disabled\`, а не атрибут \`disabled\`. Кнопка лишається у фокусі, натискання нічого не робить, пояснення звʼязане через \`aria-describedby\`. Не реагує на наведення й натискання.

Кольори й розмір міняються плавно за 200 мс. Якщо в системі зменшено рух, переходів і зменшення немає.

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
import { IconDownload } from "@/components/icons";

<Button size="lg" onClick={openForm}>Написати мені</Button>

<Button href="#contacts" variant="secondary" icon={<IconDownload />}>Завантажити CV</Button>

{/* На всю ширину до md, далі за шириною тексту: ширину обмежує обгортка */}
<div className="md:w-max">
  <Button href="/#contacts" size="lg" fullWidth>Написати мені</Button>
</div>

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
  icon?: ReactNode;
  disabled: boolean;
  disabledHint: string;
  fullWidth: boolean;
};

const meta: Meta<StoryArgs> = {
  title: 'Components/Button',
  component: Button as unknown as ComponentType<StoryArgs>,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: description } },
  },
  // Порожній href означає кнопку, заповнений: посилання (без disabled).
  render: ({ href, disabled, disabledHint, fullWidth, ...args }) =>
    href ? (
      <div className="flex flex-col items-start">
        <Button {...args} href={href} fullWidth={fullWidth} />
      </div>
    ) : (
      // Колонка flex, щоб було видно дію fullWidth.
      <div className="flex flex-col">
        <Button {...args} disabled={disabled} disabledHint={disabledHint} fullWidth={fullWidth} />
      </div>
    ),
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary'] },
    size: { control: 'select', options: ['md', 'lg'] },
    href: { control: 'text' },
    icon: { control: 'select', options: ['none', 'download'], mapping: { none: undefined, download: <IconDownload /> } },
    disabled: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    disabledHint: { control: 'text' },
    children: { control: 'text' },
  },
  args: {
    children: 'Написати мені',
    variant: 'primary',
    size: 'md',
    href: '',
    disabled: false,
    fullWidth: false,
    disabledHint: 'Форма тимчасово недоступна.',
  },
};

export default meta;
type Story = StoryObj<StoryArgs>;

export const Playground: Story = {};
