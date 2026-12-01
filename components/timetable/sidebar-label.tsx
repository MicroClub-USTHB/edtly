import type { ReactNode } from "react";

export function SidebarLabel({ children }: { children: ReactNode }) {
  return (
    <span className="px-2 pt-3 pb-1 font-mono text-overline text-foreground-muted uppercase">
      {children}
    </span>
  );
}
