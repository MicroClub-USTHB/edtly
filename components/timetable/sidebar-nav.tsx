"use client";

import { useTranslations } from "next-intl";
import { useMounted } from "@/lib/hooks/use-mounted";
import { setView, useView } from "@/lib/stores/view-store";
import { cn } from "@/lib/utils";
import { VIEW_TABS } from "./view-tabs";

export function SidebarNav() {
  const t = useTranslations("Tabs");
  const current = useView();
  const mounted = useMounted();

  return (
    <nav aria-label={t("label")} className="flex flex-col gap-1">
      {VIEW_TABS.map(({ view, Icon }) => {
        const active = mounted && view === current;
        return (
          <button
            key={view}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => {
              setView(view);
              window.scrollTo({ top: 0 });
            }}
            className={cn(
              "flex min-h-11 items-center gap-3 rounded-cell px-3 text-label transition-colors duration-120 ease-out motion-reduce:transition-none",
              active
                ? "bg-linear-to-r from-glass to-transparent text-foreground ring-1 ring-hairline ring-inset"
                : "text-foreground-secondary hover:bg-glass hover:text-foreground",
            )}
          >
            <Icon
              size={18}
              strokeWidth={1.8}
              aria-hidden="true"
              className={cn(active && "text-link")}
            />
            {t(view)}
          </button>
        );
      })}
    </nav>
  );
}
