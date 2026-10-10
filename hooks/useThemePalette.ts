"use client";

import { useCallback, useSyncExternalStore } from "react";
import { DEFAULT_THEME_ID, getThemeById, type DshThemeItem } from "@/lib/dsh-themes";
import { syncThemeColorMeta } from "@/lib/theme-meta";

const STORAGE_KEY = "pi-theme-palette";
const SERVER_SNAPSHOT = DEFAULT_THEME_ID;

const listeners = new Set<() => void>();
let cachedPalette: string | null = null;

function emitChange(): void {
  listeners.forEach((listener) => listener());
}

function readStoredPalette(): string {
  if (typeof window === "undefined") return DEFAULT_THEME_ID;
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (value && typeof value === "string") return value;
  } catch {
    // 忽略 localStorage 访问异常
  }
  return DEFAULT_THEME_ID;
}

export function applyDomPalette(paletteId: string): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (paletteId === DEFAULT_THEME_ID || !paletteId) {
    root.removeAttribute("data-dsh-theme");
    root.removeAttribute("data-ds-dark-theme");
  } else {
    root.setAttribute("data-dsh-theme", paletteId);
    if (root.classList.contains("dark")) {
      root.setAttribute("data-ds-dark-theme", "");
    } else {
      root.removeAttribute("data-ds-dark-theme");
    }
  }
  syncThemeColorMeta();
}

function ensurePaletteState(): string {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  if (cachedPalette !== null) return cachedPalette;

  cachedPalette = readStoredPalette();
  applyDomPalette(cachedPalette);
  return cachedPalette;
}

function persistPalette(paletteId: string): void {
  cachedPalette = paletteId;
  applyDomPalette(paletteId);
  if (typeof window !== "undefined") {
    try {
      if (paletteId === DEFAULT_THEME_ID) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, paletteId);
      }
    } catch {
      // 忽略 localStorage 写入异常
    }
  }
  emitChange();
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  ensurePaletteState();
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): string {
  return ensurePaletteState();
}

function getServerSnapshot(): string {
  return SERVER_SNAPSHOT;
}

export function useThemePalette(): {
  palette: string;
  themeInfo: DshThemeItem;
  setPalette: (id: string) => void;
  resetPalette: () => void;
} {
  const currentPalette = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setPalette = useCallback((id: string) => {
    if (id === cachedPalette) return;
    persistPalette(id);
  }, []);

  const resetPalette = useCallback(() => {
    persistPalette(DEFAULT_THEME_ID);
  }, []);

  const themeInfo = getThemeById(currentPalette);

  return {
    palette: currentPalette,
    themeInfo,
    setPalette,
    resetPalette,
  };
}
