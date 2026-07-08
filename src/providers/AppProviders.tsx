import React from "react";
import { Provider } from "react-redux";

import { store } from "../redux/store";

import AppPaperProvider from "./PaperProvider";

interface Props {
  children: React.ReactNode;
}

export default function AppProviders({
  children,
}: Props) {
  return (
    <Provider store={store}>
      <AppPaperProvider>
        {children}
      </AppPaperProvider>
    </Provider>
  );
}