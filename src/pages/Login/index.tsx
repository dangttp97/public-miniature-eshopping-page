import { type FormEventHandler, useState } from "@koniwa/core";

import { login } from "@/api/auth";
import { setSession } from "@/api/session";
import { Field } from "@/components/Field/Field";
import { AuthForm } from "@/features/auth/AuthForm";
import { type FieldErrors, validateForm } from "@/lib/form";
import { ReplaceLink, useBack } from "@/lib/navigation";
import { loginSchema } from "./loginSchema";

export function Login() {
  const back = useBack();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const onSubmit: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setError("");
    const result = validateForm(e.currentTarget, loginSchema);
    if (!result.data) {
      setFieldErrors(result.errors);
      return;
    }
    setFieldErrors({});

    setLoading(true);
    try {
      const session = await login(result.data.email, result.data.password);
      setSession(session);
      back();
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  };

  return (
    <AuthForm
      title="Đăng nhập"
      lead="Chào mừng trở lại. Nhập email và mật khẩu để tiếp tục."
      submitLabel="Đăng nhập"
      isBusy={loading}
      error={error}
      onSubmit={onSubmit}
      footer={
        <>
          <p>
            Chưa có tài khoản? <ReplaceLink to="/register">Đăng ký</ReplaceLink>
          </p>
          {import.meta.env.DEV && (
            <p>
              Tài khoản thử: an@example.vn / matkhau123 hoặc binh@example.vn /
              123456.
            </p>
          )}
        </>
      }
    >
      <Field
        label="Email"
        name="email"
        type="email"
        autocomplete="email"
        error={fieldErrors.email}
        required
      />
      <Field
        label="Mật khẩu"
        name="password"
        type="password"
        autocomplete="current-password"
        error={fieldErrors.password}
        required
      />
    </AuthForm>
  );
}
