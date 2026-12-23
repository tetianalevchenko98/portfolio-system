import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormField } from './FormField';

const description = `
Текстове поле з підписом для форм: імʼя, пошта, тема повідомлення.

### Параметри

- \`label\`: підпис над полем, обовʼязковий.
- \`error\`: \`false\` за замовчуванням.
- \`errorText\`: текст помилки під полем. Показується лише разом з \`error\`. Передавай його щоразу з \`error\`, щоб помилку було зрозуміло не тільки за кольором.
- \`disabled\`: \`false\` за замовчуванням.
- \`value\` або \`defaultValue\`: значення поля, порожньо за замовчуванням.
- \`type\`: \`text\` за замовчуванням, для пошти \`email\`.
- Решта атрибутів \`input\` (\`name\`, \`onChange\`, \`placeholder\`, \`required\`, \`autoComplete\` тощо) передаються далі. \`className\`, \`style\` і \`size\` не приймаються.

### Варіанти і стани

Варіант один, на всю ширину батьківського блоку.

- **default**: фон \`surface\`, межа \`ink-muted\`.
- **hover**: межа \`ink\`.
- **focus**: контур \`accent\` з відступом від поля.
- **заповнене**: текст \`ink\`; підказка \`placeholder\` має колір \`ink-muted\`.
- **помилка**: межа \`danger\`, під полем іконка й текст кольору \`danger\`, \`aria-invalid\`, текст звʼязаний через \`aria-describedby\`.
- **disabled**: фон \`line\`, текст \`ink-muted\`, межа лишається \`ink-muted\`. Помилка не показується.

### Токени

- Кольори: \`surface\`, \`ink\`, \`ink-muted\`, \`line\`, \`accent\`, \`danger\`.
- Текст: \`text-label\` (підпис), \`text-lead\` (значення), \`text-body\` (помилка), \`font-body\`.
- Радіус: \`rounded-control\`.
- Відступи: кроки 2, 3, 6.

### Коли використовувати

- Для короткої відповіді в один рядок.
- Не використовуй для довгого тексту (повідомлення): для цього потрібне багаторядкове поле, його в системі ще немає.
- Не заміняй підпис підказкою \`placeholder\`: вона зникає після введення.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Імʼя" name="name" autoComplete="name" />

<FormField
  label="Пошта"
  type="email"
  name="email"
  error={!isEmailValid}
  errorText="Перевірте адресу: у ній має бути знак @."
/>
\`\`\`
`;

const meta = {
  title: 'Components/FormField',
  component: FormField,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    label: { control: 'text' },
    defaultValue: { control: 'text', description: 'Значення поля. Порожнє значення: поле не заповнене.' },
    error: { control: 'boolean' },
    errorText: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Пошта',
    defaultValue: '',
    error: false,
    errorText: 'Перевірте адресу: у ній має бути знак @.',
    disabled: false,
  },
  // key перемальовує поле, коли значення змінюють у Controls.
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
