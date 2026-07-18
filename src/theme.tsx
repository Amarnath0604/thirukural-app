import React, { createContext, useContext, useState, useMemo } from "react";
import { useColorScheme } from "react-native";

const palette = {
  dark: {
    background: "#000000",     // true black
    surface: "#1A1A1A",        // card/panel — soft dark grey, not blue
    surfaceRaised: "#242424",  // for nested cards (adhigaram rows etc.)
    accent: "#D6A64A",         // brass/gold accent stays
    text: "#F2F2F2",
    textSecondary: "#9A9A9A",
    divider: "#2C2C2C",
  },
  light: {
    background: "#FAF9F6",
    surface: "#FFFFFF",
    surfaceRaised: "#F3F1EA",
    accent: "#A9762F",
    text: "#1A1A1A",           // near-black, not muddy brown
    textSecondary: "#5C5C5C",
    divider: "#E3E0D6",
  },
};

export const spacing = { sm: 8, md: 16, lg: 24, xl: 32 };
export const radius = 14;

type Mode = "light" | "dark" | "system";

interface ThemeContextValue {
  colors: typeof palette.dark;
  mode: Mode;
  isDark: boolean;
  setMode: (m: Mode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [mode, setMode] = useState<Mode>("system");

  const isDark = mode === "system" ? system !== "light" : mode === "dark";
  const colors = isDark ? palette.dark : palette.light;

  const value = useMemo(() => ({ colors, mode, isDark, setMode }), [colors, mode, isDark]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}