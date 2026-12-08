import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import * as api from "./api";
type AuthContextValue = {
  user: api.User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};
const AuthContext = createContext<AuthContextValue | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<api.User | null>(null);
  const [loading, setLoading] = useState(true);
  // beim Start & auch nach F5 fragen
  useEffect(() => {
    api
      .initCsrf()
      .then(() => api.getMe())
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);
  async function login(email: string, password: string) {
    setUser(await api.login(email, password));
  }
  async function register(name: string, email: string, password: string) {
    setUser(await api.register(name, email, password));
  }
  async function logout() {
    await api.logout();
    setUser(null);
  }
  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth muss innerhalb von AuthProvider verwendet werden");
  return ctx;
}
