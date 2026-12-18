// Input with label, optional left icon, optional right slot and error message.
// In React 19 `ref` is a normal prop, so react-hook-form's register() works directly.
import { useId, type ComponentProps, type ReactNode } from "react";

type TextFieldProps = ComponentProps<"input"> & {
  label: string;
  hideLabel?: boolean; // keep the label for screen readers, show only the placeholder
  icon?: ReactNode;
  trailing?: ReactNode;
  error?: string;
};

export default function TextField({
  label,
  hideLabel = false,
  icon,
  trailing,
  error,
  id,
  className,
  ...inputProps
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  const stateClasses = error
    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
    : "border-indigo-100 focus:border-brand-600 focus:ring-indigo-100";

  return (
    <div className={className}>
      <label
        htmlFor={inputId}
        className={hideLabel ? "sr-only" : "mb-1.5 block text-sm font-medium text-slate-700"}
      >
        {label}
      </label>
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`h-12 w-full rounded-xl border bg-white text-[15px] text-slate-900 transition outline-none placeholder:text-slate-400 focus:ring-4 disabled:bg-slate-50 disabled:text-slate-500 ${icon ? "pl-11" : "pl-4"} ${trailing ? "pr-12" : "pr-4"} ${stateClasses}`}
          {...inputProps}
        />
        {trailing && (
          <span className="absolute inset-y-0 right-0 flex items-center pr-2">{trailing}</span>
        )}
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
