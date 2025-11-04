import React, { createContext, useSyncExternalStore } from "react";

interface User {
  id: string;
  email: string;
  loginTime: number;
  name?: string;
  isAdmin?: boolean;
  phone?: string;
  address?: string;
  status?: string;
  description?: string;
  photo?: string;
}

interface AuthContextType {
  user: User | null;
  login: (
    name: string,
    email: string,
    isAdmin: boolean,
    password?: string
  ) => boolean;
  logout: () => void;
  register: (
    name: string,
    email: string,
    password: string,
    isAdmin: boolean,
    phone?: string,
    address?: string,
    status?: string
  ) => boolean;
}

const authStore = {
  user: null as User | null,
  listeners: new Set<() => void>(),
  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  },
  setUser(user: User | null) {
    this.user = user;
    this.listeners.forEach((l) => l());
  },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function saveUserToLocalStorage(
  user: User & {
    password: string;
    phone?: string;
    address?: string;
    status?: string;
  }
) {
  const users: (User & {
    password: string;
    phone?: string;
    address?: string;
    status?: string;
  })[] = JSON.parse(localStorage.getItem("user-logins") || "[]");
  // Only add if not already present (by email)
  if (!users.find((u) => u.email === user.email)) {
    users.unshift(user);
    localStorage.setItem("user-logins", JSON.stringify(users));
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const user = useSyncExternalStore(
    authStore.subscribe.bind(authStore),
    () => authStore.user,
    () => authStore.user
  );

  function login(
    _name: string,
    email: string,
    _isAdmin: boolean,
    password?: string
  ) {
    const users: (User & {
      password: string;
      isAdmin?: boolean;
      name?: string;
    })[] = JSON.parse(localStorage.getItem("user-logins") || "[]");
    const found = users.find(
      (u) => u.email === email && (!password || u.password === password)
    );
    if (found) {
      const newUser = {
        id: found.id,
        email: found.email,
        loginTime: Date.now(),
        // Optionally include name and isAdmin if present
        ...(found.name ? { name: found.name } : {}),
        ...(found.isAdmin ? { isAdmin: found.isAdmin } : {}),
      };
      authStore.setUser(newUser as User);
      return true;
    }
    return false;
  }

  function register(
    name: string,
    email: string,
    password: string,
    isAdmin: boolean,
    phone?: string,
    address?: string,
    status?: string
  ) {
    const users: (User & {
      password: string;
      phone?: string;
      address?: string;
      status?: string;
    })[] = JSON.parse(localStorage.getItem("user-logins") || "[]");
    if (users.find((u) => u.email === email)) {
      return false; // already registered
    }
    const newUser = {
      id: "user-" + Date.now(),
      name,
      email,
      isAdmin,
      loginTime: Date.now(),
      password,
      phone,
      address,
      status,
    };
    saveUserToLocalStorage(newUser);
    return true;
  }

  function logout() {
    authStore.setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
