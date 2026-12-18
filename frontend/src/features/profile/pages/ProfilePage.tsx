// Profile: read-only account data + a form to edit names and birth date (PATCH).
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { authApi } from "@/features/auth/api";
import { useAuthStore } from "@/features/auth/store";
import type { User } from "@/features/auth/types";
import { profileApi } from "@/features/profile/api";
import { getErrorMessage, getFieldErrors } from "@/shared/api/errors";
import Alert from "@/shared/ui/Alert";
import Button from "@/shared/ui/Button";
import TextField from "@/shared/ui/TextField";
import { personalInfoSchema, type PersonalInfoForm } from "@/shared/validation/person";

const roleLabels: Record<string, string> = {
  admin: "Administrador",
  teacher: "Docente",
  student: "Estudiante",
};

const statusLabels: Record<User["status"], string> = {
  ACTIVE: "Activa",
  INACTIVE: "Inactiva",
  SUSPENDED: "Suspendida",
};

const editableFields = [
  "first_name",
  "middle_name",
  "paternal_last_name",
  "maternal_last_name",
  "birth_date",
] as const;

function toForm(user: User | null): PersonalInfoForm {
  return {
    first_name: user?.first_name ?? "",
    middle_name: user?.middle_name ?? "",
    paternal_last_name: user?.paternal_last_name ?? "",
    maternal_last_name: user?.maternal_last_name ?? "",
    birth_date: user?.birth_date ?? "",
  };
}

function formatDate(value: string | null): string {
  if (!value) {
    return "Sin registro";
  }
  return new Date(value).toLocaleString("es-MX", { dateStyle: "long", timeStyle: "short" });
}

export default function ProfilePage() {
  const user = useAuthStore((store) => store.user);
  const setUser = useAuthStore((store) => store.setUser);
  const [message, setMessage] = useState<{ tone: "success" | "error"; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<PersonalInfoForm>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: toForm(user), // instant: from the saved session
  });

  // Then refresh from the backend, in case the data changed elsewhere (e.g. the admin).
  useEffect(() => {
    let active = true;
    authApi
      .getMe()
      .then((freshUser) => {
        if (active) {
          setUser(freshUser);
          reset(toForm(freshUser));
        }
      })
      .catch(() => {
        // If the session expired, the interceptor already signed us out.
      });
    return () => {
      active = false; // the page closed before the answer arrived: ignore it
    };
  }, [setUser, reset]);

  const onSubmit = async (values: PersonalInfoForm) => {
    setMessage(null);
    try {
      const updated = await profileApi.update(values);
      setUser(updated);
      reset(toForm(updated));
      setMessage({ tone: "success", text: "Tus datos se guardaron correctamente." });
    } catch (error) {
      const fieldErrors = getFieldErrors(error);
      let placed = false;
      for (const field of editableFields) {
        if (fieldErrors[field]) {
          setError(field, { message: fieldErrors[field].join(" ") });
          placed = true;
        }
      }
      if (!placed) {
        setMessage({ tone: "error", text: getErrorMessage(error) });
      }
    }
  };

  if (!user) {
    return null;
  }

  const accountData = [
    { label: "Correo electrónico", value: user.email },
    { label: "Edad", value: `${user.age} años` },
    { label: "Roles", value: user.roles.map((role) => roleLabels[role] ?? role).join(", ") },
    { label: "Estado de la cuenta", value: statusLabels[user.status] },
    { label: "Miembro desde", value: formatDate(user.date_joined) },
    { label: "Último inicio de sesión", value: formatDate(user.last_login) },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
      <section className="rounded-3xl bg-white p-8 shadow-xl shadow-indigo-900/5">
        <p className="text-sm font-semibold tracking-wide text-brand-600 uppercase">Mi perfil</p>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
          {user.full_legal_name}
        </h1>
        <dl className="mt-6 space-y-4">
          {accountData.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-xs font-medium tracking-wide text-slate-400 uppercase">
                {label}
              </dt>
              <dd className="mt-0.5 text-[15px] text-slate-800">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="rounded-3xl bg-white p-8 shadow-xl shadow-indigo-900/5">
        <h2 className="text-xl font-bold text-slate-900">Datos personales</h2>
        <p className="mt-1 text-sm text-slate-500">
          Tu correo no se puede cambiar. Los demás datos sí.
        </p>

        {message && (
          <div className="mt-5">
            <Alert tone={message.tone}>{message.text}</Alert>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Primer nombre"
              error={errors.first_name?.message}
              {...register("first_name")}
            />
            <TextField
              label="Segundo nombre (opcional)"
              error={errors.middle_name?.message}
              {...register("middle_name")}
            />
            <TextField
              label="Apellido paterno"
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
            error={errors.birth_date?.message}
            {...register("birth_date")}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" disabled={!isDirty || isSubmitting} onClick={() => reset()}>
              Descartar
            </Button>
            <Button
              type="submit"
              disabled={!isDirty}
              isLoading={isSubmitting}
              loadingText="Guardando..."
            >
              Guardar cambios
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
