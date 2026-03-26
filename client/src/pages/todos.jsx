import { useAuth } from "@/auth/auth-context.jsx";

export function TodosPage() {
  const { logout } = useAuth();

  return (
    <main className="todos-page">
      <h1>Todo App</h1>
      <p>Main todo screen will be implemented in the next step.</p>
      <button type="button" onClick={logout}>Logout</button>
    </main>
  );
}
