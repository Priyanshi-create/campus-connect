import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { createActor } from "../backend";
import { UserRole } from "../backend.d";
import type { AuthContextValue, AuthStatus, Principal } from "../types";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { identity, loginStatus, isAuthenticated, login, clear } =
    useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);
  const [userRole, setUserRole] = useState<UserRole | null>(null);

  // Map library status → our AuthStatus
  const status: AuthStatus =
    loginStatus === "initializing"
      ? "initializing"
      : loginStatus === "logging-in"
        ? "authenticating"
        : isAuthenticated
          ? "authenticated"
          : "anonymous";

  // Fetch role when actor is ready and user is authenticated
  useEffect(() => {
    if (!actor || isFetching || !isAuthenticated) {
      if (!isAuthenticated) setUserRole(null);
      return;
    }
    actor
      .getCallerUserRole()
      .then(setUserRole)
      .catch(() => {
        setUserRole(UserRole.user);
      });
  }, [actor, isFetching, isAuthenticated]);

  const principal: Principal | null =
    identity != null
      ? (identity as { getPrincipal: () => Principal }).getPrincipal()
      : null;

  const logout = useCallback(() => {
    clear();
    setUserRole(null);
  }, [clear]);

  const value: AuthContextValue = {
    identity,
    principal,
    isAuthenticated,
    userRole,
    status,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
