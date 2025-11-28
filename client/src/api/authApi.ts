// src/api/authApi.ts
import API from "./axios";

export const signup = (payload: { name: string; email: string; password: string }) =>
  API.post("/auth/signup", payload);

export const login = (payload: { email: string; password: string }) =>
  API.post("/auth/login", payload);

export const forgotPassword = (payload: { email: string }) =>
  API.post("/auth/forgot-password", payload);

export const resetPassword = (token: string, payload: { password: string }) =>
  API.post(`/auth/reset-password/${token}`, payload);
