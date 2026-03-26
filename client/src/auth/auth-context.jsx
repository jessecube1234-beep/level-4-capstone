import { useMemo, useState } from "react";
import {
  clearStoredToken,
  getStoredToken,
  setStoredToken
} from "@/auth/token-storage.js";

import { AuthContext } from "@/auth/auth-context-object.js";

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
