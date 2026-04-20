import { api } from "@/services/api";

export async function login(email: string, password: string): Promise<boolean> {
  try {
    await api.auth.login({ email, password });
    return true;
  } catch (error) {
    console.error('Login failed:', error);
    return false;
  }
}

export function logout() {
  api.auth.logout();
}

export function isLoggedIn(): boolean {
  return api.auth.isLoggedIn();
}
