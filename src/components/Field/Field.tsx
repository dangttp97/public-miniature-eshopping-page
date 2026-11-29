import { cx } from "@/lib/cx";
import type { ComponentPropsWithoutRef } from "@koniwa/core";

import css from "./Field.module.css";

export const inputClass = css.input;
export const hintClass = css.hint;

type FieldProps = ComponentPropsWithoutRef<"input"> & {
  label: string;
  name: string;
  hint?: string;
  error?: string;
  multiline?: boolean;
};

export const Field = ({
  label,
  name,
  hint,
  error,
  multiline,
  className,
  required,
  ...attributes
}: FieldProps) => {
  const control: Record<string, unknown> = {
    ...attributes,
    id: name,
    name,
    className: cx(css.input, error && css.inputError),
  };

  return (
    <div className={cx(css.field, className)}>
      <label className={css.label} htmlFor={name}>
        {label}
        {required && <span className={css.requiredMark}>*</span>}
      </label>
      {multiline ? <textarea {...control} /> : <input {...control} />}
      {hint && <span className={css.hint}>{hint}</span>}
      {error && <span className={css.error}>{error}</span>}
    </div>
  );
};
