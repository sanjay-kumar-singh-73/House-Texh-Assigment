import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { movieService, Movie } from "@/services";

interface HomeState {
  loading: boolean;
  refreshing: boolean;
  movies: Movie[];
  error: string | null;
}

const initialState: HomeState = {
  loading: false,
  refreshing: false,
  movies: [],
  error: null,
};

export const fetchHomeMovies = createAsyncThunk<
  Movie[],
  void,
  { rejectValue: string }
>(
  "home/fetchHomeMovies",
  async (_, { rejectWithValue }) => {
    try {
      const response = await movieService.getTrendingMovies();

      return response.data;
    } catch (error) {
      return rejectWithValue("Unable to fetch movies.");
    }
  }
);

const homeSlice = createSlice({
  name: "home",

  initialState,

  reducers: {
    setRefreshing: (state, action) => {
      state.refreshing = action.payload;
    },

    clearHomeError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchHomeMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchHomeMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.refreshing = false;
        state.movies = action.payload;
      })

      .addCase(fetchHomeMovies.rejected, (state, action) => {
        state.loading = false;
        state.refreshing = false;
        state.error =
          action.payload ?? "Something went wrong";
      });
  },
});

export const {
  setRefreshing,
  clearHomeError,
} = homeSlice.actions;

export default homeSlice.reducer;