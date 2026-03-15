import { createContext, useContext, useState } from "react";

// 1. Create the context
const AuthContext = createContext();

// 2. Provider component — wraps the whole app
export function AuthProvider({ children }) {
  // Load user from localStorage on app start
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  // Load registered users list from localStorage
  const getUsers = () => {
    const saved = localStorage.getItem("users");
    return saved ? JSON.parse(saved) : [];
  };

  // Register: save new user to users list, then auto-login
  function register(name, email, password) {
    const users = getUsers();

    const alreadyExists = users.find((u) => u.email === email);
    if (alreadyExists) {
      throw new Error("Email is already registered.");
    }

    const newUser = { name, email, password };
    const updated = [...users, newUser];
    localStorage.setItem("users", JSON.stringify(updated));

    // Auto-login after register
    setUser({ name, email });
    localStorage.setItem("user", JSON.stringify({ name, email }));
  }

  // Login: check credentials against stored users
  function login(email, password) {
    const users = getUsers();
    const found = users.find((u) => u.email === email && u.password === password);

    if (!found) {
      throw new Error("Invalid email or password.");
    }

    const loggedIn = { name: found.name, email: found.email };
    setUser(loggedIn);
    localStorage.setItem("user", JSON.stringify(loggedIn));
  }

  // Logout: clear state and storage
  function logout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. Custom hook for easy access
export function useAuth() {
  return useContext(AuthContext);
}
