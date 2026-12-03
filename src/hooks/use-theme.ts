import * as React from "react";

export type ThemeMode = "dark" | "light";

export function useTheme() {
  const [theme, setTheme] = React.useState<ThemeMode>(() => {
    if (typeof document === "undefined") return "light";
    return document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";
  });

  const applyTheme = React.useCallback((next: ThemeMode) => {
    setTheme(next);
    const root = document.documentElement;
    if (next === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", next === "dark" ? "#0b0d11" : "#faf8f5"); // unslop-ignore
    }
    try {
      localStorage.setItem("tk-theme-v2", next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const toggleTheme = React.useCallback(() => {
    applyTheme(theme === "dark" ? "light" : "dark");
  }, [theme, applyTheme]);

  return { theme, toggleTheme, setTheme: applyTheme };
}
