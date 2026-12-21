import { useSyncExternalStore } from "react";
import { todayIndex } from "@/lib/dates";
import type { SeasonPhase } from "@/lib/season/season";
import { VIEW_PARAM, VIEWS, type View } from "@/lib/views";
import { replaceUrl, withParam } from "./location-store";

const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const emit = () => listeners.forEach((listener) => listener());

const readView = (): View => {
  const view = document.documentElement.dataset.view;
  return VIEWS.find((candidate) => candidate === view) ?? "day";
};

const readDay = (): number => {
  const day = Number(document.documentElement.dataset.day);
  return Number.isInteger(day) && day >= 0 && day < 6
    ? day
    : (todayIndex(new Date()) ?? 0);
};

export function setView(view: View) {
  const { dataset } = document.documentElement;
  dataset.view = view;
  dataset.viewPinned = "";
  replaceUrl(withParam(window.location.href, VIEW_PARAM, view));
  emit();
}

export function applySeason(phase: SeasonPhase, hasExams: boolean) {
  const { dataset } = document.documentElement;
  dataset.season = phase;
  if (phase === "classes" || !hasExams || dataset.viewPinned !== undefined) {
    return;
  }
  dataset.view = "exams";
  emit();
}

export function keepView(url: string) {
  const view = new URLSearchParams(window.location.search).get(VIEW_PARAM);
  return view ? withParam(url, VIEW_PARAM, view) : url;
}

export function setDay(day: number) {
  document.documentElement.dataset.day = String(day);
  emit();
}

export const useView = () =>
  useSyncExternalStore(subscribe, readView, () => "day" as View);

export const useSelectedDay = () =>
  useSyncExternalStore(subscribe, readDay, () => null);
