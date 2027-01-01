import { useSyncExternalStore } from "react";

export type ThemePreference = "system" | "light" | "dark";

const KEY = "theme";
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set<() => void>();

const stored = (): ThemePreference => {
  try {
    const value = localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
};

let preference = stored();

const resolved = () =>
  preference === "system" ? (systemDark.matches ? "dark" : "light") : preference;

// index.html sets the same attribute before first paint; this keeps it current.
const apply = () => {
  document.documentElement.dataset.theme = resolved();
  listeners.forEach((listener) => listener());
};
systemDark.addEventListener("change", apply);

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const setTheme = (next: ThemePreference) => {
  preference = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Storage can be blocked; the choice still holds until reload.
  }
  apply();
};

export const useThemePreference = () =>
  useSyncExternalStore(subscribe, () => preference);

export const useResolvedTheme = () => useSyncExternalStore(subscribe, resolved);
