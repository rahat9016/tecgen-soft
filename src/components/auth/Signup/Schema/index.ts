import * as Yup from "yup";

export const signupSchema = Yup.object({
  firstName: Yup.string().trim().required("First name is required").max(120),
  lastName: Yup.string().trim().required("Last name is required").max(120),
  email: Yup.string()
    .required("Email is required")
    .email("Invalid email address")
    .max(255),

  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters long")
    .max(255, "Password must be at most 255 characters long"),

  rePassword: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("password")], "Passwords do not match"),
});

export type SignupFormType = Yup.InferType<typeof signupSchema>;
