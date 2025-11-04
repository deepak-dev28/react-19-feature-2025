import React, { createContext, useSyncExternalStore } from "react";

interface User {
  id: string;
  email: string;
  role?: string;
  loginTime: string;
  joinDate?: string;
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
  updateUser: (updatedInfo: Partial<User>) => void;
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

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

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
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...userToSet } = found;
      const newUser = {
        ...userToSet,
        loginTime: new Date().toISOString(),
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
      loginTime: new Date().toISOString(),
      password,
      phone,
      address,
      status,
    };
    saveUserToLocalStorage(newUser);
    return true;
  }

  function logout() {
    if (authStore.user) {
      const users: (User & {
        password?: string;
        phone?: string;
        address?: string;
        status?: string;
        logoutTime?: string;
      })[] = JSON.parse(localStorage.getItem("user-logins") || "[]");
      const userIndex = users.findIndex(
        (u) => u.email === authStore.user!.email
      );
      if (userIndex !== -1) {
        users[userIndex].logoutTime = new Date().toISOString();
        localStorage.setItem("user-logins", JSON.stringify(users));
      }
    }
    authStore.setUser(null);
  }

  const updateUser = (updatedInfo: Partial<User>) => {
    if (user) {
      const users = JSON.parse(localStorage.getItem("user-logins") || "[]");
      const updatedUsers = users.map((u: User) =>
        u.id === user.id ? { ...u, ...updatedInfo } : u
      );
      localStorage.setItem("user-logins", JSON.stringify(updatedUsers));
      const updatedCurrentUser = { ...user, ...updatedInfo };
      authStore.setUser(updatedCurrentUser);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}
