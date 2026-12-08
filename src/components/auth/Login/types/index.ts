import { ErrorType } from "@/src/types/common/common";
import { LoginFormType } from "../Schema";

export interface LoginFormProps {
  onSubmit: (data: LoginFormType) => void;
  error?: ErrorType | null;
  isPending?: boolean;
  /** Seconds left before another try is allowed after a 429. */
  cooldown?: number;
  /** In the popup: switch to the signup form instead of opening /auth/signup. */
  onSignupClick?: () => void;
}
