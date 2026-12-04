"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export interface User {
  name: string;
}

interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem("av_user");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed.name === "string" ? (parsed as User) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user === null) {
        localStorage.removeItem("av_user");
      } else {
        localStorage.setItem("av_user", JSON.stringify(user));
      }
    } catch {}
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (ctx === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
