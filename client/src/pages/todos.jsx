import { useMemo, useState } from "react";
import { useAuth } from "@/auth/use-auth.js";
import { useTodos } from "@/hooks/use-todos.js";

const FILTERS = {
  all: () => true,
  active: (todo) => !todo.completed,
  completed: (todo) => todo.completed
};

export function TodosPage() {
  const { token, logout } = useAuth();
  const { todos, tags, isLoading, error, addTodo, toggleTodo, removeTodo, addTag, removeTag } = useTodos(token);

  const [newTodoTitle, setNewTodoTitle] = useState("");
  const [selectedTagId, setSelectedTagId] = useState("");
  const [newTagName, setNewTagName] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [actionError, setActionError] = useState("");

  const filteredTodos = useMemo(
    () => todos.filter(FILTERS[activeFilter]),
    [activeFilter, todos]
  );

  async function handleCreateTodo(event) {
    event.preventDefault();
    setActionError("");

    const trimmedTitle = newTodoTitle.trim();

    if (!trimmedTitle) {
      setActionError("Todo title is required.");
      return;
    }

    try {
      await addTodo(trimmedTitle, selectedTagId ? Number(selectedTagId) : null);
      setNewTodoTitle("");
    } catch (createError) {
      setActionError(createError.message || "Could not create todo.");
    }
  }

  async function handleCreateTag(event) {
    event.preventDefault();
    setActionError("");

    const trimmedName = newTagName.trim();

    if (!trimmedName) {
      setActionError("Tag name is required.");
      return;
    }

    try {
      await addTag(trimmedName);
      setNewTagName("");
    } catch (createError) {
      setActionError(createError.message || "Could not create tag.");
    }
  }

  return (
    <main className="todos-shell">
      <header className="hero-header">
        <h1>TODO</h1>
        <button type="button" className="logout-btn" onClick={logout}>
          Logout
        </button>
      </header>

      <section className="todo-card">
        <form className="new-todo-form" onSubmit={handleCreateTodo}>
          <input
            type="text"
            placeholder="Create a new todo..."
            value={newTodoTitle}
            onChange={(event) => setNewTodoTitle(event.target.value)}
          />
          <select value={selectedTagId} onChange={(event) => setSelectedTagId(event.target.value)}>
            <option value="">No tag</option>
            {tags.map((tag) => (
              <option key={tag.id} value={tag.id}>
                {tag.name}
              </option>
            ))}
          </select>
          <button type="submit">Add</button>
        </form>

        <form className="new-tag-form" onSubmit={handleCreateTag}>
          <input
            type="text"
            placeholder="Create tag"
            value={newTagName}
            onChange={(event) => setNewTagName(event.target.value)}
          />
          <button type="submit">Add Tag</button>
        </form>

        {actionError ? <p className="error-text">{actionError}</p> : null}
        {error ? <p className="error-text">{error}</p> : null}

        {isLoading ? <p className="loading-text">Loading todos...</p> : null}

        {!isLoading ? (
          <ul className="todo-list">
            {filteredTodos.map((todo) => (
              <li key={todo.id} className="todo-item">
                <label>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => {
                      toggleTodo(todo).catch((toggleError) => {
                        setActionError(toggleError.message || "Could not update todo.");
                      });
                    }}
                  />
                  <span className={todo.completed ? "completed" : ""}>{todo.title}</span>
                </label>
                <div className="todo-meta">
                  {todo.tag ? <small>{todo.tag.name}</small> : null}
                  <button
                    type="button"
                    onClick={() => {
                      removeTodo(todo.id).catch((removeError) => {
                        setActionError(removeError.message || "Could not delete todo.");
                      });
                    }}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : null}

        <footer className="todo-footer">
          <div className="filters">
            {Object.keys(FILTERS).map((filterKey) => (
              <button
                key={filterKey}
                type="button"
                className={activeFilter === filterKey ? "active" : ""}
                onClick={() => setActiveFilter(filterKey)}
              >
                {filterKey}
              </button>
            ))}
          </div>
        </footer>
      </section>

      <section className="tag-card">
        <h2>Tags</h2>
        <ul>
          {tags.map((tag) => (
            <li key={tag.id}>
              <span>{tag.name}</span>
              <button
                type="button"
                onClick={() => {
                  removeTag(tag.id).catch((removeError) => {
                    setActionError(removeError.message || "Could not delete tag.");
                  });
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
