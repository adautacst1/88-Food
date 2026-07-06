"use client";

import { createContext, useEffect, useState, useCallback } from "react";
import authService from "@/services/authService";

export const AuthContext = createContext(null);

const TOKEN_KEY = "88food_token";
const USER_KEY = "88food_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem(USER_KEY);
    const storedToken = localStorage.getItem(TOKEN_KEY);
    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem(USER_KEY);
        localStorage.removeItem(TOKEN_KEY);
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email, senha) => {
    const { token, user: loggedUser } = await authService.login({ email, senha });
    localStorage.setItem(TOKEN_KEY, token);
    // Guarda o token antes de buscar o perfil completo (com relacoes
    // cliente/restaurante), ja que /auth/me exige Authorization: Bearer.
    let fullUser = loggedUser;
    try {
      fullUser = await authService.me();
    } catch (err) {
      // Se falhar, seguimos com os dados basicos retornados pelo login.
    }
    localStorage.setItem(USER_KEY, JSON.stringify(fullUser));
    setUser(fullUser);
    return fullUser;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);

  const refreshMe = useCallback(async () => {
    try {
      const me = await authService.me();
      localStorage.setItem(USER_KEY, JSON.stringify(me));
      setUser(me);
      return me;
    } catch (err) {
      logout();
      return null;
    }
  }, [logout]);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshMe }}>
      {children}
    </AuthContext.Provider>
  );
}
