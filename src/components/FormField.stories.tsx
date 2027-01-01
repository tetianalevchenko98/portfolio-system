import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormField } from './FormField';

const description = `
Текстове поле з підписом для форм: імʼя, пошта, тема, повідомлення.

### Параметри

- \`label\`: підпис над полем, обовʼязковий.
- \`error\`: \`false\` за замовчуванням.
- \`errorText\`: текст помилки під полем. Показується лише разом з \`error\`. Передавай його щоразу з \`error\`, щоб помилку було зрозуміло не тільки за кольором.
- \`hint\`: підказка під полем, наприклад про ліміт символів. Поки є помилка, замість неї показується текст помилки. Звʼязана з полем через \`aria-describedby\`.
- \`disabled\`: \`false\` за замовчуванням.
- \`multiline\`: \`false\` за замовчуванням. З \`true\` поле стає багаторядковим (\`textarea\`).
- \`rows\`: висота багаторядкового поля в рядках, \`5\` за замовчуванням. Тільки разом з \`multiline\`.
- \`id\`: власний ідентифікатор поля, щоб посилатися на нього, наприклад зі зведення помилок (\`href="#email"\`). Має бути унікальним на сторінці. Без нього створюється автоматично.
- \`autoComplete\`: підказка браузеру для автозаповнення (\`name\`, \`email\`).
- \`value\` або \`defaultValue\`: значення поля, порожньо за замовчуванням.
- \`type\`: \`text\` за замовчуванням, для пошти \`email\`. Тільки в однорядковому полі.
- Решта атрибутів \`input\` або \`textarea\` (\`name\`, \`onChange\`, \`placeholder\`, \`required\` тощо) передаються далі. \`className\`, \`style\` і \`size\` не приймаються.

### Варіанти і стани

Два варіанти, обидва на всю ширину батьківського блоку:

- **однорядкове** (типово): радіус \`rounded-control\`.
- **багаторядкове** (\`multiline\`): радіус \`rounded-card\`, висоту можна тягнути (крім вимкненого).

Стани однакові для обох:

- **default**: фон \`surface\`, межа \`ink-muted\`.
- **hover**: межа \`ink\`.
- **focus**: контур \`accent\` з відступом від поля. Зʼявляється одразу, без переходу.
- **active** (натискання): межа \`accent\` (у полі з помилкою лишається \`danger\`). Колір межі міняється за 200 мс, без руху, якщо в системі його зменшено.
- **заповнене**: текст \`ink\`; підказка \`placeholder\` має колір \`ink-muted\`.
- **помилка**: межа \`danger\`, під полем іконка й текст кольору \`danger\`, \`aria-invalid\`, текст звʼязаний через \`aria-describedby\`. Перед текстом є візуально прихований префікс «Помилка:» для скринрідерів, тому в \`errorText\` його не пиши.
- **disabled**: фон \`line\`, текст \`ink-muted\`, межа лишається \`ink-muted\`. Помилка не показується.

### Токени

- Кольори: \`surface\`, \`ink\`, \`ink-muted\`, \`line\`, \`accent\`, \`danger\`.
- Текст: \`text-label\` (підпис), \`text-lead\` (значення), \`text-body\` (помилка, підказка), \`font-body\`.
- Радіуси: \`rounded-control\` (однорядкове), \`rounded-card\` (багаторядкове).
- Відступи: кроки 2, 3, 6.

### Коли використовувати

- Однорядкове: для короткої відповіді (імʼя, пошта, тема).
- Багаторядкове: для довгого тексту (повідомлення).
- Не заміняй підпис підказкою \`placeholder\`: вона зникає після введення.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Імʼя" name="name" autoComplete="name" />

<FormField label="Повідомлення" name="message" multiline hint="До 1000 символів" />

<FormField
  id="email"
  label="Пошта"
  autoComplete="email"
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
    multiline: { control: 'boolean' },
    defaultValue: { control: 'text', description: 'Значення поля. Порожнє значення: поле не заповнене.' },
    hint: { control: 'text' },
    error: { control: 'boolean' },
    errorText: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Пошта',
    multiline: false,
    defaultValue: '',
    hint: '',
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
