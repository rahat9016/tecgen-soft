import { ErrorType } from "@/src/types/common/common";
import { SignupFormType } from "../Schema";

export interface SignupFormProps {
  onSubmit: (data: SignupFormType) => void;
  error?: ErrorType | null;
  isPending?: boolean;
  /** In the popup: switch to the login form instead of opening /auth/login. */
  onLoginClick?: () => void;
}
