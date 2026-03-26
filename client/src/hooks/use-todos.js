import { useCallback, useEffect, useState } from "react";
import {
  createTag,
  createTodo,
  deleteTag,
  deleteTodo,
  fetchTags,
  fetchTodos,
  updateTodo
} from "@/api/todos-api.js";

export function useTodos(token) {
  const [todos, setTodos] = useState([]);
  const [tags, setTags] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const [nextTodos, nextTags] = await Promise.all([fetchTodos(token), fetchTags(token)]);
      setTodos(nextTodos);
      setTags(nextTags);
    } catch (loadError) {
      setError(loadError.message || "Could not load your data.");
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function addTodo(title, tagId) {
    const createdTodo = await createTodo(token, { title, tagId: tagId || null });
    setTodos((previousTodos) => [createdTodo, ...previousTodos]);
  }

  async function toggleTodo(todo) {
    const updatedTodo = await updateTodo(token, todo.id, { completed: !todo.completed });

    setTodos((previousTodos) =>
      previousTodos.map((currentTodo) =>
        currentTodo.id === todo.id ? updatedTodo : currentTodo
      )
    );
  }

  async function removeTodo(id) {
    await deleteTodo(token, id);
    setTodos((previousTodos) => previousTodos.filter((todo) => todo.id !== id));
  }

  async function addTag(name) {
    const createdTag = await createTag(token, { name });
    setTags((previousTags) => [...previousTags, createdTag].sort((a, b) => a.name.localeCompare(b.name)));
  }

  async function removeTag(id) {
    await deleteTag(token, id);
    setTags((previousTags) => previousTags.filter((tag) => tag.id !== id));
    setTodos((previousTodos) =>
      previousTodos.map((todo) => (todo.tagId === id ? { ...todo, tagId: null, tag: null } : todo))
    );
  }

  return {
    todos,
    tags,
    isLoading,
    error,
    loadData,
    addTodo,
    toggleTodo,
    removeTodo,
    addTag,
    removeTag
  };
}
