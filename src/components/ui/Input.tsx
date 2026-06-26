import { InputHTMLAttributes } from "react";
import { cn } from "../../utilities/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-xs font-semibold text-zinc-700 font-sans tracking-wide">
          {label}
        </label>
      )}
      <input
        className={cn(
          "w-full px-3.5 py-2.5 rounded-lg border border-zinc-200 bg-white text-zinc-900 placeholder-zinc-400 text-sm shadow-sm transition-all duration-200 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:opacity-50 disabled:bg-zinc-50",
          error && "border-red-300 focus:border-red-500 focus:ring-red-500/20",
          className
        )}
        {...props}
      />
      {error && (
        <span className="text-xs font-medium text-red-600">{error}</span>
      )}
    </div>
  );
}
export default Input;
