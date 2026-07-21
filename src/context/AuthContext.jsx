import { createContext, useContext, useState, useEffect, useCallback } from "react";

const AuthContext = createContext(null);

// Demo users for the app
const DEMO_USERS = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@techstore.com",
    password: "admin123",
    role: "admin",
    avatar: null,
    joinedAt: "2024-01-15",
  },
  {
    id: 2,
    name: "John Doe",
    email: "john@example.com",
    password: "password123",
    role: "user",
    avatar: null,
    joinedAt: "2024-06-20",
  },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("techstore_users");
    return saved ? JSON.parse(saved) : DEMO_USERS;
  });
  const [loading, setLoading] = useState(true);

  // Persist users
  useEffect(() => {
    localStorage.setItem("techstore_users", JSON.stringify(users));
  }, [users]);

  // Check for existing auth on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("techstore_current_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("techstore_current_user");
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(
    (email, password) => {
      const found = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );
      if (!found) {
        return { success: false, error: "No account found with this email" };
      }
      if (found.password !== password) {
        return { success: false, error: "Incorrect password" };
      }
      const { password: _, ...safeUser } = found;
      setUser(safeUser);
      localStorage.setItem("techstore_current_user", JSON.stringify(safeUser));
      return { success: true, user: safeUser };
    },
    [users]
  );

  const signup = useCallback(
    (name, email, password) => {
      const exists = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );
      if (exists) {
        return { success: false, error: "An account with this email already exists" };
      }
      if (password.length < 6) {
        return { success: false, error: "Password must be at least 6 characters" };
      }
      const newUser = {
        id: users.length + 1,
        name,
        email,
        password,
        role: "user",
        avatar: null,
        joinedAt: new Date().toISOString().split("T")[0],
      };
      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      const { password: _, ...safeUser } = newUser;
      setUser(safeUser);
      localStorage.setItem("techstore_current_user", JSON.stringify(safeUser));
      return { success: true, user: safeUser };
    },
    [users]
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("techstore_current_user");
  }, []);

  const isAdmin = user?.role === "admin";

  // Admin: get all registered users (non-sensitive)
  const getAllUsers = useCallback(() => {
    return users.map(({ password, ...rest }) => rest);
  }, [users]);

  // Admin: delete a user
  const deleteUser = useCallback(
    (userId) => {
      setUsers((prev) => {
        const updated = prev.filter((u) => u.id !== userId);
        localStorage.setItem("techstore_users", JSON.stringify(updated));
        return updated;
      });
    },
    []
  );

  const value = {
    user,
    loading,
    isAdmin,
    login,
    signup,
    logout,
    getAllUsers,
    deleteUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;
