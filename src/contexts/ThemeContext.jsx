import {
  createContext,
  useContext,
  useEffect,
} from "react";

import useLocalStorage from "../hooks/useLocalStorage";

const ThemeContext = createContext();

export function ThemeProvider({
  children,
}) {
  const [theme, setTheme] =
    useLocalStorage(
      "theme",
      "light"
    );

  function toggleTheme() {
    setTheme(
      theme === "light"
        ? "dark"
        : "light"
    );
  }

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}