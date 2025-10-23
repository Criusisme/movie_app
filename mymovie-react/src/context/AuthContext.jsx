import { createContext, useState, useEffect } from "react";
import jwt_decode from "jwt-decode"; // npm install jwt-decode

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { username, roles }
  const [token, setToken] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
      const decoded = jwt_decode(savedToken);
      setUser({ username: decoded.sub, roles: decoded.roles || [] });
    }
  }, []);

  // Login → save token & decode roles
  const login = (jwt) => {
    localStorage.setItem("token", jwt);
    setToken(jwt);
    const decoded = jwt_decode(jwt);
    setUser({ username: decoded.sub, roles: decoded.roles || [] });
  };

  // Logout → remove token
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  const isAdmin = () => user?.roles.includes("ROLE_ADMIN");

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;