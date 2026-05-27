import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("sms_user") || "null"));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("sms_token");
    if (!token) return;
    setLoading(true);
    api.get("/auth/me")
      .then(({ data }) => {
        setUser(data);
        localStorage.setItem("sms_user", JSON.stringify(data));
      })
      .catch(() => {
        localStorage.removeItem("sms_token");
        localStorage.removeItem("sms_user");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      login: async (email, password) => {
        const { data } = await api.post("/auth/login", { email, password });
        localStorage.setItem("sms_token", data.token);
        localStorage.setItem("sms_user", JSON.stringify(data.user));
        setUser(data.user);
      },
      logout: () => {
        localStorage.removeItem("sms_token");
        localStorage.removeItem("sms_user");
        setUser(null);
      }
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
