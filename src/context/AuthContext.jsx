import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem("dotaburgers-user");
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        localStorage.removeItem("dotaburgers-user");
      }
    }
  }, []);

  function login(username) {
    return fetch(`https://dummyjson.com/users/filter?key=username&value=${username}`)
      .then((res) => {
        if (!res.ok) throw new Error("Error de conexión");
        return res.json();
      })
      .then((data) => {
        if (data.users && data.users.length > 0) {
          const u = data.users[0];
          const userData = {
            id: u.id,
            username: u.username,
            firstName: u.firstName,
            lastName: u.lastName,
            email: u.email,
            image: u.image,
          };
          setUser(userData);
          localStorage.setItem("dotaburgers-user", JSON.stringify(userData));
          return userData;
        } else {
          throw new Error("Usuario no encontrado");
        }
      });
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("dotaburgers-user");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
