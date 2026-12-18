// Login: email + password -> tokens -> profile -> session saved.
// Only "Iniciar sesión" (and Regístrate) are real; the rest are mocked for the POC.
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation } from "react-router";
import { z } from "zod";

import { authApi } from "@/features/auth/api";
import SocialButtons from "@/features/auth/components/SocialButtons";
import { useAuthStore } from "@/features/auth/store";
import { getErrorMessage } from "@/shared/api/errors";
import Alert from "@/shared/ui/Alert";
import Button from "@/shared/ui/Button";
import { ArrowRightIcon, LockIcon, MailIcon } from "@/shared/ui/icons";
import PasswordField from "@/shared/ui/PasswordField";
import TextField from "@/shared/ui/TextField";

const loginSchema = z.object({
  email: z.email("Ingresa un correo electrónico válido."),
  password: z.string().min(1, "Ingresa tu contraseña."),
});

type LoginForm = z.infer<typeof loginSchema>;

// What other pages can leave for us in the navigation state.
type LoginLocationState = { registered?: boolean; email?: string; from?: string } | null;

export default function LoginPage() {
  const location = useLocation();
  const state = location.state as LoginLocationState;
  const signIn = useAuthStore((store) => store.signIn);
  const [serverError, setServerError] = useState<string | null>(null);
  const [mockNotice, setMockNotice] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: state?.email ?? "", password: "" },
  });

  const onSubmit = async (values: LoginForm) => {
    setServerError(null);
    try {
      const tokens = await authApi.login(values);
      const user = await authApi.getMe(tokens.access);
      // Saving the session is enough: RedirectIfAuthenticated sees it and moves us on.
      signIn(tokens, user);
    } catch (error) {
      const wrongCredentials = isAxiosError(error) && error.response?.status === 401;
      setServerError(
        wrongCredentials ? "Correo o contraseña incorrectos." : getErrorMessage(error),
      );
    }
  };

  const showMock = (feature: string) => setMockNotice(`${feature}: disponible próximamente.`);

  return (
    <div className="mx-auto w-full max-w-md">
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
        Bienvenido de vuelta
      </h2>
      <p className="mt-2 text-[15px] text-slate-500">Inicia sesión para continuar tu aprendizaje</p>

      <div className="mt-6 space-y-3">
        {state?.registered && (
          <Alert tone="success">Tu cuenta está lista. Inicia sesión para comenzar.</Alert>
        )}
        {serverError && <Alert tone="error">{serverError}</Alert>}
        {mockNotice && <Alert tone="info">{mockNotice}</Alert>}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        <TextField
          label="Correo electrónico"
          hideLabel
          placeholder="Correo electrónico"
          type="email"
          autoComplete="email"
          icon={<MailIcon />}
          error={errors.email?.message}
          {...register("email")}
        />
        <PasswordField
          label="Contraseña"
          hideLabel
          placeholder="Contraseña"
          autoComplete="current-password"
          icon={<LockIcon />}
          error={errors.password?.message}
          {...register("password")}
        />

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
          {/* Mocked: the session is always remembered in the POC. */}
          <label className="flex cursor-pointer items-center gap-2 whitespace-nowrap text-slate-600">
            <input
              type="checkbox"
              checked
              readOnly
              onClick={() => showMock("Recordar mi sesión")}
              className="h-4 w-4 rounded accent-brand-600"
            />
            Recordar mi sesión
          </label>
          <button
            type="button"
            onClick={() => showMock("Recuperar contraseña")}
            className="font-medium whitespace-nowrap text-brand-600 hover:underline"
          >
            ¿Olvidaste tu contraseña?
          </button>
        </div>

        <Button
          type="submit"
          isLoading={isSubmitting}
          loadingText="Iniciando sesión..."
          className="w-full"
        >
          Iniciar sesión
          <ArrowRightIcon className="h-[18px] w-[18px]" />
        </Button>
      </form>

      <SocialButtons onMock={showMock} />

      <p className="mt-8 text-center text-sm text-slate-500">
        ¿No tienes una cuenta?{" "}
        <Link
          to="/register"
          className="font-semibold text-brand-600 underline-offset-2 hover:underline"
        >
          Regístrate
        </Link>
      </p>
    </div>
  );
}
