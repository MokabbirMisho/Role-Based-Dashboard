// AuthContext.jsx
import { createContext, useContext, useMemo, useState, useEffect } from "react";
import { DUMMY_USERS } from "./users";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(null);

// 🔧 NEW: validate stored user against our current dummy user list
function isValidUser(payload) {
  if (!payload || typeof payload !== "object") return false;
  const { email, role, name } = payload;
  if (!email || !role) return false;
  // must match one of our current dummy users by email and role
  const match = DUMMY_USERS.find((u) => u.email === email && u.role === role);
  return Boolean(match && name);
}

export const AuthProvider = ({ children }) => {
  // 🔧 CHANGED: hydrate with validation
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("auth_user");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return isValidUser(parsed) ? parsed : null; // 🔧 if invalid, ignore
    } catch {
      return null;
    }
  });

  // 🔧 NEW: if invalid data is present in localStorage, clean it up
  useEffect(() => {
    try {
      const raw = localStorage.getItem("auth_user");
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!isValidUser(parsed)) {
        localStorage.removeItem("auth_user"); // 🔧
      }
    } catch {
      localStorage.removeItem("auth_user"); // 🔧
    }
  }, []);

  const login = (email, password) => {
    const found = DUMMY_USERS.find(
      (u) => u.email === email.trim() && u.password === password
    );
    if (!found) throw new Error("Invalid email or password");
    const payload = { email: found.email, role: found.role, name: found.name };
    setUser(payload);
    localStorage.setItem("auth_user", JSON.stringify(payload));
  };

  const navigate = useNavigate();

  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth_user");
    navigate("/login"); // redirect to login after logout
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
