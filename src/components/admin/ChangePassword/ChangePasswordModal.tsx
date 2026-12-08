"use client";

import ErrorMessage from "@/src/components/shared/Errors/ErrorMessage";
import ControlledInputField from "@/src/components/shared/FromController/ControlledInputField";
import InputLabel from "@/src/components/shared/InputLabel";
import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import { useChangePassword } from "@/src/hooks/useAuth";
import { applyServerErrors } from "@/src/utils/applyServerErrors";
import { yupResolver } from "@hookform/resolvers/yup";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { ChangePasswordFormType, changePasswordSchema } from "./schema";

const fields = [
  { name: "oldPassword", label: "Current Password" },
  { name: "newPassword", label: "New Password" },
  { name: "confirmPassword", label: "Confirm New Password" },
] as const;

export default function ChangePasswordModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [visible, setVisible] = useState<Record<string, boolean>>({});

  const methods = useForm<ChangePasswordFormType>({
    resolver: yupResolver(changePasswordSchema),
    defaultValues: { oldPassword: "", newPassword: "", confirmPassword: "" },
  });

  const {
    mutate: changePassword,
    isPending,
    error,
    reset,
  } = useChangePassword();

  const close = () => {
    methods.reset();
    reset();
    setVisible({});
    onOpenChange(false);
  };

  const onSubmit = (data: ChangePasswordFormType) => {
    changePassword(
      { oldPassword: data.oldPassword, newPassword: data.newPassword },
      {
        onSuccess: close,
        onError: (err) =>
          applyServerErrors(err, methods.setError, [
            "oldPassword",
            "newPassword",
          ]),
      }
    );
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => (next ? onOpenChange(true) : close())}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold text-primary">
            Change Password
          </DialogTitle>
          <DialogDescription>Use 8 to 72 characters.</DialogDescription>
        </DialogHeader>

        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-5">
            {fields.map(({ name, label }) => (
              <div key={name}>
                <InputLabel label={label} required />
                <div className="relative">
                  <ControlledInputField
                    name={name}
                    type={visible[name] ? "text" : "password"}
                    placeholder={label}
                    className="pr-10"
                  />
                  <Button
                    type="button"
                    aria-label={
                      visible[name] ? "Hide password" : "Show password"
                    }
                    onClick={() =>
                      setVisible((v) => ({ ...v, [name]: !v[name] }))
                    }
                    className="absolute inset-y-1 right-1 flex items-center text-black bg-transparent hover:bg-transparent shadow-none"
                  >
                    {visible[name] ? <EyeOff size={20} /> : <Eye size={20} />}
                  </Button>
                </div>
              </div>
            ))}

            <ErrorMessage error={error} />

            <Button
              disabled={isPending}
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-white"
            >
              {isPending ? "Saving..." : "Change Password"}
            </Button>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
