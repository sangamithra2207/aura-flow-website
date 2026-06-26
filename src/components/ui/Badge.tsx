import { ReactNode } from "react";
import { cn } from "../../utilities/cn";

interface BadgeProps {
  children: ReactNode;
  pulse?: boolean;
  className?: string;
}

export function Badge({ children, pulse = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide text-indigo-600 bg-indigo-50 border border-indigo-100",
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
        </span>
      )}
      {children}
    </span>
  );
}
export default Badge;
