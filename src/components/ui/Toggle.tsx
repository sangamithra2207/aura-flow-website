import { cn } from "../../utilities/cn";

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  labelLeft: string;
  labelRight: string;
  rightBadge?: string;
}

export function Toggle({
  checked,
  onChange,
  labelLeft,
  labelRight,
  rightBadge,
}: ToggleProps) {
  return (
    <div className="inline-flex items-center gap-3 bg-zinc-100 p-1 rounded-xl border border-zinc-200/50">
      <button
        type="button"
        onClick={() => onChange(false)}
        className={cn(
          "px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer select-none",
          !checked
            ? "bg-white text-zinc-900 shadow-sm"
            : "text-zinc-500 hover:text-zinc-800"
        )}
      >
        {labelLeft}
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        className={cn(
          "relative px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer select-none flex items-center gap-1.5",
          checked
            ? "bg-white text-zinc-900 shadow-sm"
            : "text-zinc-500 hover:text-zinc-800"
        )}
      >
        <span>{labelRight}</span>
        {rightBadge && (
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-indigo-50 text-indigo-600 border border-indigo-100">
            {rightBadge}
          </span>
        )}
      </button>
    </div>
  );
}
export default Toggle;
