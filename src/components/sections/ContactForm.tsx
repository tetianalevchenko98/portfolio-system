"use client";

import { useActionState, useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { sendApplication, type ContactField, type ContactState } from "@/app/actions";
import { Words } from "@/components/motion/Words";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import { TextLink } from "@/components/TextLink";

const fields: ContactField[] = ["name", "email", "message"];

const replyTime = "Відповім протягом 24 годин у робочі дні";
const successText = "Дякую, повідомлення надіслано. Я відповім на вашу пошту протягом 24 годин у робочі дні.";
const failureText =
  "Повідомлення не надіслалося через технічний збій. Спробуйте ще раз або напишіть мені на tetiana.levchenko.work@gmail.com";

// Якщо запит не дійшов або сервер упав, показуємо збій, а не сторінку помилки.
async function submit(previous: ContactState, formData: FormData): Promise<ContactState> {
  try {
    return await sendApplication(previous, formData);
  } catch {
    return { status: "failed" };
  }
}

type ContactFormProps = {
  /** Заголовок ліворуч від форми: свій на кожній сторінці. */
  title: string;
  /** Чи показувати біля форми рядок про час відповіді. На `/contact` він уже є під заголовком сторінки. */
  showReplyTime?: boolean;
};

/** Форма заявки із заголовком. Секцію з id дає сторінка. */
export function ContactForm({ title, showReplyTime = true }: ContactFormProps) {
  // Next тримає попередню сторінку прихованою в DOM, тому id полів мають бути унікальними.
  const idPrefix = useId();
  const [state, formAction, pending] = useActionState(submit, { status: "idle" });
  // Керовані поля: React 19 не стирає введене після виклику action.
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const errors = state.status === "invalid" ? state.errors : {};
  const sent = state.status === "success";

  useEffect(() => {
    if (state.status === "invalid") summaryRef.current?.focus();
    // Повідомлення про збій стоїть над формою, а кнопка внизу: прокручуємо до нього.
    if (state.status === "failed") statusRef.current?.scrollIntoView({ block: "center" });
  }, [state]);

  function fieldProps(field: ContactField) {
    return {
      id: `${idPrefix}-${field}`,
      name: field,
      value: values[field],
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { value } = event.target;
        setValues((current) => ({ ...current, [field]: value }));
      },
      error: Boolean(errors[field]),
      errorText: errors[field],
    };
  }

  function preventResubmit(event: FormEvent<HTMLFormElement>) {
    if (pending) event.preventDefault();
  }

  return (
    // На md одна колонка обмеженої ширини, від lg сітка 12 колонок: 5, порожня, 6.
    <div className="flex flex-col gap-6 md:w-3/4 lg:grid lg:w-full lg:grid-cols-12 lg:items-start lg:gap-8">
      <div className="flex flex-col gap-4 lg:col-span-5">
        <h2 data-reveal="words" className="font-heading text-heading">
          <Words text={title} />
        </h2>
        {/* Від lg рядок стоїть під заголовком, нижче lg біля кнопки. */}
        {showReplyTime && !sent && <p data-reveal className="hidden text-body text-ink-muted lg:block">{replyTime}</p>}
      </div>

      <div className="flex flex-col lg:col-span-6 lg:col-start-7">
        {state.status === "invalid" && (
          <div
            ref={summaryRef}
            tabIndex={-1}
            role="group"
            aria-labelledby={`${idPrefix}-summary`}
            className="mb-6 flex flex-col gap-3 rounded-card border border-danger bg-surface p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <h3 id={`${idPrefix}-summary`} className="text-lead text-danger">
              Перевірте форму
            </h3>
            <ul className="flex flex-col items-start gap-2">
              {fields.map(
                (field) =>
                  errors[field] && (
                    <li key={field} className="*:inline-block *:py-2">
                      <TextLink href={`#${idPrefix}-${field}`}>{errors[field]}</TextLink>
                    </li>
                  ),
              )}
            </ul>
          </div>
        )}

        {/* Контейнер є на сторінці завжди, щоб скринрідер оголосив новий текст. */}
        <div ref={statusRef} role="status">
          {sent && <p className="text-lead">{successText}</p>}
          {state.status === "failed" && !pending && <p className="mb-6 text-body text-danger">{failureText}</p>}
        </div>

        {!sent && (
          <form data-reveal-children noValidate action={formAction} onSubmit={preventResubmit} className="flex flex-col gap-6">
            <FormField label="Ваше ім'я" autoComplete="name" {...fieldProps("name")} />
            <FormField label="Ваша пошта" type="email" autoComplete="email" {...fieldProps("email")} />
            <FormField label="Повідомлення" multiline hint="До 1000 символів" {...fieldProps("message")} />

            {/* Поле-пастка для ботів: людина його не бачить і не може на нього перейти. */}
            <div data-own className="sr-only" aria-hidden="true">
              <label htmlFor={`${idPrefix}-check`}>Не заповнюйте це поле</label>
              <input id={`${idPrefix}-check`} name="form_check" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              {/* Нижче md кнопка на всю ширину, далі не стискається, щоб текст не переносився. */}
              <div className="flex flex-col md:shrink-0">
                <Button type="submit" size="lg" fullWidth disabled={pending}>
                  {pending ? "Надсилаю…" : "Запросити на співбесіду"}
                </Button>
              </div>
              {showReplyTime && <p className="text-body text-ink-muted lg:hidden">{replyTime}</p>}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
