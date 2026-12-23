import { useId, type InputHTMLAttributes } from "react";

export type FormFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "style" | "size"> & {
  /** Підпис над полем. */
  label: string;
  /** Позначає поле як помилкове. */
  error?: boolean;
  /** Текст помилки під полем: що не так і як виправити. Показується лише разом з `error`. */
  errorText?: string;
  /** Вимикає поле. Помилка у вимкненому полі не показується. */
  disabled?: boolean;
};

const base =
  "w-full rounded-control border bg-surface px-6 py-3 font-body text-lead text-ink " +
  "placeholder:text-ink-muted " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
  "disabled:cursor-not-allowed disabled:bg-line disabled:text-ink-muted";

const borders = {
  default: "border-ink-muted enabled:hover:border-ink",
  error: "border-danger",
};

/** Текстове поле з підписом. */
export function FormField({
  label,
  error = false,
  errorText,
  disabled = false,
  id,
  type = "text",
  "aria-describedby": describedBy,
  ...props
}: FormFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const invalid = error && !disabled;
  const showError = invalid && Boolean(errorText);

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={inputId} className="font-body text-label text-ink">
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        type={type}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={[describedBy, showError && errorId].filter(Boolean).join(" ") || undefined}
        className={`${base} ${borders[invalid ? "error" : "default"]}`}
      />
      {showError && (
        <p id={errorId} className="flex items-center gap-2 font-body text-body text-danger">
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4 shrink-0">
            <circle cx="8" cy="8" r="7" />
            <path d="M8 4.5v4M8 11v.5" strokeLinecap="round" />
          </svg>
          {errorText}
        </p>
      )}
    </div>
  );
}
