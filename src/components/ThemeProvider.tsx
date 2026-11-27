"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type PortfolioTheme =
  | "dark-mint"
  | "dark-lavender"
  | "cream-mint"
  | "cream-lavender";

export const THEME_OPTIONS: {
  id: PortfolioTheme;
  label: string;
  short: string;
  accentHex: string;
}[] = [
  { id: "dark-mint", label: "Dark · #80EF80", short: "Mint", accentHex: "#80EF80" },
  { id: "dark-lavender", label: "Dark · #D3D3FF", short: "Lavender", accentHex: "#D3D3FF" },
  { id: "cream-mint", label: "Cream · #80EF80", short: "Cream Mint", accentHex: "#80EF80" },
  { id: "cream-lavender", label: "Cream · #D3D3FF", short: "Cream Lilac", accentHex: "#D3D3FF" },
];

interface ThemeContextValue {
  theme: PortfolioTheme;
  setTheme: (theme: PortfolioTheme) => void;
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark-mint",
  setTheme: () => {},
  cycleTheme: () => {},
});

const STORAGE_KEY = "ayush-portfolio-theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<PortfolioTheme>("dark-mint");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as PortfolioTheme | null;
      if (saved && THEME_OPTIONS.some((t) => t.id === saved)) {
        setThemeState(saved);
        document.documentElement.setAttribute("data-theme", saved);
      } else {
        document.documentElement.setAttribute("data-theme", "dark-mint");
      }
    } catch {
      document.documentElement.setAttribute("data-theme", "dark-mint");
    }
  }, []);

  const setTheme = (next: PortfolioTheme) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const cycleTheme = () => {
    const idx = THEME_OPTIONS.findIndex((t) => t.id === theme);
    const next = THEME_OPTIONS[(idx + 1) % THEME_OPTIONS.length].id;
    setTheme(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
