// src/api/todoApi.ts
import API from "./axios";

export const createTodo = (payload: { title: string; description?: string; dueDate?: string }) =>
  API.post("/todos", payload);

export const getTodos = () => API.get("/todos");

export const updateTodo = (id: string, payload: Partial<{ title: string; description?: string; dueDate?: string; completed?: boolean }>) =>
  API.put(`/todos/${id}`, payload);

export const deleteTodo = (id: string) => API.delete(`/todos/${id}`);
