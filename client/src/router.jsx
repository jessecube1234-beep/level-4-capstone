import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoute } from "@/auth/protected-route.jsx";
import { LoginPage } from "@/pages/login.jsx";
import { RegisterPage } from "@/pages/register.jsx";
import { TodosPage } from "@/pages/todos.jsx";

export const appRouter = createBrowserRouter([
  { path: "/", element: <Navigate to="/todos" replace /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  {
    element: <ProtectedRoute />,
    children: [{ path: "/todos", element: <TodosPage /> }]
  }
]);
