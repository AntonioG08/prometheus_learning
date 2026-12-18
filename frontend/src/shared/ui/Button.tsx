// Buttons in 3 flavors. `isLoading` disables the button and swaps its text,
// which also prevents double submits.
import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "ghost";
  isLoading?: boolean;
  loadingText?: string;
};

const variants = {
  primary:
    "bg-brand-600 text-white shadow-lg shadow-indigo-500/30 hover:bg-brand-700 focus-visible:ring-indigo-200",
  secondary:
    "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 focus-visible:ring-slate-100",
  ghost: "text-indigo-100 hover:bg-white/10 focus-visible:ring-white/20",
};

export default function Button({
  variant = "primary",
  isLoading = false,
  loadingText,
  disabled,
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-[15px] font-semibold transition outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          {loadingText ?? children}
        </>
      ) : (
        children
      )}
    </button>
  );
}
