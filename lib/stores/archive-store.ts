import { useSyncExternalStore } from "react";
import { ARCHIVE_KEY } from "./storage-keys";

const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const read = () => document.documentElement.dataset.archive !== undefined;

function apply(shown: boolean) {
  const { dataset } = document.documentElement;
  if (shown) dataset.archive = "";
  else delete dataset.archive;
  listeners.forEach((listener) => listener());
}

export function syncArchive(term: string) {
  let saved: string | null = null;
  try {
    saved = window.localStorage.getItem(ARCHIVE_KEY);
  } catch {
    return;
  }
  apply(saved === term);
}

export function setArchive(term: string, shown: boolean) {
  apply(shown);
  try {
    if (shown) window.localStorage.setItem(ARCHIVE_KEY, term);
    else window.localStorage.removeItem(ARCHIVE_KEY);
  } catch {}
}

export const useArchive = () =>
  useSyncExternalStore(subscribe, read, () => false);
