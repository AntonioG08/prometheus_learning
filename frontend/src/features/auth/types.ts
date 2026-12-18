// Shapes of the data the backend sends and receives (mirror of the DRF serializers).

export type TokenPair = {
  access: string;
  refresh: string;
};

export type UserStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED";

export type User = {
  email: string;
  first_name: string;
  middle_name: string;
  paternal_last_name: string;
  maternal_last_name: string;
  full_legal_name: string;
  birth_date: string; // "YYYY-MM-DD"
  age: number;
  status: UserStatus;
  roles: string[];
  date_joined: string;
  last_login: string | null;
};

export type LoginInput = {
  email: string;
  password: string;
};

// What the user can edit about themselves (PATCH /api/users/me/).
export type PersonalInfo = Pick<
  User,
  "first_name" | "middle_name" | "paternal_last_name" | "maternal_last_name" | "birth_date"
>;

export type RegisterInput = PersonalInfo & {
  email: string;
  password: string;
};
