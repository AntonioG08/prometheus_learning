// Profile calls: read and update the logged-in user.
import { api } from "@/shared/api/client";
import type { PersonalInfo, User } from "@/features/auth/types";

export const profileApi = {
  async update(changes: Partial<PersonalInfo>): Promise<User> {
    const { data } = await api.patch<User>("/users/me/", changes);
    return data;
  },
};
