import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

type CommonProps = {
  /** Підпис над полем. */
  label: string;
  /** Позначає поле як помилкове. */
  error?: boolean;
  /** Текст помилки під полем: що не так і як виправити. Показується лише разом з `error`. */
  errorText?: string;
  /** Підказка під полем. Поки показується помилка, замість підказки стоїть її текст. */
  hint?: string;
  /** Вимикає поле. Помилка у вимкненому полі не показується. */
  disabled?: boolean;
};

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "style" | "size"> & {
  /** Багаторядкове поле (`textarea`). */
  multiline?: false;
};

type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className" | "style"> & {
  /** Багаторядкове поле (`textarea`). */
  multiline: true;
};

export type FormFieldProps = CommonProps & (InputProps | TextareaProps);

const base =
  "w-full border bg-surface px-6 py-3 font-body text-lead text-ink " +
  "placeholder:text-ink-muted " +
  // outline-accent без focus-visible: контур зʼявляється одразу, перехід лише на межі й фоні.
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "transition-colors duration-200 motion-reduce:transition-none " +
  "disabled:cursor-not-allowed disabled:bg-line disabled:text-ink-muted";

const shapes = {
  input: "rounded-control",
  textarea: "rounded-card resize-y disabled:resize-none",
};

const borders = {
  default: "border-ink-muted enabled:hover:border-ink enabled:active:border-accent",
  error: "border-danger",
};

/** Текстове поле з підписом. */
export function FormField({
  label,
  error = false,
  errorText,
  hint,
  disabled = false,
  id,
  "aria-describedby": describedBy,
  multiline,
  ...props
}: FormFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const invalid = error && !disabled;
  const showError = invalid && Boolean(errorText);
  const hintId = `${inputId}-hint`;
  const showHint = !showError && Boolean(hint);
  const shared = {
    id: inputId,
    disabled,
    "aria-invalid": invalid || undefined,
    "aria-describedby": [describedBy, showError && errorId, showHint && hintId].filter(Boolean).join(" ") || undefined,
    className: `${base} ${shapes[multiline ? "textarea" : "input"]} ${borders[invalid ? "error" : "default"]}`,
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={inputId} className="font-body text-label text-ink">
        {label}
      </label>
      {multiline ? (
        <textarea rows={5} {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)} {...shared} />
      ) : (
        <input type="text" {...(props as InputHTMLAttributes<HTMLInputElement>)} {...shared} />
      )}
      {showHint && (
        <p id={hintId} className="font-body text-body text-ink-muted">
          {hint}
        </p>
      )}
      {showError && (
        <p id={errorId} className="flex items-center gap-2 font-body text-body text-danger">
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4 shrink-0">
            <circle cx="8" cy="8" r="7" />
            <path d="M8 4.5v4M8 11v.5" strokeLinecap="round" />
          </svg>
          <span>
            <span className="sr-only">Помилка: </span>
            {errorText}
          </span>
        </p>
      )}
    </div>
  );
}
