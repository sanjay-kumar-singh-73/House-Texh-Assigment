import {
  DarkTheme,
  Theme,
} from "@react-navigation/native";

import { Colors } from "../theme";

export const NavigationTheme: Theme = {
  ...DarkTheme,

  dark: true,

  colors: {
    ...DarkTheme.colors,

    primary: Colors.primary,

    background: Colors.background,

    card: Colors.surface,

    text: Colors.white,

    border: Colors.border,

    notification: Colors.primary,
  },
};