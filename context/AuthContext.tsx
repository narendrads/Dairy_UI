// context/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  clearSession,
  getSession,
  loginRequest,
  saveSession,
} from "../services/authService";
import { addUser, getUsers } from "../services/userStore";

// ✅ Export UserType globally
export type UserType = {
  id?: string;
  username: string;
  fullName?: string;
  mobile?: string;
  role: "ADMIN" | "USER";
};

export type AuthContextType = {
  user: UserType | null;
  loading: boolean;
  users?: UserType[];
  login: (username: string, password: string) => Promise<UserType>;
  logout: () => Promise<void>;
  createUser: (fullName: string, mobile: string, password: string) => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const session = await getSession();
      if (session.user) {
        const safeUser: UserType = {
          ...session.user,
          fullName: session.user.fullName ?? "",
          mobile: session.user.mobile ?? "",
        };
        setUser(safeUser);
      }
      setLoading(false);
    })();
  }, []);

  const login = async (username: string, password: string): Promise<UserType> => {
    const response = await loginRequest(username, password);
    if (!response || !response.user) {
      throw new Error(response?.message || "Invalid credentials");
    }

    const { user, token } = response;

    if (!token) throw new Error("Login failed: missing token");

    const safeUser: UserType = {
      ...user,
      fullName: user.fullName ?? "",
      mobile: user.mobile ?? "",
    };

    await saveSession(token, safeUser);
    setUser(safeUser);
    return safeUser;
  };

  const logout = async () => {
    await clearSession();
    setUser(null);
  };

  // ✅ Add createUser function
  const createUser = async (fullName: string, mobile: string, password: string) => {
    const existingUsers = await getUsers();
    const exists = existingUsers.some(
      (u: UserType) => u.fullName === fullName || u.mobile === mobile
    );
    if (exists) throw new Error("User with this name or mobile already exists.");

    await addUser({ username: fullName, fullName, mobile, password, role: "USER" });
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, createUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
