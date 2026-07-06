import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { authApi } from "@/services/authApi";

export const AuthContext = createContext(undefined);

const TOKEN_KEY = "smarttrack_token";
const USER_KEY = "smarttrack_user";
const user = {
  id: 1,
  name: "Demo User",
  email: "demo@example.com",
};
isAuthenticated: true

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  // isLoading: true only while we restore/verify an existing session on first load.
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Restore session on mount: if a token exists, verify it against /auth/me.
  useEffect(() => {
    const restoreSession = async () => {
      const storedToken = localStorage.getItem(TOKEN_KEY);
      const storedUser = localStorage.getItem(USER_KEY);

      if (!storedToken) {
        setIsLoading(false);
        return;
      }

      // Show cached user immediately, then confirm with the server.
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          // ignore malformed cache
        }
      }

      try {
        const data = await authApi.me();
        const freshUser = data?.user ?? data;
        setUser(freshUser);
        localStorage.setItem(USER_KEY, JSON.stringify(freshUser));
      } catch {
        // Token invalid/expired — clear session.
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = useCallback(async ({ email, password }) => {
    setError(null);
    try {
      const data = await authApi.login({ email, password });
      const nextToken = data?.token;
      const nextUser = data?.user ?? data;

      localStorage.setItem(TOKEN_KEY, nextToken);
      localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
      setToken(nextToken);
      setUser(nextUser);

      return { success: true, user: nextUser };
    } catch (err) {
      const message = err?.message || "Unable to sign in. Check your credentials.";
      setError(message);
      return { success: false, message };
    }
  }, []);

  const register = useCallback(async (payload) => {
    setError(null);
    try {
      const data = await authApi.register(payload);
      const nextToken = data?.token;
      const nextUser = data?.user ?? data;

      // Registration may or may not return a session token depending on backend policy.
      if (nextToken) {
        localStorage.setItem(TOKEN_KEY, nextToken);
        localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
        setToken(nextToken);
        setUser(nextUser);
      }

      return { success: true, autoLoggedIn: Boolean(nextToken) };
    } catch (err) {
      const message = err?.message || "Unable to create account. Please try again.";
      setError(message);
      return { success: false, message };
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      isLoading,
      error,
      login,
      register,
      logout,
    }),
    [user, token, isLoading, error, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
