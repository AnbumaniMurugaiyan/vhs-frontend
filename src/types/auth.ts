export type AuthState = {
  status: string;
  redirect: boolean;
  user: {
    token: string | null;
    userId: string | null;
    full_name: string | null;
    roleScope: string;
  };
};

export type SignInPayload = {
  email: string;
  password: string;
};

export type SignUpPayload = {
  password: string;
  full_name: string;
  email: string;
  company_name: string;
  operational_type: string;
  country: string;
};
