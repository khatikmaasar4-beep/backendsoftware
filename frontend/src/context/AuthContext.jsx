import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("attendanceUser");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = (email, password, role) => {
    if (!email || !password || !role) {
      return false;
    }

    const demoUser = {
      name:
        role === "admin"
          ? "Alex Morgan"
          : role === "teacher"
          ? "Prof. Amit Verma"
          : "Aarav Sharma",
      email,
      role,
    };

    localStorage.setItem("attendanceUser", JSON.stringify(demoUser));
    setUser(demoUser);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("attendanceUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);