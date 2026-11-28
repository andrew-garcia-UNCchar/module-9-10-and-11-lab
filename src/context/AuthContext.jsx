import { createContext, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(localStorage.getItem("username") || null);

  function login(username, password) {
    if (username === "student" && password === "password") {
      setUser(username);
      localStorage.setItem("username", username);
      return true;
    }
    return false;
  }

  function logout() {
    setUser("");
    localStorage.removeItem("username");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}