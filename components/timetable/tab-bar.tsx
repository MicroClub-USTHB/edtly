"use client";

import { useTranslations } from "next-intl";
import { setView, useView } from "@/lib/stores/view-store";
import { cn } from "@/lib/utils";
import { VIEW_TABS } from "./view-tabs";

export function TabBar() {
  const t = useTranslations("Tabs");
  const current = useView();

  return (
    <nav
      aria-label={t("label")}
      className="sticky bottom-0 z-10 mt-auto px-3 pt-2 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
    >
      <div className="glass mx-auto flex max-w-md justify-center rounded-[20px] px-1 py-1">
      {VIEW_TABS.map(({ view, Icon }) => {
        const active = view === current;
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
              "flex h-13 flex-1 flex-col items-center justify-center gap-0.75 rounded-chip sm:max-w-44 transition-colors duration-120 ease-out motion-reduce:transition-none",
              active
                ? "text-link"
                : "text-foreground-muted hover:text-foreground active:text-foreground",
            )}
          >
            <Icon
              size={26}
              strokeWidth={active ? 2.2 : 1.7}
              aria-hidden="true"
            />
            <span className="text-tab">{t(view)}</span>
          </button>
        );
      })}
      </div>
    </nav>
  );
}
