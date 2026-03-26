import { apiRequest } from "@/api/api-client.js";

function authHeaders(token) {
  return {
    Authorization: `Bearer ${token}`
  };
}

export function fetchTodos(token) {
  return apiRequest("/todos", {
    headers: authHeaders(token)
  });
}

export function createTodo(token, payload) {
  return apiRequest("/todos", {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(payload)
  });
}

export function updateTodo(token, id, payload) {
  return apiRequest(`/todos/${id}`, {
    method: "PATCH",
    headers: authHeaders(token),
    body: JSON.stringify(payload)
  });
}

export function deleteTodo(token, id) {
  return apiRequest(`/todos/${id}`, {
    method: "DELETE",
    headers: authHeaders(token)
  });
}

export function fetchTags(token) {
  return apiRequest("/tags", {
    headers: authHeaders(token)
  });
}

export function createTag(token, payload) {
  return apiRequest("/tags", {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(payload)
  });
}

export function deleteTag(token, id) {
  return apiRequest(`/tags/${id}`, {
    method: "DELETE",
    headers: authHeaders(token)
  });
}
