import * as Yup from "yup";

const password = (label: string) =>
  Yup.string()
    .required(`${label} is required`)
    .min(8, `${label} must be at least 8 characters long`)
    .max(72, `${label} must be at most 72 characters long`);

export const changePasswordSchema = Yup.object({
  oldPassword: password("Current password"),
  newPassword: password("New password"),
  confirmPassword: Yup.string()
    .required("Please confirm your new password")
    .oneOf([Yup.ref("newPassword")], "Passwords do not match"),
});

export type ChangePasswordFormType = Yup.InferType<typeof changePasswordSchema>;
