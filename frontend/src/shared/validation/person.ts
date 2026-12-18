// Validation rules shared by the register form and the profile form.
// They mirror the backend rules so the user gets instant feedback; the backend
// still validates everything (never trust the client).
import { z } from "zod";

export const MINIMUM_AGE = 18;

// "YYYY-MM-DD" -> age in whole years today.
export function ageFrom(birthDate: string, today = new Date()): number {
  const [year, month, day] = birthDate.split("-").map(Number);
  let age = today.getFullYear() - year;
  const birthdayPending =
    today.getMonth() + 1 < month || (today.getMonth() + 1 === month && today.getDate() < day);
  if (birthdayPending) {
    age -= 1;
  }
  return age;
}

const requiredName = (message: string) =>
  z.string().trim().min(1, message).max(150, "Máximo 150 caracteres.");

export const personalInfoSchema = z.object({
  first_name: requiredName("Ingresa tu primer nombre."),
  middle_name: z.string().trim().max(150, "Máximo 150 caracteres."),
  paternal_last_name: requiredName("Ingresa tu apellido paterno."),
  maternal_last_name: requiredName("Ingresa tu apellido materno."),
  birth_date: z
    .string()
    .min(1, "Ingresa tu fecha de nacimiento.")
    .refine((value) => ageFrom(value) >= MINIMUM_AGE, "Debes tener al menos 18 años."),
});

export type PersonalInfoForm = z.infer<typeof personalInfoSchema>;
