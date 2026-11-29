import { hintClass } from "@/components/Field/Field";
import { cx } from "@/lib/cx";
import type { ComponentPropsWithoutRef } from "@koniwa/core";

import css from "./Radio.module.css";

type RadioProps = ComponentPropsWithoutRef<"input"> & {
  label: string;
  hint?: string;
  name: string;
  value: string;
};

export const Radio = ({
  label,
  hint,
  checked,
  disabled,
  className,
  ...attributes
}: RadioProps) => (
  <label
    className={cx(
      css.option,
      checked && css.checked,
      disabled && css.disabled,
      className,
    )}
  >
    <input
      {...attributes}
      type="radio"
      checked={checked}
      disabled={disabled}
      className={css.input}
    />
    <span className={css.text}>
      <strong className={css.label}>{label}</strong>
      {hint && <span className={hintClass}>{hint}</span>}
    </span>
  </label>
);
