import { createContext } from "react";
import type { Theme } from "./types";

type ThemeContext = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const initialState: ThemeContext = {
  theme: "system",
  setTheme: () => null,
};

const ThemeContext = createContext<ThemeContext>(initialState);

export default ThemeContext;
