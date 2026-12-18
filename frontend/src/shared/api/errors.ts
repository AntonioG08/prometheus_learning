// Turns axios errors into something a form can show.
import { isAxiosError } from "axios";

export type FieldErrors = Record<string, string[]>;

// DRF validation errors (400) look like {"email": ["msg"], "password": ["a", "b"]}.
export function getFieldErrors(error: unknown): FieldErrors {
  if (!isAxiosError(error) || error.response?.status !== 400) {
    return {};
  }
  const data: unknown = error.response.data;
  if (typeof data !== "object" || data === null) {
    return {};
  }
  const fieldErrors: FieldErrors = {};
  for (const [field, messages] of Object.entries(data)) {
    fieldErrors[field] = Array.isArray(messages) ? messages.map(String) : [String(messages)];
  }
  return fieldErrors;
}

export function getErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    const status = error.response?.status;
    // No response, or the dev proxy could not reach Django (502/503/504).
    if (status === undefined || status === 502 || status === 503 || status === 504) {
      return "No pudimos conectar con el servidor. Revisa que el backend esté encendido e intenta de nuevo.";
    }
    if (status >= 500) {
      return "El servidor tuvo un problema. Intenta de nuevo en un momento.";
    }
  }
  return "Algo salió mal. Intenta de nuevo.";
}
