import { apiRequest } from "@/api/api-client.js";

export function fetchTodos(token) {
  return apiRequest("/todos", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}
