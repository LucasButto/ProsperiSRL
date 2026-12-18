import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "prosperi-theme";
const THEME_COLOR: Record<Theme, string> = { dark: "#121110", light: "#FFF6E9" };
const root = document.documentElement;
const lightQuery = window.matchMedia("(prefers-color-scheme: light)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const listeners = new Set<() => void>();

// El tema inicial lo fija el script inline de index.html, antes de pintar.
function readTheme(): Theme {
  return root.dataset.theme === "light" ? "light" : "dark";
}

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

let transitionTimer: number | undefined;

function applyTheme(theme: Theme, { animate }: { animate: boolean }) {
  if (animate && !reducedMotion.matches) {
    root.classList.add("theme-transition");
    window.clearTimeout(transitionTimer);
    // Un poco más que --theme-fade (0.45s): sacar la clase antes cortaría el fundido.
    transitionTimer = window.setTimeout(() => root.classList.remove("theme-transition"), 550);
  }
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  listeners.forEach((listener) => listener());
}

// Con elección manual, ambas entradas de theme-color pasan al tema elegido
// (si no, cada una sigue respondiendo a su media query del sistema).
function syncThemeColorMeta(theme: Theme | null) {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    const media = meta.media.includes("light") ? "light" : "dark";
    meta.content = THEME_COLOR[theme ?? media];
  });
}

syncThemeColorMeta(readStored());

// Seguir al sistema solo mientras el usuario no haya elegido a mano.
lightQuery.addEventListener("change", (event) => {
  if (readStored()) return;
  applyTheme(event.matches ? "light" : "dark", { animate: true });
});

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Modo privado / storage bloqueado: el tema igual cambia en esta visita.
  }
  syncThemeColorMeta(theme);
  applyTheme(theme, { animate: true });
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dark" as Theme);
  return {
    theme,
    setTheme,
    toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"),
  };
}
