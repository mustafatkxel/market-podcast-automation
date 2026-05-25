"use client";

import * as React from "react";
import { ToastProvider } from "@/components/ui/toast-provider";

type StudioTheme = "dark" | "light";

const storageKey = "podcoast-theme";
const listeners = new Set<() => void>();
let currentTheme: StudioTheme = "dark";

function readStoredTheme(): StudioTheme {
  if (typeof window === "undefined") return "dark";

  try {
    const storedTheme = window.localStorage.getItem(storageKey);
    return storedTheme === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function applyTheme(theme: StudioTheme) {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(theme);
  root.style.colorScheme = theme;
}

function emitThemeChange() {
  listeners.forEach((listener) => listener());
}

function subscribeToTheme(listener: () => void) {
  listeners.add(listener);

  if (typeof window !== "undefined") {
    window.queueMicrotask(() => {
      const storedTheme = readStoredTheme();
      currentTheme = storedTheme;
      applyTheme(storedTheme);
      emitThemeChange();
    });

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== storageKey) return;
      currentTheme = readStoredTheme();
      applyTheme(currentTheme);
      emitThemeChange();
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", handleStorage);
    };
  }

  return () => listeners.delete(listener);
}

export function setStudioTheme(theme: StudioTheme) {
  currentTheme = theme;
  applyTheme(theme);

  try {
    window.localStorage.setItem(storageKey, theme);
  } catch {
    // Theme persistence is a convenience; the UI still works if storage is blocked.
  }

  emitThemeChange();
}

export function useStudioTheme() {
  const theme = React.useSyncExternalStore(
    subscribeToTheme,
    () => currentTheme,
    () => "dark"
  );

  return {
    theme,
    setTheme: setStudioTheme
  };
}

function ThemeSync() {
  useStudioTheme();
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <ThemeSync />
      {children}
    </ToastProvider>
  );
}
