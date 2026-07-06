import { MD3DarkTheme } from "react-native-paper";
import { Colors } from "./colors";

export const paperTheme = {
  ...MD3DarkTheme,

  colors: {
    ...MD3DarkTheme.colors,

    primary: Colors.primary,
    secondary: Colors.secondary,
    background: Colors.background,
    surface: Colors.surface,
  },
};