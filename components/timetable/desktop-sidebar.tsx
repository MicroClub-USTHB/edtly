"use client";

import { ArrowUpRight, Map, SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import { Logo } from "@/components/brand/logo";
import { CalendarButton } from "@/components/calendar/calendar-button";
import { WhileClasses } from "@/components/season/while-classes";
import { ModeSwitch } from "@/components/personal/mode-switch";
import { Button } from "@/components/ui/button";
import { GroupSwitches } from "./group-switches";
import { SidebarLabel } from "./sidebar-label";
import { SidebarNav } from "./sidebar-nav";
import type { TimetableModel } from "./timetable-model";

export function DesktopSidebar({ model }: { model: TimetableModel }) {
  const t = useTranslations("Timetable");
  const settings = useTranslations("Settings");
  const personal = useTranslations("Personal");
  const campus = useTranslations("Campus");
  const programme = [model.programmeLabel, model.sectionName]
    .filter(Boolean)
    .join(" · ");
  const hasGroups = model.groups.length > 1 || model.tpGroups.length > 1;

  return (
    <aside className="glass sticky top-0 flex h-dvh w-68 shrink-0 flex-col gap-1 overflow-y-auto border-r border-hairline px-5 pt-7 pb-6 scrollbar-subtle">
      <Logo className="mb-6 ml-2 h-7 w-auto self-start [view-transition-name:edtly-logo]" />

      <SidebarNav />
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => model.onMap([])}
        className="flex min-h-11 items-center gap-3 rounded-cell px-3 text-label text-foreground-secondary transition-colors duration-120 ease-out hover:bg-glass hover:text-foreground motion-reduce:transition-none"
      >
        <Map size={18} strokeWidth={1.8} aria-hidden="true" />
        {campus("title")}
      </button>

      <hr className="my-3 border-hairline" />

      <SidebarLabel>{settings("parcours")}</SidebarLabel>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${t("changeParcours")} (${programme})`}
        onClick={(event) =>
          model.onParcours(event.currentTarget.getBoundingClientRect())
        }
        className="flex min-h-14 items-center justify-between gap-3 rounded-banner bg-glass px-3.5 py-2.5 text-left ring-1 ring-hairline ring-inset transition-colors duration-120 ease-out hover:bg-muted motion-reduce:transition-none"
      >
        <span className="flex min-w-0 flex-col">
          <span className="truncate font-heading text-label font-medium">
            {programme}
          </span>
          {model.groupsText && (
            <span className="truncate font-mono text-meta text-foreground-muted">
              {model.groupsText}
            </span>
          )}
        </span>
        <span className="shrink-0 text-note text-link">{t("change")}</span>
      </button>

      {!model.empty && (
        <WhileClasses season={model.season}>
          <SidebarLabel>{personal("view")}</SidebarLabel>
          <ModeSwitch id="mode-desktop" short />

          {hasGroups && (
            <>
              <SidebarLabel>{t("group")}</SidebarLabel>
              <GroupSwitches
                id="group-desktop"
                size="sm"
                groups={model.groups}
                group={model.group}
                tpGroups={model.tpGroups}
                tpGroup={model.tpGroup}
                onGroupChange={model.onGroupChange}
                onTpGroupChange={model.onTpGroupChange}
              />
            </>
          )}

          {model.mode === "mine" && (
            <Button
              variant="ghost"
              size="sm"
              aria-haspopup="dialog"
              className="mt-1 justify-start"
              onClick={(event) =>
                model.onCustomize(event.currentTarget.getBoundingClientRect())
              }
            >
              <SlidersHorizontal size={15} strokeWidth={1.75} aria-hidden="true" />
              {personal("customize")}
            </Button>
          )}

          <CalendarButton
            variant="primary"
            onOpen={model.onCalendar}
            className="mt-3 w-full"
          />
        </WhileClasses>
      )}

      <p className="mt-auto flex flex-col gap-1 px-2 pt-6 font-mono text-meta text-foreground-muted">
        {model.updatedShort && (
          <span>{t("updatedOn", { date: model.updatedShort })}</span>
        )}
        <a
          href={model.pdfUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-1 self-start text-link hover:underline"
        >
          {t("officialPdf")}
          <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </p>
    </aside>
  );
}
