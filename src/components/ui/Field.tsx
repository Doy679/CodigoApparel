import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";

/** The one form label. */
export const FIELD_LABEL = "block text-xs font-black uppercase tracking-widest text-black";

/** The one text input, select and textarea. 16px text, so phones do not zoom in on focus. */
export const FIELD_INPUT =
  "min-h-12 w-full border border-neutral-300 bg-white px-4 py-3 text-base text-black transition-colors placeholder:text-neutral-400 focus:border-black focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-black";

interface FieldProps extends Omit<ComponentPropsWithoutRef<"input">, "className"> {
  label: string;
  error?: string;
  hint?: string;
}

/** A labelled text input. The label, hint and error are tied to the input for screen readers. */
export function Field({ label, id, error, hint, ...inputProps }: FieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  const describedBy = [hint ? hintId : "", error ? errorId : ""].filter(Boolean).join(" ");

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={fieldId} className={FIELD_LABEL}>
        {label}
      </label>
      <input
        id={fieldId}
        className={FIELD_INPUT}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        {...inputProps}
      />
      {hint && (
        <p id={hintId} className="text-sm text-neutral-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

const MESSAGE_TONES = {
  error: "border-red-200 bg-red-50 text-red-700",
  warning: "border-amber-200 bg-amber-50 text-amber-800"
};

interface FormMessageProps {
  tone: keyof typeof MESSAGE_TONES;
  children: ReactNode;
}

/** A message about a whole form: a failed sign in, a cart that cannot be checked out yet. */
export function FormMessage({ tone, children }: FormMessageProps) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={`border px-4 py-3 text-sm font-medium ${MESSAGE_TONES[tone]}`}
    >
      {children}
    </p>
  );
}
