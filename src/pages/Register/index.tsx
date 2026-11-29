import { type FormEventHandler, useState } from "@koniwa/core";

import { register } from "@/api/auth";
import { setSession } from "@/api/session";
import { Field } from "@/components/Field/Field";
import { AuthForm } from "@/features/auth/AuthForm";
import { type FieldErrors, validateForm } from "@/lib/form";
import { ReplaceLink, useBack } from "@/lib/navigation";
import { registerSchema } from "./registerSchema";

export function Register() {
  const back = useBack();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const onSubmit: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setError("");
    const result = validateForm(e.currentTarget, registerSchema);
    if (!result.data) {
      setFieldErrors(result.errors);
      return;
    }
    setFieldErrors({});

    setLoading(true);
    try {
      const session = await register(
        result.data.name,
        result.data.email,
        result.data.password,
      );
      setSession(session);
      back();
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  };

  return (
    <AuthForm
      title="Tạo tài khoản"
      lead="Theo dõi đơn hàng và thanh toán nhanh hơn ở lần sau."
      submitLabel="Tạo tài khoản"
      isBusy={loading}
      error={error}
      onSubmit={onSubmit}
      footer={
        <p>
          Đã có tài khoản? <ReplaceLink to="/login">Đăng nhập</ReplaceLink>
        </p>
      }
    >
      <Field
        label="Họ và tên"
        name="name"
        autocomplete="name"
        error={fieldErrors.name}
        required
      />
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
        autocomplete="new-password"
        hint="Tối thiểu 6 ký tự"
        error={fieldErrors.password}
        required
      />
      <Field
        label="Nhập lại mật khẩu"
        name="confirmPassword"
        type="password"
        autocomplete="new-password"
        error={fieldErrors.confirmPassword}
        required
      />
    </AuthForm>
  );
}
