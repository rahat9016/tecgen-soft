"use client";
import { useAuth } from "@/src/hooks/useAuth";
import { IMyPermissions } from "@/src/types/auth";
import { ErrorType } from "@/src/types/common/common";
import { applyServerErrors } from "@/src/utils/applyServerErrors";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { LoginFormType, loginSchema } from "./Schema";

/** Used when a 429 comes back without a readable `Retry-After` header. */
const DEFAULT_COOLDOWN_SECONDS = 60;

/**
 * Login form state shared by the login page and the login popup: server field errors under each
 * field, a plain message for a wrong email or password (401), and a countdown after too many
 * attempts (429).
 */
export function useLoginForm(
  onLoggedIn: (permissions: IMyPermissions | null) => void
) {
  const [cooldown, setCooldown] = useState(0);

  const methods = useForm<LoginFormType>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const {
    mutate: login,
    isPending,
    error,
  } = useAuth((permissions) => {
    methods.reset();
    onLoggedIn(permissions);
  });

  // Count down after "too many attempts".
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const onSubmit = (data: LoginFormType) => {
    login(data, {
      onError: (err) => {
        applyServerErrors(err, methods.setError, ["email", "password"]);
        if (err.statusCode === 429) {
          setCooldown(err.retryAfter || DEFAULT_COOLDOWN_SECONDS);
        }
      },
    });
  };

  const shownError = useMemo<ErrorType>(() => {
    if (!error) return null;
    if (error.statusCode === 401) {
      return {
        ...error,
        errors: [],
        message: "Email or password is incorrect.",
      };
    }
    if (error.statusCode === 429) {
      if (cooldown <= 0) return null;
      return {
        ...error,
        errors: [],
        message: `Too many login attempts. Try again in ${cooldown}s.`,
      };
    }
    return error;
  }, [error, cooldown]);

  return { methods, onSubmit, error: shownError, isPending, cooldown };
}
