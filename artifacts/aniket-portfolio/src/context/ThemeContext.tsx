import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type ColorTheme = "default" | "ocean" | "sunset" | "forest" | "rose" | "gold";
type Mode = "dark" | "light";

interface ThemeContextType {
  colorTheme: ColorTheme;
  mode: Mode;
  setColorTheme: (t: ColorTheme) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  colorTheme: "default",
  mode: "dark",
  setColorTheme: () => {},
  toggleMode: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [colorTheme, setColorThemeState] = useState<ColorTheme>(
    () => (localStorage.getItem("colorTheme") as ColorTheme) || "default"
  );
  const [mode, setMode] = useState<Mode>(
    () => (localStorage.getItem("mode") as Mode) || "dark"
  );

  const applyTheme = (ct: ColorTheme, m: Mode) => {
    const root = document.documentElement;
    root.removeAttribute("data-theme");
    root.classList.remove("dark", "light");
    root.classList.add(m);
    if (ct !== "default") root.setAttribute("data-theme", ct);
  };

  useEffect(() => {
    applyTheme(colorTheme, mode);
  }, [colorTheme, mode]);

  const setColorTheme = (t: ColorTheme) => {
    setColorThemeState(t);
    localStorage.setItem("colorTheme", t);
  };

  const toggleMode = () => {
    setMode((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      localStorage.setItem("mode", next);
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ colorTheme, mode, setColorTheme, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
