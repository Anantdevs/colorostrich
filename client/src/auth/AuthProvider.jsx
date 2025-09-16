import React, { createContext, useContext, useEffect, useState } from "react";
const API_BASE = "http://localhost:8080";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setInitialLoading(false);
      return;
    }
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const u = await res.json();
          setUser(u);
        } else {
          localStorage.removeItem("token");
        }
      } catch (err) {
        console.error("auth me fetch failed:", err);
        localStorage.removeItem("token");
      } finally {
        setInitialLoading(false);
      }
    })();
  }, []);

  const login = (token, userObj) => {
    if (token) localStorage.setItem("token", token);
    if (userObj) setUser(userObj);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, initialLoading }}>
      {children}
    </AuthContext.Provider>
  );
}
