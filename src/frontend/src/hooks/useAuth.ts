import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useCallback, useEffect, useState } from "react";
import { createActor } from "../backend";

export interface AuthState {
  isAdmin: boolean;
  isLoggedIn: boolean;
  principal: string | null;
  login: () => void;
  logout: () => void;
  setAsAdmin: () => Promise<void>;
  isLoading: boolean;
}

export function useAuth(): AuthState {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isLoggedIn = loginStatus === "success";
  const principal = identity?.getPrincipal().toText() ?? null;

  useEffect(() => {
    if (!actor || isFetching || !isLoggedIn) {
      setIsAdmin(false);
      return;
    }
    let cancelled = false;
    actor
      .getAdmin()
      .then((adminPrincipal) => {
        if (cancelled) return;
        if (adminPrincipal && principal) {
          setIsAdmin(adminPrincipal.toText() === principal);
        } else {
          setIsAdmin(false);
        }
      })
      .catch(() => setIsAdmin(false));
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching, isLoggedIn, principal]);

  const setAsAdmin = useCallback(async () => {
    if (!actor) return;
    setIsLoading(true);
    try {
      await actor.setAdmin();
      setIsAdmin(true);
    } finally {
      setIsLoading(false);
    }
  }, [actor]);

  return {
    isAdmin,
    isLoggedIn,
    principal,
    login,
    logout: clear,
    setAsAdmin,
    isLoading: isFetching || isLoading,
  };
}
