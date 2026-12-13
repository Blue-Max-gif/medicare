import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api, TOKEN_KEY } from "../api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)));

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  const login = async (email, password) => {
    const data = await api("/auth/login", { method: "POST", body: { email, password } });
    localStorage.setItem(TOKEN_KEY, data.token);
    setUser(data.user);
  };

  useEffect(() => {
    window.addEventListener("medicare:signed-out", logout);
    return () => window.removeEventListener("medicare:signed-out", logout);
  }, [logout]);

  // On page refresh, ask the server who this token belongs to.
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    api("/auth/profile")
      .then(data => setUser(data.user))
      .catch(error => console.error("Session check failed:", error.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = user?.preferences?.theme === "Dark" ? "dark" : "light";
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, logout, isAdmin: user?.role === "admin" }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
