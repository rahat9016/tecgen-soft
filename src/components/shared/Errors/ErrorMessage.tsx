import { ErrorType } from "@/src/types/common/common";
import { FieldError } from "react-hook-form";

const ErrorMessage = ({ error }: { error?: ErrorType | FieldError }) => {
  if (!error) return null;

  // Old API sends `errors` as strings; the gateway sends `{ field, message }` objects, which the
  // forms show under each field, so only the overall message goes here.
  const first = "errors" in error ? error.errors?.[0] : undefined;
  const text =
    typeof first === "string"
      ? first
      : (error.message ?? "Something went wrong!");

  return (
    <div
      role="alert"
      className="text-rose-600 bg-rose-200 text-center py-2 rounded-sm text-sm"
    >
      {text}
    </div>
  );
};
export default ErrorMessage;
