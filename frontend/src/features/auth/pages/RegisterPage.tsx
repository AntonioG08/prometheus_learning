// Register: creates the account, then sends the user to login with the email filled in
// (decision from ticket 01: register does not log you in automatically).
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { z } from "zod";

import { authApi } from "@/features/auth/api";
import { getErrorMessage, getFieldErrors } from "@/shared/api/errors";
import Alert from "@/shared/ui/Alert";
import Button from "@/shared/ui/Button";
import PasswordField from "@/shared/ui/PasswordField";
import TextField from "@/shared/ui/TextField";
import { personalInfoSchema } from "@/shared/validation/person";

const registerSchema = personalInfoSchema
  .extend({
    email: z.email("Ingresa un correo electrónico válido."),
    password: z.string().min(12, "La contraseña debe tener al menos 12 caracteres."),
    confirm_password: z.string().min(1, "Confirma tu contraseña."),
  })
  .refine((values) => values.password === values.confirm_password, {
    message: "Las contraseñas no coinciden.",
    path: ["confirm_password"],
  });

type RegisterForm = z.infer<typeof registerSchema>;

const formFields = [
  "first_name",
  "middle_name",
  "paternal_last_name",
  "maternal_last_name",
  "birth_date",
  "email",
  "password",
] as const;

export default function RegisterPage() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      first_name: "",
      middle_name: "",
      paternal_last_name: "",
      maternal_last_name: "",
      birth_date: "",
      email: "",
      password: "",
      confirm_password: "",
    },
  });

  const onSubmit = async (values: RegisterForm) => {
    setServerError(null);
    try {
      await authApi.register({
        email: values.email,
        password: values.password,
        first_name: values.first_name,
        middle_name: values.middle_name,
        paternal_last_name: values.paternal_last_name,
        maternal_last_name: values.maternal_last_name,
        birth_date: values.birth_date,
      });
      navigate("/login", { replace: true, state: { registered: true, email: values.email } });
    } catch (error) {
      // Put each backend message under its own field (e.g. "email already exists").
      const fieldErrors = getFieldErrors(error);
      let placed = false;
      for (const field of formFields) {
        if (fieldErrors[field]) {
          setError(field, { message: fieldErrors[field].join(" ") });
          placed = true;
        }
      }
      if (!placed) {
        setServerError(getErrorMessage(error));
      }
    }
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Crea tu cuenta</h2>
      <p className="mt-2 text-[15px] text-slate-500">Empieza a aprender y practicar hoy mismo</p>

      {serverError && (
        <div className="mt-6">
          <Alert tone="error">{serverError}</Alert>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Primer nombre"
            autoComplete="given-name"
            error={errors.first_name?.message}
            {...register("first_name")}
          />
          <TextField
            label="Segundo nombre (opcional)"
            autoComplete="additional-name"
            error={errors.middle_name?.message}
            {...register("middle_name")}
          />
          <TextField
            label="Apellido paterno"
            autoComplete="family-name"
            error={errors.paternal_last_name?.message}
            {...register("paternal_last_name")}
          />
          <TextField
            label="Apellido materno"
            error={errors.maternal_last_name?.message}
            {...register("maternal_last_name")}
          />
        </div>
        <TextField
          label="Fecha de nacimiento"
          type="date"
          autoComplete="bday"
          error={errors.birth_date?.message}
          {...register("birth_date")}
        />
        <TextField
          label="Correo electrónico"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <PasswordField
          label="Contraseña (mínimo 12 caracteres)"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <PasswordField
          label="Confirmar contraseña"
          autoComplete="new-password"
          error={errors.confirm_password?.message}
          {...register("confirm_password")}
        />

        <Button
          type="submit"
          isLoading={isSubmitting}
          loadingText="Creando cuenta..."
          className="w-full"
        >
          Crear cuenta
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-slate-500">
        ¿Ya tienes una cuenta?{" "}
        <Link
          to="/login"
          className="font-semibold text-brand-600 underline-offset-2 hover:underline"
        >
          Inicia sesión
        </Link>
      </p>
    </div>
  );
}
