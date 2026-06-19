export interface AuthUser {
  user_id?: number | string;
  name?: string;
  email?: string;
  role_id?: number | string;
}

export interface AuthData {
  token: string;
  user: AuthUser | null;
  permissions: unknown[];
}

export const adminLogin: (data: { inputdata: { email: string; password: string } }) => Promise<any>;
export const setAuth: (auth: AuthData) => void;
export const getAuth: () => AuthData | null;
export const clearAuth: () => void;
export const getUsers: () => Promise<any>;
export const getUserDetails: (id: string | undefined) => Promise<any>;
export const getUserChallenges: (id: string | undefined) => Promise<any>;

declare const _default: any;
export default _default;