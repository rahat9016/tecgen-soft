"use client";
import { useRouter } from "next/navigation";
import { FormProvider } from "react-hook-form";
import SignupForm from "./Form/SignupForm";
import SignupBanner from "./SignupBanner";
import { useSignupForm } from "./useSignupForm";

export default function SignupPage() {
  const router = useRouter();
  const { methods, onSubmit, error, isPending } = useSignupForm(() => {
    router.push("/auth/login");
  });

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <SignupBanner />
      <div className="flex items-center justify-center px-6">
        <FormProvider {...methods}>
          <SignupForm onSubmit={onSubmit} error={error} isPending={isPending} />
        </FormProvider>
      </div>
    </div>
  );
}
