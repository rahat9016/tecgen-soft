"use client";

import { Dialog, DialogContent, DialogTitle } from "@/src/components/ui/dialog";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FormProvider } from "react-hook-form";
import LoginForm from "../Login/Form/LoginForm";
import { useLoginForm } from "../Login/useLoginForm";
import SignupForm from "../Signup/Form/SignupForm";
import { useSignupForm } from "../Signup/useSignupForm";

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Where to go after logging in. */
  redirectTo?: string;
}

/** The login and signup pages, as a popup. Opens on login; "Sign Up" switches in place. */
export default function LoginModal({
  open,
  onOpenChange,
  redirectTo = "/admin",
}: LoginModalProps) {
  const router = useRouter();
  const [view, setView] = useState<"login" | "signup">("login");

  const login = useLoginForm(() => {
    onOpenChange(false);
    router.push(redirectTo);
  });

  // New accounts have no role yet; send them back to log in with their email filled in.
  const signup = useSignupForm((user) => {
    setView("login");
    login.methods.setValue("email", user.email);
  });

  const handleOpenChange = (next: boolean) => {
    if (!next) setView("login");
    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        aria-describedby={undefined}
        className="theme-tecgen sm:max-w-lg p-0 gap-0 overflow-hidden"
      >
        {/* Names the dialog; the form below has its own visible "Log in" / "Sign Up" heading. */}
        <DialogTitle className="sr-only">Tecgen Soft admin</DialogTitle>
        <div className="flex items-center justify-center px-6 py-10 max-h-[90vh] overflow-y-auto">
          {view === "login" ? (
            <FormProvider {...login.methods}>
              <LoginForm
                onSubmit={login.onSubmit}
                error={login.error}
                isPending={login.isPending}
                cooldown={login.cooldown}
                onSignupClick={() => setView("signup")}
              />
            </FormProvider>
          ) : (
            <FormProvider {...signup.methods}>
              <SignupForm
                onSubmit={signup.onSubmit}
                error={signup.error}
                isPending={signup.isPending}
                onLoginClick={() => setView("login")}
              />
            </FormProvider>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
