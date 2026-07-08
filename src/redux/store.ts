import { configureStore } from "@reduxjs/toolkit";

import themeReducer from "./slices/themeSlice";
import appReducer from "./slices/appSlice";
import homeReducer from "./slices/homeSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    app: appReducer,
    home: homeReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;