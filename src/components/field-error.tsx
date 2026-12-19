import T from "@/i18n/T";

/** First validation message for a field, shown under the input. */
export function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return (
    <span className="field-error text-xs font-medium text-red-600">
      <T>{errors[0]}</T>
    </span>
  );
}
