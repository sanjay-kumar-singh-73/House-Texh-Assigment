import React from "react";
import {
  Provider as PaperProvider,
} from "react-native-paper";

import { paperTheme } from "../theme/paperTheme";

interface Props {
  children: React.ReactNode;
}

export default function AppPaperProvider({
  children,
}: Props) {
  return (
    <PaperProvider theme={paperTheme}>
      {children}
    </PaperProvider>
  );
}