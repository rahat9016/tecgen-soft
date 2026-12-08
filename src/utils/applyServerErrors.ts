import { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { IFieldError, IGenericErrorResponse } from "../types/common/common";

const isFieldError = (e: unknown): e is IFieldError =>
  !!e &&
  typeof (e as IFieldError).field === "string" &&
  typeof (e as IFieldError).message === "string";

/**
 * Shows each `errors[].message` of a gateway 400 under the form field named by `errors[].field`.
 * Returns how many fields got a message.
 */
export function applyServerErrors<T extends FieldValues>(
  error: IGenericErrorResponse | null | undefined,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[]
): number {
  if (!error?.errors?.length) return 0;
  const known = new Set<string>(fields);
  let placed = 0;
  for (const e of error.errors) {
    if (isFieldError(e) && known.has(e.field)) {
      setError(e.field as Path<T>, { type: "server", message: e.message });
      placed++;
    }
  }
  return placed;
}
