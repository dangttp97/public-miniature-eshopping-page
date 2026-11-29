import type { z } from "zod";

export type FieldErrors = Record<string, string>;

type FormResult<T> =
  | { data: T; errors: null }
  | { data: null; errors: FieldErrors };

export const validateForm = <S extends z.ZodType>(
  form: HTMLFormElement,
  schema: S,
): FormResult<z.output<S>> => {
  const values = Object.fromEntries(new FormData(form));
  const result = schema.safeParse(values);
  if (result.success) {
    return { data: result.data, errors: null };
  }

  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const fieldName = String(issue.path[0] ?? "");
    if (fieldName && !errors[fieldName]) {
      errors[fieldName] = issue.message;
    }
  }

  const firstInvalid = Object.keys(errors)[0];
  if (firstInvalid) {
    form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
  }

  return { data: null, errors };
};
