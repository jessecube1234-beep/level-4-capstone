import { createContext, useContext, useMemo, useState } from "react";
import {
  clearStoredToken,
  getStoredToken,
  setStoredToken
} from "@/auth/token-storage.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getStoredToken());

  const value = useMemo(
    () => ({
      token,
      isAuthenticated: Boolean(token),
      login(nextToken) {
        setStoredToken(nextToken);
        setToken(nextToken);
      },
      logout() {
        clearStoredToken();
        setToken(null);
      }
    }),
    [token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
