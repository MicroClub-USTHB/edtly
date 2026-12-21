"use client";

import { ActiveFilters } from "@/components/filters/active-filters";
import { ExamNotice } from "@/components/exams/exam-notice";
import { ExamsPanel } from "@/components/exams/exams-panel";
import { FilterButton } from "@/components/filters/filter-button";
import { ChangesButton } from "@/components/overrides/changes-button";
import { TimetableDnd } from "@/components/overrides/timetable-dnd";
import { ClassesDone } from "@/components/season/classes-done";
import { ClassesSoon } from "@/components/season/classes-soon";
import { WhileClasses } from "@/components/season/while-classes";
import { MineEmpty } from "@/components/personal/mine-empty";
import { StatusBanner } from "@/components/pwa/status-banner";
import { SettingsPanel } from "@/components/settings/settings-panel";
import { Disclaimer } from "@/components/shared/disclaimer";
import { DESKTOP_QUERY, useMediaQuery } from "@/lib/hooks/use-media-query";
import { DayPanels } from "./day-panels";
import { DayStrip } from "./day-strip";
import { DayTitle } from "./day-title";
import { DesktopSidebar } from "./desktop-sidebar";
import { DesktopToolbar } from "./desktop-toolbar";
import { DesktopWeek } from "./desktop-week";
import { NowNext } from "./now-next";
import { SectionEmpty } from "./section-empty";
import type { TimetableModel } from "./timetable-model";
import { WeekLegend } from "./week-legend";

export function TimetableDesktop({ model }: { model: TimetableModel }) {
  const desktop = useMediaQuery(DESKTOP_QUERY);
  const showNow =
    model.status && model.weekOffset === 0 && model.todayIndex !== null;

  return (
    <TimetableDnd
      enabled={desktop && model.dndEnabled}
      conflictAt={model.conflictAt}
      onMove={model.onMove}
    >
      <div className="hidden min-h-dvh lg:flex">
        <DesktopSidebar model={model} />

        <main className="flex min-w-0 flex-1 flex-col">
          <StatusBanner />

          {!model.empty && (
            <>
              <div data-view-panel="week" className="flex-col px-8">
                <ClassesDone season={model.season} className="pt-6" />
              </div>
              <div
                data-view-panel="day"
                className="mx-auto w-full max-w-180 flex-col px-gutter"
              >
                <ClassesDone season={model.season} className="pt-6" />
              </div>
            </>
          )}

          {model.empty ? (
            <div data-view-panel="day week" className="px-gutter pt-16">
              <SectionEmpty
                programme={[model.programmeLabel, model.sectionLabel]
                  .filter(Boolean)
                  .join(", ")}
                onChangeSection={model.onParcours}
              />
            </div>
          ) : (
            <WhileClasses season={model.season}>
              <div
                data-view-panel="week"
                className="h-[calc(100dvh-var(--season-bar,0px))] min-h-160 flex-col gap-4 px-8 pt-7 pb-5"
              >
                <DesktopToolbar
                  week={model.week}
                  onShift={model.onShiftWeek}
                  onToday={model.onToday}
                >
                  <ActiveFilters
                    labels={model.filterLabels}
                    onClear={model.onClearFilters}
                    className="mr-2"
                  />
                  <ChangesButton
                    count={model.changeCount}
                    onOpen={model.onChanges}
                  />
                  <FilterButton
                    variant="label"
                    count={model.filterCount}
                    onOpen={model.onFilters}
                  />
                </DesktopToolbar>

                <ClassesSoon season={model.season} />

                <div
                  data-mode-body={model.mode}
                  className="flex min-h-0 flex-1 flex-col gap-4"
                >
                  {model.mineEmpty ? (
                    <div className="pt-12">
                      <MineEmpty onCustomize={() => model.onCustomize()} />
                    </div>
                  ) : (
                    <>
                      {showNow && model.status && model.todayIndex !== null && (
                        <NowNext
                          layout="row"
                          status={model.status}
                          todayIndex={model.todayIndex}
                          group={model.labelGroup}
                          onOpen={model.onOpen}
                        />
                      )}

                      <DesktopWeek
                        sessions={model.sessions}
                        group={model.labelGroup}
                        mine={model.mine}
                        week={model.week}
                        days={model.days}
                        conflicts={model.conflicts}
                        changed={model.changed}
                        editable={model.editable}
                        onOpen={model.onOpen}
                      />

                      <WeekLegend className="gap-5 text-note" />
                    </>
                  )}
                </div>
              </div>

              {desktop && (
                <div
                  data-view-panel="day"
                  className="mx-auto w-full max-w-180 flex-col pt-3"
                >
                  <ClassesSoon season={model.season} className="px-gutter pt-4" />
                  <DayTitle
                    week={model.week}
                    weekOffset={model.weekOffset}
                    todayIndex={model.todayIndex}
                    onToday={model.onToday}
                  />
                  <div data-mode-body={model.mode} className="contents">
                    {model.mineEmpty ? (
                      <div className="px-gutter pt-8">
                        <MineEmpty onCustomize={() => model.onCustomize()} />
                      </div>
                    ) : (
                      <>
                        <DayStrip week={model.week} days={model.days} />
                        <DayPanels
                          sessions={model.sessions}
                          group={model.labelGroup}
                          mine={model.mine}
                          week={model.week}
                          weekOffset={model.weekOffset}
                          status={model.status}
                          conflicts={model.conflicts}
                          showGaps={!model.filtered}
                          filtered={model.filtered}
                          changed={model.changed}
                          editable={model.editable}
                          onOpen={model.onOpen}
                          onStep={model.onStepDay}
                          onClearFilters={model.onClearFilters}
                        />
                      </>
                    )}
                  </div>
                </div>
              )}
            </WhileClasses>
          )}

          {desktop && (
            <div className="mx-auto flex w-full max-w-180 flex-col">
              {model.teaching && <ExamNotice planning={model.exams} />}
              <ExamsPanel
                planning={model.exams}
                season={model.season}
                programme={model.programmeSection}
                pageUrl={model.pageUrl}
                onMap={model.onMap}
              />
              <SettingsPanel
                parcours={model.parcoursLabel}
                version={model.version}
                examsFirst={model.season?.hasExams ?? false}
                personalSummary={model.summary}
                customized={model.customized}
                onEditParcours={model.onParcours}
                onCustomize={() => model.onCustomize()}
                onReset={model.onReset}
                onCalendar={model.empty ? undefined : model.onCalendar}
                changeCount={model.changeCount}
                onMap={() => model.onMap([])}
                onChanges={model.empty ? undefined : model.onChanges}
              />
            </div>
          )}

          <div data-view-panel="day week exams" className="mt-auto flex-col px-8">
            <Disclaimer className="border-t border-hairline py-5" />
          </div>
        </main>
      </div>
    </TimetableDnd>
  );
}
