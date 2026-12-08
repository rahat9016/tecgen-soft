"use client";
import { safeRedirect } from "@/src/utils/safeRedirect";
import { useRouter, useSearchParams } from "next/navigation";
import { FormProvider } from "react-hook-form";
import LoginForm from "./Form/LoginForm";
import LoginBanner from "./LoginBanner";
import { useLoginForm } from "./useLoginForm";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Every signed-in user lands in the admin panel; it shows a "no access" screen when
  // `/permissions/me` has no scope (new signup or deactivated organization).
  const { methods, onSubmit, error, isPending, cooldown } = useLoginForm(() => {
    router.push(safeRedirect(searchParams.get("redirect")) ?? "/admin");
  });

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <div className="flex items-center justify-center px-6">
        <FormProvider {...methods}>
          <LoginForm
            onSubmit={onSubmit}
            error={error}
            isPending={isPending}
            cooldown={cooldown}
          />
        </FormProvider>
      </div>
      <LoginBanner />
    </div>
  );
}
