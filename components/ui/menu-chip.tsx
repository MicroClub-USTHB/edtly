import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type MenuChipProps = Omit<ComponentProps<"button">, "type"> & {
  selected?: boolean;
};

export function MenuChip({
  selected = false,
  className,
  children,
  ...props
}: MenuChipProps) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={cn(
        "flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full px-4 text-sm select-none transition-colors duration-120 ease-out motion-reduce:transition-none",
        selected
          ? "bg-td font-semibold text-td-foreground"
          : "glass text-foreground-secondary hover:text-foreground",
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <ChevronDown size={14} strokeWidth={2} aria-hidden="true" className="shrink-0" />
    </button>
  );
}
