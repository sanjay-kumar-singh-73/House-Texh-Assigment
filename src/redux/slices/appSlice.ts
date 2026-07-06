import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AppState {
  loading: boolean;
  refreshing: boolean;
}

const initialState: AppState = {
  loading: false,
  refreshing: false,
};

const appSlice = createSlice({
  name: "app",

  initialState,

  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },

    setRefreshing(state, action: PayloadAction<boolean>) {
      state.refreshing = action.payload;
    },
  },
});

export const {
  setLoading,
  setRefreshing,
} = appSlice.actions;

export default appSlice.reducer;