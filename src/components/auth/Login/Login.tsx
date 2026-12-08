"use client";
import { useAuth } from "@/src/hooks/useAuth";
import { ErrorType } from "@/src/types/common/common";
import { applyServerErrors } from "@/src/utils/applyServerErrors";
import { safeRedirect } from "@/src/utils/safeRedirect";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import LoginForm from "./Form/LoginForm";
import LoginBanner from "./LoginBanner";
import { LoginFormType, loginSchema } from "./Schema";

/** Used when a 429 comes back without a readable `Retry-After` header. */
const DEFAULT_COOLDOWN_SECONDS = 60;

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [cooldown, setCooldown] = useState(0);

  const methods = useForm<LoginFormType>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Every role-holder lands in the admin panel; it shows a "no access" screen when
  // `/permissions/me` has no scope (new signup or deactivated organization).
  const {
    mutate: login,
    isPending,
    error,
  } = useAuth(() => {
    methods.reset();
    router.push(safeRedirect(searchParams.get("redirect")) ?? "/admin");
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
      return { ...error, errors: [], message: "Email or password is incorrect." };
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

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <div className="flex items-center justify-center px-6">
        <FormProvider {...methods}>
          <LoginForm
            onSubmit={onSubmit}
            error={shownError}
            isPending={isPending}
            cooldown={cooldown}
          />
        </FormProvider>
      </div>
      <LoginBanner />
    </div>
  );
}
