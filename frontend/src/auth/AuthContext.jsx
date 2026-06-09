import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { setToken, getToken, fetchMe, login as apiLogin, register as apiRegister } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function boot() {
      if (!getToken()) {
        setLoading(false);
        return;
      }
      try {
        const { customer } = await fetchMe();
        if (active) setCustomer(customer);
      } catch {
        setToken(null);
      } finally {
        if (active) setLoading(false);
      }
    }
    boot();
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (payload) => {
    const data = await apiLogin(payload);
    setToken(data.token);
    setCustomer(data.customer);
    return data.customer;
  }, []);

  const register = useCallback(async (payload) => {
    const data = await apiRegister(payload);
    setToken(data.token);
    setCustomer(data.customer);
    return data.customer;
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setCustomer(null);
  }, []);

  return (
    <AuthContext.Provider value={{ customer, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}