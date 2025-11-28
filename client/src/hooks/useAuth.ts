// src/hooks/useAuth.ts
import { useCallback } from "react";
import * as authApi from "../api/authApi";
import { useAuthStore } from "../store/authStore";

export const useAuth = () => {
  // CORRECT: Now fetching 'setUser' which exists in the store
  const setUser = useAuthStore((s) => s.setUser);
  const logout = useAuthStore((s) => s.logout);

  const login = useCallback(async (email: string, password: string) => {
    const res = await authApi.login({ email, password });
    const data = res.data;
    setUser(data.user, data.token);
    return data;
  }, [setUser]);

  const signup = useCallback(async (name: string, email: string, password: string) => {
    const res = await authApi.signup({ name, email, password });
    const data = res.data;
    setUser(data.user, data.token);
    return data;
  }, [setUser]);

  const forgot = useCallback(async (email: string) => {
    return authApi.forgotPassword({ email });
  }, []);

  const reset = useCallback(async (token: string, password: string) => {
    return authApi.resetPassword(token, { password });
  }, []);

  return { login, signup, forgot, reset, logout };
};