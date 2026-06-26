import { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utilities/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hoverEffect?: boolean;
}

export function Card({
  children,
  hoverEffect = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "bg-white border border-zinc-150 rounded-2xl p-6 md:p-8 shadow-[0_2px_8px_-3px_rgba(0,0,0,0.05),0_10px_20px_-10px_rgba(0,0,0,0.02)] transition-all duration-300",
        hoverEffect && "hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:border-zinc-250 hover:scale-[1.01] hover:-translate-y-0.5",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
export default Card;
