"use client";
import { useSignup } from "@/src/hooks/useAuth";
import { IUserProfile } from "@/src/types/auth";
import { applyServerErrors } from "@/src/utils/applyServerErrors";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { SignupFormType, signupSchema } from "./Schema";

/** Signup form state shared by the signup page and the login popup. */
export function useSignupForm(onSignedUp: (user: IUserProfile) => void) {
  const methods = useForm<SignupFormType>({
    resolver: yupResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      rePassword: "",
    },
    mode: "onChange",
  });

  const {
    mutate: signup,
    error,
    isPending,
  } = useSignup((user) => {
    methods.reset();
    onSignedUp(user);
  });

  const onSubmit = (data: SignupFormType) => {
    signup(
      {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
      },
      {
        onError: (err) =>
          applyServerErrors(err, methods.setError, [
            "firstName",
            "lastName",
            "email",
            "password",
          ]),
      }
    );
  };

  return { methods, onSubmit, error, isPending };
}
