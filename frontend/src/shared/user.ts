// Small helpers to show the logged-in user's name.
import type { User } from "@/features/auth/types";

export function displayName(user: User | null): string {
  return user ? `${user.first_name} ${user.paternal_last_name}` : "";
}

export function initials(user: User | null): string {
  return user ? `${user.first_name[0] ?? ""}${user.paternal_last_name[0] ?? ""}`.toUpperCase() : "";
}
